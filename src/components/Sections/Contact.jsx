import { useLang } from '../../context/LanguageContext';
import { SEC, LINKS } from '../../utils/data';
import MainBtn from '../Ui/MainBtn/MainBtn';
import Whatsapp from '../Ui/Whatsapp/Whatsapp';
export default function Contact() {
  const { t } = useLang();
  return (
    <section id="contact" className="contact-wrap"><div className="container py-24 text-center">
      <h2 className="rv font-display italic text-4xl md:text-6xl max-w-3xl mx-auto">{t(SEC.contact)}</h2>
      <div className="rv flex flex-wrap justify-center gap-3 mt-10">
        <MainBtn href={`mailto:${LINKS.email}`}>{LINKS.email}</MainBtn>
        <MainBtn variant="ghost" href={`tel:${LINKS.phone}`}>+20 109 979 4847</MainBtn><Whatsapp />
        <MainBtn variant="ghost" href={LINKS.linkedin}>LinkedIn</MainBtn>
      </div></div></section>
  );
}
