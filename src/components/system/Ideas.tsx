"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import copy from "../../../content/ideas.json";
import { Icon } from "./Icon";
import { IdeaScreen } from "./IdeaScreens";

/**
 * "What could this look like for you?": example projects by kind of business, as tabs.
 * Each idea shows the headache, what Steven would build and an example screen. "Talk to
 * me about this" picks the matching kind of project in the contact form.
 */
export function Ideas() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const idea = copy.ideas[active];

  const choose = (index: number) => {
    const next = (index + copy.ideas.length) % copy.ideas.length;
    setActive(next);
    tabs.current[next]?.focus();
    tabs.current[next]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  const onKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    const moves: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowDown: active + 1,
      ArrowLeft: active - 1,
      ArrowUp: active - 1,
      Home: 0,
      End: copy.ideas.length - 1,
    };
    if (event.key in moves) {
      event.preventDefault();
      choose(moves[event.key]);
    }
  };

  const pickKind = () => {
    const select = document.getElementById("contact-kind");
    if (select instanceof HTMLSelectElement) select.value = idea.kind;
  };

  return (
    <section id="ideas" className="bg-sand py-14 md:py-20">
      <div className="ds-container">
        <div className="ds-reveal max-w-2xl">
          <p className="ds-eyebrow">{copy.eyebrow}</p>
          <h2 className="ds-h2 mt-3">{copy.heading}</h2>
          <p className="ds-lead mt-4">{copy.lead}</p>
        </div>

        <div
          role="tablist"
          aria-label="Kinds of business"
          className="ds-idea-tabs mt-8"
        >
          {copy.ideas.map((item, index) => (
            <button
              key={item.id}
              ref={(node) => {
                tabs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`idea-tab-${item.id}`}
              aria-selected={index === active}
              aria-controls="idea-panel"
              tabIndex={index === active ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={onKey}
              className="ds-idea-tab"
            >
              <Icon name={item.icon} className="size-5" />
              {item.chip}
            </button>
          ))}
        </div>

        <div
          id="idea-panel"
          role="tabpanel"
          aria-labelledby={`idea-tab-${idea.id}`}
          className="ds-card mt-4 grid items-center gap-8 p-6 md:p-8 lg:min-h-[35rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12"
        >
          <div key={idea.id} className="ds-idea-copy">
            <h3 className="ds-h3 !text-2xl md:!text-3xl">{idea.title}</h3>
            <p className="ds-body mt-3 text-lg">{idea.problem}</p>
            <p className="ds-eyebrow mt-6">What I&apos;d build</p>
            <ul className="mt-3 grid gap-2.5">
              {idea.build.map((line) => (
                <li key={line} className="flex gap-3">
                  <span className="ds-idea-check">
                    <Icon name="check" className="size-4" />
                  </span>
                  <span className="ds-body">{line}</span>
                </li>
              ))}
            </ul>
            {"proof" in idea && idea.proof ? (
              <p className="ds-idea-proof mt-5">
                <strong>Real example: </strong>
                {idea.proof}
              </p>
            ) : null}
            <a
              href="#contact"
              onClick={pickKind}
              className="ds-btn ds-btn-primary mt-6"
            >
              Talk to me about this
            </a>
          </div>
          <div>
            <div key={idea.id} className="ds-idea-stage">
              <IdeaScreen id={idea.id} />
            </div>
            <p className="mt-3 text-sm text-muted">{copy.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
