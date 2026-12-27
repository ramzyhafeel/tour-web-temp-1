import { useState } from 'react';
import { Maximize2 } from '@ceylon/icons';
import { photos, galleries } from '../data/gallery';
import PageHero from '../components/ui/PageHero';
import { Filters, Callout } from '../components/ui/Collection';
import Photo from '../components/ui/Photo';
import PhotoViewer from '../components/ui/PhotoViewer';
const all = Object.values(galleries)
  .flatMap((list) => list.map((name, i) => [i, name]))
  .sort((a, b) => a[0] - b[0])
  .map((pair) => pair[1]);
export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [index, setIndex] = useState(null);
  const items = filter === 'All' ? all : galleries[filter];
  return (
    <>
      <PageHero
        image="shore"
        title="Sri Lanka in pictures"
        subtitle="A closer look at the places, landscapes and wildlife that shape an island journey."
      />
      <section className="wrap block-space">
        <h2 className="sr-only">Photo gallery</h2>
        <Filters
          label="Gallery category"
          options={['All', ...Object.keys(galleries)]}
          value={filter}
          onChange={setFilter}
        />
        <div className="grid-three gallery" aria-live="polite">
          {items.map((name, i) => (
            <button key={name} onClick={() => setIndex(i)} aria-label={'Enlarge photo of ' + photos[name]}>
              <Photo name={name} />
              <Maximize2 />
            </button>
          ))}
        </div>
        <PhotoViewer items={items} index={index} setIndex={setIndex} />
      </section>
      <Callout />
    </>
  );
}
