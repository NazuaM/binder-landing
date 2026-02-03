import React from 'react';
import threeImage from './assets/Three.png';
import fourImage from './assets/Four.png';
import fiveImage from './assets/Five.png';
import SixImage from './assets/Six.png';
import cross from './assets/cross.png';
import arrow from './assets/arrow.png';

export default function Body() {
  return (
    <div>
      <section className="w-full py-16 px-6 sm:px-8 bg-[#141414] text-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 p-8 md:p-12 rounded-2xl bg-gray-900/50 border border-gray-700/30 backdrop-blur-sm">
            <h1
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-center"
              style={{
                fontFamily: 'IBM Plex Sans, sans-serif',
                fontWeight: 700,
                fontSize: '64px',
                lineHeight: '64px',
                background: 'linear-gradient(182.48deg, #4B0082 1.9%, #999999 64.46%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                padding: '0.5rem 0',
              }}
            >
              Built by two siblings. Backed by gen z. And counting…
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card text="SOME OF US WERE BORN LOUD.<br/>OTHERS WERE BORN LISTENING." image={threeImage} />
            <Card text="WE'RE TIRED OF SCREAMING<br/>INTO ALGORITHM VOIDS." image={fourImage} />
            <Card text="BINDER IS NOT A PLATFORM.<br/>IT'S A POCKET OF REALNESS." image={fiveImage} />
          </div>
        </div>
      </section>

      <section className="mx-auto w-11/12 px-8 py-10 rounded-2xl overflow-hidden bg-gradient-to-br from-[#1a0638] to-black">
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/50 z-0" />
        <div className="relative flex flex-col md:flex-row items-center gap-8 z-10">
          <div className="flex-1 flex flex-col items-center gap-6">
            <StepLine />
            <p className="text-lg text-white/70 mt-4">
              Just people. Raw. Honest. Quietly powerful.
            </p>
          </div>
          <div className="flex-1 flex justify-end">
            <img src={SixImage} alt="Robot" className="w-full h-[250px] object-contain" />
          </div>
        </div>
      </section>

      <section className="mx-auto w-lvw px-8 py-8">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1a0638] via-[#2d0b5f] to-black ring-1 ring-white/10 pb-12">
          <GridBackdrop intensity="faint" />
          <div className="relative z-10 p-10 md:p-12">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="flex-1">
                <h3 className="text-2xl tracking-widest text-white/50">STILLNESS IS A SUPERPOWER</h3>
                <p className="mt-2 max-w-xl text-sm text-white/80">
                  This Is Not For Everyone. <br />
                  But If You Feel Like This Was Built For You, <br />We Want To Hear From You First.
                </p>
              </div>
              <div className="md:mt-0">
                <button className="rounded-full px-5 py-2 text-sm font-medium ring-1 ring-white/20 transition hover:bg-white/10 text-white whitespace-nowrap">
                  JOIN THE WAITLIST
                </button>
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute -bottom-0.8 left-0 right-0 z-10 origin-left -rotate-2">
            <div className="mx-6 rounded-xl bg-[#0f0f15] px-6 py-3 text-xs text-white/70 ring-1 ring-white/10 md:mx-10">
              <div className="flex items-center justify-between gap-2 overflow-x-auto whitespace-nowrap">
                <span>CONNECTION → CLOUT</span>
                <RibbonDot />
                <span>QUESTIONS → CLICKS</span>
                <RibbonDot />
                <span>BUILDERS → BRANDS</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Card({ text, image }) {
  return (
    <div className="bg-gray-800/50 rounded-2xl p-8 backdrop-blur-sm border border-gray-700/30 flex flex-col h-full relative overflow-hidden">
      <div className="text-center flex flex-col flex-grow">
        <p
          className="text-white font-bold text-lg mb-8 leading-relaxed"
          style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
          dangerouslySetInnerHTML={{ __html: text }}
        />
        <div className="mt-auto flex items-end justify-center relative px-4 pb-4">
          <div className="relative w-full h-full flex justify-center">
            <img src={image} alt="Card" className="h-auto max-h-[280px] w-auto mx-auto" style={{ maxWidth: '100%' }} />
            <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-gray-800/80 to-transparent z-10"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function GridBackdrop({ intensity = 'normal' }) {
  return (
    <div
      className={`absolute inset-0 -z-10 bg-[linear-gradient(to_right,#ffffff0f_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0f_1px,transparent_1px)] ${
        intensity === 'faint' ? 'bg-[size:60px_60px]' : 'bg-[size:40px_40px]'
      }`}
    />
  );
}

function StepLine() {
  return (
    <div className="flex items-center gap-4 text-sm text-white/60">
      <span className="flex items-center gap-2">
        <img src={cross} alt="No Vanity" className="h-8 w-8 text-purple-400" />
        No Vanity
      </span>
      <img src={arrow} alt="Arrow" className="h-4 w-20" />
      <span className="flex items-center gap-2">
        <img src={cross} alt="No Follower Counts" className="h-8 w-8 text-purple-400" />
        No follower counts
      </span>
      <img src={arrow} alt="Arrow" className="h-4 w-20" />
      <span className="flex items-center gap-2">
        <img src={cross} alt="No Performance" className="h-8 w-8 text-purple-400" />
        No performance
      </span>
    </div>
  );
}

function RibbonDot() {
  return <span className="mx-1 inline-block h-1.5 w-1.5 rounded-full bg-[#FF7E21]" />;
}
