import Image from "next/image";
import React from "react";

const Roadmap = ({ plane_icon, timeline_png, quarters }) => {
  return (
    <section className="roadmap">
      {/* Plane Icon */}
      <div className="roadmap__plane">
        <Image src={plane_icon} alt="plane" />
      </div>

      <div className="roadmap__timeline-bg">
        <Image
          src={timeline_png}
          alt="timeline"
          layout="fill"
          objectFit="contain"
        />
      </div>

      <div className="roadmap__timeline">
        {quarters.map((qurtr, idx) => (
          <div className="roadmap__quarter" key={idx}>
            <div className="roadmap__header">
              <p className="roadmap__quarter-text">{qurtr.quarter}</p>
              <p className="roadmap__year">{qurtr.year}</p>
            </div>

            {/* Items */}
            <ul className="roadmap__list">
              {qurtr.items.map((item, i) => (
                <li key={i}>
                  <span className="roadmap__number">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Roadmap;
