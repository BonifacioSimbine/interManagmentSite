import { ShieldCheck } from 'lucide-react';

const features = [
  'Registo e Histórico de Estagiários',
  'Gestão de Supervisores',
  'Avaliação de Desempenho',
  'Documentação Digital',
  'Relatórios Automáticos',
  'Controlo de Acessos',
];

export default function Features() {
  return (
    <section id="funcionalidades" className="md:col-span-2 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
      <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-slate-950">
        <ShieldCheck className="text-blue-600" /> Funcionalidades Principais
      </h2>
      <div className="grid sm:grid-cols-2 gap-4">
        {features.map((feature, index) => (
          <div key={index} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
            <div className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="font-medium text-slate-700">{feature}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
