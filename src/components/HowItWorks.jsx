import data from "../assets/data";
import { FadeInDown } from "./Animation";
import CTA from "./CTA";
import { motion } from "motion/react";

const HowItWorks = () => {

    return (
        <section className="container bg-white">
            <div className="flex flex-col justify-center items-center pt-[60px] pb-[60px] gap-[48px]">
                {/* Heading and cards */}
                <div className="flex flex-col justify-center items-center text-center gap-8">
                    {/* Heading */}
                    <h2 className="text-primary font-bold text-[32px] text-center">How it Works</h2>

                    {/* Cards */}
                    <motion.div
                    initial={{ opacity: 0, y: -40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}

                    className="flex justify-center items-center flex-wrap gap-20 lg:gap-[150px] duration-400">
                        {data.howItWorks.map((howItWork) =>(
                            <div key={howItWork.id} className="flex flex-col justify-center items-center gap-8">
                                <img loading="lazy" decoding="async" src={howItWork.logo} alt={howItWork.alt} />
                                <h3 className="font-bold text-[24px]">{howItWork.heading}</h3>
                                <p className="text-[14px] max-w-[234px]">{howItWork.info}</p>
                            </div>
                        ))}
                    </motion.div>

                </div>

            {/* CTA */}
           <FadeInDown>
             <CTA bg='bg-primary'/>
           </FadeInDown>
            </div>
        </section>
    )
};

export default HowItWorks;