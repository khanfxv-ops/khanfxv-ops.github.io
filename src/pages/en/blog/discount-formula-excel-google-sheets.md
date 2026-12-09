---
layout: ../../../layouts/BlogPost.astro
title: "How to Calculate Discounts in Excel and Google Sheets"
seoTitle: "Discount Formulas for Excel and Google Sheets | Ready-to-Use"
description: "Use ready-to-use Excel and Google Sheets formulas for discounted prices, savings, original prices, discount percentages, and stacked offers."
slug: discount-formula-excel-google-sheets
category: Spreadsheets
focusKeyword: discount formula in Excel
relatedKeywords:
  - Google Sheets discount formula
  - calculate sale price in spreadsheet
  - original price before discount formula
datePublished: "2026-12-07"
dateModified: "2026-12-07"
---

A spreadsheet is useful when you need to compare many sale prices, review an invoice, or model discounts for a business. The formulas are short, but the percentage cell’s format matters. If a cell contains a percentage such as 15%, multiply by that cell directly. If it contains the whole number 15, divide by 100 in your formula. Mixing those formats can produce a result that is far too large or too small.

This guide gives ready-to-use formulas for Excel and Google Sheets. The examples use a price in column A and a discount in column B. You can change the cell references to match your sheet. For a quick one-item check without building a spreadsheet, use the [online discount calculator](/en/#calculator/).

## Set up your spreadsheet

Create columns for the product, original price, discount rate, discount amount, and sale price. For example, put the original price in A2 and the rate in B2. Enter `15%` in B2 or select the cell and apply percentage formatting. A percentage-formatted cell stores 15% as 0.15, so Excel and Sheets can calculate the amount without an extra division.

If you prefer to enter `15` to mean fifteen percent, label the column clearly and use a formula that divides by 100. Keep the input convention consistent down the whole column. Do not mix values like `15%` and `15` in the same range unless every formula checks which format is being used.

## Calculate a discount amount

When B2 is percentage-formatted, calculate the saving in C2 with:

`=A2*B2`

If B2 contains the whole number 15, use:

`=A2*B2/100`

With an original price of $80 and a 15% rate, the discount amount is $12. Set the result cell to currency or number format so the amount is easy to read. Microsoft’s support article explains [how to multiply an amount by a percentage in Excel](https://support.microsoft.com/en-us/excel/multiply-by-a-percentage-in-excel).

## Calculate the sale price

The sale price is the original amount minus the saving. If the discount rate in B2 is stored as a percentage, use:

`=A2*(1-B2)`

If B2 contains the whole number 15, use:

`=A2*(1-B2/100)`

For $80 at 15% off, the remaining fraction is 85%, so the sale price is $68. You can also subtract the discount amount cell from the original price: if C2 contains `=A2*B2`, then D2 can contain `=A2-C2`. Both methods should give the same result. Keeping the saving and sale price in separate columns makes an invoice or price comparison easier to audit.

## Find the original price from a sale price

If you know the sale price and the discount rate, divide by the part of the original amount that remains. Put the sale price in D2 and the percentage rate in B2. With B2 formatted as a percentage, use:

`=D2/(1-B2)`

With a whole number such as 20 in B2, use:

`=D2/(1-B2/100)`

A $72 sale price after 20% off implies an original amount of $90 because $72 ÷ 0.80 = $90. The rate must be less than 100%; at a 100% discount, the sale price is zero and the original amount cannot be recovered from that amount alone. Read our guide to [finding an original price before a discount](/en/blog/find-original-price-before-discount/) for ways to check a reference price.

## Calculate the discount rate between two prices

If A2 is the original price and D2 is the sale price, calculate the discount rate with:

`=(A2-D2)/A2`

Format the result cell as a percentage. For a change from $100 to $75, the result is 25%. If you want the number `25` rather than a formatted 25%, multiply by 100:

`=(A2-D2)/A2*100`

Check that the original price is greater than zero and that the sale price is not higher than the original if the value is meant to be a discount. A negative percentage may instead represent a price increase. Use the [percentage discount calculator](/en/tools/percentage-calculator/) to check a pair of prices, or see the [step-by-step formula guide](/en/blog/percentage-discount-between-two-prices/).

## Apply two successive discounts

Do not add two rates when one discount follows another. If A2 contains the starting price, B2 the first rate, and C2 the second rate, use:

`=A2*(1-B2)*(1-C2)`

With $100, 20%, and 10%, the formula returns $72. If the rates are whole numbers, use:

`=A2*(1-B2/100)*(1-C2/100)`

The combined effective rate is the original price minus the final price, divided by the original. If D2 contains the final price, use `=(A2-D2)/A2` and format the result as a percentage. A 20% and then 10% reduction is 28% off, not 30%. Our guide explains [why the advertised percentages are not added together](/en/blog/why-20-plus-10-is-not-30-percent-off/), and the [double discount calculator](/en/tools/double-discount-calculator/) gives the price breakdown without spreadsheet setup.

## Add tax after the discount

For a simple estimate where tax applies to the discounted subtotal, calculate the sale price first and then apply the tax rate. If A2 is the original, B2 the discount, and C2 the tax rate, with both rate cells formatted as percentages, use:

`=A2*(1-B2)*(1+C2)`

With whole-number rates, use `=A2*(1-B2/100)*(1+C2/100)`. For $100, 20% off, and an entered 8% tax rate, the estimated total is $86.40. Local tax rules and invoice treatment differ, so this formula is only an estimate for that calculation. Read our guide on [whether a discount or tax is applied first](/en/blog/discount-first-or-tax-first-vat-sales-tax/) and check the receipt.

## Useful checks and formatting tips

- **Format prices as currency.** This makes the units visible, but it does not change the arithmetic.
- **Format rates as percentages.** A stored value of 0.15 displayed as 15% is easier to use consistently.
- **Use absolute references for shared rates.** If one tax rate in F1 applies to each row, write `=$F$1` in the formula reference so it stays fixed when you fill down.
- **Keep unrounded values in formulas.** Format the display to two decimal places instead of applying `ROUND` to every intermediate step. The till may round at a different stage.
- **Check blank and zero cells.** A missing discount should not silently be mistaken for a valid 0% if the spreadsheet is used for invoicing.
- **Use data validation.** Limiting a discount input to 0% through 100% can help catch typos.
- **Label the base.** A column called “Discount rate” should be clear about whether the rate applies to the regular price, subtotal, or a remaining balance.

Excel and Google Sheets use the same basic multiplication and division operators in these examples. Function separators can differ with spreadsheet locale, but these formulas use no function arguments, so they usually work without changing commas or semicolons. Google’s [Sheets function list](https://support.google.com/docs/table/25273) can help when you extend the sheet with lookups or conditional calculations.

## Common formula errors

If a sale price is larger than the original, first check whether the percentage was typed as 15 instead of 15%. If you use the whole number 15, divide by 100. If the sale price is negative, check that a discount rate has not exceeded 100%. If the formula returns an error for the original price, check for a 100% rate or a blank cell in the denominator.

Be careful when copying formulas down a table. A reference such as `$F$1` is fixed, while `B2` changes to B3, B4, and so on. That is usually what you want for row-specific rates and a shared tax rate. Review several rows manually before relying on a large import or using the values on invoices.

## Build a reusable price comparison

For a shopping comparison, add columns for item name, store, size, original price, discount rate, sale price, shipping, tax estimate, and final total. If products come in different sizes, calculate the price per unit as well; our [unit price calculator](/en/tools/unit-price-comparator/) compares packages using a shared measurement. For a business price list, add unit cost and gross margin after discount using the [profit margin calculator](/en/tools/profit-margin-calculator/).

The spreadsheet is only as reliable as its inputs. Record where a rate came from and the date you checked it, confirm whether tax or shipping is included, and keep the formulas visible for review. With the correct base and consistent cell formats, these discount formulas make it easier to compare promotions, verify receipts, and explain how a sale price was calculated.
