import { Outlet } from 'react-router-dom';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import BtnScroll from '../Ui/BtnScroll/BtnScroll';
import ScrollToTop from '../ScrollToTop';
import IntroLoader from '../LoadingPage/IntroLoader';
import LivingPortrait from '../Ui/LivingPortrait/LivingPortrait';
import PageTitle from '../PageTitle';
export default function Layout() {
  return (<><IntroLoader /><LivingPortrait /><ScrollToTop /><PageTitle /><div className="aurora" aria-hidden><i /><i /></div><Navbar /><main><Outlet /></main><Footer /><BtnScroll /></>);
}
