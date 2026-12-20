import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { useEffect, useState, type ReactNode } from "react";
import { FormSelect } from "./FormSelect";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "../form/Form";
import { useForm } from "react-hook-form";
import { Button } from "../button/Button";

const meta = {
  title: "Form/FormSelect",
  component: FormSelect,
  args: {
    label: "Label",
    name: "name",
    disabled: false,
    loading: false,
    loadingText: "",
    control: undefined,
  },
  argTypes: {
    className: {
      control: false,
      description: "Additional classes to apply to the component.",
    },
    control: {
      table: {
        disable: true,
      },
    },
    defaultValue: {
      table: {
        disable: true,
      },
    },
    name: {
      table: {
        disable: true,
      },
    },
    rules: {
      table: {
        disable: true,
      },
    },
    shouldUnregister: {
      table: {
        disable: true,
      },
    },
    slotProps: {
      table: {
        disable: true,
      },
    },
  },
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof FormSelect>;

export type Story = StoryObj<typeof meta>;

const formSchema = z.object({
  item: z.string().min(1, "Please select an item"),
});

const onSubmit = fn();

const FormSelectWrapper = ({ children }: { children: ReactNode }) => {
  const form = useForm<z.infer<typeof formSchema>>({ defaultValues: { item: "" }, resolver: zodResolver(formSchema) });
  const handleSubmit = form.handleSubmit(onSubmit);
  return (
    <Form {...form}>
      <form onSubmit={handleSubmit} className="mtx-w-96 mtx-flex mtx-flex-col mtx-gap-2 mtx-items-end">
        {children}
      </form>
    </Form>
  );
};

export const Default: Story = {
  args: {
    name: "item",
    required: true,
    emptyOptionsText: "Empty",
    placeholder: "Select an item",
    options: [
      { label: "Option 1", value: "1" },
      { label: "Option 2", value: "2" },
      { label: "Option 3", value: "3" },
    ],
    className: "mtx-w-96",
  },
  render: args => (
    <FormSelectWrapper>
      <FormSelect {...args} />
      <Button type="submit">Submit</Button>
    </FormSelectWrapper>
  ),
};

export const LoadError: Story = {
  args: {
    name: "item",
    label: "Item",
    required: true,
    className: "mtx-w-96",
    options: [
      { label: "Option 1", value: "1" },
      { label: "Option 2", value: "2" },
    ],
  },
  parameters: { docs: { description: { story: "Retry from the item field, then select an item and submit." } } },
  render: function Render(args) {
    const [status, setStatus] = useState<"failed" | "retrying" | "loaded">("failed");
    const loading = status === "retrying";
    const loaded = status === "loaded";

    useEffect(() => {
      if (!loading) return;

      const timeout = setTimeout(() => setStatus("loaded"), 3000);
      return () => clearTimeout(timeout);
    }, [loading]);

    return (
      <FormSelectWrapper>
        <FormSelect {...args} loading={loading} loadError={!loaded} onRetry={() => setStatus("retrying")} options={loaded ? args.options : []} />
        <Button type="submit">Submit</Button>
      </FormSelectWrapper>
    );
  },
};

export default meta;
