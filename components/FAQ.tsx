export interface FaqItem {
  question: string;
  answer: string;
}

interface FAQProps {
  items: FaqItem[];
  headingId?: string;
}

export default function FAQ({ items, headingId = "faq-heading" }: FAQProps) {
  return (
    <section aria-labelledby={headingId} className="mx-auto max-w-5xl px-4 py-16">
      <h2 id={headingId} className="text-2xl font-bold text-slate-900 dark:text-white">
        Frequently asked questions
      </h2>
      <dl className="mt-8 flex flex-col divide-y divide-slate-200 dark:divide-slate-800">
        {items.map((item) => (
          <div key={item.question} className="py-5">
            <dt className="font-semibold text-slate-800 dark:text-slate-100">{item.question}</dt>
            <dd className="mt-2 text-sm text-slate-500 dark:text-slate-400">{item.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
