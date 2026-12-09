export type ToolKind =
	| 'percentage'
	| 'tax'
	| 'double-discount'
	| 'triple-discount'
	| 'unit-price'
	| 'multi-buy'
	| 'profit-margin'
	| 'volume-discount'
	| 'price-recovery'
	| 'rewards';

export interface ToolDefinition {
	slug: string;
	kind: ToolKind;
	category: string;
	title: string;
	seoTitle: string;
	description: string;
	intro: string;
	formula: string;
	example: string;
	guide: string;
	guideUrl: string;
}

export const tools: ToolDefinition[] = [
	{
		slug: 'percentage-calculator',
		kind: 'percentage',
		category: 'Matemáticas cotidianas',
		title: 'Calculadora de porcentajes',
		seoTitle: 'Calculadora de porcentajes para precios y ahorros',
		description: 'Calcula el porcentaje de cualquier precio, compara ahorros y obtén importes porcentuales habituales con esta herramienta online gratuita.',
		intro: 'Calcula en un paso el porcentaje de un precio. Introduce un importe y un porcentaje para ver el resultado, como el 15 % de 80 € o una comisión del 7,5 % sobre un pedido.',
		formula: 'Importe porcentual = importe base × porcentaje ÷ 100',
		example: 'Para calcular el 15 % de 80 €: 80 € × 15 ÷ 100 = 12 €.',
		guide: 'Cómo calcular el porcentaje de descuento entre dos precios',
		guideUrl: '/blog/percentage-discount-between-two-prices/',
	},
	{
		slug: 'vat-sales-tax-calculator',
		kind: 'tax',
		category: 'Total de compra',
		title: 'Calculadora de IVA e impuestos sobre las ventas',
		seoTitle: 'Calculadora de IVA e impuestos sobre precios rebajados',
		description: 'Estima el total de una compra después de aplicar un descuento y un impuesto. Introduce el precio y los porcentajes para ver el subtotal rebajado, el impuesto estimado y el total.',
		intro: 'Estima los impuestos sobre un precio rebajado. La herramienta aplica el porcentaje indicado al subtotal después del descuento y muestra cada importe por separado.',
		formula: 'Total estimado = precio × (1 − descuento ÷ 100) × (1 + tipo de impuesto ÷ 100)',
		example: 'Un precio de 120 € con un 25 % de descuento queda en 90 € antes de impuestos. Con un tipo indicado del 8 %, el total estimado es 97,20 €.',
		guide: '¿Se aplica primero el descuento o el impuesto? IVA e impuestos sobre las ventas',
		guideUrl: '/blog/discount-first-or-tax-first-vat-sales-tax/',
	},
	{
		slug: 'double-discount-calculator',
		kind: 'double-discount',
		category: 'Descuentos acumulados',
		title: 'Calculadora de descuento doble',
		seoTitle: 'Calculadora de descuento doble: aplica dos descuentos',
		description: 'Aplica dos descuentos seguidos y calcula el precio final, el ahorro total y el porcentaje efectivo sin sumar los porcentajes entre sí.',
		intro: 'Comprueba el precio de una oferta más un cupón u otros dos descuentos consecutivos. Cada porcentaje se aplica al precio restante después del descuento anterior.',
		formula: 'Precio final = precio original × (1 − primer porcentaje ÷ 100) × (1 − segundo porcentaje ÷ 100)',
		example: 'Un precio de 100 € con un 20 % y después un 10 % de descuento queda en 72 €, con un descuento efectivo del 28 %.',
		guide: 'Por qué un descuento del 20 % + 10 % no equivale al 30 %',
		guideUrl: '/blog/why-20-plus-10-is-not-30-percent-off/',
	},
	{
		slug: 'triple-discount-calculator',
		kind: 'triple-discount',
		category: 'Descuentos acumulados',
		title: 'Calculadora de descuento triple',
		seoTitle: 'Calculadora de descuento triple: calcula tres ofertas',
		description: 'Calcula tres descuentos consecutivos sobre un artículo y consulta el precio final, el ahorro total y el descuento efectivo combinado.',
		intro: 'Usa esta calculadora para tres rebajas, como una oferta, un descuento para socios y un cupón. Introduce los porcentajes en el orden en que se aplican.',
		formula: 'Precio final = precio original × (1 − d₁ ÷ 100) × (1 − d₂ ÷ 100) × (1 − d₃ ÷ 100)',
		example: 'Un precio de 100 € con descuentos sucesivos del 20 %, 10 % y 5 % queda en 68,40 €; el ahorro total es de 31,60 €.',
		guide: 'Por qué un descuento del 20 % + 10 % no equivale al 30 %',
		guideUrl: '/blog/why-20-plus-10-is-not-30-percent-off/',
	},
	{
		slug: 'unit-price-comparator',
		kind: 'unit-price',
		category: 'Comparar productos',
		title: 'Comparador de precio por unidad',
		seoTitle: 'Calculadora de precio por unidad: compara formatos',
		description: 'Compara el coste por unidad de dos productos con distintos precios o tamaños de envase y descubre cuál tiene el precio unitario más bajo.',
		intro: 'Compara formatos de distinto tamaño según su precio por unidad. Introduce ambos precios y cantidades con la misma unidad de medida, como gramos o mililitros.',
		formula: 'Precio por unidad = precio del envase ÷ cantidad del envase',
		example: 'Un envase de 500 g por 4,50 € cuesta 0,009 € por gramo; uno de 1.000 g por 7,99 € cuesta aproximadamente 0,008 € por gramo.',
		guide: '3x2 frente a un 50 % de descuento en el segundo artículo',
		guideUrl: '/blog/3-for-2-vs-50-percent-off-second-item/',
	},
	{
		slug: 'multibuy-offer-calculator',
		kind: 'multi-buy',
		category: 'Comparar ofertas',
		title: 'Calculadora de ofertas por cantidad',
		seoTitle: 'Calculadora de ofertas 3x2 y promociones por cantidad',
		description: 'Calcula el coste y el ahorro efectivo de ofertas como 3x2, 2x1 y otras promociones por cantidad.',
		intro: 'Compara una promoción por cantidad con el precio habitual. Introduce el precio unitario, el número de artículos de la cesta y cuántos debes comprar y pagar.',
		formula: 'Total de la oferta = grupos completos × unidades pagadas × precio unitario + unidades sobrantes × precio unitario',
		example: 'Con artículos de 6 €, una oferta 3x2 cuesta 12 € por tres artículos en vez de 18 € y ahorra 6 €.',
		guide: '3x2 frente a un 50 % de descuento en el segundo artículo',
		guideUrl: '/blog/3-for-2-vs-50-percent-off-second-item/',
	},
	{
		slug: 'profit-margin-calculator',
		kind: 'profit-margin',
		category: 'Para negocios',
		title: 'Calculadora de margen y recargo',
		seoTitle: 'Calculadora del margen de beneficio tras un descuento',
		description: 'Calcula el precio de venta, el beneficio por unidad, el margen bruto y el recargo antes y después de aplicar un descuento.',
		intro: 'Comprueba cómo cambia el beneficio por unidad, el margen bruto y el recargo con un precio rebajado. Introduce el coste por unidad, el precio de venta habitual y el descuento propuesto.',
		formula: 'Margen bruto = (precio de venta − coste unitario) ÷ precio de venta × 100',
		example: 'Un precio de 100 € y un coste variable unitario de 60 € dan un margen del 40 %. Con un descuento del 20 %, el margen baja al 25 %.',
		guide: 'Cómo ofrecer descuentos sin perder margen de beneficio',
		guideUrl: '/blog/offer-discounts-without-losing-profit-margin/',
	},
	{
		slug: 'volume-discount-calculator',
		kind: 'volume-discount',
		category: 'Para negocios',
		title: 'Calculadora de descuentos mayoristas y por volumen',
		seoTitle: 'Calculadora de descuentos mayoristas y por volumen',
		description: 'Estima el precio unitario rebajado, el total del pedido, el coste del producto y el margen de contribución para pedidos al por mayor.',
		intro: 'Calcula un pedido grande con el precio unitario, la cantidad, el coste y el descuento. Consulta el total y el margen de contribución estimado antes de ofrecer un tramo de precios.',
		formula: 'Margen de contribución del pedido = cantidad × (precio unitario rebajado − coste unitario)',
		example: 'A 20 € por unidad con un 10 % de descuento por volumen, 50 unidades cuestan 900 € antes de impuestos o envío.',
		guide: 'Cómo calcular descuentos mayoristas y por volumen',
		guideUrl: '/blog/wholesale-volume-discounts/',
	},
	{
		slug: 'price-increase-recovery-calculator',
		kind: 'price-recovery',
		category: 'Cambios de precio',
		title: 'Calculadora del descuento para revertir un aumento de precio',
		seoTitle: 'Descuento necesario para revertir un aumento de precio',
		description: 'Calcula el descuento que hay que aplicar al nuevo precio para volver al importe anterior después de una subida.',
		intro: 'Averigua cuánto hay que rebajar un precio que ha subido para volver a su importe anterior. El porcentaje de recuperación toma como base el precio nuevo.',
		formula: 'Descuento de recuperación = (precio nuevo − precio anterior) ÷ precio nuevo × 100',
		example: 'Si un precio sube de 100 € a 120 €, hay que descontar un 16,67 % de los 120 € para volver a 100 €.',
		guide: '¿Qué descuento hace falta para compensar un aumento de precio?',
		guideUrl: '/blog/discount-to-offset-price-increase/',
	},
	{
		slug: 'cashback-rewards-calculator',
		kind: 'rewards',
		category: 'Comparar recompensas',
		title: 'Calculadora de devoluciones y recompensas',
		seoTitle: 'Calculadora del valor de devoluciones y recompensas',
		description: 'Estima el ahorro de cupones, las devoluciones y el valor de los puntos después de restar gastos adicionales y comisiones para comparar el beneficio neto.',
		intro: 'Combina un cupón, un porcentaje de devolución y el valor de los puntos canjeables. Después, resta las comisiones o el gasto adicional necesario para cumplir los requisitos.',
		formula: 'Beneficio neto = ahorro del cupón + devolución + valor de los puntos − comisiones − gasto adicional obligatorio',
		example: 'Un cupón del 10 % y una devolución del 2 % en una compra de 100 € dan 11,80 € antes de comisiones y otras condiciones.',
		guide: 'Cómo calcular el valor real de puntos, cupones y devoluciones',
		guideUrl: '/blog/loyalty-points-coupons-cashback-real-discount/',
	},
];

export function getTool(slug: string): ToolDefinition | undefined {
	return tools.find((tool) => tool.slug === slug);
}
