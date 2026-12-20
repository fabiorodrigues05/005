import Accueil from './page/Accueil';
import Catalogue from './page/Catalogue';
import Contact from './page/Contact';
import './App.css';
import { BrowserRouter, HashRouter, NavLink, Route, Routes } from 'react-router-dom';
import Details from './page/Details';
import { useState } from 'react';
import NouvelArticle from './page/NouvelArticle';
import { articles as initialArticles } from './data/articles';
export default function App() {
  const [articles, setArticles] = useState(initialArticles);
  const addArticle = (data) => {
    const id = articles.length ? Math.max(...articles.map((a) => a.id)) + 1 : 1;
    setArticles([...articles, { id, ...data }]);
  };
  return (
    <HashRouter>
      <div className="min-h-screen bg-slate-50 text-slate-800">
        <nav className="bg-slate-900 shadow-md">
          <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
            <span className='text-lg font-bold text-emerald-400'>MonApp</span>
            <div className="flex gap-6 text-sm">
              <NavLink to="/" end>Accueil</NavLink>
              <NavLink to="/catalogue">Catalogue</NavLink>
              <NavLink to="/contact">Contact</NavLink>
            </div>
          </div>
        </nav>
        <main className='max-w-3xl px-4 py-8'>
          <Routes>
            <Route path="/" element={<Accueil />} />
            <Route path="/catalogue" element={<Catalogue articles={articles} />} />
            <Route path="/catalogue/nouveau" element={<NouvelArticle onSave={addArticle} />} />
            <Route path="/catalogue/:id" element={<Details articles={articles} />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
}