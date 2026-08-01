export default function Loader() {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="w-10 h-10 border-4 border-coffee/20 dark:border-darktext-light/20 border-t-coffee dark:border-t-gold rounded-full animate-spin"></div>
      <p className="text-ink-light dark:text-darktext-light mt-3 text-sm">Loading books...</p>
    </div>
  );
}