import Image from "next/image";
import React from "react";

const Presale = ({ title, bg, people, phases, title2, howToBuy, arrow }) => {
  return (
    <section className="presale">
      <Image src={bg} alt="bg" className="presale__bg" />
      <div className="presale__inner">
        <h2 className="presale__title">{title}</h2>

        {/* middle section cards */}
        <div className="presale__cards-section">
          {phases.map((phase, idx) => (
            <div key={idx} className="presale_card-container">
              <h2>{phase.title}</h2>
              <p>{phase.date}</p>
              <p>{phase.rate}</p>
              <p>Soft cap: {phase.softCap}</p>
              <p>Hard cap: {phase.hardCap}</p>
            </div>
          ))}
        </div>

        {/* absolute people figures over cards */}
        <div className="presale__figures">
          <Image
            src={people.person1}
            alt="person_image"
            className="presale__figures-left"
          />
          <Image
            src={people.person2}
            alt="person_image"
            className="presale__figures-right"
          />
        </div>

        {/* bottom section */}
        <div className="presale__bottom">
          <h3>{title2}</h3>
          <p>{howToBuy.step1}</p>
          <Image
            src={arrow}
            alt="arrow-icon"
            className="presale__bottom-arrow"
          />
          <p>{howToBuy.step2}</p>
          <Image
            src={arrow}
            alt="arrow-icon"
            className="presale__bottom-arrow"
          />
          <p>{howToBuy.step3}</p>
        </div>
      </div>
    </section>
  );
};

export default Presale;
