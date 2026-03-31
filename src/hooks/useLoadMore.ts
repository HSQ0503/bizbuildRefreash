import { useEffect, useState, useRef } from "react";

// how to use
// const { loadedItems, loadItemsHandler, loadItemsFinished } = useLoadMore(filteredWebsites,6,mounted);
// returns {loadedItems, loadItemsHandler, loadItemsFinished}

const useLoadMore = (
  items: Array<any>,
  loadPerClick: number,
) => {
  const [loadedItems, setLoadedItems] = useState<Array<any>>([]);
  const nextRef = useRef<number>(loadPerClick);

  const loadItems = (start: number, end: number) => {
    const slicedItems = items.slice(start, end);
    setLoadedItems((prev) => [...prev, ...slicedItems]);
  };

  const loadItemsHandler = () => {
    const prev = nextRef.current;
    loadItems(prev, prev + loadPerClick);
    nextRef.current = prev + loadPerClick;
  };

  // Initialize / reset when items change (e.g., switching category)
  useEffect(() => {
    // Defer reset to avoid synchronous setState inside effect
    const id = setTimeout(() => {
      setLoadedItems(items.slice(0, loadPerClick));
      nextRef.current = loadPerClick;
    }, 0);
    return () => clearTimeout(id);
  }, [items, loadPerClick]);

  const loadItemsFinished = loadedItems.length >= items.length;

  return {
    loadedItems,
    loadItemsHandler,
    loadItemsFinished,
  };
};

export default useLoadMore;
