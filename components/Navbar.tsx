"use client";

import { contact } from "@/lib/data";
import SocialIcons from "./SocialIcons";
import ResumeButton from "./ResumeButton";

export default function Navbar() {
  return (
    <>
      <div className="fixed left-0 right-0 top-0 z-[100] flex items-center justify-between gap-3 bg-bg/80 px-4 py-5 backdrop-blur-md sm:gap-4 sm:px-8 sm:py-7">
        <a href="#hero" className="shrink-0 font-sans text-2xl font-extrabold tracking-wide sm:text-3xl">
          VR<span className="text-teal">.</span>
        </a>

        <a
          href={`mailto:${contact.email}`}
          className="hidden lg:block font-medium text-[13px] text-dim hover:text-teal transition-colors"
        >
          {contact.email}
        </a>

        <div className="flex shrink-0 gap-3 sm:gap-7">
          {[
            { label: "About", href: "#about", mobileHidden: false },
            { label: "Career", href: "#experience", mobileHidden: true },
            { label: "Education", href: "#education", mobileHidden: true },
            { label: "Work", href: "#projects", mobileHidden: false },
            { label: "Contact", href: "#contact", mobileHidden: false },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`${item.mobileHidden ? "hidden sm:block" : "block"} group relative h-4 overflow-hidden`}
            >
              <span className="flex flex-col transition-transform duration-300 ease-out group-hover:-translate-y-1/2">
                <span className="text-[10.5px] font-medium uppercase leading-4 tracking-wider text-dim sm:text-[12.5px]">
                  {item.label}
                </span>
                <span className="text-[10.5px] font-medium uppercase leading-4 tracking-wider text-teal sm:text-[12.5px]">
                  {item.label}
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>

      <SocialIcons />
      <ResumeButton />
    </>
  );
}
