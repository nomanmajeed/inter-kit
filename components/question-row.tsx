import Link from "next/link";

import { InterviewQuestion } from "@/lib/types";
import { Badge } from "@/components/ui/badge";

export function QuestionRow({ question }: { question: InterviewQuestion }) {
  const difficultyBadgeVariant =
    question.difficulty === "Core"
      ? "secondary"
      : question.difficulty === "Advanced"
        ? "default"
        : "destructive";

  return (
    <div className="group rounded-xl border border-border/70 bg-card/60 p-4 shadow-sm transition-colors hover:bg-card">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="text-xs font-medium">
              {question.topic}
            </Badge>
            <Badge variant={difficultyBadgeVariant} className="text-xs">
              {question.difficulty}
            </Badge>
          </div>

          <Link
            href={`/practice/${question.id}`}
            className="mt-2 block truncate text-sm font-semibold leading-tight text-foreground hover:underline"
          >
            {question.question}
          </Link>

          <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{question.shortAnswer}</p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {question.tags.slice(0, 5).map((tag) => (
              <Badge key={tag} variant="outline" className="text-[11px] font-normal">
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        <div className="hidden shrink-0 sm:block">
          <div className="flex flex-col items-end gap-2">
            <div className="text-xs font-medium text-muted-foreground">
              {question.followUps.length} follow-ups
            </div>
            <Link
              href={`/practice/${question.id}`}
              className="rounded-lg border border-border/70 bg-background/40 px-3 py-1.5 text-xs font-semibold text-foreground shadow-sm transition-colors hover:bg-background"
            >
              Open
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

