import { createFileRoute } from "@tanstack/react-router";
import { InstitutionalPage } from "../components/InstitutionalPage";
import presidenciaPhoto from "@/assets/presidencia-retrato.jpg.asset.json";
import vicePresidenciaPhoto from "@/assets/vice-presidencia-retrato.png.asset.json";
import tesourariaPhoto from "@/assets/tesouraria-retrato.png.asset.json";

const board = [
  { title: "Presidência", name: "Rodrigo de Lima Silva", description: "Educador e músico com 24 anos de atuação em bandas e fanfarras em Cidade Ocidental e região. É graduado em Música, Pedagogia e História, especialista em Gestão e Orientação Educacional, Docência no Ensino Superior e Ensino Coletivo em Música, e cursa o mestrado Prof-Arte na UnB. Foi diretor municipal de Cultura (2015–2016), vice-presidente da Federação Goiana de Bandas e Fanfarras e coordenador regional da Associação Goiana de Bandas e Fanfarras (2017–2019). Como regente, conduziu grupos a títulos estaduais, nacionais e brasileiros, além de produzir projetos e eventos culturais.", image: presidenciaPhoto.url },
  { title: "Vice-presidência", name: "Lucinaldo José Rodrigues de Carvalho", description: "Professor licenciado em Química (Ciências da Natureza e suas tecnologias), com pós-graduação em Docência do Ensino Superior. Tem experiência na docência de química, física e matemática no ensino médio e em pré-vestibular, além de atuação na implantação, acompanhamento, execução e avaliação de programas e projetos e na produção de eventos. Atuou em gerência comercial e consultoria, como assessor e consultor em marketing, gerente comercial e consultor de vendas empresarial. Coordenou a III Conferência Distrital do Meio Ambiente (MMA, IBAMA) e foi diretor educador ambiental da ONG ambientalista CACAGDF.", image: vicePresidenciaPhoto.url },
  { title: "Primeira tesoureira", name: "Andreia Alves", description: "Responsável pelas atividades de tesouraria e pelo apoio à organização financeira do Instituto.", image: tesourariaPhoto.url },
];

export const Route = createFileRoute("/diretoria")({
  component: () => (
    <InstitutionalPage
      number="04"
      eyebrow="GESTÃO E COMPROMISSO"
      title="Diretoria"
      highlight="institucional"
      kind="diretoria"
      intro="Conheça a presidência, a vice-presidência e a primeira tesoureira do I.C.E.C.O., que contribuem para a gestão e o fortalecimento das ações do Instituto."
      paragraphs={[
        "A diretoria é responsável por orientar o Instituto, apoiar suas equipes e zelar pelo cumprimento de sua missão cultural, esportiva e social.",
        "A diretoria reúne a presidência, a vice-presidência e a primeira tesouraria, fortalecendo a gestão institucional.",
        "A presidência é apresentada com o perfil de Rodrigo de Lima Silva, com base no currículo cultural encaminhado.",
        "A vice-presidência é apresentada com o perfil de Lucinaldo José Rodrigues de Carvalho, com base no currículo encaminhado.",
      ]}
      items={board}
      note="Os espaços de fotografia podem ser preenchidos posteriormente com as imagens oficiais dos integrantes."
    />
  ),
});
