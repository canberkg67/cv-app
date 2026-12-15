import "../styles/header.css";
import PrivIcon from "../svg/PrivIcon";
import { useLanguage } from "../../context/LanguageContext";

export default function Header() {
    const { language, setLanguage, t } = useLanguage();

    return (
        <header className="app-header">
            <div className="header-brand">
                <img src="/notebook.svg" alt={t.header.logoAlt} />
                <div className="header-content">
                    <h1>{t.header.title}</h1>
                    <p>{t.header.description}</p>
                    <p className="privacy-note">
                        <PrivIcon /> {t.header.privacy}
                    </p>
                </div>
            </div>
            <div className="header-actions">
                <div
                    className="app-language-switch"
                    role="group"
                    aria-label={t.header.languageSelectLabel}
                >
                    <button
                        type="button"
                        aria-pressed={language === "en"}
                        onClick={() => setLanguage("en")}
                    >
                        English
                    </button>
                    <button
                        type="button"
                        aria-pressed={language === "tr"}
                        onClick={() => setLanguage("tr")}
                    >
                        Türkçe
                    </button>
                </div>
                <button className="download-button" type="button" onClick={() => window.print()}>
                    {t.header.downloadPdf}
                </button>
            </div>
            <p className="mobile-preview-link">
                {t.header.mobilePreviewBeforeLink}{" "}
                <a href="#cv-preview">{t.header.mobilePreviewLink}</a>.
            </p>
        </header>
    );
}