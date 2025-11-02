import { useParams, Link } from 'react-router-dom';
import { useGetRecipeByIdQuery } from '../../services/recipeApi';

export const RecipeDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { data: recipe, isLoading, isError } = useGetRecipeByIdQuery(Number(id));
  if (isLoading) {
    return (
      <div className="flex justify-center items-center" style={{ height: '80vh' }}>
        <div className="text-2xl font-semibold dark:text-gray-200">Loading recipe...</div>
      </div>
    );
  }

  if (isError || !recipe) {
    return (
      <div className="flex justify-center items-center" style={{ height: '80vh' }}>
        <div className="text-2xl font-semibold text-red-500">Could not find recipe.</div>
      </div>
    );
  }

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <div className="mb-4">
        <Link to="/" className="text-blue-500 hover:underline">
          &larr; Back to Dashboard
        </Link>
      </div>
      
      <h1 className="text-4xl font-bold mb-4">{recipe.name}</h1>
      <img src={recipe.image} alt={recipe.name} className="w-full h-96 object-cover rounded-lg mb-4" />
      
      <div className="flex flex-wrap gap-4 mb-4 text-lg">
        <span className="p-2 bg-yellow-200 dark:bg-yellow-800 rounded-md">Cuisine: {recipe.cuisine}</span>
        <span className="p-2 bg-green-200 dark:bg-green-800 rounded-md">Difficulty: {recipe.difficulty}</span>
        <span className="p-2 bg-red-200 dark:bg-red-800 rounded-md">Rating: {recipe.rating}</span>
      </div>

      <div className="text-lg mb-6">
        <h2 className="text-2xl font-semibold mb-2">Tags:</h2>
        <div className="flex flex-wrap gap-2">
          {recipe.tags.map(tag => (
            <span key={tag} className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded-full">{tag}</span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-3xl font-semibold mb-4 border-b pb-2">Ingredients</h2>
          <ul className="list-disc list-inside space-y-2">
            {recipe.ingredients.map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-3xl font-semibold mb-4 border-b pb-2">Instructions</h2>
          <ol className="list-decimal list-inside space-y-3">
            {recipe.instructions.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
};