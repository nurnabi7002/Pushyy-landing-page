import { motion } from "motion/react";
import data from "../assets/data";
import CTA from "./CTA";
import { FadeInDown } from "./Animation";

const Testimonials = () => {

    return (
        <section className="container bg-white">
            <div className="flex  flex-col justify-center items-center gap-[120px] pt-[120px] pb-[120px]">
                <div className="flex flex-col justify-center items-center gap-[45px]">
                    {/* Heading and info */}
                    <div className="flex flex-col justify-center items-center text-center gap-6">
                        <h2 className="text-primary text-[32px] font-bold">{data.testimonials.heading}</h2>
                        <p className="text-[14px] text-[#252B49] max-w-[590px]">{data.testimonials.info}</p>
                    </div>

                    {/* Testimonials Cards */}
                    <div className="flex justify-center items-center gap-6 flex-wrap">
                        {data.testimonials.testimonialsInfo.map((testimonial) => (
                            <motion.article
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.3 }}
                                transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}

                                key={testimonial.id} className="transform hover:translate-y-[-5px] duration-500 flex flex-col gap-6 pt-[27px] pb-[37px] pl-[30px] pr-[18px] border border-[#DFDFDF] rounded-2xl">
                                <div className="flex items-center gap-[20px]">
                                    <img src={testimonial.logo} alt={testimonial.alt} />
                                    <div className="flex flex-col gap-1">
                                        <h4 className="text-[14px] font-bold">{testimonial.name}</h4>
                                        <h5 className="text-[14px]">{testimonial.address}</h5>
                                    </div>
                                </div>
                                <p className="text-[#8C8C8C] max-w-[318px]">{testimonial.message}</p>
                            </motion.article>
                        ))}
                    </div>

                    <FadeInDown>
                        {/* CTA */}
                    <CTA bg='bg-primary' />
                    </FadeInDown>
                </div>

                {/* Info */}
                <div className="flex flex-col justify-center items-center text-center gap-4">
                    <motion.h3
                    initial={{ opacity: 0, y: -10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }} 
                    
                    className="text-primary text-[32px] font-bold max-w-[558px]">{data.testimonials.heading02}</motion.h3>
                    <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}

                    className="text-[14px] text-[#252B49] max-w-[620px]">{data.testimonials.info02}</motion.p>
                </div>
            </div>
        </section>
    )
};

export default Testimonials;