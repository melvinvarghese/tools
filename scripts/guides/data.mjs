export default {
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
};
