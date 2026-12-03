// Los componentes de feedback se exportan aquí a medida que se implementan.
// Ver docs/superpowers/specs/2026-08-02-fase-3a-feedback-design.md.
export { LoadingOverlay } from "./loading-overlay/LoadingOverlay";
export { LoadingProvider } from "./loading/LoadingProvider";
export { loading } from "./loading/loading-global";
export type {
  LoadingApi,
  LoadingOptions,
  LoadingProviderProps,
  LoadingStore,
  LoadingStoreState,
} from "./loading/Loading.types";
export { Progress } from "./progress/Progress";
export { Skeleton } from "./skeleton/Skeleton";
export { Spinner } from "./spinner/Spinner";
export { ToastProvider } from "./toast/ToastProvider";
export { ToastViewport } from "./toast/ToastViewport";
export { useToast } from "./toast/useToast";
export { toast } from "./toast/toast-global";
export type {
  LoadingOverlayProps,
  LoadingOverlayClassNames,
} from "./loading-overlay/LoadingOverlay.types";
export type {
  ProgressProps,
  ProgressClassNames,
  ProgressTone,
  ProgressSize,
} from "./progress/Progress.types";
export type {
  SkeletonProps,
  SkeletonShape,
  SkeletonAnimation,
} from "./skeleton/Skeleton.types";
export type { SpinnerProps, SpinnerSize } from "./spinner/Spinner.types";
export type {
  ToastTone,
  ToastPosition,
  ToastAction,
  ToastOptions,
  ToastApi,
  ToastClassNames,
  ToastProviderProps,
  ToastStore,
  ToastStoreState,
  ToastStatus,
  ToastEntry,
} from "./toast/Toast.types";
export { StatusTag } from "./status-tag/StatusTag";
export type { StatusTagProps, StatusTagTone } from "./status-tag/StatusTag.types";
export { InlineMessage } from "./inline-message/InlineMessage";
export type { InlineMessageProps, InlineMessageTone } from "./inline-message/InlineMessage.types";
export { LoadingDots } from "./loading-dots/LoadingDots";
export type { LoadingDotsProps } from "./loading-dots/LoadingDots.types";
export { FileGenerationIndicator } from "./file-generation-indicator/FileGenerationIndicator";
export type {
  FileGenerationFormat,
  FileGenerationIndicatorProps,
  FileGenerationSize,
} from "./file-generation-indicator/FileGenerationIndicator.types";
