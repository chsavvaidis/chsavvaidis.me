import type { ReactNode } from "react";

export type PromptStatus = "idle" | "ok" | "error";

const arrowColor: Record<PromptStatus, string> = {
  idle: "text-slate-300",
  ok: "text-green-500",
  error: "text-red-500",
};

/** The "→ ~" prompt followed by the command text or the live input. */
export function PromptRow({ status, children }: { status: PromptStatus; children?: ReactNode }) {
  return (
    <div className="prompt">
      <ArrowIcon className={arrowColor[status]} />
      <span className="text-blue-300">~</span>
      {children}
    </div>
  );
}

function ArrowIcon({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="15"
      height="15"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M1.5 8h12M10 4.5 13.5 8 10 11.5" />
    </svg>
  );
}
