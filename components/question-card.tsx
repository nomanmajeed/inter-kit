import Link from "next/link";
import { InterviewQuestion } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function QuestionCard({ question }: { question: InterviewQuestion }) {
  const difficultyVariant =
    question.difficulty === "Core"
      ? "secondary"
      : question.difficulty === "Advanced"
        ? "default"
        : "destructive";

  return (
    <Card className="group flex h-full flex-col border-border/80 bg-card shadow-sm transition-shadow hover:shadow-md">
      <CardHeader className="pb-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="outline" className="text-xs font-medium">
            {question.topic}
          </Badge>
          <Badge variant={difficultyVariant} className="text-xs">
            {question.difficulty}
          </Badge>
        </div>
        <CardTitle className="line-clamp-2 text-base font-semibold leading-snug tracking-tight">
          {question.question}
        </CardTitle>
      </CardHeader>

      <CardContent className="mt-auto space-y-3 pt-0">
        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {question.shortAnswer}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {question.tags.slice(0, 4).map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs font-normal">
              {tag}
            </Badge>
          ))}
        </div>

        <Link
          href={`/practice/${question.id}`}
          className={cn(buttonVariants({ variant: "secondary", size: "sm" }), "w-fit")}
        >
          Practice this
        </Link>
      </CardContent>
    </Card>
  );
}
