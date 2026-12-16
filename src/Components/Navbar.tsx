function Navbar() {
    return (
        <nav>
            <div className="navbar">
                <div className="logo">
                    <b>◈Portfolio<span>.</span></b>
                </div>

                <div className="nav-links">
                    <ul>
                        <li><a href="#home">|Home|</a></li>
                        <li><a href="#skills">|Learning Journey|</a></li>
                        <li><a href="#about">|About Me|</a></li>
                        <li><a href="#contact">|Contact Me|</a></li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
