import { createFileRoute } from "@tanstack/react-router";
import { InstitutionalPage } from "../components/InstitutionalPage";

export const Route = createFileRoute("/eventos")({
  component: () => <InstitutionalPage
    number="05"
    eyebrow="AGENDA, EVENTOS E AÇÕES SOLIDÁRIAS"
    title="Eventos"
    highlight="& rifas"
    kind="eventos"
    intro="Participe das iniciativas solidárias e ajude a fortalecer a cultura e o esporte em nossa cidade."
    paragraphs={[
      "Os eventos do I.C.E.C.O. reúnem iniciativas culturais, esportivas, educativas e comunitárias, criando oportunidades de participação, convivência e valorização dos talentos locais.",
      "A programação pode incluir apresentações musicais, festivais, workshops, ensaios coletivos, aulas de música, atividades esportivas, ações recreativas e mobilização social.",
      "O material institucional de origem também apresenta a área “Eventos & Rifas”, destinada à divulgação de iniciativas solidárias. Quando houver rifa ativa, a página poderá informar título, descrição, prêmio, valor do bilhete, data do sorteio e instruções de participação.",
      "As informações para aquisição de bilhetes indicadas no material de origem são: solicitar a chave PIX pelo telefone (61) 3625-2993. Nenhuma rifa ou evento ativo deve ser anunciado sem confirmação da organização."
    ]}
    items={[
      {title:"Encontros culturais",description:"Apresentações, festivais, workshops, ensaios coletivos e aulas de música."},
      {title:"Atividades esportivas",description:"Torneios, campeonatos, atividades escolares, lazer e integração comunitária."},
      {title:"Eventos e rifas solidárias",description:"Espaço para divulgar iniciativas confirmadas, com informações oficiais sobre prêmio, valor, data e forma de participação."}
    ]}
    note="Não há evento ou rifa ativa confirmada nesta atualização. Datas, locais e informações de participação deverão ser inseridos pela equipe do Instituto."
  />
});