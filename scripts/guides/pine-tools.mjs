export default {
  "bulk-image-editor": {
    "how": "use the bulk image editor",
    "steps": [
      "Choose up to 30 images and set the crop, rotation, colour or effects you want.",
      "Preview the first photo. Apply the settings to the batch and download the outputs."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "Trimming 10% from each edge leaves 80% of the original width and height before rotation. Choose PNG or WebP to retain transparency."
        ]
      },
      {
        "heading": "Related tool",
        "paragraphs": [
          "Try [[bulk-image-resizer]] for a related task."
        ]
      }
    ],
    "faq": [
      [
        "Do I need to open each photo separately?",
        "The same settings apply to every selected file. Each image can have different dimensions. The ZIP contains one output per successful image."
      ]
    ]
  },
  "image-effects-studio": {
    "how": "use the image effects studio",
    "steps": [
      "Open a photo, choose a special effect and set its strength. Adjust individual channel levels, gamma or exposure if needed.",
      "Select Apply effects and download the result as PNG, JPG or WebP."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "Threshold converts luminance below the cutoff to black and luminance at or above it to white at full strength."
        ]
      },
      {
        "heading": "Related tool",
        "paragraphs": [
          "Try [[image-histogram]] for a related task."
        ]
      }
    ],
    "faq": [
      [
        "How does denoise work?",
        "The denoise effect replaces each pixel channel with the median of its neighbours. It can reduce isolated specks but also remove fine detail."
      ]
    ]
  },
  "image-histogram": {
    "how": "use the image histogram viewer",
    "steps": [
      "Choose a photo and select Show histogram.",
      "Read the horizontal scale from dark to light and download CSV for exact counts."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "A solid red image puts its red counts at 255 and its green and blue counts at zero. Each chart has its own vertical scale."
        ]
      },
      {
        "heading": "Related tool",
        "paragraphs": [
          "Try [[image-rgb-channels]] for a related task."
        ]
      }
    ],
    "faq": [
      [
        "How are transparent pixels counted?",
        "Fully transparent pixels are excluded. Other pixels count once. The luminance panel combines the RGB values using weights."
      ]
    ]
  },
  "image-rgb-channels": {
    "how": "use the image rgb channel splitter",
    "steps": [
      "Choose an image and select Extract RGB channels.",
      "Review the three grayscale previews and save the channels you need."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "A solid green image displays white in the green PNG and black in the red and blue PNGs."
        ]
      },
      {
        "heading": "Related tool",
        "paragraphs": [
          "Try [[image-histogram]] for a related task."
        ]
      }
    ],
    "faq": [
      [
        "Does the image keep transparency?",
        "Yes. Each output retains the original alpha channel and uses grayscale to display one channel’s intensity."
      ]
    ]
  },
  "file-splitter-joiner": {
    "how": "use the file splitter and joiner",
    "steps": [
      "For splitting, choose one file, enter the part size and download the ZIP.",
      "For joining, extract the ZIP, select its parts, sort them by name and download the joined file."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "Splitting 10 bytes into parts of 4 produces lengths 4, 4 and 2. Joining in that order restores the original bytes."
        ]
      },
      {
        "heading": "Related tool",
        "paragraphs": [
          "Try [[video-trimmer]] for a related task."
        ]
      }
    ],
    "faq": [
      [
        "Does it split an MP4 into playable clips?",
        "It splits raw bytes. Use Video trimmer for independently playable clips or Split PDF for PDF pages."
      ]
    ]
  },
  "random-test-file-generator": {
    "how": "use the random test file generator",
    "steps": [
      "Set the size and choose bytes, KiB or MiB.",
      "Choose random bytes or zeros and download the file."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "One KiB is exactly 1,024 bytes. A zero-filled file compresses more easily than a random file of the same size."
        ]
      },
      {
        "heading": "Related tool",
        "paragraphs": [
          "Try [[file-size-analyzer]] for a related task."
        ]
      }
    ],
    "faq": [
      [
        "Can I choose the file format?",
        "The output is raw binary data. A different extension does not make it a valid image, video or document."
      ]
    ]
  },
  "file-base64-converter": {
    "how": "use the file to base64 converter",
    "steps": [
      "Choose a file and encode it, or paste Base64 into the decoder box.",
      "Save the encoded text as TXT or set a name and download the decoded bytes."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "The three ASCII bytes ABC encode to QUJD. Base64 represents bytes in text so they can travel through text-only channels."
        ]
      },
      {
        "heading": "Related tool",
        "paragraphs": [
          "Try [[base64]] for a related task."
        ]
      }
    ],
    "faq": [
      [
        "Is Base64 compression?",
        "No. It typically uses about four characters for every three bytes. The tool supports files up to 5 MiB for encoding."
      ]
    ]
  },
  "line-filter-prefix-suffix": {
    "how": "use the line filter and prefix suffix tool",
    "steps": [
      "Paste one entry per line and enter the text to match.",
      "Choose Keep or Remove matches, set case sensitivity, and add optional text before or after each line."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "With a match of ap, apple and apricot are kept but banana is removed. A prefix of Item followed by a space labels each matching line."
        ]
      },
      {
        "heading": "Related tool",
        "paragraphs": [
          "Try [[regex-tester]] for a related task."
        ]
      }
    ],
    "faq": [
      [
        "Can I match regular expressions?",
        "This tool looks for literal text. For a regular expression use the regex tester."
      ]
    ]
  },
  "tabs-spaces-converter": {
    "how": "use the tabs and spaces converter",
    "steps": [
      "Paste text or code and select the conversion.",
      "Set tab width and choose whether to change indentation only."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "At a width of four, a tab starting at column two advances to column four. The converter replaces it with two spaces."
        ]
      },
      {
        "heading": "Related tool",
        "paragraphs": [
          "Try [[whitespace-visualizer]] for a related task."
        ]
      }
    ],
    "faq": [
      [
        "Does it preserve the alignment?",
        "It preserves tab stops using the chosen width. Visual alignment assumes a fixed-width font."
      ]
    ]
  },
  "number-list-generator": {
    "how": "use the number list generator",
    "steps": [
      "Enter the first and last allowed values and set the step.",
      "Choose a line or comma separator and copy the result."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "Start at 2, end at 10 and step by 3 to produce 2, 5 and 8. The next value exceeds the endpoint."
        ]
      },
      {
        "heading": "Related tool",
        "paragraphs": [
          "Try [[number-list-filter]] for a related task."
        ]
      }
    ],
    "faq": [
      [
        "Can the step be negative?",
        "Yes. Use a lower end value and a negative step to generate a descending list."
      ]
    ]
  },
  "number-list-filter": {
    "how": "use the number list filter",
    "steps": [
      "Paste numbers using spaces, commas or new lines as separators.",
      "Set the inclusive range and choose which numbers to keep."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "Filtering 2, 7, 12, 25 and 10.5 from 5 to 20 keeps 7, 12 and 10.5."
        ]
      },
      {
        "heading": "Related tool",
        "paragraphs": [
          "Try [[sort-lines]] for a related task."
        ]
      }
    ],
    "faq": [
      [
        "Will the filter sort the values?",
        "It reads the list in its original order and preserves duplicates. Use Sort Lines to reorder it."
      ]
    ]
  },
  "angle-unit-converter": {
    "how": "use the degrees and radians converter",
    "steps": [
      "Enter an angle and choose its starting unit.",
      "Read the equivalent angle in degrees, radians and turns."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "A half turn equals 180 degrees or π radians. Convert degrees to radians by multiplying by π and dividing by 180."
        ]
      },
      {
        "heading": "Related tool",
        "paragraphs": [
          "Try [[unit-converter]] for a related task."
        ]
      }
    ],
    "faq": [
      [
        "Can I enter negative angles?",
        "Yes. A negative input gives equivalent signed outputs without wrapping them into one turn."
      ]
    ]
  },
  "inverse-proportion-calculator": {
    "how": "use the inverse proportion calculator",
    "steps": [
      "Enter a known positive input and its corresponding result.",
      "Enter the new input and read the new result from their constant product."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "If four workers need six hours at the same pace, three workers need eight hours. Both products equal 24 worker-hours."
        ]
      },
      {
        "heading": "Related tool",
        "paragraphs": [
          "Try [[ratio-calculator]] for a related task."
        ]
      }
    ],
    "faq": [
      [
        "How is this different from direct proportion?",
        "In inverse proportion, increasing one value decreases the other. In direct proportion they move together at a constant ratio."
      ]
    ]
  },
  "color-mixer-generator": {
    "how": "use the colour mixer and random palette generator",
    "steps": [
      "Select an operation and choose the input colours or how many random colours to generate.",
      "Adjust the amount or hue as needed, then copy the hex values."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "Mixing black and white at 50% gives #808080 because the tool interpolates the RGB channels."
        ]
      },
      {
        "heading": "Related tool",
        "paragraphs": [
          "Try [[color-palette]] for a related task."
        ]
      }
    ],
    "faq": [
      [
        "Does this simulate paint mixing?",
        "It blends screen colours in RGB and does not model physical pigments."
      ]
    ]
  },
  "dice-roller": {
    "how": "use the custom dice roller",
    "steps": [
      "Enter how many dice to roll and how many sides each die has.",
      "Roll the dice and copy or download the results."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "Rolling three six-sided dice produces three independent integers from 1 through 6. Their sum ranges from 3 to 18."
        ]
      },
      {
        "heading": "Related tool",
        "paragraphs": [
          "Try [[random-number]] for a related task."
        ]
      }
    ],
    "faq": [
      [
        "Can I roll a 20-sided die?",
        "Yes. Enter 20 as the number of sides and choose one or more dice."
      ]
    ]
  },
  "normal-random-number-generator": {
    "how": "use the normal random number generator",
    "steps": [
      "Set the centre, spread and number of samples.",
      "Generate the values and download a text list for simulation or practice."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "A mean of 0 and standard deviation of 1 gives standard normal samples. A standard deviation of zero gives the mean every time."
        ]
      },
      {
        "heading": "Related tool",
        "paragraphs": [
          "Try [[random-number]] for a related task."
        ]
      }
    ],
    "faq": [
      [
        "Does it clamp samples to a fixed range?",
        "No. The normal distribution has unbounded tails. Use the random number tool for a fixed range."
      ]
    ]
  },
  "random-string-generator": {
    "how": "use the random string generator",
    "steps": [
      "Enter the characters that are allowed and choose the string length.",
      "Generate the batch and copy or save one string per line."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "Using ABC as the alphabet and length four produces strings like CABA. Repeated characters and duplicate strings are possible."
        ]
      },
      {
        "heading": "Related tool",
        "paragraphs": [
          "Try [[password-generator]] for a related task."
        ]
      }
    ],
    "faq": [
      [
        "Are repeated characters in the alphabet weighted more heavily?",
        "Duplicate alphabet characters are removed. Each remaining character has the same chance on each draw."
      ]
    ]
  },
  "css-inliner": {
    "how": "use the css inliner for email html",
    "steps": [
      "Paste HTML with embedded styles. Paste any external stylesheet text into the additional CSS box.",
      "Choose whether to preserve conditional rules and select Inline CSS."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "A rule .notice { color: blue; } adds a color declaration to a matching paragraph’s style attribute."
        ]
      },
      {
        "heading": "Related tool",
        "paragraphs": [
          "Try [[css-formatter]] for a related task."
        ]
      }
    ],
    "faq": [
      [
        "Can media queries be inlined?",
        "Media conditions cannot be expressed in a style attribute. Choose the preserve option to keep supported conditional rules in style blocks."
      ]
    ]
  },
  "syntax-highlighter": {
    "how": "use the online syntax highlighter",
    "steps": [
      "Choose a language and paste a code sample.",
      "Select Highlight code and copy the HTML snippet or save the file."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "For JavaScript, keywords, string values and comments are styled separately. Source code renders as text inside a code block."
        ]
      },
      {
        "heading": "Related tool",
        "paragraphs": [
          "Try [[js-formatter]] for a related task."
        ]
      }
    ],
    "faq": [
      [
        "Does the highlighter run the code?",
        "It highlights tokens and escapes the source for display. It does not execute code."
      ]
    ]
  },
  "image-gradient-generator": {
    "how": "use the image gradient generator",
    "steps": [
      "Choose the dimensions, starting and ending colours, and gradient shape.",
      "Set the angle for a linear gradient or select radial for a centre-to-corner blend."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "A 90-degree linear gradient runs from left to right. A radial gradient starts at the centre."
        ]
      },
      {
        "heading": "Related tool",
        "paragraphs": [
          "Try [[gradient-generator]] for a related task."
        ]
      }
    ],
    "faq": [
      [
        "Can I use the result as a website background?",
        "Yes. Download the PNG for a bitmap background or use Gradient Generator to copy CSS."
      ]
    ]
  },
  "random-bitmap-generator": {
    "how": "use the random bitmap generator",
    "steps": [
      "Enter image width and height in pixels.",
      "Choose a pixel style and select Generate bitmap."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "A 256 by 256 bitmap contains 65,536 pixels. Black and white mode chooses one of two levels per pixel."
        ]
      },
      {
        "heading": "Related tool",
        "paragraphs": [
          "Try [[image-effects-studio]] for a related task."
        ]
      }
    ],
    "faq": [
      [
        "What format does it export?",
        "The image downloads as PNG. Use colour mode for independent red, green and blue channel values."
      ]
    ]
  }
};
