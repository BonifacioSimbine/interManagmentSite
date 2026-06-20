export default function Hero() {
  return (
    <div className="flex flex-col md:flex-row justify-between items-start border-b border-slate-200 pb-12 gap-8">
      <div className="max-w-2xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <img
            src="/estagio-logo.svg"
            alt="Logo UP"
            className="h-20 w-20 rounded-3xl border border-slate-200 bg-white p-3 object-contain"
          />
          <div>
            <h1 className="text-5xl font-extrabold text-slate-950">Sistema de Gestão de Estagiários</h1>
            <p className="text-sm uppercase tracking-[0.2em] text-blue-600 font-semibold mt-3">Universidade Pedagógica de Maputo</p>
          </div>
        </div>
        <p className="text-xl text-slate-500 mt-6 leading-8">
          Plataforma centralizada para automação e controlo de estágios académicos na Universidade Pedagógica de Maputo.
        </p>
      </div>

      <div className="w-full md:w-auto bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <p className="font-bold text-slate-900">Lurdes Lourenço Kanivete</p>
        <p className="text-sm text-slate-500 italic mt-1">4º Ano - Informática</p>
      </div>
    </div>
  );
}
