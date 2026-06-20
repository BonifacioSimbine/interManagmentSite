import { Link } from 'react-router-dom';

export default function BackButton() {
  return (
    <div className="mb-10">
      <Link
        to="/"
        className="inline-flex items-center rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
      >
        Voltar para o site
      </Link>
    </div>
  );
}
