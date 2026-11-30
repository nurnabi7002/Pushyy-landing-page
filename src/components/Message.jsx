import { motion } from "motion/react";
import data from "../assets/data";

const Message = () => {

    return (
        <section className="container">
            <article className="pt-[140px] pb-[140px] text-center flex justify-center items-center flex-col text-white gap-6">
                <motion.h2
                    initial={{ opacity: 0, y: -10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}

                    className="text-[32px] font-bold">{data.message.heading}</motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}

                    className="text-[14px] max-w-[698px]">{data.message.info}</motion.p>
            </article>
        </section>
    )
};

export default Message;