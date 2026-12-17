// Anything that isn't a letter or digit becomes a separator, so punctuation and
// runs of whitespace collapse to one hyphen and never lead or trail.
function slugify(text) {
  if (typeof text !== 'string') throw new TypeError('slugify expects a string');
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
module.exports = { slugify };
