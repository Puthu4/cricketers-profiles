"use client";

import { useState, useEffect } from "react";
import { cricketers } from "../data/cricketers";

export default function Home() {
  const [index, setIndex] = useState(0);

  const handleWheel = (e) => {
    if (e.deltaY > 0) { // scroll down
      setIndex(prev => (prev + 1 < cricketers.length ? prev + 1 : prev));
    } else if (e.deltaY < 0) { // scroll up
      setIndex(prev => (prev - 1 >= 0 ? prev - 1 : prev));
    }
  };

  useEffect(() => {
    window.addEventListener("wheel", handleWheel);
    return () => window.removeEventListener("wheel", handleWheel);
  }, []);

  const player = cricketers[index];

  return (
    <div className="profile-container">
      <div key={player.id} className="profile-card fade-in">
        <img src={player.image} alt={player.name} className="profile-img" />
        <h1>{player.name}</h1>
        <p>{player.shortBio}</p>
      </div>
    </div>
  );
}
