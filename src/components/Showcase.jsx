import data from "../assets/data";
import { motion } from "motion/react";
import CTA from "./CTA";

const Showcase = () => {

    return (
        <section className="container bg-white">
            <div className="flex flex-col lg:flex-row gap-20 justify-between items-center pb-20 pt-20">

                {/* Banner and CTA */}
                <motion.div
                    initial={{ opacity: 0, x: -60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}

                    className="flex flex-col">
                    <img src={data.showcaseBanner.logo} alt={data.showcaseBanner.alt} loading="lazy" decoding="async" />
                    {/* CTA */}
                    <CTA bg='bg-primary' />
                </motion.div>



                {/* Info titles */}
                <motion.div
                    initial={{ opacity: 0, x: 60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}

                    className="flex flex-col justify-center items-center gap-5">
                    {data.showcaseTitles.map((title) => (
                        <>
                            {title.card ? <div key={title.id} className="transform hover:translate-y-[-5px] duration-500 flex justify-center items-center rounded-2xl flex-col gap-2.5 pt-8 pb-8 border border-3 border-primary w-[350px] lg:w-[364px] lg:ml-[-200px]">
                                <h3 key={title.id} className="text-primary text-[24px] font-bold text-center">{title.title}</h3>
                                <p className="text-[#252B49] text-[14px] max-w-[262px]">{title.info}</p>
                            </div> : <h3 key={title.id} className="transform hover:translate-y-[-5px] duration-500 text-[24px] text-[#AEAEAE] bg-[#F6F6F6] pt-8 pb-8 w-[350px] sm:w-[364px] text-center rounded-2xl">{title.title}</h3>}
                        </>
                    ))}
                </motion.div>

            </div>
        </section>
    )
};

export default Showcase;