import React, { useState, useEffect } from "react";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";
import HistoryLog from "./HistoryLog";

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem("history");
    return saved ? JSON.parse(saved) : [];
  });

  const [historyStack, setHistoryStack] = useState(() => {
    const saved = localStorage.getItem("historyStack");
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [showHistory, setShowHistory] = useState(false);

  // --- LocalStorage ---
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("history", JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    localStorage.setItem("historyStack", JSON.stringify(historyStack));
  }, [historyStack]);
  // --------------------------

  const addHistory = (action) => { // запис дії в історію (максимум 50 записів)
    setHistory((prev) => {
      const newHist = [action, ...prev];
      return newHist.slice(0, 50);
    });
  };

  const pushState = () => { // зберігання копії масиву завдань у стек
    setHistoryStack((prev) => {
      const newStack = [...prev, JSON.parse(JSON.stringify(tasks))];
      localStorage.setItem("historyStack", JSON.stringify(newStack));
      return newStack;
    });
  };

  const addTask = (task) => { // додавання завдання
    pushState();
    setTasks((prev) => [...prev, task]);
    addHistory(`Додано: ${task.title}`);
  };

  const toggleTask = (id) => { // зміна стану завдання
    pushState();
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
    const changed = tasks.find((t) => t.id === id);
    if (changed) {
      const newState = !changed.completed ? "Виконано" : "Активна";
      addHistory(`${newState}: ${changed.title}`);
    } else {
      addHistory(`Змінено завдання (id: ${id})`);
    }
  };

  const deleteTask = (id) => { // видалення задання
    pushState();
    const task = tasks.find((t) => t.id === id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
    if (task) addHistory(`Видалено: ${task.title}`);
  };

  const undo = () => { // відміна останної дії (декілька разів можна робити)
    if (historyStack.length === 0) return;
    const prevStack = [...historyStack];
    const prev = prevStack.pop();
    setHistoryStack(prevStack);
    localStorage.setItem("historyStack", JSON.stringify(prevStack));
    setTasks(prev || []);
    setHistory((prevH) => ["Скасовано останню дію", ...prevH].slice(0, 50));
  };

  const filteredTasks = tasks.filter((t) => { // фільтри завданнь
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  const searchedTasks = filteredTasks.filter((t) => // фільтр по пошуку
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="todo-app">
      <h1>ToDo</h1>

      <TaskForm onAdd={addTask} />

      <div className="controls">
        <input
          type="text"
          placeholder="Пошук..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="filters">
          <button
            className={filter === "all" ? "active" : ""}
            onClick={() => setFilter("all")}
          >
            Всі
          </button>
          <button
            className={filter === "active" ? "active" : ""}
            onClick={() => setFilter("active")}
          >
            Активні
          </button>
          <button
            className={filter === "completed" ? "active" : ""}
            onClick={() => setFilter("completed")}
          >
            Виконані
          </button>
        </div>
      </div>

      <TaskList //список всіх відфільтрованих завдань
        tasks={searchedTasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
        search={search}
      />

      <div className="bottom-actions">
        <button
          onClick={undo}
          className="undo-btn"
          disabled={historyStack.length === 0}
          title="Скасувати останню дію"
        >
          Скасувати останню дію
        </button>
        <button
          className="history-tab"
          onClick={() => setShowHistory((s) => !s)}>
            {showHistory ? "Сховати історію" : "Показати історію"}
        </button>
      </div>

      {showHistory && <HistoryLog history={history} />}
    </div>
  );
}
