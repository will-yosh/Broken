import { IconRainbow } from "@central-icons-react/round-filled-radius-2-stroke-2/IconRainbow";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4">
      <IconRainbow size={64} />
      <h1 className="text-4xl font-bold">Hello World</h1>
    </main>
  );
}
