import Link from 'next/link';
import { motion } from 'framer-motion';

const Section = ({ id, title, children }) => (
  <section id={id} className="max-w-6xl mx-auto px-6 py-16">
    <h2 className="text-3xl font-extrabold tracking-tight mb-6">{title}</h2>
    {children}
  </section>
);

export default function Home() {
  return (
    <main>
      <nav className="sticky top-0 z-50 backdrop-blur bg-black/60 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="font-extrabold text-xl">ELEV<span className="text-[#39FFD5]">IQUE</span></div>
          <div className="flex gap-5 text-sm">
            <a href="#services" className="hover:text-[#39FFD5]">Services</a>
            <a href="#packages" className="hover:text-[#39FFD5]">Packages</a>
            <a href="#portfolio" className="hover:text-[#39FFD5]">Portfolio</a>
            <a href="#about" className="hover:text-[#39FFD5]">About</a>
            <a href="#contact" className="hover:text-[#39FFD5]">Contact</a>
          </div>
        </div>
      </nav>

      <header className="min-h-[66vh] flex items-center justify-center text-center px-6">
        <div>
          <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.6}} className="text-4xl md:text-6xl font-black drop-shadow">Cinematic AI Ads that Sell</motion.h1>
          <motion.p initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:0.3}} className="mt-4 text-white/80">We blend AI-driven visuals with performance strategy.</motion.p>
          <div className="mt-6 flex gap-3 justify-center">
            <a href="#packages" className="px-5 py-3 rounded-full font-semibold uppercase tracking-wide bg-gradient-to-r from-[#006472] via-[#39FFD5] to-[#0892ab] shadow-[0_0_12px_#39FFD5] hover:scale-105 transition">View Packages</a>
            <a href="#portfolio" className="px-5 py-3 rounded-full font-semibold uppercase tracking-wide border border-[#39FFD5] hover:bg-white/5 transition">See Work</a>
          </div>
        </div>
      </header>

      <Section id="services" title="Our Services">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            ['AI Micro-Ads','Fast, polished ads for social.'],
            ['Growth Ad Sets','Story-led edits that convert.'],
            ['Hero Campaign Films','Cinematic brand stories.'],
            ['Brand Kits','Logo motion, style guides.'],
          ].map(([h, p]) => (
            <div key={h} className="rounded-2xl p-5 bg-[rgba(0,10,14,0.88)] border border-[#39FFD5]/20 shadow-[0_0_24px_rgba(57,255,213,0.21)] hover:shadow-[0_0_44px_#39FFD5] transition cursor-pointer">
              <h3 className="font-bold mb-1">{h}</h3>
              <p className="text-white/80 text-sm">{p}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="packages" title="Packages">
        <div className="grid md:grid-cols-3 gap-5">
          {[
            {name:'Essentials', price:'₹9,000', desc:'3 Ads – fast, affordable content for startups.'},
            {name:'Impact', price:'₹15,000', desc:'3 Ads – creative tailored, conversions, 2 revisions.'},
            {name:'Signature', price:'₹50,000+', desc:'1 hero film, 2 cutdowns, premium VFX.'},
          ].map((p)=> (
            <details key={p.name} className="group rounded-2xl p-5 bg-[rgba(0,10,14,0.88)] border-l-2 border-[#0892ab] shadow-[0_0_24px_rgba(57,255,213,0.21)] hover:shadow-[0_0_44px_#39FFD5] transition">
              <summary className="cursor-pointer flex items-center justify-between">
                <span>
                  <h3 className="font-extrabold">{p.name}</h3>
                  <div className="text-[#39FFD5] font-black">{p.price}</div>
                  <p className="text-white/80 text-sm">{p.desc}</p>
                </span>
                <span className="text-[#39FFD5]">Open</span>
              </summary>
              <div className="mt-4 space-y-3">
                <ul className="list-disc list-inside text-sm text-white/90">
                  {p.name==='Essentials' && (<>
                    <li>3 AI-powered micro-ads</li>
                    <li>Fast turnaround</li>
                    <li>Social-ready formats</li>
                  </>)}
                  {p.name==='Impact' && (<>
                    <li>3 tailored ads</li>
                    <li>Designed for conversions</li>
                    <li>2 rounds of revisions</li>
                  </>)}
                  {p.name==='Signature' && (<>
                    <li>1 cinematic hero campaign film</li>
                    <li>2 ad cutdowns</li>
                    <li>Premium VFX & creative direction</li>
                  </>)}
                </ul>
                <h4 className="font-bold">Portfolio</h4>
                <div className="grid gap-3">
                  <iframe className="w-full min-h-[420px] rounded-xl" src="https://www.instagram.com/eleviquecreations/p/DMX7WbAyxba/embed" frameBorder="0" />
                  {p.name!=='Signature' && (
                    <iframe className="w-full min-h-[420px] rounded-xl" src="https://www.instagram.com/eleviquecreations/reel/DMNjebpyeSb/embed" frameBorder="0" />
                  )}
                </div>
              </div>
            </details>
          ))}
        </div>
      </Section>

      <Section id="portfolio" title="Portfolio">
        <div className="grid md:grid-cols-2 gap-5">
          <div className="rounded-2xl p-3 bg-[rgba(0,14,22,0.93)] shadow-[0_0_24px_#39FFD5]">
            <iframe className="w-full min-h-[420px] rounded-xl" src="https://www.instagram.com/eleviquecreations/p/DMX7WbAyxba/embed" frameBorder="0" />
          </div>
          <div className="rounded-2xl p-3 bg-[rgba(0,14,22,0.93)] shadow-[0_0_24px_#39FFD5]">
            <iframe className="w-full min-h-[420px] rounded-xl" src="https://www.instagram.com/eleviquecreations/reel/DMNjebpyeSb/embed" frameBorder="0" />
          </div>
        </div>
      </Section>

      <Section id="about" title="About Elevique">
        <div className="grid md:grid-cols-3 gap-4">
          {[
            ['AI-first','Fast, innovative creative powered by AI.'],
            ['Conversion-led','Outcome-driven, results-focused micro-ads.'],
            ['Campaign-ready','From micro-ads to cinematic hero films.'],
          ].map(([h,p]) => (
            <div key={h} className="rounded-2xl p-5 bg-[rgba(0,10,14,0.88)] border-t-2 border-[#39FFD5] shadow-[0_0_24px_rgba(57,255,213,0.21)]">
              <h4 className="font-bold">{h}</h4>
              <p className="text-white/80 text-sm">{p}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="contact" title="Contact">
        <div className="max-w-md mx-auto bg-black/70 border border-[#39FFD5]/30 rounded-2xl p-5 shadow-[0_0_32px_#0892ab]">
          <form action="https://formspree.io/f/mayvlkry" method="POST" className="grid gap-3">
            <input className="bg-white/5 border border-[#39FFD5]/40 rounded-lg px-3 py-2" name="name" placeholder="Your Name" required />
            <input className="bg-white/5 border border-[#39FFD5]/40 rounded-lg px-3 py-2" type="email" name="email" placeholder="Your Email" required />
            <textarea className="bg-white/5 border border-[#39FFD5]/40 rounded-lg px-3 py-2 min-h-[110px]" name="message" placeholder="Your Message" required />
            <button className="px-5 py-3 rounded-full font-semibold uppercase tracking-wide bg-gradient-to-r from-[#006472] via-[#39FFD5] to-[#0892ab] shadow-[0_0_12px_#39FFD5]">Send</button>
          </form>
          <a className="mt-3 inline-block px-5 py-3 rounded-full font-semibold uppercase tracking-wide bg-gradient-to-r from-green-500 to-[#39FFD5]" href="https://wa.me/919000000000" target="_blank">Chat on WhatsApp</a>
        </div>
      </Section>

      <footer className="text-center py-10 border-t border-white/10 mt-10 bg-black/60">
        <div className="space-x-4 text-[#39FFD5]">
          <a href="#services">Services</a>
          <a href="#packages">Packages</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="mt-2 text-white/80">@eleviquecreations | @eleviqueaistudio</div>
        <div className="mt-2">© {new Date().getFullYear()} Elevique. All Rights Reserved.</div>
      </footer>
    </main>
  );
}
