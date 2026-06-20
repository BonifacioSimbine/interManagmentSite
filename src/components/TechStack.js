import { Code } from 'lucide-react';

const stack = [
  { label: 'Framework', value: 'Laravel' },
  { label: 'Linguagem', value: 'PHP' },
  { label: 'Dados', value: 'MySQL' },
];

export default function TechStack() {
  return (
    <section id="tecnologia" className="bg-slate-900 p-8 rounded-3xl text-white">
      <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
        <Code className="text-emerald-400" /> Tecnologias
      </h2>
      <div className="space-y-4">
        {stack.map((item) => (
          <div key={item.label} className="flex justify-between items-center p-3 bg-slate-800 rounded-lg">
            <span className="text-slate-400">{item.label}</span>
            <span className="font-bold text-emerald-400">{item.value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
