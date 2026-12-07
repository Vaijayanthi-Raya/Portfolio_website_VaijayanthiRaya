"use client";

import { Linkedin, Mail } from "lucide-react";
import { contact } from "@/lib/data";
import HoverLinks from "./HoverLinks";

export default function SocialIcons() {
  return (
    <div className="fixed bottom-7 left-8 z-[100] hidden flex-col items-center gap-4 sm:flex">
      <HoverLinks href={contact.linkedin} label="LinkedIn">
        <Linkedin size={18} />
      </HoverLinks>
      <HoverLinks href={`mailto:${contact.email}`} label="Email">
        <Mail size={18} />
      </HoverLinks>
    </div>
  );
}
