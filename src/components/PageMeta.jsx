import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../context/LanguageContext';
import { SEO_META } from '../utils/constants';

const PageMeta = ({ route }) => {
  const { isTurkish } = useLanguage();
  const meta = SEO_META[route] || SEO_META['/'];
  const lang = isTurkish ? meta.tr : meta.en;
  const [locale, otherLocale] = isTurkish ? ['tr_TR', 'en_US'] : ['en_US', 'tr_TR'];

  return (
    <Helmet>
      <html lang={isTurkish ? 'tr' : 'en'} />
      <title>{lang.title}</title>
      <meta name="description" content={lang.description} />
      <meta name="robots" content={meta.robots ?? 'index, follow'} />
      <link rel="canonical" href={meta.canonical} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={meta.canonical} />
      <meta property="og:title" content={lang.title} />
      <meta property="og:description" content={lang.description} />
      <meta property="og:image" content={meta.ogImage} />
      <meta property="og:locale" content={locale} />
      <meta property="og:locale:alternate" content={otherLocale} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={lang.title} />
      <meta name="twitter:description" content={lang.description} />
      <meta name="twitter:image" content={meta.ogImage} />
    </Helmet>
  );
};

export default PageMeta;
