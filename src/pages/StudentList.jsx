import { initialStudents } from "../context/StudentContext";
import { useStudents } from "../context/StudentContext";

export default function StudentList() {
  const { addFavourite, isFavourite } = useStudents();

  return (
    <>
      <section className="page-heading">
        <div>
          <p className="eyebrow">YOUR CLASSROOM</p>
          <h1>Student List</h1>
          <p className="subtitle">Browse students and save the ones you like.</p>
        </div>
        <span className="count-pill">{initialStudents.length} students</span>
      </section>

      <section className="student-grid">
        {initialStudents.map((student, index) => {
          const saved = isFavourite(student.id);
          return (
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
                className={saved ? "button button-saved" : "button button-primary"}
                onClick={() => addFavourite(student)}
                disabled={saved}
              >
                {saved ? "✓ Added to Favourite" : "＋ Add to Favourite"}
              </button>
            </article>
          );
        })}
      </section>
    </>
  );
}