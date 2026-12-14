// How-to steps and questions for the business tools. [[slug]] links to another tool.
// Keep answers short and complete on their own: search engines and AI answers quote them as they are.
export default {
  'cagr-calculator': {
    how: "use the CAGR Calculator",
    steps: ["Measure compound annual growth between two values.","Enter the elapsed years."],
    faq: [["Are deposits accounted for?","This calculation assumes no intervening cash flows."]],
  },
  'inflation-calculator': {
    how: "use the Inflation Calculator",
    steps: ["Estimate price changes at a constant annual rate.","Choose an amount and number of years."],
    faq: [["Is this based on historical data?","It uses only your assumed annual rate."]],
  },
  'savings-goal-calculator': {
    how: "use the Savings Goal Calculator",
    steps: ["Find the monthly deposit needed to reach a target.","Enter the current balance and months left."],
    faq: [["Does this assume interest?","No, it divides the remaining gap evenly."]],
  },
  'unit-price-comparison': {
    how: "use the Unit Price Comparison",
    steps: ["Compare two packs by price per unit.","Use the same unit for both quantities."],
    faq: [["Can I compare weights?","Yes, convert both weights to grams or both to kilograms."]],
  },
  'freelance-hourly-rate-calculator': {
    how: "use the Freelance Hourly Rate Calculator",
    steps: ["Estimate a billable rate from income and expenses.","Adjust paid hours and working weeks."],
    faq: [["Which hours count?","Include only hours billed to customers."]],
  },
  'commission-calculator': {
    how: "use the Commission Calculator",
    steps: ["Estimate commission and total pay.","Enter eligible sales, rate and base pay."],
    faq: [["Can I calculate tiered rates?","Calculate each tier separately and add base pay once."]],
  },
  'revenue-calculator': {
    how: "use the Revenue Calculator",
    steps: ["Calculate net sales from price and quantity.","Include discounts and returns as amounts."],
    faq: [["Are taxes included?","Use pre-tax prices to measure revenue excluding sales tax."]],
  },
  'roas-calculator': {
    how: "use the ROAS Calculator",
    steps: ["Compare attributed revenue with advertising spend.","Enter both amounts for the same period."],
    faq: [["Is ROAS profit?","It measures revenue per unit of ad spend before other costs."]],
  },
  'roi-calculator': {
    how: "use the ROI calculator",
    steps: ["Enter the original investment and final proceeds.","Include additional expenses once."],
    faq: [["Is this annualised?","This is the total return over the period. Use CAGR to compare annual growth over several years."]],
  },
  'break-even-calculator': {
    how: "use the Break-even calculator",
    steps: ["Enter fixed costs, selling price and cost per unit.","Review the minimum whole units."],
    faq: [["Why is there no break-even point?","If a sale contributes nothing towards fixed costs, selling more cannot cover them."]],
  },
  'packing-slip-generator': {
    how: "use the Packing slip generator",
    steps: ["Enter sender, destination and order number.","Add product quantities and download the PDF."],
    faq: [["Are prices printed?","The packing slip lists item descriptions, units and quantities without disclosing prices."]],
  },
  'credit-note-generator': {
    how: "use the Credit note generator",
    steps: ["Reference the original invoice and enter the reason.","Add credits as positive amounts and review the total."],
    faq: [["How do I show the original invoice?","Use the reference field to record the invoice number, date and reason for credit."]],
  },
  'proforma-invoice-generator': {
    how: "use the Proforma invoice generator",
    steps: ["Enter both parties and a validity date.","Add the items and check the PDF preview."],
    faq: [["Is this a final invoice?","This document is labelled Proforma invoice. Use the [[invoice-generator]] for final billing."]],
  },
  'id-card-generator': {
    how: "use the ID card generator",
    steps: ["Enter the organisation, name, role and badge number.","Add a portrait if needed.","Check the preview and download the PDF. Print at 100% scale on the specified paper."],
    faq: [["Can I use this as official identification?","This template is for internal staff and event badges only."]],
  },
  'daily-sales-register': {
    how: "use the Daily sales register",
    steps: ["Enter the sale date, item, units and unit price.","Add each transaction.","Check the entries, then export the list before closing this tab."],
    faq: [["Can I review one day?","Use the date filter to see the total and export the visible transactions. Keep a copy before leaving the page."]],
  },
  'product-expiry-tracker': {
    how: "use the Product expiry date tracker",
    steps: ["Enter the batch and expiry date.","Set the warning period in days.","Check the entries, then export the list before closing this tab."],
    faq: [["Will I receive notifications?","The list shows status when open. Download the CSV before closing and reimport it when you return."]],
  },
  'stock-verification': {
    how: "use the Stock verification tool",
    steps: ["Import expected stock with code and quantity columns, then count each item.","Check the entries, then export the list before closing this tab."],
    faq: [["What does the difference mean?","Counted units minus expected units. Negative numbers show a shortage. Positive numbers show extra stock."]],
  },
  'barcode-to-excel': {
    how: "use the Barcode to Excel scanner",
    steps: ["Scan each code or enter it manually.","Review the rows in order.","Check the entries, then export the list before closing this tab."],
    faq: [["Are leading zeros preserved?","Codes are written as text in the spreadsheet. Repeated scans remain separate rows."]],
  },
  'barcode-inventory-counter': {
    how: "use the Barcode inventory counter",
    steps: ["Scan or enter a barcode and choose the quantity to add.","Check the entries, then export the list before closing this tab."],
    faq: [["What happens on a repeat scan?","Every confirmed entry adds units to the same product. Adjust the total in the table if you scanned an item twice."]],
  },
  'bulk-address-label-generator': {
    how: "use the Bulk address label generator",
    steps: ["Import a CSV with name and address columns or paste rows.","Set the header option.","Check the preview and download the PDF. Print at 100% scale on the specified paper."],
    faq: [["Can I include commas in addresses?","Wrap the full address in double quotes. Additional columns such as city and postcode appear on separate lines."]],
  },
  'shipping-label-generator': {
    how: "use the Shipping label generator",
    steps: ["Enter both addresses on separate lines and add a parcel reference.","Check the preview and download the PDF. Print at 100% scale on the specified paper."],
    faq: [["Is postage included?","This is an address label. It does not buy postage or register a shipment with a carrier."]],
  },
  'discount-sticker-generator': {
    how: "use the Discount sticker generator",
    steps: ["Enter the original amount and the percentage off.","Check the preview and download the PDF. Print at 100% scale on the specified paper."],
    faq: [["How is the sale price calculated?","The original price is multiplied by the remaining percentage and rounded to two decimal places."]],
  },
  'shelf-label-generator': {
    how: "use the Shelf label generator",
    steps: ["Fill in the product name, unit, price and shelf reference.","Check the preview and download the PDF. Print at 100% scale on the specified paper."],
    faq: [["What is the unit field for?","Use a selling unit such as per kg or per pack. Check the price against your till before printing."]],
  },
  'product-price-label-maker': {
    how: "use the Product price label maker",
    steps: ["Enter the product, price and stock code.","Set the number of copies.","Check the preview and download the PDF. Print at 100% scale on the specified paper."],
    faq: [["How do I check a label?","Print at actual size. Read a sample with the [[barcode-scanner]] before printing a batch."]],
  },
  'business-card-maker': {
    how: 'design a business card',
    steps: [
      'Enter your name, role and contact details.',
      'Choose a colour and layout, then add a logo if needed.',
      'Save the PNG or print the PDF at actual size and cut along the guides.',
    ],
    faq: [
      ['How many cards fit on one page?', 'The A4 sheet has two columns and five rows. Each card measures 90 × 50 mm when printed at 100% scale.'],
      ['Can I include a QR code?', 'Make a link with the [[qr-code-generator]] and use the downloaded PNG in place of the logo. Check a printed sample before making copies.'],
    ],
  },
  'delivery-challan-generator': {
    how: 'prepare a delivery challan',
    steps: [
      'Enter the supplier, recipient, date and challan number.',
      'List goods, quantities and units. Add the reason for dispatch and vehicle details.',
      'Review the delivery note and download a copy for acknowledgement.',
    ],
    faq: [
      ['Is this a tax invoice?', 'This is a basic quantity-based dispatch note. Check the fields required for your shipment. For billing use the [[invoice-generator]].'],
      ['How do I reference an order?', 'Add the order number to the reference field. You can prepare the original request with the [[purchase-order-generator]].'],
    ],
  },
  'payslip-generator': {
    how: 'make a payslip',
    steps: [
      'Add the employer, employee and pay period.',
      'Enter earnings and deductions as positive amounts. Add lines for allowances or other deductions.',
      'Check gross and net pay, then download the PDF.',
    ],
    faq: [
      ['Does it calculate statutory deductions?', 'No. Enter the actual amounts from your payroll records. The tool adds earnings and subtracts the deductions you supply.'],
      ['Can I estimate take-home pay?', 'Use the [[salary-calculator]] for an estimate. Review payroll figures separately before issuing a slip.'],
    ],
  },
  'purchase-order-generator': {
    how: 'create a purchase order',
    steps: [
      'Enter the buyer, supplier and delivery address.',
      'Choose a currency and tax, then add quantities and rates.',
      'Review the total and print or download the PDF.',
    ],
    faq: [
      ['How does a purchase order differ from a quotation?', 'A supplier uses a [[quotation-generator]] to propose prices. The buyer prepares a purchase order to specify the quantities, agreed rates and delivery details. Include the quotation reference in Notes so both sides can match the documents.'],
      ['How do I show a separate delivery address?', 'Keep your business address under Buyer and enter the receiving location under Ship to. Add a contact person and receiving hours in Delivery instructions. Check both addresses in the preview.'],
      ['Can I sign the order?', 'Add an image from the [[signature-maker]] or sign the printed copy. The signature is not saved with your business details.'],
    ],
  },
  'invoice-generator': {
    how: 'make an invoice',
    steps: [
      'Type your business details and your customer’s. The first line is the name.',
      'Set the invoice number, dates, currency and tax.',
      'Add a line for each item with its quantity and rate.',
      'Check the preview, then press Download PDF.',
    ],
    faq: [
      ['Can I make a payment code for an invoice?', 'Use the [[upi-qr-code-generator]] to create a separate QR with the amount due and the invoice number as a note.'],
      ['Is the invoice generator free?', 'Yes. Make as many invoices as you like, with no sign-up and no watermark on the PDF.'],
      ['Can I make a GST invoice?', 'Yes. Choose CGST and SGST for a sale in your own state, or IGST for another state. The title becomes Tax invoice, and you can add GSTINs, HSN or SAC codes and the place of supply. Check with your accountant that it has everything your business needs.'],
      ['Are my customer’s details stored anywhere?', 'No. The invoice is made in your browser and nothing is uploaded. If you tick Remember my business details, only your own details, settings and last number are saved, on your device.'],
      ['Is tax worked out before or after the discount?', 'After. The discount is taken off first and shared across the lines, then tax is added to what is left. Each tax rate gets its own line.'],
    ],
  },
  'quotation-generator': {
    how: 'make a quotation',
    steps: [
      'Type your business details and who the quotation is for.',
      'Set the number, the date and how long the price is valid.',
      'Add each item or service with its quantity and rate.',
      'Add your terms, check the preview and press Download PDF.',
    ],
    faq: [
      ['What is the difference between a quotation and an invoice?', 'A quotation offers a price before the work starts. An invoice asks for payment after the customer has agreed or the work is done. When the customer says yes, make the bill with the [[invoice-generator]].'],
      ['What should a quotation include?', 'Include your name and contact details, the customer’s name, a number and date, each item with its price, any tax, the total, how long the price is valid and your payment terms.'],
      ['How long should a quotation be valid?', 'Thirty days is common, and this tool starts with that. Choose a shorter time if your costs change often.'],
      ['Can I add my logo?', 'Yes. Press Add your logo and choose an image. It is placed at the top left of the PDF and is never uploaded.'],
    ],
  },
  'receipt-generator': {
    how: 'make a receipt',
    steps: [
      'Type your details and who paid you.',
      'Set the receipt number, the date and how they paid.',
      'Add what the payment was for and the amount.',
      'Check the preview and press Download PDF.',
    ],
    faq: [
      ['What is the difference between a receipt and an invoice?', 'A receipt proves that money has been paid. An invoice asks for money that is still due. For a bill that is not paid yet, use the [[invoice-generator]].'],
      ['Can I make a rent receipt?', 'Yes. Put the landlord under Your business and the tenant under Received from, then write the month and address in the description, such as Rent for May, Flat 4B.'],
      ['Can I make a receipt in rupees or other currencies?', 'Yes. There are 22 currencies, including rupees, US dollars, euros, pounds and dirhams. Rupee amounts use lakh and crore commas, such as ₹1,50,000.00.'],
      ['Are the receipts saved on this site?', 'No. Each receipt is made in your browser and saved only where you download it. Keep your own copy for your records.'],
    ],
  },
  'profit-margin-calculator': {
    how: 'work out profit margin',
    steps: [
      'Choose what you want to find: your margin, or the price to charge.',
      'Type the cost.',
      'Type the selling price, or the margin or markup you want.',
    ],
    faq: [
      ['What is the formula for profit margin?', 'Profit margin = (selling price − cost) ÷ selling price × 100. Something that costs 60 and sells for 100 has a margin of 40%.'],
      ['What is the difference between margin and markup?', 'Margin is profit as a share of the price. Markup is profit as a share of the cost. Buying at 60 and selling at 100 is a 40% margin and a 66.67% markup.'],
      ['How do I set a price for the margin I want?', 'Divide the cost by 1 minus the margin. For a 40% margin on a cost of 60, the price is 60 ÷ 0.6 = 100.'],
      ['Should I include tax in the price?', 'No. Use prices without GST or VAT, because that money goes to the government. Take the tax out first with the [[gst-calculator]].'],
    ],
  },
  'salary-calculator': {
    how: 'convert your salary',
    steps: [
      'Type your pay and choose whether it is for an hour, day, week, month or year.',
      'Set your hours a day, days a week and paid weeks a year.',
      'Type a raise to see your new pay and the difference.',
    ],
    faq: [
      ['How do I turn an hourly wage into a yearly salary?', 'Multiply the hourly wage by hours a day, days a week and paid weeks a year. At 20 an hour, 8 hours a day, 5 days a week and 52 weeks, that is 41,600 a year.'],
      ['How is monthly pay worked out?', 'Yearly pay is divided by 12. Months are not all the same length, so this is slightly more than four weeks of pay.'],
      ['Does this show take-home pay after tax?', 'No. All amounts are before tax and other deductions, which depend on your country and your situation.'],
      ['What if I have unpaid weeks off?', 'Lower the paid weeks a year. With two unpaid weeks, use 50 instead of 52.'],
    ],
  },
};
