import Image from "next/image";
import Link from "next/link";
import React from "react";

const Footer = ({ bg, logo, menuItems, socials, copyright }) => {
  return (
    <footer className="footer">
      <Image src={bg} alt="footer background" className="footer__bg-top" />
      <div className="footer__inner">
        {/* Navigation Menu */}
        <nav className="footer__nav">
          <ul className="footer__menu">
            {menuItems.map((item, index) => (
              <li key={index} className="footer__menu-item">
                <Link href="#" className="footer__menu-link">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Bottom Section */}
        <div className="footer__bottom">
          <Image src={logo} alt="footer logo" className="footer__logo" />
          <div className="footer__socials">
            {socials.map((item, idx) => (
              <Image
                key={idx}
                src={item.icon}
                alt="social icon"
                className="footer__sociallogo"
              />
            ))}
          </div>
          <p className="footer__copyright">{copyright}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
