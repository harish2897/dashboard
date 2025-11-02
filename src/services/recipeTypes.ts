export interface Recipe {
  id: number;
  name: string;
  cuisine: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  caloriesPerServing: number;
  rating: number;
  image: string;
  tags: string[];
  ingredients: string[];
  instructions: string[];
}

export interface ApiResponse {
  recipes: Recipe[];
  total: number;
  skip: number;
  limit: number;
}