import React from "react";
import NewTask from "./NewTask";

const Tasks = ({ tasks, addTask, deleteTask }) => {
    //? here we are getting the new added task value by using props as task form app component and render it as a list format by using map method
  return (
    <section>
      <h2 className="text-2xl font-bold text-stone-700 mb-4">Tasks</h2>
      <NewTask addTask={addTask} />
      {tasks.length === 0 && (
        <p className="text-stone-800 my-4">
          This project does not have any task yet
        </p>
      )}
      {tasks.length > 0 && (
        <ul className="p-4 mt-8 rounded-md bg-stone-100">
          {tasks.map((task) => (
            <li key={task.text} className="flex justify-between my-4">
              <span>{task.text}</span>
              <button className="text-stone-700 hover:text-red-500" onClick={() => deleteTask(task.id)}>Clear</button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default Tasks;
