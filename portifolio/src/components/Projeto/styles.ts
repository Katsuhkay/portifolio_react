import styled, { createGlobalStyle } from "styled-components";


export const Card = styled.div`
  border: 1px solid ${props => props.theme.corDaBorda};
  padding: 16px;
`

export const LinkBotao = styled.a`
  color: ${({ theme }) => theme.corDeFundo};
  font-size: 14px;
  text-decoration: none;
  background-color: ${({ theme }) => theme.corDeFundoBotão};
  padding: 8px;
  display: inline-block;
  margin-top: 24px;
`