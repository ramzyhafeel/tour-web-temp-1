import { Plus } from '@ceylon/icons';
import { faqs } from '../../data/faqs';
export default function FAQAccordion({ title = 'Before you travel', questions = faqs }) {
  return (
    <section className="wrap block-space split faq">
      <div>
        <div className="kicker">Common questions</div>
        <h2>{title}</h2>
      </div>
      <div>
        {questions.map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <Plus />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
