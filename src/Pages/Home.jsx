import React from "react";
import Hero from "../Components/Hero";
import Features from "../Components/Features";
import HowItWorks from "../Components/HowItWorks";
import Testimonials from "../Components/Testimonials";
import Footer from "../Components/Footer";
import Header from "../Components/Header";
import About from "../Components/About";
import Contact from "../Components/Contact";
const Home = ()=>{
    return(
        <>
        <Header />
        <Hero />
        <Features />
        <HowItWorks />
        <About />
        <Testimonials />
        <Contact />
        <Footer />
        </>
    )
}

export default Home;