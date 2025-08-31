import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "./routes/AppRoutes";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Amplify } from "aws-amplify";
import awsconfig from "./aws-exports";
import "./styles/global.css";
import { useAuthSession } from "./hooks/useAuthSession";

Amplify.configure(awsconfig);
const queryClient = new QueryClient();

const App = () => { useAuthSession(); return <AppRoutes />; };

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>
);