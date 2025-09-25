import React from "react";

function TodoItem({ task, onMoveUp, onMoveDown, deleteTask, toggleCompleted }) {
  return (
    <div className={`todo-item ${task.done ? "completed" : ""}`}>
      {/* Task text */}
      <span>{task.text}</span>

      {/* Buttons */}
      <button onClick={onMoveUp}>↑</button>
      <button onClick={onMoveDown}>↓</button>
      <button onClick={toggleCompleted}>{task.done ? "Undo" : "Done"}</button>
      <button onClick={deleteTask}>Delete</button>
    </div>
  );
}

export default TodoItem;