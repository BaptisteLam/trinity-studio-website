import Blog from '@/pages/Blog';
import { useEnglish } from './withEnglish';

const BlogEn = () => {
  useEnglish();
  return <Blog />;
};

export default BlogEn;
