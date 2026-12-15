import { useLanguage } from "../../context/LanguageContext";

export default function Projects({
    projects,
    onProjectsChange,
    onAddProject,
    onRemoveProject
}) {
    const form = useLanguage().t.form;

    return (
        <section className="form-projects">
            <h2>{form.projects}</h2>
            {projects.map((entry, index) => (
                <div className="form-entry-group" key={entry.id}>
                    <div className="project-entry">
                        <h3>{form.projectEntry.replace("{number}", String(projects.length - index))}</h3>
                        <div>
                            <label htmlFor={`projectName-${entry.id}`}>{form.projectName}</label>
                            <input
                                type="text"
                                id={`projectName-${entry.id}`}
                                name="projectName"
                                value={entry.projectName}
                                readOnly={index !== 0}
                                onChange={(event) => onProjectsChange(entry.id, event)}
                            />
                        </div>

                        <div>
                            <label htmlFor={`projectLink-${entry.id}`}>{form.projectLink}</label>
                            <input
                                type="url"
                                id={`projectLink-${entry.id}`}
                                name="projectLink"
                                value={entry.projectLink}
                                readOnly={index !== 0}
                                onChange={(event) => onProjectsChange(entry.id, event)}
                            />
                        </div>

                        <div>
                            <label htmlFor={`projectDescription-${entry.id}`}>
                                {form.description}
                            </label>
                            <textarea
                                id={`projectDescription-${entry.id}`}
                                name="projectDescription"
                                rows="4"
                                value={entry.projectDescription}
                                readOnly={index !== 0}
                                onChange={(event) => onProjectsChange(entry.id, event)}
                            />
                        </div>
                        {index === 0 && (
                            <button type="button" onClick={onAddProject}>
                                {form.addProject}
                            </button>
                        )}
                    </div>
                    <button
                        type="button"
                        className="remove-button"
                        onClick={() => onRemoveProject(entry.id)}
                        aria-label={form.removeProject.replace("{number}", String(projects.length - index))}
                    >
                        {form.removeProject.replace("{number}", String(projects.length - index))}
                    </button>
                </div>
            ))}
            {projects.length === 0 && (
                <button type="button" onClick={onAddProject}>
                    {form.addProject}
                </button>
            )}
        </section>
    );
}