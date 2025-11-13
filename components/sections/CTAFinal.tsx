'use client';

export default function CTAFinal() {
  const scrollToForm = () => {
    const formElement = document.getElementById('form-section');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="bg-gradient-to-br from-green-800 to-green-900 py-16 lg:py-20">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
          Garanta sua vaga antes que feche
        </h2>

        <div className="space-y-4 mb-8 text-white text-lg">
          <p>
            <span className="mr-2">⏰</span>
            Próxima turma: Quarta-feira, 19h BRT
          </p>
          <p>
            <span className="mr-2">🎯</span>
            Ao final do webinário, 1 vaga de Diagnóstico Personalizado Gratuito
            <br />
            <span className="text-sm">(SDR-IA Score™ + Plano 30 Dias customizado) pra quem tomar ação</span>
          </p>
          <p>
            <span className="mr-2">🔒</span>
            Restam 9 vagas. Após 30 inscritos confirmados, fecha.
          </p>
        </div>

        <button
          onClick={scrollToForm}
          className="bg-white text-green-800 font-bold py-4 px-10 rounded-lg text-xl hover:bg-gray-100 transition-colors duration-200 mb-6"
        >
          RESERVAR MINHA VAGA AGORA
        </button>

        <p className="text-white/80 italic text-sm">
          Sem compromisso. Sem cartão. Só 45 minutos do seu tempo
          <br />
          pra descobrir quanto dinheiro tá vazando no seu funil.
        </p>
      </div>
    </section>
  );
}

