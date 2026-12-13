import { createContext, useContext, useState } from "react";

const StudentContext = createContext(null);

export const initialStudents = [
  { id: 1, name: "Shri Aathvik", rollNumber: "STU101", course: "Computer Science" },
  { id: 2, name: "Shri Krithvik", rollNumber: "STU102", course: "Information Technology" },
  { id: 3, name: "Rajkumar", rollNumber: "STU103", course: "Electronics" },
  { id: 4, name: "Abirami", rollNumber: "STU104", course: "Computer Science" },
  { id: 5, name: "Rohitha", rollNumber: "STU105", course: "Mechanical Engineering" },
  { id: 6, name: "Rithvik", rollNumber: "STU106", course: "Information Technology" }
];

export function StudentProvider({ children }) {
  const [favourites, setFavourites] = useState([]);

  const addFavourite = (student) => {
    setFavourites((current) =>
      current.some((item) => item.id === student.id)
        ? current
        : [...current, student]
    );
  };

  const removeFavourite = (studentId) => {
    setFavourites((current) => current.filter((student) => student.id !== studentId));
  };

  const isFavourite = (studentId) =>
    favourites.some((student) => student.id === studentId);

  return (
    <StudentContext.Provider
      value={{ favourites, addFavourite, removeFavourite, isFavourite }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export function useStudents() {
  const context = useContext(StudentContext);
  if (!context) {
    throw new Error("useStudents must be used inside a StudentProvider");
  }
  return context;
}