import { createContext, useContext } from "react";

// 1. Create StudentContext
export const StudentContext = createContext(null);

// Student information object
const studentData = {
  name: "Priya Nair",
  email: "priya@gmail.com",
  year: "3rd Year",
};

// 2. Create StudentProvider
export function StudentProvider({ children }) {
  return (
    <StudentContext.Provider value={studentData}>
      {children}
    </StudentContext.Provider>
  );
}

// 4. Create custom hook useUser()
export function useUser() {
  const context = useContext(StudentContext);
  
  // 6. Throw error if used outside StudentProvider
  if (!context) {
    throw new Error("useUser must be used within a StudentProvider");
  }
  
  return context;
}
