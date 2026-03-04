import React from "react";

// here we just create a component fo acheiveing the resuablilty of the common component
const Button = ({children, ...props}) => {
  return (
    <button className="px-4 py-2 text-xs md:text-base rounded-md bg-stone-700 text-stone-400 hover:bg-stone-600 hover:text-stone-100" {...props}>
     {children}
    </button>
  );
};

export default Button;
