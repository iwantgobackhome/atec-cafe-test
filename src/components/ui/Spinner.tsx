export default function Spinner({ className = "" }: { className?: string }) {
  return (
    <div
      className={`inline-block w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin ${className}`}
    />
  );
}
