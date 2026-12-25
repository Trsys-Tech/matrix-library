import React from "react";
import { createRoot } from "react-dom/client";
import { afterEach, expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { DataTable, DataTableContent } from "../../src/components/data-table/DataTable";
import { DataTableAlignment } from "../../src/components/data-table/DataTableAlignment";
import { DataTableRefreshAction } from "../../src/components/data-table/DataTableActions";
import type { DataTableApi, DataTableContentProps } from "../../src/components/data-table/DataTable.types";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "../../src/components/dialog/Dialog";

let root: ReturnType<typeof createRoot>;
let container: HTMLDivElement;
afterEach(() => {
  root?.unmount();
  container?.remove();
});
const columns = [{ field: "name" as const, headerName: "Name", editable: true }];
type Item = { id: number; name: string };
function mount(content: React.ReactNode) {
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
  root.render(content);
}

test.each(["ltr", "rtl"] as const)("keeps the empty state in the viewport after scrolling in %s", async dir => {
  const recover = vi.fn();
  const render = (rowData: Item[]) => (
    <DataTable dir={dir} style={{ height: 200, width: 240 }}>
      <DataTableContent
        rowData={rowData}
        columnDefs={[
          { field: "id", width: 300 },
          { field: "name", width: 300 },
        ]}
        emptyContent={<button onClick={recover}>Clear filters</button>}
      />
    </DataTable>
  );
  mount(render([{ id: 1, name: "First" }]));
  await expect.element(page.getByRole("gridcell", { name: "First" })).toBeInTheDocument();
  const viewport = container.querySelector<HTMLElement>("[data-data-table-viewport]")!;
  const scrollLeft = dir === "rtl" ? -300 : 300;
  viewport.scrollLeft = scrollLeft;
  await expect.poll(() => viewport.scrollLeft).toBe(scrollLeft);

  root.render(render([]));
  const action = page.getByRole("button", { name: "Clear filters" });
  await expect.element(action).toBeInTheDocument();
  const status = container.querySelector<HTMLElement>('[role="status"]')!;
  const bounds = viewport.getBoundingClientRect();
  expect(viewport.contains(status)).toBe(true);
  expect(viewport.scrollLeft).toBe(scrollLeft);
  expect(status.getBoundingClientRect().left).toBeCloseTo(bounds.left, 0);
  expect(status.getBoundingClientRect().right).toBeCloseTo(bounds.right, 0);
  expect(status.getBoundingClientRect().bottom).toBeLessThanOrEqual(bounds.bottom);
  await action.click();
  expect(recover).toHaveBeenCalledOnce();
  expect(viewport.scrollLeft).toBe(scrollLeft);
});

test("scrolls rows below the header while keeping columns aligned", async () => {
  const ref = React.createRef<DataTableApi<Item>>();
  mount(
    <DataTable style={{ height: 200, width: 240 }}>
      <DataTableContent
        ref={ref}
        rowData={Array.from({ length: 100 }, (_, id) => ({ id, name: `Item ${id}` }))}
        columnDefs={[
          { field: "id", width: 180 },
          { field: "name", headerName: "Name", width: 180 },
        ]}
        pinnedTopRowData={[{ id: -1, name: "Pinned" }]}
      />
    </DataTable>,
  );
  await expect.element(page.getByRole("gridcell", { name: "Item 0", exact: true })).toBeInTheDocument();
  const viewport = container.querySelector<HTMLElement>("[data-data-table-viewport]")!;
  const header = container.querySelector<HTMLElement>('[role="columnheader"][data-column-id="name"]')!;
  const headerTop = header.getBoundingClientRect().top;
  const row = container.querySelector<HTMLElement>('[data-row-id="0"]')!;
  const cell = row.querySelector<HTMLElement>('[data-column-id="name"]')!;
  const grid = viewport.closest('[role="grid"]')!;
  const horizontalGaps: number[] = [];
  const measureAlignment = () => horizontalGaps.push(header.getBoundingClientRect().left - cell.getBoundingClientRect().left);
  grid.addEventListener("scroll", measureAlignment, true);
  await page
    .getByRole("columnheader")
    .first()
    .wheel({ delta: { x: 10 }, times: 8 });
  await expect.poll(() => viewport.scrollLeft).toBe(80);
  grid.removeEventListener("scroll", measureAlignment, true);
  expect(horizontalGaps.length).toBeGreaterThan(0);
  expect(Math.max(...horizontalGaps.map(Math.abs))).toBeLessThan(1);
  viewport.scrollLeft = 100;
  viewport.scrollTop = 200;
  expect(header.getBoundingClientRect().left).toBeCloseTo(cell.getBoundingClientRect().left, 0);
  expect(header.getBoundingClientRect().top).toBeCloseTo(headerTop, 0);
  const pinned = container.querySelector<HTMLElement>('[data-row-id="__summary_top_0"]')!;
  expect(pinned.getBoundingClientRect().top).toBeCloseTo(header.closest('[role="row"]')!.getBoundingClientRect().bottom, 0);
  ref.current!.scrollToRow(90, "start");
  await expect.element(page.getByRole("gridcell", { name: "Item 90", exact: true })).toBeInTheDocument();
  const target = container.querySelector<HTMLElement>('[data-row-id="90"]')!;
  expect(target.getBoundingClientRect().top).toBeCloseTo(pinned.getBoundingClientRect().bottom, 0);
});

test("does not feed synchronized scroll events back into an actively scrolling table", async () => {
  mount(
    <DataTableAlignment>
      {[0, 1, 2].map(index => (
        <DataTable key={index} style={{ height: 150, width: 240 }}>
          <DataTableContent
            rowData={[{ id: index, name: `Item ${index}` }]}
            columnDefs={[
              { field: "id", width: 200 },
              { field: "name", width: 200 },
            ]}
          />
        </DataTable>
      ))}
    </DataTableAlignment>,
  );
  await expect.element(page.getByRole("gridcell", { name: "Item 0" })).toBeInTheDocument();
  const viewports = Array.from(container.querySelectorAll<HTMLDivElement>("[data-data-table-viewport]"));
  viewports[0].scrollLeft = 50;
  viewports[0].dispatchEvent(new Event("scroll"));
  expect(viewports.map(viewport => viewport.scrollLeft)).toEqual([50, 50, 50]);

  // The source has moved again before the browser delivers the follower events.
  viewports[0].scrollLeft = 80;
  viewports[1].dispatchEvent(new Event("scroll"));
  expect(viewports[0].scrollLeft).toBe(80);
  viewports[0].dispatchEvent(new Event("scroll"));
  expect(viewports.map(viewport => viewport.scrollLeft)).toEqual([80, 80, 80]);

  viewports[2].scrollLeft = 120;
  viewports[2].dispatchEvent(new Event("scroll"));
  expect(viewports.map(viewport => viewport.scrollLeft)).toEqual([120, 120, 120]);
});

test("reverses the menu, sort indicator, and label for end-aligned headers", async () => {
  mount(
    <DataTable style={{ height: 200 }}>
      <DataTableContent rowData={[{ id: 1, name: "Example" }]} columnDefs={[{ field: "name", headerName: "Name", align: "end", filter: "text" }]} />
    </DataTable>,
  );
  const sort = page.getByRole("button", { name: "Sort Name" });
  await sort.click();
  await expect.element(page.getByRole("columnheader", { name: /Name/ })).toHaveAttribute("aria-sort", "ascending");
  const button = container.querySelector<HTMLElement>('[aria-label="Sort Name"]')!;
  const menu = container.querySelector<HTMLElement>('[aria-label="Column options name"]')!;
  const [label, indicator] = Array.from(button.children) as HTMLElement[];
  expect(menu.getBoundingClientRect().right).toBeLessThanOrEqual(indicator.getBoundingClientRect().left);
  expect(indicator.getBoundingClientRect().right).toBeLessThanOrEqual(label.getBoundingClientRect().left);
});

test("keeps the API stable and cancels a draft when its source record is replaced", async () => {
  const ref = React.createRef<DataTableApi<Item>>();
  const ready = vi.fn();
  const cancel = vi.fn();
  function Fixture() {
    const [rows, setRows] = React.useState([{ id: 1, name: "Original" }]);
    return (
      <>
        <button onClick={() => setRows([{ id: 1, name: "Replacement" }])}>Replace source</button>
        <DataTable style={{ height: 200 }}>
          <DataTableContent ref={ref} rowData={rows} columnDefs={columns} onReady={ready} onEditCancel={cancel} />
        </DataTable>
      </>
    );
  }
  mount(<Fixture />);
  await expect.element(page.getByRole("gridcell", { name: "Original", exact: true })).toBeInTheDocument();
  const api = ref.current!;
  expect(api.startEditingCell({ rowId: 1, columnId: "name" })).toBe(true);
  await page.getByRole("textbox", { name: "Edit Name" }).fill("Draft");
  await page.getByRole("button", { name: "Replace source" }).click();
  await expect.element(page.getByRole("gridcell", { name: "Replacement", exact: true })).toBeInTheDocument();
  await expect.element(page.getByRole("textbox", { name: "Edit Name" })).not.toBeInTheDocument();
  expect(ref.current).toBe(api);
  expect(ready).toHaveBeenCalledTimes(1);
  expect(cancel).toHaveBeenCalledWith(expect.objectContaining({ original: { id: 1, name: "Original" }, data: { id: 1, name: "Draft" } }));
  expect(api.table.getCoreRowModel().rows[0].original.name).toBe("Replacement");
});

test("discards drafts when navigating, resizing the page, or refreshing", async () => {
  const ref = React.createRef<DataTableApi<Item>>();
  const cancel = vi.fn();
  const commit = vi.fn();
  const refresh = vi.fn();
  mount(
    <DataTable style={{ height: 300 }}>
      <DataTableRefreshAction onRefresh={refresh} />
      <DataTableContent
        ref={ref}
        rowData={[
          { id: 1, name: "First" },
          { id: 2, name: "Second" },
        ]}
        columnDefs={columns}
        pagination
        paginationPageSize={1}
        paginationPageSizeSelector={[1, 2]}
        onEditCancel={cancel}
        onEditCommit={commit}
      />
    </DataTable>,
  );
  const editor = page.getByRole("textbox", { name: "Edit Name" });
  await expect.element(page.getByText("First", { exact: true })).toBeInTheDocument();
  expect(ref.current!.startEditingRow(1)).toBe(true);
  await editor.fill("First draft");
  await page.getByRole("button", { name: "Next page" }).click();
  await expect.element(page.getByText("Second", { exact: true })).toBeInTheDocument();
  await expect.element(page.getByRole("button", { name: "Save", exact: true })).not.toBeInTheDocument();

  expect(ref.current!.startEditingRow(2)).toBe(true);
  await editor.fill("Second draft");
  await page.getByRole("combobox", { name: /Rows per page/ }).click();
  await page.getByRole("option", { name: "2", exact: true }).click();
  await expect.element(editor).not.toBeInTheDocument();

  expect(ref.current!.startEditingRow(1)).toBe(true);
  await editor.fill("Refresh draft");
  await page.getByRole("button", { name: "Refresh table" }).click();
  await expect.element(editor).not.toBeInTheDocument();
  expect(refresh).toHaveBeenCalledTimes(1);
  expect(cancel.mock.calls.map(([event]) => event.data.name)).toEqual(["First draft", "Second draft", "Refresh draft"]);
  expect(commit).not.toHaveBeenCalled();
});

test("server pagination requests changes while the caller owns the current page", async () => {
  const onChange = vi.fn();
  const rows = Array.from({ length: 7 }, (_, index) => ({ id: index + 1, name: `Item ${index + 1}` }));
  const render = (pagination: DataTableContentProps<Item>["pagination"], rowData: Item[]) => (
    <DataTable style={{ height: 300 }}>
      <DataTableContent rowData={rowData} columnDefs={columns} pagination={pagination} paginationPageSize={2} paginationPageSizeSelector={[2, 4]} />
    </DataTable>
  );
  mount(render({ state: { pageIndex: 1, pageSize: 2 }, rowCount: 7, onChange }, rows.slice(2, 4)));

  await expect.element(page.getByRole("gridcell", { name: "Item 3" })).toBeVisible();
  await expect.element(page.getByText("3 to 4 of 7")).toBeVisible();
  expect(onChange).not.toHaveBeenCalled();
  await page.getByRole("button", { name: "Next page" }).click();
  await page.getByRole("button", { name: "Last page" }).click();
  await page.getByRole("button", { name: "Previous page" }).click();
  await page.getByRole("button", { name: "First page" }).click();
  await page.getByRole("combobox", { name: /Rows per page/ }).click();
  await page.getByRole("option", { name: "4", exact: true }).click();
  expect(onChange.mock.calls).toEqual([
    [{ pageIndex: 2, pageSize: 2 }],
    [{ pageIndex: 3, pageSize: 2 }],
    [{ pageIndex: 0, pageSize: 2 }],
    [{ pageIndex: 0, pageSize: 2 }],
    [{ pageIndex: 0, pageSize: 4 }],
  ]);
  await expect.element(page.getByText("Page 2 of 4")).toBeVisible();

  root.render(render(true, rows.slice(0, 3)));
  await expect.element(page.getByText("Page 1 of 2")).toBeVisible();
  await page.getByRole("button", { name: "Next page" }).click();
  await expect.element(page.getByText("Page 2 of 2")).toBeVisible();
  expect(onChange).toHaveBeenCalledTimes(5);
});

test("shows the page without a global row range when the server only supplies a page count", async () => {
  const rows = [{ id: 2, name: "Second" }];
  const onChange = vi.fn();
  const render = (pageIndex: number) => (
    <DataTable style={{ height: 300 }}>
      <DataTableContent rowData={rows} columnDefs={columns} pagination={{ state: { pageIndex, pageSize: 1 }, pageCount: 3, onChange }} />
    </DataTable>
  );
  mount(render(1));
  await expect.element(page.getByText("Page 2 of 3")).toBeVisible();
  await expect.element(page.getByText(/^\d+ to \d+ of \d+$/)).not.toBeInTheDocument();
  await page.getByRole("button", { name: "Last page" }).click();
  expect(onChange).toHaveBeenCalledExactlyOnceWith({ pageIndex: 2, pageSize: 1 });
  await expect.element(page.getByText("Page 2 of 3")).toBeVisible();
  root.render(render(2));
  await expect.element(page.getByText("Page 3 of 3")).toBeVisible();
  await expect.element(page.getByRole("button", { name: "Last page" })).toBeDisabled();
});

test("shows the current page without a total when the server page count is unknown", async () => {
  const onChange = vi.fn();
  mount(
    <DataTable style={{ height: 300 }}>
      <DataTableContent
        rowData={[{ id: 2, name: "Second" }]}
        columnDefs={columns}
        pagination={{ state: { pageIndex: 1, pageSize: 1 }, pageCount: -1, onChange }}
      />
    </DataTable>,
  );
  await expect.element(page.getByText("Page 2", { exact: true })).toBeVisible();
  await expect.element(page.getByRole("button", { name: "Last page" })).toBeDisabled();
  await page.getByRole("button", { name: "Next page" }).click();
  expect(onChange).toHaveBeenCalledExactlyOnceWith({ pageIndex: 2, pageSize: 1 });
});

test.each(["ltr", "rtl"] as const)("keeps pagination reachable and uses the table's direction in a narrow %s table", async dir => {
  const rows = [{ id: 2, name: "Second" }];
  const onChange = vi.fn();
  mount(
    <DataTable dir={dir} style={{ height: 300, width: 375, overflow: "hidden" }}>
      <DataTableContent rowData={rows} columnDefs={columns} pagination={{ state: { pageIndex: 1, pageSize: 1 }, rowCount: 100, onChange }} />
    </DataTable>,
  );
  await expect.element(page.getByText("Page 2 of 100")).toBeVisible();
  expect(getComputedStyle(page.getByText("2 to 2 of 100").element()).direction).toBe("ltr");
  const tableBounds = container.querySelector("[data-data-table]")!.getBoundingClientRect();
  for (const name of ["First page", "Previous page", "Next page", "Last page"]) {
    const control = page.getByRole("button", { name });
    const bounds = control.element().getBoundingClientRect();
    expect(bounds.left).toBeGreaterThanOrEqual(tableBounds.left);
    expect(bounds.right).toBeLessThanOrEqual(tableBounds.right);
    const transform = getComputedStyle(control.element().querySelector("svg")!).transform;
    expect(new DOMMatrix(transform === "none" ? undefined : transform).a).toBe(dir === "rtl" ? -1 : 1);
    await control.click();
  }
  expect(onChange.mock.calls).toEqual([
    [{ pageIndex: 0, pageSize: 1 }],
    [{ pageIndex: 0, pageSize: 1 }],
    [{ pageIndex: 2, pageSize: 1 }],
    [{ pageIndex: 99, pageSize: 1 }],
  ]);
  const trigger = page.getByRole("combobox", { name: /Rows per page/ });
  expect(getComputedStyle(trigger.element()).direction).toBe(dir);
  await trigger.click();
  const menu = page.getByRole("listbox");
  await expect.element(menu).toBeVisible();
  expect(getComputedStyle(menu.element()).direction).toBe(dir);
  await userEvent.keyboard("{Escape}");
  await expect.element(trigger).toHaveFocus();
});

test("closes the page-size menu when a server refresh starts and keeps it closed when loading ends", async () => {
  const rows = [{ id: 1, name: "First" }];
  const onChange = vi.fn();
  const pagination = { state: { pageIndex: 1, pageSize: 10 }, rowCount: 100, onChange };
  const render = (loading: boolean) => (
    <DataTable style={{ height: 300 }}>
      <DataTableContent rowData={rows} columnDefs={columns} pagination={pagination} loading={loading} />
    </DataTable>
  );
  mount(render(false));
  const trigger = page.getByRole("combobox", { name: /Rows per page/ });
  const option = page.getByRole("option", { name: "25", exact: true });
  await trigger.click();
  await expect.element(option).toBeVisible();

  root.render(render(true));
  await expect.element(option).not.toBeInTheDocument();
  await expect.element(trigger).toBeDisabled();
  for (const name of ["First page", "Previous page", "Next page", "Last page"]) {
    await expect.element(page.getByRole("button", { name })).toBeDisabled();
  }
  expect(onChange).not.toHaveBeenCalled();

  root.render(render(false));
  await expect.element(trigger).toBeEnabled();
  await expect.element(trigger).toHaveAttribute("aria-expanded", "false");
  await trigger.click();
  await option.click();
  expect(onChange).toHaveBeenCalledExactlyOnceWith({ pageIndex: 0, pageSize: 25 });
});

test("supports keyboard and pointer page-size selection inside a native modal", async () => {
  const rows = [{ id: 1, name: "First" }];
  const onChange = vi.fn();
  mount(
    <dialog
      aria-label="Paginated results"
      ref={dialog => {
        if (dialog && !dialog.open) dialog.showModal();
      }}
    >
      <DataTable style={{ height: 300, width: 350 }}>
        <DataTableContent rowData={rows} columnDefs={columns} pagination={{ state: { pageIndex: 0, pageSize: 10 }, rowCount: 100, onChange }} />
      </DataTable>
    </dialog>,
  );
  const dialog = page.getByRole("dialog", { name: "Paginated results" });
  const trigger = dialog.getByRole("combobox", { name: /Rows per page/ });
  await expect.element(trigger).toBeVisible();
  (trigger.element() as HTMLButtonElement).focus();
  await userEvent.keyboard("{Enter}");
  await expect.element(dialog.getByRole("option", { name: "10", exact: true })).toHaveFocus();
  await userEvent.keyboard("{Escape}");
  await expect.element(trigger).toHaveFocus();
  await expect.element(dialog).toBeVisible();

  await userEvent.keyboard("{Enter}");
  await expect.element(dialog.getByRole("option", { name: "10", exact: true })).toHaveFocus();
  await userEvent.keyboard("{ArrowDown}");
  await expect.element(dialog.getByRole("option", { name: "25", exact: true })).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  await expect.element(trigger).toHaveFocus();
  expect(onChange).toHaveBeenCalledExactlyOnceWith({ pageIndex: 0, pageSize: 25 });

  await trigger.click();
  await dialog.getByRole("option", { name: "50", exact: true }).click();
  expect(onChange).toHaveBeenCalledTimes(2);
  expect(onChange).toHaveBeenLastCalledWith({ pageIndex: 0, pageSize: 50 });
});

test("keeps the page-size menu clickable above a layered Matrix dialog", async () => {
  const rows = [{ id: 1, name: "First" }];
  const onChange = vi.fn();
  mount(
    <Dialog defaultOpen>
      <DialogContent className="mtx-z-[100] mtx-pb-36">
        <DialogTitle>Paginated results</DialogTitle>
        <DialogDescription>Choose how many rows to show.</DialogDescription>
        <DataTable style={{ height: 240 }}>
          <DataTableContent rowData={rows} columnDefs={columns} pagination={{ state: { pageIndex: 0, pageSize: 10 }, rowCount: 100, onChange }} />
        </DataTable>
      </DialogContent>
    </Dialog>,
  );
  const dialog = page.getByRole("dialog", { name: "Paginated results" });
  const trigger = dialog.getByRole("combobox", { name: /Rows per page/ });
  await trigger.click();
  await dialog.getByRole("option", { name: "25", exact: true }).click();

  expect(onChange).toHaveBeenCalledExactlyOnceWith({ pageIndex: 0, pageSize: 25 });
  await expect.element(trigger).toHaveFocus();
});

test("keeps a long page-size menu scrollable and clickable within a scrollable Matrix dialog", async () => {
  const onChange = vi.fn();
  mount(
    <Dialog defaultOpen>
      <DialogContent className="mtx-z-[100] mtx-overflow-auto">
        <DialogTitle>Scrollable results</DialogTitle>
        <DialogDescription>Choose how many rows to show.</DialogDescription>
        <DataTable style={{ height: 180 }}>
          <DataTableContent
            rowData={[{ id: 1, name: "First" }]}
            columnDefs={columns}
            pagination={{ state: { pageIndex: 0, pageSize: 10 }, rowCount: 100, onChange }}
            paginationPageSizeSelector={Array.from({ length: 20 }, (_, index) => (index + 1) * 10)}
          />
        </DataTable>
      </DialogContent>
    </Dialog>,
  );
  const dialog = page.getByRole("dialog", { name: "Scrollable results" });
  const trigger = dialog.getByRole("combobox", { name: /Rows per page/ });
  await trigger.click();
  const menu = dialog.getByRole("listbox");
  await expect.element(menu).toBeVisible();
  await expect
    .poll(() => {
      const bounds = dialog.element().getBoundingClientRect();
      const menuBounds = menu.element().getBoundingClientRect();
      return menuBounds.top >= bounds.top && menuBounds.bottom <= bounds.bottom;
    })
    .toBe(true);

  const viewport = menu.element().querySelector("[data-radix-select-viewport]")!;
  await menu.wheel({ delta: { y: 600 }, times: 2 });
  await expect.poll(() => viewport.scrollTop).toBeGreaterThan(0);
  await menu.getByRole("option", { name: "200", exact: true }).click();
  expect(onChange).toHaveBeenCalledExactlyOnceWith({ pageIndex: 0, pageSize: 200 });
  await expect.element(trigger).toHaveFocus();
});

test("confines loading to the rows and disables dimmed header and pagination controls", async () => {
  const ref = React.createRef<DataTableApi<Item>>();
  const cancel = vi.fn();
  const rows = [{ id: 1, name: "First" }];
  function Fixture() {
    const [loading, setLoading] = React.useState(false);
    return (
      <>
        <button onClick={() => setLoading(value => !value)}>Toggle loading</button>
        <DataTable style={{ height: 300 }}>
          <DataTableContent
            ref={ref}
            rowData={rows}
            columnDefs={[{ ...columns[0], filter: "text", resizable: true }]}
            onEditCancel={cancel}
            rowSelection={{ mode: "multiRow" }}
            pagination={{ state: { pageIndex: 0, pageSize: 25 }, rowCount: 100, onChange: () => {} }}
            loading={loading}
          />
        </DataTable>
      </>
    );
  }
  mount(<Fixture />);
  const sort = page.getByRole("button", { name: "Sort Name" });
  const menu = page.getByRole("button", { name: "Column options name" });
  const next = page.getByRole("button", { name: "Next page" });
  const size = page.getByRole("combobox", { name: /Rows per page/ });
  const toggle = page.getByRole("button", { name: "Toggle loading" });
  await expect.element(sort).toBeEnabled();
  expect(ref.current!.startEditingRow(1)).toBe(true);
  await page.getByRole("textbox", { name: "Edit Name" }).fill("Pending draft");
  await menu.click();
  await expect.element(page.getByRole("button", { name: "Apply" })).toBeInTheDocument();
  await toggle.click();

  await expect.element(page.getByRole("grid").getByRole("status")).toHaveTextContent("Loading…");
  await expect.element(page.getByRole("button", { name: "Save", exact: true })).not.toBeInTheDocument();
  await expect.element(page.getByRole("button", { name: "Apply" })).not.toBeInTheDocument();
  const resizeHandle = page.getByRole("separator", { name: "Resize name" });
  await expect.element(resizeHandle).toBeVisible();
  await expect.element(resizeHandle).toHaveAttribute("aria-disabled", "true");
  await expect.element(resizeHandle).toHaveAttribute("tabindex", "-1");
  for (const control of [sort, menu, next, size, page.getByRole("checkbox", { name: "Select all rows" })]) {
    await expect.element(control).toBeDisabled();
  }
  const overlay = container.querySelector('[role="status"]')!.getBoundingClientRect();
  expect(container.querySelector("[data-data-table-viewport]")!.contains(container.querySelector('[role="status"]'))).toBe(true);
  const header = container.querySelector('[role="columnheader"][data-column-id="name"]')!.parentElement!;
  const pagination = container.querySelector('[aria-label="Next page"]')!.closest("[data-print-hidden]")!;
  expect(overlay.top).toBeCloseTo(header.getBoundingClientRect().bottom, 0);
  expect(overlay.bottom).toBeLessThanOrEqual(pagination.getBoundingClientRect().top);
  expect(Number(getComputedStyle(header).opacity)).toBeLessThan(1);
  expect(Number(getComputedStyle(pagination).opacity)).toBeLessThan(1);
  expect(ref.current!.startEditingRow(1)).toBe(false);
  expect(cancel).toHaveBeenCalledWith(expect.objectContaining({ data: { id: 1, name: "Pending draft" } }));
  await toggle.click();
  for (const control of [sort, menu, next, size]) {
    await expect.element(control).toBeEnabled();
  }
});

test.each(["ltr", "rtl"] as const)("keeps the loading overlay over the visible rows after scrolling in %s", async dir => {
  function Fixture() {
    const [loading, setLoading] = React.useState(false);
    return (
      <>
        <button onClick={() => setLoading(true)}>Start loading</button>
        <DataTable dir={dir} style={{ height: 200, width: 240 }}>
          <DataTableContent
            rowData={Array.from({ length: 100 }, (_, id) => ({ id, name: `Item ${id}` }))}
            columnDefs={[
              { field: "id", width: 180 },
              { field: "name", width: 180 },
            ]}
            loading={loading}
          />
        </DataTable>
      </>
    );
  }
  mount(<Fixture />);
  await expect.element(page.getByRole("gridcell", { name: "Item 0" })).toBeInTheDocument();
  const viewport = container.querySelector<HTMLElement>("[data-data-table-viewport]")!;
  const scrollLeft = dir === "rtl" ? -80 : 80;
  viewport.scrollTo(scrollLeft, 400);
  await expect.poll(() => viewport.scrollTop).toBe(400);
  await expect.poll(() => viewport.scrollLeft).toBe(scrollLeft);
  await page.getByRole("button", { name: "Start loading" }).click();
  await expect.element(page.getByRole("grid").getByRole("status")).toHaveTextContent("Loading…");
  const overlay = viewport.querySelector('[role="status"]')!.getBoundingClientRect();
  const bounds = viewport.getBoundingClientRect();
  expect(overlay.top).toBeCloseTo(bounds.top + 40, 0);
  expect(overlay.bottom).toBeCloseTo(bounds.bottom, 0);
  expect(overlay.left).toBeCloseTo(bounds.left, 0);
  expect(overlay.right).toBeCloseTo(bounds.right, 0);
});

const gestureColumns = [
  { field: "name" as const, headerName: "Name", width: 140, resizable: true },
  { field: "id" as const, headerName: "ID", width: 140 },
];
const gestureRows = [{ id: 1, name: "First" }];

function mountHeaderGestureTable(
  ref: React.RefObject<DataTableApi<Item>>,
  options?: React.ComponentProps<typeof DataTableContent<Item>>["tableOptions"],
) {
  const render = (loading: boolean) => (
    <DataTable style={{ width: 400, height: 200 }}>
      <DataTableContent ref={ref} rowData={gestureRows} columnDefs={gestureColumns} tableOptions={options} loading={loading} />
    </DataTable>
  );
  mount(render(false));
  return (loading: boolean) => root.render(render(loading));
}

test.each([
  { pointerType: "mouse", columnResizeMode: "onEnd", widthBeforeLoading: 140 },
  { pointerType: "touch", columnResizeMode: "onChange", widthBeforeLoading: 160 },
] as const)("cancels an active $pointerType resize in $columnResizeMode mode", async ({ pointerType, columnResizeMode, widthBeforeLoading }) => {
  const ref = React.createRef<DataTableApi<Item>>();
  const onColumnSizingChange = vi.fn();
  const setLoading = mountHeaderGestureTable(ref, { columnResizeMode, onColumnSizingChange });
  const handle = page.getByRole("separator", { name: "Resize name" });
  await expect.element(handle).toBeInTheDocument();
  const resize = (target: EventTarget, type: string, clientX: number) =>
    target.dispatchEvent(new PointerEvent(type, { bubbles: true, pointerId: 1, pointerType, isPrimary: true, clientX }));
  const size = () => ref.current!.table.getColumn("name")!.getSize();
  resize(handle.element(), "pointerdown", 140);
  expect(ref.current!.table.getColumn("name")!.getIsResizing()).toBe(true);
  resize(document, "pointermove", 160);
  await expect.poll(size).toBe(widthBeforeLoading);
  onColumnSizingChange.mockClear();
  setLoading(true);
  await expect.element(handle).toHaveAttribute("aria-disabled", "true");
  expect(ref.current!.table.getColumn("name")!.getIsResizing()).toBe(false);
  resize(document, "pointermove", 180);
  const disabledHandle = handle.element();
  resize(disabledHandle, "pointerdown", 140);
  expect(ref.current!.table.getColumn("name")!.getIsResizing()).toBe(false);
  disabledHandle.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
  disabledHandle.dispatchEvent(new MouseEvent("dblclick", { bubbles: true }));
  setLoading(false);
  await expect.element(handle).not.toHaveAttribute("aria-disabled");
  resize(document, "pointerup", 200);
  expect(onColumnSizingChange).not.toHaveBeenCalled();
  expect(size()).toBe(widthBeforeLoading);
  resize(handle.element(), "pointerdown", 140);
  resize(document, "pointerup", 170);
  await expect.poll(size).toBe(widthBeforeLoading + 30);
});

function columnDragPointer(header: Element) {
  const bounds = header.getBoundingClientRect();
  const x = bounds.left + bounds.width / 2;
  const dispatchPointer = (target: EventTarget, type: string, clientX: number) =>
    target.dispatchEvent(
      new PointerEvent(type, {
        bubbles: true,
        cancelable: true,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: true,
        clientX,
        clientY: bounds.top + bounds.height / 2,
      }),
    );
  return {
    start: () => {
      dispatchPointer(header, "pointerdown", x);
      dispatchPointer(header, "pointermove", x + 10);
    },
    move: () => dispatchPointer(header, "pointermove", x + bounds.width),
    drop: () => dispatchPointer(document, "pointerup", x + bounds.width),
  };
}

test.each([false, true])("keeps the pointer preview through release with alignment %s", async aligned => {
  const ref = React.createRef<DataTableApi<Item>>();
  const order = (grid: Element, role: string) =>
    Array.from(grid.querySelectorAll(`[role="${role}"][data-column-id]`), element => element.getAttribute("data-column-id"));
  const releaseOrders: (string | null)[][] = [];
  let recordRelease = false;
  const table = (
    <DataTable style={{ width: 400, height: 200 }}>
      <DataTableContent ref={ref} rowData={gestureRows} columnDefs={gestureColumns} />
    </DataTable>
  );
  mount(
    <React.Profiler
      id="column-drag"
      onRender={() => {
        const grid = container.querySelector('[role="grid"]');
        if (recordRelease && grid) releaseOrders.push(order(grid, "columnheader"));
      }}
    >
      {aligned ? (
        <DataTableAlignment>
          {table}
          <DataTable style={{ width: 400, height: 200 }}>
            <DataTableContent rowData={gestureRows} columnDefs={gestureColumns} />
          </DataTable>
        </DataTableAlignment>
      ) : (
        table
      )}
    </React.Profiler>,
  );
  const name = page.getByRole("grid").first().getByRole("columnheader", { name: "Name" });
  await expect.element(name).toBeInTheDocument();
  const grids = page
    .getByRole("grid")
    .all()
    .map(grid => grid.element());
  const columnAnimations = (grid: Element) =>
    Array.from(grid.querySelectorAll('[role="columnheader"], [role="gridcell"]')).flatMap(element => element.getAnimations());
  const pointer = columnDragPointer(name.element());
  const capture = vi.spyOn(document.body, "setPointerCapture").mockImplementation(() => {});
  const animate = Element.prototype.animate;
  const motion = vi.spyOn(Element.prototype, "animate").mockImplementation(function (this: Element, frames, options) {
    const animation = animate.call(this, frames, options);
    // Keep drag motion in flight regardless of how long browser assertions take.
    animation.effect?.updateTiming({ duration: 60_000 });
    return animation;
  });
  try {
    pointer.start();
    await expect.element(name).toHaveAttribute("data-dragging", "true");
    pointer.move();
    await expect.poll(() => order(grids[0], "columnheader")).toEqual(["id", "name"]);
    expect(columnAnimations(grids[0]).length).toBeGreaterThan(0);
    if (aligned) expect(order(grids[1], "columnheader")).toEqual(["name", "id"]);

    recordRelease = true;
    motion.mockClear();
    pointer.drop();
    await expect.element(name).not.toHaveAttribute("data-dragging");
    await expect.poll(() => grids.map(grid => order(grid, "columnheader"))).toEqual(grids.map(() => ["id", "name"]));
    recordRelease = false;
    expect(grids.map(grid => order(grid, "gridcell"))).toEqual(grids.map(() => ["id", "name"]));
    expect(releaseOrders.length).toBeGreaterThan(0);
    expect(releaseOrders).not.toContainEqual(["name", "id"]);
    expect(motion).not.toHaveBeenCalled();
    expect(grids.flatMap(columnAnimations)).toEqual([]);

    ref.current!.table.setColumnOrder(["name", "id"]);
    await expect.poll(() => grids.map(grid => order(grid, "columnheader"))).toEqual(grids.map(() => ["name", "id"]));
    expect(grids.every(grid => columnAnimations(grid).length > 0)).toBe(true);
  } finally {
    capture.mockRestore();
    motion.mockRestore();
  }
});

test("animates the rollback when a controlled table rejects a pointer drop", async () => {
  const ref = React.createRef<DataTableApi<Item>>();
  const onColumnOrderChange = vi.fn();
  mountHeaderGestureTable(ref, { state: { columnOrder: ["name", "id"] }, onColumnOrderChange });
  const name = page.getByRole("columnheader", { name: "Name" });
  await expect.element(name).toBeInTheDocument();
  const pointer = columnDragPointer(name.element());
  const headers = () => Array.from(container.querySelectorAll('[role="columnheader"][data-column-id]'));
  const order = () => headers().map(element => element.getAttribute("data-column-id"));
  const capture = vi.spyOn(document.body, "setPointerCapture").mockImplementation(() => {});
  const motion = vi.spyOn(Element.prototype, "animate");
  try {
    pointer.start();
    await expect.element(name).toHaveAttribute("data-dragging", "true");
    pointer.move();
    await expect.poll(order).toEqual(["id", "name"]);
    for (const header of headers()) header.getAnimations().forEach(animation => animation.finish());

    motion.mockClear();
    pointer.drop();
    await expect.poll(order).toEqual(["name", "id"]);
    await expect.element(name).not.toHaveAttribute("data-dragging");
    expect(onColumnOrderChange).toHaveBeenCalledOnce();
    expect(motion.mock.contexts).toContain(headers()[1]);
  } finally {
    capture.mockRestore();
    motion.mockRestore();
  }
});

test("clears an active pointer drag preview and discards the eventual drop", async () => {
  const ref = React.createRef<DataTableApi<Item>>();
  const setLoading = mountHeaderGestureTable(ref);
  const name = page.getByRole("columnheader", { name: "Name" });
  await expect.element(name).toBeInTheDocument();
  const pointer = columnDragPointer(name.element());
  const order = () => [...container.querySelectorAll("[role=columnheader]")].map(element => element.getAttribute("data-column-id"));
  // Synthetic pointer events have no browser-managed pointer to capture.
  const capture = vi.spyOn(document.body, "setPointerCapture").mockImplementation(() => {});
  try {
    pointer.start();
    await expect.element(name).toHaveAttribute("data-dragging", "true");
    pointer.move();
    await expect.poll(order).toEqual(["id", "name"]);
    setLoading(true);
    await expect.poll(order).toEqual(["name", "id"]);
    await expect.element(name).not.toHaveAttribute("data-dragging");
    setLoading(false);
    await expect.element(page.getByRole("button", { name: "Sort Name" })).toBeEnabled();
    pointer.drop();
    expect(ref.current!.table.getVisibleLeafColumns().map(column => column.id)).toEqual(["name", "id"]);
  } finally {
    capture.mockRestore();
  }
});

test("retains print layout until every print session is restored and restores scrolling once", async () => {
  const ref = React.createRef<DataTableApi<Item>>();
  mount(
    <DataTable style={{ height: 200 }}>
      <DataTableContent ref={ref} rowData={Array.from({ length: 100 }, (_, id) => ({ id, name: `Item ${id}` }))} columnDefs={columns} />
    </DataTable>,
  );
  await expect.element(page.getByRole("gridcell", { name: "Item 0", exact: true })).toBeInTheDocument();
  const viewport = container.querySelector<HTMLElement>("[data-data-table-viewport]")!;
  viewport.scrollTop = 120;
  const restoreFirst = await ref.current!.preparePrint();
  const restoreSecond = await ref.current!.preparePrint();
  expect(container.querySelector("[data-print-layout]")).not.toBeNull();
  expect(container.querySelector('[data-row-id="99"]')).not.toBeNull();
  restoreFirst();
  restoreFirst();
  expect(container.querySelector("[data-print-layout]")).not.toBeNull();
  restoreSecond();
  await expect.poll(() => container.querySelector("[data-print-layout]")).toBeNull();
  await expect.poll(() => viewport.scrollTop).toBe(120);
});
