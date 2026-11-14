import { createFileRoute } from "@tanstack/react-router";
import { InstitutionalPage } from "../components/InstitutionalPage";

export const Route = createFileRoute("/galeria")({
  component: () => <InstitutionalPage
    number="06"
    eyebrow="REGISTROS DA NOSSA HISTÓRIA"
    title="Galeria de"
    highlight="momentos"
    kind="galeria"
    intro="Workshops, festivais, ensaios coletivos, aulas de música, atividades esportivas e ações comunitárias em Cidade Ocidental (GO)."
    paragraphs={[
      "A galeria do I.C.E.C.O. é o espaço para reunir registros das atividades culturais, esportivas, educativas e sociais realizadas pelo Instituto.",
      "O material de origem identifica registros de workshops de bandas e fanfarras em Cidade Ocidental (2017) e Novo Gama/GO (2018), festival de bandas e fanfarras em Novo Gama/GO, ensaios coletivos da Corporação Musical Fanfarra Jorge Amado e aulas de música com teoria e prática.",
      "As fotografias e vídeos ajudam a contar a história de quem participa, ensina, apoia e constrói cada iniciativa. A publicação de imagens deve respeitar as autorizações de uso e a privacidade das pessoas retratadas."
    ]}
    items={[
      {title:"Espaço para fotos 01",description:"Insira aqui uma fotografia de workshop, festival ou apresentação."},
      {title:"Espaço para fotos 02",description:"Insira aqui uma fotografia de ensaio coletivo ou aula de música."},
      {title:"Espaço para fotos 03",description:"Insira aqui uma fotografia de atividade esportiva ou ação comunitária."},
      {title:"Espaço para vídeos",description:"Insira aqui vídeos institucionais, apresentações e registros de eventos."}
    ]}
    note="Os espaços desta página são reservados para você adicionar fotos e vídeos diretamente pelo Lovable. O pacote enviado contém referências de mídia, mas não foi importado nenhum arquivo de foto ou vídeo."
  />
});