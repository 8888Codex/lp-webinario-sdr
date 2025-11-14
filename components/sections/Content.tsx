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
    <section className="bg-white py-16 lg:py-24">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
            No webinário de 45 minutos, você vai descobrir:
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-emerald-500 mx-auto rounded-full"></div>
        </div>

        <div className="space-y-8 mb-16">
          {items.map((item, index) => (
            <div 
              key={index} 
              className="flex gap-6 p-6 rounded-2xl bg-gradient-to-r from-gray-50 to-white border border-gray-100 hover:shadow-lg transition-all duration-300 transform hover:-translate-x-1"
            >
              <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl flex items-center justify-center text-3xl shadow-md">
                {item.icon}
              </div>
              <div className="flex-1">
                <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-700 leading-relaxed text-lg">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={scrollToForm}
            className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-5 px-10 rounded-xl text-lg transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
          >
            ✨ QUERO PARTICIPAR DO DIAGNÓSTICO AO VIVO
          </button>
        </div>
      </div>
    </section>
  );
}

