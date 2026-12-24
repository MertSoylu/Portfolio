import { Link } from 'react-router-dom';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';
import PageMeta from '../components/PageMeta';
import { SPECIALTIES } from '../utils/constants';
import { pick } from '../data/projects';

const NotFoundPage = () => {
  const { isTurkish } = useLanguage();

  return (
    <div className="detail-shell container-wide flex min-h-screen flex-col justify-center">
      <PageMeta route="/404" />
      <div className="detail-heading mb-8">
        <p className="kicker">404</p>
        <h1>{isTurkish ? 'Sayfa bulunamadı' : 'Page not found'}</h1>
        <p className="section-subtitle mt-4 max-w-2xl">
          {isTurkish
            ? 'Aradığınız sayfa yok ya da taşınmış olabilir.'
            : 'The page you are looking for does not exist or may have moved.'}
        </p>
      </div>

      <div className="flex flex-wrap gap-2.5">
        <Link to="/#projects" className="btn-primary">
          {isTurkish ? 'Projelere git' : 'Go to projects'} <FiArrowRight aria-hidden="true" />
        </Link>
        <Link to="/" className="btn-secondary">
          <FiArrowLeft aria-hidden="true" /> {isTurkish ? 'Ana sayfa' : 'Home'}
        </Link>
      </div>

      <nav className="filter-row mt-10" aria-label={isTurkish ? 'Çalışma alanları' : 'Specialties'}>
        {SPECIALTIES.map(({ to, label }) => (
          <Link key={to} to={to}>
            {pick(label, isTurkish)}
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default NotFoundPage;
