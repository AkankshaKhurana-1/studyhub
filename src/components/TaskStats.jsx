import useTaskStats from "../hooks/useTaskStats";

function TaskStats({ tasks }) {
  const { total, completed, remaining } = useTaskStats(tasks);

  return (
    <div className="task-stats">
      <h3>
        MY TASKS ({remaining} remaining / {total} total)
      </h3>
      <hr className="divider" />
    </div>
  );
}

export default TaskStats;
