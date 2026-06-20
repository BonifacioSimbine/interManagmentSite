import { BookOpen } from 'lucide-react';

export default function SectionObjective() {
  return (
    <section id="objetivo" className="md:col-span-2 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
      <h2 className="text-2xl font-bold mb-4 text-blue-900 flex items-center gap-2">
        <BookOpen className="w-6 h-6" /> Objetivo
      </h2>
      <p className="text-slate-600 leading-relaxed text-lg">
        Eliminar a dependência de processos manuais e planilhas, centralizando o histórico de estagiários,
        o controlo de supervisores e a avaliação de desempenho num sistema robusto e auditável.
      </p>
    </section>
  );
}
