import React from "react";
import Header from "../components/Header";
import ProfilePic from "../media/profilePic.jpeg";
import SonEspasesBotHub from "../media/SonEspasesBotHub.png";
import "./HomePage.css";
import { useLanguage } from "../context/languageContext";
import { homeTranslations } from "../translations/homeTranslations";
import resumePDF from "../media/Developer_Resume.pdf";
import efiwattApp from "../media/projects/efiwatt-app.webp";
import premiumTattoo from "../media/projects/premium-tattoo.webp";
import premiumTattooMobile from "../media/projects/premium-tattoo-mobile.webp";
import kiaraBeauty from "../media/projects/kiara-beauty.webp";
import kiaraBeautyMobile from "../media/projects/kiara-beauty-mobile.webp";
import gaiaTattoo from "../media/projects/gaia-tattoo.webp";
import gaiaTattooMobile from "../media/projects/gaia-tattoo-mobile.webp";
import magiCoffee from "../media/projects/magi-coffee.webp";
import magiCoffeeMobile from "../media/projects/magi-coffee-mobile.webp";

const projectImages: Record<string, { desktop: string; mobile: string }> = {
    "premium-tattoo": { desktop: premiumTattoo, mobile: premiumTattooMobile },
    "kiara-beauty": { desktop: kiaraBeauty, mobile: kiaraBeautyMobile },
    "gaia-tattoo": { desktop: gaiaTattoo, mobile: gaiaTattooMobile },
    "magi-coffee": { desktop: magiCoffee, mobile: magiCoffeeMobile },
};

const HomePage: React.FC = () => {
    const { language } = useLanguage();

    const t = homeTranslations[language];

    return (
        <div className="hm-main-container">
            <Header />



            {/* Hero Section */}
            <section className="hm-first-container">
                <div className="hm-about-myself-container">
                    <p className="hm-subtitle">{t.heroSubtitle}</p>

                    <h1 className="hm-title">{t.heroTitle}</h1>

                    <p className="hm-description">{t.heroDescription}</p>
                </div>

                <div className="hm-profile-pic-container">
                    <img
                        className="hm-profile-pic"
                        src={ProfilePic}
                        alt="David Gavilla"
                    />
                </div>
            </section>

            {/* About Me Section */}
            <section id="about" className="about-container">
                <div className="section-heading">
                    <h2 className="skills-title">
                        <span>{t.aboutSection.titleFirst}</span>
                        <strong>{t.aboutSection.titleHighlight}</strong>
                    </h2>

                    <hr className="line-after-title" />
                </div>

                <div className="about-card">
                    {t.aboutSection.description.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                    ))}
                </div>
            </section>

            {/* Experience & Projects Section */}
            <section id="projects" className="work-section">
                <div className="section-heading">
                    <h2 className="skills-title">
                        <span>{t.projectsSection.titleFirst}</span>
                        <strong>{t.projectsSection.titleHighlight}</strong>
                    </h2>

                    <hr className="line-after-title" />
                </div>

                <h3 className="work-group-title">{t.projectsSection.professionalTitle}</h3>

                <div className="case-list">
                    {t.experienceSection.jobs.map((job) => (
                        <article className="case" key={job.company}>
                            <div className="case-text">
                                <p className="case-meta">
                                    <strong>{job.company}</strong>, {job.companyDescription.toLowerCase()}
                                </p>
                                <h4 className="case-title">{job.role}</h4>
                                <p className="case-description">{job.description}</p>

                                <ul className="case-highlights">
                                    {job.highlights.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            </div>

                            <figure className="case-media">
                                <div className="browser-frame">
                                    <div className="browser-bar" aria-hidden="true">
                                        <i></i><i></i><i></i>
                                    </div>
                                    <img
                                        src={efiwattApp}
                                        alt={t.experienceSection.imageAlt}
                                        loading="lazy"
                                    />
                                </div>
                                <figcaption>{t.experienceSection.imageNote}</figcaption>
                            </figure>
                        </article>
                    ))}

                    <article className="case case-reverse">
                        <div className="case-text">
                            <h4 className="case-title">{t.projectsSection.botHub.title}</h4>
                            <p className="case-description">{t.projectsSection.botHub.description}</p>

                            <div className="project-tech-stack">
                                {t.projectsSection.botHub.techStack.map((tech) => (
                                    <span className="project-tech" key={tech}>
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <figure className="case-media">
                            <div className="browser-frame">
                                <div className="browser-bar" aria-hidden="true">
                                    <i></i><i></i><i></i>
                                </div>
                                <img
                                    src={SonEspasesBotHub}
                                    alt={t.projectsSection.botHub.title}
                                    loading="lazy"
                                />
                            </div>
                        </figure>
                    </article>
                </div>

                <div className="work-group-heading">
                    <h3 className="work-group-title">{t.projectsSection.personalTitle}</h3>
                    <p className="work-group-description">
                        {t.projectsSection.personalDescription}
                    </p>
                </div>

                <div className="showcase-grid">
                    {t.projectsSection.personal.map((project) => (
                        <article className="showcase" key={project.repo}>
                            <div className="showcase-media">
                                <img
                                    className="showcase-desktop"
                                    src={projectImages[project.image].desktop}
                                    alt={project.title}
                                    loading="lazy"
                                />
                                <img
                                    className="showcase-phone"
                                    src={projectImages[project.image].mobile}
                                    alt=""
                                    loading="lazy"
                                />
                            </div>

                            <div className="showcase-body">
                                <span className="project-tag">{project.tag}</span>
                                <h4 className="case-title">{project.title}</h4>
                                <p className="case-description">{project.description}</p>

                                <div className="project-tech-stack">
                                    {project.techStack.map((tech) => (
                                        <span className="project-tech" key={tech}>
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <a
                                    href={project.repo}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="project-link"
                                >
                                    {t.projectsSection.repoLabel}
                                </a>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            {/* Skills Section */}
            <section id="skills" className="skills-container">
                <div className="section-heading">
                    <h2 className="skills-title">
                        <span>{t.skillsSection.titleFirst}</span>
                        <strong>{t.skillsSection.titleHighlight}</strong>
                    </h2>

                    <p className="skills-description">
                        {t.skillsSection.description}
                    </p>

                    <hr className="line-after-title" />
                </div>

                <div className="skills-grid">
                    {t.skillsSection.categories.map((group) => (
                        <div className="skills-category" key={group.category}>
                            <h3 className="category-title">{group.category}</h3>

                            <div className="skills-list">
                                {group.items.map((skill) => (
                                    <div className="skill-container" key={skill}>
                                        <h4 className="skill-title">{skill}</h4>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Resume Section */}
            <section id="resume" className="project-container">
                <h2 className="skills-title">
                    <span>{t.resumeSection.titleFirst}</span>
                    <strong>{t.resumeSection.titleHighlight}</strong>
                </h2>

                <hr className="line-after-title" />

                <div className="resume-card">
                    <div className="resume-content">
                        <h2 className="project-card-title">
                            {t.resumeSection.cardTitle}
                        </h2>

                        <p className="project-description">
                            {t.resumeSection.description}
                        </p>

                        <a
                            href={resumePDF}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="resume-button"
                        >
                            {t.resumeSection.button}
                        </a>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="contact-container">
                <div className="section-heading">
                    <h2 className="skills-title">
                        <span className="ContactMe-text">{t.contactSection.titleFirst}</span>
                        <strong className="ContactMe-text">{t.contactSection.titleHighlight}</strong>
                    </h2>

                    <p className="skills-description">
                        {t.contactSection.description}
                    </p>

                    <hr className="line-after-title" />
                </div>

                <div className="contact-card">
                    <div className="contact-info-container">
                        <div className="contact-info-card">
                            <h3 className="contact-info-title">
                                {t.contactSection.contactInfo.title}
                            </h3>

                            <div className="contact-info-item">
                                <span className="contact-info-label">
                                    {t.contactSection.contactInfo.email}
                                </span>

                                <p className="contact-info-value">
                                    {t.contactSection.contactInfo.emailValue}
                                </p>
                            </div>

                             <div className="contact-info-item">
                                <span className="contact-info-label">
                                    {t.contactSection.contactInfo.phone}
                                </span>

                                <p className="contact-info-value">
                                    +34 640 157 129
                                </p>
                            </div>


                            <div className="contact-info-item">
                                <span className="contact-info-label">
                                    {t.contactSection.contactInfo.location}
                                </span>

                                <p className="contact-info-value">
                                    {t.contactSection.contactInfo.locationValue}
                                </p>
                            </div>

                            <div className="contact-info-item">
                                <span className="contact-info-label">
                                    {t.contactSection.contactInfo.availability}
                                </span>

                                <p className="contact-info-value">
                                    {t.contactSection.contactInfo.availabilityValue}
                                </p>
                            </div>
                        </div>

                        <form
                            className="contact-form"
                            action="https://formsubmit.co/davidgavilla@gmail.com"
                            method="POST"
                        >
                            <input type="hidden" name="_captcha" value="false" />

                            <input
                                type="hidden"
                                name="_subject"
                                value="New Portfolio Contact Message"
                            />

                            <div className="contact-input-group">
                                <label>{t.contactSection.form.name}</label>

                                <input
                                    type="text"
                                    name="name"
                                    placeholder={t.contactSection.form.namePlaceholder}
                                    required
                                />
                            </div>

                            <div className="contact-input-group">
                                <label>{t.contactSection.form.email}</label>

                                <input
                                    type="email"
                                    name="email"
                                    placeholder={t.contactSection.form.emailPlaceholder}
                                    required
                                />
                            </div>

                            <div className="contact-input-group">
                                <label>{t.contactSection.form.message}</label>

                                <textarea
                                    name="message"
                                    placeholder={t.contactSection.form.messagePlaceholder}
                                    rows={6}
                                    required
                                />
                            </div>

                            <button type="submit" className="contact-button">
                                {t.contactSection.form.button}
                            </button>
                        </form>
                    </div>
                </div>
            </section>
            

            
        </div>
    );
};

export default HomePage;