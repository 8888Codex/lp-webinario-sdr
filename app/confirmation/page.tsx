export default function Confirmation() {
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-2xl w-full bg-white rounded-lg shadow-lg p-8 lg:p-12 text-center">
        <div className="mb-6">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-4xl">✓</span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Vaga Confirmada!
          </h1>
          <p className="text-lg text-gray-700 mb-6">
            Obrigado por se inscrever no webinário Sistema 3Q™
          </p>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold text-green-800 mb-4">
            ⏰ Quarta-feira, 19h BRT
          </h2>
          <p className="text-gray-700 mb-4">
            Você receberá o link de acesso por e-mail em breve.
            <br />
            <span className="text-sm text-gray-600">
              (Verifique sua caixa de entrada e spam)
            </span>
          </p>
        </div>

        <div className="space-y-4 mb-8 text-left">
          <h3 className="font-semibold text-gray-900 mb-3">O que esperar:</h3>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-green-600">✓</span>
              <span>45 minutos de conteúdo direto ao ponto</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600">✓</span>
              <span>Diagnóstico ao vivo: calcule quanto R$ está vazando no seu funil</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600">✓</span>
              <span>Plano 30 Dias completo e copiável</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600">✓</span>
              <span>Q&A ao vivo para suas dúvidas</span>
            </li>
          </ul>
        </div>

        <div className="border-t border-gray-200 pt-6">
          <p className="text-sm text-gray-600 mb-4">
            💡 Dica: Convide um colega do seu time comercial para assistir junto!
          </p>
          <a
            href="/"
            className="inline-block bg-green-700 hover:bg-green-800 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
          >
            Voltar para a página inicial
          </a>
        </div>
      </div>
    </main>
  );
}

