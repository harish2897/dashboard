import { useState, useMemo } from 'react';
import { useGetRecipesQuery, useSearchRecipesQuery } from '../../services/recipeApi';
import type { Recipe } from '../../services/recipeTypes';
import { RecipeCard } from '../../components/RecipeCard';
import { InteractionBar } from '../../components/InteractionBar';
import { SortButtons } from '../../components/SortButtons';

type SortConfig = {
  key: keyof Recipe;
  direction: 'ascending' | 'descending';
} | null;

export const Dashboard = () => {
  const [apiSearchTerm, setApiSearchTerm] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [sortConfig, setSortConfig] = useState<SortConfig>(null);

  const { 
    data: allRecipesData, 
    isLoading: isAllLoading, 
    isError: isAllError 
  } = useGetRecipesQuery(undefined, {
    skip: !!apiSearchTerm,
  });

  const { 
    data: searchData, 
    isLoading: isSearchLoading, 
    isError: isSearchError 
  } = useSearchRecipesQuery(apiSearchTerm, {
    skip: !apiSearchTerm,
  });

  const isLoading = isAllLoading || isSearchLoading;
  const isError = isAllError || isSearchError;
  
  const activeData = apiSearchTerm ? searchData : allRecipesData;

  const processedRecipes = useMemo(() => {
    const allRecipes = activeData?.recipes || [];

    let filteredRecipes = [...allRecipes];

    if (difficultyFilter !== 'All') {
      filteredRecipes = filteredRecipes.filter(
        (recipe) => recipe.difficulty === difficultyFilter
      );
    }

    if (sortConfig !== null) {
      filteredRecipes.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];

        if (typeof aValue === 'number' && typeof bValue === 'number') {
          if (aValue < bValue) {
            return sortConfig.direction === 'ascending' ? -1 : 1;
          }
          if (aValue > bValue) {
            return sortConfig.direction === 'ascending' ? 1 : -1;
          }
        }

        if (typeof aValue === 'string' && typeof bValue === 'string') {
          if (aValue.toLowerCase() < bValue.toLowerCase()) {
            return sortConfig.direction === 'ascending' ? -1 : 1;
          }
          if (aValue.toLowerCase() > bValue.toLowerCase()) {
            return sortConfig.direction === 'ascending' ? 1 : -1;
          }
        }
        return 0;
      });
    }

    return filteredRecipes;
  }, [activeData, difficultyFilter, sortConfig]);

  const requestSort = (key: keyof Recipe) => {
    let direction: 'ascending' | 'descending' = 'ascending';
    if (
      sortConfig &&
      sortConfig.key === key &&
      sortConfig.direction === 'ascending'
    ) {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };
  
  const handleSearchSubmit = (searchTerm: string) => {
    setApiSearchTerm(searchTerm);
  };

  const handleReset = () => {
    setApiSearchTerm('');
    setDifficultyFilter('All');
    setSortConfig(null);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center" style={{ height: '80vh' }}>
        <div className="text-2xl font-semibold dark:text-gray-200">Loading recipes...</div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex justify-center items-center" style={{ height: '80vh' }}>
        <div className="text-2xl font-semibold text-red-500">Error fetching recipes.</div>
      </div>
    );
  }

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Recipe Dashboard</h1>

      <InteractionBar
        onSearchSubmit={handleSearchSubmit}
        difficultyFilter={difficultyFilter}
        onDifficultyChange={setDifficultyFilter}
        onReset={handleReset}
      />

      <SortButtons onRequestSort={requestSort} />

      {processedRecipes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {processedRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div className="text-center p-10 mt-10 border border-dashed border-gray-400 dark:border-gray-700 rounded-lg">
          <h2 className="text-2xl font-semibold">No Recipes Found</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Try adjusting your search or filters.
          </p>
        </div>
      )}
    </div>
  );
};