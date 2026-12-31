import PageHead from "@/components/site/PageHead";
import { TestimonialForm } from "@/components/site/Forms";
import { getTestimonials } from "@/lib/content";

export const revalidate = 60;
export const metadata = { title: "What clients say", description: "Feedback from exhibitors who built their stalls with StallCraft Designs." };

export default async function TestimonialsPage() {
  const quotes = await getTestimonials();
  return (
    <>
      <PageHead title="What clients say" art="voices" tone="orange">Feedback from exhibitors we have built for.</PageHead>
      {quotes.length > 0 && (
        <ul className="wrap voices">
          {quotes.map((quote) => (
            <li key={quote.id}>
              <blockquote>{quote.message}</blockquote>
              <p>{quote.name}{quote.position && <span>{quote.position}</span>}</p>
            </li>
          ))}
        </ul>
      )}
      <section className="section wrap split" aria-labelledby="share-title">
        <div>
          <h2 id="share-title">Built a stall with us?</h2>
          <p>Tell other exhibitors how it went. We read every note before it goes up.</p>
        </div>
        <TestimonialForm />
      </section>
    </>
  );
}
