import { useLanguage } from '../context/LanguageContext';
import SpecialtyPageLayout, { DetailSection } from '../components/SpecialtyPageLayout';
import InfoGrid from '../components/InfoGrid';
import ProjectShowcase from '../components/project/ProjectShowcase';
import { projectsByCategory } from '../data/projects';

const CORE_LOOPS = [
  {
    title: { tr: 'Adım takibi', en: 'Step tracking' },
    desc: {
      tr: 'Günlük yürüyüşü oyun içinde görünen bir ilerlemeye dönüştürür.',
      en: 'Turns daily walking into visible progress inside the game.',
    },
  },
  {
    title: { tr: 'Su takibi', en: 'Water tracking' },
    desc: {
      tr: 'Su içme alışkanlığını evcil hayvanın bakım döngüsüne bağlar.',
      en: 'Ties the habit of drinking water to the pet care loop.',
    },
  },
  {
    title: { tr: 'Piksel kedi', en: 'Pixel cat' },
    desc: {
      tr: 'Adımlarla beslenen, kullanıcı hareket ettikçe büyüyen animasyonlu evcil hayvan.',
      en: 'An animated pet that is fed by steps and grows as the user moves.',
    },
  },
];

const AndroidPage = () => {
  const { isTurkish } = useLanguage();
  const projects = projectsByCategory('Android');

  return (
    <SpecialtyPageLayout
      routePath="/android"
      kicker="~/android"
      title={isTurkish ? 'Android geliştirme' : 'Android development'}
      subtitle={
        isTurkish
          ? 'Kotlin ve Jetpack Compose ile native uygulama geliştiriyorum. WalkKittie, Google Play’de yayında.'
          : 'I build native apps with Kotlin and Jetpack Compose. WalkKittie is live on Google Play.'
      }
    >
      <div className="space-y-6">
        {projects.map((project, index) => (
          <ProjectShowcase key={project.id} project={project} eager={index === 0} />
        ))}
      </div>

      <DetailSection
        id="android-features"
        title={isTurkish ? 'WalkKittie nasıl çalışıyor?' : 'How WalkKittie works'}
        lead={
          isTurkish
            ? 'Üç akış tek bir günlük rutinde birleşiyor.'
            : 'Three loops come together in one daily routine.'
        }
      >
        <InfoGrid items={CORE_LOOPS} />
      </DetailSection>
    </SpecialtyPageLayout>
  );
};

export default AndroidPage;
