import { useState } from 'react';
import { LayoutDashboard, Monitor, X } from 'lucide-react';

const screenshotItems = [
  {
    id: 1,
    title: 'Módulo do Sistema 1',
    description: 'Dashboard com estatísticas de estagiários.',
    src: '/screenshots/system-1.png',
  },
  {
    id: 2,
    title: 'Módulo do Sistema 2',
    description: 'Gestão de estagiários e avaliações.',
    src: '/screenshots/system-2.png',
  },
  {
    id: 3,
    title: 'Módulo do Sistema 3',
    description: 'Visualização de relatórios e documentos.',
    src: '/screenshots/system-3.png',
  },
  {
    id: 4,
    title: 'Módulo do Sistema 4',
    description: 'Configurações e gestão de utilizadores.',
    src: '/screenshots/system-4.png',
  },
];

function ScreenshotCard({ item, onOpen }) {
  const [hasError, setHasError] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onOpen(item)}
      className="group rounded-3xl border border-slate-700 bg-slate-900 overflow-hidden shadow-sm text-left focus:outline-none focus:ring-2 focus:ring-blue-400"
    >
      {hasError ? (
        <div className="h-64 w-full flex items-center justify-center bg-slate-800">
          <LayoutDashboard size={48} className="text-slate-600" />
        </div>
      ) : (
        <img
          src={item.src}
          alt={item.title}
          className="h-64 w-full object-cover transition duration-300 group-hover:scale-105"
          onError={() => setHasError(true)}
        />
      )}

      <div className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="rounded-2xl bg-blue-500/10 p-2">
            <Monitor className="text-blue-400" />
          </div>
          <div>
            <p className="font-semibold text-white">{item.title}</p>
            <p className="text-sm text-slate-400 mt-1">{item.description}</p>
          </div>
        </div>

        {hasError && (
          <p className="text-sm text-slate-500">
            Coloque a imagem <span className="font-medium text-white">public/screenshots/system-{item.id}.png</span>{' '}
            para aparecer aqui.
          </p>
        )}
      </div>
    </button>
  );
}

export default function Screenshots() {
  const [selected, setSelected] = useState(null);

  return (
    <section className="md:col-span-3 bg-slate-950 p-8 rounded-3xl text-white">
      <div className="flex items-center gap-2 mb-8">
        <Monitor className="text-blue-400" />
        <div>
          <h2 className="text-2xl font-bold">Capturas de Ecrã</h2>
          <p className="text-sm text-slate-400 mt-1">Clique em qualquer captura para visualizar em maior detalhe.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {screenshotItems.map((item) => (
          <ScreenshotCard key={item.id} item={item} onOpen={setSelected} />
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4">
          <div className="relative max-w-5xl w-full rounded-3xl overflow-hidden bg-slate-950 shadow-2xl">
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute top-4 right-4 z-10 inline-flex items-center justify-center rounded-full bg-slate-900/90 p-3 text-slate-200 hover:bg-slate-800"
            >
              <X size={18} />
            </button>

            <div className="p-6 sm:p-8">
              <div className="mb-6 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-blue-400">Captura ampliada</p>
                  <h3 className="text-2xl font-bold text-white">{selected.title}</h3>
                  <p className="text-sm text-slate-400 mt-2">{selected.description}</p>
                </div>
              </div>
              <img
                src={selected.src}
                alt={selected.title}
                className="w-full max-h-[75vh] object-contain rounded-3xl border border-slate-700 bg-slate-900"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
