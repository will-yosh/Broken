import Link from "next/link";

export default function PrototypesIndex() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 p-8">
      <h1 className="text-3xl font-bold">Prototypes</h1>
      <p className="text-muted-foreground">
        Create new folders in <code className="rounded bg-muted px-2 py-1 font-mono text-sm">src/app/prototypes/</code> to add prototypes.
      </p>
      <Link 
        href="/"
        className="text-primary underline underline-offset-4 hover:no-underline"
      >
        ← Back home
      </Link>
    </main>
  );
}
