import { Link } from 'react-router-dom';
import { HiArrowLeft } from 'react-icons/hi';
import { useLanguage } from '../../context/LanguageContext';
import { UI_COPY, pick } from '../../data/projects';

// Sayfa başındaki geri bağlantısı. `label` verilirse varsayılan "Ana sayfaya dön" metni yerine geçer.
const PageBackButton = ({ to = '/', label }) => {
  const { isTurkish } = useLanguage();

  return (
    <Link
      to={to}
      className="group inline-flex min-h-[2.75rem] items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-accent"
    >
      <HiArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
      {label ?? pick(UI_COPY.backHome, isTurkish)}
    </Link>
  );
};

export default PageBackButton;
