import Link from "next/link";
import { notFound } from "next/navigation";
import { getRoleBySlug, interviewRoles } from "@/lib/interview-bank";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function generateStaticParams() {
  return interviewRoles.map((role) => ({
    slug: role.slug,
  }));
}

export default async function ModulePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const role = getRoleBySlug(slug);

  if (!role) {
    notFound();
  }

  const count = role.questions.length;
  const questionsLabel = count === 1 ? "1 question" : `${count} questions`;

  return (
    <main className="min-h-screen">
      <section className="container section-spacing">
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground">
            Home
          </Link>
          <span aria-hidden>/</span>
          <Link href="/roles" className="hover:text-foreground">
            Modules
          </Link>
          <span aria-hidden>/</span>
          <span className="font-medium text-foreground">{role.name}</span>
        </nav>

        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {role.name}
            </h1>
            <p className="mt-1 text-muted-foreground">{role.summary}</p>
            <p className="mt-2 text-sm font-medium text-primary">{questionsLabel} in this module</p>
          </div>
          <Link
            href="/practice"
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            Mixed practice
          </Link>
        </div>

        {/* Focus & targets */}
        <div className="mb-10 grid gap-4 sm:grid-cols-2">
          <Card className="border-border/80 bg-card p-4 shadow-sm">
            <h2 className="text-sm font-semibold text-foreground">Focus areas</h2>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {role.focusAreas.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-border bg-secondary/60 px-2.5 py-0.5 text-xs text-muted-foreground"
                >
                  {item}
                </span>
              ))}
            </div>
          </Card>
          <Card className="border-border/80 bg-card p-4 shadow-sm">
            <h2 className="text-sm font-semibold text-foreground">Typical targets</h2>
            <ul className="mt-2 list-disc space-y-0.5 pl-4 text-sm text-muted-foreground">
              {role.targetCompanies.map((company) => (
                <li key={company}>{company}</li>
              ))}
            </ul>
          </Card>
        </div>

        {/* Question list */}
        <div>
          <h2 className="mb-4 text-lg font-semibold tracking-tight text-foreground">
            Questions in this module
          </h2>
          <div className="space-y-3">
            {role.questions.map((question) => (
              <details
                key={question.id}
                className="group rounded-xl border border-border/70 bg-card/60 p-4 shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <span className="rounded-full border border-border bg-secondary/60 px-2 py-0.5 text-[11px] font-medium">
                        {question.topic}
                      </span>
                      <span className="rounded-full border border-border bg-secondary/40 px-2 py-0.5 text-[11px] font-medium">
                        {question.difficulty}
                      </span>
                    </div>
                    <h3 className="mt-2 text-sm font-semibold leading-snug text-foreground">
                      {question.question}
                    </h3>
                  </div>
                  <span className="mt-1 text-xs text-muted-foreground transition-transform group-open:rotate-90">
                    ▶
                  </span>
                </summary>

                <div className="mt-3 space-y-3 text-sm text-muted-foreground">
                  <div>
                    <p className="font-medium text-foreground">Short answer</p>
                    <p className="mt-1 leading-relaxed">{question.shortAnswer}</p>
                  </div>

                  <div>
                    <p className="font-medium text-foreground">Ideal structure</p>
                    <ol className="mt-1 list-decimal space-y-1 pl-5">
                      {question.idealAnswer.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ol>
                  </div>

                  <div>
                    <p className="font-medium text-foreground">Follow-up prompts</p>
                    <ul className="mt-1 list-disc space-y-1 pl-5">
                      {question.followUps.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
