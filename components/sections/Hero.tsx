import Form from '@/components/ui/Form';
import TrustBar from '@/components/ui/TrustBar';

export default function Hero() {
  return (
    <section className="bg-white py-12 lg:py-20">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Coluna Esquerda - Copy */}
          <div className="lg:col-span-3 space-y-6">
            {/* Eyebrow */}
            <div className="flex items-center gap-2 text-sm font-semibold text-red-600">
              <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
              <span>AO VIVO · Quarta-feira, 19h BRT · Vagas limitadas</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Como Qualificar 3× Mais Leads<br />
              <span className="text-gray-700">Sem Contratar Mais Gente</span>
              <br />
              <span className="text-lg font-normal text-gray-500">
                (e parar de explicar pro board por que o CAC só sobe)
              </span>
            </h1>

            {/* Subheadline */}
            <h2 className="text-xl lg:text-2xl text-gray-700 font-normal leading-relaxed">
              Descubra o Sistema 3Q™ que empresas R$2M–R$20M usam<br />
              pra transformar <span className="font-semibold">60% de leads desperdiçados</span> em reuniões qualificadas<br />
              — enquanto seu time dorme, sem aumentar folha
            </h2>

            {/* Imagem/Vídeo Placeholder */}
            <div className="my-8 bg-gray-100 rounded-lg p-8 border-2 border-dashed border-gray-300">
              <div className="grid grid-cols-2 gap-4">
                {/* ANTES */}
                <div className="space-y-2">
                  <div className="text-sm font-semibold text-red-600 mb-2">ANTES</div>
                  <div className="bg-white rounded p-4 border-2 border-red-200">
                    <div className="space-y-2">
                      <div className="bg-blue-100 rounded p-2 text-xs text-center">Lead Gerado</div>
                      <div className="text-center text-2xl">↓</div>
                      <div className="bg-yellow-100 rounded p-2 text-xs text-center">SQL</div>
                      <div className="text-center text-2xl text-red-500">↓</div>
                      <div className="bg-red-100 rounded p-2 text-xs text-center text-red-600">
                        60% perdidos aqui
                      </div>
                    </div>
                  </div>
                </div>

                {/* DEPOIS */}
                <div className="space-y-2">
                  <div className="text-sm font-semibold text-green-600 mb-2">DEPOIS</div>
                  <div className="bg-white rounded p-4 border-2 border-green-200">
                    <div className="space-y-2">
                      <div className="bg-blue-100 rounded p-2 text-xs text-center">Lead Gerado</div>
                      <div className="text-center text-2xl">↓</div>
                      <div className="bg-green-100 rounded p-2 text-xs text-center flex items-center justify-center gap-1">
                        <span>🤖</span>
                        <span>IA Sistema 3Q™</span>
                      </div>
                      <div className="text-center text-2xl text-green-500">↓</div>
                      <div className="bg-green-200 rounded p-2 text-xs text-center text-green-700 font-semibold">
                        3× SQLs/mês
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

