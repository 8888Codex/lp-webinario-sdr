'use client';

import { useState, FormEvent } from 'react';

export default function Form() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    empresa: '',
    crm: '',
    crmOutro: '',
    volumeLeads: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.nome.trim()) {
      newErrors.nome = 'Nome completo é obrigatório';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'E-mail é obrigatório';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'E-mail inválido';
    }

    if (!formData.empresa.trim()) {
      newErrors.empresa = 'Empresa é obrigatória';
    }

    if (!formData.crm) {
      newErrors.crm = 'Selecione seu CRM';
    }

    if (formData.crm === 'outro' && !formData.crmOutro.trim()) {
      newErrors.crmOutro = 'Informe qual CRM você usa';
    }

    if (!formData.volumeLeads) {
      newErrors.volumeLeads = 'Selecione o volume de leads';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    console.log('Formulário enviado:', formData);
    // Redirecionar para página de confirmação
    window.location.href = '/confirmation';
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-6 lg:p-8 lg:sticky lg:top-6 transform transition-all duration-300 hover:shadow-3xl">
      {/* Header com gradiente */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl p-5 mb-6 shadow-lg">
        <h3 className="text-white font-bold text-lg text-center tracking-wide">
          🎯 GARANTIR VAGA NO WEBINAR AO VIVO
        </h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="nome" className="block text-sm font-semibold text-gray-800 mb-2">
            Nome completo *
          </label>
          <input
            type="text"
            id="nome"
            name="nome"
            value={formData.nome}
            onChange={handleChange}
            className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 ${
              errors.nome ? 'border-red-400 bg-red-50' : 'border-gray-200 hover:border-gray-300'
            }`}
            placeholder="Seu nome completo"
          />
          {errors.nome && <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.nome}</p>}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-gray-800 mb-2">
            E-mail profissional *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 ${
              errors.email ? 'border-red-400 bg-red-50' : 'border-gray-200 hover:border-gray-300'
            }`}
            placeholder="seu@email.com"
          />
          {errors.email && <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="empresa" className="block text-sm font-semibold text-gray-800 mb-2">
            Empresa *
          </label>
          <input
            type="text"
            id="empresa"
            name="empresa"
            value={formData.empresa}
            onChange={handleChange}
            className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 ${
              errors.empresa ? 'border-red-400 bg-red-50' : 'border-gray-200 hover:border-gray-300'
            }`}
            placeholder="Nome da sua empresa"
          />
          {errors.empresa && <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.empresa}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-3">
            Seu CRM atual: *
          </label>
          <div className="space-y-2.5 bg-gray-50 rounded-xl p-3">
            {['HubSpot', 'Pipedrive', 'RD Station', 'Salesforce'].map((crm) => (
              <label key={crm} className="flex items-center p-2 rounded-lg hover:bg-white cursor-pointer transition-colors">
                <input
                  type="radio"
                  name="crm"
                  value={crm.toLowerCase().replace(' ', '-')}
                  checked={formData.crm === crm.toLowerCase().replace(' ', '-')}
                  onChange={handleChange}
                  className="mr-3 w-4 h-4 text-green-600 focus:ring-green-500 cursor-pointer"
                />
                <span className="text-sm text-gray-700 font-medium">{crm}</span>
              </label>
            ))}
            <label className="flex items-center p-2 rounded-lg hover:bg-white cursor-pointer transition-colors">
              <input
                type="radio"
                name="crm"
                value="outro"
                checked={formData.crm === 'outro'}
                onChange={handleChange}
                className="mr-3 w-4 h-4 text-green-600 focus:ring-green-500 cursor-pointer"
              />
              <span className="text-sm text-gray-700 font-medium mr-2">Outro:</span>
              <input
                type="text"
                name="crmOutro"
                value={formData.crmOutro}
                onChange={handleChange}
                disabled={formData.crm !== 'outro'}
                className="flex-1 px-3 py-1.5 border border-gray-300 rounded-lg text-sm disabled:bg-gray-100 disabled:cursor-not-allowed focus:ring-2 focus:ring-green-500"
                placeholder="Qual CRM?"
              />
            </label>
          </div>
          {errors.crm && <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.crm}</p>}
          {errors.crmOutro && <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.crmOutro}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-3">
            Leads inbound gerados/mês: *
          </label>
          <div className="grid grid-cols-1 gap-2.5">
            {['50–150', '151–300', '300+'].map((volume) => (
              <label key={volume} className="flex items-center p-3 bg-gray-50 rounded-xl hover:bg-gray-100 cursor-pointer transition-all border-2 border-transparent hover:border-green-200">
                <input
                  type="radio"
                  name="volumeLeads"
                  value={volume}
                  checked={formData.volumeLeads === volume}
                  onChange={handleChange}
                  className="mr-3 w-4 h-4 text-green-600 focus:ring-green-500 cursor-pointer"
                />
                <span className="text-sm text-gray-700 font-medium">{volume}</span>
              </label>
            ))}
          </div>
          {errors.volumeLeads && <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.volumeLeads}</p>}
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
        >
          ✨ RESERVAR MINHA VAGA AGORA
        </button>
      </form>

      <div className="mt-6 pt-6 border-t border-gray-200 space-y-3">
        <div className="flex items-center text-sm text-gray-600">
          <span className="mr-3 text-lg">⏰</span>
          <span className="font-medium">Quarta-feira, 19h BRT</span>
        </div>
        <div className="flex items-center text-sm text-gray-600">
          <span className="mr-3 text-lg">🎯</span>
          <span className="font-medium">45 min + diagnóstico ao vivo</span>
        </div>
        <div className="flex items-center text-sm text-gray-600">
          <span className="mr-3 text-lg">🔒</span>
          <span className="font-medium">Sem compromisso, sem cartão</span>
        </div>
      </div>
    </div>
  );
}

