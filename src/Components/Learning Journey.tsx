import Skill from './Skill';

function LearningJourney() {
    return (
        <section className="skills-section" id="skills">

            <div className="skills-heading">
                <h1>My Learning Journey</h1>
                <p>Technologies I'm currently learning and improving.</p>
            </div>

            <div className="skills">
                <Skill title="HTML5" description="I have completed HTML and gained strong skills in creating structured web pages."/>
                <Skill title="CSS3" description="I am learning CSS to create attractive and responsive web designs."/>
                <Skill title="JavaScript" description="I am learning JavaScript to add functionality and interactivity to websites."/>
            </div>
        </section>
    );
}

export default LearningJourney;
