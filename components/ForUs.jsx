import Image from "next/image";
import React from "react";

const ForUs = ({ section1, section2, bg }) => {
  return (
    <section className="for-us">
      <div className="for-us__container">
        {/* Left Section */}
        <div className="for-us__section for-us__section--left">
          <div className="for-us__main">
            <h2 className="for-us__title">{section1.title}</h2>
            <h2 className="for-us__highlight--left">{section1.highlight}</h2>
          </div>
          <p className="for-us__description">{section1.description}</p>
          <Image
            src={section1.image}
            alt={section1.title}
            className="for-us__image--left"
          />
        </div>

        {/* Right Section */}
        <div className="for-us__section for-us__section--right">
          <div className="for-us__main">
            <h2 className="for-us__title">{section2.title}</h2>
            <h2 className="for-us__highlight--right">{section2.highlight}</h2>
          </div>
          <p className="for-us__description">{section2.description}</p>
          <Image
            src={section2.image}
            alt={section2.title}
            className="for-us__image--right"
          />
        </div>
      </div>

      {/* Background */}
      <Image src={bg} alt="Background" className="for-us__background" />
    </section>
  );
};

export default ForUs;
