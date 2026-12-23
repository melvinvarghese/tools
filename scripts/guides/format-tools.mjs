export default {
  "split-excel-workbook": {
    "how": "use the split excel workbook",
    "steps": [
      "Open an XLSX file and choose how to split it. For row batches, select the worksheet number and number of data rows."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "A sheet with one header and 250 data rows split into batches of 100 produces three workbooks with 100, 100 and 50 data rows.",
          "Related tool [[csv-file-splitter]]."
        ]
      }
    ],
    "faq": [
      [
        "Will formulas stay editable?",
        "Formula cells use the values saved in the original workbook. Recalculate and save it first if you need current cached values. The split output does not reproduce charts, merges or macros."
      ]
    ]
  },
  "xml-table-converter": {
    "how": "use the xml to csv and excel converter",
    "steps": [
      "Paste XML and load its record elements, or choose XLSX to XML and open a workbook. Preview the resulting data before export."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "An XML product element with name and price children produces a row with name and price columns. Exported worksheet rows use named field elements.",
          "Related tool [[xml-to-json]]."
        ]
      }
    ],
    "faq": [
      [
        "How are nested XML fields named?",
        "The tool joins parent and child names with dots and prefixes attributes with @. Repeated leaf values in a single record are joined with a separator."
      ]
    ]
  },
  "flatten-pdf-forms": {
    "how": "use the flatten pdf forms",
    "steps": [
      "Choose a PDF containing standard form fields, flatten it, then download and reopen the result."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "After filling a text field in a form, flatten the file so the visible field value becomes part of the page.",
          "Related tool [[pdf-form-filler]]."
        ]
      }
    ],
    "faq": [
      [
        "Does this flatten every annotation?",
        "It flattens standard AcroForm fields. Freehand annotations, comments and optional-content layers are outside this form workflow."
      ]
    ]
  },
  "remove-audio-from-video": {
    "how": "use the remove audio from video",
    "steps": [
      "Open a video, select MP4 or WebM, then remove audio and preview the silent output."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "Mute a clip before sharing its visuals. Compatible video tracks can be copied into the selected container.",
          "Related tool [[video-to-mp3]]."
        ]
      }
    ],
    "faq": [
      [
        "Will it re-encode the video?",
        "The converter copies compatible tracks when possible. If the input and output formats differ, encoding depends on browser support."
      ]
    ]
  },
  "keyword-extractor": {
    "how": "use the keyword and keyphrase extractor",
    "steps": [
      "Paste text, select phrase length and choose whether to skip common English words."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "In a passage about a local file, the two-word selection can surface local file as a repeated phrase.",
          "Related tool [[word-frequency]]."
        ]
      }
    ],
    "faq": [
      [
        "Does the tool understand the meaning of the text?",
        "It ranks literal phrase frequencies. Common-word filtering is designed for English."
      ]
    ]
  },
  "jpeg-quality-inspector": {
    "how": "use the jpeg quality inspector",
    "steps": [
      "Open a JPEG and inspect its quantization values and approximate quality setting."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "An exact match means the file uses the same luminance values as a standard quality level. Custom encoders can use different tables.",
          "Related tool [[image-metadata-viewer]]."
        ]
      }
    ],
    "faq": [
      [
        "Can it recover lost photo detail?",
        "The tool inspects the current file. It cannot determine the original photo quality or restore detail discarded during compression."
      ]
    ]
  },
  "searchable-pdf-ocr": {
    "how": "use the make scanned pdf searchable",
    "steps": [
      "Open a scanned PDF and choose up to 20 pages. Download the result and verify search and selection."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "Use a clear scanned page, then search for a heading in the new PDF to check the recognized text.",
          "Related tool [[scanned-pdf-to-text]]."
        ]
      }
    ],
    "faq": [
      [
        "Do the original pages stay intact?",
        "The output recreates the selected page appearance as images and adds an invisible text layer. Links, forms and original vector detail are not retained."
      ]
    ]
  },
  "audio-silence-remover": {
    "how": "use the remove silence from audio",
    "steps": [
      "Set a threshold and minimum silence duration, then preview the edited WAV and review the cut times."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "At a minimum duration of half a second, brief gaps between syllables are ignored even if they fall under the threshold.",
          "Related tool [[audio-trimmer]]."
        ]
      }
    ],
    "faq": [
      [
        "Does the tool remove steady background noise?",
        "It removes low-level spans. It does not isolate speech or reduce noise while someone is talking."
      ]
    ]
  },
  "png-to-svg-vectorizer": {
    "how": "use the png and jpg to svg vectorizer",
    "steps": [
      "Choose an image, set a brightness threshold, then download the traced SVG."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "A black logo on a white page becomes a vector silhouette. Raise trace resolution to capture narrower lines.",
          "Related tool [[svg-to-png]]."
        ]
      }
    ],
    "faq": [
      [
        "Can it vectorize a full colour photo?",
        "The output is a single-colour silhouette. Photos with many tones are better suited to raster formats."
      ]
    ]
  },
  "docx-to-pdf": {
    "how": "use the docx to pdf converter",
    "steps": [
      "Choose DOCX, preview the printable document, and select Save as PDF in the print dialog."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "A basic Word document with a title, paragraphs and a table can be printed at a page size of your choice.",
          "Related tool [[docx-to-markdown]]."
        ]
      }
    ],
    "faq": [
      [
        "Will it match Microsoft Word layout exactly?",
        "No. The output reflows supported text and basic tables. Images, page headers and elaborate layout may be omitted."
      ]
    ]
  },
  "video-converter-compressor": {
    "how": "use the video converter, resizer and compressor",
    "steps": [
      "Choose a video, output format, optional height and bitrate, then preview and download the result."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "Set 720 pixels and 2 Mbps for a smaller copy of a high resolution clip. Check the preview for retained detail and audio.",
          "Related tool [[video-file-size-calculator]]."
        ]
      }
    ],
    "faq": [
      [
        "Does the bitrate guarantee a specific file size?",
        "It guides the encoder. Audio, container overhead and codec behavior affect the final file size. Browser and device codec support also varies."
      ]
    ]
  },
  "zstandard-extractor": {
    "how": "use the zstandard file extractor",
    "steps": [
      "Open a Zstandard file, extract it and save the original payload."
    ],
    "sections": [
      {
        "heading": "Worked example",
        "paragraphs": [
          "Extracting backup.tar.zst yields backup.tar. The TAR container is the payload and can be opened separately.",
          "Related tool [[zip-files]]."
        ]
      }
    ],
    "faq": [
      [
        "Can I extract a dictionary-compressed file?",
        "This tool handles ordinary Zstandard files that do not require an external dictionary."
      ]
    ]
  }
};
