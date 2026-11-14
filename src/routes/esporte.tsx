import { createFileRoute } from "@tanstack/react-router";
import { InstitutionalPage } from "../components/InstitutionalPage";

export const Route = createFileRoute("/esporte")({
  component: () => <InstitutionalPage
    number="03"
    eyebrow="SAÚDE, CONVIVÊNCIA E INCLUSÃO"
    title="Esporte e"
    highlight="lazer"
    kind="esporte"
    intro="Atividades esportivas, lazer e espaços de convivência que estimulam saúde, inclusão e participação comunitária."
    paragraphs={[
      "O I.C.E.C.O. incentiva e organiza atividades esportivas, paradesportivas, de lazer e de iniciação esportiva, incluindo torneios, campeonatos e olimpíadas escolares, visando à inclusão social e à promoção da saúde.",
      "O Ginásio de Esportes Lindolfo Lima Neto, conhecido popularmente como Ginásio Lindolfo Lima, é apresentado no material institucional de origem como a principal e mais tradicional instalação esportiva coberta de Cidade Ocidental, Goiás. Fica na SQ 13, Área Especial – Centro, e também serve como sede da Secretaria Municipal de Esporte, Lazer e Juventude.",
      "Construído há mais de 20 anos, o ginásio recebeu sua primeira grande reforma, entregue em agosto de 2020. A reforma incluiu pintura, ampliação da quadra, iluminação LED e restauração de banheiros e arquibancadas.",
      "O espaço possui quadra poliesportiva coberta, vestiários e área administrativa. Recebe competições municipais e estaduais, atividades escolares e é citado como sede do projeto social “Pequenos Atletas Grandes Cidadãos”.",
      "O esporte e o lazer são caminhos para fortalecer vínculos, incentivar hábitos saudáveis, desenvolver disciplina, respeito, cooperação e espírito de equipe."
    ]}
    items={[
      {title:"Modalidades",description:"Vôlei, handebol, futsal, futebol de 7, futebol de campo, vôlei de praia e basquetebol, conforme as frentes listadas no menu do material de origem."},
      {title:"História e estrutura",description:"Ginásio com quadra poliesportiva coberta, vestiários e área administrativa; reforma entregue em agosto de 2020, com melhorias na quadra, iluminação, banheiros e arquibancadas."},
      {title:"Uso comunitário",description:"Palco de competições municipais, estaduais e atividades escolares, além de espaço associado ao projeto social “Pequenos Atletas Grandes Cidadãos”."},
      {title:"Vôlei",id:"volei",description:"Modalidade esportiva listada no menu institucional de origem."},
      {title:"Handebol",id:"handebol",description:"Modalidade esportiva listada no menu institucional de origem."},
      {title:"Futsal",id:"futsal",description:"Modalidade esportiva listada no menu institucional de origem."},
      {title:"Futebol de 7",id:"futebol-de-7",description:"Modalidade esportiva listada no menu institucional de origem."},
      {title:"Futebol de campo",id:"futebol-de-campo",description:"Modalidade esportiva listada no menu institucional de origem."},
      {title:"Vôlei de praia",id:"volei-de-praia",description:"Modalidade esportiva listada no menu institucional de origem."},
      {title:"Basquetebol",id:"basquetebol",description:"Modalidade esportiva listada no menu institucional de origem."},
      {title:"Filiados",id:"filiados",description:"Espaço para informações sobre filiação e participação nas atividades esportivas do Instituto."}
    ]}
    note="O material de origem informa funcionamento de segunda a sexta, das 8h às 18h, com reservas disponíveis. Confirme os horários diretamente com a administração antes de divulgar como agenda atual."
  />
});