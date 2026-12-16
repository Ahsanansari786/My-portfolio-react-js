import './App.css';
import Navbar from './Components/Navbar';
import Hero from './Components/Hero';
import About from './Components/About';
import LearningJourney from './Components/Learning Journey';
import Contact from './Components/Contact';

function App() {
    return (
        <>
            {/* HERO SECTION */}
            <section className="hero" id="home">
                <Navbar />

                <Hero />
            </section>
            {/* ABOUT ME */}
            <About />
            {/* LEARNING JOURNEY */}
            <LearningJourney />
            {/* CONTACT ME */}
            <Contact />
        </>
    );
}

export default App;
