// Compile the trusted, author-supplied Markdown into the existing static blog format.
// Run after editing src/content/blogs/time-and-identity.md.
import { readFileSync, writeFileSync } from 'node:fs';
import { marked } from 'marked';
import katex from 'katex';

const source = readFileSync('src/content/blogs/time-and-identity.md', 'utf8').replace(/\r\n/g, '\n');
const title = source.match(/^# (.+)/)[1];
const subtitle = source.match(/\*\*Subtitle:\*\* (.+)/)[1];
const excerpt = source.match(/\*\*Excerpt\*\*\n\n([\s\S]*?)\n\n---/)[1];
let body = source.slice(source.indexOf('# Introduction:'));
const figures = [
  ['One instant, multiple clock readings', 'Three local clock displays in Accra, New York and Tokyo represent the same instant, including the date change in Tokyo.', 'Time zones change local representations, not physical clock rates.'],
  ['How an atomic clock defines a second', 'Schematic cesium-133 hyperfine levels, microwave transition and oscillator cycle counter at exactly 9,192,631,770 Hz.', 'Schematic only; the transition is not a picture of internal atomic motion.'],
  ['Gravity and clock rates', 'Two clocks at different heights, a schematic spacetime grid and a qualitative graph showing the higher clock ticking slightly faster.', 'Simplified stationary-clock comparison near Earth. The rate difference is exaggerated for visibility.'],
  ['One local hour, seven Earth years', 'An astronaut on Miller’s planet and an Earth reference with schematic worldlines comparing one local hour to seven Earth years.', 'Elapsed-time comparison using the film’s stated ratio; not a calculation of a Kerr orbit.'],
  ['Three different meanings of observing time', 'Three panels distinguish a local clock, received light signals and elapsed-time comparison along reconstructed paths.', 'Local measurement, received signals and clock comparison answer different questions.'],
  ['Relativity is measured, not merely imagined', 'Four panels illustrate aircraft atomic clocks, clocks separated by 33 centimeters, a millimeter-scale atomic sample and GPS relativistic corrections.', 'These experiments test relativity at different scales; none recreates Miller’s planet.'],
  ['How combinations multiply', 'Logarithmic bar chart: 10 binary features yield 1,024 combinations, 20 yield 1,048,576, and 30 yield 1,073,741,824.', 'Illustrative model—not a biological estimate of human diversity.'],
  ['Infinity does not automatically mean everything exists', 'An endlessly repeated single pattern is contrasted with an idealized sequence sampling several patterns, with repetitions highlighted.', 'The second sequence assumes a statistical sampling model; it is not a model of the actual universe.'],
];
const figureNumbers = [];
body = body.replace(/\*\*Figure (\d+) —[^\n]+\*\*\n\n\*Visual specification:\* [^\n]+/g, (_, number) => {
  figureNumbers.push(Number(number));
  const [name, alt, caption] = figures[Number(number) - 1];
  return `<figure class="research-figure" id="figure-${number}"><img src="/assets/blogs/time-and-identity/figure-${number}.webp" alt="${alt}" width="1536" height="1024" loading="lazy" decoding="async" /><figcaption><strong>Figure ${number} — ${name}.</strong> ${caption}</figcaption></figure>`;
});
if (figureNumbers.join(',') !== '1,2,3,4,5,6,7,8') throw new Error('Expected eight ordered figures');

// Protect TeX from Markdown escaping; compile to accessible HTML + MathML ahead of time.
const math = [];
body = body.replace(/\\\[([\s\S]*?)\\\]|\\\(([\s\S]*?)\\\)/g, (_, display, inline) => {
  const html = katex.renderToString((display ?? inline).trim(), {
    displayMode: display !== undefined, throwOnError: true, output: 'htmlAndMathml', strict: 'error', trust: false,
  });
  const index = math.push(display !== undefined ? `<div class="research-equation">${html}</div>` : html) - 1;
  return display !== undefined ? `\n\n<research-math-${index}></research-math-${index}>\n\n` : `RESEARCHMATH${index}END`;
});
let html = marked.parse(body, { gfm: true });
html = html.replace(/<p>\s*<research-math-(\d+)><\/research-math-\d+>\s*<\/p>|<research-math-(\d+)><\/research-math-\d+>|RESEARCHMATH(\d+)END/g, (_, a, b, c) => math[Number(a ?? b ?? c)]);
const headings = [];
const slugify = text => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
html = html.replace(/<h([12])>([\s\S]*?)<\/h\1>/g, (_, level, label) => {
  const plain = label.replace(/<[^>]+>/g, '');
  const id = slugify(plain);
  headings.push({ label: plain, id, part: level === '1' });
  // The page supplies the sole h1. Parts are h2; numbered chapters are h3.
  return `<h${Number(level) + 1} id="${id}"${level === '1' ? ' class="research-part"' : ''}>${label}</h${Number(level) + 1}>`;
});
// Original subsections become h4, preserving a logical heading hierarchy.
html = html.replace(/<h3>([\s\S]*?)<\/h3>/g, '<h4>$1</h4>');
html = html.replace(/<table>([\s\S]*?)<\/table>/g, '<div class="research-table" tabindex="0" role="region" aria-label="Comparison of duplicate-person and alternate-reality claims"><table>$1</table></div>');
const nav = `<nav class="research-toc" aria-label="Article contents"><details open><summary>Explore this investigation</summary><ol>${headings.map(h => `<li${h.part ? ' class="research-toc-part"' : ''}><a href="#${h.id}">${h.label}</a></li>`).join('')}</ol></details></nav>`;
const content = `<article class="research-article"><p class="blog-lead">${subtitle}</p><div class="research-abstract"><span class="research-eyebrow">A scientific exploration</span><p>${excerpt.replace(/\*([^*]+)\*/g, '<em>$1</em>')}</p></div>${nav}${html}</article>`;
const words = body.replace(/<[^>]*>/g, '').split(/\s+/).length;
const blog = { id: 49, slug: 'is-time-really-relative', title, date: 'October 19, 2026', image: '/assets/blogs/time-and-identity/cover.webp', tags: ['Science', 'Physics', 'Relativity', 'Cosmology', 'Research'], excerpt: subtitle, readTime: `${Math.ceil(words / 210)} min read`, content };
writeFileSync('src/data/time-and-identity.ts', '// Generated by scripts/build-time-article.mjs. Edit the Markdown source instead.\nexport const timeAndIdentityBlog = ' + JSON.stringify(blog, null, 2) + ';\n');
console.log(`Compiled ${words} words, ${math.length} equations, ${figureNumbers.length} figures and ${headings.length} navigation entries.`);
