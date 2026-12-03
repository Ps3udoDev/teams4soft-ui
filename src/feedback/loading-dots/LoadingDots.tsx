import * as React from "react";
import { cn } from "../../lib";
import type { LoadingDotsProps } from "./LoadingDots.types";

const dotClassName = "motion-safe:animate-ui-dot-fade";
const delayClassName = ["", "[animation-delay:165ms]", "[animation-delay:330ms]"];

/**
 * Tres puntos suspensivos que se encienden en secuencia, para colocar tras un
 * texto de carga: `<LoadingOverlay message={<>Generando reporte<LoadingDots /></>} />`.
 *
 * Es decorativo (`aria-hidden="true"`): el texto que acompaña lo anuncia el
 * `role="status"` del contenedor. Con `prefers-reduced-motion` quedan fijos.
 */
export const LoadingDots = React.forwardRef<HTMLSpanElement, LoadingDotsProps>(
  function LoadingDots({ unstyled = false, className, ...rest }, ref) {
    return (
      <span
        ref={ref}
        aria-hidden="true"
        data-slot="loading-dots"
        className={cn(!unstyled && "inline-flex", className)}
        {...rest}
      >
        {delayClassName.map((delay, i) => (
          <span key={i} data-slot="dot" className={cn(!unstyled && dotClassName, !unstyled && delay)}>.</span>
        ))}
      </span>
    );
  },
);

LoadingDots.displayName = "LoadingDots";
