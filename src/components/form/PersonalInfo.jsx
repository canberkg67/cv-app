import { useLanguage } from "../../context/LanguageContext";

export default function PersonalInfo({
    personalInfo,
    onPersonalInfoChange,
    onProfilePhotoChange
}) {
    const form = useLanguage().t.form;

    return (
        <section className="personal-info">
            <h2>{form.personalInformation}</h2>

            <div>
                <label htmlFor="fullName">{form.fullName}</label>
                <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={personalInfo.fullName}
                    onChange={onPersonalInfoChange}
                />
            </div>

            <div>
                <label htmlFor="title">{form.title}</label>
                <input
                    type="text"
                    id="title"
                    name="title"
                    value={personalInfo.title}
                    onChange={onPersonalInfoChange}
                />
            </div>

            <div>
                <label htmlFor="email">{form.email}</label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={personalInfo.email}
                    onChange={onPersonalInfoChange}
                />
            </div>

            <div>
                <label htmlFor="phone">{form.phone}</label>
                <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={personalInfo.phone}
                    onChange={onPersonalInfoChange}
                />
            </div>

            <div>
                <label htmlFor="location">{form.location}</label>
                <input
                    type="text"
                    id="location"
                    name="location"
                    value={personalInfo.location}
                    onChange={onPersonalInfoChange}
                />
            </div>

            <div>
                <label htmlFor="linkedin">{form.linkedIn}</label>
                <input
                    type="url"
                    id="linkedin"
                    name="linkedin"
                    value={personalInfo.linkedin}
                    onChange={onPersonalInfoChange}
                />
            </div>

            <div>
                <label htmlFor="website">{form.website}</label>
                <input
                    type="url"
                    id="website"
                    name="website"
                    value={personalInfo.website}
                    onChange={onPersonalInfoChange}
                />
            </div>

            <div>
                <label htmlFor="about">{form.about}</label>
                <textarea
                    id="about"
                    name="about"
                    rows="4"
                    value={personalInfo.about}
                    onChange={onPersonalInfoChange}
                ></textarea>
            </div>

            <div>
                <label htmlFor="profilePhoto">{form.profilePhoto}</label>
                <input
                    type="file"
                    id="profilePhoto"
                    name="profilePhoto"
                    accept="image/*"
                    onChange={onProfilePhotoChange}
                />
            </div>
        </section>
    );
}