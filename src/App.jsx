import './App.css'
import Hero from './components/Hero';
import Nav from './components/Nav';
import Showcase from './components/Showcase';
import HowItWorks from './components/HowItWorks'
import Message from './components/Message';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Showcase />
        <HowItWorks />
        <Message />
        <Testimonials />
        </main>
        <Footer />
    </>
  )
}

export default App;
