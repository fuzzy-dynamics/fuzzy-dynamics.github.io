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
        description="Fuzzy Dynamics (FYDY) is an AI safety and research company."
        path="/"
      />
      {/* Top Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16 py-3 sm:py-4">
          <Link
            to="/"
            className="flex w-fit items-center gap-[0.45em] text-[18px] leading-none text-[#201e1f] sm:text-xl sm:leading-none"
            style={{ fontFamily: '"Avenir Next", Inter, "Helvetica Neue", sans-serif' }}
          >
            <img
              src="/fuzzy-dynamics-mark-black-square.svg"
              alt=""
              width={28}
              height={28}
              className="size-7 shrink-0 sm:size-8"
            />
            <span className="whitespace-nowrap font-medium">FYDY</span>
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
              establish and democratize superintelligence to advance
              collective liberty and prosperity.
            </p>

            <div className="space-y-3">
              <p>
                We believe the path to such artificial superintelligence (ASI)
                runs through a society of machines that{" "}
                <span className="underline decoration-muted-foreground/40 underline-offset-4">
                  continually learn from their own experience
                </span>{" "}
                rather than human data. The future of AI systems must be:
              </p>
              <ol className="list-decimal space-y-2 pl-6 sm:pl-8">
                <li>
                  Orders of magnitude more efficient in their use of data and
                  compute
                </li>
                <li>Continually self-improving and self-steering</li>
                <li>
                  Universal, capable of learning from any stream, in any form,
                  through any action
                </li>
                <li>
                  Safely democratized so that they belong to everyone and not a
                  favored few
                </li>
              </ol>
            </div>

            <p>
              To that end, we are scaling latent reasoning, continual
              reinforcement learning, alignment, and self-steering to engineer
              and discover beyond the collective reach of our species: from drugs
              that cure autoimmune diseases to robots that build factories in
              space and raise the first cities beyond Earth.
            </p>

            <div className="space-y-3">
              <p>
                Democratizing superintelligence means giving each of us the
                freedom to use it in pursuit of what matters to us. It involves
                combining our individual agency to guide the future in a
                direction that fills each of us with hope and yields advocacy
                or shared control over what governs us. To achieve this, we
                need three things.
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
                  Large-scale infrastructure for arbitrary distillation and an
                  exchange for data, compute, and learning.
                </li>
                <li>
                  Safety and robustness at tremendous scale: preserve fair
                  intent across noisy or malicious transformations and
                  prevent misalignment during continued training from
                  deployment.
                </li>
              </ol>
            </div>

            <p>
              The future must be beautiful. It must not be one in which we
              reduce the accumulated knowledge of our species to fuel for
              static machines, leaving us with diminished aspirations and no
              deeper grasp of the universe.
              It must be one in which human will prevails, where natural and
              artificial minds coevolve, each extending the reach of the other,
              as we uncover the workings of nature and shape matter at scales
              once unimaginable.
            </p>

            <p>
              We are a young team backed by Lightspeed and General Catalyst,
              with the support of several pioneers of the field.
            </p>

            <p>
              Even though safe superintelligence is the most important
              technical problem of our time, we don’t have enough focused and
              general attempts. We are still very early in the exponential.
              Thus, it is paramount that we focus on setting up the right
              socioeconomic incentives to guide ourselves and others through
              the fundamental shifts this technology is to face.
            </p>
          </div>

          {/* Section — Join us */}
          <div className="mt-10 sm:mt-12">
            <h2 className="text-2xl sm:text-3xl font-medium">Join us</h2>

            <p className="mt-4 font-serif text-base sm:text-lg leading-relaxed text-foreground">
              We are hiring across research, compute and engineering. However,
              there are no hard lines between these. Everyone joins as a member
              of technical staff and works across them as the problem requires.
            </p>

            <p className="mt-6 font-serif text-base sm:text-lg leading-relaxed text-foreground">
              If you care about safety and have depth in machine learning,
              physics, neuroscience, compute hardware, robotics or any field
              that bears on understanding the world and building intelligence:
              we would love for you to join us. Please write to{" "}
              <a
                href="mailto:careers@fydy.ai"
                className="underline decoration-muted-foreground/40 underline-offset-4 hover:decoration-foreground"
              >
                careers@fydy.ai
              </a>
              .
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer>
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
