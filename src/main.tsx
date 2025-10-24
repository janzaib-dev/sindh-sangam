import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
 
let html = document.getElementById("root")
createRoot(html!).render(<App />);
console.log(html);
