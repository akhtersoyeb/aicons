import Head from "next/head";
import { useState } from "react";
import UploadView from "@/components/views/UploadView";
import ThemeSelectionView from "@/components/views/ThemeSelectionView";
import ResultView from "@/components/views/ResultView";

export default function Home() {
  const [step, setStep] = useState<"upload" | "select" | "result">("upload");
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null);

  const handleUploadNext = (url: string) => {
    setLogoUrl(url);
    setStep("select");
  };

  const handleThemeNext = (themeId: string) => {
    setSelectedTheme(themeId);
    setStep("result");
  };

  const handleBackToUpload = () => {
    setStep("upload");
    setLogoUrl(null);
  };

  const handleReset = () => {
    setStep("upload");
    setLogoUrl(null);
    setSelectedTheme(null);
  };

  return (
    <>
      <Head>
        <title>Animated Logo Generator</title>
        <meta
          name="description"
          content="Generate festive animated GIFs from your logo."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-zinc-50 dark:bg-black font-sans text-foreground">
        <div className="w-full max-w-4xl min-h-[600px] flex items-center justify-center bg-white dark:bg-zinc-950/50 rounded-3xl shadow-xl border border-zinc-200 dark:border-zinc-800 p-8 md:p-12 overflow-hidden relative">
          {/* Background Decorations */}
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-500 via-green-500 to-blue-500 opacity-80" />
          <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -top-32 -right-32 w-64 h-64 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />

          {step === "upload" && <UploadView onNext={handleUploadNext} />}
          {step === "select" && (
            <ThemeSelectionView
              onNext={handleThemeNext}
              onBack={handleBackToUpload}
            />
          )}
          {step === "result" && logoUrl && selectedTheme && (
            <ResultView
              logoUrl={logoUrl}
              themeId={selectedTheme}
              onReset={handleReset}
            />
          )}
        </div>

        <footer className="mt-8 text-center text-sm text-zinc-400">
          <p>&copy; {new Date().getFullYear()} AICons. All rights reserved.</p>
        </footer>
      </main>
    </>
  );
}
