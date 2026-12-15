import "../styles/footer.css";
import { useLanguage } from "../../context/LanguageContext";

export default function Footer() {
    const { t } = useLanguage();

    return (
        <footer className="app-footer">
            <p>{t.footer.copyright}</p>
            <p>{t.footer.privacy}</p>
        </footer>
    );
}