import React from 'react';
import binderLogo from './assets/logo.png';
import oneImage from './assets/one.png';

export default function Hero() {
  return (
    <section
      className="relative w-screen min-h-screen bg-black bg-cover bg-center"
      style={{ backgroundImage: `url(${new URL('./assets/background.png', import.meta.url).href})` }}
    >
      <nav className="w-full h-92 bg-black sticky top-0 z-10 p-4 px-90 py-6 flex items-center justify-between">
        <div className="flex items-center space-x-2 ml-4">
          <img src={binderLogo} alt="Binder Logo" className="h-6 w-6" />
          <span className="font-bold text-lg text-white">Binder</span>
        </div>
        <ul className="flex items-center space-x-6 text-sm text-white mr-4">
          <li className="hover:text-gray-300 cursor-pointer">Company</li>
          <li className="hover:text-gray-300 cursor-pointer">Services</li>
          <li className="hover:text-gray-300 cursor-pointer">Resources</li>
          <li className="hover:text-gray-300 cursor-pointer">Contact</li>
        </ul>
      </nav>

      <div className="flex flex-col-reverse md:flex-row items-center justify-between px-8 md:px-16 py-12 md:py-24">
        <div className="md:w-1/2 space-y-4 text-center md:text-left text-white ml-8">
          <h1 className="text-4xl md:text-6xl font-extrabold">
            You’ve been <span className="bg-gradient-custom bg-clip-text text-transparent">feeling it</span> haven’t you?
          </h1>
        </div>
        <div className="md:w-1/2 flex justify-center md:justify-end">
          <img
            src={oneImage}
            alt="People illustration"
            className="w-full max-w-md absolute bottom-0"
            style={{ top: '72%', transform: 'translateY(-50%)' }}
          />
        </div>
      </div>
    </section>
  );
}