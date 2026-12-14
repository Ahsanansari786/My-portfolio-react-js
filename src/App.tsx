@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap');

:root {
    --backgroun-color: rgba(255, 253, 236, 0.314);
    --primary-color: rgb(247, 255, 209);
    --secondary-color: rgb(190, 134, 255);

    --text-shadow: rgba(0, 0, 0, 0.6);
    --button-shadow: rgba(190, 134, 255, 0.419);

    --text-color-primary: rgb(0, 0, 0);
    --text-color-secondary: rgb(156, 70, 255);
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
     font-family: 'Outfit', sans-serif;
}

body {
    font-family: Arial, sans-serif;
}

/* BACKGROUND SECTION */
.hero {
    background-image: url("./assets/Bakgroundimage.jpg");
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    min-height: 100vh;

    position: relative;
    isolation: isolate;
}

.hero::before {
    content: "";
    position: absolute;
    inset: 0;
    background: rgba(255, 255, 255, 0.175);
    z-index: -1;
}

/* NAVBAR */
nav {
    width: 100%;
    height: 50px;
    position: fixed;
    top: 0;
    left: 0;
    z-index: 1000;
    background-color: var(--button-shadow);
    backdrop-filter: blur(10px);
}

.navbar {
    max-width: 1200px;
    width: 100%;
    height: 100%;
    margin: auto;
    padding: 0 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

/* LOGO */
.logo b {
    color: var(--primary-color);
    font-size: 28px;
    font-weight: 700;
    cursor: pointer;
    text-shadow: 2px 2px 4px var(--text-shadow);
}
.logo b span{
    color: var(--secondary-color);
}

/* NAV LINKS */
.nav-links ul {
    display: flex;
    align-items: center;
    gap: 40px;
    list-style: none;
}

.nav-links li {
    display: flex;
    align-items: center;
}

.nav-links a {
    position: relative;
    color: var(--primary-color);
    font-size: 17px;
    font-weight: 600;
    text-decoration: none;
    cursor: pointer;
    text-shadow: 2px 2px 4px var(--text-shadow);
    transition: color 0.3s ease;
}

.nav-links a:hover {
    color: var(--secondary-color);
}

.nav-links a::after {
    content: "";
    position: absolute;
    left: 0;
    bottom: -7px;
    width: 0;
    height: 2px;
    background-color: var(--secondary-color);
    transition: width 0.3s ease;
}

.nav-links a:hover::after {
    width: 100%;
}

/* HERO CONTENT */
.hero-content {
    max-width: 1200px;
    margin: auto;
    padding-top: 180px;
    align-items: center;
    text-align: center;
}

.hero-content h1 {
    color: var(--primary-color);
    font-size: 48px;
    margin-bottom: 15px;
    text-shadow: 2px 2px 2px var(--text-shadow);
}

.hero-content span {
    color: var(--secondary-color);
}

.hero-content p {
    color: var(--primary-color);
    font-size: 22px;
    text-shadow: 2px 2px 2px var(--text-shadow);
}

/* BUTTON */
.btn {
    background-color: transparent;
    color: var(--primary-color);
    border: 2px solid var(--secondary-color);
    padding: 14px 35px;
    font-size: 16px;
    font-weight: 600;
    font-family: Arial, sans-serif;
    border-radius: 30px;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 1px 2px 2px var(--button-shadow);
}

/* HOVER EFFECT */
.btn:hover {
    background-color: var(--secondary-color);
    color: var(--primary-color);
    transform: translateY(-3px);
    box-shadow: 0 5px 15px rgba(190, 134, 255, 0.3);
}

/* ACTIVE EFFECT */
.btn:active {
    transform: scale(0.96);
}

/* ABOUT ME SECTION */
.about-section {
    width: 100%;
    min-height: 300px;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 60px 20px;
    background-color: var(--backgroun-color);
}

/* ABOUT SECTION */
.about-section {
    width: 100%;
    min-height: 400px;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 60px 100px;
}

/* ABOUT SECTION */
.about-section {
    width: 100%;
    min-height: 450px;
    display: flex;
    justify-content: space-around;
    align-items: center;
    padding: 60px 100px;
    gap: 60px;
}

/* ABOUT TEXT */
.about_me {
    flex: 1;
    max-width: 550px;
    color: var(--text-color-primary);
    border-left: 3px solid var(--secondary-color);
    padding: 10px 20px;
}

.about_me h1 {
    font-size: 40px;
    margin-bottom: 12px;
}

.about_me h1 span {
    color: var(--text-color-secondary);
}

.about_me h2 {
    font-size: 22px;
    color: var(--text-color-secondary);
    margin-bottom: 20px;
}

.about_me p {
    font-size: 16px;
    line-height: 1.7;
    text-align: justify;
}

/* ABOUT IMAGE */
.about-image {
    flex: 1;
    display: flex;
    justify-content: center;
}

.about-image img {
    width: 100%;
    max-width: 350px;
    height: 350px;
    object-fit: cover;
    border-radius: 20px;
    box-shadow: 0 5px 20px rgba(190, 134, 255, 0.3);
}

/* BUTTONS */
.about-section .buttons {
    margin-top: 25px;
}

.about-section .btn {
    color: var(--primary-color);
    background-color: var(--secondary-color);
    box-shadow: 0 3px 12px var(--button-shadow);
}

.about-section .btn:hover {
    background-color: var(--text-color-secondary);
    color: white;
    transform: translateY(-4px);
    box-shadow: 0 5px 18px var(--button-shadow);
}

/* MY LEARNING JOURNEY */
.skills-section {
    width: 100%;
    min-height: 450px;
    padding: 80px 100px;
    background-color: var(--backgroun-color);
    text-align: center;
}

/* SECTION HEADING */
.skills-heading h1 {
    font-size: 40px;
    font-weight: 700;
    color: var(--text-color-primary);
    margin-bottom: 12px;
    text-shadow: 1px 2px 4px rgba(0, 0, 0, 0.15);
}

.skills-heading h1 span {
    color: var(--text-color-secondary);
}

.skills-heading p {
    font-size: 17px;
    color: var(--text-color-primary);
    margin-bottom: 50px;
}

/* SKILLS CONTAINER */
.skills {
    max-width: 1100px;
    margin: auto;
    display: flex;
    justify-content: center;
    align-items: stretch;
    gap: 35px;
}

/* SKILL CARDS */
.skill {
    flex: 1;
    padding: 35px 25px;
    background: rgba(255, 255, 255, 0.65);
    border: 1px solid rgba(190, 134, 255, 0.55);
    border-radius: 18px;

    box-shadow:
        0 4px 10px rgba(0, 0, 0, 0.04),
        0 10px 25px rgba(190, 134, 255, 0.12);

    transition: all 0.35s ease;
}

/* CARD TITLE */
.skill h1 {
    font-size: 28px;
    font-weight: 700;
    color: var(--text-color-secondary);
    margin-bottom: 18px;
    text-shadow: 0 2px 4px rgba(156, 70, 255, 0.15);
}

/* CARD DESCRIPTION */
.skill p {
    font-size: 16px;
    line-height: 1.8;
    color: var(--text-color-primary);
}

/* CARD HOVER */
.skill:hover {
    transform: translateY(-8px);
    border-color: var(--secondary-color);

    box-shadow:
        0 8px 18px rgba(190, 134, 255, 0.16),
        0 15px 35px rgba(190, 134, 255, 0.22);

    background: rgba(255, 255, 255, 0.9);
}

/* CONTACT ME SECTION */
.contact-me {
    width: 100%;
    min-height: 350px;
    padding: 80px 20px;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: var(--backgroun-color);
    text-align: center;
}

/* CONTACT FORM CONTAINER */
.contact-form {
    width: 100%;
    max-width: 800px;
    padding: 50px 40px;
    background: rgba(255, 255, 255, 0.65);
    border: 1px solid rgba(190, 134, 255, 0.5);
    border-radius: 20px;

    box-shadow:
        0 5px 15px rgba(0, 0, 0, 0.05),
        0 12px 30px rgba(190, 134, 255, 0.15);

    transition: all 0.3s ease;
}

/* CONTACT HEADING */
.contact-form h1 {
    font-size: 40px;
    font-weight: 700;
    color: var(--text-color-primary);
    margin-bottom: 15px;
    text-shadow: 1px 2px 4px rgba(0, 0, 0, 0.15);
}

.contact-form h1 span {
    color: var(--text-color-secondary);
}

/* CONTAINER HOVER */
.contact-form:hover {
    transform: translateY(-5px);
    box-shadow:
        0 8px 20px rgba(190, 134, 255, 0.15),
        0 15px 35px rgba(190, 134, 255, 0.2);
}

/* CONTACT ME SECTION */
.contact-me {
    width: 100%;
    min-height: 500px;
    padding: 80px 20px;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: var(--backgroun-color);
    text-align: center;
}

/* CONTACT FORM CONTAINER */
.contact-form {
    width: 100%;
    max-width: 750px;
    padding: 45px 50px;
    background: rgba(255, 255, 255, 0.75);
    border: 1px solid rgba(190, 134, 255, 0.5);
    border-radius: 20px;

    box-shadow:
        0 5px 15px rgba(0, 0, 0, 0.05),
        0 12px 30px rgba(190, 134, 255, 0.15);

    transition: 0.3s ease;
}

.contact-form:hover {
    box-shadow:
        0 8px 20px rgba(190, 134, 255, 0.15),
        0 15px 35px rgba(190, 134, 255, 0.22);
}

/* CONTACT HEADING */
.contact-form h1 {
    font-size: 40px;
    font-weight: 700;
    color: var(--text-color-primary);
    margin-bottom: 15px;
    text-shadow: 1px 2px 4px rgba(0, 0, 0, 0.15);
}

.contact-form h1 span {
    color: var(--text-color-secondary);
}

/* FORM INPUTS */
.contact-inputs {
    display: flex;
    flex-direction: column;
    text-align: left;
    gap: 12px;
    margin-top: 30px;
}

/* LABELS */
.contact-inputs label {
    font-size: 16px;
    font-weight: 600;
    color: var(--text-color-primary);
    margin-top: 8px;
}

/* INPUT FIELDS */
.contact-inputs input,
.contact-inputs textarea {
    width: 100%;
    padding: 14px 16px;
    font-size: 15px;
    font-family: Arial, sans-serif;
    color: var(--text-color-primary);

    background: rgba(255, 255, 255, 0.85);
    border: 1px solid rgba(190, 134, 255, 0.55);
    border-radius: 10px;

    outline: none;
    transition: all 0.3s ease;
}

/* PLACEHOLDER */
.contact-inputs input::placeholder,
.contact-inputs textarea::placeholder {
    color: rgba(0, 0, 0, 0.45);
}

/* INPUT FOCUS */
.contact-inputs input:focus,
.contact-inputs textarea:focus {
    border-color: var(--text-color-secondary);
    box-shadow: 0 0 10px var(--button-shadow);
    background-color: white;
}

/* MESSAGE TEXTAREA */
.contact-inputs textarea {
    resize: vertical;
    min-height: 130px;
}

/* CONTACT BUTTON */
.contact-form .btn {
    align-self: center;
    margin-top: 18px;

    background-color: var(--secondary-color);
    color: white;
    border: 2px solid var(--secondary-color);

    box-shadow: 0 4px 15px var(--button-shadow);
}

.contact-form .btn:hover {
    background-color: var(--text-color-secondary);
    border-color: var(--text-color-secondary);
    color: white;

    transform: translateY(-4px);
    box-shadow: 0 6px 20px var(--button-shadow);
}
