import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import useTextReader from "./useTextReader";

export default function TextReader() {
  const { speak } = useTextReader();
  const location = useLocation();

  useEffect(() => {
    let selector = "";
    switch (location.pathname) {
      case "/":
        selector = "#home";
        break;
      case "/About":
        selector = "#about";
        break;
      case "/Skills":
        selector = "#skills";
        break;
      case "/Project":
        selector = "#project";
        break;
      case "/Contact":
        selector = "#contact";
        break;
      default:
        selector = "#notfound";
    }

    const el = document.querySelector(selector);
    const text = el ? el.innerText : "";
    if (text) speak(text);
  }, [location.pathname]);

  return null; // UI render nahi karega
}
