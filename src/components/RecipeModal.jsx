import React from 'react';
import { X, Clock, Users } from 'lucide-react';
import { motion } from 'framer-motion';

export default function RecipeModal({ recipe, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <motion.div initial={{ opacity: 0, y: 50, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ type: "spring", duration: 0.5 }} className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col relative z-10 overflow-hidden">
        
        <button onClick={onClose} className="absolute top-4 right-4 bg-white/90 dark:bg-gray-800/90 p-2 rounded-full shadow hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-red-500 dark:text-white transition-colors z-20">
          <X className="w-5 h-5" />
        </button>

        <div className="h-64 sm:h-80 w-full relative shrink-0">
          <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover" />
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto">
          <span className="bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 inline-block">{recipe.category}</span>
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">{recipe.title}</h2>
          
          <div className="flex items-center gap-6 text-gray-600 dark:text-gray-300 mb-8 border-y border-gray-100 dark:border-gray-800 py-4">
            <div className="flex items-center gap-2"><Clock className="w-5 h-5 text-red-500" /><span>{recipe.time}</span></div>
            <div className="flex items-center gap-2"><Users className="w-5 h-5 text-red-500" /><span>{recipe.servings}</span></div>
          </div>

          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-3">Ingredients</h3>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2 mb-6 ml-2">
            {/* 🟢 ดึงข้อมูลส่วนผสมของจริงมาแสดง */}
            {recipe.ingredients?.map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
          </ul>

          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-3">Instructions</h3>
          {/* 🟢 ดึงวิธีทำของจริงมาแสดง (ใช้ whitespace-pre-line เพื่อให้ขึ้นบรรทัดใหม่ตามข้อมูล) */}
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed whitespace-pre-line">
            {recipe.instructions}
          </p>
        </div>
      </motion.div>
    </div>
  );
}