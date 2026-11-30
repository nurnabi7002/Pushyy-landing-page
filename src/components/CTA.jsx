import { motion } from "motion/react";
import data from "../assets/data";

const CTA = ({ bg, border, flexdir }) => {

    return (
        <motion.ul
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
            className={`flex ${flexdir} items-center gap-3`}>
            {data.CTA.map((cta) => (
                <li key={cta.id} className={`transform hover:translate-y-[-3px] duration-400 pt-2 pb-2 pl-3 pr-3 rounded-[11px] ${bg} ${border}`}><a href={cta.href}><img src={cta.logo} alt={cta.alt} /></a></li>
            ))}
        </motion.ul>
    )
};

export default CTA;