import { Helmet } from 'react-helmet-async';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import BentoGrid from '@/components/sections/BentoGrid';
import SkillsEducation from '@/components/sections/SkillsEducation';
import Experience from '@/components/sections/Experience';
import WallOfFame from '@/components/sections/WallOfFame';
import ContactForm from '@/components/sections/ContactForm';

export default function Home() {
    return (
        <>
            <Helmet>
                <title>Akash Kumar — Data Engineer Portfolio</title>
                <meta
                    name="description"
                    content="Akash Kumar — a passionate data engineer crafting robust, scalable solutions with Python, SQL, Power BI, and modern data tools."
                />
                <meta property="og:title" content="Akash Kumar — Data Engineer Portfolio" />
                <meta
                    property="og:description"
                    content="Explore Akash Kumar's projects, skills, and achievements."
                />
                <meta property="og:type" content="website" />
            </Helmet>

            <Hero />
            <About />
            <BentoGrid />
            <SkillsEducation />
            <Experience />
            <WallOfFame />
            <ContactForm />
        </>
    );
}
