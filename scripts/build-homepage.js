const fs = require('fs');
const path = require('path');
const { resolveComponentTokens, resolveSiteTokens, resolveOfferingTokens, resolveStillTokens } = require('./build-components');

const ROOT = path.resolve(__dirname, '..');
const SOURCE_PATH = path.join(ROOT, '_templates/homepage.html');
const ABOUT_PARTIAL_PATH = path.join(ROOT, '_templates/homepage-about.html');
const APPLY_PARTIAL_PATH = path.join(ROOT, '_templates/homepage-apply.html');
const WHO_PARTIAL_PATH = path.join(ROOT, '_templates/homepage-who.html');
const TESTIMONIALS_PARTIAL_PATH = path.join(ROOT, '_templates/homepage-testimonials.html');
const OUTPUT_PATH = path.join(ROOT, 'index.html');
const ABOUT_TOKEN = '{{homepageAbout}}';
const APPLY_TOKEN = '{{homepageApply}}';
const WHO_TOKEN = '{{homepageWho}}';
const TESTIMONIALS_TOKEN = '{{homepageTestimonials}}';

function readRequiredFile(filePath, description) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`${description} not found: ${filePath}`);
  }

  return fs.readFileSync(filePath, 'utf8');
}

function main() {
  const sourceTemplate = readRequiredFile(SOURCE_PATH, 'Homepage source template');
  const aboutPartial = readRequiredFile(ABOUT_PARTIAL_PATH, 'Homepage about partial');
  const applyPartial = readRequiredFile(APPLY_PARTIAL_PATH, 'Homepage apply partial');
  const whoPartial = readRequiredFile(WHO_PARTIAL_PATH, 'Homepage who partial');
  const testimonialsPartial = readRequiredFile(TESTIMONIALS_PARTIAL_PATH, 'Homepage testimonials partial');

  const withAbout = sourceTemplate.replace(ABOUT_TOKEN, aboutPartial);
  const withApply = withAbout.replace(APPLY_TOKEN, applyPartial);
  const withWho = withApply.replace(WHO_TOKEN, whoPartial);
  const withTestimonials = withWho.replace(TESTIMONIALS_TOKEN, testimonialsPartial);
  // Order: component → offering → site, so component partials can carry offering tokens.
  const source = resolveStillTokens(resolveSiteTokens(resolveOfferingTokens(resolveComponentTokens(withTestimonials))));

  if (withAbout === sourceTemplate) {
    throw new Error(`Homepage template token missing: ${ABOUT_TOKEN}`);
  }

  if (withApply === withAbout) {
    throw new Error(`Homepage template token missing: ${APPLY_TOKEN}`);
  }

  if (withWho === withApply) {
    throw new Error(`Homepage template token missing: ${WHO_TOKEN}`);
  }

  if (withTestimonials === withWho) {
    throw new Error(`Homepage template token missing: ${TESTIMONIALS_TOKEN}`);
  }

  const existing = fs.existsSync(OUTPUT_PATH) ? fs.readFileSync(OUTPUT_PATH, 'utf8') : '';

  if (existing === source) {
    console.log('ℹ️ Homepage unchanged: index.html');
    return;
  }

  fs.writeFileSync(OUTPUT_PATH, source, 'utf8');
  console.log('✅ Homepage assembled: index.html ← _templates/homepage.html');
}

main();
