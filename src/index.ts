export interface Category {
  name: string;
  subcategories: Category[];
}

export const categories: Category[] = [
  {
    name: 'category1',
    subcategories: [
      {
        name: 'category2',
        subcategories: []
      },
      {
        name: 'category3',
        subcategories: [
          {
            name: 'category4',
            subcategories: []
          }
        ]
      }
    ]
  },
  {
    name: 'category5',
    subcategories: []
  }
];

/**
 * Recursively finds the path to a category by its name.
 * @param categories
 * @param categoryName
 * @param currentPath
 * @returns The path to the category or null if not found.
 */
export const getCategoryPath = (categories: Category[], categoryName: string, currentPath = ''): string | null => {
  for (const category of categories) {
    const newPath = `${currentPath}/${category.name}`;

    if (category.name === categoryName) {
      return newPath;
    }

    if (category.subcategories.length > 0) {
      const result = getCategoryPath(category.subcategories, categoryName, newPath);
      if (result) {
        return result;
      }
    }
  }
  return null;
};
