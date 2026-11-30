import data from "../assets/data";
import CTA from "./CTA";
import { FadeInLeft, FadeInRight } from './Animation'

const Hero = () => {

    return (
        <section className="container lg:overflow-y-hidden lg:max-h-[550px] ">
            <div className="flex flex-col lg:flex-row gap-20 justify-between pt-14 pb-14">
                <FadeInLeft>
                    <div className="flex flex-col text-white gap-[26px]">
                        {/* Heading, info and CTA */}
                        <h1 className="text-[48px] font-semibold max-w-[400px] leading-[58px]">Get your product today with discount</h1>
                        <p className="text-[14px] max-w-[450px]">Pushyy is a mobile app designed to help you discover andtake advantage of deals, discounts, and offers based onyour selected interests.</p>

                        {/* CTA */}
                        <CTA bg='bg-cta' />
                    </div>
                </FadeInLeft>

                <FadeInRight>
                    {/* Hero banner */}
                    <img src={data.heroBanner.logo} alt={data.heroBanner.alt} className="size-[600px]" loading="eager" decoding="async" />
                </FadeInRight>
            </div>
        </section>
    )
};

export default Hero;