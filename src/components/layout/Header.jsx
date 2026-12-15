import "../styles/header.css";
import PrivIcon from "../svg/PrivIcon";

export default function Header() {
    return (
        <header className="app-header">
            <div className="header-brand">
                <img src="/notebook.svg" alt="Logo" />
                <div className="header-content">
                    <h1>CraftV - Build Your CV</h1>
                    <p>Fill out the form below, choose a template and download your CV as a PDF.</p>
                    <p className="privacy-note">
                        <PrivIcon /> Privacy: Your data stays in your browser. It is not sent to a server.
                    </p>
                </div>
            </div>
            <button type="button" onClick={() => window.print()}>
                Print / Save as PDF
            </button>
            <p className="mobile-preview-link">
                You can see the CV preview {" "}
                <a href="#cv-preview">below</a>.
            </p>
        </header>
    );
}