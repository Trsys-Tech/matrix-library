import React from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { afterEach, expect, test, vi } from "vitest";
import { page } from "vitest/browser";
import { DataTable, DataTableContent } from "../../src/components/data-table/DataTable";

let root: ReturnType<typeof createRoot>;
let container: HTMLDivElement;
afterEach(() => {
  root?.unmount();
  container?.remove();
  vi.restoreAllMocks();
});
const rows = Array.from({ length: 100 }, (_, id) => ({ id, name: `Item ${String(id).padStart(3, "0")}` }));
const columns = [{ field: "name" as const, headerName: "Name" }];

test("removes expanded details immediately when refreshed data loses its payload", async () => {
  const renderDetails = vi.fn(({ row }: { row: { original: { detail?: string } } }) => <div>{row.original.detail}</div>);
  const render = (detail?: string) => (
    <DataTable style={{ height: 300 }}>
      <DataTableContent
        rowData={[{ ...rows[0], detail }]}
        columnDefs={columns}
        getRowCanExpand={row => row.original.detail !== undefined}
        renderSubComponent={renderDetails}
      />
    </DataTable>
  );
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
  root.render(render("Details"));
  await page.getByRole("button", { name: "Expand row 0" }).click();
  await expect.element(page.getByText("Details")).toBeInTheDocument();
  renderDetails.mockClear();
  flushSync(() => root.render(render()));
  expect(renderDetails).not.toHaveBeenCalled();
  expect(container.querySelector("[data-expanded-row-id]")).toBeNull();
});

test("restores visible overflow after detail opening", async () => {
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
  root.render(
    <DataTable style={{ height: 300 }}>
      <DataTableContent
        rowData={rows.slice(0, 1)}
        columnDefs={columns}
        renderSubComponent={() => (
          <div style={{ position: "relative", height: 40 }}>
            <button style={{ position: "absolute", top: 60 }}>Detail action</button>
          </div>
        )}
      />
    </DataTable>,
  );
  await page.getByRole("button", { name: "Expand row 0" }).click();
  const detail = container.querySelector<HTMLElement>("[data-expanded-row-id]")!;
  await expect.poll(() => getComputedStyle(detail).overflow).toBe("visible");
  const action = detail.querySelector("button")!;
  const bounds = action.getBoundingClientRect();
  expect(bounds.top).toBeGreaterThan(detail.getBoundingClientRect().bottom);
  expect(document.elementFromPoint(bounds.left + bounds.width / 2, bounds.top + bounds.height / 2)).toBe(action);
});

test.each(["top", "bottom"] as const)("reveals center details within the expanded %s pinned group boundary", async pinned => {
  const detailHeight = pinned === "top" ? 140 : 90;
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
  root.render(
    <DataTable style={{ height: 300 }}>
      <DataTableContent
        rowData={rows}
        columnDefs={columns}
        tableOptions={{
          initialState: { rowPinning: { top: pinned === "top" ? ["0"] : [], bottom: pinned === "bottom" ? ["0"] : [] }, expanded: { "0": true } },
        }}
        renderSubComponent={({ row }) => <div style={{ height: row.id === "0" ? 70 : detailHeight }}>Details</div>}
      />
    </DataTable>,
  );
  const rowId = pinned === "top" ? "1" : "4";
  const toggle = page.getByRole("button", { name: `Expand row ${rowId}` });
  await expect.element(toggle).toBeInTheDocument();
  const group = container.querySelector('[data-expanded-row-id="0"]')!.parentElement!;
  await expect.poll(() => group.getBoundingClientRect().height).toBeGreaterThan(100);
  await toggle.click();
  const detail = container.querySelector(`[data-expanded-row-id="${rowId}"]`)!;
  await expect.poll(() => detail.getBoundingClientRect().height).toBeGreaterThan(detailHeight);
  const bounds = group.getBoundingClientRect();
  if (pinned === "top") expect(detail.previousElementSibling!.getBoundingClientRect().top).toBeGreaterThanOrEqual(bounds.bottom - 1);
  else await expect.poll(() => detail.getBoundingClientRect().bottom - group.getBoundingClientRect().top).toBeLessThanOrEqual(1);
});

test("detail rows animate their height on opening and closing", async () => {
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
  root.render(
    <DataTable style={{ height: 300 }}>
      <DataTableContent rowData={rows} columnDefs={columns} renderSubComponent={() => <div style={{ height: 160 }}>Details</div>} />
    </DataTable>,
  );
  await expect.element(page.getByRole("button", { name: "Expand row 0" })).toBeInTheDocument();
  const sample = async () => {
    const heights: number[] = [];
    const start = performance.now();
    while (performance.now() - start < 420) {
      await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
      heights.push(container.querySelector<HTMLElement>('[data-expanded-row-id="0"]')?.getBoundingClientRect().height ?? 0);
    }
    return heights;
  };
  (container.querySelector('[aria-label="Expand row 0"]') as HTMLElement).click();
  const opening = await sample();
  expect(
    opening.some(height => height > 5 && height < 155),
    `opening heights: ${opening}`,
  ).toBe(true);
  (container.querySelector('[aria-label="Collapse row 0"]') as HTMLElement).click();
  const closing = await sample();
  expect(
    closing.some(height => height > 5 && height < 155),
    `closing heights: ${closing}`,
  ).toBe(true);
  expect(closing.at(-1)).toBe(0);
});

test.each([
  { row: 0, height: 100, scrolls: false, oversized: false },
  { row: 5, height: 120, scrolls: true, oversized: false },
  { row: 5, height: 500, scrolls: true, oversized: true },
])("reveals a detail panel for row $row with height $height", async ({ row, height, scrolls, oversized }) => {
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
  root.render(
    <DataTable style={{ height: 300 }}>
      <DataTableContent rowData={rows} columnDefs={columns} renderSubComponent={() => <div style={{ height }}>Details</div>} />
    </DataTable>,
  );
  const toggle = page.getByRole("button", { name: `Expand row ${row}` });
  await expect.element(toggle).toBeInTheDocument();
  const viewport = container.querySelector<HTMLElement>("[data-data-table-viewport]")!;
  const before = viewport.scrollTop;
  await toggle.click();
  await new Promise(resolve => setTimeout(resolve, 500));
  const detail = container.querySelector<HTMLElement>(`[data-expanded-row-id="${row}"]`)!;
  const parent = detail.previousElementSibling!;
  const bounds = viewport.getBoundingClientRect();
  expect(viewport.scrollTop > before + 1).toBe(scrolls);
  expect(parent.getBoundingClientRect().top).toBeGreaterThanOrEqual(bounds.top + 39);
  if (!oversized) expect(detail.getBoundingClientRect().bottom).toBeLessThanOrEqual(bounds.top + viewport.clientHeight + 1);
  else expect(detail.getBoundingClientRect().top).toBeLessThan(bounds.top + viewport.clientHeight);
});

for (const action of ["sort", "search", "filter"] as const) {
  test(`animates ${action} results even when no retained row moves`, async () => {
    const animate = vi.spyOn(HTMLElement.prototype, "animate");
    function Fixture() {
      const [active, setActive] = React.useState(false);
      return (
        <>
          <button onClick={() => setActive(value => !value)}>Change results</button>
          <DataTable style={{ height: 200 }}>
            <DataTableContent
              rowData={rows}
              columnDefs={columns}
              quickFilterText={action === "search" && active ? "Item 000" : ""}
              externalFilter={action === "filter" && active ? row => row.id === 0 : undefined}
              tableOptions={{ state: { sorting: action === "sort" && active ? [{ id: "name", desc: true }] : [] } }}
            />
          </DataTable>
        </>
      );
    }
    container = document.createElement("div");
    document.body.append(container);
    root = createRoot(container);
    root.render(<Fixture />);
    await expect.element(page.getByRole("gridcell", { name: "Item 000", exact: true })).toBeInTheDocument();
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    animate.mockClear();
    await page.getByRole("button", { name: "Change results" }).click();
    await expect.poll(() => animate.mock.calls.length).toBeGreaterThan(0);
    await expect.element(page.getByRole("gridcell", { name: action === "sort" ? "Item 099" : "Item 000", exact: true })).toBeInTheDocument();
    expect(animate.mock.contexts.some(element => element instanceof HTMLElement && element.getAttribute("role") === "row")).toBe(true);
    animate.mockClear();
    await page.getByRole("button", { name: "Change results" }).click();
    await expect.poll(() => animate.mock.calls.length).toBeGreaterThan(0);
  });
}

test.each(["Item 000", "no matches"])("fades removed rows for %s and removes them when the fade finishes", async search => {
  const animate = vi.spyOn(HTMLElement.prototype, "animate");
  function Fixture() {
    const [filtered, setFiltered] = React.useState(false);
    return (
      <>
        <button onClick={() => setFiltered(true)}>Filter rows</button>
        <DataTable style={{ height: 200 }}>
          <DataTableContent rowData={rows} columnDefs={columns} quickFilterText={filtered ? search : ""} />
        </DataTable>
      </>
    );
  }
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
  root.render(<Fixture />);
  await expect.element(page.getByRole("gridcell", { name: "Item 001", exact: true })).toBeInTheDocument();
  await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  await page.getByRole("button", { name: "Filter rows" }).click();
  const index = animate.mock.contexts.findIndex(element => element instanceof HTMLElement && element.hasAttribute("data-exiting-row"));
  expect(index).toBeGreaterThanOrEqual(0);
  const ghost = animate.mock.contexts[index] as HTMLElement;
  expect(ghost.closest('[aria-hidden="true"][inert]')).not.toBeNull();
  expect(animate.mock.calls[index][0]).toEqual([{ opacity: 1 }, { opacity: 0 }]);
  await expect.element(page.getByRole("gridcell", { name: "Item 001", exact: true })).not.toBeInTheDocument();
  await expect.poll(() => container.querySelectorAll("[data-exiting-row]").length).toBe(0);
});
