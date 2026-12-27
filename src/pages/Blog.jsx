import { Link, useParams } from 'react-router-dom';
import { posts } from '../data/blog';
import PageHero from '../components/ui/PageHero';
import { FeatureCard, Callout } from '../components/ui/Collection';
import NotFound from './NotFound';
export default function Blog() {
  const { slug } = useParams();
  if (!slug)
    return (
      <>
        <PageHero
          title="Travel journal"
          image="carriages"
          subtitle="Short reads for your Sri Lanka holiday, from city walks to planning a first safari."
        />
        <section className="wrap block-space">
          <h2 className="sr-only">Articles</h2>
          <div className="grid-three">
            {posts.map((item) => (
              <FeatureCard item={item} key={item.slug} />
            ))}
          </div>
        </section>
        <Callout />
      </>
    );
  const post = posts.find((p) => p.slug === slug);
  if (!post) return <NotFound />;
  return (
    <article>
      <PageHero
        title={post.name}
        parent={['Travel journal', '/blog']}
        subtitle={post.description}
        image={post.image}
      />
      <div className="wrap reading block-space">
        <p className="kicker">By Ceylon Holidays</p>
        {post.sections.map(([title, text]) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{text}</p>
          </section>
        ))}
        <div className="actions">
          <Link className="btn" to={'/packages/' + post.tour}>
            See a suggested itinerary
          </Link>
          <Link className="text-link" to="/blog">
            More articles
          </Link>
        </div>
      </div>
    </article>
  );
}
