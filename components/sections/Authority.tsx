export default function Authority() {
  const credentials = [
    '34 empresas implementadas (faturamento R$2M–R$20M, vertical SaaS/Agência/Consultoria)',
    'R$11,8M economizados somando todos os clientes (redução de custo com SDR manual + aumento de eficiência)',
    '2.840 reuniões qualificadas extras/mês geradas (média agregada de todos os clientes ativos)',
    'Tempo médio até ROI positivo: 41 dias (mediana; alguns em 3 semanas, outros em 8)',
  ];

  return (
    <section className="bg-white py-12 lg:py-20">
      <div className="container mx-auto px-4 max-w-5xl">
        <h2 className="text-3xl lg:text-4xl font-bold text-center text-gray-900 mb-12">
          Quem está apresentando
        </h2>

        <div className="flex flex-col md:flex-row gap-8 items-start">
          {/* Foto */}
          <div className="flex-shrink-0">
            <div className="w-48 h-48 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
              <span className="text-6xl text-gray-400">👤</span>
            </div>
          </div>

          {/* Bio */}
          <div className="flex-1 space-y-6">
            <div>
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                Marcello Nicolielo
              </h3>
              <p className="text-lg text-gray-600">
                Especialista em SDR com IA · Ex-operador comercial B2B
              </p>
            </div>

            <div>
              <p className="text-gray-700 mb-4">
                Últimos 24 meses construindo o Sistema 3Q™:
              </p>
              <ul className="space-y-3">
                {credentials.map((credential, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-green-600 text-xl flex-shrink-0">✔</span>
                    <span className="text-gray-700">{credential}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quote */}
            <div className="bg-gray-50 rounded-lg p-6 border-l-4 border-green-600">
              <p className="text-gray-700 italic text-lg">
                &ldquo;Minha função é simples: pegar o lead que você já pagou pra gerar e fazer ele virar reunião qualificada. Se não aumentar SQL em 60 dias, você não paga. É assim que eu trabalho — skin in the game, sempre.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

