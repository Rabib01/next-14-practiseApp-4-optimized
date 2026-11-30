"use client";

export default function Button({ children }) {
  return (
    <button className="mx-0" onClick={() => console.log("clicked")}>
      {children}
    </button>
  );
}

{
  /**
   * there is no onClick on server side and so this is a client component
   */
}
