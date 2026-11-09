import { createFileRoute } from "@tanstack/react-router";
import { InstitutionalPage } from "../components/InstitutionalPage";
import presidenciaPhoto from "@/assets/presidencia-retrato.jpg.asset.json";

const board = [
  { title: "Presidência", description: "Representação institucional e coordenação geral.", image: presidenciaPhoto.url },
  { title: "Vice-presidência", description: "Apoio à presidência e integração das áreas." },
  { title: "Secretaria-geral", description: "Organização documental, atas e comunicação institucional." },
  { title: "Diretoria financeira", description: "Planejamento, acompanhamento financeiro e prestação de contas." },
  { title: "Diretoria de cultura", description: "Planejamento e acompanhamento dos projetos culturais." },
  { title: "Diretoria de esporte", description: "Coordenação das iniciativas e atividades esportivas." },
  { title: "Diretoria social", description: "Articulação de ações sociais e comunitárias." },
  { title: "Diretoria de projetos e parcerias", description: "Desenvolvimento de projetos e relacionamento com parceiros." },
];

export const Route = createFileRoute("/diretoria")({
  component: () => (
    <InstitutionalPage
      number="04"
      eyebrow="GESTÃO E COMPROMISSO"
      title="Diretoria"
      highlight="institucional"
      kind="diretoria"
      intro="Uma equipe de oito integrantes dedicada à gestão, à transparência e ao fortalecimento das ações do I.C.E.C.O. em Cidade Ocidental."
      paragraphs={[
        "A diretoria é responsável por orientar o Instituto, apoiar suas equipes e zelar pelo cumprimento de sua missão cultural, esportiva e social.",
        "A estrutura abaixo apresenta oito áreas de atuação para uma apresentação institucional clara e profissional. A nomenclatura dos cargos deve ser conferida com o estatuto e com a composição oficialmente eleita.",
        "Os nomes e as fotografias dos representantes serão publicados após o envio e a validação das informações oficiais. Assim, evitamos atribuir cargos ou identidades sem confirmação.",
      ]}
      items={board}
      note="Estrutura de oito posições apresentada como modelo organizacional. Envie os nomes, cargos oficiais e fotos autorizadas para personalizarmos os oito perfis."
    />
  ),
});
