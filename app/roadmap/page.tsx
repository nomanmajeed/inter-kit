import { Card } from "@/components/ui/card";

export default function RoadmapPage() {
  return (
    <main className="min-h-screen">
      <section className="container section-spacing">
        <div className="mb-10">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">Roadmap</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            How to build this into a real platform
          </h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            The scaffold in this repo is the MVP. These phases turn it into a durable interview prep product.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Card className="border-border/80 bg-card p-6 shadow-sm">
            <p className="text-sm font-medium uppercase tracking-wider text-primary">Phase 1</p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-foreground">
              Structured content system
            </h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
              <li>Import the full PDF bank into JSON or a database table.</li>
              <li>Add topic filters, search, and difficulty segmentation.</li>
              <li>Store short answers, ideal answers, follow-ups, and notes separately.</li>
            </ol>
          </Card>

          <Card className="border-border/80 bg-card p-6 shadow-sm">
            <p className="text-sm font-medium uppercase tracking-wider text-primary">Phase 2</p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-foreground">
              Practice and progress
            </h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
              <li>Track every practice attempt with confidence and correctness.</li>
              <li>Add spaced repetition queues and weak-area resurfacing.</li>
              <li>Introduce streaks, review goals, and per-module mastery views.</li>
            </ol>
          </Card>

          <Card className="border-border/80 bg-card p-6 shadow-sm">
            <p className="text-sm font-medium uppercase tracking-wider text-primary">Phase 3</p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-foreground">
              AI interview coach
            </h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
              <li>Accept typed or spoken answers and score them against a rubric.</li>
              <li>Generate realistic follow-ups based on the user’s answer quality.</li>
              <li>Highlight gaps in clarity, trade-offs, and technical depth.</li>
            </ol>
          </Card>
        </div>

        <Card className="mt-10 border-border/80 bg-card p-6 shadow-sm">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            Recommended data model
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            When we add persistence: <code className="rounded bg-muted px-1 py-0.5 text-xs">roles</code>,{" "}
            <code className="rounded bg-muted px-1 py-0.5 text-xs">topics</code>,{" "}
            <code className="rounded bg-muted px-1 py-0.5 text-xs">questions</code>,{" "}
            <code className="rounded bg-muted px-1 py-0.5 text-xs">question_answers</code>,{" "}
            <code className="rounded bg-muted px-1 py-0.5 text-xs">practice_attempts</code>,{" "}
            <code className="rounded bg-muted px-1 py-0.5 text-xs">study_plans</code>. That gives enough
            structure for analytics without making the product rigid.
          </p>
        </Card>
      </section>
    </main>
  );
}
