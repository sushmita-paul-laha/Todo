import React, { useState } from "react";
const Todo = () => {
  const [task, setTask] = useState("");
  const [listTask, setListTask] = useState("");
  return (
    <div className="todo-container">
      <h1 className="page-header">To-Do</h1>
      <input
        type="text"
        placeholder="Enter task..."
        value={task}
        onChange={(e) => setTask(e.target.name)}
      />
      <button className="add-btn">Add</button>
      <ul></ul>
    </div>
  );
};
export default Todo;
