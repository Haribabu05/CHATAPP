import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient({
  defaultOptions: {
    queries : {
      refetchOnWindowFocus : false,
    }
  }
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      
        <App />
     
    </BrowserRouter>
     </QueryClientProvider>
  </StrictMode>
);

// import { createRoot } from "react-dom/client";

// createRoot(document.getElementById("root")!).render(
//   <h1 style={{ color: "red", fontSize: "40px" }}>
//     REACT IS WORKING
//   </h1>
// );

// import { createRoot } from "react-dom/client";
// import App from "./App";

// createRoot(document.getElementById("root")!).render(
//   <App />
// );

// import { createRoot } from "react-dom/client";
// import { BrowserRouter } from "react-router-dom";
// import App from "./App";

// createRoot(document.getElementById("root")!).render(
//   <BrowserRouter>
//     <App />
//   </BrowserRouter>
// );
