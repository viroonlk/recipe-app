import React from 'react';
import { Clock, Users, Heart } from 'lucide-react';

export default function RecipeCard({ recipe, onClick, isFavorite, onToggleFavorite }) {
  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    onToggleFavorite(recipe.id);
  };

  return (
    <div 
      className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
      onClick={() => onClick(recipe)}
    >
      <div className="relative">
        <img src={recipe.image} alt={recipe.title} className="w-full h-48 object-cover" />
        <div className="absolute top-3 left-3 bg-white/90 dark:bg-gray-900/90 px-3 py-1 rounded-full text-xs font-bold text-red-500 shadow-sm">
          {recipe.category}
        </div>
        <button onClick={handleFavoriteClick} className="absolute top-3 right-3 bg-white/90 dark:bg-gray-900/90 p-2 rounded-full shadow-sm hover:scale-110 transition-transform duration-200">
          <Heart className={`w-5 h-5 transition-colors ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-400 dark:text-gray-500'}`} />
        </button>
      </div>
      <div className="p-5">
        <h3 className="font-bold text-gray-800 dark:text-gray-100 text-lg mb-3">{recipe.title}</h3>
        <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
          <div className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-red-400" /><span>{recipe.time}</span></div>
          <div className="flex items-center gap-1.5"><Users className="w-4 h-4 text-red-400" /><span>{recipe.servings}</span></div>
        </div>
      </div>
    </div>
  );
}