import React from 'react';
import Hero from './Hero';
import About from './About'; 
import Body from './Body';
import Footer from './footer';

function App() {
  return (
    <div className="w-screen min-h-screen">
      <Hero />
      <About />
      <Body />
      <Footer />
    </div>
  );
}

export default App;