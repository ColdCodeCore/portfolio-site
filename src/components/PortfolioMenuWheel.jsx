import { portfolioHubIcons } from "../data/portfolioCategories";
import { buildVisibleWheelItems } from "../utils/wheelLayout";

export default function PortfolioMenuWheel({
  sceneCategories,
  activeCategoryIndex,
  isMenuOpen,
  onCategorySelect,
  onHubGestureStart,
  onHubGestureEnd,
  onWheelGestureStart,
  onWheelGestureEnd,
}) {
  const visibleWheelItems = buildVisibleWheelItems(sceneCategories, activeCategoryIndex);
  const wheelRadiusMultiplier = 1;
  const wheelRevealMultiplier = 0.25;
  const wheelHorizontalMultipliers = [-1.34, -0.74, 0, 0.74, 1.34];
  const wheelVerticalMultipliers = [-0.42, -0.56, -0.63, -0.56, -0.42];
  const nodeAnimationDelays = ["40ms", "150ms", "90ms", "220ms", "130ms"];
  const nodeStartOffsets = [
    { x: -42, y: 18, rotate: -6 },
    { x: -20, y: 28, rotate: -4 },
    { x: 0, y: 34, rotate: 0 },
    { x: 20, y: 28, rotate: 4 },
    { x: 42, y: 18, rotate: 6 },
  ];

  return (
    <div
      className="portfolio-menu"
      style={{
        "--portfolio-menu-radius-multiplier": wheelRadiusMultiplier,
        "--portfolio-menu-reveal-multiplier": wheelRevealMultiplier,
      }}
    >
      <div
        className={`portfolio-menu__wheel ${isMenuOpen ? "portfolio-menu__wheel--visible" : ""}`}
        onPointerDown={onWheelGestureStart}
        onPointerUp={onWheelGestureEnd}
      >
        {visibleWheelItems.map((category, index) => {
          return (
            <button
              key={category.id}
              type="button"
              className={`portfolio-menu__node ${category.originalIndex === activeCategoryIndex ? "portfolio-menu__node--active" : ""}`}
              style={{
                "--portfolio-menu-node-x": wheelHorizontalMultipliers[index],
                "--portfolio-menu-node-y": wheelVerticalMultipliers[index],
                "--portfolio-menu-node-delay": nodeAnimationDelays[index],
                "--portfolio-menu-node-start-x": `${nodeStartOffsets[index].x}px`,
                "--portfolio-menu-node-start-y": `${nodeStartOffsets[index].y}px`,
                "--portfolio-menu-node-start-rotate": `${nodeStartOffsets[index].rotate}deg`,
                zIndex: 40 - Math.abs(index - 2),
              }}
              onClick={() => onCategorySelect(category.originalIndex)}
              aria-label={`切換到${category.label}`}
            >
              <img className="portfolio-menu__node-image" src={category.menuIcon} alt="" />
              <span className="portfolio-menu__node-label">{category.label}</span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        className={`portfolio-menu__hub ${isMenuOpen ? "portfolio-menu__hub--open" : ""}`}
        onPointerDown={onHubGestureStart}
        onPointerUp={onHubGestureEnd}
        onClick={(event) => {
          event.preventDefault();
        }}
        aria-label={isMenuOpen ? "收合分類選單" : "打開分類選單"}
      >
        <span className="portfolio-menu__hub-glow" />
        <img className="portfolio-menu__hub-image portfolio-menu__hub-image--closed" src={portfolioHubIcons.closed} alt="" />
        <img className="portfolio-menu__hub-image portfolio-menu__hub-image--open" src={portfolioHubIcons.open} alt="" />
      </button>
    </div>
  );
}
