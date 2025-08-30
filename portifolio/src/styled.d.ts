// Importe o styled-components para poder sobrescrever os tipos
import 'styled-components'

// Importe o seu tema para que possamos extrair o tipo dele
import temaLight from './themes/light'

// Crie um tipo chamado ThemeType que será inferido a partir do objeto temaLight
type ThemeType = typeof temaLight

// Sobrescreva o DefaultTheme do styled-components com o nosso ThemeType
declare module 'styled-components' {
  export interface DefaultTheme extends ThemeType {}
}
