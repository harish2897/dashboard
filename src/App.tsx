import { Dashboard } from './features/dashboard/Dashboard';
import { ThemeToggle } from './features/theme/ThemeToggle';
import { Routes, Route } from 'react-router-dom';
import { RecipeDetailPage } from './features/details/RecipeDetailPage'
function App() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <div className="flex justify-end">
        <ThemeToggle />
      </div>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/recipes/:id" element={<RecipeDetailPage />} />
      </Routes>
    </main>
  );
}

export default App;