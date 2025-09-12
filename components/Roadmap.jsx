import Image from "next/image";
import React from "react";

const Roadmap = ({ plane_icon, timeline_png, quarters }) => {
  return (
    <section className="roadmap">
      {/* Plane Icon */}
      <div className="roadmap__plane">
        <Image src={plane_icon} alt="plane" />
      </div>

      {/* Timeline background line */}

      {/* Quarters */}
      <div className="roadmap__timeline-line"></div>
      <div className="roadmap__timeline">
        {quarters.map((q, idx) => (
          <div className="roadmap__quarter" key={idx}>
            <div className="roadmap__header">
              <p className="roadmap__quarter-text">{q.quarter}</p>
              <p className="roadmap__year">{q.year}</p>
            </div>
            <div className="roadmap__timeline-bg">
              <Image
                src={timeline_png}
                alt="timeline"
                fill
                // style={{ objectFit: "contain" }}
              />
            </div>

            <ul className="roadmap__list">
              {q.items.map((item, i) => (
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
