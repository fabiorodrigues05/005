import { Link, useParams } from 'react-router-dom';
export default function Details({articles}) {
    const { id } = useParams();
    const article = articles.find((a) => a.id === Number(id));

    if (!article) {
        return <p>Article introuvable.</p>;
    }

    return (
        <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <span className="inline-block bg-emerald-50 text-emerald-600 text-xs font-semibold uppercase px-2.5 py-1 rounded-md">
                {article.categorie}
            </span>
            <h1 className="text-2xl font-bold mt-3">{article.nom}</h1>
            <p className="text-emerald-600 font-bold text-lg mt-1">
                {article.prix.toLocaleString('fr-FR')} FCFA
            </p>
            <p className="text-sm text-slate-600 mt-6 mb-5 pb-5 border-b border-slate-100">
                {article.description}
            </p>
            <Link to="/catalogue" className="text-xs text-slate-700 hover:text-emerald-600">
                ← Retour au catalogue
            </Link>
        </div>
    );
}