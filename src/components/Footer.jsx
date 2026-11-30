import { motion } from "motion/react";
import data from "../assets/data";
import CTA from "./CTA";
import { FadeInRight } from "./Animation";

const Footer = () => {
  return (
    <footer className="container">
      <div className="flex flex-col justify-center items-center gap-[80px] pt-16 pb-5">
        {/* Footer */}
        <div className="w-full flex flex-col items-start gap-8 sm:flex-row sm:justify-between sm:items-center">

          {/* Footer links */}
          <motion.ul
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}

            className="flex flex-col gap-2">
            {data.footer.footerLinks.map((link) => (
              <li key={link.id}>
                <a href={link.href} className="text-white text-[14px]">
                  {link.label}
                </a>
              </li>
            ))}
          </motion.ul>

          {/* Logo and social icons */}
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}

            className="flex flex-col justify-center items-start sm:items-center gap-4">
            <img src={data.logo} alt="Pushyy logo" />
            <ul className="flex justify-start sm:justify-center items-center gap-2">
              {data.footer.socialPlatforms.map((platform) => (
                <li key={platform.id}>
                  <a href={platform.href}>
                    <img src={platform.logo} alt={platform.alt} className="transform hover:scale-110 duration-300 size-6" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <FadeInRight>
            {/* CTA */}
            <CTA
              bg="bg-transparent"
              border="border border-[#D6DCE5] rounded-2xl"
              flexdir="flex-col"
            />
          </FadeInRight>
        </div>

        {/* Copyright info */}
        <div className="flex flex-col justify-center items-center gap-[18px] w-full">
          <div className="bg-white w-full h-[1px]"></div>
          <motion.p
            initial={{ opacity: 0, y: 2 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
            className="text-center text-[14px] text-white">
            {data.footer.copyright}
          </motion.p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
