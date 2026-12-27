import { photos } from '../../data/gallery';
export default function Photo({
  name,
  priority = false,
  sizes = '(max-width: 640px) 92vw, (max-width: 1000px) 45vw, 30vw',
  className = '',
  decorative = false,
  onLoad,
  onError,
}) {
  const max = ['ella', 'galle', 'kandy', 'colombo', 'arugam-bay', 'gardens', 'trincomalee'].includes(name)
    ? 1200
    : name === 'estate'
      ? 1024
      : ['van', 'sedan', 'minibus', 'suv'].includes(name)
        ? 800
        : 1920;
  const path = '/images/' + name + '-';
  const sources = (ext) =>
    [480, 800, 1024, 1200, 1920]
      .filter((w) => w <= max && (w !== 1024 || max === 1024))
      .map((w) => path + w + '.' + ext + ' ' + w + 'w')
      .join(', ');
  return (
    <picture className={'photo ' + className}>
      {name === 'sigiriya' && className.includes('scenery') && (
        <source media="(max-width: 550px)" type="image/avif" srcSet="/images/sigiriya-phone.avif" />
      )}
      <source type="image/avif" srcSet={sources('avif')} sizes={sizes} />
      <img
        src={path + '800.webp'}
        srcSet={sources('webp')}
        sizes={sizes}
        alt={decorative ? '' : photos[name]}
        width="1200"
        height="800"
        fetchPriority={priority ? 'high' : undefined}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={onLoad}
        onError={onError}
      />
    </picture>
  );
}
