---
layout: ../../../layouts/BlogPost.astro
title: "How Much Discount Do You Need to Recover After a Price Increase?"
seoTitle: "Discount Needed to Offset a Price Increase: Formula and Examples"
description: "Calculate the reduction needed on a higher price to return to the former price, and see why reversing a price rise uses a different percentage base."
slug: discount-to-offset-price-increase
category: Discount math
focusKeyword: discount needed to offset a price increase
relatedKeywords:
  - reverse a price increase with a discount
  - price increase recovery formula
  - percent increase and decrease calculator
datePublished: "2026-12-07"
dateModified: "2026-12-07"
---

When a price rises, the discount needed to bring it back to its old amount is usually smaller than the percentage increase. If a product goes from $100 to $120, it increased by 20%. To return from $120 to $100, the reduction is $20 divided by the new $120 price, or about 16.67%. The percentages differ because each one uses a different starting price.

This is a common point of confusion in sale pricing, budgets, and business planning. The [price increase recovery calculator](/en/tools/price-increase-recovery-calculator/) finds the reduction from the new price needed to restore the old price. This guide walks through the formula and shows how to check it.

## The recovery discount formula

Let the old price be P and the increased price be N. The amount to remove is N − P. Because a discount percentage is measured against the price before the discount, use the increased price as the denominator:

**Discount to return to old price = (new price − old price) ÷ new price × 100**

For a rise from $100 to $120:

1. Increase amount: $120 − $100 = $20.
2. Divide by the new price: $20 ÷ $120 = 0.1667.
3. Convert to a percentage: 0.1667 × 100 ≈ **16.67%**.
4. Check: $120 × (1 − 0.1667) ≈ $100.

The reduction amount remains $20, but the rate is based on $120. To verify the dollar result, multiply the new price by the recovery rate and subtract it from the new price.

## Why a 20% increase does not need a 20% discount

The increase from $100 to $120 is $20 ÷ $100 = 20%, using the old price as its base. If you then take 20% off $120, you remove $24 and reach $96. That overshoots the old price by $4.

To reverse a percentage increase of r, use the price after the increase as the base. If the old price is P and the new price is P × (1 + r), then the recovery reduction is:

**Recovery rate = increase rate ÷ (1 + increase rate)**

Enter the rate as a decimal. For a 20% increase, 0.20 ÷ 1.20 = 0.1667, or 16.67%. The formula works because the new amount is 120% of the original and the $20 change is 16.67% of that larger amount.

## More examples

### A 10% rise

A $50 item rises by 10% to $55. The reduction needed is $5 ÷ $55 × 100 ≈ 9.09%. Taking 10% off $55 would remove $5.50 and leave $49.50.

### A 25% rise

A service increases from $80 to $100, a 25% rise. A $20 reduction from $100 is exactly 20% of the new price. So a 20% discount returns the amount to $80.

### A price increase of $15

Suppose a product changes from $45 to $60. The increase is $15, or 33.33% of $45. The recovery reduction is $15 ÷ $60 = 25% of the higher price. Reversing the dollar change is straightforward, but the percentage depends on which price is the base.

### A price that has increased more than once

If a $100 item rises 10% and then another 10%, it becomes $121 because the second increase applies to $110. It is a 21% total increase, not 20%. To return from $121 to $100, reduce by $21 ÷ $121 ≈ 17.36%. For sequential rate calculations, multiply the remaining or increased price factors rather than simply adding rates.

## Calculate the target sale price

If you know the increased price and want to restore the old amount, first compute the desired reduction in money and then the rate. For $120 back to $100, the target is a $20 saving. The recovery calculator expresses that saving as a rate of 16.67% from $120.

If you know the new price and a proposed discount instead, calculate the resulting sale price:

**Sale price after discount = new price × (1 − discount rate ÷ 100)**

For $120 with 15% off, the sale price is $120 × 0.85 = $102. That remains $2 above the former $100 price. A discount can bring a price closer to its previous level without fully offsetting the increase.

## Do not confuse “restore the old price” with “restore purchasing power”

Returning to the previous sticker price only reverses the nominal price change. It does not account for inflation, changes in product size, shipping, quality, local taxes, or the cost of offering a temporary sale. If a business is evaluating a new price, it should consider its current costs and goals rather than assume a discount back to an old amount is commercially sustainable.

For a household comparison, check whether the product, package size, warranty, delivery, and terms are still the same. A $100 package that now contains fewer units does not provide the same amount of product as before, even if a coupon restores the package price. Compare the unit price using the [unit price calculator](/en/tools/unit-price-comparator/) for different quantities.

## Common mistakes

- **Using the old price as the discount base.** The markdown rate uses the higher price from which the discount is taken.
- **Repeating the increase percentage in reverse.** A 20% rise and 20% reduction do not cancel because they apply to different amounts.
- **Adding several percentage increases.** Repeated changes compound when each new rate applies to the current price.
- **Rounding too early.** Keep the ratio precise and round the displayed currency only at the end.
- **Ignoring other price changes.** Shipping, fees, taxes, sizes, or product versions may have changed too.
- **Treating a target rate as a guaranteed offer.** A business may not be able or required to discount to a historical price.

## Calculate it in Excel or Google Sheets

Place the old price in A2 and the new price in B2. Use `=(B2-A2)/B2` and format the result as a percentage. If you want a number such as 16.67 rather than a percentage-formatted 16.67%, multiply by 100 and use number formatting: `=(B2-A2)/B2*100`.

To check the sale price from the result in C2, use `=B2*(1-C2)` if C2 is percentage-formatted. If C2 contains the number 16.67, use `=B2*(1-C2/100)`. Confirm the formula returns the old price before using it for multiple rows. See [discount formulas for Excel and Google Sheets](/en/blog/discount-formula-excel-google-sheets/) for more spreadsheet examples.

## A quick mental shortcut

If a price rises by a familiar fraction, divide that rate by one plus the rate. A 10% increase needs about 9.1% off the new price; a 20% increase needs about 16.7%; and a 50% increase needs 33.3%. These are estimates, so check the final price with the exact formula when cents matter.

The key is to keep the bases straight: measure the increase against the old price, and calculate the reversal discount against the new price. Use the [price increase recovery calculator](/en/tools/price-increase-recovery-calculator/) to check your numbers, then compare the final amount with the same product and terms.
