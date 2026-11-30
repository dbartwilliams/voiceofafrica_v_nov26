import './index.css'


import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"

import App from "./App.jsx";

const client = new QueryClient();

const root = createRoot(document.getElementById("root"));

root.render(
  <StrictMode>
    <QueryClientProvider client={client}>
    <BrowserRouter basename="/">
      <App />
    </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>
);

