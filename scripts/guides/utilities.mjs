export default {
  "binary-calculator": {
    "how": "use the binary calculator with steps",
    "steps": [
      "Enter two unsigned binary numbers of up to 128 digits and choose an operation.",
      "Read addition and subtraction from bit zero on the right. Long division starts with the leftmost bit."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "1011 divided by 10 gives 101 with remainder 1. In decimal, 11 equals 5 × 2 + 1."
        ]
      }
    ],
    "faq": [
      [
        "Can a subtraction be negative?",
        "Yes. The result uses a minus sign. For a signed bit pattern, use the [[twos-complement-calculator]]."
      ]
    ]
  },
  "hex-dump-to-text": {
    "how": "use the hex dump to text converter",
    "steps": [
      "Paste hex pairs with optional spaces, commas, 0x prefixes or backslash-x escapes.",
      "Put a colon after a line offset and a vertical bar before any ASCII column. Copy the decoded text."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "48 69 21 and 486921 both decode to Hi! Each pair represents one byte."
        ]
      }
    ],
    "faq": [
      [
        "Why do some dumps fail to decode?",
        "Images and other binary formats can contain invalid UTF-8. Inspect the actual bytes with the [[file-hex-viewer]]."
      ]
    ]
  },
  "unicode-escape-converter": {
    "how": "use the unicode escape encoder and decoder",
    "steps": [
      "Choose Encode for plain text or Decode for escaped text.",
      "Paste the input and use Swap input and result to reverse the direction."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "The uppercase letter A becomes \\u0041. The escape \\u{1F600} represents a smiling face and can also be written as a surrogate pair."
        ]
      }
    ],
    "faq": [
      [
        "Does this run pasted code?",
        "No. Only Unicode escapes and escaped backslashes are interpreted. Use the [[unicode-character-inspector]] to inspect individual characters."
      ]
    ]
  },
  "twos-complement-calculator": {
    "how": "use the two’s complement calculator",
    "steps": [
      "Choose the word width and select signed decimal or binary input.",
      "Enter the value. Short binary inputs are padded on the left with zeros."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "At eight bits, −5 is 11111011. Read as unsigned, the same bits represent 251."
        ]
      }
    ],
    "faq": [
      [
        "Why does negating the smallest value cause overflow?",
        "Eight signed bits cover −128 through 127. Positive 128 cannot fit. Use a larger width or see the [[binary-calculator]] for ordinary subtraction."
      ]
    ]
  },
  "bitwise-calculator": {
    "how": "use the bitwise calculator",
    "steps": [
      "Select the unsigned width and the base used for both operands.",
      "Choose an operation and enter the numbers without prefixes. Shift counts are decimal."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "10 XOR 3 gives 9 because 1010 and 0011 differ in the first and last positions."
        ]
      }
    ],
    "faq": [
      [
        "What happens to bits shifted out?",
        "They are discarded. Zeros enter the vacant positions. To interpret signed results use the [[twos-complement-calculator]]."
      ]
    ]
  },
  "base32-converter": {
    "how": "use the base32 encoder and decoder",
    "steps": [
      "Choose Encode or Decode and paste your source text.",
      "Swap the result into the input to check the reverse operation."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "The three letters foo encode as MZXW6===. The equals signs complete the eight-character block."
        ]
      }
    ],
    "faq": [
      [
        "Is Base32 case sensitive here?",
        "The decoder accepts both cases and ignores whitespace. It uses letters A–Z and digits 2–7. For a different alphabet use [[base64]]."
      ]
    ]
  },
  "excel-column-converter": {
    "how": "use the excel column letter to number converter",
    "steps": [
      "Enter letters, column numbers or a mixture separated by spaces, commas or new lines.",
      "Copy the table to paste letters and numbers into adjacent spreadsheet columns."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "Z is 26 and AA is 27. The calculation treats A as 1, so AB equals 1 × 26 + 2 = 28."
        ]
      }
    ],
    "faq": [
      [
        "Why is XFD the last column?",
        "This tool uses the 16,384-column worksheet range. For dates stored as numbers try the [[excel-serial-date-converter]]."
      ]
    ]
  },
  "excel-serial-date-converter": {
    "how": "use the excel serial number to date converter",
    "steps": [
      "Choose the date system used by your workbook.",
      "Enter a number or a date like 2024-01-01 with optional time. Results use whole seconds without time zone conversion."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "In the 1900 system, 45292.5 means noon on January 1, 2024. A fractional part of 0.25 means 6 AM."
        ]
      }
    ],
    "faq": [
      [
        "Why does serial 60 look unusual?",
        "The 1900 system preserves a fictitious February 29 for compatibility. The converter flags that serial. For ordinary date intervals use [[days-between-dates]]."
      ]
    ]
  },
  "scientific-notation-converter": {
    "how": "use the scientific notation and standard form converter",
    "steps": [
      "Enter decimal digits or use E followed by an exponent between −1000 and 1000.",
      "Compare the expanded value with the coefficient and power of ten."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "0.0000456 equals 4.56 × 10^-5. Enter 4.56e-5 to reverse the conversion."
        ]
      }
    ],
    "faq": [
      [
        "Can I preserve trailing zeros?",
        "The coefficient retains trailing digits for nonzero inputs. To choose a precision use the [[significant-figures-calculator]]."
      ]
    ]
  },
  "significant-figures-calculator": {
    "how": "use the significant figures calculator",
    "steps": [
      "Enter the measurement exactly as written, including meaningful zeros.",
      "Choose the required precision. The first discarded digit rounds the magnitude up when it is 5 or greater."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "0.009995 rounded to three significant figures is 0.0100. The carry changes the leading digit and the final zeros show precision."
        ]
      }
    ],
    "faq": [
      [
        "Do trailing zeros count?",
        "Zeros after a decimal point count once a nonzero digit appears. Whole numbers without a decimal point treat trailing zeros as ambiguous and exclude them. Use [[scientific-notation-converter"
      ]
    ]
  },
  "percentage-error-calculator": {
    "how": "use the percentage error calculator",
    "steps": [
      "Enter the measured value and the reference value in the same units.",
      "Read the signed difference to see whether the measurement is high or low."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "A measurement of 98 against 100 has an absolute error of 2. Divide 2 by the absolute reference value and multiply by 100 to get 2%."
        ]
      }
    ],
    "faq": [
      [
        "Can the reference value be zero?",
        "No. Division by zero makes percentage error undefined. For changes between two nonzero amounts see the [[percentage-calculator]]."
      ]
    ]
  },
  "prime-factorization": {
    "how": "use the prime factorization calculator",
    "steps": [
      "Enter a whole number between 2 and 1,000,000,000,000 without commas.",
      "Follow the factors until the quotient reaches one. A repeated factor appears as a power."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "360 equals 2³ × 3² × 5. Multiplying 8 by 9 and then by 5 gives the starting number."
        ]
      }
    ],
    "faq": [
      [
        "Why does 1 have no prime factors?",
        "A prime must be greater than one. To compare the factors of several values use the [[lcm-hcf-calculator]]."
      ]
    ]
  },
  "random-date-generator": {
    "how": "use the random date generator",
    "steps": [
      "Choose a first and last date and set the number of results.",
      "Select any restrictions and press Generate. Copy or download the dates in YYYY-MM-DD format."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "A Monday through Sunday range gives five choices when weekdays are selected. With repeats disabled, you can draw at most five dates from that range."
        ]
      }
    ],
    "faq": [
      [
        "Are public holidays excluded?",
        "Weekdays exclude Saturdays and Sundays only. Use [[days-between-dates]] to count working days with custom holidays."
      ]
    ]
  },
  "bulk-password-generator": {
    "how": "use the random password list generator",
    "steps": [
      "Choose a length from 12 to 128 characters and set the list size.",
      "Choose character options and press Generate. Clear removes the displayed list. Downloads and clipboard copies remain separate."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "For ten 20-character passwords, leave the initial settings in place. Each line includes uppercase, lowercase, digits and a symbol when enabled."
        ]
      }
    ],
    "faq": [
      [
        "How are characters selected?",
        "The browser supplies cryptographic random values. The generator rejects repeated passwords and candidates missing an enabled character class. For one password try [[password-generator]]."
      ]
    ]
  },
  "ieee-754-converter": {
    "how": "use the IEEE 754 floating point converter",
    "steps": [
      "Choose a precision and decimal, hex or binary input.",
      "Enter the complete bit pattern with the most significant byte first, or type a decimal such as 0.1."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "In single precision, 3F800000 represents 1. The sign is zero, the stored exponent is 127 and all fraction bits are zero."
        ]
      }
    ],
    "faq": [
      [
        "Why does 0.1 change in single precision?",
        "The binary expansion repeats. The browser reads a decimal as a double before storing it at the selected precision. Use the [[number-base-converter]] for whole numbers."
      ]
    ]
  },
  "file-hex-viewer": {
    "how": "use the file hex viewer and byte search",
    "steps": [
      "Choose a file and page through the hex display. The left column gives the offset in hexadecimal.",
      "Enter a decimal byte position to jump, or search from the beginning for up to 64 hex pairs."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "A PNG normally starts with 89 50 4E 47. The letters PNG appear in the ASCII column and nonprinting bytes appear as dots."
        ]
      }
    ],
    "faq": [
      [
        "Does the viewer load the entire file?",
        "It reads one page at a time and searches in overlapping chunks. To decode copied rows use [[hex-dump-to-text]]."
      ]
    ]
  },
  "photo-to-coloring-page": {
    "how": "use the photo to coloring page and outline converter",
    "steps": [
      "Choose a JPG, PNG or WebP image with a clear subject.",
      "Select the style and adjust the threshold. Save a PNG or a single A4 page with margins."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "For a flower against grass, start with the colouring style and raise the threshold to remove faint background texture. Use detailed outline for fine lines."
        ]
      }
    ],
    "faq": [
      [
        "Will it redraw the subject?",
        "The converter traces changes in brightness. It can miss low contrast edges and cannot invent closed shapes. The longest side is limited to 2,400 pixels. Try [[crop-image]] first to isolate a subject."
      ]
    ]
  },
  "split-pdf-by-size": {
    "how": "use the split PDF by maximum file size",
    "steps": [
      "Select an unlocked PDF and set the maximum size for each PDF. One MB means 1,000,000 bytes.",
      "Press Split PDF and review the page ranges and byte counts. Download individual parts or the ZIP."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "For a 2 MB upload limit, each generated PDF must fit within 2,000,000 bytes. Shared fonts or pictures may be copied into more than one part."
        ]
      }
    ],
    "faq": [
      [
        "What if one page is too large?",
        "The tool stops and identifies that page. Try [[compress-pdf]] or a higher limit. Page copying can omit document bookmarks, interactive forms and signatures. Keep the original."
      ]
    ]
  }
};
