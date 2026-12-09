import type { ToolKind } from './tools';

export interface ArticleLink {
	text: string;
	href: string;
	external?: boolean;
}

export type ArticlePart = string | ArticleLink;

export interface ToolArticle {
	title: string;
	intro: string;
	sections: Array<{
		heading: string;
		paragraphs: ArticlePart[][];
	}>;
}

const internal = (text: string, href: string): ArticleLink => ({ text, href });
const external = (text: string, href: string): ArticleLink => ({ text, href, external: true });

export const toolArticles: Record<ToolKind, ToolArticle> = {
	percentage: {
		title: 'Cómo calcular porcentajes de precios y ahorros',
		intro: 'Una calculadora de porcentajes responde a una pregunta sencilla: ¿qué parte representa una tasa con respecto a una cantidad base? En una compra, puede tratarse del ahorro de una oferta, una comisión o un cambio de precio. Introduce el importe y el porcentaje para conocer el valor correspondiente sin tener que convertir la tasa a mano.',
		sections: [
			{
				heading: 'Calcula el porcentaje y el precio que queda',
				paragraphs: [
					['Divide el porcentaje entre 100 para expresarlo como decimal y multiplícalo por el importe base. Por ejemplo, el 15 % de 80 € es 0,15 × 80 €, es decir, 12 €. Si se trata de un descuento, resta esos 12 € a los 80 € y obtendrás un precio rebajado de 68 €. La calculadora muestra tanto el importe porcentual como el saldo restante para que puedas entender el efecto de la tasa.'],
					['La misma operación sirve para tasas superiores al 100 %, como un recargo o una comparación proporcional: el importe calculado puede superar la base. Si estás calculando una rebaja, limita el descuento al 100 %. Para practicar cómo hallar un porcentaje de una cantidad, consulta las ', external('lecciones de Khan Academy sobre porcentajes y proporciones', 'https://www.khanacademy.org/math/arithmetic/cc-6th-percent-word-problems'), '.'],
				],
			},
			{
				heading: 'Elige la base adecuada para cada pregunta',
				paragraphs: [
					['Un porcentaje solo tiene sentido en relación con su base. Ahorrar un 20 % de 100 € son 20 €, mientras que el 20 % de 60 € son 12 €. Si la tienda muestra el precio anterior y el nuevo, pero no indica una tasa, consulta la ', internal('guía para calcular el descuento entre dos precios', '/blog/percentage-discount-between-two-prices/'), '. Para convertir una rebaja concreta en un total de compra, utiliza la ', internal('calculadora de descuentos con impuestos', '/tools/vat-sales-tax-calculator/'), '.'],
					['Los cambios porcentuales dependen de la dirección. Si un precio sube de 80 € a 100 €, el aumento es del 25 %, porque los 20 € de diferencia se dividen entre los 80 € iniciales. Si baja de 100 € a 80 €, la reducción es del 20 %, porque la misma diferencia se divide entre 100 €. Para calcular qué rebaja devuelve un aumento de precio al importe anterior, abre la ', internal('calculadora para revertir un aumento de precio', '/tools/price-increase-recovery-calculator/'), '.'],
				],
			},
			{
				heading: 'Comprueba los porcentajes en una hoja de cálculo',
				paragraphs: [
					['En Excel o Sheets, coloca el importe en A2 y el porcentaje en B2. Si B2 contiene un valor como 15 %, escribe =A2*B2. Si contiene el número entero 15, utiliza =A2*B2/100. La guía de Microsoft sobre ', external('cómo multiplicar un importe por un porcentaje en Excel', 'https://support.microsoft.com/en-us/excel/multiply-by-a-percentage-in-excel'), ' explica cómo se guardan los porcentajes y cómo aplicar una tasa. Para más ejemplos, consulta nuestra ', internal('guía de fórmulas de descuento para Excel y Google Sheets', '/blog/discount-formula-excel-google-sheets/'), '.'],
				],
			},
		],
	},
	tax: {
		title: 'Cómo se combinan un descuento y los impuestos al pagar',
		intro: 'Esta herramienta estima el total de una compra cuando introduces el precio, el descuento y un tipo de IVA o impuesto sobre las ventas. Muestra el subtotal rebajado, el ahorro, el importe fiscal estimado y el total. Sirve para comparar importes, pero la base imponible y el tratamiento fiscal dependen de la normativa local y de las condiciones de la compra.',
		sections: [
			{
				heading: 'Calcula primero el subtotal rebajado',
				paragraphs: [
					['Resta el descuento del precio original para obtener el subtotal. Por ejemplo, un producto de 120 € con una rebaja del 25 % cuesta 90 € antes de impuestos: 120 × (1 − 25/100) = 90. Con un tipo impositivo del 8 %, aplicado a esos 90 €, el impuesto estimado es de 7,20 € y el total es de 97,20 €. Introduce el porcentaje vigente para tu compra y comprueba el subtotal antes de interpretar el total.'],
					['La calculadora aplica el tipo que introduces al importe rebajado. No consulta una base de datos fiscal ni decide si un artículo está sujeto a impuestos. Si hay otros descuentos, introduce primero las tasas en el orden indicado con la ', internal('calculadora de descuento doble', '/tools/double-discount-calculator/'), ' y utiliza el subtotal resultante como base para estimar el impuesto.'],
				],
			},
			{
				heading: '¿Se calcula primero el descuento o el impuesto?',
				paragraphs: [
					['La respuesta práctica depende de las reglas fiscales del lugar y del modo en que el vendedor debe registrar la operación. En muchos ejemplos sencillos, se reduce el subtotal y luego se aplica el impuesto al precio rebajado. Sin embargo, los precios pueden incluir impuestos desde el principio y algunos productos tienen reglas especiales. Revisa el recibo para ver cómo se muestra cada línea y consulta las normas aplicables a tu compra.'],
					['La Comisión Europea publica los ', external('tipos de IVA de los países de la Unión Europea', 'https://taxation-customs.ec.europa.eu/taxation/vat/vat-directive/vat-rates_en'), '. La tabla ayuda a confirmar una tasa general, pero no determina por sí sola cómo se trata una oferta concreta ni sustituye la normativa nacional. Para entender los casos habituales, lee nuestra ', internal('guía sobre si se aplica antes el descuento o el impuesto', '/blog/discount-first-or-tax-first-vat-sales-tax/'), '.'],
				],
			},
			{
				heading: 'Qué no incluye una estimación de caja',
				paragraphs: [
					['El envío, los depósitos, los cargos por servicio, los aranceles y otros productos quedan fuera del cálculo. La tienda también puede redondear cada línea por separado en vez de redondear únicamente el total. Compara la estimación con el recibo y comprueba qué artículos están sujetos a impuestos. Esta herramienta ayuda a planificar una compra, pero no sirve para presentar declaraciones fiscales ni acreditar el cumplimiento de una obligación.'],
					['Si conoces el precio habitual y el descuento, pero quieres ver cuánto ahorras antes de impuestos, utiliza la ', internal('calculadora de descuentos de la página principal', '/#calculator'), '. También permite calcular el precio original a partir del precio rebajado y la tasa.'],
				],
			},
		],
	},
	'double-discount': {
		title: 'Cómo calcular dos descuentos sucesivos',
		intro: 'La calculadora de descuento doble resulta útil cuando a una rebaja se añade un cupón, una promoción de socio u otro descuento porcentual. Introduce las tasas en el orden indicado por la oferta. Cada rebaja se aplica al precio restante tras la anterior; por eso, sumar los porcentajes da un resultado incorrecto.',
		sections: [
			{
				heading: 'Por qué un 20 % y un 10 % equivalen al 28 %',
				paragraphs: [
					['Empieza con 100 €. Un descuento del 20 % resta 20 € y deja 80 €. El siguiente 10 % se calcula sobre 80 €, por lo que resta 8 € y deja 72 €. El ahorro total es de 28 €, equivalente a un 28 % del precio original. No es un 30 %, porque el segundo porcentaje no se calcula sobre el importe inicial.'],
					['Con dos porcentajes A y B, multiplica el precio original por (1 − A/100) y por (1 − B/100). El porcentaje combinado también se puede expresar como A + B − (A × B / 100). Para 20 y 10, el resultado es 20 + 10 − 2 = 28 %. La calculadora muestra el precio final, el ahorro y la tasa efectiva.'],
				],
			},
			{
				heading: 'Comprueba el orden y los requisitos de la oferta',
				paragraphs: [
					['Si dos porcentajes puros se aplican al mismo producto, uno después de otro, el resultado matemático es igual aunque se cambie el orden. Las condiciones de una tienda sí pueden cambiarlo: un código puede excluir artículos ya rebajados, exigir una compra mínima o limitarse a productos concretos. Comprueba también si el cupón resta una cantidad fija en vez de un porcentaje.'],
					['Lee las condiciones para saber si las ofertas se pueden combinar, qué productos participan y si existe un límite por cliente. Si se descuenta el artículo más barato de la cesta, el resultado puede diferir de una promoción que rebaja cada unidad. Para revisar el cálculo anunciado, consulta la guía sobre ', internal('por qué un 20 % + 10 % no equivale al 30 %', '/blog/why-20-plus-10-is-not-30-percent-off/'), ' y verifica el total que aparece en caja.'],
				],
			},
			{
				heading: 'Compara el importe final, no solo el porcentaje',
				paragraphs: [
					['Anota el precio inicial y aplica cada rebaja al saldo actualizado. En una oferta de 150 € con un 20 % y después un 10 %, el cálculo es 150 × 0,80 × 0,90 = 108 €. Ahorras 42 €, o un 28 % del precio original. Si comparas promociones, utiliza el mismo producto, la misma cantidad y el total que realmente pagarías.'],
					['El [sitio web de la FTC sobre compras online](https://consumer.ftc.gov/articles/online-shopping) recomienda revisar el coste total y las condiciones de las ofertas. Añade impuestos, envío o cuotas obligatorias cuando corresponda. Si además quieres estimar el impuesto de la compra, utiliza la ', internal('calculadora de IVA e impuestos sobre las ventas', '/tools/vat-sales-tax-calculator/'), '.'],
				],
			},
		],
	},
	'triple-discount': {
		title: 'Cómo calcular tres descuentos sin sumar los porcentajes',
		intro: 'Una promoción puede combinar una rebaja, un cupón y una oferta para socios. Para conocer el precio final, aplica cada tasa sobre el importe que queda después del descuento anterior. Esta calculadora muestra el total y el descuento efectivo, siempre que las condiciones de la tienda permitan combinar las tres ofertas.',
		sections: [
			{
				heading: 'Ejemplo con descuentos del 20 %, 10 % y 5 %',
				paragraphs: [
					['En un producto de 100 €, el primer descuento del 20 % deja 80 €. El 10 % siguiente se calcula sobre 80 € y deja 72 €. Por último, el 5 % de 72 € son 3,60 €, de modo que el precio final es 68,40 €. El ahorro total es 31,60 €, un descuento efectivo del 31,6 %, no del 35 %.'],
					['La fórmula multiplica las partes que quedan: precio final = precio original × (1 − d1/100) × (1 − d2/100) × (1 − d3/100). Con el ejemplo anterior, 100 × 0,80 × 0,90 × 0,95 = 68,40. Cada nuevo descuento añade un factor, pero no se suma al porcentaje total.'],
				],
			},
			{
				heading: 'Introduce las tasas en el orden de la promoción',
				paragraphs: [
					['La operación matemática de porcentajes puros da el mismo resultado aunque se cambie el orden, pero las reglas comerciales pueden exigir una secuencia concreta o impedir que se combinen. Un cupón puede excluir los productos rebajados; una oferta para socios podría aplicarse solo a una categoría. Revisa los requisitos, límites, exclusiones y fechas antes de contar con el precio estimado.'],
					['Para comparar dos tasas, abre la ', internal('calculadora de descuento doble', '/tools/double-discount-calculator/'), '. Si una de las ofertas es 3x2 o depende de la cantidad, el cálculo es distinto: utiliza la ', internal('calculadora de promociones por cantidad', '/tools/multibuy-offer-calculator/'), ' y sigue las condiciones de la tienda.'],
				],
			},
			{
				heading: 'Calcula el descuento efectivo desde el precio original',
				paragraphs: [
					['El descuento efectivo es el ahorro total dividido entre el precio original y multiplicado por 100. En el ejemplo, (100 − 68,40) ÷ 100 × 100 = 31,6 %. Esta tasa resume tres pasos en una cifra comparable. Si se redondea cada precio parcial, pueden aparecer diferencias pequeñas; conserva decimales durante la operación y redondea de acuerdo con las reglas del vendedor.'],
					['Para ver con más detalle por qué un 20 % seguido de un 10 % no suma 30 %, consulta nuestra ', internal('explicación de descuentos sucesivos', '/blog/why-20-plus-10-is-not-30-percent-off/'), '. Si quieres obtener el porcentaje entre dos importes de una factura, revisa la ', internal('guía para calcular descuentos entre dos precios', '/blog/percentage-discount-between-two-prices/'), '.'],
				],
			},
		],
	},
	'unit-price': {
		title: 'Cómo comparar el precio unitario de distintos formatos',
		intro: 'El precio de un envase grande puede parecer más atractivo, pero no siempre ofrece un mejor coste por cantidad. Para comparar dos formatos, divide el precio de cada uno entre su contenido y utiliza la misma unidad de medida. La herramienta muestra qué producto cuesta menos por unidad.',
		sections: [
			{
				heading: 'Utiliza la misma unidad de medida',
				paragraphs: [
					['Un envase de 500 g por 4,50 € cuesta 0,009 € por gramo. Uno de 1.000 g por 7,99 € cuesta cerca de 0,008 € por gramo; por esa medida, el envase grande es más económico. Introduce las dos cantidades en gramos, no compares directamente 500 g con 1 kg sin convertirlos. Para volúmenes, puedes expresar ambas cantidades en mililitros o litros.'],
					['El precio por unidad es precio del envase dividido entre la cantidad. Al comparar productos, elige una unidad que entiendas y usa la misma para ambos. El material del NIST sobre ', external('precios unitarios y mediciones', 'https://nvlpubs.nist.gov/nistpubs/SpecialPublications/1181e2025/NIST.SP.1181e2025.html'), ' explica por qué una medida coherente facilita la comparación.'],
				],
			},
			{
				heading: 'Las promociones no siempre reducen el coste unitario',
				paragraphs: [
					['Una etiqueta de «formato ahorro» o «dos por» puede seguir siendo más cara por unidad que un paquete pequeño o una marca alternativa. Compara el precio real después de la promoción y ten en cuenta los cupones solo si cumples los requisitos y vas a usar la cantidad necesaria. El precio unitario ayuda a valorar el coste, pero la frescura, el espacio de almacenamiento, el desperdicio, los ingredientes y la calidad también pueden influir en tu decisión.'],
					['Para una oferta de tres artículos y pagar dos, calcula el total con la ', internal('calculadora de promociones por cantidad', '/tools/multibuy-offer-calculator/'), ' y compáralo con el precio normal por unidad. Nuestra guía sobre ', internal('3x2 frente a un 50 % en el segundo artículo', '/blog/3-for-2-vs-50-percent-off-second-item/'), ' muestra por qué importan la cantidad y los productos que necesitas.'],
				],
			},
			{
				heading: 'Vuelve a comprobar el tamaño y el precio',
				paragraphs: [
					['Los tamaños de los envases, los precios promocionales y las etiquetas unitarias pueden cambiar. Comprueba los datos actuales en vez de confiar en una marca o tamaño que recuerdas como la mejor compra. Si los productos usan unidades distintas, conviértelas primero: un litro son 1.000 mililitros y un kilogramo equivale a 1.000 gramos. El menor precio por unidad es más económico para la misma cantidad medible, siempre que los productos sean comparables.'],
					['Si solo quieres calcular la rebaja de un producto, abre la ', internal('calculadora de porcentajes', '/tools/percentage-calculator/'), ' o la ', internal('calculadora principal de descuentos', '/#calculator'), '.'],
				],
			},
		],
	},
	'multi-buy': {
		title: 'Cómo calcular ofertas 3x2 y otras promociones por cantidad',
		intro: 'Una promoción por cantidad cambia el total de la cesta según cuántos artículos cumplen los requisitos y cuántos tienes que pagar. Introduce el precio unitario, la cantidad que compras y la estructura de la oferta. La herramienta aplica la promoción a grupos completos y cobra el precio normal por las unidades sobrantes.',
		sections: [
			{
				heading: 'Calcula una oferta 3x2',
				paragraphs: [
					['Si tres artículos iguales cuestan 6 € cada uno, la cesta cuesta normalmente 18 €. Con una oferta 3x2 pagas dos, es decir, 12 €, y ahorras 6 €. Eso equivale a un tercio del precio normal del grupo: 6 € de ahorro divididos entre 18 €. No significa que cada etiqueta tenga un descuento del 33,33 %; el ahorro medio de una unidad gratis se reparte entre los tres artículos.'],
					['Si compras cuatro unidades, en este cálculo solo se descuenta un grupo completo de tres y la cuarta se cobra a precio normal. Las condiciones de una tienda podrían permitir varios grupos o descontar el artículo elegible de menor precio, especialmente si hay productos con precios distintos. Comprueba qué artículos participan y cómo se asigna el producto gratis o rebajado.'],
				],
			},
			{
				heading: 'Compara ofertas según lo que vas a comprar',
				paragraphs: [
					['Compara el total de la promoción con el descuento de un solo artículo y con otros tamaños de envase. Un 50 % de descuento en la segunda unidad da el mismo ahorro que un 3x2 para una cesta de dos artículos solo en ciertas cantidades: la oferta 3x2 deja gratis el tercero, mientras que el descuento en la segunda unidad puede repetirse con otras condiciones. No cuentes como ahorro lo que gastas en productos que no comprarías, salvo que también valores la cantidad extra.'],
					['La autoridad británica CMA señala que las promociones «3 por 2» no siempre ofrecen el menor coste unitario; su guía explica ', external('cómo comparar precios unitarios en ofertas', 'https://competitionandmarkets.blog.gov.uk/2024/01/30/a-short-guide-to-unit-pricing/'), '. Para comparar tamaños de envase, utiliza el ', internal('comparador de precio por unidad', '/tools/unit-price-comparator/'), '. La guía de ', internal('3x2 frente al 50 % en el segundo artículo', '/blog/3-for-2-vs-50-percent-off-second-item/'), ' incluye ejemplos de distintas cestas.'],
				],
			},
			{
				heading: 'Revisa las condiciones antes de confiar en el cálculo',
				paragraphs: [
					['Esta herramienta supone que todos los productos tienen el mismo precio y que la promoción sigue una regla sencilla: comprar cierta cantidad y pagar por otra. No calcula la lógica de «gratis el artículo más barato», productos mezclados, límites por cliente ni requisitos de una tarjeta de fidelidad. Si los precios difieren, usa el precio real de cada producto incluido y sigue la regla de descuento de la tienda. El recibo confirma lo que finalmente se cobró.'],
					['Para aplicar un cupón porcentual a un producto que ya tiene otro descuento, utiliza la ', internal('calculadora de descuento doble', '/tools/double-discount-calculator/'), '.'],
				],
			},
		],
	},
	'profit-margin': {
		title: 'Cómo afecta un descuento al margen de beneficio',
		intro: 'Una promoción puede aumentar la demanda y dejarte, aun así, muy poco margen por venta. Usa esta calculadora para comparar el precio habitual, el descuento propuesto y el coste unitario. Muestra el precio de oferta, el beneficio por unidad, el margen bruto y el recargo para ayudarte a valorar las consecuencias antes de anunciar una oferta.',
		sections: [
			{
				heading: 'El margen y el recargo responden a preguntas distintas',
				paragraphs: [
					['El margen bruto es el beneficio dividido entre el precio de venta. Si un producto se vende a 100 € y su coste unitario es 60 €, el beneficio es de 40 € y el margen es del 40 %. El recargo se calcula dividiendo esos mismos 40 € entre el coste de 60 €, lo que da un 66,67 %. El margen toma como base los ingresos; el recargo utiliza el coste. No son porcentajes intercambiables al fijar precios.'],
					['Con un descuento del 20 %, el precio de venta de 100 € pasa a 80 €. Si el coste unitario sigue siendo 60 €, el beneficio por unidad baja a 20 € y el margen al 25 %. El descuento supone el 20 % de los ingresos, pero reduce a la mitad el beneficio de 40 €. Por eso, una rebaja que parece moderada puede tener un efecto importante en el margen.'],
				],
			},
			{
				heading: 'Incluye los costes pertinentes en la decisión',
				paragraphs: [
					['El resultado solo es tan completo como el coste introducido. Según la actividad, el coste variable por unidad puede incluir materiales, embalaje, comisiones de pago, preparación del pedido, ayudas de envío, comisiones de venta u otros gastos que aumentan con cada pedido. Los costes fijos, como el alquiler, no se incluyen en una fórmula sencilla por unidad, pero siguen importando para comprobar si las ventas cubren el negocio. Consulta con un contable qué base de costes corresponde a tus cuentas.'],
					['La Administración de Pequeñas Empresas de Estados Unidos explica el margen de contribución y el análisis del punto de equilibrio en su ', external('guía de costes iniciales y punto de equilibrio para pequeños negocios', 'https://www.sba.gov/counseling/plan-your-business/'), '. Es información general de planificación, no sustituye tus registros contables ni el asesoramiento profesional.'],
				],
			},
			{
				heading: 'Estima cuánto tendría que vender una promoción',
				paragraphs: [
					['Después de descontar, calcula el margen de contribución por unidad y compáralo con el margen normal. Si el nuevo margen es menor, quizá necesites vender más unidades para generar la misma contribución total, antes de contar las limitaciones de inventario y otros gastos. Modela varios porcentajes en vez de elegir una tasa solo porque la utiliza la competencia. Una promoción puede ser útil para dar salida a existencias o atraer clientes que vuelvan, pero mide esos resultados aparte.'],
					['Si haces un pedido grande con un precio escalonado por cantidad, compara el resultado con la ', internal('calculadora de descuentos mayoristas y por volumen', '/tools/volume-discount-calculator/'), '. La guía sobre ', internal('cómo ofrecer descuentos sin perder margen', '/blog/offer-discounts-without-losing-profit-margin/'), ' incluye una lista de comprobación para planificar ofertas.'],
				],
			},
		],
	},
	'volume-discount': {
		title: 'Cómo planificar descuentos mayoristas y por volumen',
		intro: 'Los precios por volumen pueden premiar pedidos grandes, simplificar la preparación y animar a los clientes a comprometerse con más unidades. Esta calculadora estima el precio unitario rebajado, los ingresos del pedido, el coste de producto indicado y la contribución antes de otros gastos. Compárala con la economía de una venta de una sola unidad.',
		sections: [
			{
				heading: 'Calcula el total del pedido y su contribución',
				paragraphs: [
					['Multiplica el precio habitual por uno menos el porcentaje de descuento para obtener el precio unitario rebajado. Después, multiplica ese precio por la cantidad para estimar los ingresos. Si el precio normal es 20 €, el descuento es del 10 % y el pedido contiene 50 unidades, el precio rebajado por unidad es 18 € y el total del pedido es 900 €, antes de impuestos, envío o comisiones.'],
					['Si el coste unitario es 12 €, el coste de producto indicado es de 600 € y la contribución antes de otros gastos es de 300 €. Eso no equivale al beneficio neto final: los gastos generales, las devoluciones, la manipulación, los pagos y la logística reducen el importe restante. Usa una base de costes coherente al comparar tamaños de pedido y tramos de descuento.'],
				],
			},
			{
				heading: 'Fija los tramos a partir de la economía real por unidad',
				paragraphs: [
					['Un tramo sostenible debería corresponderse con ahorros que genere el pedido grande, como menos gestiones comerciales, una preparación más eficiente o una producción más previsible. También debe tener en cuenta los gastos que aumentan con el volumen, como embalaje, mano de obra, envío, crédito y devoluciones. Estima el margen en cada tramo y no supongas que un pedido grande es automáticamente más rentable. Si el coste cambia con la cantidad, introduce el que se aplique a ese tramo.'],
					['La guía de punto de equilibrio de la SBA define la contribución como el precio de venta menos los costes variables y muestra cómo se utiliza en un cálculo de equilibrio. Consulta sus ', external('fórmulas de contribución y punto de equilibrio para pequeñas empresas', 'https://www.sba.gov/counseling/plan-your-business/'), ' para desarrollar un modelo de precios más completo. Para una promoción de una unidad, utiliza la ', internal('calculadora de margen de beneficio', '/tools/profit-margin-calculator/'), '.'],
				],
			},
			{
				heading: 'Haz que la oferta por volumen sea fácil de comprobar',
				paragraphs: [
					['Indica con claridad la cantidad mínima, el precio unitario, el descuento y cualquier exclusión de envío o impuestos. Si hay varios tramos, muestra el total para un pedido representativo y el precio en cada nivel. Así, el comprador podrá comparar tu oferta con la de otro proveedor sin confundir un porcentaje llamativo con un ahorro garantizado.'],
					['Revisa ejemplos de tramos en la ', internal('guía de descuentos mayoristas y por volumen', '/blog/wholesale-volume-discounts/'), ' y usa la ', internal('calculadora de porcentajes', '/tools/percentage-calculator/'), ' para comprobar el importe de una tasa concreta.'],
				],
			},
		],
	},
	'price-recovery': {
		title: 'Cómo revertir un aumento de precio con un descuento',
		intro: 'El porcentaje de un aumento y el descuento necesario para revertirlo se calculan sobre bases distintas. Esta herramienta encuentra la rebaja que devuelve un precio más alto al importe anterior. Puede ayudarte a revisar una promoción tras una subida de costes o comparar precios antiguos y actuales.',
		sections: [
			{
				heading: 'Por qué la rebaja de recuperación es menor que la subida',
				paragraphs: [
					['Si un producto pasa de 100 € a 120 €, el aumento es de 20 € dividido entre los 100 € iniciales, o un 20 %. Para volver de 120 € a 100 €, el descuento es de 20 € dividido entre los nuevos 120 €, es decir, un 16,67 %. La diferencia en euros es la misma, pero cambió la base del porcentaje. Aplicar un descuento del 20 % a 120 € dejaría el precio en 96 €, por debajo del importe inicial.'],
					['La fórmula es (precio nuevo − precio anterior) ÷ precio nuevo × 100. Los ejemplos de Microsoft sobre ', external('cómo calcular porcentajes de aumento y disminución en Excel', 'https://support.microsoft.com/en-us/excel/calculate-percentages'), ' muestran por qué el cambio porcentual depende del importe que se toma como base.'],
				],
			},
			{
				heading: 'Utiliza la tasa para comparar precios con claridad',
				paragraphs: [
					['Introduce el precio anterior y el nuevo precio después del aumento. El resultado muestra el descuento que devolvería el nuevo importe al anterior y cuánto habría que reducir. Si el precio nuevo es igual o inferior al anterior, no hay una subida que revertir y la calculadora pide un importe nuevo superior. La tasa se calcula antes de impuestos y no incluye otras comisiones.'],
					['Si solo quieres saber «qué porcentaje de descuento tiene este precio de oferta», utiliza la ', internal('calculadora de porcentajes', '/tools/percentage-calculator/'), ' o compara ambos importes en la ', internal('calculadora principal de descuentos', '/#calculator'), '. Para ver un ejemplo completo, lee ', internal('cuánto descuento compensa una subida de precio', '/blog/discount-to-offset-price-increase/'), '.'],
				],
			},
			{
				heading: 'Revisa el historial antes de valorar una oferta',
				paragraphs: [
					['Este cálculo indica qué reducción conecta dos importes; no demuestra que el precio anunciado «antes» fuera el precio de venta habitual. Compara el precio actual entre tiendas, guarda registros con fecha si estás planificando una compra y comprueba las condiciones de la oferta. Las normas sobre precios de referencia varían según el país. Los consumidores de Estados Unidos pueden consultar la información de la FTC sobre ', external('precios engañosos y precios anteriores', 'https://www.ftc.gov/legal-library/browse/rules/deceptive-pricing'), ' como referencia específica de esa jurisdicción.'],
					['Si la oferta aplica varios descuentos después de una subida, utiliza la ', internal('calculadora de descuento doble', '/tools/double-discount-calculator/'), ' e introduce cada tasa en el orden indicado.'],
				],
			},
		],
	},
	rewards: {
		title: 'Cómo calcular el valor real de las devoluciones y recompensas',
		intro: 'Un cupón, un saldo de puntos y una tasa de devolución no siempre equivalen al ahorro anunciado. Esta herramienta estima el descuento del cupón, la devolución sobre la compra restante, el valor de los puntos canjeables, las comisiones y el gasto adicional necesario para participar. Es una ayuda para comparar; las condiciones del programa determinan lo que realmente recibirás.',
		sections: [
			{
				heading: 'Calcula la devolución después de un cupón',
				paragraphs: [
					['Imagina una compra de 100 € con un cupón del 10 %. El cupón ahorra 10 € y deja 90 €. Si recibes una devolución del 2 % sobre el importe después del cupón, obtienes 1,80 €; el valor directo conjunto es de 11,80 €, antes de comisiones o restricciones. Algunos programas calculan la recompensa antes del cupón, excluyen ciertos artículos o entregan puntos en vez de dinero. Comprueba la base y no supongas que esta estimación coincide con la regla de cada tarjeta o tienda.'],
					['Los puntos solo tienen valor monetario si puedes canjearlos por algo que comprarías igualmente. Utiliza su valor actual de canje, no una estimación promocional, e incluye los gastos de envío o canje cuando existan. Si debes gastar más para desbloquear una promoción, considera si esa compra adicional te resulta útil; la herramienta resta el importe extra indicado al beneficio neto.'],
				],
			},
			{
				heading: 'Lee las condiciones antes de contar la recompensa',
				paragraphs: [
					['Las recompensas pueden tener importes mínimos de canje, fechas de caducidad, categorías limitadas, topes mensuales o requisitos de elegibilidad. El informe de la CFPB sobre ', external('recompensas de tarjetas de crédito y problemas de canje para consumidores', 'https://www.consumerfinance.gov/data-research/research-reports/issue-spotlight-credit-card-rewards/'), ' analiza condiciones inesperadas, cambios de valor y dificultades para canjear puntos. Se centra en programas de tarjetas de Estados Unidos; los programas de fidelidad y las normas de otros lugares pueden ser distintos.'],
					['Si la recompensa procede de una tarjeta de crédito, compara su valor después de cuotas e intereses, no solo la tasa anunciada. Mantener un saldo puede costar más que las recompensas obtenidas. Para el ahorro directo de un cupón, utiliza la ', internal('calculadora de porcentajes', '/tools/percentage-calculator/'), '. La guía sobre ', internal('cómo calcular el valor real de puntos, cupones y devoluciones', '/blog/loyalty-points-coupons-cashback-real-discount/'), ' incluye más aspectos que conviene revisar.'],
				],
			},
			{
				heading: 'Compara el valor neto, no el porcentaje más llamativo',
				paragraphs: [
					['Una recompensa del 5 % con una cuota anual elevada o un gasto mínimo que no ibas a realizar puede valer menos que un cupón inmediato más pequeño. Compara el beneficio neto para la misma compra y ten en cuenta el momento en que lo recibes: el descuento reduce el pago de hoy, mientras que los puntos pueden llegar después o ser difíciles de canjear. La herramienta trata los puntos introducidos como su equivalente en dinero y resta las comisiones y el gasto adicional indicado.'],
					['Si a una oferta se añade un cupón, compara el resultado con la ', internal('calculadora de descuento doble', '/tools/double-discount-calculator/'), '. Las recompensas son un beneficio distinto; no las cuentes como descuento seguro en caja a menos que reduzcan el total del recibo en ese momento.'],
				],
			},
		],
	},
};
