export default function PortfolioWorkModal({ activeCategory, selectedWork, onCloseModal }) {
  if (!selectedWork) {
    return null;
  }

  return (
    <div className="portfolio-modal" onClick={onCloseModal}>
      <div className="portfolio-modal__card" onClick={(event) => event.stopPropagation()}>
        <button
          type="button"
          className="portfolio-modal__close"
          onClick={onCloseModal}
          aria-label={`關閉作品：${selectedWork.title}`}
        />

        <div
          className="portfolio-modal__viewport"
          style={{
            backgroundImage: `url(${activeCategory.background})`,
            "--modal-accent": activeCategory.accent,
          }}
        >
          <div className="portfolio-modal__orb" aria-hidden="true">
            <img src={activeCategory.orb} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
}
