import type { ToolArticle } from './toolArticles';
import type { ToolKind } from './tools';

const internal = (text: string, href: string) => ({ text, href });
const external = (text: string, href: string) => ({ text, href, external: true });

export const toolArticlesEn: Record<ToolKind, ToolArticle> = {
	percentage: {
		title: 'How to Calculate Percentages on Prices and Savings',
		intro: 'A percentage calculator answers a practical question: how much is a rate of a given amount? For shopping, that amount might be a sale saving, a fee, or a price change. Enter the base amount and percentage to find the value without converting the rate by hand.',
		sections: [
			{ heading: 'Find the percentage amount and the price left', paragraphs: [
				['Divide the percentage by 100 to write it as a decimal, then multiply by the base amount. For example, 15% of $80 is 0.15 × $80, or $12. When the rate is a discount, subtract $12 from $80 to get a sale price of $68. This calculator shows the percentage amount so you can see exactly what the rate represents.'],
				['The same calculation works for rates above 100%, such as markups or proportional comparisons. If you are calculating a discount, the practical limit is 100%: a larger discount would make the price negative. For a step-by-step explanation of percentages and proportions, review the ', external('Khan Academy lessons on percentages', 'https://www.khanacademy.org/math/arithmetic/cc-6th-percent-word-problems'), '.'],
			]},
			{ heading: 'Use the right base for the question', paragraphs: [
				['A percentage only makes sense when you know its base. Saving 20% of $100 is $20, while 20% of $60 is $12. If a store shows an old price and a new price but no discount rate, read our ', internal('guide to calculating a discount between two prices', '/en/blog/percentage-discount-between-two-prices/'), '. To estimate a checkout total after a reduction, use the ', internal('discount calculator with tax', '/en/tools/vat-sales-tax-calculator/'), '.'],
				['Percentage changes depend on direction. A rise from $80 to $100 is 25%, because the $20 difference is divided by the starting $80. A fall from $100 to $80 is 20%, because that same difference is divided by $100. Use the ', internal('price increase recovery calculator', '/en/tools/price-increase-recovery-calculator/'), ' to find the discount that returns a higher price to its earlier amount.'],
			]},
			{ heading: 'Check percentages in a spreadsheet', paragraphs: [
				['In Excel or Google Sheets, put the amount in A2 and the rate in B2. If B2 is formatted as 15%, enter =A2*B2. If it contains the whole number 15, use =A2*B2/100. Microsoft explains ', external('how to multiply an amount by a percentage in Excel', 'https://support.microsoft.com/en-us/excel/multiply-by-a-percentage-in-excel'), '. For sale-price, original-price, and stacked-discount examples, see our ', internal('discount formulas for Excel and Google Sheets', '/en/blog/discount-formula-excel-google-sheets/'), '.'],
			]},
		],
	},
	tax: {
		title: 'How Discounts and Sales Tax Combine at Checkout',
		intro: 'This discount calculator with tax estimates a purchase total from a price, discount, and sales-tax or VAT rate. It separates the discounted subtotal, savings, estimated tax, and final total. Use it to compare amounts, but remember that taxable bases and invoice rules depend on local law and the details of the transaction.',
		sections: [
			{ heading: 'Calculate the discounted subtotal first', paragraphs: [
				['Subtract the discount from the original price to get the subtotal. For example, a $120 product with a 25% discount costs $90 before tax: $120 × (1 − 25/100) = $90. At an entered tax rate of 8%, estimated tax is $7.20 and the estimated total is $97.20. Enter the rate that applies to your purchase and check the subtotal before interpreting the total.'],
				['This calculator applies the rate you enter to the discounted amount. It does not check a tax database or determine whether an item is taxable. If a second coupon also applies, calculate the eligible discounts in the order stated by the store with the ', internal('double discount calculator', '/en/tools/double-discount-calculator/'), ' first, then use the resulting subtotal as an estimate.'],
			]},
			{ heading: 'Does the discount come before tax?', paragraphs: [
				['The practical answer depends on the tax rules where the sale takes place and how the seller must record it. In many basic examples, the taxable subtotal is reduced by the discount before tax is calculated. However, a displayed price might already include tax, and some products or coupons have special rules. Review the receipt and local guidance instead of treating one formula as universal.'],
				['The European Commission publishes ', external('VAT rates applied in EU countries', 'https://taxation-customs.ec.europa.eu/taxation/vat/vat-directive/vat-rates_en'), '. That table can help verify a standard rate, but it does not decide how a particular promotion is treated. Our ', internal('guide to whether tax or a discount is applied first', '/en/blog/discount-first-or-tax-first-vat-sales-tax/'), ' explains common checkout examples.'],
			]},
			{ heading: 'What this checkout estimate leaves out', paragraphs: [
				['Shipping, deposits, service charges, duties, and other basket items are not included. A retailer may also round each line separately rather than round only the final total. Compare this estimate with your receipt and confirm which products are taxable. It is a shopping aid, not a tax filing calculation or proof of compliance.'],
				['If you know the regular price and discount but only need the amount saved before tax, use the ', internal('main discount calculator', '/en/#calculator'), '. It can also work backward to estimate the original price from the sale price and rate.'],
			]},
		],
	},
	'double-discount': {
		title: 'How to Calculate Two Successive Discounts',
		intro: 'A double discount calculator is useful when a sale is combined with a coupon, member offer, or another percentage reduction. Enter the rates in the order stated in the offer. Each discount applies to the remaining price, so adding the two percentages gives the wrong result.',
		sections: [
			{ heading: 'Apply the second rate to the reduced price', paragraphs: [
				['Suppose a $150 item is marked 20% off and a coupon takes another 10% off. The first reduction is $30, leaving $120. The coupon then removes 10% of $120, or $12, so the final price is $108. Total savings are $42, which is 28% of the original $150.'],
				['For rates A and B, multiply the original price by (1 − A/100) and then by (1 − B/100). The combined percentage is A + B − (A × B / 100). For 20% and 10%, that gives 20 + 10 − 2 = 28%. Our ', internal('guide to why 20% plus 10% is not 30% off', '/en/blog/why-20-plus-10-is-not-30-percent-off/'), ' walks through the arithmetic.'],
			]},
			{ heading: 'Check how the retailer combines offers', paragraphs: [
				['For pure percentages on one item, applied successively to the price left each time, changing the order does not change the mathematical product. Store rules can change what is eligible: a coupon may exclude sale items, require a minimum spend, or apply to only one category. A fixed-dollar coupon also behaves differently from a percentage.'],
				['Read the offer terms to confirm which products qualify, whether the promotions can be combined, and whether there is a per-customer limit. If the store discounts the cheapest item in a basket, that is not the same as reducing every item. Use the ', internal('triple discount calculator', '/en/tools/triple-discount-calculator/'), ' when three successive rates apply.'],
			]},
			{ heading: 'Avoid rounding too early', paragraphs: [
				['Keep the intermediate calculation precise, then round the displayed money to the currency’s usual decimal places. Rounding the first discount to a whole dollar before applying the next rate can create a small difference from the till. When you compare a shelf label with a receipt, use the same eligible items and check whether tax is included.'],
				['For a spreadsheet, multiply the price by both remaining-price factors, such as =A2*(1-B2)*(1-C2) when the percentage cells contain decimal rates. This avoids summing the advertised percentages and makes the final price easy to audit.'],
			]},
		],
	},
	'triple-discount': {
		title: 'How to Calculate Three Successive Discounts',
		intro: 'A triple discount calculator combines three reductions, such as a sale, membership offer, and coupon. Enter each percentage in the order the terms require. The calculator applies every rate to the price remaining after the preceding reduction and reports the final price, savings, and effective percentage.',
		sections: [
			{ heading: 'Multiply the remaining-price factors', paragraphs: [
				['For discounts A, B, and C, calculate final price as original price × (1 − A/100) × (1 − B/100) × (1 − C/100). On a $100 item with 20%, 10%, and 5% reductions, the calculation is $100 × 0.80 × 0.90 × 0.95 = $68.40. The total saving is $31.60, or 31.6% of the starting price.'],
				['Do not add 20 + 10 + 5 and call the result a 35% discount. The percentages are calculated on changing bases, so the later reductions remove less money. Use this calculator to check a multi-coupon checkout, and read our ', internal('explanation of why successive discounts are not simply added', '/en/blog/why-20-plus-10-is-not-30-percent-off/'), ' for a two-rate example.'],
			]},
			{ heading: 'Follow the offer terms', paragraphs: [
				['The order of pure percentage multiplication does not change the final product when every rate applies to the same item and the remaining price. Retail rules can still prescribe a sequence, prevent coupons from stacking, exclude certain brands, or limit an offer to full-price products. Check these conditions before expecting the estimated price.'],
				['If the promotion is based on quantity, such as 3-for-2, it is not three successive percentage discounts. Use the ', internal('multibuy offer calculator', '/en/tools/multibuy-offer-calculator/'), ' instead. If only two rates apply, the ', internal('double discount calculator', '/en/tools/double-discount-calculator/'), ' keeps the comparison simple.'],
			]},
			{ heading: 'Compare the result with the receipt', paragraphs: [
				['The estimated saving is the original eligible price minus the final discounted price. It does not automatically include sales tax, shipping, or a minimum-spend condition. Retailers may calculate a coupon on a selected line or round each line separately, so the checkout total can differ by a few cents.'],
				['For a clear check, note the original item price, each applied percentage, and the final receipt line. Confirm that all three discounts are permitted together and that the correct item received each reduction. The result helps you compare the offer; the store’s written terms determine what you can actually redeem.'],
			]},
		],
	},
	'unit-price': {
		title: 'How to Compare Unit Prices Across Package Sizes',
		intro: 'A unit price calculator compares the amount of product you receive for the price paid. It is especially useful when package sizes differ or a shelf promotion makes two products look difficult to compare. Enter each price and quantity using the same unit of measurement.',
		sections: [
			{ heading: 'Convert both packages to the same unit', paragraphs: [
				['Divide the package price by its quantity. A 500 g bag for $4.50 costs $0.009 per gram; a 1,000 g bag for $7.99 costs about $0.008 per gram. The larger bag has the lower unit price, even though its checkout price is higher. If one label uses ounces and the other uses grams, convert them before comparing.'],
				['Some stores show the unit price on the shelf tag, often per kilogram, liter, or item. Check that both tags use the same basis and package contents. When you compare refills with standard containers, include any difference in product concentration or included accessories.'],
			]},
			{ heading: 'Include discounts and multibuy offers', paragraphs: [
				['Use the actual promotional price rather than the crossed-out list price, and make sure the offer applies to the size you plan to buy. For a 3-for-2 deal, divide the total amount paid by the total quantity received. Our ', internal('guide to 3-for-2 versus 50% off the second item', '/en/blog/3-for-2-vs-50-percent-off-second-item/'), ' shows how basket size affects the comparison.'],
				['If the offer charges full price for leftover items or requires buying a fixed group, use the ', internal('multibuy offer calculator', '/en/tools/multibuy-offer-calculator/'), ' to find the basket total. A low unit price only saves money when you can use the quantity before it expires or goes to waste.'],
			]},
			{ heading: 'Consider quality, waste, and the amount you need', paragraphs: [
				['The cheapest unit is not always the best purchase. Compare storage space, shelf life, product quality, and the amount you will realistically use. A bulk pack can cost less per gram but tie up more money or create waste. For household products, a pump or concentrated formula can also change how much each use costs.'],
				['Unit price is a comparison tool, not a recommendation to buy more. Check the receipt for discounts, tax, and deposit charges that might affect the final cost. When two packages contain the same useful amount and quality, the lower unit price usually gives you more product for each dollar.'],
			]},
		],
	},
	'multi-buy': {
		title: 'How to Calculate 3-for-2 and Other Multibuy Deals',
		intro: 'A multibuy offer calculator works out what quantity promotions really cost. Enter the unit price, the number of items you plan to take, and the group size and number of paid items in the offer. It accounts for full eligible groups and any leftover products.',
		sections: [
			{ heading: 'Calculate a 3-for-2 promotion', paragraphs: [
				['If an item costs $6 and the offer is 3-for-2, three items cost $12 instead of $18. The saving is $6, or one-third of the regular basket price. The average cost is $4 per item, provided you buy all three eligible products and the offer applies to each group.'],
				['The effective discount depends on the group. A buy-one-get-one offer is 50% off two items only when both have the same price and the cheaper one is free. For different prices, a 50% reduction on the second item may save more or less. Compare each promotion using the quantity you will actually buy.'],
			]},
			{ heading: 'Account for extra items in the basket', paragraphs: [
				['Many offers repeat for every complete group. If you buy five items in a 3-for-2 promotion, one group receives the discount and the other two items are charged at full price. The total is four item prices, not five-thirds of a group rounded down. Check whether the retailer allows multiple offer groups in one transaction.'],
				['Compare the effective unit price with another promotion using our ', internal('unit price calculator', '/en/tools/unit-price-comparator/'), '. Our guide to ', internal('3-for-2 versus 50% off the second item', '/en/blog/3-for-2-vs-50-percent-off-second-item/'), ' explains why the best deal can change with basket size and item price.'],
			]},
			{ heading: 'Check eligibility before deciding', paragraphs: [
				['Look for restrictions on product sizes, flavors, loyalty membership, and the number of uses per transaction. A promotion may exclude clearance items or require all items to be from a selected range. If the cheapest eligible item is free, different prices in your basket can change the saving.'],
				['A promotion only saves money when the extra goods are useful to you. Compare the promoted total with the amount you would have spent on the items you needed anyway, and consider expiry dates, storage, and waste. The calculator estimates the offer mechanics; the retailer’s conditions determine whether your basket qualifies.'],
			]},
		],
	},
	'profit-margin': {
		title: 'How a Discount Changes Profit Margin',
		intro: 'A profit margin calculator helps a retailer test a proposed sale before publishing it. Enter unit cost, normal selling price, and discount rate to estimate the sale price, gross profit per unit, margin, and markup. This makes the trade-off between a lower price and the contribution left from each sale easier to see.',
		sections: [
			{ heading: 'Separate margin from markup', paragraphs: [
				['Gross margin is profit divided by selling price. Markup is profit divided by cost. If an item costs $60 and sells for $100, gross profit is $40, margin is 40%, and markup is 66.7%. These percentages differ because the denominator differs. Keep the definitions clear when comparing a promotion with a business target.'],
				['A 20% discount on the $100 selling price produces a $80 sale price. With a $60 unit cost, profit falls to $20 and margin falls to 25%. The discount percentage is measured against the selling price, but margin is measured against the new sale price.'],
			]},
			{ heading: 'Include the costs that change with each order', paragraphs: [
				['A simple calculator uses the unit cost you enter. Depending on the business, variable costs may also include packaging, payment fees, picking, fulfillment, shipping subsidies, and marketplace commissions. Fixed overhead such as rent is not part of a simple per-item margin, but still matters when you check whether total sales can sustain the business.'],
				['After the promotion, compare contribution per item and total contribution with your normal sales. A lower unit margin might be worthwhile to clear inventory or encourage repeat visits, but measure those outcomes instead of assuming they will happen. Our ', internal('guide to offering discounts without losing profit margin', '/en/blog/offer-discounts-without-losing-profit-margin/'), ' provides a planning checklist.'],
			]},
			{ heading: 'Set a discount limit before promoting', paragraphs: [
				['Model a few discount rates and choose a minimum acceptable sale price or margin. Consider whether the promotion applies to all customers, a limited product range, or a minimum basket. State the offer terms clearly and verify that the displayed price and checkout calculation match.'],
				['For a price break based on order size, compare the proposal with the ', internal('wholesale and volume discount calculator', '/en/tools/volume-discount-calculator/'), '. A quantity discount may have different cost assumptions than a one-item sale. Ask an accountant which cost basis and margin measure fit your records.'],
			]},
		],
	},
	'volume-discount': {
		title: 'How to Price Wholesale and Volume Discounts',
		intro: 'A volume discount calculator estimates the price and contribution on a large order. Enter regular unit price, quantity, unit cost, and proposed discount. The estimate helps a small business compare order tiers while keeping the costs and margin behind each offer visible.',
		sections: [
			{ heading: 'Calculate the order total at each tier', paragraphs: [
				['A 10% reduction on a $20 unit price gives a discounted unit price of $18. For 50 units, the order total is $900 before tax, delivery, or other fees. Compare the revenue with the product cost: at a $12 unit cost, the product cost is $600 and the contribution before other expenses is $300.'],
				['Set clear quantity breaks such as 10, 25, and 50 units, then check how the price changes at each break. Specify whether the lower price applies to every unit in a qualifying order or only to units above the threshold. This distinction affects the effective discount and the customer’s invoice.'],
			]},
			{ heading: 'Protect contribution as order size grows', paragraphs: [
				['A larger order does not always cost less to serve. Include variable costs such as packaging, handling, card fees, freight subsidies, sales commissions, and expected returns where relevant. The calculator only accounts for the unit cost you enter; update that amount when fulfillment changes at a larger tier.'],
				['Check whether a proposed rate leaves enough contribution for overhead and profit. A price below variable cost may sometimes be a deliberate short-term decision, but it needs a defined reason and a plan. Our ', internal('guide to wholesale and volume discounts', '/en/blog/wholesale-volume-discounts/'), ' covers tier design and common pricing checks.'],
			]},
			{ heading: 'Publish terms customers can verify', paragraphs: [
				['State qualifying quantities, product combinations, delivery charges, taxes, payment terms, and the dates of the offer. If customers can combine a volume price with a coupon, explain the order and eligibility rules. A transparent quote makes the saving easier to understand and reduces invoice questions.'],
				['Compare your proposal with the normal price and expected costs before sending a quote. If the business offers both a one-item sale and an order tier, use the ', internal('profit margin calculator', '/en/tools/profit-margin-calculator/'), ' to review the effect on the per-unit margin. Ask a qualified accountant which cost and contribution measures suit your records.'],
			]},
		],
	},
	'price-recovery': {
		title: 'How Much Discount Reverses a Price Increase?',
		intro: 'A price increase recovery calculator finds the reduction needed to bring a higher price back to its earlier amount. The calculation uses the new price as its base, so the required discount percentage is smaller than the percentage increase originally applied.',
		sections: [
			{ heading: 'Use the new price as the discount base', paragraphs: [
				['Suppose a product rises from $100 to $120. The increase is $20, or 20% of the old price. To return from $120 to $100, divide the same $20 by the new $120: $20 ÷ $120 × 100 = 16.67%. A 20% discount on $120 would reduce the price to $96, which goes below the earlier price.'],
				['The formula is (new price − old price) ÷ new price × 100. The base matters because a percentage change is measured against the amount from which the change starts. Microsoft’s spreadsheet guide explains ', external('how to calculate percentage increases and decreases', 'https://support.microsoft.com/en-us/excel/calculate-percentages'), '.'],
			]},
			{ heading: 'Check the amounts before comparing a promotion', paragraphs: [
				['Enter the previous price and the current higher price. The result shows the percentage discount needed on the current amount and the reduction in currency. If the new price is not greater than the old one, there is no increase to reverse. Tax and other charges are not included in this comparison.'],
				['This calculation does not prove that a retailer’s reference price is genuine or that a promotion follows local pricing law. Keep receipts or dated price records if you need to compare a price history. For a standard old-price versus sale-price discount, use the ', internal('percentage discount calculator', '/en/tools/percentage-calculator/'), ' or the ', internal('main discount calculator', '/en/#calculator'), '.'],
			]},
			{ heading: 'Avoid confusing increases and discounts', paragraphs: [
				['A 20% increase followed by a 20% decrease does not return to the starting amount. Starting at $100, a 20% rise produces $120; taking 20% off $120 removes $24 and leaves $96. The two rates use different bases. Calculate each step from the amount that exists at that stage.'],
				['When several offers apply after a price increase, enter each rate in order with the ', internal('double discount calculator', '/en/tools/double-discount-calculator/'), '. Compare the actual final amount with the earlier price, not only the advertised percentage.'],
			]},
		],
	},
	rewards: {
		title: 'How to Calculate the Real Value of Coupons and Rewards',
		intro: 'A cashback and rewards calculator compares the value a promotion actually returns after fees and extra spending. Enter the purchase amount, coupon rate, cashback rate, redeemable points, fees, and required extra spend. The estimate separates a checkout saving from benefits that may arrive later.',
		sections: [
			{ heading: 'Separate the coupon from cashback', paragraphs: [
				['A coupon usually reduces the price at checkout. Cashback is often earned on a qualifying purchase and credited later. For a $100 purchase with a 10% coupon, the eligible subtotal is $90. If 2% cashback is then calculated on that subtotal, the reward is $1.80, so combined value is $11.80 before fees or restrictions.'],
				['The order and base matter. A reward may be calculated on the amount before or after a coupon, may exclude tax and shipping, or may only be credited when a threshold is met. Read the program terms and use the amount the provider says qualifies. Do not treat a future reward as an immediate reduction on your receipt.'],
			]},
			{ heading: 'Value points at their actual redemption rate', paragraphs: [
				['Points have monetary value only if you can redeem them for something you would otherwise buy. Use the current redemption value rather than a promotional estimate. If points expire, require a minimum balance, or can only be used on selected products, those restrictions affect how useful they are.'],
				['Subtract fees and any additional spending required to unlock the reward. If you spend $15 more just to earn $2 of points, the extra purchase can outweigh the reward. Our ', internal('guide to the real value of loyalty points, coupons, and cashback', '/en/blog/loyalty-points-coupons-cashback-real-discount/'), ' explains how to compare the net benefit.'],
			]},
			{ heading: 'Compare rewards with a simple discount', paragraphs: [
				['A guaranteed price reduction is easier to value than a reward with conditions. Compare the total after an instant coupon with the price after a rewards offer, and account for fees, interest, expiry dates, and extra purchases. Credit-card rewards should be considered after any annual fees or interest, not just by their advertised rate.'],
				['If the coupon is a straightforward percentage, check its amount with the ', internal('percentage calculator', '/en/tools/percentage-calculator/'), '. A stacked coupon can be checked with the ', internal('double discount calculator', '/en/tools/double-discount-calculator/'), '. The value shown here is an estimate based on your entries and the program rules.'],
			]},
		],
	},
};
