import { useLanguage } from '../context/LanguageContext';

export default function LoadingSpinner() {
  const { isTurkish } = useLanguage();
  return (
    <div role="status" className="flex min-h-[70vh] flex-col items-center justify-center gap-5">
      <div className="relative grid h-16 w-16 place-items-center">
        <span className="absolute inset-0 rounded-full border-2 border-line/10 border-t-accent motion-safe:animate-spin" />
        <img src="/favicon.svg" width="30" height="26" alt="" />
      </div>
      <p className="text-sm font-medium text-muted">{isTurkish ? 'Yükleniyor…' : 'Loading…'}</p>
    </div>
  );
}
