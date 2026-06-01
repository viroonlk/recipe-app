import React, { useState, useEffect } from 'react';
import { ChefHat, Heart, Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast, { Toaster } from 'react-hot-toast';
import RecipeCard from './components/RecipeCard';
import RecipeModal from './components/RecipeModal';
import FilterBar from './components/FilterBar';
import SearchBar from './components/SearchBar';
import RecipeSkeleton from './components/RecipeSkeleton';

function App() {
  // 🟢 State ใหม่สำหรับเก็บข้อมูลที่โหลดมาจาก API
  const [recipes, setRecipes] = useState([]);
  
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');
  const [favorites, setFavorites] = useState(() => {
    const savedFavorites = localStorage.getItem('recipeFavorites');
    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  // 🟢 ฟังก์ชันดึงข้อมูลจาก API จริง
  useEffect(() => {
    const fetchRecipes = async () => {
      setIsLoading(true);
      try {
        // ดึงข้อมูลเมนูอาหารทั้งหมดที่มีตัวอักษร 's' เป็นส่วนประกอบ (เพื่อให้ได้ข้อมูลมาเยอะๆ)
        const response = await fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=s');
        const data = await response.json();

        if (data.meals) {
          // แปลงหน้าตาข้อมูลจาก API ให้กลายเป็นรูปแบบที่แอปเราใช้งาน
          const formattedRecipes = data.meals.map(meal => {
            // ดึงส่วนผสมและปริมาณออกมาจับคู่กัน (API นี้ให้มาเป็น 20 ฟิลด์แยกกัน)
            const ingredients = [];
            for (let i = 1; i <= 20; i++) {
              if (meal[`strIngredient${i}`]) {
                ingredients.push(`${meal[`strIngredient${i}`]} - ${meal[`strMeasure${i}`]}`);
              }
            }

            return {
              id: meal.idMeal,
              title: meal.strMeal,
              time: "30 mins", // API นี้ไม่มีเวลาบอก เราเลยจำลองเอาไว้ก่อน
              servings: "2 servings", // จำลองเช่นกัน
              image: meal.strMealThumb,
              category: meal.strCategory,
              instructions: meal.strInstructions,
              ingredients: ingredients
            };
          });

          setRecipes(formattedRecipes);
        }
      } catch (error) {
        console.error("Error fetching recipes:", error);
        toast.error("Failed to load recipes!");
      } finally {
        setIsLoading(false);
      }
    };

    fetchRecipes();
  }, []); // [] หมายถึงทำแค่ครั้งเดียวตอนเปิดเว็บ

  useEffect(() => {
    localStorage.setItem('recipeFavorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (recipeId) => {
    setFavorites(prevFavorites => {
      if (prevFavorites.includes(recipeId)) {
        toast('Removed from favorites', { icon: '💔', style: { background: isDarkMode ? '#333' : '#fff', color: isDarkMode ? '#fff' : '#333' } });
        return prevFavorites.filter(id => id !== recipeId);
      } else {
        toast.success('Added to favorites! 💖', { style: { background: isDarkMode ? '#333' : '#fff', color: isDarkMode ? '#fff' : '#333' } });
        return [...prevFavorites, recipeId];
      }
    });
  };

  // 🟢 เปลี่ยนจาก recipesData เป็น recipes (ตัวแปร State ที่ดึงมาจาก API)
  const categories = ['All', ...new Set(recipes.map(recipe => recipe.category))];

  const filteredRecipes = recipes.filter(recipe => {
    const matchCategory = activeCategory === 'All' || recipe.category === activeCategory;
    const matchSearch = recipe.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchFavorites = showFavoritesOnly ? favorites.includes(recipe.id) : true;
    return matchCategory && matchSearch && matchFavorites;
  });

  const handleCardClick = (recipe) => {
    setSelectedRecipe(recipe);
    document.body.style.overflow = 'hidden'; 
  };

  const closeModal = () => {
    setSelectedRecipe(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <div className="min-h-screen p-8 md:p-12 relative bg-[#faf9f6] dark:bg-gray-900 transition-colors duration-300">
      <Toaster position="bottom-right" reverseOrder={false} />

      <header className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <ChefHat className="text-red-500 w-10 h-10" />
          <div>
            <h1 className="text-3xl font-light text-red-500 uppercase tracking-wider">
              Recommended
            </h1>
            <h2 className="text-4xl font-serif text-red-700 italic">
              Recipes
            </h2>
          </div>
        </div>

        <button 
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="p-2.5 rounded-full bg-white dark:bg-gray-800 shadow-sm border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:scale-110 transition-all"
        >
          {isDarkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-gray-600" />}
        </button>
      </header>

      <main>
        <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <FilterBar categories={categories} activeCategory={activeCategory} onSelectCategory={setActiveCategory} />
          
          <button
            onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold transition-all duration-300 shadow-sm border ${
              showFavoritesOnly 
                ? 'bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 border-red-200 dark:border-red-800' 
                : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-red-300 dark:hover:border-red-500 hover:text-red-500'
            }`}
          >
            <Heart className={`w-5 h-5 ${showFavoritesOnly ? 'fill-red-500 text-red-500' : ''}`} />
            My Favorites {favorites.length > 0 && `(${favorites.length})`}
          </button>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, index) => <RecipeSkeleton key={index} />)}
          </div>
        ) : filteredRecipes.length === 0 ? (
          <div className="text-center text-gray-500 dark:text-gray-400 py-20 flex flex-col items-center">
            {showFavoritesOnly && favorites.length === 0 ? (
              <>
                <Heart className="w-16 h-16 text-gray-200 dark:text-gray-700 mb-4" />
                <p className="text-xl">You haven't added any favorites yet.</p>
                <p className="text-sm mt-2">Click the heart icon on a recipe to save it here!</p>
              </>
            ) : (
              <p className="text-xl">No recipes found matching your criteria.</p>
            )}
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <AnimatePresence>
              {filteredRecipes.map((recipe) => (
                <motion.div key={recipe.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.3 }}>
                  <RecipeCard recipe={recipe} onClick={handleCardClick} isFavorite={favorites.includes(recipe.id)} onToggleFavorite={toggleFavorite} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </main>

      <AnimatePresence>
        {selectedRecipe && <RecipeModal recipe={selectedRecipe} onClose={closeModal} />}
      </AnimatePresence>
    </div>
  );
}

export default App;