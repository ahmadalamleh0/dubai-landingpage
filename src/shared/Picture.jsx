// Responsive image from the pre-sized WebP set in /public/img
// (<name>-<width>.webp). `priority` is for the one above-the-fold image.
import { publicUrl } from './publicUrl.js';

export default function Picture({ name, widths, w, h, alt, sizes = '100vw', priority = false, className, style }) {
  const srcSet = widths.map((x) => `${publicUrl(`/img/${name}-${x}.webp`)} ${x}w`).join(', ');
  return (
    <img
      className={className}
      style={style}
      src={publicUrl(`/img/${name}-${widths[widths.length - 1]}.webp`)}
      srcSet={srcSet}
      sizes={sizes}
      width={w}
      height={h}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
    />
  );
}

export { IMG } from './images.js';
