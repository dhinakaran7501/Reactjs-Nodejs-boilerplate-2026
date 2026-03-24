import React from 'react';
import { LazyLoadImage, LazyLoadImageProps } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';

export type ImgProps = Omit<LazyLoadImageProps, 'effect'> & {
  placeholder?: string;
  fallbackSrc?: string;
};

export const LazyImage: React.FC<ImgProps> = ({
  src,
  alt,
  placeholder,
  fallbackSrc,
  onError,
  style,
  ...rest
}) => {
  const handleError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    if (fallbackSrc) {
      e.currentTarget.src = fallbackSrc;
    }
    if (onError) onError(e);
  };

  return (
    <LazyLoadImage
      alt={alt}
      src={src as string}
      placeholderSrc={placeholder}
      effect="blur"
      onError={handleError}
      style={style}
      {...rest}
    />
  );
};
