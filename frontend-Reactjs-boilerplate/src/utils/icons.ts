import { IoMoonOutline } from 'react-icons/io5';
import { MdLightMode } from 'react-icons/md';
import { FaRegHeart } from 'react-icons/fa';
import { FC, SVGProps } from 'react';

export type IconType = FC<SVGProps<SVGSVGElement>>;

export const ICONS: Record<string, IconType> = {
  moon: IoMoonOutline,
  sun: MdLightMode,
  heart: FaRegHeart,
};
