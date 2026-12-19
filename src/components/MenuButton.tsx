import React from "react";
import { IoMenu } from "react-icons/io5";

interface MenuButtonProps {
  onClick: () => void;
  className?: string;
  ariaExpanded?: boolean;
}

const MenuButton: React.FC<MenuButtonProps> = ({ onClick, className = "", ariaExpanded = false }) => (
  <button
    data-collapse-toggle="navbar-default"
    type="button"
    className={`inline-flex items-center ml-3 md:hidden text-xl hover:opacity-70 p-2 transition-opacity duration-200 ${className}`}
    aria-controls="navbar-default"
    aria-expanded={ariaExpanded}
    aria-label={ariaExpanded ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
    onClick={onClick}
    role="button"
  >
    <IoMenu />
  </button>
);

export default MenuButton;
