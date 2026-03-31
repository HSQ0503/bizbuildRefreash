import { Post } from "@/types";

// similar products
const similarItems = (
  currentItem: Post,
  allItems: Post[],
  slug: string,
): Post[] => {
  let category: string = "";

  // set categories
  if (currentItem.frontmatter.category.length > 0) {
    category = currentItem.frontmatter.category;
  }

  // filter by categories
  const filterByCategories = allItems.filter(
    (item: any) => item.frontmatter.category === category,
  );

  // merged after filter
  const mergedItems = [...new Set([...filterByCategories])];

  // filter by slug
  const filterBySlug = mergedItems.filter((product) => product.slug !== slug);

  return filterBySlug;
};

export default similarItems;
