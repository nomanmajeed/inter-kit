import { RoleCard } from "@/components/role-card";
import { interviewRoles } from "@/lib/interview-bank";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <section className="container section-spacing">
        <div className="mb-6 space-y-2">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">Modules</p>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Choose a module to start practicing
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Each module contains a set of interview questions. Open a module to see the list and expand any
            question to view the answer.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {interviewRoles.map((role) => (
            <RoleCard key={role.slug} role={role} />
          ))}
        </div>
      </section>
    </main>
  );
}
