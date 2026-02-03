import React, { useState } from 'react';
import twoImage from './assets/Two.png';

export default function NextSection() {
  const [buttonText, setButtonText] = useState('Get on the List ➝');

  const handleButtonClick = () => {
    setButtonText(
      buttonText === 'Get on the List ➝'
        ? "We don't spam. We whisper"
        : 'Get on the List ➝'
    );
  };

  return (
    <section className="w-full min-h-screen bg-black relative overflow-hidden">
      <div
        className="absolute inset-0 z-0"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(147, 51, 234, 0.3) 0%, rgba(147, 51, 234, 0.15) 40%, transparent 80%)',
        }}
      ></div>

      <div className="absolute inset-0 opacity-10 z-0">
        <div className="absolute top-20 left-10 w-32 h-32 border border-white/20 rotate-12"></div>
        <div className="absolute bottom-40 right-20 w-24 h-24 border border-white/20 rotate-45"></div>
        <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-white/30 rounded-full"></div>
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-white/40 rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10 max-w-[1260px]">
        <div className="text-center mb-4">
          <h2
            className="text-2xl font-bold text-white px-4 py-2 inline-block"
            style={{
              fontFamily: 'IBM Plex Sans, sans-serif',
              fontSize: '36px',
              lineHeight: '56px',
            }}
          >
            About us
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 min-h-[439px]">
          <div className="w-full lg:w-[378px] p-8 lg:p-14 flex flex-col justify-center" style={{ gap: '7.88px' }}>
            <p
              className="text-white/60 font-semibold"
              style={{
                fontFamily: 'IBM Plex Sans, sans-serif',
                fontWeight: 600,
                fontSize: '20px',
                lineHeight: '22px',
              }}
            >
              We're not here to explain ourselves.<br /><br />
              We're here because we couldn't find the space we were looking for.<br /><br />
              So we built one.<br /><br />
              A space for people who've felt like the internet forgot them.<br /><br />
              Quiet rebels. Creative wrecks. Raw energy.
            </p>
          </div>

          <div className="flex-shrink-0 my-8 lg:my-0">
            <img src={twoImage} alt="Three" className="h-auto max-h-[350px] w-auto mx-auto" />
          </div>

          <div className="flex flex-col items-end w-full lg:w-auto">
            <div className="w-full lg:w-[376px] p-6 flex items-center justify-center">
              <p
                className="text-white/60 font-bold text-left lg:text-left"
                style={{
                  fontFamily: 'IBM Plex Sans, sans-serif',
                  fontWeight: 700,
                  fontSize: '26px',
                  lineHeight: '30px',
                  letterSpacing: '0.04em',
                }}
              >
                We're not a startup.<br />
                We're not a cult.<br />
                We're not for everyone.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-black/40 backdrop-blur-sm rounded-2xl p-4 max-w-6xl mx-auto text-left border border-white/10 mt-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="mb-4 md:mb-0">
              <h3
                className="text-2xl md:text-3xl font-bold text-white/80 mb-2 leading-tight"
                style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
              >
                BUT IF SOMETHING INSIDE YOU JUST CLICKED...
              </h3>
              <p
                className="text-2xl md:text-3xl font-bold text-white/80"
                style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
              >
                YOU'RE ALREADY ONE OF US.
              </p>
            </div>
            <button
              onClick={handleButtonClick}
              className="px-6 py-4 rounded-full border border-[#60349D] text-white text-lg font-semibold transition-all duration-300 hover:bg-[#60349D]/50 whitespace-nowrap"
              style={{ backgroundColor: '#60349D33' }}
            >
              {buttonText}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
