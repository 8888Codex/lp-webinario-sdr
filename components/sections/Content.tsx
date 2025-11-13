'use client';

export default function Content() {
  const scrollToForm = () => {
    const formElement = document.getElementById('form-section');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const items = [
    {
      icon: '📊',
      title: 'Quanto dinheiro você está queimando em leads não qualificados',
      description:
        '(diagnóstico ao vivo: você vai calcular o seu vazamento em R$/mês usando a Calculadora de Desperdício™ que vou compartilhar na tela)',
    },
    {
      icon: '🤖',
      title: 'O Sistema 3Q™ (Qualificação Quantificada por IA) que roda 24/7',
      description:
        'integrado ao seu CRM — sem trocar stack, sem onboarding de meses, sem substituir seu time (a IA trabalha *com* eles, não *contra*)',
    },
    {
      icon: '📈',
      title: 'Como triplicar reuniões qualificadas sem aumentar folha de SDR',
      description:
        '(case real detalhado: empresa R$6M, de 30 pra 90 SQLs/mês em 8 semanas, vou abrir a tela e mostrar os números do CRM deles — com permissão)',
    },
    {
      icon: '⏱️',
      title: 'O Plano 30 Dias pra implementar do zero',
      description:
        '(Semana 1: integração CRM em 10 min · Semana 2: primeiros SQLs entrando · Semana 4: ROI positivo — te mostro o checklist completo, copiável)',
    },
    {
      icon: '🛡️',
      title: 'Por que "contratar mais SDR" só piora o problema',
      description:
        '(e como escapar da armadilha de custo variável crescente que trava o board de aprovar expansão comercial — a matemática que ninguém mostra)',
    },
  ];

  return (
    <section className="bg-white py-12 lg:py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-3xl lg:text-4xl font-bold text-center text-gray-900 mb-12">
          No webinário de 45 minutos, você vai descobrir:
        </h2>

        <div className="space-y-6 mb-12">
          {items.map((item, index) => (
            <div key={index} className="flex gap-4">
              <div className="flex-shrink-0 text-4xl">{item.icon}</div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-700 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={scrollToForm}
            className="bg-green-700 hover:bg-green-800 text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors duration-200"
          >
            QUERO PARTICIPAR DO DIAGNÓSTICO AO VIVO
          </button>
        </div>
      </div>
    </section>
  );
}

