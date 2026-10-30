import styled from 'styled-components';

export const Badge = styled.div`
  display: inline-block;
  border: 1px solid #f7931e;
  color: #f7931e;
  font-size: 0.7rem;
  padding: 0.2rem 0.5rem;
  width: fit-content;
  margin-bottom: 1.5rem;
`;

export const MainTitle = styled.h1`
  font-size: 3.2rem;
  font-weight: 900;
  line-height: 1.1;
  text-transform: uppercase;
  margin-bottom: 1.5rem;

  span {
    color: #f7931e;
    display: block;
  }

  @media (max-width: 600px) {
    font-size: clamp(2rem, 10vw, 2.5rem);
  }
`;
