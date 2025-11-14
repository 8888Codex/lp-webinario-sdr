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
    <section className="relative bg-gradient-to-br from-red-50 via-white to-orange-50 py-16 lg:py-20 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-100 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
      </div>

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        {/* Título */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-100 rounded-full mb-4">
            <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
            <span className="text-sm font-semibold text-red-700">URGENTE</span>
          </div>
          <h3 className="text-3xl lg:text-4xl font-extrabold text-red-600 mb-4">
            ⚠️ Últimas 9 vagas — Turmas limitadas a 30 pessoas
          </h3>
          <p className="text-xl text-gray-700 font-medium">
            pra dar atenção individual no diagnóstico ao vivo
          </p>
        </div>

        {/* Texto */}
        <div className="text-center mb-10">
          <p className="text-xl text-gray-700 mb-2">
            21 líderes comerciais de empresas R$2M–R$20M já confirmaram presença.
          </p>
          <p className="text-2xl font-bold text-red-600">
            Restam apenas 9 vagas.
          </p>
        </div>

        {/* Barra de Progresso */}
        <div className="max-w-2xl mx-auto mb-16">
          <ProgressBar />
        </div>

        {/* Mini-Testemunhos */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center mb-3 shadow-md">
                  <span className="text-2xl font-bold text-white">
                    {testimonial.company.charAt(0)}
                  </span>
                </div>
                <h4 className="font-bold text-gray-900 text-lg">{testimonial.company}</h4>
                <p className="text-sm text-gray-600 font-medium">{testimonial.type}</p>
              </div>
              <p className="text-gray-700 italic leading-relaxed">&ldquo;{testimonial.quote}&rdquo;</p>
            </div>
          ))}
        </div>

        {/* Estatísticas Alternativas */}
        <div className="grid md:grid-cols-3 gap-6 text-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="text-5xl mb-4">📊</div>
            <div className="text-4xl font-extrabold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-2">2,8×</div>
            <div className="text-sm text-gray-600 font-medium">
              Média de aumento em SQLs qualificados
            </div>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="text-5xl mb-4">⏱️</div>
            <div className="text-4xl font-extrabold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent mb-2">41 dias</div>
            <div className="text-sm text-gray-600 font-medium">
              ROI positivo (mediana)
            </div>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="text-5xl mb-4">💰</div>
            <div className="text-4xl font-extrabold bg-gradient-to-r from-emerald-600 to-green-700 bg-clip-text text-transparent mb-2">R$347k</div>
            <div className="text-sm text-gray-600 font-medium">
              Economizados em custo SDR (média por cliente, 12 meses)
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

