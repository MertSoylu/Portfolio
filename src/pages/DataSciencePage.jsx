import { useLanguage } from '../context/LanguageContext';
import SpecialtyPageLayout, { DetailSection } from '../components/SpecialtyPageLayout';
import InfoGrid, { NumberedList } from '../components/InfoGrid';
import { pick } from '../data/projects';

const LEARNING_AREAS = [
  {
    title: { tr: 'Veri analizi', en: 'Data analysis' },
    note: { tr: 'Gelişiyor', en: 'Developing' },
    desc: {
      tr: 'Pandas ve NumPy ile veri temizleme, keşifsel analiz ve görselleştirme.',
      en: 'Cleaning, exploratory analysis and visualization with Pandas and NumPy.',
    },
  },
  {
    title: { tr: 'Makine öğrenmesi', en: 'Machine learning' },
    note: { tr: 'Temel', en: 'Foundations' },
    desc: {
      tr: 'Baseline model kurma, özellik mühendisliği ve değerlendirme metrikleri.',
      en: 'Baseline models, feature engineering and evaluation metrics.',
    },
  },
  {
    title: { tr: 'Derin öğrenme', en: 'Deep learning' },
    note: { tr: 'Başlangıç', en: 'Early' },
    desc: {
      tr: 'Sinir ağı temelleri, eğitim akışı ve küçük ölçekli deneyler.',
      en: 'Neural network basics, the training loop and small-scale experiments.',
    },
  },
];

const NEXT_OUTPUTS = {
  tr: [
    'Açık bir veri seti üzerinde keşifsel veri analizi (EDA)',
    'Scikit-learn ile temel bir sınıflandırma modeli',
    'Küçük bir CNN ile görüntü sınıflandırma denemesi',
    'Model sonuçlarını herkesin okuyabileceği bir rapora dönüştürmek',
  ],
  en: [
    'Exploratory data analysis (EDA) on an open dataset',
    'A baseline classification model with Scikit-learn',
    'An image classification experiment with a small CNN',
    'Turning model results into a report anyone can read',
  ],
};

const DataSciencePage = () => {
  const { isTurkish } = useLanguage();
  const t = (value) => pick(value, isTurkish);

  return (
    <SpecialtyPageLayout
      routePath="/data-science"
      kicker={t({ tr: '~/veri-bilimi', en: '~/data-science' })}
      title={t({ tr: 'Veri bilimi', en: 'Data science' })}
      subtitle={t({
        tr: 'Bu alanda henüz yayınladığım bir ürün yok; temelleri küçük deneylerle öğreniyorum. Nerede olduğumu ve sırada ne olduğunu burada görebilirsiniz.',
        en: 'I have not published a product in this area yet; I am learning the fundamentals through small experiments. This page shows where I am and what comes next.',
      })}
    >
      <DetailSection id="learning-areas" title={t({ tr: 'Öğrendiklerim', en: 'What I am learning' })}>
        <InfoGrid items={LEARNING_AREAS} />
      </DetailSection>

      <DetailSection id="next-outputs" title={t({ tr: 'Sırada ne var?', en: 'What comes next' })}>
        <NumberedList items={t(NEXT_OUTPUTS)} />
      </DetailSection>
    </SpecialtyPageLayout>
  );
};

export default DataSciencePage;
