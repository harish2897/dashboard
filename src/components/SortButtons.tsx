import type { Recipe } from '../services/recipeTypes';

interface SortButtonsProps {
  onRequestSort: (key: keyof Recipe) => void;
}

export const SortButtons = ({ onRequestSort }: SortButtonsProps) => {
  return (
    <div className="flex flex-wrap gap-2 mb-4">
      <button
        onClick={() => onRequestSort('name')}
        className="p-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
      >
        Sort by Name
      </button>
      <button
        onClick={() => onRequestSort('cuisine')}
        className="p-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
      >
        Sort by Cuisine
      </button>
      <button
        onClick={() => onRequestSort('rating')}
        className="p-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
      >
        Sort by Rating
      </button>
    </div>
  );
};