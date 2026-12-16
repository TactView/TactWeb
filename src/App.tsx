import { useEffect, useRef, useState } from "react";

const contactAddress = "tactview-defense@gmail.com";

// Each film is public/films/<film>.mp4 with its poster public/films/<film>.jpg.
const mainFilm = "main";
const simulatorFilm = "simulator";

interface Concept {
  title: string;
  sentence: string;
  film: string;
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
      },
      {
        title: "You choose how a plan is judged",
        sentence:
          "Pick what matters for this mission. Every plan is weighed by it.",
        film: "judged",
      },
      {
        title: "Arriving together",
        sentence:
          "Vehicles starting from different places reach the target at one agreed time.",
        film: "arriving-together",
      },
      {
        title: "Supplying a team",
        sentence:
          "The operator sets posts, loads and vehicles; trips are planned for all four and the first load is delivered.",
        film: "supplying",
      },
    ],
  },
  {
    name: "Adapts",
    concepts: [
      {
        title: "Plans again when things change",
        sentence:
          "A vehicle finds the street ahead blocked and reports it: the stretch is closed and the route goes round by another street.",
        film: "plans-again",
      },
      {
        title: "Search and find",
        sentence:
          "A drone searches an area, finds a soldier the operator answers as an enemy, and tracks him; beside it, the soldier in the simulated world.",
        film: "search-find-follow",
      },
      {
        title: "Stops and asks",
        sentence:
          "When work cannot go on as planned, the engine holds, proposes a remedy and waits for the operator.",
        film: "stops-and-asks",
      },
      {
        title: "Proposes, you decide",
        sentence:
          "Asked for its assessment, the AI evaluation proposes a safer profile, and one press sets it.",
        film: "ai-evaluation-proposes",
      },
      {
        title: "Acts when you let it",
        sentence:
          "Set to act by itself, the AI evaluation changes the profile; you rate the answer and take the change back in one press.",
        film: "ai-evaluation-reads",
      },
      {
        title: "Takes your rule",
        sentence:
          "Your rule outranks its judgement: it keeps to the roads and says which rule holds it back.",
        film: "ai-evaluation-rule",
      },
    ],
  },
  {
    name: "Cut off",
    concepts: [
      {
        title: "Keeps going without a link",
        sentence:
          "A street closed while a vehicle is not heard: it drives on, and is routed round and told once it is heard again.",
        film: "without-a-link",
      },
      {
        title: "Plans on its own",
        sentence:
          "A vehicle that carries the engine finds its way blocked out of radio range and plans another itself. The station learns both when the link returns.",
        film: "own-engine",
      },
      {
        title: "Predicts the mission",
        sentence:
          "Move the mission's time forward to see where each vehicle will be and which goals it will have reached, up to the predicted end.",
        film: "seeing-ahead",
      },
      {
        title: "Follows your rules",
        sentence:
          "Three vehicles lose the link, each with a rule set beforehand: one flies home, one returns to its start when its work is done, one stays at its goal. The station shows what it expects of each.",
        film: "behaviours",
      },
      {
        title: "Comes back when done",
        sentence:
          "Cut off, a vehicle finishes its work and returns to its start by the rule set for it; the station predicts the way out and back.",
        film: "finishes-on-its-own",
      },
      {
        title: "Goes home when cut off",
        sentence:
          "A drone that loses the link flies home by its rule, and the station shows it there before it is heard again.",
        film: "behaviour-home",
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

// A film plays while in view, unless the visitor paused it; with reduced motion it waits behind
// the browser's own controls.
function Monitor({
  film,
  label,
  showsProgress = false,
}: {
  film: string;
  label: string;
  showsProgress?: boolean;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const pausedByVisitor = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const reducedMotion = prefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const element = video.current!;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !pausedByVisitor.current)
          element.play().catch(() => undefined);
        else element.pause();
      },
      { threshold: 0.35 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const togglePlaying = () => {
    const element = video.current!;
    pausedByVisitor.current = !element.paused;
    if (element.paused) element.play().catch(() => undefined);
    else element.pause();
  };

  return (
    <div className="monitor-mount">
      <figure className="monitor">
        <video
          ref={video}
          src={`/films/${film}.mp4`}
          poster={`/films/${film}.jpg`}
          muted
          loop
          playsInline
          preload={film === mainFilm ? "auto" : "none"}
          controls={reducedMotion}
          aria-label={label}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={(event) =>
            setProgress(
              event.currentTarget.currentTime / event.currentTarget.duration ||
                0,
            )
          }
        />
      </figure>
      {showsProgress && (
        <div className="monitor-progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
      )}
      {!reducedMotion && (
        <div className="monitor-controls">
          <button className="monitor-control" onClick={togglePlaying}>
            {playing ? "Pause" : "Play"}
          </button>
          <button
            className="monitor-control"
            onClick={() => enterFullscreen(video.current!)}
          >
            Full screen
          </button>
        </div>
      )}
    </div>
  );
}

function EngineWall() {
  const [activeIndex, setActiveIndex] = useState(0);
  const concept = concepts[activeIndex];

  return (
    <section id="engine" className="wall wall-black">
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
            key={concept.film}
            film={concept.film}
            label={`${concept.title}. ${concept.sentence}`}
            showsProgress
          />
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
              Say what is wanted. <br />
              The engine plans it.
            </h1>
            <p className="hero-lede">
              A mission engine for mixed teams of ground vehicles, drones and
              soldiers. It decides who does what and by which route, and keeps
              the plan current as things change. When comms are denied, each
              vehicle carries the plan on by itself.
            </p>
            <div className="hero-screen">
              <Monitor
                film={mainFilm}
                label="The operator's screen during a mission"
              />
            </div>
            <div className="hero-side">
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
                data, where scenarios are set up and run.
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
