import { Link } from 'react-router-dom';
import { articles } from '../data/articles';
export default function Catalogue({ articles }) {
  return (
    <>
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-3xl font-bold text-slate-900">Notre Catalogue</h1>
        <button className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-4 py-2 rounded-md">
          <Link
            to="/catalogue/nouveau"
            className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-4 py-2 rounded-md"
          >
            + Nouvel article
          </Link>
        </button>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        {articles.map((a) => (
          <article key={a.id} className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
            <span className="inline-block bg-emerald-50 text-emerald-600 text-xs font-semibold uppercase px-2.5 py-1 rounded-md">
              {a.categorie}
            </span>
            <h2 className="text-lg font-bold mt-3 mb-2">{a.nom}</h2>
            <p className="text-sm text-slate-600 mb-4">
              {a.prix.toLocaleString('fr-FR')} FCFA
            </p>
            <button className="w-full bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold py-2 rounded-md">
              <Link
                to={`/catalogue/${a.id}`}
                className="block text-center w-full bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold py-2 rounded-md"
              >
                Voir les détails
              </Link>
            </button>
          </article>
        ))}
      </div>
    </>
  );
}