
import React, { useState } from "react";
import TodoItem from "./TodoItem";

function TodoList() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Open the Meeting", done: false },
    { id: 2, text: "Give the guests the seats", done: false },
    { id: 3, text: "Begin the meeting", done: false },
  ]);

  const [newTask, setNewTask] = useState("");

  // Add new task
  const addTask = () => {
    if (newTask.trim() === "") return; // ignore empty input
    const nextId = tasks.length ? tasks[tasks.length - 1].id + 1 : 1;
    setTasks([...tasks, { id: nextId, text: newTask, done: false }]);
    setNewTask("");
  };

  // Move task up
  const moveTaskUp = (id) => {
    const index = tasks.findIndex((task) => task.id === id);
    if (index > 0) {
      const newTasks = [...tasks];
      [newTasks[index - 1], newTasks[index]] = [
        newTasks[index],
        newTasks[index - 1],
      ];
      setTasks(newTasks);
    }
  };

  // Move task down
  const moveTaskDown = (id) => {
    const index = tasks.findIndex((task) => task.id === id);
    if (index < tasks.length - 1) {
      const newTasks = [...tasks];
      [newTasks[index + 1], newTasks[index]] = [
        newTasks[index],
        newTasks[index + 1],
      ];
      setTasks(newTasks);
    }
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Toggle "done" status
  const toggleTaskDone = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  return (
    <div>
      <h2>My Todo List</h2>

      {/* Input area */}
      <div className="todo-input">
        <input
          type="text"
          placeholder="Add a new task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button onClick={addTask}>Add</button>
      </div>

      {/* Task list */}
      {tasks.length === 0 ? (
        <p>No tasks yet 🎉</p>
      ) : (
        tasks.map((task) => (
          <TodoItem
            key={task.id}
            task={task}
            onMoveUp={() => moveTaskUp(task.id)}
            onMoveDown={() => moveTaskDown(task.id)}
            deleteTask={() => deleteTask(task.id)}
            toggleCompleted={() => toggleTaskDone(task.id)}
          />
        ))
      )}
    </div>
  );
}

export default TodoList;