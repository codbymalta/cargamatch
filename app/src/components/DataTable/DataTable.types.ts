import type { ReactNode } from "react";

export interface DataTableColumn<T> {
    id: string;
    header: ReactNode;
    render: (item: T) => ReactNode;
}

export interface DataTableProps<T> {
    columns: DataTableColumn<T>[];
    data: T[];
    getRowKey: (item: T) => string | number;
}
