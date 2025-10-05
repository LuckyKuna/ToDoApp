import React, { useState } from "react";

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [errors, setErrors] = useState({});

  const validate = () => { // валідація, щоб були виконані умови
    let valid = true;
    const newErrors = {};

    if (title.trim().length < 3) {
      newErrors.title = "Назва має бути мінімум 3 символи";
      valid = false;
    }
    if (desc.trim() && desc.trim().length < 10) {
      newErrors.desc = "Опис має бути мінімум 10 символів";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = (e) => { // створення завдання
    e.preventDefault();
    if (!validate()) return;

    const newTask = {
      id: Date.now(),
      title: title.trim(),
      desc: desc.trim(),
      completed: false,
    };

    onAdd(newTask);
    setTitle("");
    setDesc("");
    setErrors({});
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="row">
        <input
          type="text"
          placeholder="Назва завдання"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Опис (необов’язково)"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />
        <button type="submit" className="add-btn">
          Додати
        </button>
      </div>

      {errors.title && <div className="error">{errors.title}</div>}
      {errors.desc && <div className="error">{errors.desc}</div>}
    </form>
  );
}
