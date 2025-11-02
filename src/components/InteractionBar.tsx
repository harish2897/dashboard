import React, { useState } from 'react';

interface InteractionBarProps {
  onSearchSubmit: (searchTerm: string) => void;
  difficultyFilter: string;
  onDifficultyChange: (value: string) => void;
  onReset: () => void;
}

export const InteractionBar = ({
  onSearchSubmit,
  difficultyFilter,
  onDifficultyChange,
  onReset,
}: InteractionBarProps) => {
  const [localSearchTerm, setLocalSearchTerm] = useState('');

  const handleSearchClick = () => {
    onSearchSubmit(localSearchTerm);
  };

  const handleResetClick = () => {
    setLocalSearchTerm('');
    onReset();
  };

  return (
    <div className="flex flex-col md:flex-row gap-4 mb-4">
      <input
        type="text"
        placeholder="Search recipes by name..."
        className="flex-grow p-2 border rounded-md bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-700 text-gray-900 dark:text-gray-100"
        value={localSearchTerm}
        onChange={(e) => setLocalSearchTerm(e.target.value)}
      />
      <button
        onClick={handleSearchClick}
        className="p-2 px-4 border rounded-md bg-blue-500 text-white hover:bg-blue-600 transition-colors"
      >
        Search
      </button>

      <select
        className="p-2 border rounded-md bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-700 text-gray-900 dark:text-gray-100"
        value={difficultyFilter}
        onChange={(e) => onDifficultyChange(e.target.value)}
      >
        <option value="All">All Difficulties</option>
        <option value="Easy">Easy</option>
        <option value="Medium">Medium</option>
        <option value="Hard">Hard</option>
      </select>

      <button
        onClick={handleResetClick}
        className="p-2 px-4 border rounded-md bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
      >
        Reset
      </button>
    </div>
  );
};