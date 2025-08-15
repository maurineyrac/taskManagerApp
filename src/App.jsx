import { ThemeProvider } from "./context/ThemeProvider";
import Navbar from "./components/Navbar/Navbar";
import { useState } from "react";
import { translations } from "./lib/translations";
import Board from "./pages/Board/Board";

function App() {
  const [lang, setLang] = useState("en");
  return (
    <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
      <>
        <Navbar lang={lang} translations={translations} setLang={setLang} />
        <Board lang={lang} translations={translations} />
      </>
    </ThemeProvider>
  );
}

export default App;
