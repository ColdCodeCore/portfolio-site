export function wrapCarouselIndex(nextIndex, total) {
  return (nextIndex + total) % total;
}

export function buildVisibleWheelItems(items, activeIndex) {
  const centerOffset = Math.floor(items.length / 2);

  return items.map((_, visualIndex) => {
    const originalIndex = wrapCarouselIndex(activeIndex + visualIndex - centerOffset, items.length);

    return {
      ...items[originalIndex],
      originalIndex,
      visualIndex,
    };
  });
}
