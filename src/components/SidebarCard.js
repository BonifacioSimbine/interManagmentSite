export default function SidebarCard() {
  return (
    <aside className="bg-blue-900 p-8 rounded-3xl text-white shadow-lg flex flex-col justify-between">
      <div>
        <h3 className="font-semibold text-blue-200 text-sm uppercase tracking-widest">Orientação</h3>
        <p className="text-xl font-bold mt-2">Mestre Cláudia Ivete Gune</p>
      </div>
      <div className="mt-8 pt-6 border-t border-blue-800">
        <p className="text-sm text-blue-300">Ano</p>
        <p className="text-2xl font-bold">2026</p>
      </div>
    </aside>
  );
}
