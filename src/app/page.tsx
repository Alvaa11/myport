import About from "../components/about";
import Expirence from "../components/exp";
import Skills from "../components/skills";

export const dynamic = 'force-dynamic';

export default function Home() {
  return (
    <>
      <main>
        <About />
        <Expirence />
        <Skills />
      </main>
    </>
  );
}
