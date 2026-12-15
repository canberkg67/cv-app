import { useLanguage } from "../../context/LanguageContext";

export default function Other({ other, onOtherChange }) {
    const form = useLanguage().t.form;

    return (
        <section className="form-other">
            <h2>{form.other}</h2>
            <div>
                <label htmlFor="other">
                    {form.additionalInformation}
                </label>
                <textarea
                    id="other"
                    name="other"
                    rows="4"
                    placeholder={form.additionalInformationPlaceholder}
                    value={other}
                    onChange={onOtherChange}
                />
            </div>
        </section>
    );
}