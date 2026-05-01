import { useEffect, useRef, useState } from "react";
import { portfolioCategories } from "../data/portfolioCategories";
import { wrapCarouselIndex } from "../utils/wheelLayout";
import PortfolioSceneBackdrop from "./PortfolioSceneBackdrop";
import PortfolioOrbField from "./PortfolioOrbField";
import PortfolioMenuWheel from "./PortfolioMenuWheel";
import PortfolioWorkModal from "./PortfolioWorkModal";

export default function PortfolioExperience() {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedWorkItem, setSelectedWorkItem] = useState(null);
  const sceneGestureRef = useRef(null);
  const menuHubGestureRef = useRef(null);
  const menuWheelGestureRef = useRef(null);

  const activeCategory = portfolioCategories[activeCategoryIndex];

  function changeCategoryByStep(step) {
    setActiveCategoryIndex((currentIndex) => wrapCarouselIndex(currentIndex + step, portfolioCategories.length));
    setSelectedWorkItem(null);
  }

  function beginPointerGesture(gestureRef, event) {
    gestureRef.current = { x: event.clientX, y: event.clientY };
  }

  function resetPointerGesture(gestureRef) {
    gestureRef.current = null;
  }

  function handleSceneGestureEnd(event) {
    if (!sceneGestureRef.current) {
      return;
    }

    const deltaX = event.clientX - sceneGestureRef.current.x;
    const deltaY = event.clientY - sceneGestureRef.current.y;
    resetPointerGesture(sceneGestureRef);

    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 42) {
      changeCategoryByStep(deltaX < 0 ? 1 : -1);
      return;
    }

    if (deltaY < -38) {
      setIsMenuOpen(true);
      return;
    }

    if (deltaY > 38) {
      setSelectedWorkItem(null);
      setIsMenuOpen(false);
    }
  }

  function handleMenuHubGestureEnd(event) {
    if (!menuHubGestureRef.current) {
      return;
    }

    const deltaX = event.clientX - menuHubGestureRef.current.x;
    const deltaY = event.clientY - menuHubGestureRef.current.y;
    resetPointerGesture(menuHubGestureRef);

    if (deltaY < -26) {
      setIsMenuOpen(true);
      return;
    }

    if (Math.abs(deltaX) < 12 && Math.abs(deltaY) < 12) {
      setIsMenuOpen((isOpen) => !isOpen);
      return;
    }

    if (deltaY > 28) {
      setIsMenuOpen(false);
    }
  }

  function handleMenuWheelGestureEnd(event) {
    if (!menuWheelGestureRef.current) {
      return;
    }

    const deltaX = event.clientX - menuWheelGestureRef.current.x;
    const deltaY = event.clientY - menuWheelGestureRef.current.y;
    resetPointerGesture(menuWheelGestureRef);

    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 24) {
      changeCategoryByStep(deltaX < 0 ? 1 : -1);
    }
  }

  useEffect(() => {
    function handleKeydown(event) {
      if (event.key === "ArrowLeft") {
        changeCategoryByStep(-1);
      }

      if (event.key === "ArrowRight") {
        changeCategoryByStep(1);
      }

      if (event.key === "Escape") {
        setSelectedWorkItem(null);
        setIsMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeydown);
    return () => window.removeEventListener("keydown", handleKeydown);
  }, []);

  return (
    <div className="portfolio">
      <div className="portfolio__app">
        <PortfolioSceneBackdrop
          sceneCategories={portfolioCategories}
          activeCategoryIndex={activeCategoryIndex}
        />

        <div
          className="portfolio__content"
          onPointerDown={(event) => beginPointerGesture(sceneGestureRef, event)}
          onPointerUp={handleSceneGestureEnd}
        >
          <section className="portfolio__stage">
            <PortfolioOrbField activeCategory={activeCategory} onWorkSelect={setSelectedWorkItem} />
          </section>
        </div>

        <PortfolioMenuWheel
          sceneCategories={portfolioCategories}
          activeCategoryIndex={activeCategoryIndex}
          isMenuOpen={isMenuOpen}
          onCategorySelect={(categoryIndex) => {
            setActiveCategoryIndex(categoryIndex);
            setSelectedWorkItem(null);
          }}
          onHubGestureStart={(event) => beginPointerGesture(menuHubGestureRef, event)}
          onHubGestureEnd={handleMenuHubGestureEnd}
          onWheelGestureStart={(event) => beginPointerGesture(menuWheelGestureRef, event)}
          onWheelGestureEnd={handleMenuWheelGestureEnd}
        />

        <PortfolioWorkModal
          activeCategory={activeCategory}
          selectedWork={selectedWorkItem}
          onCloseModal={() => setSelectedWorkItem(null)}
        />
      </div>
    </div>
  );
}
