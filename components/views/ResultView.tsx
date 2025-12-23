import { useEffect, useState } from "react";
import { Download, RefreshCcw, ArrowLeft } from "lucide-react";
import { generateImage } from "@/lib/gemini";
import Image from "next/image";
import { supabase } from "@/lib/supabaseClient";

interface ResultViewProps {
  logoUrl: string;
  themeId: string;
  onReset: () => void;
}

export default function ResultView({
  logoUrl,
  themeId,
  onReset,
}: ResultViewProps) {
  const [downloading, setDownloading] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchImage = async () => {
      setLoading(true);
      setError(null);
      try {
        let imageBase64 = undefined;
        if (logoUrl) {
          try {
            const response = await fetch(logoUrl);
            const blob = await response.blob();
            const reader = new FileReader();
            imageBase64 = await new Promise<string>((resolve) => {
              reader.onloadend = () => {
                const result = reader.result as string;
                // Get only the base64 part
                const base64String = result.split(",")[1];
                resolve(base64String);
              };
              reader.readAsDataURL(blob);
            });
          } catch (e) {
            console.error("Failed to convert image to base64", e);
          }
        }

        const prompt = `Create a festive logo design for the occasion: ${themeId}. High quality, minimal, vector style.`;
        const result = await generateImage(prompt, imageBase64);

        if (result.success) {
          if (result.filename) {
            console.log("name: ", result.filename);
            // setGeneratedImage(result.imageUrl);
            const generatedImagePublicUrl = supabase.storage
              .from("generated-images")
              .getPublicUrl(result.filename);
            console.log("public url: ", generatedImagePublicUrl);
            setGeneratedImage(generatedImagePublicUrl.data.publicUrl);
          } else if (result.image_base64) {
            setGeneratedImage(
              `data:${result.mime_type};base64,${result.image_base64}`
            );
          }
        } else {
          setError(result.error || "Failed to generate image.");
        }
      } catch (err) {
        setError("An unexpected error occurred.");
      } finally {
        setLoading(false);
      }
    };

    if (themeId) {
      fetchImage();
    }
  }, [themeId, logoUrl]);

  const handleDownload = () => {
    setDownloading(true);
    // Simulate download delay
    setTimeout(() => {
      setDownloading(false);
      alert("This is a demo. In the real app, this would download a GIF!");
    }, 1500);
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-xl mx-auto p-6 space-y-8 animate-in fade-in zoom-in duration-300">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl">
          Your Animated Logo
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400">
          {loading
            ? `Generating ${themeId.replace("-", " ")} design...`
            : `Ready to share for ${themeId.replace("-", " ")}.`}
        </p>
      </div>

      {/* Animation Container */}
      <div className="relative w-full aspect-square max-w-sm bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden shadow-2xl flex items-center justify-center user-select-none">
        {loading ? (
          <div className="flex flex-col items-center justify-center space-y-4">
            <RefreshCcw className="w-8 h-8 animate-spin text-zinc-400" />
            <p className="text-sm text-zinc-500">
              Creating magic with Gemini...
            </p>
          </div>
        ) : error ? (
          <div className="text-red-500 text-center p-4">
            <p>Error: {error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-2 text-sm underline"
            >
              Try Again
            </button>
          </div>
        ) : (
          <>
            {/* Theme Effects Overlay */}
            <div
              className={`absolute inset-0 pointer-events-none z-10 overflow-hidden`}
            >
              {/* Snow Effect for Christmas */}
              {themeId === "christmas" && (
                <>
                  <div
                    className="animate-snow-fall absolute -top-4 left-1/4 w-2 h-2 bg-white rounded-full opacity-80 decoration-clone"
                    style={{ animationDuration: "3s", animationDelay: "0s" }}
                  ></div>
                  <div
                    className="animate-snow-fall absolute -top-4 left-1/2 w-3 h-3 bg-white rounded-full opacity-60"
                    style={{ animationDuration: "4s", animationDelay: "1s" }}
                  ></div>
                  {/* Add more snow particles if needed */}
                </>
              )}

              {/* General Pulse for other themes */}
              {themeId !== "christmas" && (
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent animate-pulse opacity-20"></div>
              )}
            </div>

            {/* Generated Image or Original Logo */}
            <div
              className={`relative z-0 transition-all duration-1000 ${
                themeId === "christmas"
                  ? "animate-bounce-gentle"
                  : "animate-pulse"
              }`}
            >
              <Image
                src={generatedImage || logoUrl}
                alt="Generated logo"
                width={300}
                height={300}
                unoptimized
                className="max-w-[300px] max-h-[300px] object-contain drop-shadow-xl"
              />
            </div>
          </>
        )}
      </div>

      <div className="flex flex-col w-full gap-3 sm:flex-row">
        <button
          onClick={onReset}
          className="flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-full border border-zinc-200 dark:border-zinc-800 font-medium hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Start Over
        </button>
        <button
          onClick={handleDownload}
          disabled={downloading || loading || !!error}
          className="flex-[2] flex items-center justify-center gap-2 py-3 px-6 rounded-full bg-black dark:bg-white text-white dark:text-black font-semibold hover:opacity-90 shadow-lg transition-all disabled:opacity-50"
        >
          {downloading ? (
            <RefreshCcw className="w-4 h-4 animate-spin" />
          ) : (
            <Download className="w-4 h-4" />
          )}
          {downloading ? "Downloading..." : "Download Image"}
        </button>
      </div>
    </div>
  );
}
