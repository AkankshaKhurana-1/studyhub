# STUDYHUB — Student Task Manager

> A lightweight, highly optimized single-page Student Task Manager built with **React** and **Vite**, demonstrating core React concepts including Context API, `useReducer`, `useMemo`, `useCallback`, `React.memo`, custom hooks, and immutable state updates.

---

## 📌 Project Overview

**STUDYHUB** is designed to help students track and organize their academic assignments and lab tasks efficiently. Built as a single-page web application (SPA), it provides an intuitive user interface with real-time statistics updating instantly as tasks are added, completed, or deleted.

---

## ✨ Features

- **Student Profile Integration**: Displays logged-in student details (Name, Email, Year) dynamically via Context API.
- **Task Management**:
  - **Add Task**: Instantly append new tasks with unique IDs.
  - **Toggle Completion**: Mark tasks as done/undone with visual strikethrough styling.
  - **Delete Task**: Remove tasks from the list permanently.
- **Live Task Statistics**: Tracks total, completed, and remaining task counts automatically.
- **Input Validation**: Prevents adding empty or whitespace-only task titles and clears input upon submission.
- **Performance Optimized**: Uses component memoization (`React.memo`) and stable callback references (`useCallback`) to avoid redundant re-renders.

---

## 🛠️ Project Structure

```text
studyhub/
├── public/
├── src/
│   ├── components/
│   │   ├── AddTaskForm.jsx    # Controlled form component (useState)
│   │   ├── Header.jsx         # App header displaying student info via Context
│   │   ├── ProfilePanel.jsx   # Student details card consuming Context
│   │   ├── TaskItem.jsx       # Individual task row wrapped in React.memo
│   │   ├── TaskList.jsx       # Maps and renders task list with key props
│   │   ├── TaskManager.jsx    # Central manager using useReducer & useCallback
│   │   └── TaskStats.jsx      # Task counter UI using useTaskStats hook
│   ├── context/
│   │   └── StudentContext.jsx # StudentContext, Provider & useUser custom hook
│   ├── hooks/
│   │   └── useTaskStats.js    # Custom hook using useMemo for statistics
│   ├── App.css                # Application styles
│   ├── App.jsx                # Root container wrapping StudentProvider
│   ├── index.css              # Global reset and base styles
│   └── main.jsx               # React DOM entry point
├── index.html
├── package.json
└── vite.config.js
```

---

## ⚛️ React Concepts & Architecture

This project was built to showcase key React development patterns and best practices:

### 1. Context API & Custom Hook (`StudentContext.jsx`)
- **`createContext` & `StudentProvider`**: Supplies student information (`Priya Nair`, `priya@gmail.com`, `3rd Year`) across the component tree without prop-drilling.
- **`useUser()`**: Custom hook wrapping `useContext(StudentContext)`. Throws an explicit error if accessed outside `StudentProvider` for safety:
  ```js
  const student = useUser();
  ```

### 2. State Management with `useReducer` (`TaskManager.jsx`)
- Replaces multiple `useState` calls with a single, predictable reducer function.
- Implements a standard `switch` statement supporting actions:
  - `SET_TASKS`: Replaces task list.
  - `ADD_TASK`: Appends new task object immutably.
  - `TOGGLE_TASK`: Flips completion status via `map()`.
  - `DELETE_TASK`: Removes task via `filter()`.

### 3. Immutable State Updates
- Ensures state is never mutated directly. All state transitions return brand new objects or arrays:
  ```js
  // Toggle Task Example
  return state.map(task =>
    task.id === action.payload ? { ...task, completed: !task.completed } : task
  );
  ```

### 4. Performance Optimization with `React.memo` & `useCallback`
- **`React.memo`**: `TaskItem.jsx` is wrapped in `memo` to prevent re-rendering unaffected task rows when state updates occur elsewhere.
- **`useCallback`**: `handleAdd`, `handleToggle`, and `handleDelete` functions in `TaskManager.jsx` maintain stable function references across re-renders:
  ```js
  const handleToggle = useCallback((id) => {
    dispatch({ type: "TOGGLE_TASK", payload: id });
  }, []);
  ```

### 5. Memoized Derived State with `useMemo` (`useTaskStats.js`)
- The custom hook `useTaskStats(tasks)` uses `useMemo` to re-calculate `total`, `completed`, and `remaining` stats **only** when the `tasks` array changes:
  ```js
  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    return { total, completed, remaining: total - completed };
  }, [tasks]);
  ```

### 6. Local Component State (`useState`)
- Input field state in `AddTaskForm.jsx` is kept local using `useState` rather than polluting global reducer state.

### 7. List Rendering & Reconciliation
- Tasks are mapped in `TaskList.jsx` with unique `key={task.id}` props to ensure efficient DOM diffing and reconciliation by React.

---

## 🚀 How to Run the Project

### Prerequisites
- Node.js (v18 or higher recommended)
- npm

### Installation & Execution

1. **Clone / Open the project directory**:
   ```bash
   cd studyhub
   ```

2. **Install dependencies** (if not already installed):
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to:
   ```text
   http://localhost:5173/  (or http://localhost:5174/)
   ```

5. **Build for Production**:
   ```bash
   npm run build
   ```

---

## 🧪 Demonstration & Viva Testing Guide (`React.memo`)

To demonstrate component memoization during a practical exam or viva:

1. Open the application in your web browser.
2. Open Browser Developer Tools (**F12** or right-click -> **Inspect** -> **Console**).
3. Observe the initial logs when the page loads:
   ```text
   Rendering TaskItem: 1
   Rendering TaskItem: 2
   Rendering TaskItem: 3
   ```
4. **Type text into the "New task" input box**:
   - Notice **no console logs** appear while typing, confirming `AddTaskForm`'s local state changes do not cause `TaskItem` re-renders.
5. **Click [Add Task]**:
   - Only the newly added task logs to the console:
     ```text
     Rendering TaskItem: <new_id>
     ```
6. **Toggle or Delete a specific task**:
   - Click the checkbox or Delete button of a single task.
   - **Only that specific task** re-renders and prints its log (e.g., `Rendering TaskItem: 1`), confirming that `React.memo` combined with `useCallback` effectively prevents unnecessary re-renders of all other tasks.

---

## 📄 Author

- **Developer**: Priya Nair
- **Year**: 3rd Year
- **Project**: STUDYHUB Student Task Manager (React FSD Practical)
