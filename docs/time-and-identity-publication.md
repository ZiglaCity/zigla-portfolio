# Time and identity — publication notes

Route: `/blogs/is-time-really-relative`.

The full authored article lives in `src/content/blogs/time-and-identity.md`. Edit that file, then run `node scripts/build-time-article.mjs` to regenerate the static blog entry. The compiler validates and renders every TeX expression and checks for all eight figure briefs. The public summary uses the supplied subtitle; the full supplied excerpt is preserved as the article abstract.

## Assets and figure briefs

Final assets: `public/assets/blogs/time-and-identity/cover.webp` and `figure-1.webp` through `figure-8.webp`. All are 1536 × 1024. The illustrations and cover were made with the built-in imagegen tool, then encoded as WebP. Figure 7 was plotted with Matplotlib from exact powers of two; its standalone SVG and PNG are also retained.

Shared illustration prompt direction: publication-ready landscape scientific infographic; deep navy background, cyan linework, white legible sans-serif labels, amber secondary accents, generous margins and clean scientific schematics. Each supplied specification below was expanded with explicit labels and physical constraints.

### Figure 1 Place after this explanation: “One instant, multiple clock readings.”

A horizontal timeline with one highlighted instant connected to three digital clocks in different time zones. Each clock displays a different local date or hour where appropriate. Label the central point “Same instant”; label the displays “Local representations.” Do not imply that time zones themselves cause physical time dilation.

### Figure 2 Place here: “How an atomic clock defines a second.”

A clean scientific diagram showing a cesium atom, two hyperfine energy levels, a microwave signal driving a transition, and a counter accumulating oscillation cycles. Include the exact frequency, 9,192,631,770 Hz. Clarify that the diagram is schematic, not a literal image of an atom's internal motion.

### Figure 3 Place here: “Gravity and clock rates.”

Two atomic clocks at different elevations in a gravitational field, with the higher clock accumulating slightly more proper time over a comparison interval. Show a curved-spacetime illustration alongside a graph of the tiny clock-rate difference. Label the example as a simplified gravitational comparison, not a picture of a black-hole orbit.

### Figure 4 Place here: “One local hour, seven Earth years.”

A split-panel illustration. On the left, Cooper completes a local hour beside a clock on Miller's planet. On the right, an Earth clock accumulates seven years over the corresponding comparison interval. Use two labeled worldlines through a spacetime diagram. The graphic must explicitly say “elapsed-time comparison,” not “Cooper experiences one second as 61,320 seconds.”

### Figure 5 Place here: “Three different meanings of observing time.”

Three connected panels: (1) a person beside a local clock, (2) light traveling from a distant person to an observer, and (3) two clocks being compared after their paths are reconstructed. Use distinct labels for local proper time, received light signal, and clock comparison.

### Figure 6 Place here: “Relativity is measured, not merely imagined.”

A four-part scientific infographic showing the Hafele–Keating aircraft experiment, clocks at different heights, millimeter-scale optical clocks, and GPS satellites. Use short captions and distinguish the scale of each test. Do not imply that any one of these experiments recreated Miller's planet.

### Figure 7 Place here: “How combinations multiply.”

A logarithmic bar chart showing the number of possible combinations for 10, 20, and 30 binary features. Display the exact mathematical values. Add a clear warning: “Illustrative model—not a biological estimate of human diversity.”

### Figure 8 Place here: “Infinity does not automatically mean everything exists.”

Two contrasting illustrations. The first shows an infinite repeating sequence containing only one pattern. The second shows an idealized infinite sequence sampling several possible patterns, with repetitions highlighted. Caption the second as an example under specific statistical assumptions, not a model of the actual universe.

## Prompt refinements and review

1. Figure 1 uses the instant 19 October 2026 at 23:00 UTC: Accra 23:00 on 19 October (UTC+00), New York 19:00 on 19 October (UTC−04), and Tokyo 08:00 on 20 October (UTC+09). Final edit replaces city photos with schematic globes to avoid incorrect landmark associations.
2. Figure 2 explicitly labels F=3 and F=4, the microwave transition, electronic oscillator, feedback and the counter. The exact transition frequency is repeated as 9,192,631,770 Hz.
3. Figure 3 labels the graph qualitative and exaggerated, and gives the near-Earth weak-field approximation Δf/f ≈ gΔh/c².
4. Figure 4 labels the Earth endpoints “comparison event”, avoiding the incorrect implication that distant events are one event. Worldlines are explicitly schematic and not to scale.
5. Figure 5 was edited so every signal arrow travels forward in time, upward toward the receiving worldline.
6. Figure 6 uses 33 cm for the 2010 comparison, one atomic sample for the 2022 measurement, and the approximate GPS contributions −7, +45 and net +38 μs/day. An unsolicited and misleading scale strip was removed.
7. Figure 7 plots exactly 2^10, 2^20 and 2^30 on a base-10 logarithmic vertical axis, using Matplotlib. Regenerate with `python scripts/plot-time-combinations.py` in an environment containing Matplotlib and Pillow.
8. Figure 8 explicitly states that the sampled sequence depends on statistical assumptions and is not a model of the actual universe.

Cover prompt: original cinematic editorial science illustration, navy space with cyan and amber light, lone human silhouette, gravitationally lensed black hole, Earth and subtle clock dial, distant echo silhouettes suggesting a question about cosmic duplicates. Title “IS TIME REALLY RELATIVE?” and subtitle “Clocks, cosmic doubles, and the limits of what we know”. No invented data or movie stills.

## Editorial changes

- Preserved the full narrative and 20 numbered sections.
- Fixed the inconsistent NIST URL and cited the Hafele–Keating observed-results paper (Science 177, 168–170), rather than the prediction paper, for measured results.
- Linked Tegmark’s author preprint, an accessible primary source.
- Clarified that the 61,320 ratio is dimensionless after converting both durations to hours.
- Clarified the single-sample 2022 experiment and the distinction between matching memories and matching lived history.
- Kept the distinction between established measurements, conditional cosmological models, quantum interpretation and fiction.

Primary sources checked include the NIST SI definition and experimental reports, IANA time-zone documentation, Hafele–Keating observed results, Thorne’s Caltech-hosted scientific discussion, and Tegmark’s preprint. The supplied Stanford Encyclopedia reference remains further reading for the interpretation.

## Verification

TypeScript and production build checks passed. Browser verification covers the article at 1440px and 390px, navigation, equation rendering, all eight figures, and the existing image viewer. Deployment is intentionally left to the portfolio’s normal deployment workflow.
