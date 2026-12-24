import { Link } from 'react-router-dom';
import { FiArrowRight, FiDownload } from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';
import { CV_LABEL, CV_PATH } from '../utils/constants';
import { pick } from '../data/projects';

/** İç sayfaların sonundaki staj satırı: ana sayfaya uğramadan gelen ziyaretçi de iletişime ulaşsın. */
const InternshipCta = () => {
  const { isTurkish: tr } = useLanguage();

  return (
    <aside
      className="card feature-panel detail-section flex flex-col gap-5 p-5 sm:p-7 lg:flex-row lg:items-center lg:justify-between"
      aria-label={tr ? 'Staj' : 'Internship'}
    >
      <div>
        <p className="text-xl font-bold tracking-tight">
          {tr ? '1 aylık zorunlu staj arıyorum' : 'Looking for a 1-month internship'}
        </p>
        <p className="mt-1.5 text-muted">
          {tr
            ? 'Gerçek bir ekipte, yazılım ve yapay zekâ projelerinde çalışmak istiyorum.'
            : 'I want to work in a real team, on software and AI projects.'}
        </p>
      </div>
      <div className="flex shrink-0 flex-wrap gap-2.5">
        <Link to="/#contact" className="btn-primary">
          {tr ? 'İletişime geç' : 'Get in touch'} <FiArrowRight aria-hidden="true" />
        </Link>
        <a href={CV_PATH} download className="btn-secondary">
          <FiDownload aria-hidden="true" />
          {pick(CV_LABEL, tr)}
        </a>
      </div>
    </aside>
  );
};

export default InternshipCta;
