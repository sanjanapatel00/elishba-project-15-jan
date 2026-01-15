import Hero from '../components/Hero';
import PromoSection from '../components/PromoSection';
import CommonPests from '../components/CommonPests';
import WhyUs from '../components/WhyUs';
import Reviews from '../components/Reviews';
import PestFreeHome from '../components/PestFreeHome';
import HowWeHelp from '../components/HowWeHelp';
import CompanyStory from '../components/CompanyStory';
import WhatsAppFloat from '../components/WhatsAppFloat';
import PartnersShowcase from '../components/PartnersShowcase';

export default function HomePage() {
    return (
        <div>
            <Hero />
            <PromoSection />
            <PartnersShowcase />
            <CommonPests />
            <WhyUs />
            <Reviews />
            <PestFreeHome />
            <HowWeHelp />
            <CompanyStory />
            <WhatsAppFloat />
        </div>
    );
}
