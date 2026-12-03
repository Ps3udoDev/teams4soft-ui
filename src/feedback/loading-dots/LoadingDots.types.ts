import type * as React from "react";

export interface LoadingDotsProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  /** Omite clases visuales por defecto manteniendo el marcado y los atributos `data-*`. */
  unstyled?: boolean;
}
