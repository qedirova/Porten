import React from "react";

export default function Container({ children, className }) {
  return (
    <div className={`max-w-277.5 mx-auto px-3 ${className}`}>{children}</div>
  );
}
