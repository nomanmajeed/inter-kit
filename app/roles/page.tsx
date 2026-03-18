import { RoleCard } from "@/components/role-card";
import { interviewRoles } from "@/lib/interview-bank";

export default function RolesPage() {
  return (
    <main className="min-h-screen">
      <section className="container section-spacing">
        <div className="mb-6">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">
            Question modules
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Choose your topic
          </h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Each module is a set of questions for that track. Open one to see the full list and start practicing.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {interviewRoles.map((role) => (
            <RoleCard key={role.slug} role={role} />
          ))}
        </div>
      </section>
    </main>
  );
}
