import { DataTableInstance } from './DataTable.types';
import * as React from "react";
type DataTablePaginationProps<T extends object> = {
    table: DataTableInstance<T>;
    paginationPageSizeSelector: readonly number[];
    disabled: boolean;
    label?: string;
};
export declare function DataTablePagination<T extends object>({ table, paginationPageSizeSelector, disabled, label, }: DataTablePaginationProps<T>): React.JSX.Element;
export {};
//# sourceMappingURL=DataTablePagination.d.ts.map