import Titulo from "../../components/Titulo";
// Importe somente o componente Paragrafo
import Paragrafo from "../../components/Paragrafo";
import { GithubSecao } from "./styles";
// Remova a linha: import { P } from "../../components/Paragrafo/styles";

const Sobre = () => (
  <section>
    <Titulo fontSize={16}>Sobre mim</Titulo>
    {/* Use o componente Paragrafo aqui */}
    <Paragrafo>
      Lorem ipsum dolor sit, amet consectetur adipisicing elit. Consequuntur nemo quia aspernatur quos labore expedita repellendus, placeat ad, reprehenderit magnam perferendis recusandae facere, dolore deleniti tempora. Nulla, laudantium? Incidunt, tempora.
    </Paragrafo>
    <GithubSecao>
      <img src="https://github-readme-stats.vercel.app/api?username=Katsuhkay&show_icons=true&theme=dracula&include_all_commits=true&count_private=true" />
      <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=Katsuhkay&layout=compact&langs_count=7&theme=dracula" />
    </GithubSecao>
  </section>
)

export default Sobre;
