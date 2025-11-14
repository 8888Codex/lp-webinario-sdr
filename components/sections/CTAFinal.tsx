'use client';

export default function CTAFinal() {
  const scrollToForm = () => {
    const formElement = document.getElementById('form-section');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative bg-gradient-to-br from-green-700 via-green-800 to-emerald-900 py-20 lg:py-28 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-green-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-emerald-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      </div>

      <div className="container mx-auto px-4 max-w-5xl text-center relative z-10">
        <h2 className="text-4xl lg:text-5xl font-extrabold text-white mb-8 leading-tight">
          Garanta sua vaga antes que feche
        </h2>

        <div className="space-y-5 mb-10 text-white text-xl max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <span className="text-2xl">⏰</span>
            <span className="font-semibold">Próxima turma: Quarta-feira, 19h BRT</span>
          </div>
          <div className="flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <span className="text-2xl">🎯</span>
            <div>
              <span className="font-semibold">Ao final do webinário, 1 vaga de Diagnóstico Personalizado Gratuito</span>
              <br />
              <span className="text-base opacity-90">(SDR-IA Score™ + Plano 30 Dias customizado) pra quem tomar ação</span>
            </div>
          </div>
          <div className="flex items-center justify-center gap-3 bg-red-500/20 backdrop-blur-sm rounded-xl p-4 border-2 border-red-400/30">
            <span className="text-2xl">🔒</span>
            <span className="font-bold text-xl">Restam 9 vagas. Após 30 inscritos confirmados, fecha.</span>
          </div>
        </div>

        <button
          onClick={scrollToForm}
          className="bg-white text-green-800 font-extrabold py-5 px-12 rounded-2xl text-2xl hover:bg-gray-100 transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 mb-8"
        >
          ✨ RESERVAR MINHA VAGA AGORA
        </button>

        <p className="text-white/90 italic text-lg max-w-2xl mx-auto">
          Sem compromisso. Sem cartão. Só 45 minutos do seu tempo
          <br />
          pra descobrir quanto dinheiro tá vazando no seu funil.
        </p>
      </div>
    </section>
  );
}

