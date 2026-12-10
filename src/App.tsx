import { useEffect, useRef, useState } from "react";

const contactAddress = "tactview-defense@gmail.com";

// Each film is public/films/<film>.mp4 with its poster public/films/<film>.jpg.
const mainFilm = "main";
const simulatorFilm = "simulator";

interface Concept {
  title: string;
  sentence: string;
  film: string;
  seconds: number;
}

interface ConceptGroup {
  name: string;
  concepts: Concept[];
}

const conceptGroups: ConceptGroup[] = [
  {
    name: "Plans",
    concepts: [
      {
        title: "One plan for the whole team",
        sentence:
          "Who does what, in which order, by which route. Each vehicle is sent its own work.",
        film: "whole-team",
        seconds: 10.367,
      },
      {
        title: "You choose how a plan is judged",
        sentence:
          "Pick what matters for this mission. Every plan is weighed by it.",
        film: "judged",
        seconds: 10.5,
      },
      {
        title: "Arriving together",
        sentence:
          "Vehicles starting from different places reach the target at one agreed time.",
        film: "arriving-together",
        seconds: 10,
      },
      {
        title: "Supplying a team",
        sentence:
          "Loads carried from supply points to where they are needed, over as many trips as it takes.",
        film: "supplying",
        seconds: 10,
      },
    ],
  },
  {
    name: "Adapts",
    concepts: [
      {
        title: "Plans again when things change",
        sentence:
          "A road closes, an enemy is reported, a vehicle drops out. The plan follows.",
        film: "plans-again",
        seconds: 10.767,
      },
      {
        title: "Search, find, follow",
        sentence:
          "An area searched, a contact found, and a vehicle sent to keep track of it.",
        film: "search-find-follow",
        seconds: 10,
      },
      {
        title: "Stops and asks",
        sentence:
          "When work cannot go on as planned, the engine holds, proposes a remedy and waits for the operator.",
        film: "stops-and-asks",
        seconds: 11.7,
      },
    ],
  },
  {
    name: "Cut off",
    concepts: [
      {
        title: "Keeps going without a link",
        sentence:
          "A vehicle that loses its link finishes the work it was given.",
        film: "without-a-link",
        seconds: 10.333,
      },
      {
        title: "Plans on its own",
        sentence:
          "A vehicle that carries the engine goes on planning out of radio range. The station catches up when the link returns.",
        film: "own-engine",
        seconds: 10,
      },
      {
        title: "Sees ahead",
        sentence:
          "Move time forward to see where each vehicle will be. One that is not heard is shown where the engine expects it.",
        film: "seeing-ahead",
        seconds: 10,
      },
    ],
  },
];

const concepts = conceptGroups.flatMap((group) => group.concepts);

const firstIndexOf = (group: ConceptGroup) =>
  concepts.indexOf(group.concepts[0]);

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const enterFullscreen = (
  video: HTMLVideoElement & { webkitEnterFullscreen?: () => void },
) =>
  video.requestFullscreen
    ? video.requestFullscreen()
    : video.webkitEnterFullscreen?.();

function Monitor({
  film,
  label,
  videoRef,
}: {
  film: string;
  label: string;
  videoRef?: React.RefObject<HTMLVideoElement>;
}) {
  const ownRef = useRef<HTMLVideoElement>(null);
  const video = videoRef ?? ownRef;

  useEffect(() => {
    if (videoRef || prefersReducedMotion()) return;
    const element = video.current!;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) element.play().catch(() => undefined);
      else element.pause();
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [video, videoRef]);

  return (
    <figure className="monitor">
      <video
        ref={video}
        src={`/films/${film}.mp4`}
        poster={`/films/${film}.jpg`}
        muted
        loop={!videoRef}
        playsInline
        preload="metadata"
        controls={prefersReducedMotion()}
        aria-label={label}
      />
      <button
        className="monitor-fullscreen"
        onClick={() => enterFullscreen(video.current!)}
      >
        Full screen
      </button>
    </figure>
  );
}

function EngineWall() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [inView, setInView] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const wall = useRef<HTMLElement>(null);
  const concept = concepts[activeIndex];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.35 },
    );
    observer.observe(wall.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = video.current!;
    const advance = () => setActiveIndex((index) => (index + 1) % concepts.length);
    const start = () => {
      if (inView && !prefersReducedMotion()) element.play().catch(() => undefined);
    };
    const follow = () => {
      setProgress(Math.min(1, element.currentTime / concept.seconds));
      if (element.currentTime >= concept.seconds) advance();
    };
    setProgress(0);
    if (element.readyState >= 1) start();
    element.addEventListener("loadedmetadata", start);
    element.addEventListener("timeupdate", follow);
    element.addEventListener("ended", advance);
    if (!inView) element.pause();
    return () => {
      element.removeEventListener("loadedmetadata", start);
      element.removeEventListener("timeupdate", follow);
      element.removeEventListener("ended", advance);
    };
  }, [concept, inView]);

  return (
    <section id="engine" className="wall wall-black" ref={wall}>
      <div className="panels engine">
        <h2 className="wall-title">The engine</h2>
        <div className="engine-concepts">
          {conceptGroups.map((group) => {
            const open = group.concepts.includes(concept);
            return (
              <div className="engine-group" key={group.name}>
                <button
                  className="engine-group-name"
                  aria-expanded={open}
                  onClick={() => setActiveIndex(firstIndexOf(group))}
                >
                  {group.name}
                </button>
                {open && (
                  <ol>
                    {group.concepts.map((item) => (
                      <li key={item.title}>
                        <button
                          className="engine-concept"
                          aria-current={item === concept}
                          onClick={() => setActiveIndex(concepts.indexOf(item))}
                        >
                          {item.title}
                        </button>
                        {item === concept && (
                          <p className="engine-sentence">{item.sentence}</p>
                        )}
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            );
          })}
        </div>
        <div className="engine-screen">
          <Monitor
            film={concept.film}
            label={concept.title}
            videoRef={video}
          />
          <div className="engine-progress" aria-hidden="true">
            <span style={{ transform: `scaleX(${progress})` }} />
          </div>
        </div>
      </div>
    </section>
  );
}

function App() {
  return (
    <>
      <header className="fascia">
        <img className="fascia-emblem" src="/logo_transparent.png" alt="" />
        <a href="#top" className="fascia-wordmark">
          <img src="/tactview.png" alt="TactView" />
        </a>
        <nav className="fascia-nav">
          <a href="#engine">The engine</a>
          <a href="#system">The system</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="wall wall-gold">
          <div className="panels hero">
            <h1 className="hero-headline">
              Say what is wanted.
              <br />
              The engine plans it.
            </h1>
            <div className="hero-screen">
              <Monitor
                film={mainFilm}
                label="The operator's screen during a mission"
              />
            </div>
            <div className="hero-side">
              <p>
                A mission engine for mixed teams of ground vehicles, drones and
                soldiers. It decides who does what and by which route, and keeps
                the plan current.
              </p>
              <a className="plaque" href="#contact">
                Get in touch
              </a>
            </div>
          </div>
        </section>

        <EngineWall />

        <section id="system" className="wall wall-gold">
          <div className="panels system">
            <h2 className="wall-title">The system</h2>
            <div className="diagram">
              <div className="diagram-node diagram-operator">
                <h3>The operator's screen</h3>
                <p>
                  A map at the centre. Set the mission, watch the plan, answer
                  what the engine asks.
                </p>
              </div>
              <div className="diagram-node diagram-engine">
                <h3>The engine</h3>
              </div>
              <dl className="diagram-ends">
                <div className="diagram-node">
                  <dt>Your vehicles</dt>
                  <dd>
                    Connect through a small contract and keep their own
                    autonomy.
                  </dd>
                </div>
                <div className="diagram-node">
                  <dt>Your sources</dt>
                  <dd>Enemy reports from your own systems feed the plan.</dd>
                </div>
                <div className="diagram-node">
                  <dt>Your software</dt>
                  <dd>Does what an operator does, through the same API.</dd>
                </div>
              </dl>
            </div>
            <article className="system-simulator">
              <Monitor film={simulatorFilm} label="The simulated world" />
              <h3>The simulator</h3>
              <p>
                A digital twin of a real place, built from open map and height
                data. Scenarios are set up in it to test the engine.
              </p>
            </article>
          </div>
        </section>

        <section id="contact" className="wall wall-black">
          <div className="panels close">
            <h2 className="close-headline">Get in touch</h2>
            <p className="close-sentence">
              To see it run, or to connect your vehicles.
            </p>
            <a className="plaque plaque-gold" href={`mailto:${contactAddress}`}>
              {contactAddress}
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <img src="/logo_transparent.png" alt="" />
        <span>&copy; {new Date().getFullYear()} TactView</span>
      </footer>
    </>
  );
}

export default App;
