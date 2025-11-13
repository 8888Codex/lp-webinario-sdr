export default function TargetAudience() {
  const shouldAttend = [
    'Você investe em inbound (SEO, conteúdo, ads, webinars) e gera 50+ leads/mês',
    'Qualifica menos de 40% dos leads (o resto evapora, fica no limbo ou vira "follow-up eterno")',
    'Usa CRM profissional (HubSpot, Pipedrive, RD Station, Salesforce…) e quer integrar sem trocar tudo',
    'Faturamento R$2M–R$20M e precisa escalar comercial sem dobrar o time (CAC tá apertando, board cobrando)',
    'Cansou de explicar pro board/sócios por que o CAC sobe e a conversão não acompanha (quer dados, não desculpas)',
  ];

  const shouldNotAttend = [
    'Você faz só outbound frio (cold calling/e-mail, sem inbound) — a IA funciona melhor com demanda gerada',
    'Gera menos de 30 leads/mês — volume ainda não justifica automação (foca em gerar mais demanda primeiro)',
    'Está satisfeito com a taxa de qualificação atual (se tá funcionando, não mexa)',
    'Não tem orçamento pra investir R$2k–12k/mês em otimização comercial nos próximos 6 meses',
  ];

  return (
    <section className="bg-gray-50 py-12 lg:py-20">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="text-3xl lg:text-4xl font-bold text-center text-gray-900 mb-12">
          Este webinário é pra você se:
        </h2>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Coluna Esquerda - Deve Assistir */}
          <div className="bg-white rounded-lg shadow-md p-6 lg:p-8">
            <h3 className="text-xl font-bold text-green-700 mb-6">
              ✅ Deve Assistir
            </h3>
            <ul className="space-y-4">
              {shouldAttend.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-green-600 text-xl flex-shrink-0">✅</span>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna Direita - Não É Pra Você */}
          <div className="bg-white rounded-lg shadow-md p-6 lg:p-8">
            <h3 className="text-xl font-bold text-red-600 mb-6">
              ❌ Não É Pra Você
            </h3>
            <ul className="space-y-4">
              {shouldNotAttend.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-red-600 text-xl flex-shrink-0">❌</span>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Nota */}
        <div className="mt-12 text-center">
          <p className="text-lg text-gray-700 italic">
            💡 Dica: Se você marcou 3+ itens da coluna esquerda,
            <br />
            este webinário pode ser a peça que faltava pra destravar seu comercial.
          </p>
        </div>
      </div>
    </section>
  );
}

