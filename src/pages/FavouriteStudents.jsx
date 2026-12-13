import { Link } from "react-router-dom";
import { useStudents } from "../context/StudentContext";

export default function FavouriteStudents() {
  const { favourites, removeFavourite } = useStudents();

  return (
    <>
      <section className="page-heading">
        <div>
          <p className="eyebrow">YOUR SHORTLIST</p>
          <h1>Favourite Students</h1>
          <p className="subtitle">Students you have added to your favourites.</p>
        </div>
        <span className="count-pill">{favourites.length} saved</span>
      </section>

      {favourites.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">☆</div>
          <h2>No favourite students added yet</h2>
          <p>Go to the student list and add a student to see them here.</p>
          <Link className="button button-primary link-button" to="/">Browse Students</Link>
        </div>
      ) : (
        <section className="student-grid">
          {favourites.map((student, index) => (
            <article className="student-card" key={student.id}>
              <div className={`avatar avatar-${index % 6}`}>
                {student.name.split(" ").map((part) => part[0]).join("").slice(0, 2)}
              </div>
              <div className="student-info">
                <h2>{student.name}</h2>
                <p className="roll-number">{student.rollNumber}</p>
                <p className="course">{student.course}</p>
              </div>
              <button
                className="button button-remove"
                onClick={() => removeFavourite(student.id)}
              >
                Remove
              </button>
            </article>
          ))}
        </section>
      )}
    </>
  );
}