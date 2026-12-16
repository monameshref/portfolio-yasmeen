import '../../styles/NotFound.css';
import { useLang } from '../../context/LanguageContext';
import { SEC } from '../../utils/data';
import MainBtn from '../../components/Ui/MainBtn/MainBtn';
export default function NotFound() {
  const { t } = useLang();
  return <div className="nf"><div><h1>404</h1><p className="text-muted-foreground mb-6">{t(SEC.nf)}</p><MainBtn href="/">{t(SEC.back)}</MainBtn></div></div>;
}
