import { useState } from 'react';
import data from '../assets/data'
import { FadeInUp } from './Animation';
import { motion } from 'motion/react';


const Nav = () => {

    // Sidebar toggle
    const [sideBar, setSidebar] = useState(false);

    return (
        <header className="container">
            <FadeInUp>
                <nav className='flex justify-between items-center pt-10 pb-10'>
                    {/* Logo */}
                    <img src={data.logo} alt="Pushyy logo" className='animation-from-left' />

                    {/* Nav links */}
                    <ul className='text-white hidden sm:flex justify-center items-center gap-11 text-[14px]'>
                        {data.navLinks.map((navLink) => (
                            <li key={navLink.id}><a href={navLink.href} className={`${navLink.border ? 'border border-white rounded-4xl pt-3 pb-3 pl-8 pr-8' : 'hover:opacity-80 duration-300'}`} >{navLink.label}</a></li>
                        ))}
                    </ul>

                    <button className='sm:hidden' onClick={() => { setSidebar(!sideBar) }}><img src={data.menuBar.logo} alt={data.menuBar.alt} className='h-[40px]' /></button>
                </nav>
            </FadeInUp>

            {sideBar && (<>{/* Aside */}
                <motion.aside
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}

                    className='bg-transparent z-10 pt-10 pb-10'>
                    <ul className='flex flex-col gap-[20px]'>
                        {data.navLinks.map((asideLink) => (
                            <>
                                <motion.li initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, amount: 0.3 }}
                                    transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
                                    duration={0.9}
                                    
                                    key={asideLink.id}><a href={asideLink.href} className='font-bold text-[18px] text-white opacity-90'>{asideLink.label}</a></motion.li>

                                <motion.hr initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, amount: 0.3 }}
                                    transition={{ duration: 0.9, delay: 0.4, ease: "easeOut" }} className='text-white' />
                            </>
                        ))}
                    </ul>
                </motion.aside> </>)}
        </header>
    )
};

export default Nav;