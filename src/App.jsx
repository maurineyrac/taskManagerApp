import { ThemeProvider } from "./context/ThemeProvider";
import Navbar from "./components/Navbar/Navbar";
import { use, useEffect, useState } from "react";
import { translations } from "./lib/translations";
import Board from "./pages/Board/Board";

function App() {
  const [lang, setLang] = useState(() => {
    const savedLang = localStorage.getItem("appLang");
    return savedLang ? JSON.parse(savedLang) : "en";
  });

  useEffect(() => {
    localStorage.setItem("appLang", JSON.stringify(lang));
  }, [lang]);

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
