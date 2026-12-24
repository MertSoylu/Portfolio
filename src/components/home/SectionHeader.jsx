import Reveal from '../ui/Reveal';

// `id` verilirse başlık, bölümün aria-labelledby hedefi olur.
const SectionHeader = ({ id, kicker, title, lead, aside, className = 'mb-8 sm:mb-10' }) => (
  <Reveal className={className}>
    <div className="grid items-end gap-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12">
      <div className="min-w-0">
        {kicker && <p className="kicker mb-2">{kicker}</p>}
        <h2 id={id} className="section-title max-w-3xl">
          {title}
        </h2>
        {lead && <p className="section-subtitle mt-3 max-w-2xl">{lead}</p>}
      </div>
      {aside && <div className="min-w-0 lg:pb-1">{aside}</div>}
    </div>
  </Reveal>
);

export default SectionHeader;
