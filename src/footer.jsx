import React from 'react';
import BinderLogo from './assets/logo.png';
import icon from './assets/icon.jpg';

export default function BinderCtaFooter() {
  return (
    <div>
      <footer className="mx-auto max-w-6xl px-6 pb-6 pt-14 md:pt-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2">
              <img src={BinderLogo} alt="Binder Logo" className="h-6 w-6" />
              <span className="text-white text-3xl font-semibold">Binder</span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-6 text-white/70">
              Unlock performance with data-driven campaigns, creative storytelling, and impactful branding.
            </p>
            <div className="mt-5">
              <a
                href="https://www.instagram.com/binderpeople.ae?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                className="inline-flex h-9 w-9 items-center justify-center rounded-full ring-1 ring-white/15 hover:bg-white/10"
                aria-label="Follow us On Instagram!"
              >
                <img src={icon} alt="Instagram Icon" className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              <FooterCol
                title="Explore"
                links={[
                  { label: 'What We Offer', href: '#' },
                  { label: 'Case Studies', href: '#' },
                  { label: 'Blog & Insights', href: '#' },
                  { label: 'Resources', href: '#' },
                  { label: 'FAQs', href: '#' },
                ]}
              />
              <FooterCol
                title="Company"
                links={[
                  { label: 'Home', href: '#' },
                  { label: 'About', href: '#' },
                  { label: 'Services', href: '#' },
                  { label: 'Testimonials', href: '#' },
                  { label: 'Pricing', href: '#' },
                  { label: 'Career', href: '#' },
                ]}
              />
              <FooterCol
                title="Legal Links"
                links={[
                  { label: 'Privacy Policy', href: '#' },
                  { label: 'Cookies Policy', href: '#' },
                  { label: 'Disclaimer', href: '#' },
                  { label: 'Copyright', href: '#' },
                ]}
              />
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-white/50">
          <div className="flex items-center justify-between">
            <p>© Binder Inc. All Rights Reserved.</p>
            <a
              href="#top"
              className="group inline-flex items-center gap-2 rounded-full px-3 py-1 ring-1 ring-white/15 hover:bg-white/10"
            >
              <span>Back to top</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-3 w-3"
              >
                <path
                  fillRule="evenodd"
                  d="M10 3a.75.75 0 01.75.75v9.19l3.72-3.72a.75.75 0 111.06 1.06l-5 5a.75.75 0 01-1.06 0l-5-5a.75.75 0 111.06-1.06l3.72 3.72V3.75A.75.75 0 0110 3z"
                  clipRule="evenodd"
                />
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FooterCol({ title, links }) {
  return (
    <div>
      <h4 className="text-sm font-semibold text-white/80">{title}</h4>
      <ul className="mt-4 space-y-2 text-sm text-white/60">
        {links.map((l, i) => (
          <li key={i}>
            <a href={l.href} className="hover:text-white">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
