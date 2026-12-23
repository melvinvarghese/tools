export default {
  'wcag-contrast-checker': { how: 'check WCAG text contrast', steps: ['Choose foreground and background colours.', 'Review the contrast ratio and WCAG AA/AAA results for normal and large text.'], faq: [['Does this check APCA?', 'No. It reports WCAG contrast ratios and does not calculate APCA.'], ['Does passing guarantee accessible design?', 'No. Check focus, colour meaning, text size and other accessibility needs too.']] },
  'css-keyframe-generator': { how: 'build a CSS keyframe animation', steps: ['Set the animation name, duration and motion values.', 'Preview the animation, then copy the CSS into your stylesheet.'], faq: [['Does the animation run in this page?', 'Yes. The preview uses the generated settings; the copied CSS is separate from the page.'], ['Should I support reduced motion?', 'Yes. Consider a prefers-reduced-motion rule for users who request less animation.']] },
  'bar-chart-maker': {
    how: "use the Bar chart maker",
    steps: ["Paste labels and values, or import a CSV/XLSX workbook with labels in column A and numbers in column B.","Choose a direction, review the preview and export PNG."],
    faq: [["Can I paste from a spreadsheet?","Paste two tab-separated columns or use commas."]],
  },
  'pie-chart-maker': {
    how: "use the Pie chart maker",
    steps: ["Enter one label and value per line.","Edit colours and save PNG."],
    faq: [["Can I enter negative numbers?","Pie slices require nonnegative values and a positive total."]],
  },
  'online-whiteboard': {
    how: "use the Online whiteboard",
    steps: ["Choose a pen or eraser.","Draw with a pointer or touch."],
    faq: [["Can others join?","The canvas works in one tab. Save the image before leaving."]],
  },
  'css-flexbox-playground': {
    how: "use CSS flexbox playground",
    steps: ["Choose the main direction, spacing and wrapping behaviour.","Select Run.","Apply the generated declarations to the parent container."],
    faq: [["Why do items wrap differently on my site?","Item sizes and the available container width affect line breaks."]],
  },
  'css-clip-path-generator': {
    how: "use CSS clip-path generator",
    steps: ["Enter each polygon vertex as an X,Y pair from 0 to 100.","Select Run.","Preview the shape and copy the clip-path declaration."],
    faq: [["Where is the origin?","The top left is 0,0. The right and bottom edges are at 100 percent."]],
  },
  'golden-ratio-calculator': {
    how: "use the Golden Ratio Calculator",
    steps: ["Split a length into golden ratio proportions.","Enter the full length and review both parts."],
    faq: [["Can I use any unit?","All results use the same unit as the input."]],
  },
  'responsive-font-size-calculator': {
    how: "use the Responsive Font Size Calculator",
    steps: ["Estimate fluid font sizes across screen widths.","Enter font sizes and viewport bounds and inspect the table."],
    faq: [["How are intermediate sizes derived?","The calculator interpolates linearly between the two widths."]],
  },
  'css-clamp-generator': {
    how: "use the CSS Clamp Generator",
    steps: ["Create a fluid CSS length between two viewport widths.","Choose minimum and maximum sizes in pixels."],
    faq: [["How are values outside the range handled?","The clamp function limits the result to the two endpoints."]],
  },
  'css-pattern-generator': {
    how: "use the CSS Pattern Generator",
    steps: ["Build repeating dots, stripes or checks in CSS.","Set tile size and pick two colours."],
    faq: [["Do these patterns need images?","They use CSS gradients."]],
  },
  'neumorphism-generator': {
    how: "use the Neumorphism Generator",
    steps: ["Create soft opposing shadows on a raised surface.","Match the background to the surface colour."],
    faq: [["How do I invert the shadows?","Enable inset shadows for a pressed appearance."]],
  },
  'glassmorphism-generator': {
    how: "use the Glassmorphism Generator",
    steps: ["Preview a translucent panel over a gradient.","Change opacity and backdrop blur."],
    faq: [["Why is the background important?","A textured background makes the blur visible."]],
  },
  'css-button-generator': {
    how: "use the CSS Button Generator",
    steps: ["Style a button with custom colours and spacing.","Preview its label before copying CSS."],
    faq: [["Does this create a click action?","Add the styles to your own functional button."]],
  },
  'css-text-shadow-generator': {
    how: "use the CSS Text Shadow Generator",
    steps: ["Preview offset, blur and colour on sample text.","Adjust the values and copy the declaration."],
    faq: [["Can I move the shadow left?","Use a negative horizontal offset."]],
  },
  'css-border-radius-generator': {
    how: "use the CSS Border Radius Generator",
    steps: ["Adjust each corner of a rounded box.","Set four radii and copy the CSS."],
    faq: [["Which corner comes first?","The first value is the top left corner."]],
  },
  'css-grid-generator': {
    how: 'build a CSS Grid layout',
    steps: ['Set columns, rows and gap in pixels.', 'Preview the grid live and copy the generated CSS.'],
    faq: [['Are columns responsive?', 'The generated tracks use minmax(0, 1fr) to prevent grid blowout.']],
  },
  'color-blindness-simulator': {
    how: 'simulate colour blindness on an image',
    steps: ['Drop an image or UI screenshot.', 'Switch between Protanopia, Deuteranopia, Tritanopia and Monochrome.'],
    faq: [['Does it upload my screenshot?', 'No. All pixel transformations run locally on an HTML canvas.']],
  },
  'svg-favicon-maker': {
    how: 'make an SVG text favicon',
    steps: ['Type 1–2 letters or a symbol and pick shape and colours.', 'Download favicon.svg or a 64×64 PNG.'],
    faq: [['Do modern browsers support SVG favicons?', 'Yes. Chrome, Firefox, Edge and Safari support SVG favicons.']],
  },
  'sprite-sheet-maker': {
    how: 'create a CSS sprite sheet',
    steps: ['Drop 2 or more PNG icons.', 'Download sprite.png and copy the generated CSS classes.'],
    faq: [['Why use a sprite sheet?', 'Packing small icons into one image reduces HTTP requests.']],
  },
  'bio-link-page-generator': {
    how: 'create a single-file bio link page',
    steps: ['Enter your name, bio, colours and links.', 'Download index.html and host it on any static host.'],
    faq: [['Does it need a backend or database?', 'No. Everything is self-contained in a single HTML file.']],
  },
  'color-contrast-matrix': {
    how: 'check WCAG contrast across a palette',
    steps: ['Paste 2 to 8 HEX colours separated by commas or spaces.', 'Inspect every foreground/background pair for AA and AAA compliance.'],
    faq: [['What ratio is needed for WCAG AA?', 'At least 4.5:1 for normal text and 3.0:1 for large text (AA18).']],
  },
  'css-animation-easing-preview': {
    how: 'preview CSS cubic-bezier easing',
    steps: ['Pick a preset or adjust the four control points.', 'Press Play transition and copy the CSS rule.'],
    faq: [['Can y1 or y2 go outside 0 to 1?', 'Yes. Values above 1 or below 0 create overshoot/bounce curves like easeOutBack.']],
  },
  'favicon-previewer': {
    how: 'preview a favicon in browser tabs',
    steps: ['Drop a PNG, SVG or ICO icon.', 'Inspect how it looks at 16×16 inside both light and dark browser tabs.'],
    faq: [['Is my icon uploaded?', 'No. It loads via a local object URL in your browser.']],
  },
  'svg-path-visualizer': {
    how: 'visualize an SVG path',
    steps: ['Paste an SVG path d string and pick fill/stroke colours.', 'Inspect the bounding box and copy the fitted SVG.'],
    faq: [['Does it compute the viewBox automatically?', 'Yes. It uses getBBox() in your browser to fit the viewBox around the path.']],
  },
  'css-filter-generator': {
    how: 'generate CSS filter rules',
    steps: ['Adjust the blur, brightness, contrast, saturate, grayscale and hue sliders.', 'Copy the generated CSS filter property.'],
    faq: [['Can I preview on my own image?', 'Yes. Drop any image at the top to test filters on it locally.']],
  },
  'css-triangle-generator': {
    how: 'create a pure CSS triangle',
    steps: ['Pick a direction, width, height and colour.', 'Copy the generated border-based CSS.'],
    faq: [['Does it require an SVG or image?', 'No. It uses zero-dimension CSS borders supported in all browsers.']],
  },
  'tailwind-color-matcher': {
    how: 'match a HEX colour to Tailwind',
    steps: ['Pick or paste a HEX colour.', 'Copy the closest matching Tailwind CSS colour class.'],
    faq: [['How is closeness measured?', 'By Euclidean RGB distance against standard Tailwind palette shades.']],
  },
};
