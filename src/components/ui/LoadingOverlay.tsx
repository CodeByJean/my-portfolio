import { useLoading } from "@/hooks/useLoading";

export function LoadingOverlay() {
  const isLoading = useLoading();

  return (
    <div className={`loading-overlay ${isLoading ? "visible" : ""}`}>
      <div className="loading-spinner" />
    </div>
  );
}
