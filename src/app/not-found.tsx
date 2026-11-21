import Button from "@/components/ui/Button";
import Footer from "@/components/layout/Footer";
import { ArrowRight } from "@/components/ui/icons";

export default function NotFound() {
  return (
    <main id="main">
      <section className="flex min-h-[70vh] items-center">
        <div className="shell py-20">
          <p className="label">404 · Page not found</p>
          <h1 className="h1 mt-4 max-w-[20ch]">This page never made it to production.</h1>
          <p className="body-lg mt-5 max-w-[48ch] text-muted">
            The link is broken or the page moved. Start from the homepage, or
            look at the AI calling agent.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/" variant="secondary">
              Back home
            </Button>
            <Button href="/ai-calling-agent">
              See the calling agent
              <ArrowRight size={17} />
            </Button>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
