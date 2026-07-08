import { getCategoryPath, type Category } from './index';

const categories: Category[] = [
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

describe('Given getCategoryPath method', () => {
  it('Should return the proper url for category4', () => {
    expect(getCategoryPath(categories, 'category4')).toBe('/category1/category3/category4');
  });

  it('Should return the proper url for category2', () => {
    expect(getCategoryPath(categories, 'category2')).toBe('/category1/category2');
  });

  it('Should return the proper url for category5', () => {
    expect(getCategoryPath(categories, 'category5')).toBe('/category5');
  });

  it('Should return null if the category does not exists', () => {
    expect(getCategoryPath(categories, 'category6')).toBeNull();
  });

  it('Should return null if the categories array is empty', () => {
    expect(getCategoryPath([], 'category1')).toBeNull();
  });
});

