import Link from "next/link";
import { notFound } from "next/navigation";
import { getQuestionById, getRoleBySlug, interviewRoles } from "@/lib/interview-bank";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { buttonVariants } from "@/components/ui/button";

export function generateStaticParams() {
  return interviewRoles.flatMap((role) =>
    role.questions.map((question) => ({
      questionId: question.id,
    })),
  );
}

export default async function PracticeQuestionPage({
  params,
}: {
  params: Promise<{ questionId: string }>;
}) {
  const { questionId } = await params;
  const question = getQuestionById(questionId);

  if (!question) {
    notFound();
  }

  const roleSlug = question.roleSlug;
  const role = getRoleBySlug(roleSlug);

  return (
    <main className="min-h-screen">
      <section className="container section-spacing">
        <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <span aria-hidden>/</span>
          <Link href="/roles" className="hover:text-foreground">Modules</Link>
          {role && (
            <>
              <span aria-hidden>/</span>
              <Link href={`/roles/${roleSlug}`} className="hover:text-foreground">{role.name}</Link>
            </>
          )}
          <span aria-hidden>/</span>
          <span className="font-medium text-foreground">Question</span>
        </nav>

        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline">{question.topic}</Badge>
            <Badge variant="secondary">{question.difficulty}</Badge>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{question.question}</h1>
          <p className="max-w-3xl text-sm text-muted-foreground">
            Short answer, ideal structure, and follow-ups below. Use this screen to practice your response.
          </p>
        </div>
      </section>

      <section className="container section-spacing pt-0">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <Card className="h-fit">
            <CardHeader className="space-y-1">
              <CardTitle className="text-lg">Practice context</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="text-sm font-medium">Tags</div>
                <div className="flex flex-wrap gap-2">
                  {question.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="font-normal">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2">
                <Link href={`/roles/${roleSlug}`} className={buttonVariants({ variant: "outline", size: "sm" })}>
                  Back to module
                </Link>
                <Link href="/practice" className={buttonVariants({ variant: "ghost", size: "sm" })}>
                  All questions
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="space-y-2">
              <CardTitle className="text-lg">Answer modules</CardTitle>
              <p className="text-sm text-muted-foreground">
                Move through short → ideal structure → follow-ups, then refine your tags and topic recall.
              </p>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="short" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="short">Short</TabsTrigger>
                  <TabsTrigger value="ideal">Ideal</TabsTrigger>
                  <TabsTrigger value="followups">Follow-ups</TabsTrigger>
                  <TabsTrigger value="tags">Tags</TabsTrigger>
                </TabsList>

                <TabsContent value="short" className="mt-2">
                  <div className="space-y-2">
                    <div className="text-sm font-medium">Short Interview Answer</div>
                    <p className="text-sm leading-relaxed text-muted-foreground">{question.shortAnswer}</p>
                  </div>
                </TabsContent>

                <TabsContent value="ideal" className="mt-2">
                  <div className="space-y-2">
                    <div className="text-sm font-medium">Ideal Answer Structure</div>
                    <ol className="list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
                      {question.idealAnswer.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ol>
                  </div>
                </TabsContent>

                <TabsContent value="followups" className="mt-2">
                  <div className="space-y-2">
                    <div className="text-sm font-medium">Follow-Up Prompts</div>
                    <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                      {question.followUps.map((prompt) => (
                        <li key={prompt}>{prompt}</li>
                      ))}
                    </ul>
                  </div>
                </TabsContent>

                <TabsContent value="tags" className="mt-2">
                  <div className="space-y-2">
                    <div className="text-sm font-medium">Tags</div>
                    <div className="flex flex-wrap gap-2">
                      {question.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="font-normal">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
