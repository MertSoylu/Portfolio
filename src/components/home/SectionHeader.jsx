import Reveal from '../ui/Reveal';

const SectionHeader = ({ kicker, title, lead, aside, className = '' }) => (
  <Reveal className={`mb-8 sm:mb-10 ${className}`}>
    <div className="grid items-end gap-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12">
      <div className="min-w-0">
        {kicker && <p className="mb-2 font-mono text-sm font-semibold text-accent">{kicker}</p>}
        <h2 className="section-title max-w-3xl">{title}</h2>
        {lead && <p className="section-subtitle mt-3 max-w-2xl">{lead}</p>}
      </div>
      {aside && <div className="min-w-0 lg:pb-1">{aside}</div>}
    </div>
  </Reveal>
);

export default SectionHeader;
