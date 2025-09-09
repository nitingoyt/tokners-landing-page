import Image from "next/image";
import React from "react";

const Difference = ({ bg, icon, title, content }) => {
  return (
    <section className="difference">
      <Image src={bg} alt="bg" className="difference__bg" fill priority />
      <div className="difference__content">
        <Image src={icon} alt={icon} className="difference__icon" />
        <h2 className="difference__title">{title}</h2>

        <div className="difference__para">
          <p className="difference__p1">{content.para1}</p>
          <p className="difference__p2">{content.para2}</p>
          <p className="difference__p3">{content.para3}</p>
        </div>
      </div>
    </section>
  );
};

export default Difference;
