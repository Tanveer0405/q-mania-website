import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Timeline from './components/Timeline';
import About from './components/About';
import Gallery from './components/Gallery';
import Footer from './components/Footer';
import './styles/global.css';

function App() {
    return (
        <div className="App">
            <Navbar />
            <Hero />
            <Timeline />
            <About />
            <Gallery />
            <Footer />
        </div>
    );
}

export default App;
