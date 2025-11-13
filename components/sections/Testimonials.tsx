export default function Testimonials() {
  const testimonials = [
    {
      name: 'João Silva',
      role: 'CEO',
      company: 'TechSolutions Ltda',
      type: 'SaaS B2B · Faturamento R$5M/ano',
      implementation: 'Implementado em Março 2024 · ROI positivo em 6 semanas',
      quote:
        'A gente tava naquela agonia, sabe? Investindo R$18k/mês em inbound — SEO, ads, conteúdo — gerando lead pra caramba, mas qualificando só 40 por mês. Eu não conseguia explicar pro board por que o CAC só subia e a conversão ficava estagnada.\n\nMeu SDR tava esgotado. Passava o dia fazendo triagem manual: LinkedIn, e-mail, WhatsApp... e no final fechava 8–10 reuniões. O resto dos leads? Sumiram no limbo.\n\nImplementamos o Sistema 3Q™. Em 5 semanas a IA já tava qualificando melhor que o SDR junior. Hoje qualificamos 180 leads/mês com custo operacional de R$12k (menos que antes). Rentabilidade subiu 80%.\n\nMas sabe o melhor? O board parou de me questionar. Agora eles perguntam: "Como você fez isso?" em vez de "Por que o CAC tá subindo?". Mudou minha vida no C-level.',
    },
    {
      name: 'Maria Oliveira',
      role: 'Head de Vendas',
      company: 'Digital Agency XYZ',
      type: 'Agência Digital · Faturamento R$8M/ano',
      implementation: 'Implementado em Maio 2024 · 3× aumento em SQLs em 8 semanas',
      quote:
        'Sinceramente? Eu era cética. Pensei: "Vai ser mais uma ferramenta pra eu gerenciar, mais um fornecedor pra cobrar, mais complexidade no stack."\n\nMas em 3 semanas a IA já tava qualificando leads melhor que meu SDR júnior. Não é brincadeira. Ela identificava fit de ICP, Score de engajamento, momento de compra... coisas que o SDR manual pulava por pressa.\n\nO melhor de tudo foi ver meu time respirar. Eles pararam de fazer trabalho robótico (copiar/colar mensagem, preencher campo no CRM, perseguir lead frio) e passaram a fazer o que humano faz melhor: relacionamento real, consultivo, estratégico.\n\nHoje eles tão motivados de novo. Reunião de segunda-feira virou celebração, não reclamação. E a gente vendendo 40% mais. Win-win total.',
    },
  ];

  return (
    <section className="bg-gray-50 py-12 lg:py-20">
      <div className="container mx-auto px-4 max-w-5xl">
        <h2 className="text-3xl lg:text-4xl font-bold text-center text-gray-900 mb-12">
          O que líderes comerciais falam sobre o Sistema 3Q™:
        </h2>

        <div className="space-y-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg p-8 lg:p-10 relative"
            >
              {/* Aspas decorativas */}
              <div className="absolute top-4 left-4 text-8xl text-gray-100 font-serif leading-none">
                &ldquo;
              </div>

              <div className="flex flex-col md:flex-row gap-6 relative z-10">
                {/* Foto */}
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                    <span className="text-3xl text-gray-400">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                </div>

                {/* Quote */}
                <div className="flex-1">
                  <p className="text-gray-700 leading-relaxed mb-6 whitespace-pre-line">
                    {testimonial.quote}
                  </p>

                  {/* Dados */}
                  <div className="border-t border-gray-200 pt-4">
                    <p className="font-semibold text-gray-900">
                      — {testimonial.name}, {testimonial.role}
                    </p>
                    <p className="text-gray-600">
                      {testimonial.company} · {testimonial.type}
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      {testimonial.implementation}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

