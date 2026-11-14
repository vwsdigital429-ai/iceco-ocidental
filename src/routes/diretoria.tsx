import { createFileRoute } from "@tanstack/react-router";
import { InstitutionalPage } from "../components/InstitutionalPage";
import presidenciaPhoto from "@/assets/presidencia-retrato.jpg.asset.json";
import vicePresidenciaPhoto from "@/assets/vice-presidencia-retrato.jpg.asset.json";

const board = [
  { title: "Presidência", name: "Rodrigo de Lima Silva", description: "Educador e músico com 24 anos de atuação em bandas e fanfarras em Cidade Ocidental e região. É graduado em Música, Pedagogia e História, especialista em Gestão e Orientação Educacional, Docência no Ensino Superior e Ensino Coletivo em Música, e cursa o mestrado Prof-Arte na UnB. Foi diretor municipal de Cultura (2015–2016), vice-presidente da Federação Goiana de Bandas e Fanfarras e coordenador regional da Associação Goiana de Bandas e Fanfarras (2017–2019). Como regente, conduziu grupos a títulos estaduais, nacionais e brasileiros, além de produzir projetos e eventos culturais.", image: presidenciaPhoto.url },
  { title: "Vice-presidência", description: "Apoio à presidência e integração das áreas.", image: vicePresidenciaPhoto.url },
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
        "A presidência é apresentada com o perfil de Rodrigo de Lima Silva, com base no currículo cultural encaminhado. Os demais integrantes serão identificados após o recebimento e a confirmação dos nomes e cargos oficiais.",
      ]}
      items={board}
      note="Perfil da presidência resumido a partir do currículo enviado. A presidência e a vice-presidência já aparecem com foto. As demais seis posições permanecem como estrutura organizacional e serão preenchidas após confirmação dos respectivos integrantes."
    />
  ),
});
