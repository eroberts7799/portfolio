"use client";

import { useEffect, useRef, useState } from "react";

// Replay of one morning in Job Hub, ending on a draft in the outbox that the
// visitor can send. The steps follow the real scripts and prompts; the company,
// the person and the counts are invented.

type Kind = "agent" | "code";
type Step = { time: string; kind: Kind; who: string; text: string; caption: string };

const STEPS: Step[] = [
  { time: "03:30", kind: "agent", who: "discover", text: "38 pages opened, 3 raises found", caption: "At 3:30 a.m. an agent on my Mac searches for openings and funding rounds in Boston. It has to open each page and confirm it before it can list anything." },
  { time: "03:52", kind: "code", who: "filter", text: "2 dropped outside Boston, 1 kept", caption: "A plain script checks the agent's work and drops anything without a Boston-area office." },
  { time: "03:53", kind: "code", who: "target", text: "raise is 6 days old, company queued", caption: "A raise in the last two weeks moves the company to the front of the queue. There is no AI in this step." },
  { time: "05:15", kind: "code", who: "claim", text: "scout run taken by the Mac", caption: "My Mac and a small server both ask for work every few minutes. The app gives each job to one of them." },
  { time: "05:19", kind: "agent", who: "size up", text: "about 9 people, nobody commercial yet", caption: "The scout agent starts by sizing up the company. Team size and who is already there decide who it writes to." },
  { time: "05:24", kind: "agent", who: "find", text: "CEO confirmed on the team page", caption: "It needs a public page showing the person holds the role today. The email address comes from the company's address pattern." },
  { time: "05:27", kind: "agent", who: "draft", text: "email, connect note, LinkedIn message", caption: "It fills in my templates. The fixed lines stay word for word, and it may only state facts from my profile." },
  { time: "05:27", kind: "code", who: "check", text: "2 passed, connect note rejected: 312 characters", caption: "The server checks every draft against rules I wrote. A connect note over 300 characters is thrown out." },
  { time: "05:27", kind: "code", who: "queue", text: "2 drafts in the outbox", caption: "What passes waits in my outbox, on the web and on my phone." },
];

const WHY = [
  "Fresh raise: $5M seed announced 6 days ago",
  "About 9 people per the team page, nobody commercial yet",
  "Listed as CEO on the company site today",
  "Address built from the company's pattern, not confirmed",
];

const NOTE = [
  "Hi Maya, congrats on the round. I'm really interested in Tidewell Health and I'd love to learn more from you. I launched 20+ API integrations with partners at Wisetack, I can figure out pretty much anything with AI tools, and I'm good with people. Can I grab you for 15 minutes?",
  "Thanks,",
  "Ethan",
];

const STEP_MS = 2600;
const LAST = STEPS.length - 1;

type Phase = "idle" | "playing" | "done";
type Outcome = "waiting" | "sent" | "skipped";

export default function JobHubDemo() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [step, setStep] = useState(LAST);
  const [outcome, setOutcome] = useState<Outcome>("waiting");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const start = () => {
    setOutcome("waiting");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(LAST);
      setPhase("done");
      return;
    }
    setStep(0);
    setPhase("playing");
    let s = 0;
    const next = () => {
      timer.current = setTimeout(() => {
        if (s >= LAST) {
          setPhase("done");
          return;
        }
        s += 1;
        setStep(s);
        next();
      }, STEP_MS);
    };
    next();
  };

  const caption =
    phase === "playing"
      ? STEPS[step].caption
      : outcome === "sent"
        ? "Sent from my own Gmail. The follow-up clock starts and the company moves to reached out."
        : outcome === "skipped"
          ? "Skipped. Nothing goes out, and the scout won't draft this one again."
          : phase === "idle"
            ? "Press play to replay one morning, or send the draft that's waiting."
            : "The draft waits. Nothing goes out until I press Send. Try it.";
  const outboxShown = phase !== "playing";

  return (
    <div className="readout mt-6 px-5 py-4 font-mono text-[0.8125rem] leading-relaxed">
      <div className="flex items-center justify-between">
        <p className="text-[0.6875rem] uppercase tracking-[0.14em] opacity-70">
          one morning&rsquo;s replay · invented example
        </p>
        <span className="tabular-nums">{phase === "playing" ? STEPS[step].time : "03:30"}</span>
      </div>

      <p className="mt-3 min-h-[4.2em] font-sans text-[0.9375rem] leading-snug text-bone">
        {caption}
      </p>

      <div className="mt-3" aria-live="polite">
        {STEPS.map((s, i) => (
          <p key={s.who} className={`flex gap-2 ${i <= step ? "" : "invisible"}`}>
            <span className="shrink-0 opacity-50">{s.time}</span>
            <span className={`w-[3.2em] shrink-0 uppercase tracking-[0.08em] text-[0.6875rem] leading-[1.9] ${s.kind === "agent" ? "text-phosphor" : "opacity-50"}`}>
              {s.kind}
            </span>
            <span>
              <span className="text-bone">{s.who}</span> ▸ {s.text}
            </span>
          </p>
        ))}
      </div>

      <div
        className={`mt-3 border-t border-rule pt-3 font-sans text-[0.9375rem] leading-snug transition-opacity duration-500 ${
          outboxShown ? "opacity-100" : "opacity-0"
        }`}
        aria-hidden={!outboxShown}
      >
        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] opacity-70">outbox</p>
        <p className="mt-1">
          <span className="font-semibold text-bone">Maya Lindqvist</span> · Tidewell Health · Co-founder and CEO
        </p>

        <p className="mt-3 font-mono text-[0.6875rem] uppercase tracking-[0.14em] opacity-70">why them</p>
        <ul className="mt-1 flex flex-col gap-0.5">
          {WHY.map((w) => (
            <li key={w}>· {w}</li>
          ))}
        </ul>

        <p className="mt-3 font-mono text-[0.6875rem] uppercase tracking-[0.14em] opacity-70">email · first note</p>
        <div className="mt-1 flex flex-col gap-2 text-bone">
          <p>{NOTE[0]}</p>
          <p>
            {NOTE[1]}
            <br />
            {NOTE[2]}
          </p>
        </div>

        <div className="mt-4 flex items-center gap-4 font-mono text-[0.6875rem] uppercase tracking-[0.14em]">
          {outcome === "waiting" ? (
            <>
              <button
                className="border border-rule px-4 py-2 uppercase tracking-[0.14em] transition-colors hover:border-phosphor focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-phosphor"
                onClick={() => setOutcome("sent")}
                disabled={!outboxShown}
              >
                Send
              </button>
              <button
                className="uppercase tracking-[0.14em] opacity-70 underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-phosphor"
                onClick={() => setOutcome("skipped")}
                disabled={!outboxShown}
              >
                Skip
              </button>
            </>
          ) : (
            <span className="py-2 text-phosphor">{outcome === "sent" ? "sent · follow-up clock started" : "skipped"}</span>
          )}
          <button
            className="ml-auto uppercase tracking-[0.14em] opacity-70 underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-phosphor"
            onClick={start}
            disabled={phase === "playing"}
          >
            {phase === "idle" ? "▸ replay a morning" : "▸ replay again"}
          </button>
        </div>
      </div>
    </div>
  );
}
