import { useDesignKit } from './controllers/useDesignKit';
import Header from './views/layout/Header';
import Footer from './views/layout/Footer';
import ActionBar from './views/layout/ActionBar';
import Hero from './views/sections/Hero';
import Deals from './views/sections/Deals';
import Content from './views/sections/Content';
import Studio from './views/sections/Studio';
import LiveEvents from './views/sections/LiveEvents';
import Money from './views/sections/Money';
import Faq from './views/sections/Faq';
import Process from './views/sections/Process';
import Booking from './views/sections/Booking';

// The page: header, the sections in their order, the closing footer and the phone action bar.
export default function App() {
  useDesignKit();
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Deals />
        <Content />
        <Studio />
        <LiveEvents />
        <Money />
        <Faq />
        <Process />
        <Booking />
      </main>
      <Footer />
      <ActionBar />
    </>
  );
}
