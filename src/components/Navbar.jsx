import React, { useState } from "react";
import Container from "./Container";
import { AiOutlineMenu } from "react-icons/ai";
import { GrClose } from "react-icons/gr";

export default function Navbar() {
  const navLinks = [
    { id: 1, title: "Понравилось", href: "#" },
    { id: 2, title: "личный кабинет", href: "#" },
    { id: 3, title: "настройки", href: "#" },
  ];
  const [isNavActive, setIsNavActive] = useState(false);

  return (
    <nav className="bg-[#0F0F0F]">
      <Container>
        <div className="flex items-center justify-between  py-8">
          <img src="/logo.svg" alt="logo" />
          <div className="hidden md:flex md:gap-10 md:items-center">
            {navLinks.map((link) => (
              <a
                href={link.href}
                key={link.id}
                className="uppercase text-[#969696] font-normal text-[14px]"
              >
                {link.title}
              </a>
            ))}
          </div>
          <button
            onClick={() => setIsNavActive(!isNavActive)}
            className="cursor-pointer md:hidden"
          >
            {isNavActive ? (
              <GrClose size={30} color="#fff" />
            ) : (
              <AiOutlineMenu size={30} color="#fff" />
            )}
          </button>
        </div>
      </Container>
    </nav>
  );
}
