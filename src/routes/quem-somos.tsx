import { createFileRoute } from "@tanstack/react-router";
import { InstitutionalPage } from "../components/InstitutionalPage";

export const Route = createFileRoute("/quem-somos")({
  component: () => <InstitutionalPage
    number="01"
    eyebrow="INSTITUCIONAL · NOSSA HISTÓRIA"
    title="Quem"
    highlight="somos"
    kind="quem"
    intro="O Instituto Cultural e Esportivo de Cidade Ocidental – I.C.E.C.O. promove cultura, esporte, educação e assistência social, com atendimento gratuito e sem discriminação."
    paragraphs={[
      "O Instituto Cultural e Esportivo de Cidade Ocidental – I.C.E.C.O., fundado em 22 de abril de 2016 e registrado sob o CNPJ 26.141.602/0001-52, é uma organização da sociedade civil de direito privado, de caráter filantrópico e sem fins lucrativos. Com sede em Cidade Ocidental, Goiás, e atuação em nível nacional, dedica seus esforços à promoção de atividades e estratégias de relevância pública e social, com foco no atendimento gratuito e sem discriminação a quem mais precisa.",
      "Nascemos da convicção de que a cultura, o esporte, a educação e a assistência social são pilares fundamentais para o desenvolvimento humano e a construção de uma sociedade mais justa e igualitária. Por isso, o I.C.E.C.O. atua como agente de transformação, promovendo inclusão e oportunidades para indivíduos de todas as idades, etnias, gêneros e condições sociais.",
      "Trabalhamos para valorizar as pessoas, fortalecer a participação comunitária e ampliar o acesso a oportunidades de aprendizado, expressão, convivência e cidadania."
    ]}
    items={[
      {title:"Proteção e Desenvolvimento Social",description:"Serviços socioassistenciais para crianças, adolescentes, jovens e idosos em situação de vulnerabilidade, em articulação com o SUAS. Também promovemos integração ao mercado de trabalho por meio de cursos de qualificação profissional e oficinas socioeducativas."},
      {title:"Cultura e Arte",description:"Fomento à produção musical, espetáculos artísticos, festivais e mostras. Desenvolvemos ensino de arte e cultura por meio de cursos, workshops e formação em música, dança, teatro, artes visuais e audiovisual."},
      {title:"Esporte e Lazer",description:"Incentivo e organização de atividades esportivas, paradesportivas, de lazer e iniciação esportiva, incluindo torneios, campeonatos e olimpíadas escolares, visando à inclusão social e à promoção da saúde."},
      {title:"Cidadania e Meio Ambiente",description:"Ações em defesa da qualidade de vida, proteção e regeneração do ecossistema, promoção do voluntariado e combate a todas as formas de preconceito e discriminação."},
      {title:"Transparência e Independência",description:"Atuação orientada pelos princípios da legalidade, impessoalidade, moralidade, publicidade, economicidade e eficiência. Os recursos são reinvestidos na manutenção e no desenvolvimento dos programas, sem distribuição de excedentes operacionais."},
      {title:"10 anos de história",id:"10-anos",description:"Fundado em 22 de abril de 2016, o I.C.E.C.O. celebra uma década de atuação em cultura, esporte, educação e cidadania em Cidade Ocidental."}
    ]}
    note="O I.C.E.C.O. mantém independência de interesses lucrativos ou político-partidários e busca parcerias públicas e privadas, nacionais e internacionais, para ampliar o alcance de sua missão."
  />
});