import { useLanguage } from "../../context/LanguageContext";

export default function Skills({ skills, onSkillsChange }) {
    const form = useLanguage().t.form;

    return (
        <section className="skills">
            <h2>{form.skills}</h2>

            <div>
                <label htmlFor="skills">{form.skills}</label>
                <textarea
                    id="skills"
                    name="skills"
                    rows="4"
                    value={skills}
                    onChange={onSkillsChange}
                    placeholder={form.skillsPlaceholder}
                />
            </div>
        </section>
    );
}