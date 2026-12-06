import { Link } from "react-router-dom";
import { Seo } from "@/components/Seo";

const FuzzyDynamics = () => {
  return (
    <div
      className="min-h-screen bg-white text-foreground"
      style={{
        fontFamily:
          '"OpenAI Sans", "Söhne", "Geist", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif',
      }}
    >
      <Seo
        title="Fuzzy Dynamics"
        description="Fuzzy Dynamics is an AI research lab working on machine cognition. Home of OpenScientist, an AI research studio now in private beta."
        path="/"
      />
      {/* Top Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16 py-3 sm:py-4">
          <Link to="/" className="w-fit">
            <span className="text-[15px] sm:text-base font-semibold tracking-[0.05em] whitespace-nowrap text-foreground leading-none">
              Fuzzy Dynamics
            </span>
          </Link>
        </div>
      </div>

      {/* Content */}
      <main className="pt-28 sm:pt-32 md:pt-40 pb-24 px-4 sm:px-8">
        <div className="max-w-3xl mx-auto">
          {/* Big Title */}
          <h1 className="text-center text-muted-foreground/50 font-thin uppercase leading-[1.05] tracking-[-0.01em] text-[14vw] sm:text-[10vw] md:text-[7vw] lg:text-[80px]">
            <span className="block">FUZZY</span>
            <span className="block">DYNAMICS</span>
          </h1>

          {/* Body */}
          <div className="mt-16 sm:mt-20 font-serif text-base sm:text-lg leading-relaxed text-foreground space-y-6">
            <p>
              Fuzzy Dynamics (
              <a
                href="https://fydy.ai"
                className="underline decoration-muted-foreground/40 underline-offset-4 tracking-[0.02em] hover:decoration-foreground"
              >
                FYDY
              </a>
              ) is an AI safety and research company. Our mission is to
              generalize and democratize superintelligence, so that it belongs
              to everyone, not a favored few, and advances the pursuit of human
              liberty and prosperity.
            </p>

            <div className="space-y-3">
              <p>
                We believe the path to artificial superintelligence (ASI) runs
                through a society of machines that continually learn from their
                own experience rather than human data. The future of AI must be:
              </p>
              <ol className="list-decimal space-y-2 pl-6 sm:pl-8">
                <li>Orders of magnitude more efficient in data and compute</li>
                <li>Continually self-improving and self-steered</li>
                <li>
                  Universal or over any stream, in any form, through any action
                </li>
                <li>
                  Safely democratized so that it belongs to everyone and not a
                  favored few
                </li>
              </ol>
            </div>

            <p>
              To that end, we are scaling latent reasoning, continual
              reinforcement learning, alignment and self-steering to engineer
              and discover past the collective reach of our species: from drugs
              curing autoimmune diseases to robots that build factories in
              space and raise the first cities beyond Earth.
            </p>

            <div className="space-y-3">
              <p>
                Democratizing superintelligence means giving each of us the
                freedom to use it in pursuit of what matters to us. It involves
                pooling our individual agencies to guide the future in a
                direction that fills each of us with hope and yields advocacy
                or shared control over what governs us. For that we would
                definitely need:
              </p>
              <ol className="list-decimal space-y-2 pl-6 sm:pl-8">
                <li>
                  Economics of intelligence which voids any advantage from
                  absolute consolidation of compute and knowledge, for example:
                  <ul className="mt-2 list-disc space-y-2 pl-5 sm:pl-6">
                    <li>Learning from deployment at the cost of inference.</li>
                    <li>
                      Architectures that adapt their compute and grow as they
                      learn.
                    </li>
                  </ul>
                </li>
                <li>
                  Large scale infrastructure for arbitrary distillation and an
                  exchange for data, compute and learning.
                </li>
                <li>
                  Safety and robustness at tremendous scale: preserve fair
                  intent across noisy or malicious transformations and
                  preventing misalignment during continued training from
                  deployment.
                </li>
              </ol>
            </div>

            <p>
              Even though safe superintelligence is the most important
              technical problem of our time, we don’t have enough focused and
              general attempts. We are still very early in the exponential.
              Thus, it is paramount that we focus on setting up the right
              socio-economic incentives to guide ourselves and others through
              the fundamental shifts this technology is to face.
            </p>

            <p>
              We are all in. There is no other problem meaningful enough to
              absolutely spend ourselves on.
            </p>
          </div>

          {/* Section — Updates */}
          <div className="mt-10 sm:mt-12">
            <h2 className="text-2xl sm:text-3xl font-medium">Updates</h2>

            <div className="mt-4 font-serif text-base sm:text-lg leading-relaxed text-foreground space-y-6">
              {/*
              <p>
                Our work is organized around three commitments. <strong>Experience</strong>:
                learning good representations and rewards continually from streams of interaction,
                not from static corpora. <strong>Efficiency</strong>: planning and reasoning in
                latent space with persistent memory, without ignoring the hardware lottery.{" "}
                <strong>Actively</strong>: building actors, not passive agents — systems that
                evaluate their own internal states, generate rewards for learning and do new
                causal discovery rather than only observing.
              </p>
              */}

              <p>
                If you or your team are working on hard problems and want early
                access to what we are building, we would like to hear from you
                at{" "}
                <a
                  href="mailto:team@fydy.ai"
                  className="underline decoration-muted-foreground/40 underline-offset-4 hover:decoration-foreground"
                >
                  team@fydy.ai
                </a>
                .
              </p>
            </div>
          </div>

          {/* Section — Join us */}
          <div className="mt-10 sm:mt-12">
            <h2 className="text-2xl sm:text-3xl font-medium">Join us</h2>

            <p className="mt-4 font-serif text-base sm:text-lg leading-relaxed text-foreground">
              We are hiring across research, compute and engineering. We do not
              draw hard lines between these. Everyone joins as a member of
              technical staff and works across them as the problem requires. The
              roles below are useful starting points, not boxes. If none of them
              fit but you would still like to work with us, write to us anyway.
            </p>

            <div className="mt-8 sm:mt-10 border-t border-border">
              <details className="group border-b border-border">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none py-5 sm:py-6">
                  <span className="text-lg sm:text-xl font-medium">
                    Research
                  </span>
                  <span className="text-2xl leading-none text-muted-foreground transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="pb-6 sm:pb-8 font-serif text-base sm:text-lg leading-relaxed text-foreground space-y-4">
                  <p>
                    We are looking for researchers in machine learning,
                    robotics, physics, neuroscience or any field that bears on
                    building good representations of the world. You should be
                    comfortable framing your own problems, defending
                    unfashionable bets and measuring your work by what it
                    explains or enables.
                  </p>
                  <p>
                    If you have a track record of meaningful work or are earlier
                    in the arc with a research instinct close to ours, we would
                    love to hear from you. That goes for anyone in a lab, a PhD
                    program, on faculty, between things or self-taught.
                  </p>
                  <p>
                    <a
                      href="mailto:careers@fydy.ai?subject=Research%20Scientist"
                      className="underline decoration-muted-foreground/40 underline-offset-4 hover:decoration-foreground"
                    >
                      Apply →
                    </a>
                  </p>
                </div>
              </details>

              <details className="group border-b border-border">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none py-5 sm:py-6">
                  <span className="text-lg sm:text-xl font-medium">
                    Hardware
                  </span>
                  <span className="text-2xl leading-none text-muted-foreground transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="pb-6 sm:pb-8 font-serif text-base sm:text-lg leading-relaxed text-foreground space-y-4">
                  <p>
                    The substrate matters. Efficient learning at the scale we
                    want runs into hard limits on conventional digital silicon:
                    the von Neumann bottleneck, the cost of full-precision in
                    noise-tolerant learning, the cost of moving bits through a
                    chip, etc. We want to work with engineers and researchers
                    who are interested in these problems at the boundary of
                    compute and physics.
                  </p>
                  <p>
                    We care about first-principles taste, comfort with physics
                    and the willingness to learn whichever stack the problem
                    demands. If you have worked on all-photonic logic, analog
                    compute or in-memory primitives, we would love to hear from
                    you.
                  </p>
                  <p>
                    <a
                      href="mailto:careers@fydy.ai?subject=AI%20Hardware"
                      className="underline decoration-muted-foreground/40 underline-offset-4 hover:decoration-foreground"
                    >
                      Apply →
                    </a>
                  </p>
                </div>
              </details>

              <details className="group border-b border-border">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none py-5 sm:py-6">
                  <span className="text-lg sm:text-xl font-medium">
                    Engineering
                  </span>
                  <span className="text-2xl leading-none text-muted-foreground transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="pb-6 sm:pb-8 font-serif text-base sm:text-lg leading-relaxed text-foreground space-y-4">
                  <p>
                    If you want to work on research infrastructure, we would
                    love to hear from you.
                  </p>
                  <p>
                    We want engineers who can operate across the stack
                    (TypeScript, Python, Go and Rust). You should be strong on
                    data structures and algorithms, with serious experience and
                    good taste in shipping production software.
                  </p>
                  <p>
                    We over-index on people who can move fast without breaking
                    the downstream and have opinions about latency,
                    observability and the sharp edges of distributed systems.
                  </p>
                  <p>
                    <a
                      href="mailto:careers@fydy.ai?subject=Software%20Engineering"
                      className="underline decoration-muted-foreground/40 underline-offset-4 hover:decoration-foreground"
                    >
                      Apply →
                    </a>
                  </p>
                </div>
              </details>

              <details className="group border-b border-border">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none py-5 sm:py-6">
                  <span className="text-lg sm:text-xl font-medium">
                    Systems
                  </span>
                  <span className="text-2xl leading-none text-muted-foreground transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="pb-6 sm:pb-8 font-serif text-base sm:text-lg leading-relaxed text-foreground space-y-4">
                  <p>
                    This role sits between our research and the metal. You will
                    own training and inference infrastructure for our models and
                    agents: distributed orchestration, parallel training
                    strategies and runtimes that keep long-running agents alive.
                  </p>
                  <p>
                    Strong systems experience matters more than ML pedigree. If
                    you have run multi-node jobs without crying, written kernels
                    you are proud of or shipped a serving stack that survived
                    contact with users, we would love to hear from you.
                  </p>
                  <p>
                    <a
                      href="mailto:careers@fydy.ai?subject=AI%20Systems"
                      className="underline decoration-muted-foreground/40 underline-offset-4 hover:decoration-foreground"
                    >
                      Apply →
                    </a>
                  </p>
                </div>
              </details>
            </div>

            <p className="mt-8 sm:mt-10 font-serif text-base sm:text-lg leading-relaxed text-foreground">
              To apply, write to{" "}
              <a
                href="mailto:careers@fydy.ai"
                className="underline decoration-muted-foreground/40 underline-offset-4 hover:decoration-foreground"
              >
                careers@fydy.ai
              </a>{" "}
              with what you have built, what you want to work on and any links
              that show your taste.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="container mx-auto px-4 sm:px-8 py-8 max-w-3xl">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <div>© 2026 Fuzzy Dynamics</div>
            <a
              href="mailto:team@fydy.ai"
              className="hover:text-foreground transition-colors"
            >
              team@fydy.ai
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default FuzzyDynamics;
