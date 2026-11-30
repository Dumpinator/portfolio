import { portfolioCopy, type Language } from "../content";

type LanguageToggleProps = {
  language: Language;
  onChange: (language: Language) => void;
};

export default function LanguageToggle({ language, onChange }: LanguageToggleProps) {
  const target = language === "en" ? "fr" : "en";
  const label = portfolioCopy[language].languageAction;

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={() => onChange(target)}
      className="absolute right-0 top-0 flex min-h-10 items-center gap-1.5 rounded-md px-2 text-xs font-semibold text-(--text-muted) hover:text-(--accent) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 60 40"
        className="h-auto w-5 rounded-[2px] ring-1 ring-(--text-muted)"
      >
        {target === "fr" ? (
          <>
            <path fill="#fff" d="M0 0h60v40H0z" />
            <path fill="#002395" d="M0 0h20v40H0z" />
            <path fill="#ED2939" d="M40 0h20v40H40z" />
          </>
        ) : (
          <>
            <path fill="#012169" d="M0 0h60v40H0z" />
            <path stroke="#fff" strokeWidth="8" d="M0 0l60 40M60 0 0 40" />
            <path
              stroke="#C8102E"
              strokeWidth="2.5"
              d="M0 1.5l30 20M60 38.5l-30-20M60 1.5l-30 20M0 38.5l30-20"
            />
            <path stroke="#fff" strokeWidth="13" d="M30 0v40M0 20h60" />
            <path stroke="#C8102E" strokeWidth="8" d="M30 0v40M0 20h60" />
          </>
        )}
      </svg>
      <span aria-hidden="true">{target.toUpperCase()}</span>
    </button>
  );
}
