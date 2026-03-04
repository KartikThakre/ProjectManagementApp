import React, { forwardRef } from "react";

// sharing the same variable for applying css in textarea and input field
const classes =
  "w-full p-1 border-b-2 rounded-sm border-stone-300 bg-stone-200 text-stone-600 focus:outline-none focus:border-stone-600";

//? Resusable component that can use in NewProject.jsx component
//? WHEN TO USE FORWARDREF ???? In React, forwardRef is a technique that allows components to forward the ref attribute they receive to a child component down the component tree. This is particularly useful in scenarios where the child component needs to be accessed directly from the parent or where you want to pass a ref through a higher-order component.
const Input = forwardRef(({ label, textarea, ...props }, ref) => {
  return (
    <p className="flex flex-col gap-1 my-4">
      <label className="text-sm font-bold uppercase text-slate-500">
        {label}
      </label>
      {textarea ? (
        <textarea ref={ref} className={classes} {...props} />
      ) : (
        <input ref={ref} className={classes} {...props} />
      )}
    </p>
  );
});

export default Input;
