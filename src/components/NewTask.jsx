import React, { useState } from "react";

const NewTask = ({addTask}) => {
  const [enteredTask, setEnteredTask] = useState('');

  const inputHandleChange = (event) => {
    setEnteredTask(event.target.value);
  };

  const AddTaskButtonHandler = () =>{
//? here we are forwarding the input text to the app component for the purpose of adding new task when button gets clicked in the selected project by using props drilling concept
   //? condition for remove the whitespace and do not add new task as empty task here
    if(enteredTask.trim() === ''){
        return;
    }
    addTask(enteredTask);
    setEnteredTask('');
  }

  return (
    <div className="flex items-center gap-4">
      <input
        className="w-64 px-2 py-1 rounded-sm bg-stone-200"
        type="text"
        onChange={inputHandleChange}
        value={enteredTask}
      />
      <button className="text-stone-700 hover:text-stone-950" onClick={AddTaskButtonHandler}>Add Task</button>
    </div>
  );
};

export default NewTask;
