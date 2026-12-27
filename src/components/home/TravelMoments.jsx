import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Pause, Play } from '@ceylon/icons';
import { photos } from '../../data/gallery';
import PhotoViewer from '../ui/PhotoViewer';
import useInView from './useInView';

const rows = [
  ['arugam-bay', 'dambulla', 'sigiriya', 'yala', 'surf', 'ella', 'kandy', 'mirissa', 'herd', 'temple'],
  ['elephants', 'tea', 'galle', 'dusk', 'train', 'bentota', 'gardens', 'trincomalee', 'shore', 'mountains'],
];
const items = rows.flat();

export default function TravelMoments() {
  const [section, visible] = useInView();
  const [strips, ready] = useInView({ rootMargin: '900px 0px', once: true });
  const [paused, setPaused] = useState(false);
  const [index, setIndex] = useState(null);
  const [keyboard, setKeyboard] = useState(false);
  return (
    <section
      ref={section}
      className="travel-moments"
      id="island-moments"
      aria-labelledby="moments-title"
      data-running={visible && !paused && index === null}
      data-keyboard={keyboard}
    >
      <div className="moments-head">
        <div>
          <h2 id="moments-title">
            Postcards from <span>Sri Lanka</span>
          </h2>
          <p>
            From fishing boats at Arugam Bay to elephants at the forest edge, take a closer look at life
            around the island.
          </p>
        </div>
        <div className="moment-actions">
          <button
            className="motion-switch"
            aria-label={paused ? 'Play photo rows' : 'Pause photo rows'}
            onClick={() => {
              setKeyboard(false);
              setPaused((v) => !v);
            }}
          >
            {paused ? <Play /> : <Pause />}
          </button>
          <Link to="/gallery">
            View full gallery <ArrowRight />
          </Link>
        </div>
      </div>
      <div className="moment-rows" ref={strips}>
        {rows.map((row, r) => (
          <div key={r} className="moment-window">
            <div className="moment-strip">
              {ready &&
                [false, true].map((copy) => (
                  <div className="moment-set" key={String(copy)} aria-hidden={copy || undefined}>
                    {row.map((name, i) => (
                      <button
                        key={name}
                        className="print"
                        tabIndex={copy ? -1 : 0}
                        onFocus={(e) => {
                          if (!copy && e.target.matches(':focus-visible')) {
                            setKeyboard(true);
                            setPaused(true);
                            const button = e.currentTarget;
                            requestAnimationFrame(() =>
                              button.scrollIntoView({
                                block: 'nearest',
                                inline: 'center',
                                behavior: 'instant',
                              }),
                            );
                          }
                        }}
                        onClick={() => setIndex(r * row.length + i)}
                        aria-label={'Enlarge photo of ' + photos[name]}
                      >
                        <picture>
                          <source type="image/avif" srcSet={'/images/' + name + '-480.avif'} />
                          <img
                            width="480"
                            height="320"
                            src={'/images/' + name + '-480.webp'}
                            alt=""
                            loading="lazy"
                            decoding="async"
                          />
                        </picture>
                      </button>
                    ))}
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
      <PhotoViewer items={items} index={index} setIndex={setIndex} />
    </section>
  );
}
