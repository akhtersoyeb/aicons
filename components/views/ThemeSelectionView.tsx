import { Check } from "lucide-react";

interface ThemeSelectionViewProps {
  onNext: (themeId: string) => void;
  onBack: () => void;
}

const THEMES = [
  {
    id: "christmas",
    title: "Christmas",
    description: "Add generic snow fall and holiday vibes.",
    previewColor: "bg-red-500",
  },
  {
    id: "new-year",
    title: "New Year",
    description: "Fireworks and celebration sparkles.",
    previewColor: "bg-indigo-600",
  },
  {
    id: "diwali",
    title: "Diwali",
    description: "Bright lamps and lights.",
    previewColor: "bg-orange-500",
  },
  {
    id: "thanksgiving",
    title: "Thanksgiving",
    description: "Autumn leaves and warm colors.",
    previewColor: "bg-amber-700",
  },
];

export default function ThemeSelectionView({
  onNext,
  onBack,
}: ThemeSelectionViewProps) {
  return (
    <div className="flex flex-col items-center w-full max-w-4xl mx-auto p-6 space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
          Choose a Theme
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400">
          Select a festival theme to animate your logo.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 w-full">
        {THEMES.map((theme) => (
          <button
            key={theme.id}
            onClick={() => onNext(theme.id)}
            className="group relative flex flex-col items-start p-6 space-y-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl hover:border-zinc-400 dark:hover:border-zinc-600 transition-all text-left shadow-sm hover:shadow-md"
          >
            <div
              className={`w-full h-32 rounded-lg ${theme.previewColor} opacity-80 group-hover:opacity-100 transition-opacity`}
            />
            <div>
              <h3 className="text-xl font-bold">{theme.title}</h3>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-1">
                {theme.description}
              </p>
            </div>
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity bg-white dark:bg-black rounded-full p-1 shadow-sm">
              <Check className="w-4 h-4" />
            </div>
          </button>
        ))}
      </div>

      <div className="w-full flex justify-start">
        <button
          onClick={onBack}
          className="text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 underline"
        >
          Back to Upload
        </button>
      </div>
    </div>
  );
}
