// ========= components/ContactsCard.jsx =========
import React from "react";
import { SidebarCard } from "./SidebarCard";

export const ContactsCard = ({
  onClick,
  i18n,
  imgSrc = "./images/MAOU_Litsey_1.svg",
  className = "",
  imgClassName = "rounded-full mx-auto mb-2",
}) => (
  <SidebarCard
    title={i18n.title}
    className={`text-center cursor-pointer ${className}`}
    onClick={onClick}
  >
    <img src={imgSrc} alt={i18n.alt} className={imgClassName} />
    <div className="text-sm">{i18n.name}</div>
  </SidebarCard>
);
