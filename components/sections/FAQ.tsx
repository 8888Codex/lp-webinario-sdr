import Accordion from '@/components/ui/Accordion';

export default function FAQ() {
  const faqItems = [
    {
      question: '❓ Quanto tempo dura o webinário?',
      answer:
        '45 minutos de conteúdo direto + 10 minutos de Q&A ao vivo. Nada de enrolação. Vou mostrar tela, números reais, cases, calculadora ao vivo. Se você tiver reunião depois, consegue sair no minuto 45 com o essencial.',
    },
    {
      question: '❓ Vou receber um pitchzaço disfarçado de aula?',
      answer:
        'Não. Você vai sair com diagnóstico (quanto R$ tá vazando nos leads não qualificados) e plano (como corrigir, passo a passo). Sim, vou oferecer algo no final (seria desonesto não oferecer, se fizer sentido pro seu caso). Mas se não encaixar no seu cenário — volume baixo, budget apertado, timing ruim — eu mesmo vou te falar. Prefiro 10 clientes certos que 100 errados.',
    },
    {
      question: '❓ Eu não sou técnico. Consigo acompanhar?',
      answer:
        'Sim. Zero jargão. Tudo em português claro, sem "machinelearningês". Vou mostrar demonstração ao vivo no tipo de CRM que você usa (HubSpot, Pipedrive, RD, Salesforce). Se você sabe abrir seu CRM e olhar um funil, você acompanha tranquilo.',
    },
    {
      question: '❓ Posso assistir gravado depois se não conseguir ao vivo?',
      answer:
        'Sim, envio replay por e-mail (fica disponível 72h). Mas tem um porém: o diagnóstico ao vivo personalizado — onde você preenche seus números na Calculadora de Desperdício™ e eu te mostro quanto tá vazando — é só pra quem participa ao vivo. O replay é passivo; o ao vivo é interativo e mais valioso.',
    },
    {
      question: '❓ Quanto custa implementar o Sistema 3Q™ depois?',
      answer:
        'De R$2k a R$12k/mês conforme volume de leads, complexidade do CRM e nível de customização (regras de qualificação, integrações extras, suporte). Payback médio: 6 semanas (alguns clientes em 3, outros em 8, depende do CAC atual e ticket médio).\n\nNo webinário, vou te mostrar a calculadora de ROI com os seus números, pra você saber exatamente quanto economiza e em quanto tempo paga. Transparência total.',
    },
    {
      question: '❓ Funciona com meu CRM [HubSpot/Pipedrive/RD Station/outro]?',
      answer:
        'Sim, integramos nativamente com HubSpot, Pipedrive, RD Station e Salesforce via API. Tempo de integração: ~10 minutos (literalmente: conectar conta, mapear campos, ativar).\n\nSe você usa CRM menos comum (Agendor, Bling, Moskit…), a gente avalia viabilidade técnica na call estratégica (90% dos casos, dá sim). Se usa planilha ou não tem CRM, precisa implementar um antes (te ajudo a escolher o mais barato e simples pro seu caso).',
    },
  ];

  return (
    <section className="bg-white py-12 lg:py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-3xl lg:text-4xl font-bold text-center text-gray-900 mb-12">
          Perguntas frequentes:
        </h2>

        <Accordion items={faqItems} />
      </div>
    </section>
  );
}

