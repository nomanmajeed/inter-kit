import Link from "next/link";
import { InterviewRole } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function RoleCard({ role }: { role: InterviewRole }) {
  const count = role.questions.length;
  const questionsLabel = count === 1 ? "1 question" : `${count} questions`;

  return (
    <Card className="group flex h-full flex-col border-border/80 bg-card shadow-sm transition-shadow hover:shadow-md">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-3">
          <Badge variant="secondary" className="text-xs font-medium">
            {questionsLabel}
          </Badge>
        </div>
        <CardTitle className="text-lg font-semibold leading-tight tracking-tight">
          {role.name}
        </CardTitle>
      </CardHeader>

      <CardContent className="mt-auto space-y-4 pt-0">
        <p className="text-sm leading-relaxed text-muted-foreground line-clamp-3">
          {role.summary}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {role.focusAreas.slice(0, 4).map((item) => (
            <Badge key={item} variant="outline" className="text-xs font-normal">
              {item}
            </Badge>
          ))}
        </div>

        <Link
          href={`/roles/${role.slug}`}
          className={cn(
            buttonVariants({ variant: "default", size: "sm" }),
            "mt-2 w-fit",
          )}
        >
          View questions
        </Link>
      </CardContent>
    </Card>
  );
}
