import { useLanguage } from "../../context/LanguageContext";

export default function Exams({
    exams,
    onExamsChange,
    onAddExam,
    onRemoveExam
}) {
    const form = useLanguage().t.form;

    return (
        <section className="cv-exams">
            <h2>{form.exams}</h2>
            {exams.map((entry, index) => (
                <div className="form-entry-group" key={entry.id}>
                    <div className="exam-entry">
                    <h3>{form.examEntry.replace("{number}", String(exams.length - index))}</h3>
                    <fieldset disabled={index !== 0}>
                    <div className="form-field">
                        <label htmlFor={`examName-${entry.id}`}>{form.examName}</label>
                        <input
                            type="text"
                            id={`examName-${entry.id}`}
                            name="examName"
                            placeholder={form.examNamePlaceholder}
                            value={entry.examName}
                            onChange={(event) => onExamsChange(entry.id, event)}
                        />
                    </div>

                    <div className="form-field">
                        <label htmlFor={`examScore-${entry.id}`}>{form.score}</label>
                        <input
                            type="text"
                            id={`examScore-${entry.id}`}
                            name="examScore"
                            value={entry.examScore}
                            onChange={(event) => onExamsChange(entry.id, event)}
                        />
                    </div>

                    <div className="form-field">
                        <label htmlFor={`examDate-${entry.id}`}>{form.date}</label>
                        <input
                            type="month"
                            id={`examDate-${entry.id}`}
                            name="examDate"
                            value={entry.examDate}
                            onChange={(event) => onExamsChange(entry.id, event)}
                        />
                    </div>

                    <div className="form-field">
                        <label htmlFor={`examDetails-${entry.id}`}>{form.additionalDetails}</label>
                        <textarea
                            id={`examDetails-${entry.id}`}
                            name="examDetails"
                            rows="3"
                            placeholder={form.examDetailsPlaceholder}
                            value={entry.examDetails}
                            onChange={(event) => onExamsChange(entry.id, event)}
                        />
                    </div>
                    </fieldset>
                    {index === 0 && (
                        <button type="button" onClick={onAddExam}>
                            {form.addExam}
                        </button>
                    )}
                    </div>
                    <button
                        type="button"
                        className="remove-button"
                        onClick={() => onRemoveExam(entry.id)}
                        aria-label={form.removeExam.replace("{number}", String(exams.length - index))}
                    >
                        {form.removeExam.replace("{number}", String(exams.length - index))}
                    </button>
                </div>
            ))}
            {exams.length === 0 && (
                <button type="button" onClick={onAddExam}>
                    {form.addExam}
                </button>
            )}
        </section>
    )
}