// How-to steps and questions for the calculators. [[slug]] links to another tool.
export default {
  'net-worth-calculator': { how: 'calculate your net worth', steps: ['Enter the current value of your assets and the balances you owe.', 'Review the difference between total assets and total liabilities.'], faq: [['Is this financial advice?', 'No. It is a simple snapshot based on the amounts you enter; it does not value assets or verify balances.']] },
  'emergency-fund-calculator': { how: 'estimate an emergency fund target', steps: ['Enter your essential monthly expenses.', 'Choose how many months of expenses you want to cover.'], faq: [['How many months should I choose?', 'The right amount depends on your circumstances. Choose a target that fits your needs; this estimate is not financial advice.']] },
  'simple-interest-calculator': { how: 'calculate simple interest', steps: ['Enter the principal, annual interest rate and time period.', 'Choose the time unit and review the interest and total amount.'], faq: [['How is simple interest calculated?', 'Interest equals principal multiplied by annual rate and time in years. This assumes the principal stays unchanged.']] },
  'shoe-size-converter': { how: 'compare shoe size charts', steps: ['Choose an adult sizing system and enter a size.', 'Compare approximate equivalents in the other systems.'], faq: [['Will the size match every shoe brand?', 'No. Sizing varies by brand, shoe shape and region. Use the result as a chart-based guide and check the manufacturer’s size chart.']] },
  'dividend-calculator': { how: 'estimate dividend income', steps: ['Enter your share count and dividend per share, or enter a portfolio value and yield.', 'Choose the payment frequency and review the estimated income.'], faq: [['Does this use live stock data?', 'No. It uses only the dividend and share values you enter. Actual payments can change and are not guaranteed.']] },
  'body-fat-calculator': { how: 'estimate body fat percentage', steps: ['Select the Navy method category and enter the requested measurements in centimetres.', 'Review the estimate and remember that circumference formulas are approximate.'], faq: [['Is this a medical measurement?', 'No. It is a rough estimate from body circumferences, not a diagnosis or substitute for professional assessment.']] },
  'tv-size-calculator': { how: 'calculate TV screen dimensions and viewing distance', steps: ['Enter the screen diagonal and choose inches or centimetres.', 'Review the approximate 16:9 screen dimensions and optional viewing-distance ranges.'], faq: [['Are the viewing distances fixed recommendations?', 'No. They are approximate ranges for different viewing preferences; comfort and room layout vary.']] },
  'dog-age-calculator': {
    how: "use the Dog age calculator",
    steps: ["Select a size and completed age.","Compare age estimates across size groups."],
    faq: [["Is the result exact?","This is a rough comparison based on a size chart. Individual dogs age differently."]],
  },
  'square-root-calculator': {
    how: "use the Square root calculator",
    steps: ["Enter a number.","Review decimal values and exact factors for integers."],
    faq: [["What about negative values?","The square root uses imaginary notation and the cube root is real."]],
  },
  'matrix-calculator': {
    how: "use the Matrix calculator",
    steps: ["Paste rows of numbers.","Choose an operation to view the result."],
    faq: [["What sizes can I use?","Use up to six rows and columns. A determinant needs a square matrix."]],
  },
  'cubic-feet-calculator': {
    how: "use the Cubic feet calculator",
    steps: ["Enter three dimensions and quantity.","Check the total cubic feet."],
    faq: [["May I mix units?","Choose units independently for each dimension."]],
  },
  'volume-calculator': {
    how: "use the Volume calculator",
    steps: ["Select the solid and enter measurements.","Compare cubic units and litres."],
    faq: [["Is diameter the same as radius?","Enter the full diameter. The calculator halves it for the radius."]],
  },
  'area-calculator': {
    how: "use the Area calculator",
    steps: ["Select a shape and enter dimensions.","Review area in metric and imperial units."],
    faq: [["What height should I enter?","For triangles and trapeziums use the perpendicular distance from the base."]],
  },
  'height-comparison': {
    how: "use the Height comparison",
    steps: ["Enter names and heights.","Choose centimetres or feet and inches."],
    faq: [["How are the figures scaled?","All figures share a baseline and use the same height scale."]],
  },
  'cricket-run-rate-calculator': {
    how: "use the Cricket run rate calculator",
    steps: ["Enter runs, overs and the target to win.","Review the remaining balls."],
    faq: [["What does 12.3 overs mean?","It means twelve completed six-ball overs and three additional legal balls."]],
  },
  'final-grade-calculator': {
    how: "use the Final grade calculator",
    steps: ["Enter your coursework score and exam weight.","Set your desired overall grade."],
    faq: [["What if the result exceeds 100 percent?","Your target is unreachable with the supplied weights."]],
  },
  'quadratic-equation-solver': {
    how: "use the Quadratic equation solver",
    steps: ["Enter the coefficients of ax² + bx + c = 0.","Review the roots."],
    faq: [["Can a be zero?","When a is zero the solver checks for a linear equation."]],
  },
  'prime-number-checker': {
    how: "use the Prime number checker",
    steps: ["Paste one or more integers.","Check the classification for each."],
    faq: [["Is one prime?","One is neither prime nor composite."]],
  },
  'ratio-calculator': {
    how: "use the Ratio calculator",
    steps: ["Choose an operation.","Enter the two parts and any amount needed."],
    faq: [["How is a total divided?","A 2 to 3 split of 600 gives 240 and 360."]],
  },
  'lcm-hcf-calculator': {
    how: "use the LCM and HCF calculator",
    steps: ["Enter integers separated by spaces.","Review each reduction."],
    faq: [["Is HCF the same as GCD?","Yes. For 12 and 18 the HCF is 6 and the LCM is 36."]],
  },
  'attendance-calculator': {
    how: "use the Attendance calculator",
    steps: ["Enter classes held and attended.","Adjust the target and remaining classes."],
    faq: [["How do I reach 75 percent?","At 42 out of 60 you need 12 consecutive classes to reach 54 out of 72."]],
  },
  'cgpa-calculator': {
    how: "use the CGPA calculator",
    steps: ["Enter one SGPA and credit count per row.","Check the weighted average."],
    faq: [["What if credits vary?","An 8 with 20 credits and a 9 with 10 give 8.33 overall."]],
  },
  'group-expense-settlement': {
    how: "use Group expense settlement",
    steps: ["Use one row per expense and separate the participating names with plus signs.","Select Run.","Review the suggested transfers and save the settlement list."],
    faq: [["How are leftover cents shared?","Any remainder goes to participants in list order one cent at a time."]],
  },
  'indian-number-format-converter': {
    how: "use Indian number format converter",
    steps: ["Enter one number per line and choose Indian or international grouping.","Select Run.","Copy the formatted list with its decimal places intact."],
    faq: [["Is a currency conversion involved?","Only digit grouping changes. The tool uses no exchange rate."]],
  },
  'electricity-bill-estimator': {
    how: "use the Electricity bill estimator",
    steps: ["Enter the meter readings and your tariff thresholds, rates and fixed costs.","Review the results and change the inputs to compare another scenario."],
    faq: [["Does this include my local tariff?","No. Replace the example rates with your bill details. Each rate applies only to units within its band. Subsidies and special tariffs are excluded."]],
  },
  'indian-fiscal-year': {
    how: "use the Indian fiscal year calculator",
    steps: ["Choose any calendar date.","Review the results and change the inputs to compare another scenario."],
    faq: [["What happens on 1 April?","The calculator starts a new financial year on 1 April. January through March belong to the fourth quarter."]],
  },
  'fuel-cost-calculator': {
    how: "use the Fuel cost and mileage calculator",
    steps: ["Choose a trip estimate or calculate mileage using fuel consumed.","Review the results and change the inputs to compare another scenario."],
    faq: [["How do I estimate a return trip?","Enter the total distance for both directions and include any detours."]],
  },
  'loan-prepayment-calculator': {
    how: "use the Loan prepayment calculator",
    steps: ["Enter the outstanding balance, rate, remaining months and one-time prepayment.","Review the results and change the inputs to compare another scenario."],
    faq: [["What stays fixed?","The monthly payment stays fixed after the immediate prepayment. Fees, rate changes and lender rounding are excluded."]],
  },
  'ppf-calculator': {
    how: "use the PPF calculator",
    steps: ["Enter a yearly deposit, assumed interest rate and number of full financial years.","Review the results and change the inputs to compare another scenario."],
    faq: [["Does this predict my actual maturity date?","This is a projection for full years with a deposit at the beginning of each year. It excludes any partial opening year, withdrawals and future rate changes."]],
  },
  'rd-calculator': {
    how: "use the Recurring deposit calculator",
    steps: ["Enter the instalment, annual rate and number of months.","Review the results and change the inputs to compare another scenario."],
    faq: [["When are deposits made?","The estimate assumes a deposit at the start of each month and a fixed nominal rate compounded quarterly. Bank schedules and rounding may vary."]],
  },
  'gold-price-calculator': {
    how: "use the Gold price and making charge calculator",
    steps: ["Use the price per gram for the selected jewellery purity.","Enter weight and charges.","Review the results and change the inputs to compare another scenario."],
    faq: [["Does this fetch live gold prices?","No. Enter a rate from your jeweller and the applicable charges. The estimate excludes any unlisted costs."]],
  },
  'land-area-converter': {
    how: "use the Land area converter",
    steps: ["Choose a unit and enter the area.","Review the results and change the inputs to compare another scenario."],
    faq: [["How many cents make an acre?","One acre contains 100 cents. Use the unrounded input for further calculations."]],
  },
  'cheque-writing-assistant': {
    how: "use the Cheque writing assistant",
    steps: ["Enter the payee and a rupee amount with up to two decimal places.","Review the results and change the inputs to compare another scenario."],
    faq: [["What should I copy?","Compare the numeric amount with the amount in words. Copy the words only after checking both."]],
  },
  'indian-currency-counter': {
    how: "use the Indian currency note counter",
    steps: ["Enter the number of pieces beside each denomination.","Review the results and change the inputs to compare another scenario."],
    faq: [["How can I verify the total?","Check each line amount and the total number of pieces against the physical count."]],
  },
  'unit-converter': {
    how: 'convert units',
    steps: [
      'Pick what you are measuring: length, weight, temperature, area, volume, speed, time or data.',
      'Type the value and choose its unit.',
      'Read the value in every other unit at once.',
    ],
    faq: [
      ['How many centimetres are in an inch?', 'One inch is exactly 2.54 centimetres, and one foot is 30.48 centimetres.'],
      ['How can I see whole days and leftover hours?', 'Use the [[hours-minutes-days-converter|hours, minutes and days converter]] to split a duration into whole days and the time left over. For example, 50 hours is 2 days and 2 hours.'],
      ['How do I convert Celsius to Fahrenheit?', 'Multiply by 9/5 and add 32. So 30 °C is 86 °F. Choose Temperature here to convert instantly.'],
      ['Is a kilobyte 1000 or 1024 bytes?', 'Officially, a kilobyte (KB) is 1000 bytes and a kibibyte (KiB) is 1024 bytes. Windows still labels 1024 bytes as KB.'],
    ],
  },
  'percentage-calculator': {
    how: 'calculate percentages',
    steps: [
      'Find the line that matches your question.',
      'Fill in its two numbers.',
      'Read the answer as you type.',
    ],
    faq: [
      ['How do I work out a percentage of a number?', 'Multiply the number by the percentage and divide by 100. 15% of 200 is 200 × 15 ÷ 100 = 30.'],
      ['How do I calculate percentage change?', 'Subtract the old value from the new one, divide by the old value and multiply by 100. From 80 to 100 is a 25% increase.'],
      ['How do I find what percent one number is of another?', 'Divide the part by the whole and multiply by 100. 45 out of 60 is 75%.'],
    ],
  },
  'emi-calculator': {
    how: 'calculate a loan EMI',
    steps: [
      'Enter the loan amount.',
      'Enter the yearly interest rate and the tenure in years or months.',
      'Read the monthly EMI, total interest and the year-by-year schedule.',
    ],
    faq: [
      ['How is EMI calculated?', 'EMI = P × r × (1 + r)^n ÷ ((1 + r)^n − 1), where P is the loan, r is the monthly interest rate and n is the number of months.'],
      ['How can I reduce the total interest on a loan?', 'Choose a shorter tenure or make part-prepayments. Both cut the balance that interest is charged on.'],
      ['Does this include processing fees?', 'No. It shows the EMI and interest only. Add your bank’s processing fee and insurance separately.'],
    ],
  },
  'sip-calculator': {
    how: 'calculate SIP returns',
    steps: [
      'Enter the monthly investment.',
      'Enter the expected yearly return and the number of years.',
      'Optionally add a yearly step-up, then read the invested amount and estimated value.',
    ],
    faq: [
      ['How much will ₹10,000 a month grow to in 10 years?', 'At a steady 12% a year, about ₹23 lakh, of which ₹12 lakh is what you invested. Real returns vary with the market.'],
      ['What is a SIP step-up?', 'A step-up raises your monthly investment each year, such as by 10%. It usually grows the final amount a lot, because more money compounds for longer.'],
      ['Are SIP returns guaranteed?', 'No. Mutual fund returns go up and down. This calculator assumes a steady rate, so treat the result as an estimate.'],
    ],
  },
  'compound-interest': {
    how: 'calculate compound interest',
    steps: [
      'Enter the starting amount and any monthly deposit.',
      'Enter the yearly interest rate and the number of years.',
      'Pick how often interest is compounded and read the final amount.',
    ],
    faq: [
      ['What is compound interest?', 'It is interest earned on both your money and the interest already added. Over long periods it grows savings much faster than simple interest.'],
      ['Does compounding more often make a difference?', 'A little. Monthly compounding earns slightly more than yearly at the same rate, but the rate and time matter far more.'],
      ['What is the rule of 72?', 'Divide 72 by the yearly interest rate to estimate how many years money takes to double. At 8%, it doubles in about 9 years.'],
    ],
  },
  'gst-calculator': {
    how: 'calculate GST',
    steps: [
      'Enter the amount.',
      'Choose a GST rate, such as 18%, or type your own.',
      'Choose whether to add GST or remove GST already in the price.',
    ],
    faq: [
      ['How do I remove GST from a price?', 'Divide the price by 1 plus the rate. For 18% GST, ₹1,180 ÷ 1.18 = ₹1,000 before GST, so the GST is ₹180.'],
      ['What are CGST and SGST?', 'For a sale within one Indian state, GST is split equally between the central government (CGST) and the state (SGST). Sales between states use IGST instead.'],
      ['Can I use this for VAT?', 'Yes. VAT works the same way. Type your country’s VAT rate and add or remove it.'],
    ],
  },
  'bmi-calculator': {
    how: 'calculate BMI',
    steps: [
      'Choose cm and kg, or feet, inches and pounds.',
      'Enter your height and weight.',
      'Read your BMI and its category.',
    ],
    faq: [
      ['What is a healthy BMI?', 'For adults, 18.5 to 24.9 is the healthy range. Under 18.5 is underweight, 25 to 29.9 is overweight, and 30 or more is obese.'],
      ['How is BMI calculated?', 'BMI is weight in kilograms divided by height in metres squared. 70 kg at 1.75 m is 70 ÷ 3.06 = 22.9.'],
      ['Is BMI accurate for everyone?', 'No. BMI ignores muscle, age and build, so athletes can show as overweight. Many health bodies also use lower cut-offs for South Asian adults. Ask a doctor about your health.'],
    ],
  },
  'number-to-words': {
    how: 'write a number in words',
    steps: [
      'Type the number or amount.',
      'Choose the Indian (lakh, crore) or international (million) style.',
      'Choose rupees, dollars or no currency, then copy the words.',
    ],
    faq: [
      ['How do I write 1,50,000 in words?', 'One lakh fifty thousand in the Indian style, or one hundred fifty thousand in the international style.'],
      ['How do I write an amount on a cheque?', 'Write the amount in words followed by only, such as Five Thousand Rupees Only, so nothing can be added after it. Keep End with only ticked and copy the result.'],
      ['How many lakh are in a million?', 'Ten lakh make one million, and one crore is ten million.'],
    ],
  },
  'roman-numerals': {
    how: 'convert Roman numerals',
    steps: [
      'Type a number from 1 to 3999 to see it in Roman numerals.',
      'Or type a Roman numeral to see the number.',
      'Copy the result.',
    ],
    faq: [
      ['How do I write 2026 in Roman numerals?', '2026 is MMXXVI: MM for 2000, XX for 20 and VI for 6.'],
      ['Why does it stop at 3999?', 'Standard Roman numerals have no symbol above M (1000) and repeat a symbol at most three times, so MMMCMXCIX (3999) is the largest.'],
      ['Why is 4 written IV and not IIII?', 'A smaller symbol before a larger one is subtracted, so IV is 5 − 1. Some clock faces still use IIII by tradition.'],
    ],
  },
  'scientific-calculator': {
    how: 'use the scientific calculator',
    steps: [
      'Type an expression or tap the keys.',
      'Choose degrees or radians for sin, cos and tan.',
      'Press Enter or = for the answer. Esc clears.',
    ],
    faq: [
      ['How do I switch between degrees and radians?', 'Press Deg or Rad below the keys. Degrees are used by default, so sin(30) gives 0.5.'],
      ['What functions does it have?', 'Sine, cosine, tangent and their inverses, log, ln, powers, square roots, factorials, percentages, π, e and brackets.'],
      ['How do I reuse an earlier answer?', 'Use Ans for the last result, or click a line in History to bring it back.'],
    ],
  },
  'discount-calculator': {
    how: 'calculate a discount',
    steps: [
      'Enter the original price.',
      'Enter the discount percentage.',
      'For offers like 50% + 10% off, enter the second number in Extra discount.',
    ],
    faq: [
      ['Is 50% + 10% off the same as 60% off?', 'No. The extra 10% comes off the already reduced price, so 50% + 10% equals 55% off in total.'],
      ['How do I calculate a discount?', 'Multiply the price by the discount and divide by 100, then subtract. 25% off ₹2,000 is ₹500 off, so you pay ₹1,500.'],
      ['How do I find the discount percentage from two prices?', 'Divide the amount saved by the original price and multiply by 100. Use [[percentage-calculator]] to work it out.'],
    ],
  },
  'tip-calculator': {
    how: 'split a bill and tip',
    steps: [
      'Enter the bill amount.',
      'Pick a tip percentage.',
      'Enter how many people are paying and read each share.',
    ],
    faq: [
      ['How much should I tip?', 'It depends on the country. In the US, 15–20% is usual at restaurants. In India and the UK, around 10% is common unless service is included.'],
      ['How do I split a bill evenly?', 'Enter the total and the number of people. Tick Round each share up so everyone pays a whole amount.'],
      ['Is the tip worked out before or after tax?', 'This calculator tips on the amount you enter. Enter the amount before tax if you prefer to tip on that.'],
    ],
  },
  'fd-calculator': {
    how: 'calculate FD maturity',
    steps: [
      'Enter the deposit amount and the yearly interest rate.',
      'Enter the period in years, months or days.',
      'Pick the compounding, usually quarterly, and read the maturity amount.',
    ],
    faq: [
      ['How do banks calculate FD interest?', 'Most Indian banks compound fixed deposit interest every quarter. Deposits shorter than six months earn simple interest instead.'],
      ['Is FD interest taxable?', 'Yes. In India, FD interest is added to your income and taxed at your slab rate, and banks may deduct TDS above a yearly limit.'],
      ['What is the difference between an FD and a SIP?', 'An FD pays a fixed, known rate. A SIP invests in mutual funds, whose returns can be higher but go up and down. Compare with [[sip-calculator]].'],
    ],
  },
  'cgpa-to-percentage': {
    how: 'convert CGPA to percentage',
    steps: [
      'Choose the formula your board or university uses.',
      'Type your CGPA to see the percentage.',
      'Or type a percentage to see the CGPA.',
    ],
    faq: [
      ['How do I convert CBSE CGPA to percentage?', 'Multiply the CGPA by 9.5. A CGPA of 8.4 is 79.8%.'],
      ['Which formula does my university use?', 'Many universities multiply by 10, and VTU uses (CGPA − 0.75) × 10. If your mark sheet prints a formula, that one is official.'],
      ['Can I convert a percentage back to CGPA?', 'Yes. Type the percentage in the second box and the CGPA appears, using the same formula.'],
    ],
  },
  'statistics-calculator': {
    how: 'find the mean, median and mode',
    steps: [
      'Paste numbers separated by spaces, commas or new lines.',
      'Read the mean, median and count at the top.',
      'See the mode, range, quartiles, variance and standard deviation below.',
    ],
    faq: [
      ['What is the difference between mean and median?', 'The mean is the total divided by the count. The median is the middle value when sorted, so it is less affected by a few very large or small numbers.'],
      ['Sample or population standard deviation: which should I use?', 'Use population when your numbers are the whole group, and sample when they are a part of a larger group. Both are shown.'],
      ['Can I paste a column from Excel?', 'Yes. Copy the column and paste it. Each cell arrives on its own line, which the tool reads as separate numbers.'],
    ],
  },
  'speed-distance-time-calculator': {
    how: 'calculate speed, distance or travel time',
    steps: ['Choose the value to calculate and enter the other two values in kilometres, hours and kilometres per hour.', 'For running, enter a race distance and finish time in the estimator below.', 'Read the pace per kilometre and mile, average speed and same-pace race estimates.'],
    faq: [
      ['What is the average speed formula?', 'Average speed is distance divided by time. Enter kilometres and hours to get kilometres per hour.'],
      ['How do I calculate travel time?', 'Divide distance in kilometres by speed in kilometres per hour to get time in hours.'],
      ['Does the estimate include stops?', 'No. It uses the values entered and does not account for breaks, traffic or route changes.'],
      ['How is running pace calculated?', 'The estimator divides your finish time by distance and shows minutes per kilometre and mile. Race times are simple same-pace estimates.'],
    ],
  },
  'percentage-fraction-converter': {
    how: 'convert percentages and fractions',
    steps: ['Choose Percentage to fraction or Fraction to percentage.', 'Enter a number such as 12.5% or a fraction such as 3/8.', 'Select Convert to see the simplified fraction or percentage.'],
    faq: [
      ['Are fractions reduced?', 'Yes. Percentage-to-fraction results are reduced to lowest terms.'],
      ['How are repeating percentage decimals shown?', 'Fraction-to-percentage results are rounded to at most 8 decimal places.'],
    ],
  },
  'weighted-average-calculator': {
    how: 'calculate a weighted average',
    steps: ['Enter values separated by commas, spaces or new lines.', 'Enter matching weights in the same order.', 'Read the weighted average and total weight.'],
    faq: [
      ['What is a weighted average?', 'It gives each value influence according to its weight instead of treating every value equally.'],
      ['Do weights need to add up to 100?', 'No. The result divides the weighted total by the sum of the weights.'],
      ['Can weights be zero?', 'Yes, but at least one weight must be greater than zero. Negative weights are not accepted.'],
    ],
  },
  'batting-average-calculator': {
    how: 'calculate a cricket batting average',
    steps: ['Enter total runs scored and innings batted.', 'Enter how many innings ended not out.', 'Read the average runs per dismissal.'],
    faq: [
      ['How is a cricket batting average calculated?', 'Divide total runs scored by the number of times the batter was dismissed.'],
      ['Do not-out innings count in the denominator?', 'No. A not-out innings is not a dismissal, so it is excluded from the number of dismissals.'],
      ['What if the batter has not been dismissed?', 'There is no batting average to calculate until the batter has been dismissed at least once.'],
    ],
  },
  'playback-speed-calculator': {
    how: 'calculate playback time at a different speed',
    steps: ['Enter the original duration in minutes.', 'Enter a playback speed such as 1.5×.', 'Read the estimated playback time in minutes and hours, minutes and seconds.'],
    faq: [
      ['How do I calculate playback time?', 'Divide the original duration by playback speed. A 60-minute video at 1.5× takes 40 minutes.'],
      ['Does this include pauses or buffering?', 'No. It estimates continuous playback at the selected speed.'],
      ['Can I enter a speed below 1×?', 'Yes. Enter a value above zero and below 1 to estimate slower playback.'],
    ],
  },
  'fraction-calculator': {
    how: 'calculate with fractions',
    steps: [
      'Type the first fraction, such as 3/4 or 1 1/2.',
      'Press +, −, × or ÷.',
      'Type the second fraction and read the answer, simplified and as a decimal.',
    ],
    faq: [
      ['How do I add fractions with different denominators?', 'Find a common denominator, convert both fractions, then add the tops. 1/2 + 1/3 = 3/6 + 2/6 = 5/6.'],
      ['How do I type a mixed number?', 'Put a space between the whole number and the fraction, such as 2 3/4.'],
      ['Is the answer simplified?', 'Yes. It is shown in lowest terms, as a mixed number when it is larger than 1, and as a decimal.'],
    ],
  },
  'aspect-ratio-calculator': {
    how: 'calculate an aspect ratio',
    steps: [
      'Enter a ratio such as 16:9.',
      'Type a width to get the height, or a height to get the width.',
      'Or type any size to find its ratio.',
    ],
    faq: [
      ['What size is 16:9?', 'Common 16:9 sizes are 1280 × 720 (HD), 1920 × 1080 (Full HD) and 3840 × 2160 (4K).'],
      ['What aspect ratio is 1080 × 1350?', '4:5, the tallest ratio Instagram allows for feed posts.'],
      ['How do I resize without stretching?', 'Keep the same ratio. Enter the original ratio and your new width, and use the height shown. Then resize with [[resize-image]].'],
    ],
  },
  'calorie-calculator': {
    how: 'calculate daily calories',
    steps: [
      'Choose male or female and enter your age.',
      'Enter your height and weight.',
      'Pick your activity level and read the calories to keep, lose or gain weight.',
    ],
    faq: [
      ['How many calories should I eat to lose weight?', 'Eating about 550 calories a day below your maintenance level loses roughly 0.5 kg a week. The calculator shows targets for losing 0.25, 0.5 and 1 kg a week.'],
      ['Which formula does this use?', 'The Mifflin-St Jeor equation, which studies show is the most accurate common formula for estimating calorie needs in adults.'],
      ['Is it safe to eat very few calories?', 'No. The tool warns you when a target falls below a safe level. Very low-calorie diets need a doctor’s supervision.'],
    ],
  },
  'hra-calculator': {
    how: 'calculate HRA exemption',
    steps: ['Enter annual basic salary, DA, HRA received and rent paid.', 'Tick metro city if you live in Delhi, Mumbai, Kolkata or Chennai.'],
    faq: [['Which rule determines exempt HRA?', 'The lowest of actual HRA received, rent minus 10% of salary, or 50% (metro) / 40% (non-metro) of salary.']],
  },
  'gratuity-calculator': {
    how: 'estimate gratuity payout',
    steps: ['Enter your last drawn monthly Basic + DA and completed years of service.', 'Review the estimated payout immediately.'],
    faq: [['How are partial years counted?', 'Under the Payment of Gratuity Act, 6 months or more above a completed year is rounded up.']],
  },
  'tds-calculator': {
    how: 'calculate TDS deduction',
    steps: ['Pick the Indian TDS section or enter a custom rate.', 'Enter the gross invoice amount to see TDS and net payable.'],
    faq: [['Which section covers freelance/professional fees?', 'Section 194J covers professional and technical fees, typically at 10% or 2%.']],
  },
  'income-tax-regime-comparator': {
    how: 'compare Old and New tax regimes',
    steps: ['Enter your gross annual income and Old Regime deductions (80C, 80D, HRA).', 'Compare both tax totals including 4% health and education cess.'],
    faq: [['Are standard deductions included?', 'Yes. ₹75,000 for the New Regime and ₹50,000 for the Old Regime are applied automatically.']],
  },
  'epf-calculator': {
    how: 'project your EPF corpus',
    steps: ['Enter monthly Basic + DA, current EPF balance and contribution rates.', 'Adjust annual salary hike and years to retirement.'],
    faq: [['Why is employer EPF 3.67%?', 'Out of the employer’s 12% contribution, 8.33% goes to EPS (capped) and 3.67% goes into EPF.']],
  },
  'step-up-sip-calculator': {
    how: 'calculate a Step-Up SIP',
    steps: ['Enter starting monthly SIP, annual step-up percentage, return rate and years.', 'Review total invested and projected final corpus.'],
    faq: [['Why does Step-Up SIP grow faster?', 'Increasing your SIP by even 10% yearly compounds larger contributions in later years.']],
  },
  'swp-calculator': {
    how: 'calculate a Systematic Withdrawal Plan',
    steps: ['Enter your initial corpus, monthly withdrawal, expected return and years.', 'See your remaining balance or when the corpus runs out.'],
    faq: [['What happens if return exceeds withdrawal?', 'The corpus continues to grow even while paying monthly withdrawals.']],
  },
  'lumpsum-calculator': {
    how: 'calculate lumpsum investment returns',
    steps: ['Enter your one-time investment amount, expected annual return and years.', 'Review the estimated maturity value and wealth gain.'],
    faq: [['Does it use annual compounding?', 'Yes. Future value is computed as P × (1 + r)^t.']],
  },
  'xirr-calculator': {
    how: 'calculate XIRR',
    steps: ['Enter YYYY-MM-DD, amount rows (negative for investments, positive for returns).', 'View the annualized XIRR percentage immediately.'],
    faq: [['What sign should investments have?', 'Enter outflows (investments) as negative numbers and inflows or current value as positive.']],
  },
  'fabric-yardage-calculator': { how: 'estimate fabric yardage', steps: ['Enter the piece dimensions, quantity and usable fabric width.', 'Review the simple strip estimate in metres and yards.'], faq: [['Does it calculate an optimized cutting layout?', 'No. It estimates simple strips and does not nest pieces, match patterns or include seam allowances.']] },
  'recipe-scaler': { how: 'scale recipe ingredients', steps: ['Enter the original and target serving counts.', 'Paste one ingredient per line with its quantity first, such as “2 cups flour”.'], faq: [['Which ingredient lines are scaled?', 'Lines starting with a numeric amount are scaled. Text without a leading number is kept as written.']] },
  'overtime-pay-calculator': { how: 'estimate overtime pay', steps: ['Enter hourly rate, regular hours and overtime hours.', 'Set the overtime multiplier and review estimated gross pay.'], faq: [['Does this calculate taxes or legal overtime?', 'No. It uses the hours and multiplier you enter and does not apply tax or employment rules.']] },
  'debt-to-income-calculator': { how: 'calculate debt-to-income ratio', steps: ['Enter gross monthly income and monthly debt payments.', 'Optionally add a proposed housing payment to compare the ratio.'], faq: [['Is this a loan approval result?', 'No. Lenders use their own definitions and checks; this is a simple ratio estimate.']] },
  'rent-vs-buy-calculator': { how: 'compare rent and buying costs', steps: ['Enter rent, home price, down payment, mortgage rate and comparison period.', 'Review the simplified cash-cost estimate and read its exclusions.'], faq: [['Does this predict which option is financially best?', 'No. It excludes several costs and assumptions, including price changes, rent increases, transaction fees and investment returns.']] },
  'resistor-color-code-calculator': { how: 'decode resistor colour bands', steps: ['Choose four or five bands.', 'Select the band colours to read resistance and tolerance.'], faq: [['Which band colors are supported?', 'The tool supports standard digit and multiplier colors plus common tolerance bands.']] },
  'led-resistor-calculator': { how: 'calculate an LED series resistor', steps: ['Enter supply voltage, LED forward voltage and current.', 'Choose a resistor at or above the calculated value and check its power rating.'], faq: [['Why should I round the resistor value up?', 'A higher resistance reduces current. Check the LED datasheet and resistor power rating before building a circuit.']] },
  'loan-amortization-schedule': {
    how: 'generate a loan amortization schedule',
    steps: ['Enter loan amount, annual interest rate and tenure in years.', 'Review the monthly principal/interest table or download CSV/PDF.'],
    faq: [['Can I export the schedule?', 'Yes. Both CSV and A4 PDF downloads are supported.']],
  },
  'credit-card-payoff-calculator': {
    how: 'calculate credit card payoff time',
    steps: ['Enter your balance, APR and planned monthly payment.', 'See how many months and how much interest it will take to clear the balance.'],
    faq: [['Why does it show infinity?', 'If your monthly payment is less than or equal to the monthly interest, the balance never shrinks.']],
  },
  'sleep-cycle-calculator': {
    how: 'plan sleep cycles',
    steps: ['Choose whether you are calculating wake-up time or bedtime and pick a time.', 'Pick one of the 90-minute cycle options shown.'],
    faq: [['Does it include time to fall asleep?', 'Yes. It adds 15 minutes for falling asleep.']],
  },
  'water-intake-calculator': {
    how: 'estimate daily water intake',
    steps: ['Enter your body weight in kg and daily exercise minutes.', 'Review your daily target in litres and 250 ml glasses.'],
    faq: [['Is this medical advice?', 'No. It is a general hydration estimate; individual needs vary with climate and health.']],
  },
  'ideal-weight-calculator': {
    how: 'estimate ideal body weight',
    steps: ['Select sex and enter height in centimetres.', 'Compare the four standard clinical formulas shown.'],
    faq: [['Why do the four formulas differ slightly?', 'Devine, Robinson, Miller and Hamwi were derived from different reference populations.']],
  },
  'pregnancy-due-date-calculator': {
    how: 'estimate pregnancy due date',
    steps: ['Enter the first day of your last menstrual period (LMP) and cycle length.', 'View the estimated due date, current week and trimester.'],
    faq: [['How accurate is Naegele’s rule?', 'It gives a standard 40-week estimate; an ultrasound scan provides a more precise clinical date.']],
  },
  'loan-comparison-calculator': {
    how: 'compare two loan offers',
    steps: ['Enter amount, interest rate, tenure and processing fee for Loan A and Loan B.', 'Review which offer has the lower total cost.'],
    faq: [['Are processing fees included?', 'Yes. Total cost adds the processing fee to total EMI payments.']],
  },
  'sip-goal-calculator': {
    how: 'calculate the monthly SIP for a goal',
    steps: ['Enter your target corpus, expected annual return and years.', 'Review the required monthly SIP and total investment.'],
    faq: [['Does it assume monthly compounding?', 'Yes. It converts the annual return to an effective monthly rate.']],
  },
  'retirement-corpus-calculator': {
    how: 'estimate your retirement corpus',
    steps: ['Enter current monthly expenses, years to retire, inflation and safe withdrawal rate.', 'See your inflation-adjusted monthly expense and target corpus.'],
    faq: [['What is a typical safe withdrawal rate?', '4% per year is a common starting benchmark, though many planners use 3–3.5% for longer retirements.']],
  },
  'fuel-split-calculator': {
    how: 'split road trip fuel costs',
    steps: ['Enter distance, vehicle mileage, fuel price, tolls and passenger count.', 'See total trip cost and each person’s share.'],
    faq: [['Are tolls included in the split?', 'Yes. Tolls and parking are added to fuel cost before dividing by passengers.']],
  },
  'pace-calculator': {
    how: 'calculate running pace and race splits',
    steps: ['Enter your distance in kilometres and total time in minutes.', 'View min/km, min/mile and projected 5K through Marathon times.'],
    faq: [['Are race times linear projections?', 'Yes. Projected 5K, 10K, Half and Full Marathon times assume holding the same pace.']],
  },
  'protein-intake-calculator': {
    how: 'estimate daily protein intake',
    steps: ['Enter your body weight in kg and pick your fitness goal.', 'View your daily gram target and per-meal breakdown.'],
    faq: [['Is this medical advice?', 'No. It is a general fitness guideline based on standard g/kg ranges.']],
  },
  'gold-karat-purity-calculator': {
    how: 'calculate gold purity weight',
    steps: ['Enter gold weight in grams and select karat (24K, 22K, 18K, 14K).', 'View pure gold grams, alloy grams and sovereign equivalents.'],
    faq: [['What does 916 hallmark mean?', '916 means 91.6% pure gold, which is 22 Karat (22/24).']],
  },
  'emi-tenure-calculator': {
    how: 'calculate loan payoff tenure from EMI',
    steps: ['Enter loan amount, annual interest rate and affordable monthly EMI.', 'See total payoff months and total interest.'],
    faq: [['What if my EMI is too low?', 'The EMI must exceed one month’s interest for the loan balance to decrease.']],
  },
  'macro-nutrient-calculator': {
    how: 'calculate daily macro grams',
    steps: ['Enter daily calorie target and pick a protein/carbs/fat split.', 'View exact grams per day for each macronutrient.'],
    faq: [['How are calories converted to grams?', 'Protein and carbs use 4 kcal/g; fat uses 9 kcal/g.']],
  },
};
