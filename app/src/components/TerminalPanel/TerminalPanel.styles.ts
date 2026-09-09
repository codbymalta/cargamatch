import styled from "styled-components";

export const PanelContainer = styled.section`
  border: 1px solid ${({ theme }) => theme.colors.border.subtle};
  border-top: 2px solid ${({ theme }) => theme.colors.brand.primary};
  background-color: ${({ theme }) => theme.colors.background.card};
`;

export const PanelHeader = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${({ theme }) => theme.spacing.m};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border.subtle};
`;

export const PanelTitle = styled.h2`
  margin: 0;
  color: ${({ theme }) => theme.colors.text.primary};
  font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
  font-size: ${({ theme }) => theme.typography.fontSize.m};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
`;

export const PanelContent = styled.div`
  padding: ${({ theme }) => theme.spacing.l};
`;