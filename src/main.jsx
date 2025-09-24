import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { UserProvider } from "./Contexts/UserContext.jsx"; // ✅ Import UserProvider
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <UserProvider>  {/* ✅ Wrap the entire app */}
      <App />
    </UserProvider>
  </StrictMode>
);
