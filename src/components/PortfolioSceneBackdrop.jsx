export default function PortfolioSceneBackdrop({ sceneCategories, activeCategoryIndex }) {
  return (
    <div className="portfolio-scene__stack" aria-hidden="true">
      {sceneCategories.map((category, index) => (
        <div
          key={category.id}
          className={`portfolio-scene__layer ${index === activeCategoryIndex ? "portfolio-scene__layer--active" : ""}`}
          style={{
            backgroundImage: `url(${category.background})`,
            opacity: index === activeCategoryIndex ? 1 : 0,
          }}
        />
      ))}
      <div className="portfolio-scene__glow" />
      <div className="portfolio-scene__shade" />
    </div>
  );
}
