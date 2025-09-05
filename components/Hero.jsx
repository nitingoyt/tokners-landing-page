import Image from "next/image";
import React from "react";

const Hero = ({ title, smallText, description, bg, bg2, button }) => {
  return (
    <section className="hero container-fluid">
      <div className="hero__inner">
        <div className="hero__content container">
          <p className="hero__small-text">{smallText}</p>
          <h1 className="hero__title">{title}</h1>
          <p className="hero__description">{description}</p>
          <button className="hero__button">{button.text}</button>
        </div>

        <div className="hero__image-person">
          <Image
            src={bg2}
            alt="Hero Background"
            className="hero__person"
            priority
          />
        </div>

        <div className="hero__image-wrapper">
          <Image
            src={bg}
            alt="Hero Background"
            className="hero__image"
            priority
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
