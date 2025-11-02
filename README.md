# Recipe Dashboard

This is a dashboard application for browsing, searching, and filtering recipes
The application includes:

  * Fetching data from a live API
  * Server-side search
  * Client-side filtering and sorting
  * A details page using React Router
  * A dark/light mode theme toggle
  * A robust, scalable Redux state management setup
  * Unit tests for both logic and components

## 🚀 Setup & Running

1.  **Clone the repository:**
    git clone https://github.com/harish2897/dashboard.git

2.  **Navigate to the project directory:**
    cd dashboard

3.  **Install dependencies:**
    npm install

4.  **Run the development server:**
    npm start
5.  **Run the unit tests:**
    npm run test

## 🛠️ Tech Stack

  * **Framework:** React (with TypeScript)
  * **Build Tool:** Vite
  * **State Management:** Redux Toolkit (including RTK Query for data fetching)
  * **Routing:** React Router
  * **Styling:** Tailwind CSS
  * **Testing:** Vitest & React Testing Library

-----

## 1\. 🏗️ Technical Choices & Trade-offs

I made the following architectural decisions to build a scalable and maintainable application.

### State Management: Redux Toolkit + RTK Query

For an enterprise-scale application, a unified and opinionated state management tool is crucial.

  * **Why:** While tools like Zustand or plain React Query are excellent, they are separate libraries. Redux Toolkit provides a **single, unified ecosystem** for both:
    1.  **Global Client State:** (e.g., the `themeSlice` for dark/light mode)
    2.  **Server State Caching:** (using **RTK Query** for all API data)
  * **Trade-off:** This approach has slightly more initial boilerplate than other tools, but it pays off immediately in a team setting. It creates a single, predictable pattern for all state management, which is essential for scalability and onboarding new developers.

### Interaction Logic: 

  * **My Solution:** I implemented a **hybrid approach**
    1.  **Initial Load:** The dashboard initially loads the full list of recipes using the useGetRecipesQuery hook (calling the /recipes endpoint).
    2.  **Server-Side Search:** When a user submits a search, we conditionally skip the "all recipes" query and activate the useSearchRecipesQuery hook. This calls the API's dedicated /recipes/search endpoint.
    3.  **Client-Side Filter & Sort:** The "Difficulty" filter and all sorting logic are applied on the client-side using a `useMemo` hook. This makes these interactions feel **instant** and allows the user to combine them with the server-side search results.
-----

## 2\.  scalability Scaling & Team Practices

Here is how I would structure this project for a team of 3-5 engineers.

### Scaling the Project

The current project structure is built to scale:

  * **Feature-Sliced Folders:** We use a `features` folder (`/features/dashboard`, `/features/theme`) and a `services` folder. This allows multiple engineers to work on different features in parallel with minimal code conflicts.
  * **Typed State:** We use custom `useAppDispatch` and `useAppSelector` hooks, providing full TypeScript safety across the Redux store. This prevents common errors and makes refactoring safe.
  * **Centralized API Logic:** All API definitions live in `recipeApi.ts`. If the backend changes, we only need to update this one file, and the changes will automatically propagate to all components using the RTK Query hooks.

### Code Reviews (PRs)

A high-quality, high-velocity review process is key.

1.  **Pull Request Template:** I would enforce a PR template that requires the author to describe *What* was built, *Why* (linking the ticket), and *How* the reviewer can test it.
2.  **Focus on Logic, Not Style:** Code reviews should focus on architecture, logic, and potential bugs. All code style and formatting issues should be handled automatically by a tool.
3.  **Automate Linting:** We use **ESLint** to enforce a single code style. I would add a **pre-commit hook** (using Husky) to run `npm run lint` *before* a developer can even commit, ensuring all code pushed to the repository is clean.

-----

## 3\. 🤖 AI Usage

For this assignment, I used an AI as a **pair-programming partner**.

  * **How AI Contributed:** I used it to rapidly set up boilerplate code.