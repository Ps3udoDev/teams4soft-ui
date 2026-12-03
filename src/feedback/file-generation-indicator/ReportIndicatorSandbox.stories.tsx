import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { FileGenerationIndicator } from "./FileGenerationIndicator";
import type { FileGenerationFormat } from "./FileGenerationIndicator.types";

// shortcut: story-only CSS for comparing motion proposals; the chosen one moves into FileGenerationIndicator and this file is deleted.
const sandboxCss = `
@media (prefers-reduced-motion: no-preference) {
  .rs-bounce { animation: rs-bounce var(--rs-speed) cubic-bezier(.3,0,.3,1) infinite; transform-origin: 50% 100%; }
  .rs-shadow { animation: rs-shadow var(--rs-speed) cubic-bezier(.3,0,.3,1) infinite; }
  .rs-float { animation: rs-float calc(var(--rs-speed) * 2) ease-in-out infinite; }
  .rs-write svg g > * { stroke-dasharray: 40; animation: rs-write calc(var(--rs-speed) * 2) ease-in-out infinite; }
  .rs-write svg g > *:nth-child(2) { animation-delay: calc(var(--rs-speed) * .15); }
  .rs-write svg g > *:nth-child(3) { animation-delay: calc(var(--rs-speed) * .3); }
  .rs-write svg g > *:nth-child(4) { animation-delay: calc(var(--rs-speed) * .45); }
  .rs-dot { animation: rs-dot var(--rs-speed) ease-in-out infinite; }
  .rs-dot:nth-child(2) { animation-delay: calc(var(--rs-speed) * .15); }
  .rs-dot:nth-child(3) { animation-delay: calc(var(--rs-speed) * .3); }
  .rs-fade .rs-dot { animation-name: rs-dot-fade; }
}
@keyframes rs-bounce {
  0%, 100% { transform: translateY(0) scale(1.08, .9); }
  12% { transform: translateY(-2px) scale(.94, 1.06); }
  50% { transform: translateY(-18px) scale(1, 1); }
  88% { transform: translateY(-2px) scale(.97, 1.03); }
}
@keyframes rs-shadow {
  0%, 100% { transform: scaleX(1); opacity: .28; }
  50% { transform: scaleX(.55); opacity: .1; }
}
@keyframes rs-float {
  0%, 100% { transform: translateY(0) rotate(-2deg); }
  50% { transform: translateY(-6px) rotate(2deg); }
}
@keyframes rs-write {
  0% { stroke-dashoffset: 40; }
  45%, 80% { stroke-dashoffset: 0; }
  100% { stroke-dashoffset: -40; }
}
@keyframes rs-dot {
  0%, 60%, 100% { transform: translateY(0); opacity: .35; }
  30% { transform: translateY(-4px); opacity: 1; }
}
@keyframes rs-dot-fade {
  0%, 100% { opacity: .15; }
  40% { opacity: 1; }
}
`;

type Variant = "rebote" | "escritura" | "ciclo";
type SandboxArgs = { format: FileGenerationFormat; label: string; speed: number; spinner: boolean };

const cycle: FileGenerationFormat[] = ["docx", "xlsx", "pdf"];

function Dots({ fade }: { fade?: boolean }) {
  return (
    <span className={fade ? "rs-fade inline-flex" : "inline-flex"} aria-hidden="true">
      <span className="rs-dot inline-block">.</span>
      <span className="rs-dot inline-block">.</span>
      <span className="rs-dot inline-block">.</span>
    </span>
  );
}

function ReportIndicator({ variant, format, label, speed, spinner }: SandboxArgs & { variant: Variant }) {
  const [step, setStep] = React.useState(0);
  const shown = variant === "ciclo" ? cycle[step % cycle.length]! : format;
  const bounces = variant !== "escritura";
  return (
    <div
      role="status"
      className="flex flex-col items-center gap-3 text-ui-foreground"
      style={{ "--rs-speed": `${speed}s` } as React.CSSProperties}
    >
      <div className="relative flex h-24 w-20 flex-col items-center justify-end">
        <div
          className={bounces ? "rs-bounce" : "rs-float rs-write"}
          onAnimationIteration={variant === "ciclo" ? () => setStep((s) => s + 1) : undefined}
        >
          <FileGenerationIndicator
            format={shown}
            className={spinner ? undefined : "[&>[data-slot=spinner-badge]]:hidden"}
          />
        </div>
        <span
          className={bounces ? "rs-shadow mt-1 h-1.5 w-10 rounded-full bg-ui-foreground" : "mt-1 h-1.5 w-10 rounded-full bg-ui-foreground opacity-15"}
          aria-hidden="true"
        />
      </div>
      <p className="text-sm font-medium">
        {label}
        <Dots fade={variant === "escritura"} />
      </p>
    </div>
  );
}

const meta: Meta<SandboxArgs> = {
  title: "Feedback/Sandbox reporte",
  args: { format: "xlsx", label: "Generando reporte", speed: 1.1, spinner: false },
  argTypes: {
    format: { control: "inline-radio", options: ["xlsx", "docx", "pdf", "file"] },
    speed: { control: { type: "range", min: 0.6, max: 2, step: 0.1 }, description: "Segundos por rebote" },
    spinner: { control: "boolean", description: "Muestra el spinner pequeño del indicador actual" },
  },
  decorators: [(Story) => <><style>{sandboxCss}</style><Story /></>],
};
export default meta;

type Story = StoryObj<SandboxArgs>;

const card = "flex flex-col items-center gap-4 rounded-(--radius-ui-md) border border-ui-border bg-ui-background p-6";
const caption = "text-xs text-ui-muted";

export const Comparar: Story = {
  render: (args) => (
    <div className="grid gap-4 sm:grid-cols-3">
      <div className={card}><ReportIndicator variant="rebote" {...args} /><span className={caption}>A · Rebote</span></div>
      <div className={card}><ReportIndicator variant="escritura" {...args} /><span className={caption}>B · Escritura</span></div>
      <div className={card}><ReportIndicator variant="ciclo" {...args} /><span className={caption}>C · Ciclo de formatos</span></div>
    </div>
  ),
};

export const PorFormato: Story = {
  render: (args) => (
    <div className="grid gap-4 sm:grid-cols-3">
      {(["docx", "xlsx", "pdf"] as const).map((format) => (
        <div key={format} className={card}>
          <ReportIndicator variant="rebote" {...args} format={format} />
        </div>
      ))}
    </div>
  ),
};

export const EnContexto: Story = {
  render: (args) => (
    <div className="relative h-72 overflow-hidden rounded-(--radius-ui-md) border border-ui-border bg-ui-background">
      <div className="grid gap-2 p-4 opacity-40" aria-hidden="true">
        {Array.from({ length: 8 }, (_, i) => <div key={i} className="h-6 rounded bg-ui-foreground/10" />)}
      </div>
      <div className="absolute inset-0 grid place-items-center bg-ui-background/70 backdrop-blur-[2px]">
        <ReportIndicator variant="rebote" {...args} />
      </div>
    </div>
  ),
};
