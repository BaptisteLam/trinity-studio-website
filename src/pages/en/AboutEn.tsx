import About from '@/pages/About';
import { useEnglish } from './withEnglish';

const AboutEn = () => {
  useEnglish();
  return <About />;
};

export default AboutEn;
