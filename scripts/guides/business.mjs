// How-to steps and questions for the business tools. [[slug]] links to another tool.
// Keep answers short and complete on their own: search engines and AI answers quote them as they are.
export default {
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
