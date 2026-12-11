  import { createRoot } from "react-dom/client";
  import App from "./app/App.tsx";
  import "./styles/index.css";
  import { ConvexClientProvider } from "./app/ConvexClientProvider.tsx";

  createRoot(document.getElementById("root")!).render(
    <ConvexClientProvider>
      <App />
    </ConvexClientProvider>
  );
  