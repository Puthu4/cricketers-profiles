"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { cricketers } from "../data/cricketers";

export default function Home() {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const sections = containerRef.current.querySelectorAll(".profile-card");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.dataset.index);
            setActiveIndex(index);
          }
        });
      },
      { threshold: 0.6 } 
    );

    sections.forEach((section) => observer.observe(section));

    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  return (
    <div ref={containerRef} className="profile-container">
      {cricketers.map((player, index) => (
     <section
  key={player.id}
  data-index={index}
  className={`profile-card ${player.bg} ${activeIndex === index ? "active" : ""}`}
>
  <Image
    src={player.image}
    alt={player.name}
    width={400}
    height={300}
    className="profile-img"
  />
  <h1>{player.name}</h1>
  <p>{player.shortBio}</p>

  <a
    href={player.wiki}
    target="_blank"
    rel="noopener noreferrer"
    className="explore-btn"
  >
    Explore
  </a>
</section>


      ))}

      {/* Side dots */}
      <div className="side-dots">
        {cricketers.map((_, idx) => (
          <div
            key={idx}
            className={`dot ${activeIndex === idx ? "active-dot" : ""}`}
          />
        ))}
      </div>
    </div>
  );
}
