# SE-AlexNet demo redesign — implementation handoff

Status: design and implementation plan only. The existing page has not been changed. Implement the complete local preview, validate it, and stop before committing or pushing. The owner will publish manually.

## 1. Objective and scope

Turn the current manuscript-like page into a polished research presentation with a dynamic face-led opening, clearly readable results, fewer dividers, and no collapsed content. Keep the scientific evidence and resource links. Use plain HTML, CSS and JavaScript with local assets; no framework, build system, external fonts, new model inference, or synthetic heatmaps are needed.

Work from `docs/index.html`, `docs/styles.css`, `docs/script.js` and `docs/README.md`. First create isolated preview files alongside them: `docs/preview.html`, `docs/preview.css`, and `docs/preview.js`. The preview must load only the preview CSS/JS and reuse `assets/…`. Do not overwrite the live entry point during this implementation. Deliver the finished preview and a short change report. Promotion to `index.html` is a later owner decision.

## 2. Current-page audit

- The first screen is all text and links; the most engaging content is buried in Experiment 3.
- The 920 px content width and long sequence of text, equations and small figures make the page feel like a manuscript rather than a visual presentation.
- `.primary-links`, `.model-path`, `.formula-group`, `.section`, controls and resource rows repeatedly use top/bottom borders. These are likely contributors to the reported “two lines”; the precise lines were not identified. Remove the stacked decorative rules systematically rather than claiming a single confirmed defect.
- Two `<details>` sections hide equations. Replace both with an always-visible methods section, and remove accordions from the revised page.
- Results figures are capped near 470–500 px, reducing readability of labels.
- Controls span three rows, and comparison cards repeat the input examples above each heatmap. Make the relationship and provenance clearer.
- The current page explicitly says the unoverlaid stimulus 11 images are not verified matches to Figure 7. Preserve that distinction.

## 3. Design direction

Use a restrained editorial research aesthetic: warm off-white canvas, dark ink, teal for interaction, and the existing heatmaps as the strongest color. Avoid animated decorative backgrounds, glowing borders, glass effects or oversized badges.

Suggested tokens:

| Element | Specification |
| --- | --- |
| Canvas | `#F7F8F5` |
| Surface | `#FFFFFF` |
| Primary text | `#192B30` |
| Secondary text | `#53666B` |
| Accent | `#176B68` |
| Soft accent | `#E6F0ED` |
| Subtle border | `#DCE4DF`; only where grouping needs it |
| Main width | 1160 px maximum; 24 px desktop and 16 px mobile gutters |
| Reading width | 680–740 px for prose |
| Headings | Existing local serif stack; hero 44–64 px desktop, 36–42 px mobile |
| Body | System sans-serif, 17 px, line height 1.6 |
| Spacing | 8/16/24/32/48/72/96 px scale |
| Corners | 12–16 px for interactive surfaces; avoid boxing every paragraph |

No borders around ordinary sections. Use whitespace, modest background changes and typography for hierarchy. Navigation stays compact with Overview, Results, Attention, Methods and Resources. Keep the mobile header non-sticky if wrapping would consume excessive screen height.

## 4. Page structure and copy

### A. Opening: a face-led visual introduction

Desktop: two columns, roughly 45% text / 55% visual. Mobile: copy followed immediately by the visual. Aim to show the face visual within the first screen on typical laptops; avoid a fixed-height hero that clips on smaller devices.

Left:

- Small project label: “SE-AlexNet · Facial emotion recognition”.
- Heading: “How does channel attention shape facial emotion recognition?”
- Description: “Explore how pretraining, SE insertion position and reduction ratio relate to emotion responses and facial-region saliency.”
- Primary anchor: “Explore attention”; secondary: “View results”. Put GitHub and model files in a small adjacent resource row without top and bottom rules.

Right: a framed visual stage titled “Explore model saliency”, with two clearly separated panels showing face-pretrained and object-pretrained manuscript Grad-CAM examples for late insertion, R = 16. Cycle synchronously through full face, eyes masked, nose masked and mouth masked. Use the same Figure 7 crop mapping as the existing explorer. Display the condition label and configuration continuously, so the animation is interpretable.

Default to a static full-face frame with a clearly visible Play button. On Play, advance every 3 seconds using a short 200–300 ms fade. Provide Pause plus Previous/Next controls. Pause when the tab is hidden and when the stage leaves the viewport; do not auto-resume after the user manually pauses. Reduced-motion preference must remove fades and keep playback stopped initially. Do not put automatic transitions in an announcing live region.

Caption, always visible: “Representative Grad-CAM panels from manuscript Figure 7. These illustrate reported configurations, not a controlled same-image comparison.” Link the complete figure. Add a short explanation: “Grad-CAM highlights regions associated with a model output; it does not show subjective perception.” Avoid “self-perception”, “the model sees exactly”, causal conclusions, or a before/after slider using unmatched stimuli.

Do not enlarge the approximately 101 px manuscript crops to fill a huge panel. Keep each rendered crop around 180–220 CSS px at most and acknowledge the source resolution. Build visual impact through composition and labels. Only substitute higher-resolution heatmaps if their configuration and provenance can be verified; filenames alone are insufficient.

### B. Research at a glance

A compact three-column text strip, stacked on phones: “Reduction ratio”, “Insertion position”, “Occlusion & saliency”. One explanatory sentence and an anchor per item. No floating statistics detached from their experimental condition.

### C. Results: two open, figure-led sections

Preserve experiment order: reduction ratio first, insertion position second. Lead each with a research question, a brief result statement and the figure. Put mathematical detail later.

Experiment 1: show the existing PSE figure and psychometric curve side by side only when both remain readable; otherwise stack. Preserve the reported full-face, face-pretrained, late-insertion R = 16 values: PSE 0.51, RMSE 0.09, human mean PSE approximately 0.52. These are fixed reported results, not live outputs of explorer controls. Label them accordingly.

Experiment 2: give `figure3-insertion.jpeg` more space and a useful caption. Explain the reported late insertion as FC7 → SE → FC8. Do not manufacture a ranking or improvement percentage absent source evidence. Show architecture inline with unboxed labels and arrows, without enclosing horizontal rules.

Every figure retains aspect ratio, offers an ordinary full-resolution link, and has a specific alt text. Do not replot values by estimating them from figure pixels.

### D. Attention explorer

Retain all current combinations: Face/Object × Early/Middle/Late/AlexNet/VGG16 × R2/R4/R8/R16/R32 where applicable. Default to Face, Late, R16. Use clearly grouped compact segmented controls with filled selected backgrounds and visible focus, rather than underline-only states.

For AlexNet and VGG16, disable reduction buttons and show “Reduction ratio does not apply to this baseline.” Restore the last SE ratio when an SE model is reselected. Keep `aria-pressed` correct.

Show four manuscript heatmap panels in one row on desktop, two columns on phones. Titles: Full face, Eyes masked, Nose masked, Mouth masked. Put stimulus 11 input examples in a separate, always-visible small row titled “Masking examples — stimulus 11”. Do not align unmatched inputs and outputs as if they were pixel pairs. Keep the source limitation next to both groups.

Retain the region readout, ROI coordinates and reported statistics; do not change static numbers when explorer selections change. Label the statistics as reported aggregate results and retain their condition, mean ± SEM and p values. Keep ROI definitions visible; a compact table beside the annotated face is appropriate.

### E. Methods — visible, compact, complete

Move equations 1–9 here, grouped under Feature recalibration, Behavioral analysis, and Grad-CAM & ROI. Use open subsections with a short explanation and existing equation images. No `<details>`, collapsed cards or tabs hiding content. Use a two-column arrangement only when formulas remain legible. Replace generic equation alt text with verified textual equivalents from the source; do not guess formula symbols. One subtle group separator is sufficient; remove row-by-row decorative rules.

### F. Resources and citation

Keep the four existing destinations: model/stimulus code, behavioral data, Grad-CAM/ROI analysis and model weights. Use a clean grid of simple links with brief descriptions. Keep the publication placeholder honest and unobtrusive; do not create an unverified citation or DOI.

Preserve the weight-provenance limitation documented in `docs/README.md`: the released configuration is not yet established as reproducing the reported FC7–FC8 insertion. Add a concise nearby note to the weights link rather than representing it as a verified paper reproduction.

## 5. Implementation sequence

1. Read repository instructions and current files; inspect the source images before changing their presentation. Keep unrelated working changes intact.
2. Copy current HTML into `preview.html`, then reorganize it following section 4. Create dedicated preview styles and script. Keep existing production files unchanged.
3. Define visual tokens, layout, typography and breakpoints. Remove repetitive borders and all collapsible content. Check the static page before animation.
4. Refactor crop metadata into one configuration shared by hero and explorer within `preview.js`. Reuse the current mapping: source 2125 × 1027; crop 101 × 101; group x coordinates early 117, middle 676, late 1227, AlexNet 1830, VGG16 1985; SE ratio spacing 101.4; face y start 76, object y start 541; condition spacing 101.25. Visually verify all crop boundaries against the original figure before treating these inherited values as final.
5. Implement hero playback with a separate state from explorer selections. Preload its source image; reserve image dimensions to avoid jumps. Supply a static visible initial panel in HTML so a script failure does not erase the introduction.
6. Implement explorer controls and labels; test every model family and both pretraining sources. Add graceful image-load failure text and source links. Guard missing elements so one feature cannot break the whole script.
7. Add responsive and accessibility styling: keyboard focus, descriptive buttons, sufficient contrast, at least 44 px control targets, reduced motion and readable formula layouts. Never depend on hover to reveal essential content.
8. Validate locally and capture screenshots. Fix issues before delivery. Write the final preview URL, file path, checks performed and remaining limitations in the handoff response. Stop before git staging, commit, push or publishing.

## 6. Local preview and owner handoff

The existing page can already be opened at:

`/Users/Megan/0_MyFolders/0_Projects/SE-AlexNet/docs/index.html`

After implementation the redesigned preview must exist at:

`/Users/Megan/0_MyFolders/0_Projects/SE-AlexNet/docs/preview.html`

For a reliable browser preview, run from the repository root:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Then open `http://127.0.0.1:8000/preview.html`. The current page is `http://127.0.0.1:8000/index.html` for comparison. If port 8000 is occupied, choose 8001 and report the actual URL. Start and verify the server during implementation; do not deliver an untested localhost URL or claim the planned preview exists before creating it. Keep assets relative so direct file opening also works, with no fetch dependency. Explain that the localhost link works while the local server is running.

Do not open a PR, change deployment settings or push. Do not automatically promote preview files into production. Tell the owner which three files constitute the candidate page and how their references need to change if they later choose to publish it.

## 7. Acceptance checklist

- Hero visibly features real manuscript faces and intelligible configuration labels, with working Play/Pause/Previous/Next.
- No implied matched before/after transformation, invented heatmaps, live inference claim or unsupported numerical result.
- No accordion content; all results, source notes and methods can be read by scrolling.
- Decorative paired rules are removed from hero links, model path and section transitions.
- All local assets resolve; all anchors land correctly; source and resource links retain their original destinations.
- Test at widths 1440, 1024, 768, 390 and 320 px. No horizontal page overflow, clipped formulas or unreadable control labels. Review at 200% zoom.
- Test keyboard-only use, reduced motion, manual pause, background-tab pause and baseline ratio behavior. No unexpected focus loss or repeated screen-reader announcements.
- Compare every crop family against Figure 7, including R2/R32 and both pretraining rows. No neighboring labels or panels leak into crops.
- Inspect desktop/mobile screenshots and browser console; fix layout errors and script exceptions. Record actual checks rather than merely marking the list complete.
- Verify the existing `docs/index.html`, `docs/styles.css` and `docs/script.js` remain unchanged. Deliver both a working local URL and an absolute clickable preview-file link.

## Suggested instruction for the implementing model

“Implement `planning/demo-redesign-plan.md` completely. Create the separate local preview in `docs/preview.html`, `docs/preview.css` and `docs/preview.js`; preserve the live page. Inspect the real assets, retain scientific provenance, finish responsive and interaction checks, start and verify the local preview, and give me its URL and absolute file link. Do not commit, push, deploy or promote the preview into the live page.”
