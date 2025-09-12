import Image from "next/image";
import React from "react";

const LaunchSection = ({ bg, bg2, rocket, title, paragraphs }) => {
  return (
    <section className="launch">
      {/* Top Background */}
      <Image src={bg} alt="bg top" className="launch__background-top" />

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
          <Image src={rocket} alt="rocket" className="launch__rocket" />
        </div>
      </div>

      {/* Bottom Background */}
      {/* <Image src={bg2} alt="bg bottom" className="launch__background-bottom" /> */}
    </section>
  );
};

export default LaunchSection;
