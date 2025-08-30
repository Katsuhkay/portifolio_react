import styled from "styled-components";
import { P } from "../../components/Paragrafo/styles";

export const Descricao = styled(P)`
  margin-bottom: 40px;
  margin-top: 24px;
`;


export const BotaoTema = styled.button`
  font-size: 10px;
  font-weight: bold;
  color: ${({ theme }) => theme.corDeFundo};
  border-radius: 12px;
  padding: 8px;
  background-color: ${({ theme }) => theme.corPrincipal};
  cursor: pointer;
`

