import { useEffect, useState } from "react";
import { translations } from "../translation";
import { LanguageContext } from "./LanguageContext";

export function LanguageProvider({ children }) {
    const [language, setLanguage] = useState("en");
    const value = { language, setLanguage, t: translations[language] };

    useEffect(() => {
        document.documentElement.lang = language;
        document.title = translations[language].header.pageTitle;
    }, [language]);

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
}
