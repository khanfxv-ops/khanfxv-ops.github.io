export type DiscountResult = {
	originalPrice: number;
	discountedPrice: number;
	savings: number;
	discountPercent: number;
};

export const roundCurrencyAmount = (amount: number) => Math.round((amount + Number.EPSILON) * 100) / 100;

export function calculateDiscountedPrice(originalPrice: number, discountPercent: number): DiscountResult | null {
	if (
		!Number.isFinite(originalPrice) ||
		!Number.isFinite(discountPercent) ||
		originalPrice < 0 ||
		discountPercent < 0 ||
		discountPercent > 100
	) {
		return null;
	}

	const savings = roundCurrencyAmount((originalPrice * discountPercent) / 100);
	const discountedPrice = roundCurrencyAmount(originalPrice - savings);

	return { originalPrice, discountedPrice, savings, discountPercent };
}

export function calculateOriginalPrice(discountedPrice: number, discountPercent: number): DiscountResult | null {
	if (
		!Number.isFinite(discountedPrice) ||
		!Number.isFinite(discountPercent) ||
		discountedPrice < 0 ||
		discountPercent < 0 ||
		discountPercent >= 100
	) {
		return null;
	}

	const originalPrice = roundCurrencyAmount(discountedPrice / (1 - discountPercent / 100));
	const savings = roundCurrencyAmount(originalPrice - discountedPrice);

	return { originalPrice, discountedPrice, savings, discountPercent };
}

export function calculateDiscountFromPrices(originalPrice: number, discountedPrice: number): DiscountResult | null {
	if (
		!Number.isFinite(originalPrice) ||
		!Number.isFinite(discountedPrice) ||
		originalPrice <= 0 ||
		discountedPrice < 0 ||
		discountedPrice > originalPrice
	) {
		return null;
	}

	const savings = roundCurrencyAmount(originalPrice - discountedPrice);
	const discountPercent = (savings / originalPrice) * 100;

	return { originalPrice, discountedPrice, savings, discountPercent };
}

export function calculateStackedDiscount(originalPrice: number, discountRates: number[]): DiscountResult | null {
	if (
		!Number.isFinite(originalPrice) ||
		originalPrice < 0 ||
		discountRates.length < 1 ||
		discountRates.some((rate) => !Number.isFinite(rate) || rate < 0 || rate > 100)
	) {
		return null;
	}

	let discountedPrice = originalPrice;
	let remainingPriceFactor = 1;
	for (const rate of discountRates) {
		discountedPrice = roundCurrencyAmount(discountedPrice * (1 - rate / 100));
		remainingPriceFactor *= 1 - rate / 100;
	}

	const savings = roundCurrencyAmount(originalPrice - discountedPrice);
	const discountPercent = (1 - remainingPriceFactor) * 100;
	return { originalPrice, discountedPrice, savings, discountPercent };
}

export function formatCurrency(amount: number, currency: string, locale = 'es-ES'): string {
	return new Intl.NumberFormat(locale, {
		style: 'currency',
		currency,
		minimumFractionDigits: 2,
		maximumFractionDigits: 2,
	}).format(amount);
}
