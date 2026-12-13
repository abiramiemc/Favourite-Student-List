import { Link, Route, Routes, useLocation } from "react-router-dom";
import StudentList from "./pages/StudentList";
import FavouriteStudents from "./pages/FavouriteStudents";

export default function App() {
  const location = useLocation();

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" to="/">
            <span className="brand-icon">★</span>
            Student Hub
          </Link>
          <nav aria-label="Main navigation">
            <Link className={location.pathname === "/" ? "nav-link active" : "nav-link"} to="/">
              Student List
            </Link>
            <Link className={location.pathname === "/favourites" ? "nav-link active" : "nav-link"} to="/favourites">
              Favourite Students
            </Link>
          </nav>
        </div>
      </header>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<StudentList />} />
          <Route path="/favourites" element={<FavouriteStudents />} />
          <Route path="*" element={<div className="empty-state"><h2>Page not found</h2><Link to="/">Go to Student List</Link></div>} />
        </Routes>
      </main>

      <footer className="site-footer">Built with React, React Router and Context API</footer>
    </div>
  );
}