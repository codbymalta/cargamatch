import styled from "styled-components";

export const Page = styled.main`
  box-sizing: border-box;
  min-height: 100vh;
  padding: ${({ theme }) => theme.spacing.l};
  background:
    radial-gradient(
      circle at 50% 35%,
      rgba(28, 61, 90, 0.2) 0%,
      transparent 52%
    ),
    ${({ theme }) => theme.colors.background.primary};

  @media (max-width: 700px) {
    padding: ${({ theme }) => theme.spacing.m};
  }
`;

export const Content = styled.div`
  width: min(100%, 740px);
  margin: 0 auto;
  padding: 64px 0 80px;

  @media (max-width: 700px) {
    padding: ${({ theme }) =>
      `${theme.spacing.xl} 0 ${theme.spacing.xxl}`};
  }
`;

export const PageIntro = styled.section`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.l};

  h1 {
    margin: 0;
    color: ${({ theme }) => theme.colors.text.primary};
    font-family: ${({ theme }) => theme.typography.fontFamily.primary};
    font-size: ${({ theme }) => theme.typography.fontSize.xxl};
    font-weight: ${({ theme }) => theme.typography.fontWeight.extrabold};
    letter-spacing: ${({ theme }) => theme.typography.letterSpacing.wider};
    line-height: ${({ theme }) => theme.typography.lineHeight.small};
  }

  p {
    margin: ${({ theme }) => `${theme.spacing.s} 0 0`};
    color: ${({ theme }) => theme.colors.text.secondary};
    font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
    font-size: ${({ theme }) => theme.typography.fontSize.xs};
    font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
    letter-spacing: ${({ theme }) => theme.typography.letterSpacing.wide};
  }

  @media (max-width: 700px) {
    align-items: flex-start;
    gap: ${({ theme }) => theme.spacing.m};

    h1 {
      font-size: ${({ theme }) => theme.typography.fontSize.xl};
      line-height: ${({ theme }) => theme.typography.lineHeight.medium};
    }

    p {
      font-size: ${({ theme }) => theme.typography.fontSize.s};
      line-height: ${({ theme }) => theme.typography.lineHeight.medium};
    }
  }
`;

export const IntroIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;

  .material-symbols-outlined {
    color: ${({ theme }) => theme.colors.brand.primary};
    font-size: 48px;
    font-variation-settings:
      "FILL" 0,
      "wght" 400,
      "GRAD" 0,
      "opsz" 48;
  }

  @media (max-width: 700px) {
    .material-symbols-outlined {
      font-size: 36px;
      font-variation-settings:
        "FILL" 0,
        "wght" 400,
        "GRAD" 0,
        "opsz" 36;
    }
  }
`;

export const Divider = styled.div`
  width: 100%;
  height: 1px;
  margin: ${({ theme }) => `${theme.spacing.xxl} 0`};
  background-color: ${({ theme }) => theme.colors.border.subtle};

  @media (max-width: 700px) {
    margin: ${({ theme }) => `${theme.spacing.xl} 0`};
  }
`;

export const FormPanel = styled.form`
  width: 100%;
  box-sizing: border-box;
  padding: ${({ theme }) => theme.spacing.xxl};
  border: 1px solid ${({ theme }) => theme.colors.border.subtle};
  border-left: 4px solid ${({ theme }) => theme.colors.brand.primary};
  background-color: ${({ theme }) => theme.colors.background.card};

  @media (max-width: 700px) {
    padding: ${({ theme }) => theme.spacing.m};
  }
`;

export const IntegrityHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: ${({ theme }) => theme.spacing.l};

  span {
    color: ${({ theme }) => theme.colors.text.secondary};
    font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
    font-size: ${({ theme }) => theme.typography.fontSize.xs};
    font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
    letter-spacing: ${({ theme }) => theme.typography.letterSpacing.wide};
  }

  strong {
    color: ${({ theme }) => theme.colors.brand.primary};
    font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
    font-size: ${({ theme }) => theme.typography.fontSize.xl};
    font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  }

  @media (max-width: 700px) {
    span {
      font-size: ${({ theme }) => theme.typography.fontSize.s};
    }
  }
`;

export const ProgressFrame = styled.div`
  width: 100%;
  height: 20px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.border.subtle};
  background-color: rgba(0, 0, 0, 0.35);

  > div {
    height: 100%;
  }
`;

export const FormSection = styled.section`
  width: 100%;
  box-sizing: border-box;
  margin-top: ${({ theme }) => theme.spacing.xl};
  padding: ${({ theme }) => theme.spacing.l};
  border: 1px solid ${({ theme }) => theme.colors.border.subtle};

  input,
  select {
    box-sizing: border-box;
    min-height: 60px;

    &:focus-visible {
      outline: 2px solid ${({ theme }) => theme.colors.brand.primary};
      outline-offset: 2px;
    }
  }

  @media (max-width: 700px) {
    margin-top: ${({ theme }) => theme.spacing.m};
    padding: ${({ theme }) => theme.spacing.m};
  }
`;

export const SectionTitle = styled.h2`
  margin: 0 0 ${({ theme }) => theme.spacing.m};
  color: ${({ theme }) => theme.colors.text.secondary};
  font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing.wide};
`;

export const FieldGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.l};
  width: 100%;
  min-width: 0;

  > * {
    min-width: 0;
  }

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.spacing.m};
  }
`;

export const FormActions = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.l};
  margin-top: ${({ theme }) => theme.spacing.xl};

  > button {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 70px;
    gap: ${({ theme }) => theme.spacing.s};

    .material-icons {
      font-size: ${({ theme }) => theme.typography.fontSize.xl};
    }

    &:focus-visible {
      outline: 2px solid ${({ theme }) => theme.colors.brand.primary};
      outline-offset: 2px;
    }
  }

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

export const FormFeedback = styled.p<{
  $variant: "success" | "error";
}>`
  margin: ${({ theme }) => `${theme.spacing.l} 0 0`};
  padding: ${({ theme }) => theme.spacing.m};
  border: 1px solid
    ${({ $variant, theme }) =>
      $variant === "success"
        ? theme.colors.status.online
        : theme.colors.status.error};
  color: ${({ $variant, theme }) =>
    $variant === "success"
      ? theme.colors.status.online
      : theme.colors.status.error};
  font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
  font-size: ${({ theme }) => theme.typography.fontSize.s};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
`;

export const AbortButton = styled.button`
  width: 100%;
  border: 1px solid ${({ theme }) => theme.colors.brand.secondary};
  background: transparent;
  color: ${({ theme }) => theme.colors.text.primary};
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  font-size: ${({ theme }) => theme.typography.fontSize.m};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  cursor: pointer;
  transition: border-color 0.2s, background-color 0.2s;

  &:hover {
    border-color: ${({ theme }) => theme.colors.text.secondary};
    background-color: rgba(255, 255, 255, 0.04);
  }

  &:disabled {
    cursor: wait;
    opacity: 0.65;
  }
`;
