import ProgressBar from '@/components/ui/ProgressBar';

export default function Urgency() {
  const testimonials = [
    {
      company: 'Empresa A',
      type: 'SaaS B2B · R$8M/ano',
      quote: 'De 40 pra 120 reuniões/mês. Mesma equipe, zero contratação.',
    },
    {
      company: 'Empresa B',
      type: 'Agência · R$5M/ano',
      quote: 'Economizamos R$22k/mês em SDR manual. ROI em 6 semanas.',
    },
    {
      company: 'Empresa C',
      type: 'Consultoria · R$12M/ano',
      quote: 'Finalmente o inbound paga a conta. Board parou de questionar.',
    },
  ];

  return (
    <section className="bg-gray-50 py-12 lg:py-16">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Título */}
        <div className="text-center mb-8">
          <h3 className="text-2xl lg:text-3xl font-bold text-red-600 mb-4">
            ⚠️ Últimas 9 vagas — Turmas limitadas a 30 pessoas
          </h3>
          <p className="text-lg text-gray-700">
            pra dar atenção individual no diagnóstico ao vivo
          </p>
        </div>

        {/* Texto */}
        <div className="text-center mb-8">
          <p className="text-lg text-gray-700">
            21 líderes comerciais de empresas R$2M–R$20M já confirmaram presença.
            <br />
            <span className="font-semibold">Restam 9 vagas.</span>
          </p>
        </div>

        {/* Barra de Progresso */}
        <div className="max-w-2xl mx-auto mb-12">
          <ProgressBar />
        </div>

        {/* Mini-Testemunhos */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md p-6 border border-gray-200"
            >
              <div className="mb-4">
                <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center mb-3">
                  <span className="text-2xl font-bold text-gray-400">
                    {testimonial.company.charAt(0)}
                  </span>
                </div>
                <h4 className="font-semibold text-gray-900">{testimonial.company}</h4>
                <p className="text-sm text-gray-600">{testimonial.type}</p>
              </div>
              <p className="text-gray-700 italic">&ldquo;{testimonial.quote}&rdquo;</p>
            </div>
          ))}
        </div>

        {/* Estatísticas Alternativas (caso não tenha logos) */}
        <div className="mt-12 grid md:grid-cols-3 gap-6 text-center">
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="text-4xl mb-2">📊</div>
            <div className="text-2xl font-bold text-gray-900 mb-1">2,8×</div>
            <div className="text-sm text-gray-600">
              Média de aumento em SQLs qualificados
            </div>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="text-4xl mb-2">⏱️</div>
            <div className="text-2xl font-bold text-gray-900 mb-1">41 dias</div>
            <div className="text-sm text-gray-600">
              ROI positivo (mediana)
            </div>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="text-4xl mb-2">💰</div>
            <div className="text-2xl font-bold text-gray-900 mb-1">R$347k</div>
            <div className="text-sm text-gray-600">
              Economizados em custo SDR (média por cliente, 12 meses)
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

