import Button from './Button';

function Hero() {
    const goToAbout = () => {
        document.getElementById('about')?.scrollIntoView({
            behavior: 'smooth'
        });
    };

    return (
        <div className="hero-content">
            <h1>Welcome To My <span>Portfolio</span>!</h1>

            <p>
                Aspiring Front-End Developer currently learning
                Web & App Development
                <br/>
                at Saylani IT Training
                Center (SIT).
                <br />
                Building skills in HTML, CSS, and JavaScript
                with a goal of becoming a Full-Stack Developer.
            </p>

            <br />

            <div className="buttons">
                <Button text="Get Started" onClick={goToAbout}/>
            </div>
        </div>
    );
}

export default Hero;
