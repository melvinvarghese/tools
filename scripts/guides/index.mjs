import pdf from './pdf.mjs';
import image from './image.mjs';
import text from './text.mjs';
import dev from './dev.mjs';
import generators from './generators.mjs';
import calculators from './calculators.mjs';
import time from './time.mjs';

export { HOME, CATEGORY_PAGES } from './site.mjs';
export const GUIDES = { ...pdf, ...image, ...text, ...dev, ...generators, ...calculators, ...time };
