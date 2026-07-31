import React from "react";
import Navbar from "@/client/components/Navbar.tsx";
import "../index.css"


export function App() {
  return (
    <div className="">
        <Navbar />
        <h1 className="text-5xl text-center text-white flex">Hello Bun world</h1>
        <p>This is a working project</p>
    </div>
  );
}

export default App;
