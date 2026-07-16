import React from "react";
import ReactDOM from "react-dom/client";
import { AppShell } from "./app/AppShell";
import { bootDocumentLang } from "./app/documentLang";
import { I18nProvider } from "./i18n";
import { IndiaMarketProvider } from "./v2/india/IndiaMarketContext";
import "./styles/global.css";
import "./v2/styles/foundation.css";

bootDocumentLang();

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("Root element #root not found");
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <I18nProvider>
      <IndiaMarketProvider>
        <AppShell />
      </IndiaMarketProvider>
    </I18nProvider>
  </React.StrictMode>,
);
