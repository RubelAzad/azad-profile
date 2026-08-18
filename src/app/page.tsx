import {
  Header,
  Hero,
  About,
  Skills,
  Experience,
  Certifications,
  Education,
  Training,
  Specialization,
  Contact,
  Footer,
} from "@/components";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Certifications />
        <Education />
        <Training />
        <Specialization />
        <Contact />
      </main>
      <Footer />
    </>
  );
}