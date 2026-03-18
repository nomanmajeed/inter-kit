import Link from "next/link";
import { practiceModes } from "@/lib/interview-bank";
import { buttonVariants } from "@/components/ui/button";

const modeDescriptions: Record<(typeof practiceModes)[number], string> = {
  Read:
    "Skim questions and ideal answers quickly to build breadth and map the interview landscape.",
  Flashcards:
    "Hide answers, recall from memory, and review the strongest talking points after each attempt.",
  "Mock Interview":
    "Use one question at a time with follow-up prompts so you can simulate live interviewer pressure.",
  Quiz:
    "Move through a mixed sequence to check retention across roles, topics, and difficulty levels.",
};

export function PracticeModes() {
  return (
    <section className="container section-spacing">
      <div className="mb-6">
        <p className="text-sm font-medium uppercase tracking-wider text-primary">Prep modes</p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Train the way interviews actually feel
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Read, flashcards, mock interview, or quiz—pick the mode that fits your session.
        </p>
      </div>

      <ul className="divide-y divide-border rounded-xl border border-border/80 bg-card shadow-sm">
        {practiceModes.map((mode) => (
          <li key={mode}>
            <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-foreground">{mode}</h3>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {modeDescriptions[mode]}
                </p>
              </div>
              <Link
                href="/practice"
                className={buttonVariants({ variant: "outline", size: "sm" })}
              >
                Open practice hub
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
