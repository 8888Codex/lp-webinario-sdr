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
    <div className="bg-white rounded-lg shadow-lg p-6 lg:sticky lg:top-6">
      <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
        <h3 className="text-green-800 font-bold text-lg text-center">
          GARANTIR VAGA NO WEBINAR AO VIVO
        </h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="nome" className="block text-sm font-medium text-gray-700 mb-1">
            Nome completo *
          </label>
          <input
            type="text"
            id="nome"
            name="nome"
            value={formData.nome}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
              errors.nome ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Seu nome completo"
          />
          {errors.nome && <p className="text-red-500 text-xs mt-1">{errors.nome}</p>}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            E-mail profissional *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
              errors.email ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="seu@email.com"
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="empresa" className="block text-sm font-medium text-gray-700 mb-1">
            Empresa *
          </label>
          <input
            type="text"
            id="empresa"
            name="empresa"
            value={formData.empresa}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
              errors.empresa ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Nome da sua empresa"
          />
          {errors.empresa && <p className="text-red-500 text-xs mt-1">{errors.empresa}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Seu CRM atual: *
          </label>
          <div className="space-y-2">
            {['HubSpot', 'Pipedrive', 'RD Station', 'Salesforce'].map((crm) => (
              <label key={crm} className="flex items-center">
                <input
                  type="radio"
                  name="crm"
                  value={crm.toLowerCase().replace(' ', '-')}
                  checked={formData.crm === crm.toLowerCase().replace(' ', '-')}
                  onChange={handleChange}
                  className="mr-2 text-green-600 focus:ring-green-500"
                />
                <span className="text-sm text-gray-700">{crm}</span>
              </label>
            ))}
            <label className="flex items-center">
              <input
                type="radio"
                name="crm"
                value="outro"
                checked={formData.crm === 'outro'}
                onChange={handleChange}
                className="mr-2 text-green-600 focus:ring-green-500"
              />
              <span className="text-sm text-gray-700 mr-2">Outro:</span>
              <input
                type="text"
                name="crmOutro"
                value={formData.crmOutro}
                onChange={handleChange}
                disabled={formData.crm !== 'outro'}
                className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm disabled:bg-gray-100"
                placeholder="Qual CRM?"
              />
            </label>
          </div>
          {errors.crm && <p className="text-red-500 text-xs mt-1">{errors.crm}</p>}
          {errors.crmOutro && <p className="text-red-500 text-xs mt-1">{errors.crmOutro}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Leads inbound gerados/mês: *
          </label>
          <div className="space-y-2">
            {['50–150', '151–300', '300+'].map((volume) => (
              <label key={volume} className="flex items-center">
                <input
                  type="radio"
                  name="volumeLeads"
                  value={volume}
                  checked={formData.volumeLeads === volume}
                  onChange={handleChange}
                  className="mr-2 text-green-600 focus:ring-green-500"
                />
                <span className="text-sm text-gray-700">{volume}</span>
              </label>
            ))}
          </div>
          {errors.volumeLeads && <p className="text-red-500 text-xs mt-1">{errors.volumeLeads}</p>}
        </div>

        <button
          type="submit"
          className="w-full bg-green-700 hover:bg-green-800 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200"
        >
          RESERVAR MINHA VAGA AGORA
        </button>
      </form>

      <div className="mt-6 pt-6 border-t border-gray-200 space-y-2 text-sm text-gray-600">
        <div className="flex items-center">
          <span className="mr-2">⏰</span>
          <span>Quarta-feira, 19h BRT</span>
        </div>
        <div className="flex items-center">
          <span className="mr-2">🎯</span>
          <span>45 min + diagnóstico ao vivo</span>
        </div>
        <div className="flex items-center">
          <span className="mr-2">🔒</span>
          <span>Sem compromisso, sem cartão</span>
        </div>
      </div>
    </div>
  );
}

