import { LogoWithText } from "@/components/Logo";
import { ShortenURLForm } from "@/components/ShortenURLForm";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="min-h-screen w-full max-w-3xl py-24 sm:py-32 px-8 sm:px-16 space-y-12 bg-white dark:bg-black">
        <LogoWithText text="URL Shortener" />
        <ShortenURLForm />
      </main>
    </div>
  );
}
