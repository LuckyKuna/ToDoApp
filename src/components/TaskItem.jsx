import React from "react";

export default function TaskItem({ task, onToggle, onDelete, search }) {
  const highlightMatch = (text) => { // пошук та підсвічування тексту, що співпадає
    if (!search) return text; 
    const regex = new RegExp(`(${search})`, "gi");
    return text.split(regex).map((part, i) =>
      part.toLowerCase() === search.toLowerCase() ? (
        <span key={i} className="highlight">{part}</span>
      ) : (
        part
      )
    );
  };

  return (
    <div className={`task-item ${task.completed ? "completed" : ""}`}>
      <div className="task-text">
        <div className="title">{highlightMatch(task.title)}</div>
        {task.desc && <div className="desc">{task.desc}</div>}
      </div>

      <div className="actions">
        <button
          className={`toggle ${task.completed ? "active" : ""}`}
          onClick={() => onToggle(task.id)}
          aria-label={task.completed ? "Повернути" : "Відмітити як виконане"}
          title={task.completed ? "Повернути" : "Відмітити як виконане"}
        >
          ✓
        </button>

        <button
          className="delete"
          onClick={() => onDelete(task.id)}
          aria-label="Видалити"
          title="Видалити"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
