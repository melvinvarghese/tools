export default {
  "csv-column-mapper": {
    "how": "use the csv column mapper",
    "steps": [
      "Load headers, move or rename columns, and preview the export."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "Move Region before Product and uncheck Returns to produce a narrower report.",
          "Related tool [[csv-column-merger]]."
        ]
      }
    ],
    "faq": [
      [
        "Does it change field values?",
        "Column mapping keeps field values in the original row order. CSV export protects spreadsheet formula-like text with a leading apostrophe."
      ]
    ]
  },
  "csv-pivot-unpivot": {
    "how": "use the csv pivot and unpivot tool",
    "steps": [
      "Choose a layout and select the row, column or measurement fields."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "Pivot Product by Region and sum Sales. Unpivot Jan and Feb to make a separate row per month for each product.",
          "Related tool [[table-transposer]]."
        ]
      }
    ],
    "faq": [
      [
        "How are blank values counted?",
        "Count rows includes every matching row. Sum and Average skip blank measurement cells."
      ]
    ]
  },
  "tape-measure-fractions": {
    "how": "use the decimal inches to tape measure fractions",
    "steps": [
      "Enter a measure and select the smallest graduation your tape shows."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "At 1/16 inch precision, 2.6875 inches reads as 2 11/16 inches.",
          "Related tool [[fraction-calculator]]."
        ]
      }
    ],
    "faq": [
      [
        "What happens at a halfway mark?",
        "An exact tie rounds away from zero. The calculator reduces fractions to their simplest form."
      ]
    ]
  },
  "dough-hydration-calculator": {
    "how": "use the baker’s percentage and dough hydration calculator",
    "steps": [
      "Choose what you know and enter your percentages and optional starter."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "With 500 g flour, 70% hydration and 2% salt, use 350 g water and 10 g salt for 860 g dough.",
          "Related tool [[recipe-scaler]]."
        ]
      }
    ],
    "faq": [
      [
        "Does starter count toward hydration?",
        "Yes. The tool separates starter into flour and water and includes both in the total recipe percentages."
      ]
    ]
  },
  "local-font-preview": {
    "how": "use the local font preview",
    "steps": [
      "Open up to six font files, then enter sample text and adjust the typography."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "Preview the same heading at 36 px in two fonts to compare legibility and letter spacing.",
          "Related tool [[responsive-font-size-calculator]]."
        ]
      }
    ],
    "faq": [
      [
        "Are fonts uploaded?",
        "The page reads the font files in your browser so you can preview them without installing them."
      ]
    ]
  },
  "bulk-isbn-converter": {
    "how": "use the bulk isbn converter and validator",
    "steps": [
      "Paste one ISBN per line and download the checked table as CSV."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "ISBN-10 0306406152 converts to ISBN-13 9780306406157.",
          "Related tool [[barcode-generator]]."
        ]
      }
    ],
    "faq": [
      [
        "Can every ISBN-13 become ISBN-10?",
        "Only ISBN-13 numbers starting with 978 have an ISBN-10 equivalent. A valid checksum does not establish that a number was assigned."
      ]
    ]
  },
  "guitar-capo-transposer": {
    "how": "use the guitar capo and chord transposer",
    "steps": [
      "Paste chord-only lines, choose the direction and enter the capo fret or semitone shift."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "For a capo at fret 2, play C G Am F shapes to sound D A Bm G.",
          "Related tool [[guitar-tuner]]."
        ]
      }
    ],
    "faq": [
      [
        "Does it transpose slash chords?",
        "Yes, the root and slash bass both move by the selected interval. Leave lyrics out of the input."
      ]
    ]
  },
  "printable-guitar-diagrams": {
    "how": "use the printable guitar fretboards and chord boxes",
    "steps": [
      "Choose a template, paper size and diagram layout, then preview and save PDF."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "Choose chord boxes with six strings and five frets to sketch alternate chord shapes.",
          "Related tool [[printable-paper]]."
        ]
      }
    ],
    "faq": [
      [
        "Does the PDF remain sharp when printed?",
        "Yes. Diagram lines are stored as vector strokes. Print at Actual Size to preserve their dimensions."
      ]
    ]
  }
};
