import { useLanguage } from "../../context/LanguageContext";

export default function Experience({
    experience,
    onExperienceChange,
    onAddExperience,
    onRemoveExperience
}) {
    const form = useLanguage().t.form;

    return (
        <section className="experience">
            <h2>{form.experience}</h2>
            {experience.map((entry, index) => (
                <div className="form-entry-group" key={entry.id}>
                    <div className="experience-entry">
                    <h3>{form.experienceEntry.replace("{number}", String(experience.length - index))}</h3>
                    <fieldset disabled={index !== 0}>
                    <div>
                        <label htmlFor={`company-${entry.id}`}>{form.company}</label>
                        <input
                            type="text"
                            id={`company-${entry.id}`}
                            name="company"
                            value={entry.company}
                            onChange={(event) => onExperienceChange(entry.id, event)}
                        />
                    </div>

                    <div>
                        <label htmlFor={`position-${entry.id}`}>{form.position}</label>
                        <input
                            type="text"
                            id={`position-${entry.id}`}
                            name="position"
                            value={entry.position}
                            onChange={(event) => onExperienceChange(entry.id, event)}
                        />
                    </div>

                    <div>
                        <label htmlFor={`jobLocation-${entry.id}`}>{form.location}</label>
                        <input
                            type="text"
                            id={`jobLocation-${entry.id}`}
                            name="jobLocation"
                            value={entry.jobLocation}
                            onChange={(event) => onExperienceChange(entry.id, event)}
                        />
                    </div>

                    <div>
                        <label htmlFor={`jobStartDate-${entry.id}`}>{form.startDate}</label>
                        <input
                            type="month"
                            id={`jobStartDate-${entry.id}`}
                            name="jobStartDate"
                            value={entry.jobStartDate}
                            onChange={(event) => onExperienceChange(entry.id, event)}
                        />
                    </div>

                    <div>
                        <label htmlFor={`jobEndDate-${entry.id}`}>{form.endDate}</label>
                        <input
                            type="month"
                            id={`jobEndDate-${entry.id}`}
                            name="jobEndDate"
                            value={entry.jobEndDate}
                            onChange={(event) => onExperienceChange(entry.id, event)}
                        />
                    </div>

                    <div>
                        <label htmlFor={`jobDescription-${entry.id}`}>{form.description}</label>
                        <textarea
                            id={`jobDescription-${entry.id}`}
                            name="jobDescription"
                            rows="4"
                            value={entry.jobDescription}
                            onChange={(event) => onExperienceChange(entry.id, event)}
                        />
                    </div>
                    </fieldset>
                    {index === 0 && (
                        <button type="button" onClick={onAddExperience}>
                            {form.addExperience}
                        </button>
                    )}
                    </div>
                    <button
                        type="button"
                        className="remove-button"
                        onClick={() => onRemoveExperience(entry.id)}
                        aria-label={form.removeExperience.replace("{number}", String(experience.length - index))}
                    >
                        {form.removeExperience.replace("{number}", String(experience.length - index))}
                    </button>
                </div>
            ))}
            {experience.length === 0 && (
                <button type="button" onClick={onAddExperience}>
                    {form.addExperience}
                </button>
            )}
        </section>
    );
}