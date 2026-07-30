import React from "react";

function Container({ children }) {
  return <div className="w-full max-w-screen-2xl mx-auto px-6 md:px-10">{children}</div>;
}

export default Container;
