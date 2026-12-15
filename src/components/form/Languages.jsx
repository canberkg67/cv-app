import { useLanguage } from "../../context/LanguageContext";

export default function Languages({
    language,
    onLanguageChange,
    onAddLanguage,
    onRemoveLanguage
}) {
    const form = useLanguage().t.form;

    return (
        <section className="form-languages">
            <h2>{form.languages}</h2>
            {language.map((entry, index) => (
                <div className="form-entry-group" key={entry.id}>
                    <div className="language-entry">
                    <h3>{form.languageEntry.replace("{number}", String(language.length - index))}</h3>
                    <fieldset disabled={index !== 0}>
                    <div>
                        <label htmlFor={`language-${entry.id}`}>{form.language}</label>
                        <input
                            type="text"
                            id={`language-${entry.id}`}
                            name="language"
                            value={entry.language}
                            onChange={(event) => onLanguageChange(entry.id, event)}
                        />
                    </div>

                    <div>
                        <label htmlFor={`languageLevel-${entry.id}`}>
                            {form.proficiencyLevel}
                        </label>
                        <select
                            id={`languageLevel-${entry.id}`}
                            name="languageLevel"
                            value={entry.languageLevel}
                            onChange={(event) => onLanguageChange(entry.id, event)}
                        >
                            <option value="" disabled>
                                {form.selectLevel}
                            </option>
                            <option value="Native">{form.native}</option>
                            <option value="A1">A1 - {form.beginner}</option>
                            <option value="A2">A2 - {form.elementary}</option>
                            <option value="B1">B1 - {form.intermediate}</option>
                            <option value="B2">B2 - {form.upperIntermediate}</option>
                            <option value="C1">C1 - {form.advanced}</option>
                            <option value="C2">C2 - {form.proficient}</option>
                        </select>
                    </div>
                    </fieldset>
                    {index === 0 && (
                        <button type="button" onClick={onAddLanguage}>
                            {form.addLanguage}
                        </button>
                    )}
                    </div>
                    <button
                        type="button"
                        className="remove-button"
                        onClick={() => onRemoveLanguage(entry.id)}
                        aria-label={form.removeLanguage.replace("{number}", String(language.length - index))}
                    >
                        {form.removeLanguage.replace("{number}", String(language.length - index))}
                    </button>
                </div>
            ))}
            {language.length === 0 && (
                <button type="button" onClick={onAddLanguage}>
                    {form.addLanguage}
                </button>
            )}
        </section>
    );
}