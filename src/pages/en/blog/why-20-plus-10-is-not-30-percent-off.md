---
layout: ../../../layouts/BlogPost.astro
title: "Why a 20% + 10% Discount Is Not 30% Off"
seoTitle: "Why 20% + 10% Equals 28% Off | Double Discount Calculator"
description: "Learn why successive discounts use different price bases, calculate the real saving from 20% plus 10%, and check whether store offers can be combined."
slug: why-20-plus-10-is-not-30-percent-off
category: Discount math
focusKeyword: double discount calculator
relatedKeywords:
  - how to calculate double discounts
  - 20 percent plus 10 percent discount
  - successive discount formula
datePublished: "2026-12-07"
dateModified: "2026-12-07"
---

A promotion says “20% off, then an extra 10%.” It is tempting to add the rates and call the deal 30% off. That usually does not match the checkout calculation. The second reduction is taken from the amount left after the first discount, so its dollar value is smaller. On a $100 item, 20% removes $20 and leaves $80. Ten percent of that $80 is $8. The final price is $72, which means the total saving is $28, or 28% of the original price.

That difference matters when you compare a coupon with a sale, check a receipt, or decide whether a “stacked” offer beats a single discount. This guide shows how to calculate two successive discounts, how to extend the method to three rates, and what to read in the promotion terms before relying on the advertised price. You can verify an example with the [double discount calculator](/en/tools/double-discount-calculator/).

## Why the percentages do not add up

A percentage always applies to a base. The first 20% in the example applies to the starting $100. After the reduction, the price is $80. Unless the offer says otherwise, the next 10% applies to that remaining $80, not to the original $100. It therefore removes $8 rather than $10.

The two savings are $20 and $8. Together they equal $28. Since the original amount was $100, the effective reduction is 28%. Adding 20 and 10 would claim a $30 saving and a $70 final price, which is $2 lower than the sequential calculation.

Try the same offer on a $150 item. A 20% discount removes $30, leaving $120. The additional 10% removes $12, so the customer pays $108. Total savings are $42. Dividing $42 by the original $150 gives an effective discount of 28%. The dollar amounts change with the price; the combined percentage remains 28% when both rates apply successively to the same item.

## The double discount formula

Let the first rate be A and the second rate be B. Convert each percentage to the fraction of the price that remains. After a 20% discount, 80% remains, so the multiplier is 0.80. After a 10% discount, 90% of the new price remains, so its multiplier is 0.90.

**Final price = original price × (1 − A ÷ 100) × (1 − B ÷ 100)**

For $100 with rates of 20% and 10%:

**$100 × 0.80 × 0.90 = $72**

To find the effective combined discount, subtract the final price from the original price, divide by the original price, and multiply by 100:

**Effective discount = (original price − final price) ÷ original price × 100**

There is also a direct formula for the combined rate:

**Combined discount = A + B − (A × B ÷ 100)**

With 20% and 10%, the calculation is 20 + 10 − 2 = 28%. The subtracted 2 percentage points account for the overlap: the second rate does not apply to the original base. The formula is handy for a quick check, while multiplying the remaining-price factors makes the sequence especially clear.

## How three successive discounts work

For three rates, multiply by each remaining-price factor in order. A $100 item with discounts of 20%, 10%, and 5% becomes:

**$100 × 0.80 × 0.90 × 0.95 = $68.40**

The saving is $31.60, or 31.6% of the original $100. It is not 35% off. Each later percentage is calculated from a smaller amount. Use the [triple discount calculator](/en/tools/triple-discount-calculator/) when an offer includes three steps.

For rates A, B, and C, the combined rate can be found by calculating the final price with all three factors, then comparing it with the starting price. This is less error-prone than trying to add several percentages mentally. For a spreadsheet, multiply the price by each remaining fraction in one formula, such as `=A2*(1-B2)*(1-C2)*(1-D2)` when B2, C2, and D2 are percentage-formatted cells.

## Does the order of the discounts matter?

For two pure percentages applied one after another to the same item and the remaining price, reversing the order gives the same mathematical result. For example, $100 × 0.80 × 0.90 equals $100 × 0.90 × 0.80. Multiplication is commutative, so the final price is unchanged.

Retail rules can still make the practical order important. A coupon might apply only to full-price products, exclude clearance items, or be calculated before a store-wide promotion. A loyalty offer could be limited to a category, while a voucher may reduce the basket total only after a minimum spend is met. A fixed $10 coupon is not a percentage, so changing when it is applied can change the effective percentage.

Read the offer terms and check which price the promotion uses. Confirm whether the discounts can be combined, whether the coupon applies to each eligible item or the whole basket, and whether a maximum saving or customer limit applies. If the offer discounts only the cheapest item, the calculation differs from applying each rate to every product.

## Compare the offer with a receipt

Start with the eligible item price before discounts. Record each rate and apply it to the new balance. Then compare the estimated final price with the receipt line. If they differ, look for an excluded product, a minimum-spend rule, tax included in the displayed price, or a rounding difference. Some retailers round each line to cents; others calculate a basket discount and round at the end.

For a basket with different item prices, do not assume that the advertised percentages apply uniformly. The store may apply a coupon to selected lines or discount the lowest-priced qualifying item. Check the receipt’s line-item reductions to see how the total was allocated. A [percentage discount calculator](/en/tools/percentage-calculator/) can find the rate between an original price and a sale price, while the [main discount calculator](/en/#calculator) shows price, savings, and an optional tax estimate together.

## Common mistakes to avoid

- **Adding the rates.** A 20% discount followed by 10% is 28% off when each applies to the remaining price.
- **Using the original price twice.** That treats the second discount as another $10 on a $100 item, even though the price has already fallen to $80.
- **Applying a percentage to the wrong item.** A basket coupon may cover only eligible products, not every line on the receipt.
- **Ignoring fixed-value coupons.** A $10 coupon and a 10% coupon do not behave identically, and their order can affect the rate.
- **Rounding every step too early.** Keep the intermediate calculation precise, then round the displayed money to the currency’s usual minor unit.
- **Assuming a stack is permitted.** The arithmetic cannot override the retailer’s written exclusions or eligibility conditions.

## Check the math in Excel or Google Sheets

Put the original price in A2, the first rate in B2, and the second rate in C2. Format the rate cells as percentages, then use `=A2*(1-B2)*(1-C2)` to calculate the final price. To find the saving, use `=A2-D2` if D2 contains the result. To calculate the effective rate, use `=(A2-D2)/A2` and format that cell as a percentage.

If you type 20 and 10 as whole numbers rather than percentage-formatted values, divide each by 100 in the formula: `=A2*(1-B2/100)*(1-C2/100)`. Mixing a whole number with a percentage-formatted cell is a common reason a spreadsheet returns an implausible result. Microsoft’s guide explains [how to multiply an amount by a percentage in Excel](https://support.microsoft.com/en-us/excel/multiply-by-a-percentage-in-excel). More examples are in our [discount formula guide for Excel and Google Sheets](/en/blog/discount-formula-excel-google-sheets/).

## A quick way to remember it

After each discount, calculate the percentage that remains and multiply by that fraction. For 20% and 10%, keep 80%, then keep 90% of that amount. This method works for two discounts, three discounts, and longer sequences. It also makes clear why a headline that adds the advertised rates may not match the price at checkout.

Use the promotion’s actual conditions, calculate each eligible reduction on the correct base, and compare the result with the receipt. When you need a quick answer, enter the original price and rates in the [double discount calculator](/en/tools/double-discount-calculator/) to see the final amount and total saving.
