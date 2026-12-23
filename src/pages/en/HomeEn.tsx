import Home from '@/pages/Home';
import { useEnglish } from './withEnglish';

const HomeEn = () => {
  useEnglish();
  return <Home />;
};

export default HomeEn;
