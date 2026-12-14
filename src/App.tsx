
import './App.css'

import { type FormEvent } from 'react'

import Button from './components/Button'
import Skill from './components/Skill'

import laptop from './assets/Ahsan Image 1.jpeg'

function App() {

    // GET STARTED BUTTON
    const goToAbout = () => {
        document.getElementById('about')?.scrollIntoView({
            behavior: 'smooth'
        });
    };

    // LEARN MORE BUTTON
    const goToSkills = () => {
        document.getElementById('skills')?.scrollIntoView({
            behavior: 'smooth'
        });
    };

    // CONTACT FORM
    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const form = event.currentTarget;
        const formData = new FormData(form);

        const name = formData.get('userName');
        const email = formData.get('email');
        const number = formData.get('contactNumber');
        const message = formData.get('message');

        const subject = encodeURIComponent(`Portfolio Contact - ${name}`);

        const body = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\nContact Number: ${number}\n\nMessage:\n${message}`
        );

        // Apna email address yahan add karna
        const receiverEmail = 'your-email@example.com';

        window.location.href = `mailto:${receiverEmail}?subject=${subject}&body=${body}`;

        form.reset();
    };

    return (
        <>
            {/* HERO SECTION */}
            <section className="hero" id="home">

                <nav>
                    <div className="navbar">

                        <div className="logo">
                            <b>Portfolio<span>.</span></b>
                        </div>

                        <div className="nav-links">
                            <ul>
                                <li><a href="#home">Home</a></li>
                                <li><a href="#about">About Me</a></li>
                                <li><a href="#contact">Contact Me</a></li>
                            </ul>
                        </div>

                    </div>
                </nav>

                <div className="hero-content">

                    <h1>
                        Welcome To My <span>Portfolio</span>
                    </h1>

                    <p>
                        Aspiring Front-End Developer currently learning
                        Web & App Development at Saylani IT Training
                        Center (SIT).
                        <br />
                        Building skills in HTML, CSS, and JavaScript
                        with a goal of becoming a Full-Stack Developer.
                    </p>

                    <br />

                    <div className="buttons">
                        <Button text="Get Started" onClick={goToAbout} />
                    </div>

                </div>
            </section>

            {/* ABOUT ME SECTION */}
            <section className="about-section" id="about">

                <div className="about_me">

                    <h1>About <span>Me</span></h1>

                    <h2>
                        <b>Learn About Myself</b>
                    </h2>

                    <p>
                        I'm currently learning HTML, CSS, Bootstrap,
                        and JavaScript, while exploring Java and
                        TypeScript. My goal is to become a Full-Stack
                        Developer. With a background in Graphic
                        Designing, I enjoy combining creativity with
                        technology to build responsive and
                        user-friendly applications.
                    </p>

                    <div className="buttons">
                        <Button text="Learn More..." onClick={goToSkills} />
                    </div>

                </div>

                <div className="about-image">
                    <img src={laptop} alt="About Me" />
                </div>

            </section>

            {/* MY LEARNING JOURNEY */}
            <section className="skills-section" id="skills">

                <div className="skills-heading">
                    <h1>My Learning <span>Journey</span></h1>
                    <p>Technologies I'm currently learning and improving.</p>
                </div>

                <div className="skills">

                    <Skill
                        title="HTML5"
                        description="I have completed HTML and gained strong skills in creating structured web pages."
                    />

                    <Skill
                        title="CSS3"
                        description="I am learning CSS to create attractive and responsive web designs."
                    />

                    <Skill
                        title="JavaScript"
                        description="I am learning JavaScript to add functionality and interactivity to websites."
                    />

                </div>
            </section>

            {/* CONTACT ME */}
            <section className="contact-me" id="contact">

                <div className="contact-form">

                    <h1>Contact <span>Us</span></h1>

                    <form className="contact-inputs" onSubmit={handleSubmit}>

                        <label htmlFor="user-name">User Name</label>
                        <input
                            type="text"
                            id="user-name"
                            name="userName"
                            placeholder="Enter your name"
                            required
                        />

                        <label htmlFor="user-email">Email Address</label>
                        <input
                            type="email"
                            id="user-email"
                            name="email"
                            placeholder="Enter your email"
                            required
                        />

                        <label htmlFor="contact-number">Contact Number</label>
                        <input
                            type="tel"
                            id="contact-number"
                            name="contactNumber"
                            placeholder="Enter your contact number"
                            required
                        />

                        <label htmlFor="user-message">Message</label>
                        <textarea
                            id="user-message"
                            name="message"
                            placeholder="Write your message..."
                            rows={5}
                            required
                        />

                        <Button text="Send Message" type="submit" />

                    </form>

                </div>
            </section>
        </>
    )
}

export default App
