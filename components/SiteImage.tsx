import type { ImgHTMLAttributes } from 'react';
import { IMAGE_INVENTORY } from '@/lib/imageInventory';
type Props = ImgHTMLAttributes<HTMLImageElement> & { src: string };

export default function SiteImage({ src, width, height, sizes, ...props }: Props) {
  const d = IMAGE_INVENTORY[src];
  if (!d) throw new Error('Missing audited image: ' + src);
  const w = width ?? (height ? Math.round(d.width * Number(height) / d.height) : d.width);
  const h = height ?? (width ? Math.round(d.height * Number(width) / d.width) : d.height);
  const variants = d.variants;
  const srcSet = variants.length ? [...variants.map(v => v.url + ' ' + v.width + 'w'), src + ' ' + d.width + 'w'].join(', ') : undefined;
  return <img {...props} src={src} width={w} height={h} decoding="async" srcSet={srcSet} sizes={srcSet ? sizes ?? '100vw' : undefined} />;
}
