import data from './data.mjs';
import design from './design.mjs';
import education from './education.mjs';
import construction from './construction.mjs';
import devices from './devices.mjs';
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
export const GUIDES = { ...construction, ...education, ...design, ...data, ...devices, ...pdf, ...image, ...media, ...text, ...dev, ...generators, ...calculators, ...business, ...time };
