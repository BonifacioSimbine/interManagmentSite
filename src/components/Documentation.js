import { ClipboardCheck, BarChart3, UserCheck } from 'lucide-react';

const docs = [
  {
    title: 'Visão Geral do Sistema',
    description:
      'O SGE é uma plataforma para gerir estágios, supervisionar alunos, registrar avaliações e gerar relatórios auditáveis.',
  },
  {
    title: 'Perfis de Usuário',
    description:
      'Administradores, coordenadores e supervisores têm acessos diferentes para criar, validar e acompanhar estágios.',
  },
  {
    title: 'Fluxo de Estágio',
    description:
      'Registe o estudante, associe um supervisor, registre o plano de estágio e acompanhe avaliações até a conclusão.',
  },
  {
    title: 'Relatórios e Auditoria',
    description:
      'Gere relatórios de presença, desempenho e progresso com histórico de ações para conformidade institucional.',
  },
];

export default function Documentation() {
  return (
    <section id="documentacao" className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-blue-600 font-semibold">Documentação</p>
          <h2 className="text-3xl font-bold text-slate-950 mt-3">Como usar o SGE</h2>
          <p className="text-slate-600 mt-4 max-w-2xl leading-7">
            Guia rápido para entender os principais módulos do sistema e como ele apoia a gestão de estagiários na universidade.
          </p>
        </div>
        <div className="rounded-3xl bg-slate-950 p-6 text-white shadow-lg max-w-sm">
          <p className="text-sm text-slate-300 uppercase tracking-[0.2em]">Recomendações</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li>• Certifique-se de atualizar supervisores e alunos antes do início do estágio.</li>
            <li>• Use avaliações periódicas para monitorar desempenho e progresso.</li>
            <li>• Gere relatórios ao final de cada ciclo acadêmico.</li>
          </ul>
        </div>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {docs.map((item, index) => (
          <div key={index} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm">
              {index === 0 && <ClipboardCheck size={24} />}
              {index === 1 && <UserCheck size={24} />}
              {index === 2 && <BarChart3 size={24} />}
              {index === 3 && <ClipboardCheck size={24} />}
            </div>
            <h3 className="text-lg font-semibold text-slate-950">{item.title}</h3>
            <p className="mt-3 text-slate-600 leading-7">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
