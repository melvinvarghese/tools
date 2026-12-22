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
import estimates from './duration-estimates.mjs';
import utilities from './utilities.mjs';
import printable from './printable-paper.mjs';
import businessSuite from './business-suite.mjs';
import pineTools from './pine-tools.mjs';
import nextTools from './next-tools.mjs';
import practical from './practical.mjs';
import seoUpgrades from './seo-upgrades.mjs';

export { HOME, CATEGORY_PAGES } from './site.mjs';
const baseGuides = { ...construction, ...education, ...design, ...data, ...devices, ...pdf, ...image, ...media, ...text, ...dev, ...generators, ...calculators, ...business, ...time, ...estimates, ...utilities, ...practical };
export const GUIDES = Object.fromEntries(Object.entries({ ...baseGuides, ...printable, ...businessSuite, ...pineTools, ...nextTools }).map(([slug, guide]) => {
  const upgrade = seoUpgrades[slug];
  return [slug, upgrade ? { ...guide, sections: upgrade.sections, faq: [...guide.faq, ...upgrade.faq] } : guide];
}));
