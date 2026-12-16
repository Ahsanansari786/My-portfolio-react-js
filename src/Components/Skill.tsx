type SkillProps = {
    title: string;
    description: string;
};

function Skill({ title, description }: SkillProps) {
    return (
        <div className="skill">
            <h1>{title}</h1>
            <p>{description}</p>
        </div>
    );
}

export default Skill;