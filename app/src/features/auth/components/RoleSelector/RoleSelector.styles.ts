import styled from "styled-components";

export const RoleSelectorContainer = styled.div`
  display: flex;
  gap: 13px;
  margin-bottom: 32px;
`;

export const RoleButton = styled.button<{ $isActive: boolean }>`
  flex: 1;
  padding: 13px;
  border: ${({ $isActive }) =>
    $isActive ? "2px solid #f57c00" : "1px solid rgba(255, 255, 255, 0.15)"};
  background: transparent;
  color: ${({ $isActive }) => ($isActive ? "#f57c00" : "#b0bec5")};
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  cursor: pointer;

  &:hover {
    border-color: #f57c00;
    color: #f57c00;
  }
`;