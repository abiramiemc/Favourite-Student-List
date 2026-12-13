# Favourite Student List

A beginner-friendly React application demonstrating React Router, `createContext`, `useContext`, `useState`, `map()`, and conditional rendering.

## Features

- Student List and Favourite Students pages
- Client-side navigation with React Router `Link`
- Global favourites state using the Context API
- Add favourites without duplicates
- Remove students from favourites
- Empty-state message when no favourites are saved
- Responsive CSS styling

## Requirements

- Node.js (LTS recommended)
- VS Code or another code editor

## Run in VS Code

1. Extract `favourite-student-list.zip`.
2. Open the extracted `favourite-student-list` folder in VS Code.
3. Open the VS Code terminal (`Terminal` → `New Terminal`).
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL shown in the terminal (usually `http://localhost:5173/`).

## Build for production

```bash
npm run build
```

## Main project structure

```text
favourite-student-list/
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles.css
    ├── context/
    │   └── StudentContext.jsx
    └── pages/
        ├── StudentList.jsx
        └── FavouriteStudents.jsx
```

## Where the requirements are implemented

- `StudentContext.jsx`: `createContext()`, `useContext()`, global favourites state, duplicate prevention, add/remove functions.
- `App.jsx`: React Router routes and navigation links.
- `StudentList.jsx`: student array, `map()`, and Add to Favourite buttons.
- `FavouriteStudents.jsx`: favourites rendered with `map()`, remove buttons, and empty-state message.
