"use client";

import type { DataTableProps } from "./DataTable.types";
import {
    HeaderCell,
    StyledTable,
    TableCell,
    TableContainer,
    TableHeader,
    TableRow,
} from "./DataTable.styles";

export function DataTable<T>({
    columns,
    data,
    getRowKey,
}: DataTableProps<T>) {
    return (
        <TableContainer>
            <StyledTable>
                <TableHeader>
                    <TableRow>
                        {columns.map((column) => (
                            <HeaderCell key={column.id} scope="col">
                                {column.header}
                            </HeaderCell>
                        ))}
                    </TableRow>
                </TableHeader>

                <tbody>
                    {data.map((item) => (
                        <TableRow key={getRowKey(item)}>
                            {columns.map((column) => (
                                <TableCell key={column.id}>
                                    {column.render(item)}
                                </TableCell>
                            ))}
                        </TableRow>
                    ))}
                </tbody>
            </StyledTable>
        </TableContainer>
    );
}
