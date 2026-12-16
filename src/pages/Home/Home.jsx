import useReveal from '../../hooks/useReveal';
import Hero from '../../components/Sections/Hero';
import Stats from '../../components/Sections/Stats';
import Services from '../../components/Sections/Services';
import Projects from '../../components/Sections/Projects';
import Experience from '../../components/Sections/Experience';
import Skills from '../../components/Sections/Skills';
import Contact from '../../components/Sections/Contact';
export default function Home() {
  useReveal();
  return (<><Hero /><Stats /><Projects /><Services /><Experience /><Skills /><Contact /></>);
}
