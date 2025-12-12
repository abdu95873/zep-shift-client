import React from 'react';
import Banner from '../Banner/Banner';
import Services from '../Services/Services';
import ClientLogos from '../ClientLogoMarquee/clientLogos';
import BenefitsFeatureSection from '../BenefitsFeatureSection/BenefitsFeatureSection';
import BeMerchant from '../BeMerchant/BeMerchant';
import WorkProcessSection from '../WorkProcess/WorkProcessSection';
import TestimonialSection from '../TestimonialSection/TestimonialSection';
import FAQSection from '../FAQSection/FAQSection';


const Home = () => {
    return (
        <div>

            <Banner></Banner>
            <WorkProcessSection></WorkProcessSection>
            <Services></Services>
            <ClientLogos></ClientLogos>
            <BenefitsFeatureSection>
            </BenefitsFeatureSection>
            <BeMerchant></BeMerchant>
            <TestimonialSection></TestimonialSection>
            <FAQSection></FAQSection>
        </div>
    );
};

export default Home;