import { useLanguage } from '../context/LanguageContext';
import { pick } from '../data/projects';

// Metindeki `ters tırnaklı` parçaları satır içi kod olarak gösterir.
export const withInlineCode = (text) =>
  text.split(/`([^`]+)`/).map((part, index) =>
    index % 2 === 1 ? (
      <code key={index} className="rounded bg-surface2 px-1.5 py-0.5 font-mono text-[0.85em] text-fg">
        {part}
      </code>
    ) : (
      part
    ),
  );

/** Başlık + kısa açıklama listesi. `note` başlığın yanındaki küçük etiket (ör. seviye). */
const InfoGrid = ({ items, columns = 3 }) => {
  const { isTurkish } = useLanguage();

  return (
    <ul className={`info-grid ${columns === 2 ? 'info-grid-2' : ''}`}>
      {items.map((item) => (
        <li key={item.title.en}>
          <h3>
            {pick(item.title, isTurkish)}
            {item.note && <span className="info-note">{pick(item.note, isTurkish)}</span>}
          </h3>
          <p>{withInlineCode(pick(item.desc, isTurkish))}</p>
        </li>
      ))}
    </ul>
  );
};

/** Numaralı, ince çizgilerle ayrılmış liste. */
export const NumberedList = ({ items }) => (
  <ol className="numbered-list">
    {items.map((item) => (
      <li key={item}>
        <span>{withInlineCode(item)}</span>
      </li>
    ))}
  </ol>
);

export default InfoGrid;
