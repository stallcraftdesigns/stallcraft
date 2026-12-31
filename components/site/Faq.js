import { Plus } from "lucide-react";

const questions = [
  { q: "What do you need from me to start?", a: "Your stall size, which sides are open, the show name and dates, and your logo files. The organiser's exhibitor manual helps too, because it sets the height and electrical limits." },
  { q: "How early should I get in touch?", a: "As soon as your plot is confirmed. Design, approvals and fabrication all have to finish before the hall opens for build-up, so an early start leaves more room for changes." },
  { q: "What decides the cost of a stall?", a: "Mostly floor area, number of open sides, height, materials and lighting. A mezzanine or a suspended structure adds engineering and approvals. Tell us your budget and we will design to it." },
  { q: "Do you handle installation at the venue?", a: "Yes. We design, fabricate and install, so one team is responsible from the first drawing to the finished stall." },
  { q: "Can you build outside India?", a: "Yes, we take on international exhibitions as well as shows across India. Tell us the city and venue when you ask for a quote." },
];

export default function Faq() {
  return (
    <section className="section wrap faq" aria-labelledby="faq-title">
      <h2 id="faq-title">Fair questions</h2>
      <div>
        {questions.map((item) => (
          <details key={item.q}>
            <summary>{item.q}<Plus aria-hidden="true" /></summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
