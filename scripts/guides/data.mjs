export default {
  'jsonl-viewer': { how: 'inspect JSONL or NDJSON', steps: ['Paste or open a file with one JSON value per line.', 'Review parse errors, search the records and inspect matching lines.'], faq: [['What does one record per line mean?', 'Each non-empty line must contain one complete JSON value.'], ['Does this support arbitrarily large files?', 'No. The browser loads the input into memory, so very large files may be slow.']] },
  'csv-lookup-and-join': {
    how: "use CSV lookup and join",
    steps: ["Choose the primary and lookup CSV files and identify the common key column.","Select Run.","Choose columns to bring across and review the output row count."],
    faq: [["Why did the row count grow?","Multiple matching lookup rows expand the result. Unmatched primary records keep blank lookup cells."]],
  },
  'excel-worksheet-comparison': {
    how: "use Excel worksheet comparison",
    steps: ["Choose two XLSX files and specify their worksheets and a shared key column.","Select Run.","Review changed, added and removed rows and inspect duplicate keys separately."],
    faq: [["Do the columns need to match?","Use the same column headings in the same order for both sheets."]],
  },
  'csv-to-markdown-table': {
    how: "use CSV to Markdown table",
    steps: ["Choose a CSV file or paste tab-separated cells and pick an alignment.","Select Run.","Copy the table into a Markdown editor with table support."],
    faq: [["Which row supplies headings?","The first row becomes the header. Vertical bars inside cells are escaped."]],
  },
  'table-transposer': {
    how: "use Table transposer",
    steps: ["Paste a rectangular range including blank cells.","Select Run.","Download the swapped table as a spreadsheet or CSV."],
    faq: [["Do formulas carry over?","Pasted values are treated as text. Formatting and formulas are not recreated."]],
  },
  'csv-file-splitter': {
    how: "use CSV file splitter",
    steps: ["Choose a row count or a column number for grouping.","Select Run.","Download the ZIP and check the header of each part."],
    faq: [["Does the row limit include the header?","Each part gets its own copy of the header in addition to its data rows."]],
  },
  'merge-csv-files': {
    how: "use Merge CSV files",
    steps: ["Select your CSV files together in the file picker.","Select Run.","Check the combined row count before downloading."],
    faq: [["Does column order matter?","The first file sets the order. Later columns are matched by exact header name."]],
  },
  'csv-to-excel': {
    how: "use CSV to Excel",
    steps: ["Paste a table with a header row or choose a CSV file.","Select Run.","Select Download XLSX to keep identifiers such as 001 as text."],
    faq: [["Which delimiters work?","Use commas or tabs. A selected file takes precedence over pasted text."]],
  },
  'excel-to-csv': {
    how: "use Excel to CSV",
    steps: ["Open an XLSX file and enter the sheet number, starting at 1.","Select Run.","Choose Download CSV after checking the preview."],
    faq: [["Are formulas recalculated?","The export uses saved values. Recalculate and save the workbook first if results are missing."]],
  },
  'json-to-sql': {
    how: "use the JSON to SQL",
    steps: ["Enter the target table.","Paste the object array and review the resulting statements."],
    faq: [["What happens to nested objects?","Nested values are JSON strings. Missing fields are emitted as NULL."]],
  },
  'csv-to-sql': {
    how: "use the CSV to SQL",
    steps: ["Enter the target table and CSV.","Review the generated SQL before copying it."],
    faq: [["How are values quoted?","CSV fields are treated as strings with doubled single quotes. Use a suitable SQL dialect and review the output."]],
  },
  'csv-column-merger': {
    how: "use the CSV column merger",
    steps: ["Enter the column numbers in order.","Name the combined field and choose a separator."],
    faq: [["Are the source columns kept?","The joined field is appended so the original values remain intact."]],
  },
  'csv-column-splitter': {
    how: "use the CSV column splitter",
    steps: ["Choose the column number and separator.","Check the new columns before downloading."],
    faq: [["What if rows have different lengths?","The widest split determines the number of new columns. Shorter rows get blank fields."]],
  },
  'csv-missing-values': {
    how: "use the CSV missing value finder",
    steps: ["Load a table.","Choose how to handle missing fields."],
    faq: [["Are spaces treated as missing?","Whitespace-only fields are counted as empty. A zero is a value."]],
  },
  'csv-duplicate-remover': {
    how: "use the CSV duplicate remover",
    steps: ["Enter CSV with headers.","Choose the columns that define duplicates."],
    faq: [["Can I match several columns?","Enter their numbers separated by commas. Leave the list blank to compare every field."]],
  },
  'csv-cleaner': {
    how: "use the CSV cleaner",
    steps: ["Open or paste CSV.","Pick cleanup rules and inspect the preview before saving."],
    faq: [["Does this change numbers?","Cells remain text, including any leading zeros. A spreadsheet may interpret the values when opened."]],
  },
  'csv-to-tsv': {
    how: 'convert CSV to TSV',
    steps: ['Choose CSV → TSV or TSV → CSV and paste your data.', 'Copy the output or download the converted file.'],
    faq: [['Why use TSV?', 'Tab-separated values paste cleanly into Excel and Google Sheets without splitting on commas inside quotes.']],
  },
};
