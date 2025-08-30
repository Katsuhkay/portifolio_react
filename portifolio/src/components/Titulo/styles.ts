import styled from 'styled-components'

// Tipo local apenas com as props de estilo
type TituloStyleProps = {
  fontSize: number
}

// Usamos 'export const' para que o componente possa ser importado pelo nome
export const Titulo = styled.h2<TituloStyleProps>`
  color: ${({ theme }) => theme.corPrincipal};
  font-size: ${(props) => props.fontSize}px;
  font-weight: bold;
  margin-bottom: 16px;
`
