import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export const Content = () => {
  const theme = useContext(ThemeContext);
  return (
    <div>
      <p>Day la noi dung chinh cua ung dung</p>
      <p>Theme hien tai: {theme?.theme}</p>
    </div>
  );
};
