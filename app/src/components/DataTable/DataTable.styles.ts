import styled from "styled-components";

export const TableContainer = styled.div`
    width: 100%;
    overflow-x: auto;
`;

export const StyledTable = styled.table`
    width: 100%;
    border-collapse: collapse;
`;

export const TableHeader = styled.thead`
    background-color: ${({ theme }) => theme.colors.background.secondary};
`;

export const HeaderCell = styled.th`
    padding: ${({ theme }) => theme.spacing.m};
    border-bottom: 1px solid ${({ theme }) => theme.colors.border.subtle};

    color: ${({ theme }) => theme.colors.text.secondary};
    font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
    font-size: ${({ theme }) => theme.typography.fontSize.xs};
    font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
    letter-spacing: ${({ theme }) => theme.typography.letterSpacing.wide};
    text-align: left;
    text-transform: uppercase;
`;

export const TableRow = styled.tr`
    border-bottom: 1px solid ${({ theme }) => theme.colors.border.subtle};
`;

export const TableCell = styled.td`
    padding: ${({ theme }) => theme.spacing.m};

    color: ${({ theme }) => theme.colors.text.primary};
    font-size: ${({ theme }) => theme.typography.fontSize.m};
    text-align: left;
`;
