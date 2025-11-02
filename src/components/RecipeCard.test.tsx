import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { RecipeCard } from './RecipeCard';
import type { Recipe } from '../services/recipeTypes';

vi.mock('react-router-dom', () => ({
  Link: (props: { to: string; children: React.ReactNode }) => (
    <div data-testid="mock-link" data-href={props.to}>
      {props.children}
    </div>
  ),
}));

const mockRecipe: Recipe = {
  id: 101,
  name: 'Spaghetti Carbonara',
  cuisine: 'Italian',
  difficulty: 'Easy',
  rating: 4.8,
  image: 'carbonara.jpg',
  tags: [],
  ingredients: [],
  instructions: [],
  caloriesPerServing: 600,
};

describe('RecipeCard component (Basic Test)', () => {
  it('should render recipe data correctly', () => {
    render(<RecipeCard recipe={mockRecipe} />);

    expect(screen.getByText('Spaghetti Carbonara')).toBeInTheDocument();
    expect(screen.getByText(/Italian - Easy/i)).toBeInTheDocument();
    expect(screen.getByText(/Rating: 4.8/i)).toBeInTheDocument();
  });
});