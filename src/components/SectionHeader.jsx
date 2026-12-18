import './SectionHeader.css';

export default function SectionHeader({ eyebrow, heading, subtitle, id }) {
  return (
    <header className="section-header">
      <p className="section-header__eyebrow">{eyebrow}</p>
      <h2 id={id} className="section-header__heading">
        {heading}
      </h2>
      {subtitle && <p className="section-header__subtitle">{subtitle}</p>}
    </header>
  );
}
