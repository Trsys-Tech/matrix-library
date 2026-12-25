import type { DataTableContentProps, DataTableServerPagination } from "../src";

type Row = { id: number };
type TableOptions = NonNullable<DataTableContentProps<Row>["tableOptions"]>;

const config = { state: { pageIndex: 0, pageSize: 25 }, onChange: () => {} };

export const byRowCount: DataTableServerPagination = { ...config, rowCount: 0 };
export const byPageCount: DataTableServerPagination = { ...config, pageCount: 5 };
// @ts-expect-error Server pagination requires a count.
export const missingCount: DataTableServerPagination = config;
// @ts-expect-error Server pagination accepts only one count.
export const bothCounts: DataTableServerPagination = { ...config, rowCount: 100, pageCount: 4 };

// @ts-expect-error Server pagination is configured through the pagination prop.
export const manualTableOptions: TableOptions = { manualPagination: true };
// @ts-expect-error Counts are configured through the pagination prop.
export const rowCountTableOptions: TableOptions = { rowCount: 100 };
// @ts-expect-error Counts are configured through the pagination prop.
export const pageCountTableOptions: TableOptions = { pageCount: 4 };
