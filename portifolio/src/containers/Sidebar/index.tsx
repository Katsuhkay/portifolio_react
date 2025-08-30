import Avatar from "../../components/Avatar";
import Paragrafo from "../../components/Paragrafo";
import { SidebarContainer } from "../../components/Paragrafo/styles";
import Titulo from "../../components/Titulo";

import { BotaoTema, Descricao } from "./styles";

type Props = {
  trocaTema: () => void;
}

const Sidebar = (props: Props) => (
  <>
  <aside>
    <SidebarContainer>
    <Avatar />
    <Titulo fontSize={20}>Álex Renan</Titulo>
    <Paragrafo tipo="secundario" fontSize={16}>
      Katsuhkay
    </Paragrafo>
    <Descricao tipo="principal" fontSize={12}>
      Eng. de Software
    </Descricao>
    <BotaoTema onClick={props.trocaTema}>
      Trocar tema
    </BotaoTema>
    </SidebarContainer>
  </aside>
  </>
)

export default Sidebar;