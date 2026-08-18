import { StudentProvider } from "./context/StudentContext";
import Header from "./components/Header";
import ProfilePanel from "./components/ProfilePanel";
import TaskManager from "./components/TaskManager";
import "./App.css";

function App() {
  return (
    <StudentProvider>
      <div className="app-container">
        <Header />
        <main className="main-content">
          <ProfilePanel />
          <TaskManager />
        </main>
      </div>
    </StudentProvider>
  );
}

export default App;
