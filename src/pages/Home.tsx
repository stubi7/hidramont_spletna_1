import React from 'react';
import Hero from '../components/Hero';
import Partners from '../components/Partners';
import Services from '../components/Services';
import Process from '../components/Process';
import About from '../components/About';

function Home() {
  return (
    <main>
      <Hero />
      <Partners />
      <Services />
      <Process />
      <About />
    </main>
  );
}

export default Home;