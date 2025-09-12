"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = ({ logo, menuItems, sign }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="header ">
      <div className="header__inner">
        <div className="header__logo-wrapper">
          <Image src={logo} alt="Tokners Logo" className="header__logo" />
        </div>

        {/* Desktop Navigation */}
        <nav className="header__nav">
          <ul className="header__menu">
            {menuItems.map((item, index) => (
              <li key={index} className="header__menu-item">
                <Link href="#" className="header__menu-link">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Actions (Desktop) */}
        <div className="header__actions">
          <button className="header__btn header__btn--signin">
            {sign.text1}
          </button>
          <button className="header__btn header__btn--signup">
            {sign.text2}
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="header__toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="header__mobile">
          <ul className="header__mobile-menu">
            {menuItems.map((item, index) => (
              <li key={index} className="header__mobile-item">
                <Link
                  href="#"
                  className="header__mobile-link"
                  onClick={() => setIsOpen(false)}
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
          <div className="header__mobile-actions">
            <button className="header__btn header__btn--signin">
              {sign.text1}
            </button>
            <button className="header__btn header__btn--signup">
              {sign.text2}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
