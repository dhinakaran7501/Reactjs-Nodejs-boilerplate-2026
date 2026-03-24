import SiteLogo from '../assets/image/png/siteLogo.png';

export const IMAGES = {
  logo: SiteLogo,
};

export type ImageKey = keyof typeof IMAGES;
export const getImage = (key: ImageKey) => IMAGES[key];
