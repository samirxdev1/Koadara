import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import TeamGrid from "@/components/team/TeamGrid";
import Footer from "@/components/layout/Footer";
import { WhatsApp } from "@/components/ui/icons";
import { whatsappHref } from "@/constants/site";

export const metadata: Metadata = {
  title: "Team",
  description:
    "The four people behind Kodeara — the same people who scope your project build it.",
  alternates: { canonical: "/team" },
};

export default function TeamPage() {
  return (
    <main id="main">
      <section className="border-b border-line">
        <div className="shell pb-12 pt-14 md:pb-16 md:pt-20">
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="label">Team</p>
              <h1 className="h1 mt-4 max-w-[20ch]">
                Four people. You will deal with all of us.
              </h1>
            </div>
            <div className="md:col-span-5">
              <p className="body text-muted">
                No account managers and no juniors learning on your budget.
                Whoever scopes the work is the person building it.
              </p>
              <Button
                href={whatsappHref()}
                external
                variant="secondary"
                size="sm"
                className="mt-6"
              >
                <WhatsApp size={17} />
                Say hello
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <TeamGrid />
        </div>
      </section>

      <Footer />
    </main>
  );
}
