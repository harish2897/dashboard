import { useAppSelector, useAppDispatch } from '../../app/hooks';
import { toggleTheme } from './themeSlice';
import { useEffect } from 'react';

export const ThemeToggle = () => {
  const theme = useAppSelector((state) => state.theme.mode);
  const dispatch = useAppDispatch();
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const handleToggle = () => {
    dispatch(toggleTheme());
  };

  return (
<button
  onClick={handleToggle}
  className="p-2 m-4 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-md font-semibold"
>
  Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
</button>
  );
};