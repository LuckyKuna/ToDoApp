import React from "react";
import TaskItem from "./TaskItem";

export default function TaskList({ tasks, onToggle, onDelete, search }) {
  if (!tasks || tasks.length === 0) {
    return <p className="empty">Немає завдань</p>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          search={search}
        />
      ))}
    </div>
  );
}
