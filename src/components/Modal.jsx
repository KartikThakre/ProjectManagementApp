import React, { forwardRef, useImperativeHandle, useRef } from "react";
import { createPortal } from "react-dom";
import Button from "./Button";

//? createPortal here we area using to show the dialog model outside the dom hirarchy
//? React forwardRef allows to expose a DOM node to Parent Component. It is a method that lets React forward the React refs to the child component. This technique is Forwarding Ref.
const Modal = forwardRef(({ children, buttonCaption }, ref) => {
  const dialog = useRef();

  //? useImperativeHandle is generally used whenever we need a child function component to expose some of its functionalities to the parent component.
  useImperativeHandle(ref, () => {
    return {
      open() {
        dialog.current.showModal();
      },
    };
  });

  //? The createPortal function in React is used to render a child component into a different part of the DOM tree than its parent component. This is particularly useful when you need to break out of the normal DOM hierarchy, such as when you need to render a modal, tooltip, or dropdown that should appear above other content but is still logically connected to a specific component.
  return createPortal(
    <dialog ref={dialog} className="backdrop:bg-stone-900/90 p-4 rounded-md shadow-md">{children}
    <form method="dialog" className="mt-4 text-right">
        <Button>{buttonCaption}</Button>
        </form></dialog>,
    document.getElementById("modal-root")
  );
});

export default Modal;
