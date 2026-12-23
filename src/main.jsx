import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import "./styles.css";
import { BrowserRouter } from "react-router-dom";
import { CalculatorServiceProvider } from "./context/CalculatorServiceContext";
import { CurrencyServiceProvider } from "./context/CurrencyServiceContext";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>
    <BrowserRouter><CalculatorServiceProvider><CurrencyServiceProvider><App /></CurrencyServiceProvider></CalculatorServiceProvider></BrowserRouter>
  </React.StrictMode>
);
