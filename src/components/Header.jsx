import { useUser } from "../context/StudentContext";

function Header() {
  const student = useUser();

  return (
    <header className="header">
      <div className="header-banner">
        <h1>STUDYHUB</h1>
        <p className="subtitle">Student Task Manager</p>
      </div>
      <div className="welcome-banner">
        <h2>Welcome, {student.name} ({student.year})</h2>
      </div>
    </header>
  );
}

export default Header;
