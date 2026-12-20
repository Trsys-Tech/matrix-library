import React from "react";
import { createRoot } from "react-dom/client";
import { useForm } from "react-hook-form";
import { afterEach, expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import { Combobox } from "../../src/components/combobox/Combobox";
import { Form } from "../../src/components/form/Form";
import { FormCombobox } from "../../src/components/form-combobox/FormCombobox";
import { FormMultiSelect } from "../../src/components/form-multi-select/FormMultiSelect";
import { FormSelect } from "../../src/components/form-select/FormSelect";
import { MultiSelect } from "../../src/components/multi-select/MultiSelect";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../src/components/select/Select";

let root: ReturnType<typeof createRoot>;
let container: HTMLDivElement;

afterEach(() => {
  root?.unmount();
  container?.remove();
});

function mount(content: React.ReactNode) {
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
  root.render(content);
}

const options = [{ label: "Apple", value: "apple" }];

test("combobox keeps the error visible and spins the refresh icon during a keyboard retry", async () => {
  const onRetry = vi.fn();
  const onChange = vi.fn();

  function Example({ initialLoading = false, recovered = false }: { initialLoading?: boolean; recovered?: boolean }) {
    const [loading, setLoading] = React.useState(false);
    return (
      <Combobox
        aria-label="Fruit"
        options={options}
        loading={initialLoading || (loading && !recovered)}
        loadError={!initialLoading && !recovered}
        loadErrorText="Could not load fruit"
        retryText="Try again"
        onRetry={() => {
          onRetry();
          setLoading(true);
        }}
        onValueChange={onChange}
      />
    );
  }

  mount(<Example initialLoading />);
  const trigger = page.getByRole("combobox", { name: "Fruit" });
  const retry = page.getByTitle("Try again");
  await expect.element(trigger).toHaveTextContent("Loading...");
  await expect.element(retry).not.toBeInTheDocument();
  const triggerElement = await trigger.element();
  const disabledStyles = getComputedStyle(triggerElement);
  const disabledBackground = disabledStyles.backgroundColor;
  const disabledText = disabledStyles.color;

  root.render(<Example />);
  await expect.element(trigger).toHaveAttribute("aria-expanded", "false");
  await expect.element(page.getByRole("alert")).toHaveTextContent("Could not load fruit");
  const retryIcon = await retry.element();
  expect((await trigger.element()).contains(retryIcon)).toBe(true);
  await userEvent.tab();
  await expect.element(trigger).toHaveFocus();
  await trigger.click();
  await expect.element(trigger).toHaveAttribute("aria-expanded", "false");
  await userEvent.keyboard("{ArrowDown}");
  await expect.element(trigger).toHaveAttribute("aria-expanded", "false");
  await userEvent.keyboard("{Enter}");
  await expect.element(trigger).toHaveAttribute("aria-disabled", "true");
  await expect.element(trigger).toHaveFocus();
  const retryStyles = getComputedStyle(triggerElement);
  await expect.poll(() => retryStyles.backgroundColor).toBe(disabledBackground);
  await expect.poll(() => retryStyles.color).toBe(disabledText);
  expect(retryStyles.cursor).toBe("not-allowed");
  expect(retryStyles.boxShadow).not.toBe("none");
  await userEvent.keyboard("{Enter} ");
  await expect.element(trigger).toHaveTextContent("Could not load fruit");
  expect((await trigger.element()).querySelectorAll("svg")).toHaveLength(1);
  expect(retryIcon.querySelector("svg")?.classList.contains("mtx-animate-spin")).toBe(true);
  expect(onRetry).toHaveBeenCalledTimes(1);
  expect(onChange).not.toHaveBeenCalled();

  root.render(<Example recovered />);
  await expect.element(page.getByRole("alert")).not.toBeInTheDocument();
  await expect.element(trigger).toHaveFocus();
  await expect.element(trigger).toHaveAttribute("aria-expanded", "false");
  await trigger.click();
  await page.getByRole("option", { name: "Apple" }).click();
  expect(onChange).toHaveBeenCalledWith("apple");
});

test("multi-select closes on a load error and keeps cached options unavailable until recovery", async () => {
  const onChange = vi.fn();
  const render = (loadError: boolean) => (
    <MultiSelect aria-label="Fruit" aria-description="Choose several fruits." options={options} onValueChange={onChange} loadError={loadError} />
  );
  mount(render(false));
  const trigger = page.getByRole("button", { name: "Fruit" });
  await expect.element(trigger).toHaveAccessibleDescription("Choose several fruits.");
  const option = page.getByRole("option", { name: "Apple" });
  await trigger.click();
  await expect.element(option).toBeVisible();

  root.render(render(true));
  await expect.element(page.getByRole("alert")).toHaveTextContent("Unable to load options.");
  await expect.element(page.getByTitle("Retry")).not.toBeInTheDocument();
  await expect.element(trigger).toHaveAccessibleDescription("Choose several fruits.");
  await trigger.click();
  await userEvent.keyboard("{ArrowDown}{Enter}");
  await expect.element(trigger).toHaveAttribute("aria-expanded", "false");
  await expect.element(option).not.toBeInTheDocument();
  expect(onChange).not.toHaveBeenCalled();

  root.render(render(false));
  await expect.element(page.getByRole("alert")).not.toBeInTheDocument();
  await expect.element(trigger).toHaveAttribute("aria-expanded", "false");
  await trigger.click();
  await option.click();
  expect(onChange).toHaveBeenCalledWith(["apple"]);

  root.render(
    <MultiSelect
      aria-label="Fruit"
      aria-description="Choose several fruits."
      options={options}
      onValueChange={onChange}
      loadError
      onRetry={vi.fn()}
    />,
  );
  await expect.element(trigger).toHaveAccessibleDescription("Choose several fruits. Retry");
});

test("composed Select retries with Space and blocks opening and typeahead during a load error", async () => {
  const onRetry = vi.fn();
  const onChange = vi.fn();
  const onOpenChange = vi.fn();

  const render = (loadError: boolean, open?: boolean) => (
    <Select value="apple" open={open} onValueChange={onChange} onOpenChange={onOpenChange}>
      <SelectTrigger aria-label="Fruit" data-controlled={open !== undefined} loadError={loadError} onRetry={onRetry}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana">Banana</SelectItem>
      </SelectContent>
    </Select>
  );

  mount(render(true));
  await userEvent.tab();
  await expect.element(page.getByRole("combobox", { name: "Fruit" })).toHaveFocus();
  await userEvent.keyboard(" ");
  expect(onRetry).toHaveBeenCalledTimes(1);
  await page.getByTitle("Retry").click();
  expect(onRetry).toHaveBeenCalledTimes(2);
  expect(onChange).not.toHaveBeenCalled();
  const trigger = page.getByRole("combobox", { name: "Fruit" });
  await trigger.click();
  await userEvent.keyboard("{ArrowDown}b");
  await expect.element(trigger).toHaveAttribute("aria-expanded", "false");
  await expect.element(page.getByRole("listbox")).not.toBeInTheDocument();
  expect(onChange).not.toHaveBeenCalled();
  expect(onOpenChange).not.toHaveBeenCalled();

  root.render(render(false));
  await expect.element(page.getByRole("alert")).not.toBeInTheDocument();
  await trigger.click();
  await expect.element(page.getByRole("option", { name: "Apple" })).toHaveAttribute("aria-selected", "true");

  root.render(render(true));
  await expect.element(trigger).toHaveAttribute("aria-expanded", "false");
  await expect.element(page.getByRole("listbox")).not.toBeInTheDocument();
  expect(onOpenChange.mock.calls).toEqual([[true], [false]]);

  root.render(render(true, true));
  await expect.element(trigger).toHaveAttribute("data-controlled", "true");
  await expect.element(trigger).toHaveAttribute("aria-expanded", "false");
  await expect.element(page.getByRole("listbox")).not.toBeInTheDocument();
});

test("form adapters forward recovery and preserve values across retries", async () => {
  const onSubmit = vi.fn();
  const onRetry = vi.fn();

  function Example({ retrying = false, recovered = false }: { retrying?: boolean; recovered?: boolean }) {
    const form = useForm({ defaultValues: { combo: "apple", single: "apple", multiple: ["apple"] } });
    const request = { loading: retrying, loadError: !recovered, onRetry };
    return (
      <Form {...form}>
        <form onSubmit={form.handleSubmit(values => onSubmit(values))}>
          <FormCombobox {...request} name="combo" control={form.control} label="Combobox" options={options} retryText="Retry combo" />
          <FormSelect {...request} name="single" control={form.control} label="Select" options={options} retryText="Retry select" />
          <FormMultiSelect {...request} name="multiple" control={form.control} label="Multi-select" options={options} retryText="Retry multi" />
          <button type="submit">Save</button>
        </form>
      </Form>
    );
  }

  mount(<Example />);
  for (const name of ["Retry combo", "Retry select", "Retry multi"]) {
    const retry = page.getByRole("button", { name, exact: true });
    await expect.element(retry).toBeEnabled();
    const icon = await page.getByTitle(name).element();
    const trigger = icon.closest("button");
    if (!trigger) throw new Error(`Missing trigger for ${name}`);
    const retryButton = (await retry.element()) as HTMLButtonElement;
    expect(trigger.contains(retryButton)).toBe(false);
    expect(retryButton.tabIndex).toBe(-1);
    expect(getComputedStyle(retryButton).clip).toBe("rect(0px, 0px, 0px, 0px)");
    retryButton.click();
    expect(trigger).toBe(document.activeElement);
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    const callsBeforeLoading = onRetry.mock.calls.length;
    root.render(<Example retrying />);
    await expect.element(retry).toBeDisabled();
    expect(trigger).toBe(document.activeElement);
    expect(trigger.getAttribute("aria-disabled")).toBe("true");
    const retryStyles = getComputedStyle(trigger);
    expect(retryStyles.cursor).toBe("not-allowed");
    expect(retryStyles.boxShadow).not.toBe("none");
    expect(trigger.querySelectorAll("svg")).toHaveLength(1);
    expect(icon.querySelector("svg")?.classList.contains("mtx-animate-spin")).toBe(true);
    retryButton.click();
    (icon as HTMLElement).click();
    await userEvent.keyboard("{Enter} {ArrowDown}");
    expect(onRetry).toHaveBeenCalledTimes(callsBeforeLoading);
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    root.render(<Example />);
    await expect.element(retry).toBeEnabled();
    expect(trigger).toBe(document.activeElement);
  }

  expect(onRetry).toHaveBeenCalledTimes(3);
  expect(onSubmit).not.toHaveBeenCalled();
  root.render(<Example recovered />);
  await expect.element(page.getByRole("button", { name: "Retry multi" })).not.toBeInTheDocument();
  await expect.element(page.getByRole("button", { name: "Multi-select" })).toHaveFocus();
  await page.getByRole("button", { name: "Save" }).click();
  await expect.poll(() => onSubmit.mock.calls).toEqual([[{ combo: "apple", single: "apple", multiple: ["apple"] }]]);
});
