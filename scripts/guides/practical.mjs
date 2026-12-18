export default {
  "reverse-percentage-calculator": {
    "how": "use the reverse percentage calculator",
    "steps": [
      "Set the final amount, change direction and rate."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "Divide 800 by 0.8 to recover the original price of 1,000 after a 20% discount.",
          "Related tool [[discount-calculator]]."
        ]
      }
    ],
    "faq": [
      [
        "Can I reverse a 100% discount?",
        "No. A final price of zero cannot tell you the original amount."
      ]
    ]
  },
  "permutation-combination-calculator": {
    "how": "use the permutation and combination calculator",
    "steps": [
      "Enter the number of distinct items and how many to choose."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "Ten runners can fill three podium places in 720 orders. There are 120 groups of three.",
          "Related tool [[factorial-calculator]]."
        ]
      }
    ],
    "faq": [
      [
        "What if I choose zero items?",
        "There is one empty selection."
      ]
    ]
  },
  "exam-age-eligibility": {
    "how": "use the exam age eligibility calculator",
    "steps": [
      "Enter the birth date, cutoff date and age limits from the notice."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "Someone born May 20, 2003 turns 23 on May 20, 2026 and is 22 the day before.",
          "Related tool [[age-calculator]]."
        ]
      }
    ],
    "faq": [
      [
        "Does this apply exam-specific exceptions?",
        "It checks only the inclusive limits entered. Verify exceptions and other requirements in the exam notice."
      ]
    ]
  },
  "truth-table-generator": {
    "how": "use the truth table generator",
    "steps": [
      "Write an expression using single letters and the operators shown above the result."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "A AND NOT B is true only when A is 1 and B is 0.",
          "Related tool [[bitwise-calculator]]."
        ]
      }
    ],
    "faq": [
      [
        "How many rows can it display?",
        "Eight inputs produce 256 rows. Each additional input doubles the number of rows."
      ]
    ]
  },
  "srt-to-text": {
    "how": "use the srt to text converter",
    "steps": [
      "Open a UTF-8 subtitle file or paste cues separated by blank lines."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "Two cues with Hello and Welcome become two lines, or Hello Welcome when joined.",
          "Related tool [[subtitle-editor-and-converter]]."
        ]
      }
    ],
    "faq": [
      [
        "Can I keep the timestamps?",
        "Use the subtitle editor to edit timing and preserve the cue structure."
      ]
    ]
  },
  "csv-to-vcf": {
    "how": "use the csv to vcf contacts converter",
    "steps": [
      "Paste CSV with a header row containing Name, Phone or Email. Preview before downloading."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "Phone and Phone 2 columns create separate telephone fields on one card.",
          "Related tool [[vcf-to-csv]]."
        ]
      }
    ],
    "faq": [
      [
        "Can I use an Excel file?",
        "Export it as CSV first and store phone numbers as text to preserve leading zeros."
      ]
    ]
  },
  "vcf-to-csv": {
    "how": "use the vcf to csv contacts converter",
    "steps": [
      "Open a VCF file, review the columns and download the CSV."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "A contact with multiple phone numbers gets a separate column for each number.",
          "Related tool [[csv-to-vcf]]."
        ]
      }
    ],
    "faq": [
      [
        "How do I retain leading zeros?",
        "Import the phone columns into your spreadsheet as text."
      ]
    ]
  },
  "json-to-excel": {
    "how": "use the json to excel converter",
    "steps": [
      "Paste one JSON object or an array of objects. Review the preview and download XLSX."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "A field named city inside address becomes address.city. Arrays stay together in one cell.",
          "Related tool [[excel-to-json]]."
        ]
      }
    ],
    "faq": [
      [
        "How can I preserve a long numeric ID?",
        "Put quotes around the ID in JSON so the spreadsheet stores it as text."
      ]
    ]
  },
  "gray-code-converter": {
    "how": "use the binary to gray code converter",
    "steps": [
      "Choose a direction and enter the bits."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "Binary 1011 becomes Gray 1110 by keeping the first bit and comparing adjacent input bits with XOR.",
          "Related tool [[bitwise-calculator]]."
        ]
      }
    ],
    "faq": [
      [
        "How do I decode Gray code?",
        "Keep the first bit. XOR each next Gray bit with the previously decoded bit."
      ]
    ]
  },
  "bcd-converter": {
    "how": "use the decimal to bcd converter",
    "steps": [
      "Choose a direction and enter decimal digits or complete groups of four bits."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "Decimal 259 converts to 0010 0101 1001.",
          "Related tool [[number-base-converter]]."
        ]
      }
    ],
    "faq": [
      [
        "Why is 1010 invalid?",
        "One BCD group can represent only one decimal digit from 0 to 9."
      ]
    ]
  },
  "factorial-calculator": {
    "how": "use the factorial calculator with steps",
    "steps": [
      "Enter a whole number and copy the result."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "6 factorial equals 6 × 5 × 4 × 3 × 2 × 1, or 720.",
          "Related tool [[permutation-combination-calculator]]."
        ]
      }
    ],
    "faq": [
      [
        "Why is zero factorial one?",
        "There is one arrangement of zero items, the empty arrangement."
      ]
    ]
  },
  "random-pin-generator": {
    "how": "use the random pin generator",
    "steps": [
      "Choose the PIN length, quantity and leading-zero setting, then generate."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "With leading zeros enabled, 0042 is a four-digit PIN.",
          "Related tool [[bulk-password-generator]]."
        ]
      }
    ],
    "faq": [
      [
        "Can PINs repeat?",
        "Each batch contains distinct values. Separate batches are independent."
      ]
    ]
  },
  "random-time-generator": {
    "how": "use the random time generator",
    "steps": [
      "Choose the first and last times, spacing and number of results."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "From 09:00 to 10:00 with 15-minute spacing, five values are possible.",
          "Related tool [[random-date-generator]]."
        ]
      }
    ],
    "faq": [
      [
        "Is the end time always included?",
        "Only if the interval lands on it. An end earlier than the start crosses midnight."
      ]
    ]
  },
  "percentage-point-calculator": {
    "how": "use the percentage point difference calculator",
    "steps": [
      "Enter the starting rate and ending rate in order."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "Moving from 20% to 25% is 5 percentage points, 500 basis points or a 25% relative increase.",
          "Related tool [[percentage-calculator]]."
        ]
      }
    ],
    "faq": [
      [
        "What if the starting rate is zero?",
        "The point difference still works. Relative change from zero is undefined."
      ]
    ]
  },
  "reading-speed-test": {
    "how": "use the reading speed test",
    "steps": [
      "Start with the sample passage or enter your own. Press Finished reading at the last word."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "Reading 150 words in 45 seconds works out to 200 words per minute.",
          "Related tool [[words-to-speech-time]]."
        ]
      }
    ],
    "faq": [
      [
        "Does this test comprehension?",
        "It measures reading speed from elapsed time and word count."
      ]
    ]
  },
  "words-to-speech-time": {
    "how": "use the words to speech time calculator",
    "steps": [
      "Paste a script or enter its word count. Set your pace and total pause time."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "At 150 words per minute, 600 words takes four minutes. With 30 seconds of pauses, allow four and a half minutes.",
          "Related tool [[teleprompter]]."
        ]
      }
    ],
    "faq": [
      [
        "How can I estimate my pace?",
        "Read a sample aloud and divide its word count by the minutes it took."
      ]
    ]
  },
  "birth-date-from-age": {
    "how": "use the date of birth calculator from age",
    "steps": [
      "Enter completed years and the date the age was reported."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "Someone aged 25 on June 30, 2026 was born between July 1, 2000 and June 30, 2001 inclusive.",
          "Related tool [[age-calculator]]."
        ]
      }
    ],
    "faq": [
      [
        "Does age identify an exact birthday?",
        "Completed years usually leave a year of possible dates."
      ]
    ]
  },
  "frames-to-timecode": {
    "how": "use the video frames to timecode converter",
    "steps": [
      "Choose the footage frame rate, select a direction and enter the frame count or timecode."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "At 25 fps, frame 1500 is 00:01:00:00. At 30 fps it represents 50 seconds.",
          "Related tool [[video-metadata-viewer]]."
        ]
      }
    ],
    "faq": [
      [
        "Does this support drop-frame timecode?",
        "It uses non-drop numbering. Fractional rates use 1000/1001 of the nominal frame rate for elapsed seconds."
      ]
    ]
  },
  "printer-ink-cost-calculator": {
    "how": "use the printer ink cost per page calculator",
    "steps": [
      "Enter cartridge cost, rated yield, paper cost per sheet and the page count."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "A cartridge costing 1,200 rated for 600 pages costs 2 per page. Add 0.50 for paper and 100 pages cost 250.",
          "Related tool [[unit-price-comparison]]."
        ]
      }
    ],
    "faq": [
      [
        "Why can the actual cost differ?",
        "Ink coverage and cleaning affect yield. This estimate assumes one sheet per printed page."
      ]
    ]
  },
  "internet-speed-requirement-calculator": {
    "how": "use the internet speed requirement calculator",
    "steps": [
      "Set the counts and per-device rates for each activity, then add headroom."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "Two 5 Mbps streams and one 3 Mbps call need 13 Mbps down. Adding 25% gives 16.25 Mbps.",
          "Related tool [[internet-data-usage-calculator]]."
        ]
      }
    ],
    "faq": [
      [
        "Does this test my connection?",
        "It estimates capacity from the rates you enter. It does not measure real throughput."
      ]
    ]
  }
};
