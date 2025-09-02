import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// simport { ShoppingCart } from "./component/ShoppingCart";
// import { ThemeProvider } from "./context/ThemeProvider";
// import { RenderCouter } from "./component/RenderCouter";
// import { Exersice04 } from "./component/Exersice04";
// import { RandomQuote } from "./component/RandomQuote";
// import { KeyTracker } from "./component/keyTracker";
import { ScrollToSection } from "./component/ScrollToSection";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* Bai01 */}
    {/* <ShoppingCart></ShoppingCart> */}
    {/* Bai02  */}
    {/* <ThemeProvider></ThemeProvider> */}
    {/* Bai03  */}
    {/* <RenderCouter></RenderCouter> */}
    {/* Bai04  */}
    {/* <Exersice04></Exersice04> */}
    {/* bài05  */}
    {/* <RandomQuote></RandomQuote> */}
    {/* Bai06  */}
    {/* <KeyTracker></KeyTracker> */}
    {/* bai07 */}
    <ScrollToSection></ScrollToSection>
  </StrictMode>
);