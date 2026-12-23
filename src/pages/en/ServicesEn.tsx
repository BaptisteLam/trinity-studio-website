import Services from '@/pages/Services';
import { useEnglish } from './withEnglish';

const ServicesEn = () => {
  useEnglish();
  return <Services />;
};

export default ServicesEn;
