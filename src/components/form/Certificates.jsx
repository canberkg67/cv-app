import { useLanguage } from "../../context/LanguageContext";

export default function Certificates({
    certificates,
    onCertificatesChange,
    onAddCertificate,
    onRemoveCertificate
}) {
    const form = useLanguage().t.form;

    return (
        <section className="form-certificates">
            <h2>{form.certificates}</h2>
            {certificates.map((entry, index) => (
                <div className="form-entry-group" key={entry.id}>
                    <div className="certificate-entry">
                    <h3>{form.certificateEntry.replace("{number}", String(certificates.length - index))}</h3>
                    <fieldset disabled={index !== 0}>
                    <div>
                        <label htmlFor={`certificateName-${entry.id}`}>{form.certificateName}</label>
                        <input
                            type="text"
                            id={`certificateName-${entry.id}`}
                            name="certificateName"
                            value={entry.certificateName}
                            onChange={(event) => onCertificatesChange(entry.id, event)}
                        />
                    </div>

                    <div>
                        <label htmlFor={`issuingOrganization-${entry.id}`}>
                            {form.issuingOrganization}
                        </label>
                        <input
                            type="text"
                            id={`issuingOrganization-${entry.id}`}
                            name="issuingOrganization"
                            value={entry.issuingOrganization}
                            onChange={(event) => onCertificatesChange(entry.id, event)}
                        />
                    </div>

                    <div>
                        <label htmlFor={`certificateDate-${entry.id}`}>{form.date}</label>
                        <input
                            type="month"
                            id={`certificateDate-${entry.id}`}
                            name="certificateDate"
                            value={entry.certificateDate}
                            onChange={(event) => onCertificatesChange(entry.id, event)}
                        />
                    </div>

                    <div>
                        <label htmlFor={`certificateLink-${entry.id}`}>{form.certificateLink}</label>
                        <input
                            type="url"
                            id={`certificateLink-${entry.id}`}
                            name="certificateLink"
                            value={entry.certificateLink}
                            onChange={(event) => onCertificatesChange(entry.id, event)}
                        />
                    </div>
                    </fieldset>
                    {index === 0 && (
                        <button type="button" onClick={onAddCertificate}>
                            {form.addCertificate}
                        </button>
                    )}
                    </div>
                    <button
                        type="button"
                        className="remove-button"
                        onClick={() => onRemoveCertificate(entry.id)}
                        aria-label={form.removeCertificate.replace("{number}", String(certificates.length - index))}
                    >
                        {form.removeCertificate.replace("{number}", String(certificates.length - index))}
                    </button>
                </div>
            ))}
            {certificates.length === 0 && (
                <button type="button" onClick={onAddCertificate}>
                    {form.addCertificate}
                </button>
            )}
        </section>
    );
}