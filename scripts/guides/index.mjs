import pdf from './pdf.mjs';
import image from './image.mjs';
import media from './media.mjs';
import text from './text.mjs';
import dev from './dev.mjs';
import generators from './generators.mjs';
import calculators from './calculators.mjs';
import business from './business.mjs';
import time from './time.mjs';

export { HOME, CATEGORY_PAGES } from './site.mjs';
export const GUIDES = { ...pdf, ...image, ...media, ...text, ...dev, ...generators, ...calculators, ...business, ...time };
