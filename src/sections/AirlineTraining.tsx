import { useRef } from "react";
import { airlineValues, chapters, trainingPipeline } from "../data/careerStages";
import { useFlightFrame } from "../hooks/useFlightFrame";
import { localProgress } from "../lib/format";

export function AirlineTraining() {
  const values = useRef<HTMLLIElement[]>([]);
  const steps = useRef<HTMLLIElement[]>([]);
  const intro = useRef<HTMLDivElement>(null);

  useFlightFrame((state) => {
    const world = localProgress(state.progress, chapters.airlineWorld.start, chapters.airlineWorld.end);
    const train = localProgress(state.progress, chapters.training.start, chapters.training.end);
    if (intro.current) intro.current.style.opacity = world > 0 && world < 1 ? "1" : train < 0.08 ? String(1 - train * 12) : "0";
    values.current.forEach((node, index) => {
      if (!node) return;
      node.classList.toggle("is-on", world > 0.18 + index * 0.14);
    });
    steps.current.forEach((node, index) => {
      if (!node) return;
      node.classList.toggle("is-on", train > index / trainingPipeline.length);
    });
  });

  return (
    <div className="copy-block airline-copy">
      <div ref={intro}>
        <p className="kicker">Transition</p>
        <h2 className="chapter-title smaller">The airline world is different.</h2>
        <ul className="value-list">
          {airlineValues.map((value, index) => (
            <li
              key={value}
              ref={(node) => {
                if (node) values.current[index] = node;
              }}
            >
              {value}
            </li>
          ))}
        </ul>
      </div>
      <ol className="pipeline">
        {trainingPipeline.map((step, index) => (
          <li
            key={step}
            ref={(node) => {
              if (node) steps.current[index] = node;
            }}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            {step}
          </li>
        ))}
      </ol>
    </div>
  );
}
