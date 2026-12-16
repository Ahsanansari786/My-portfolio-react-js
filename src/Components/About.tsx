import Button from './Button';
import laptop from '../assets/Ahsan Image 1.jpeg';

function About() {
    const goToSkills = () => {
        document.getElementById('skills')?.scrollIntoView({
            behavior: 'smooth'
        });
    };

    return (
        <section className="about-section" id="about">
            <div className="about_me">
                <h1>About <span>Me</span></h1>
                <h2><b>Learn About Myself</b></h2>
                <p>
                    I'm currently learning HTML, CSS, Bootstrap,
                    and JavaScript while exploring Java and
                    TypeScript. My goal is to become a Full-Stack
                    Developer, continuously improving my skills
                    and knowledge to build creative, responsive,
                    and user-friendly applications.
                </p>

                <div className="buttons">
                    <Button text="Learn More..." onClick={goToSkills}/>
                </div>
            </div>

            <div className="about-image">
                <img src={laptop} alt="About Me" />
            </div>
        </section>
    );
}

export default About;
