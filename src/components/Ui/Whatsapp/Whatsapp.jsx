import MainBtn from '../MainBtn/MainBtn';
import { LINKS } from '../../../utils/data';
export default function Whatsapp() {
  return <MainBtn variant="ghost" href={`https://wa.me/${LINKS.phone.replace('+', '')}`} target="_blank" rel="noreferrer">WhatsApp</MainBtn>;
}
