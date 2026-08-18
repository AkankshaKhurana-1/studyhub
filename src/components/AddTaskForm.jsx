import { useState } from "react";

function AddTaskForm({ onAdd }) {
  const [title, setTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Ignore empty/whitespace-only input
    if (!title.trim()) {
      return;
    }

    // Call parent callback
    onAdd(title.trim());

    // Clear input
    setTitle("");
  };

  return (
    <form className="add-task-form" onSubmit={handleSubmit}>
      <label htmlFor="task-input" className="form-label">
        New task:
      </label>
      <div className="input-group">
        <input
          id="task-input"
          type="text"
          placeholder="Enter new task title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="task-input"
        />
        <button type="submit" className="btn-add">
          Add Task
        </button>
      </div>
    </form>
  );
}

export default AddTaskForm;
