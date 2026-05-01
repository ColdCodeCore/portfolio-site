export default function PortfolioOrbField({ activeCategory, onWorkSelect }) {
  return (
    <div className="portfolio-orb-field">
      {activeCategory.works.map((work) => (
        <button
          key={work.id}
          type="button"
          className="portfolio-orb-field__button"
          style={{
            left: `calc(${work.left} - ${work.size / 2}px)`,
            top: `calc(${work.top} - ${work.size / 2}px)`,
            width: `${work.size}px`,
            height: `${work.size}px`,
            animationDelay: work.delay,
          }}
          onClick={(event) => {
            event.stopPropagation();
            onWorkSelect(work);
          }}
          aria-label={`打開作品：${work.title}`}
        >
          <img className="portfolio-orb-field__image" src={activeCategory.orb} alt="" />
        </button>
      ))}
    </div>
  );
}
