import { createFileRoute } from "@tanstack/react-router";
import { InstitutionalPage } from "../components/InstitutionalPage";

export const Route = createFileRoute("/cultura")({
  component: () => <InstitutionalPage
    number="02"
    eyebrow="ARTE, EDUCAÇÃO E EXPRESSÃO"
    title="Fanfarra"
    highlight="Jorge Amado"
    kind="cultura"
    intro="Música que educa, disciplina que transforma e conquistas que representam Cidade Ocidental."
    paragraphs={[
      "A Corporação Musical Fanfarra Jorge Amado, vinculada ao Colégio Estadual Jorge Amado, em Cidade Ocidental, Goiás, construiu uma trajetória marcada pela música, pela educação, pela disciplina e pela representação cultural de sua cidade.",
      "Mais do que uma banda escolar, a Fanfarra Jorge Amado tornou-se um projeto de formação para crianças, adolescentes e jovens da comunidade, criando oportunidades de aprendizado musical, convivência, responsabilidade, disciplina e participação cultural.",
      "O grupo foi criado em 2013 pelo professor Rodrigo de Lima Silva, inicialmente com o objetivo de realizar apresentações em eventos do município. O início foi marcado pela falta de recursos: foram utilizados instrumentos disponíveis na escola e outros emprestados por amigos. A partir dessa estrutura inicial começou a formação dos estudantes.",
      "Desde sua criação, mais de 300 jovens, a partir dos dez anos de idade, já haviam passado pela banda até 2020. O projeto ultrapassa os resultados em campeonatos: funciona também como espaço de formação para sucessivas gerações de estudantes.",
      "A participação exige disciplina, concentração, responsabilidade, pontualidade, trabalho coletivo, coordenação motora, respeito à hierarquia e compromisso com os ensaios. Cada apresentação e competição representa uma oportunidade de aprendizado e novas experiências.",
      "O histórico institucional registra conquistas estaduais, brasilienses e nacionais. A corporação foi Campeã Brasileira em 2023 e novamente em 2025, tornando-se Bicampeã Brasileira. Também acumulou títulos goianos e brasilienses em diferentes anos.",
      "Em 2023, a Câmara Municipal de Cidade Ocidental reconheceu publicamente a trajetória do professor Rodrigo de Lima, fundador e regente da corporação, concedendo-lhe por unanimidade a honraria “Orgulho Nosso”.",
      "A Fanfarra Jorge Amado é uma história de transformação através da música. Cada nova geração de estudantes representa um novo capítulo, mantendo o propósito de ensinar através da música, formar através da disciplina e representar Cidade Ocidental com orgulho."
    ]}
    items={[
      {title:"2013 · Fundação",description:"Criação do grupo no Colégio Estadual Jorge Amado, idealizado pelo professor Rodrigo Lima, com poucos instrumentos e estrutura inicial limitada."},
      {title:"2017 e 2018 · Primeiras conquistas",description:"Títulos do Campeonato Goiano e do Campeonato Brasiliense, além de participação em competição realizada em Sergipe."},
      {title:"2019 · Cenário nacional",description:"Vice-campeã brasileira e campeã brasiliense. Há registro de título goiano neste ano, indicado no material de origem como informação a confirmar."},
      {title:"2022 a 2024 · Consolidação",description:"Novas conquistas goianas e brasilienses, incluindo os títulos de 2023 e 2024. Em 2023, a fanfarra também conquistou o Campeonato Brasileiro."},
      {title:"2025 · Bicampeonato Brasileiro",description:"Campeã Goiana, Campeã Brasiliense e Bicampeã Brasileira, em Amparo (SP), além de 2º lugar na 2ª Copa América Virtual."},
      {title:"Formação musical",id:"musica",description:"Mais de 300 jovens atendidos ao longo da trajetória registrada até 2020, com música, convivência, responsabilidade e participação cultural."},
      {title:"Fanfarra Jorge Amado",id:"fanfarra",description:"Corporação musical criada em 2013 pelo professor Rodrigo de Lima Silva, vinculada ao Colégio Estadual Jorge Amado e representante de Cidade Ocidental em apresentações e competições."},
      {title:"Artistas",id:"artistas",description:"Espaço para apresentar artistas, músicos e talentos que participam das ações culturais do Instituto. Os perfis poderão ser acrescentados pela equipe."},
      {title:"Teatro",id:"teatro",description:"Espaço destinado à divulgação de atividades, oficinas, apresentações e projetos de teatro promovidos ou apoiados pelo Instituto."}
    ]}
    note="O material de origem apresenta um registro goiano de 2019 como informação a confirmar por certificado antes de alterar a contagem oficial de títulos. A galeria de fotos e vídeos será preenchida posteriormente no Lovable."
  />
});