import { useMemo } from "react";

export function useTaskStats(tasks) {
  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((task) => task.completed).length;
    const remaining = total - completed;

    return {
      total,
      completed,
      remaining,
    };
  }, [tasks]);

  return stats;
}

export default useTaskStats;
