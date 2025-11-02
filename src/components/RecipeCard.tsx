import type { Recipe } from '../services/recipeTypes';
import { Link } from 'react-router-dom';

interface RecipeCardProps {
  recipe: Recipe;
}

export const RecipeCard = ({ recipe }: RecipeCardProps) => {
  return (
    <Link to={`/recipes/${recipe.id}`} className="block hover:shadow-lg transition-shadow rounded-lg">
      <div className="border rounded-lg p-4 shadow-md bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-700 h-full">
        <img
          src={recipe.image}
          alt={recipe.name}
          className="w-full h-40 object-cover rounded-md mb-2"
        />
        <h2 className="text-xl font-semibold">{recipe.name}</h2>
        <p className="text-gray-600 dark:text-gray-400">
          {recipe.cuisine} - {recipe.difficulty}
        </p>
        <p className="text-gray-600 dark:text-gray-400">
          Rating: {recipe.rating}
        </p>
      </div>
    </Link>
  );
};