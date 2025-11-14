import Form from '@/components/ui/Form';
import TrustBar from '@/components/ui/TrustBar';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-gray-50 via-white to-gray-50 py-16 lg:py-24 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-green-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Coluna Esquerda - Copy */}
          <div className="lg:col-span-3 space-y-8">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-50 to-orange-50 rounded-full border border-red-100 shadow-sm">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-600"></span>
              </span>
              <span className="text-sm font-semibold text-red-700">AO VIVO · Quarta-feira, 19h BRT · Vagas limitadas</span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight tracking-tight">
                Como Qualificar{' '}
                <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  3× Mais Leads
                </span>
                <br />
                <span className="text-gray-800">Sem Contratar Mais Gente</span>
              </h1>
              <p className="text-lg text-gray-500 font-medium">
                (e parar de explicar pro board por que o CAC só sobe)
              </p>
            </div>

            {/* Subheadline */}
            <div className="space-y-3">
              <h2 className="text-xl lg:text-2xl text-gray-700 leading-relaxed font-medium">
                Descubra o <span className="font-bold text-gray-900">Sistema 3Q™</span> que empresas R$2M–R$20M usam
                <br />
                pra transformar <span className="font-bold text-red-600">60% de leads desperdiçados</span> em reuniões qualificadas
                <br />
                <span className="text-gray-600">— enquanto seu time dorme, sem aumentar folha</span>
              </h2>
            </div>

            {/* Gráfico Visual Melhorado */}
            <div className="my-10 bg-white rounded-2xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
              <div className="grid md:grid-cols-2 gap-6">
                {/* ANTES */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="text-sm font-bold text-red-600 uppercase tracking-wide">Antes</span>
                  </div>
                  <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-6 border-2 border-red-200 shadow-inner">
                    <div className="space-y-3">
                      <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-3 text-sm font-semibold text-center shadow-md">
                        Lead Gerado
                      </div>
                      <div className="flex justify-center">
                        <div className="w-0.5 h-8 bg-gradient-to-b from-blue-400 to-yellow-400"></div>
                      </div>
                      <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-white rounded-lg p-3 text-sm font-semibold text-center shadow-md">
                        SQL
                      </div>
                      <div className="flex justify-center">
                        <div className="w-0.5 h-8 bg-gradient-to-b from-yellow-400 to-red-400"></div>
                      </div>
                      <div className="bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg p-3 text-xs font-bold text-center shadow-lg animate-pulse">
                        ⚠️ 60% perdidos aqui
                      </div>
                    </div>
                  </div>
                </div>

                {/* DEPOIS */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-bold text-green-600 uppercase tracking-wide">Depois</span>
                  </div>
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200 shadow-inner">
                    <div className="space-y-3">
                      <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-3 text-sm font-semibold text-center shadow-md">
                        Lead Gerado
                      </div>
                      <div className="flex justify-center">
                        <div className="w-0.5 h-8 bg-gradient-to-b from-blue-400 to-green-400"></div>
                      </div>
                      <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg p-3 text-sm font-semibold text-center shadow-lg flex items-center justify-center gap-2">
                        <span className="text-lg">🤖</span>
                        <span>IA Sistema 3Q™</span>
                      </div>
                      <div className="flex justify-center">
                        <div className="w-0.5 h-8 bg-gradient-to-b from-green-400 to-green-500"></div>
                      </div>
                      <div className="bg-gradient-to-r from-green-600 to-emerald-700 text-white rounded-lg p-3 text-xs font-bold text-center shadow-xl">
                        ✨ 3× SQLs/mês
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Trust Bar */}
            <TrustBar />
          </div>

          {/* Coluna Direita - Formulário */}
          <div className="lg:col-span-2">
            <Form />
          </div>
        </div>
      </div>
    </section>
  );
}

