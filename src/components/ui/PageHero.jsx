import { Link } from 'react-router-dom';
import { ChevronRight } from '@ceylon/icons';
import Photo from './Photo';
export default function PageHero({ title, image, subtitle, parent, label = title }) {
  return (
    <section key={title} className="mast">
      <Photo name={image} priority sizes="100vw" />
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="crumb">
          <Link to="/">Home</Link>
          <ChevronRight />
          {parent && (
            <>
              <Link to={parent[1]}>{parent[0]}</Link>
              <ChevronRight />
            </>
          )}
          <span aria-current="page">{label}</span>
        </nav>
        <h1 aria-label={title}>
          {title.split(' ').map((word, i) => (
            <span key={i}>
              {i > 0 ? ' ' : ''}
              <span className="mast-word" style={{ '--word': i }}>
                {word}
              </span>
            </span>
          ))}
        </h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </section>
  );
}
