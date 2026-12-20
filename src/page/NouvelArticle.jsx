import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const CATEGORIES = ['Informatique', 'Périphériques', 'Accessoires'];

const field =
  'block w-full mt-1.5 px-2.5 py-2 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-emerald-500';

export default function NouvelArticle({ onSave }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nom: '',
    categorie: CATEGORIES[0],
    prix: '',
    description: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...form, prix: Number(form.prix) });
    navigate('/catalogue');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-sm border border-slate-200"
    >
      <h1 className="text-xl font-bold mb-4">Ajouter un nouvel article</h1>

      <label className="block text-xs text-slate-700 mb-3.5">
        Nom de l'article
        <input
          className={field}
          name="nom"
          value={form.nom}
          onChange={handleChange}
          placeholder="Ex: Souris"
          required
        />
      </label>

      <label className="block text-xs text-slate-700 mb-3.5">
        Catégorie
        <select
          className={field}
          name="categorie"
          value={form.categorie}
          onChange={handleChange}
        >
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>

      <label className="block text-xs text-slate-700 mb-3.5">
        Prix (en FCFA)
        <input
          className={field}
          type="number"
          min="0"
          name="prix"
          value={form.prix}
          onChange={handleChange}
          placeholder="Ex: 15000"
          required
        />
      </label>

      <label className="block text-xs text-slate-700 mb-3.5">
        Description
        <textarea
          className={field}
          name="description"
          rows="4"
          value={form.description}
          onChange={handleChange}
          placeholder="Caractéristiques principales..."
        />
      </label>

      <div className="flex items-center justify-end gap-4 mt-5">
        <Link to="/catalogue" className="text-sm text-slate-700">
          Annuler
        </Link>
        <button
          type="submit"
          className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-4 py-2 rounded-md"
        >
          Enregistrer l'article
        </button>
      </div>
    </form>
  );
}