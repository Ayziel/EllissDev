import Navigation from '@/components/Navigation/Navigation'
import Blob from '@/components/Blob/Blob'
import Divider from '@/components/Divider/Divider'
import HeroSection from './sections/HeroSection/HeroSection'
import AboutSection from './sections/AboutSection/AboutSection'
import ProjectsSection from './sections/ProjectsSection/ProjectsSection'
import SkillsSection from './sections/SkillsSection/SkillsSection'
import ContactSection from './sections/ContactSection/ContactSection'

function LandingPage() {
    return (
        <>
            <Navigation />
            <Blob />

            <HeroSection />
            <Divider />

            <AboutSection />
            <Divider />

            <ProjectsSection />
            <Divider />

            <SkillsSection />
            <Divider />

            <ContactSection />
        </>
    )
}

export default LandingPage
