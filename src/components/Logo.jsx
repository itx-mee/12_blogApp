import React from "react";

function Logo({ width = "500px" }) {
  return (
    <img
      src="https://i.postimg.cc/XJq0b8gr/Screenshot-2026-07-28-at-9-22-49-AM.png"
      alt="BloomBlog"
      style={{ width }}
      className="w-full h-auto object-contain"
    />
  );
}

export default Logo;
