import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LoadingOverlay } from "../loading-overlay/LoadingOverlay";
import { LoadingDots } from "./LoadingDots";

describe("LoadingDots", () => {
  it("es decorativo y no altera el texto anunciado por el status", () => {
    render(<LoadingOverlay open message={<>Generando reporte<LoadingDots /></>} />);
    const dots = document.querySelector('[data-slot="loading-dots"]');
    expect(dots).toHaveAttribute("aria-hidden", "true");
    expect(dots?.querySelectorAll('[data-slot="dot"]')).toHaveLength(3);
    expect(screen.getByRole("status")).toHaveTextContent("Generando reporte...");
  });

  it("anima cada punto con retraso escalonado solo con motion-safe", () => {
    render(<LoadingDots />);
    const dots = document.querySelectorAll('[data-slot="dot"]');
    dots.forEach((dot) => expect(dot).toHaveClass("motion-safe:animate-ui-dot-fade"));
    expect(dots[1]).toHaveClass("[animation-delay:165ms]");
    expect(dots[2]).toHaveClass("[animation-delay:330ms]");
  });

  it("unstyled quita las clases visuales", () => {
    render(<LoadingDots unstyled />);
    document.querySelectorAll('[data-slot="dot"]').forEach((dot) => expect(dot).not.toHaveClass("motion-safe:animate-ui-dot-fade"));
  });
});
