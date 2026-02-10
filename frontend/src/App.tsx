import { useState } from "react";

import { useSelector } from "react-redux";

// components
import Navbar from "./components/Home/Navbar";
import Playerbar from "./components/Home/Playerbar";
import Library from "./components/Home/Library";
import Sidebar from "./components/Home/Sidebar";

import "./App.css";

function App() {
  const currentTrack = useSelector((state) => state.currentSong.song);

  return (
    <>
      <Navbar />
      <div className="home">
        <Sidebar />
        <Library />
        {Object.keys(currentTrack).length > 0 ? <Playerbar /> : <></>}
      </div>
    </>
  );
}

export default App;
