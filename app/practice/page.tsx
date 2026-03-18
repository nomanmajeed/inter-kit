import Link from "next/link";
import { QuestionRow } from "@/components/question-row";
import { getAllQuestions } from "@/lib/interview-bank";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const questions = getAllQuestions();

export default function PracticeHubPage() {
  return (
    <main className="min-h-screen">
      <section className="container section-spacing">
        <div className="mb-6">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">
            All questions
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Pick a prompt and begin
          </h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Every question includes a short answer, ideal structure, and follow-ups. Practice by module from the Modules page.
          </p>
        </div>

        <div className="space-y-3">
          {questions.map((question) => (
            <QuestionRow key={question.id} question={question} />
          ))}
        </div>

        <Card className="mt-10 border-border/80 bg-card p-6 shadow-sm">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            Recommended next steps
          </h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
            <li>Save attempts with a confidence score after each practice round.</li>
            <li>Track weak topics and resurface them in future sessions.</li>
            <li>Compare your answer against the ideal and short version.</li>
            <li>Add AI coaching once the practice loop feels right.</li>
          </ol>
          <Link
            href="/roadmap"
            className={buttonVariants({ variant: "secondary", size: "sm" })}
          >
            View roadmap
          </Link>
        </Card>
      </section>
    </main>
  );
}
