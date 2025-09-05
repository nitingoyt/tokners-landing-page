import Image from "next/image";
import React from "react";

const Difference = ({ bg, icon, title, content }) => {
  return (
    <section className="difference">
      <Image src={bg} alt="bg" className="difference__bg" />
      <div className="difference__content">
        <Image src={icon} alt={icon} />
        <h2>{title}</h2>

        <div>
          <p>{content.para1}</p>
          <p>{content.para2}</p>
          <p>{content.para3}</p>
        </div>
      </div>
    </section>
  );
};

export default Difference;
