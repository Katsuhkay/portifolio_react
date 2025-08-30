import styled from 'styled-components'

// Remova a linha: import { Props } from '.'

// Adicione a prop fontSize a este tipo local
type ParagrafoStyleProps = {
  tipo?: 'principal' | 'secundario'
  fontSize?: number
}

// O resto do seu código já estava quase perfeito
export const P = styled.p<ParagrafoStyleProps>`
  /* A lógica para o font-size está correta! */
  font-size: ${(props) => (props.fontSize ? props.fontSize + 'px' : '14px')};
  line-height: 22px;
  color: ${(props) => (props.tipo === 'principal' ? props.theme.corPrincipal : props.theme.corSecundaria)};
`

export const SidebarContainer = styled.div`
  position: sticky;
  top: 80px;
  left: 0;

  @media (max-width: 768px) {
    margin-bottom: 40px;
    text-align: center;
  }
`