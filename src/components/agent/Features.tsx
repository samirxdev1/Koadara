import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const FEATURES = [
  {
    n: "01",
    title: "It answers in your words",
    body: "Trained on your services, prices and the questions your staff already get asked. If it does not know, it says so and takes a message instead of inventing an answer.",
  },
  {
    n: "02",
    title: "It sounds like a person",
    body: "Handles interruptions, accents and mid-sentence changes. Callers can talk over it the way they talk over a receptionist.",
  },
  {
    n: "03",
    title: "It finishes the job",
    body: "Books into your calendar, writes the summary to your CRM or Sheet, and sends the WhatsApp confirmation. Edge cases go to a human with the context attached.",
  },
  {
    n: "04",
    title: "It stays yours",
    body: "Prompts, recordings and call data live in your accounts. No per-seat pricing and no black box you cannot inspect or move.",
  },
];

export default function Features() {
  return (
    <section id="features" className="section scroll-mt-20 border-b border-line">
      <div className="shell">
        <SectionHeading
          label="What it does"
          title="Not a chatbot with a phone number."
          intro="Voice quality is the easy part. What decides whether a caller is useful after the demo is what it knows and what it does at the end of the call."
        />

        <ol className="mt-12 border-t border-line">
          {FEATURES.map((feature, i) => (
            <Reveal as="li" key={feature.n} delay={i * 60}>
              <div className="grid gap-3 border-b border-line py-7 md:grid-cols-12 md:gap-8 md:py-9">
                <p className="text-[13px] font-medium tabular-nums text-muted md:col-span-1">
                  {feature.n}
                </p>
                <h3 className="h3 md:col-span-4">{feature.title}</h3>
                <p className="body max-w-[56ch] text-muted md:col-span-7">
                  {feature.body}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
