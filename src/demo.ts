import { getCategoryPath, categories } from './index.js';

console.log('=== Demo getCategoryPath ===\n');

console.log('Searching "category4":');
console.log('Result:', getCategoryPath(categories, 'category4'));
console.log('Expect: /category1/category3/category4\n');

console.log('Searching "category2":');
console.log('Result:', getCategoryPath(categories, 'category2'));
console.log('Expect: /category1/category2\n');

console.log('Searching "category5":');
console.log('Result:', getCategoryPath(categories, 'category5'));
console.log('Expect: /category5\n');

console.log('Searching "category6" (not found):');
console.log('Result:', getCategoryPath(categories, 'category6'));
console.log('Expect: null\n');

