// Imports
import logo from '../assets/logo.svg';
import googlePlaystoreApp from '../assets/app-google-play.svg';
import applestoreApp from '../assets/app-apple-store.svg';
import heroBannerImg from '../assets/Pushyy_app_hero_banner.png';
import showcaseBannerImg from '../assets/showcase_banner.png';
import appView01 from '../assets/Pushyy_app_view_01.png';
import appView02 from '../assets/Pushyy_app_view_02.png';
import appView03 from '../assets/Pushyy_app_view_03.png';
import steve from '../assets/steve.svg';
import george from '../assets/george.svg';
import hudson from '../assets/hudson.svg';
import x from '../assets/x.svg';
import facebook from '../assets/facebook.svg';
import insta from '../assets/insta.svg';
import menu from '../assets/menu.png';

// Nav links
const navLinks = [
    { label: 'Home', href: '#', id: 1 },
    { label: 'Features', href: '#', id: 2 },
    { label: 'Screens', href: '#', id: 3 },
    { label: 'Contact Us', href: '#', id: 4, border: true },
];

// Menu bar (Side bar)
const menuBar = { logo: menu, alt: 'menu' };

// CTA
const CTA = [
    { logo: googlePlaystoreApp, href: '#', alt: 'Google Playstore Pushyy App', id: 1 },
    { logo: applestoreApp, href: '#', alt: 'Applestore Pushyy App', id: 2 }
];

// Hero banner
const heroBanner = { logo: heroBannerImg, alt: 'Pushyy App Banner' };

// Showcase banner
const showcaseBanner = { logo: showcaseBannerImg, alt: 'Pushyy app showcase banner' };

// Showcase titles

const showcaseTitles = [
    { title: 'Organize', id: 1 },
    { title: 'Save favorites', info: 'Pushyy is a mobile app designed to help you discover andtake advantage of deals, discounts, and offers based onyour selected interests.', id: 2, card: true },
    { title: 'Trusted', id: 3 },
    { title: 'Easy to use', id: 4 }
];

// How it works
const howItWorks = [
    { logo: appView01, alt: 'Pushyy app view 01', heading: 'Login', info: 'Dorem ipsum dolor sit amet, consectetur adipiscing elit Dorem ipsum dolor sit amet, consectetur adipiscing elit..', id: 1 },
    { logo: appView02, alt: 'Pushyy app view 02', heading: 'browse for discount', info: 'Dorem ipsum dolor sit amet, consectetur adipiscing elit Dorem ipsum dolor sit amet, consectetur adipiscing elit..', id: 2 },
    { logo: appView03, alt: 'Pushyy app view 03', heading: 'save your coupon', info: 'Dorem ipsum dolor sit amet, consectetur adipiscing elit Dorem ipsum dolor sit amet, consectetur adipiscing elit..', id: 3 }
];

// Message
const message = { heading: 'Did You Know', info: 'Dorem ipsum dolor sit amet, consectetur adipiscing elit Dorem ipsum dolor sit amet, consectetur adipiscing elit..Dorem ipsum dolor sit amet, consectetur adipiscing elit Dorem ipsum dolor sit amet, consectetur adipiscing elit..Dorem ipsum dolor sit amet, co..' };

// Testimonials
const testimonials = {
    heading: 'Testimonials', info: 'Dorem ipsum dolor sit amet, consectetur adipiscing elit Dorem ipsum dolor sit amet, consectetur adipiscing elit..', heading02: 'Download our app today and experience endless posibilities', info02: 'Dorem ipsum dolor sit amet, consectetur adipiscing elit Dorem ipsum dolor sit amet, consectetur adipiscing elit..Dorem ipsum dolor sit amet, consectetur adipiscing elit Dorem ipsum dolor sit amet, consectetur adipiscing elit..Dorem ipsum dolor sit amet, consectetur adipiscing elit Dorem ipsum dolor sit amet, consectetur adipiscing elit..', testimonialsInfo: [

        { logo: steve, name: 'Steve', address: 'Georgia, Atlanta', message: '“Dorem ipsum dolor sit amet, consectetur adipiscing elit Dorem ipsum dolor sit amet, consectetur adipiscing elit..Dorem ipsum dolor sit amet, consectetur adipiscing elit Dorem ipsum dolor sit amet, consectetur adipiscing elit. “', alt: 'Steve Testimonial', id: 1 },

        { logo: george, name: 'George', address: 'Georgia, Atlanta', message: '“Dorem ipsum dolor sit amet, consectetur adipiscing elit Dorem ipsum dolor sit amet, consectetur adipiscing elit..Dorem ipsum dolor sit amet, consectetur adipiscing elit Dorem ipsum dolor sit amet, consectetur adipiscing elit. “', alt: 'George Testimonial', id: 2 },

        { logo: hudson, name: 'Hudson', address: 'Georgia, Atlanta', message: '“Dorem ipsum dolor sit amet, consectetur adipiscing elit Dorem ipsum dolor sit amet, consectetur adipiscing elit..Dorem ipsum dolor sit amet, consectetur adipiscing elit Dorem ipsum dolor sit amet, consectetur adipiscing elit. “', alt: 'Hudson Testimonial', id: 3 },

    ]
};


// Footer
const year = new Date().getFullYear();
const footer = { 
    footerLinks: [ { label: 'Term & Condition', href: '#', id: 1 }, { label: 'Privacy Policy', href: '#', id: 2 } ],
    logo: logo,
    socialPlatforms: [ { logo: x, href: '#', alt: 'x', id: 1 }, { logo: facebook, href: '#', alt: 'facebook', id: 2 }, { logo: insta, href: '#', alt: 'instagram', id: 3 } ],
    copyright: `${year} Pushyy LLC., All RIghts Reserved`

 };


export default {
    logo,
    menuBar,
    navLinks,
    CTA,
    heroBanner,
    showcaseBanner,
    showcaseTitles,
    howItWorks,
    message,
    testimonials,
    footer
};
