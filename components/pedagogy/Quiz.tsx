"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { SignalDot } from "@/components/brand";
import { LiveJoin, useLiveActivity, useSlideActive, useStepShown } from "@/components/live/LiveHost";

type QuizProps = {
  question: string;
  options: string[];
  /** Index of the correct option */
  answer: number;
  /** Short explanation revealed with the answer */
  explanation?: string;
  /** e.g. "Question 3 / 10" */
  label?: string;
  /** Phone mode: activity id (defaults to a hash of the question) */
  id?: string;
  /** Phone mode: seconds to answer */
  seconds?: number;
  /** Optional stimulus shown above the options (text, quote…) */
  children?: ReactNode;
};

/** Stable id from the question text, so every quiz gets its own phone activity. */
function hashId(...parts: (string | undefined)[]) {
  let hash = 0;
  for (const char of parts.join("|")) hash = (hash * 31 + char.charCodeAt(0)) | 0;
  return `quiz-${(hash >>> 0).toString(36)}`;
}

/** Seconds left since the slide became active (display only: scoring is server side). */
function useCountdown(active: boolean, seconds: number, stopped: boolean) {
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    if (!active || stopped) return;
    const start = Date.now();
    const timer = window.setInterval(() => {
      const value = Math.floor((Date.now() - start) / 1000);
      setElapsed(value);
      if (value >= seconds) window.clearInterval(timer);
    }, 250);
    return () => {
      window.clearInterval(timer);
      setElapsed(0);
    };
  }, [active, seconds, stopped]);
  return Math.max(0, seconds - elapsed);
}

/**
 * Projected quiz. Room mode (ADR-010): the room answers by show of hands, the next
 * key press reveals the answer (pure CSS). Phone mode (ADR-016): a QR code, a
 * countdown, answers scored server side; the reveal shows how the room voted.
 */
export function Quiz({ question, options, answer, explanation, label, id, seconds = 20, children }: QuizProps) {
  const ref = useRef<HTMLDivElement>(null);
  const activityId = id ?? hashId(question, explanation, options.join("/"));
  const revealed = useStepShown(ref, ".quiz-reveal");
  const active = useSlideActive(ref);
  const { enabled, results } = useLiveActivity(
    ref,
    { id: activityId, kind: "quiz", options, prompt: question, correct: answer, duration: seconds },
    { revealed },
  );
  const left = useCountdown(enabled && active, seconds, revealed);
  const total = Object.values(results.choices).reduce((sum, value) => sum + value, 0);

  return (
    <div ref={ref} className="quiz" data-live={enabled || undefined} data-live-open={enabled ? "" : undefined}>
      {label && <p className="s-kicker">{label}</p>}
      <p className="s-title quiz-question">{question}</p>
      {children && <div className="quiz-stimulus">{children}</div>}
      <ol className="quiz-options" data-count={options.length}>
        {options.map((option, index) => {
          const votes = results.choices[String(index)] ?? 0;
          return (
            <li key={option} className="quiz-option" data-correct={index === answer || undefined}>
              <span className="quiz-letter" aria-hidden="true">
                {String.fromCharCode(65 + index)}
              </span>
              <span>{option}</span>
              {enabled && revealed && (
                <span className="quiz-votes">
                  {votes} · {total ? Math.round((votes / total) * 100) : 0} %
                </span>
              )}
              {index === answer && <SignalDot size="md" className="quiz-dot" />}
            </li>
          );
        })}
      </ol>
      {enabled && !revealed && (
        <div className="quiz-live">
          <LiveJoin answered={results.answered} players={results.players} />
          <p className="quiz-countdown" aria-live="off">
            {left > 0 ? `${left} s` : "Temps écoulé"}
          </p>
        </div>
      )}
      <div data-step="" className="quiz-reveal">
        {explanation && <p className="s-text">{explanation}</p>}
      </div>
    </div>
  );
}
