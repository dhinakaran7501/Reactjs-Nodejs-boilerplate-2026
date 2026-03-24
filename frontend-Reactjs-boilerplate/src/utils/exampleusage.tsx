import { LazyImage } from '../components/LazyImage';
import { AuthLazyComponents } from './lazyComponents';
import { getImage } from './images';
import ThemeSwitcher from '../components/common/ThemeSwitcher';
import Logout from '../components/common/Logout';

export default function Exampleusage() {
  return (
    <>
      <LazyImage src={getImage('logo')} />
      <AuthLazyComponents.Login />
      <ThemeSwitcher />
      <Logout />
    </>
  );
}
