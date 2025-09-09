import Image from "next/image";
import React from "react";

const LaunchSection = ({ bg, rocket, title, paragraphs }) => {
  return (
    <section className="launch">
      {/* Background Layer */}
      <Image src={bg} alt="bg-image" className="launch__background" />

      <div className="launch__inner">
        <div className="launch__inner-left">
          <h2 className="launch__title">{title}</h2>
          {paragraphs.map((para, idx) => (
            <p key={idx} className="launch__paragraph">
              {para}
            </p>
          ))}
        </div>

        <div className="launch__inner-right">
          <Image src={rocket} alt="rocket-image" className="launch__rocket" />
        </div>
      </div>
    </section>
  );
};

export default LaunchSection;
