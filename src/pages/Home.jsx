import {StarBackground} from "@/component/StarBackground.jsx";
import {Navbar} from "@/component/Navbar.jsx";
import {HeroSection} from "@/component/HeroSection.jsx";
import {AboutSection} from "@/component/AboutSection.jsx";
import {SkillsSection} from "@/component/SkillsSection.jsx";
import {RecommendationSection} from "@/component/RecommendationSection.jsx";
import {CertificationSections} from "@/component/CertificationSections.jsx";
import {ProjectSection} from "@/component/ProjectSection.jsx";
import {ContactSection} from "@/component/ContactSection.jsx";
import {Footer} from "@/component/Footer.jsx";

export const Home = () => {
    return (
        <div className="relative isolate min-h-screen overflow-x-clip">
            <StarBackground/>
            <Navbar/>
            <main>
                <HeroSection/>
                <AboutSection/>
                <SkillsSection/>
                <RecommendationSection/>
                <CertificationSections/>
                <ProjectSection/>
                <ContactSection/>
            </main>
            <Footer/>
        </div>
    );
};
