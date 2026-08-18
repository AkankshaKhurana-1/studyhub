import { memo } from "react";

function TaskItem({ task, onToggle, onDelete }) {
  console.log("Rendering TaskItem:", task.id);

  return (
    <li className={`task-item ${task.completed ? "completed" : ""}`}>
      <label className="task-content">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <span className="task-title">{task.title}</span>
      </label>
      <button
        type="button"
        className="btn-delete"
        onClick={() => onDelete(task.id)}
      >
        Delete
      </button>
    </li>
  );
}

export default memo(TaskItem);
