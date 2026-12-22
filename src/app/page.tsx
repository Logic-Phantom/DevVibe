import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Automation from '@/components/Automation';
import Rang from '@/components/Rang';
import Projects from '@/components/Projects';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { Reveal, SpaceBackdrop, Trajectory } from '@/components/Space';

export default function Home() {
  return (
    <>
      <SpaceBackdrop />
      <Reveal />
      <Trajectory />
      <Header />
      <main>
        <Hero />
        {/* 첫 화면의 우주와 흰 청사진 사이의 경계: 곧은 지평선에 대기 빛만 남깁니다 */}
        <div aria-hidden className="relative -mt-px h-12 bg-[#0b0d11] sm:h-16">
          <div
            className="absolute inset-x-0 bottom-0 h-px bg-bg"
            style={{ boxShadow: '0 -10px 40px 2px rgba(111,147,216,0.5), 0 -2px 8px 0 rgba(190,210,255,0.75)' }}
          />
        </div>
        <Automation />
        <Rang />
        <Projects />
        <About />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
