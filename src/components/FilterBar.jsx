import React from 'react';

export default function FilterBar({ categories, activeCategory, onSelectCategory }) {
  return (
    <div className="flex flex-wrap gap-3">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onSelectCategory(category)}
          className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
            activeCategory === category
              ? "bg-red-500 text-white shadow-md scale-105"
              : "bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-red-300 dark:hover:border-red-500 hover:text-red-500"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}