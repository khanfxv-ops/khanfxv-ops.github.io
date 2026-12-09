---
layout: ../../layouts/BlogPost.astro
title: "Cómo encontrar el precio original antes de un descuento y comprobar ofertas"
seoTitle: "Cómo calcular el precio original antes del descuento | Calculadora de descuentos"
description: "Usa la fórmula inversa del descuento para hallar el precio original a partir del precio rebajado, comprobar una rebaja y revisar ofertas como las de Black Friday."
slug: find-original-price-before-discount
category: Compras inteligentes
focusKeyword: calcular el precio original antes del descuento
relatedKeywords:
  - calculadora de descuento inverso
  - fórmula del precio original
  - cómo comprobar una oferta de Black Friday
datePublished: "2026-12-07"
dateModified: "2026-12-07"
---

Si un producto cuesta 72 € después de una rebaja del 20 %, el precio original no era 86,40 €. Esa cifra se obtiene al añadir un 20 % al precio rebajado, pero el descuento se había calculado a partir del precio original. Para deshacer la rebaja, divide el precio actual entre la parte del precio que queda. Después de un descuento del 20 %, permanece el 80 % del importe inicial, así que 72 € ÷ 0,80 = 90 €.

Calcular el precio original ayuda al ver una etiqueta de oferta, revisar un recibo o comprobar si el importe de referencia de una promoción parece razonable. La operación muestra qué precio original se deduce del importe actual y del descuento anunciado. Por sí sola, no demuestra que la tienda cobrara realmente aquel precio antes. Para comprobarlo hacen falta registros de precios fiables y conocer las normas aplicables donde compras. Puedes probar el cálculo inverso en nuestra [calculadora de descuentos](/#calculator) y compararlo con la [fórmula del porcentaje de descuento entre dos precios](/blog/percentage-discount-between-two-prices/).

## Fórmula del precio original

Llamemos V al precio rebajado y d al porcentaje de descuento. La proporción que queda después de aplicar la rebaja es 1 − d ÷ 100. Divide el precio rebajado entre esa proporción:

> Precio original = precio rebajado ÷ (1 − descuento ÷ 100)

Si el precio actual es 72 € después de un 20 % de descuento:

> Precio original = 72 € ÷ (1 − 20 ÷ 100) = 72 € ÷ 0,80 = 90 €

Comprueba el resultado haciendo el cálculo hacia delante. El 20 % de 90 € son 18 €; al restarlos quedan 72 €. Esta comprobación evita el error más común: sumar el porcentaje de descuento al precio rebajado. Si el descuento está expresado como decimal, por ejemplo 0,20, utiliza V ÷ (1 − d).

El porcentaje debe ser inferior al 100 %. Con una rebaja del 100 % no queda ninguna parte del precio original y no se puede dividir entre cero para recuperar un importe inicial finito. Con un descuento del 0 %, el precio original es igual al precio rebajado. Un descuento negativo describe un aumento de precio, no una rebaja, así que interpreta el resultado teniendo en cuenta esa diferencia.

## Resuelve algunos ejemplos

Imagina que un par de zapatos cuesta 84 € tras una rebaja del 30 %. Un descuento del 30 % deja el 70 % del importe inicial. Divide 84 € entre 0,70 y obtendrás 120 €. El precio de referencia implícito en la promoción es de 120 €. Compruébalo: el 30 % de 120 € son 36 €, y 120 € − 36 € = 84 €.

Si el precio de oferta es 45 € después de un descuento del 10 %, la parte restante es 0,90. El precio original es 45 € ÷ 0,90 = 50 €. Si un electrodoméstico cuesta 240 € tras una rebaja del 25 %, queda el 75 % y el importe inicial es 240 € ÷ 0,75 = 320 €. Lo esencial es utilizar el divisor correcto: resta el descuento de 100 %, convierte el resultado a decimal y divide el precio actual por esa cifra.

Aquí tienes una comprobación mental sencilla. Si un artículo cuesta 80 € tras un descuento del 20 %, el precio original tenía que ser mayor que 80 €; esos 80 € representan cuatro quintas partes del precio anterior. Una quinta parte son 20 €, así que el importe inicial era 100 €. Si el porcentaje es menos familiar, utiliza la fórmula en lugar de intentar reconstruir el precio sumando el mismo porcentaje al importe rebajado.

## Por qué no sirve volver a sumar el mismo porcentaje

Supongamos que un artículo de 100 € recibe un descuento del 20 %. La tienda resta 20 € y deja el precio en 80 €. Si añades un 20 % a esos 80 €, añadirás 16 €, porque el 20 % se calcula ahora sobre 80 €. Solo llegarás a 96 €. Los dos porcentajes se aplican sobre bases distintas.

Para deshacer una rebaja del 20 %, pregunta qué cantidad tiene como resultado 80 € cuando se toma el 80 % de ella. La respuesta es 80 € ÷ 0,80 = 100 €. En general, el aumento porcentual inverso no coincide con el descuento: subir de 80 € a 100 € supone un aumento del 25 % sobre 80 €. Por eso, «20 % de descuento» y «añadir un 20 %» no se cancelan entre sí. La misma diferencia entre bases aparece al calcular descuentos sucesivos; consulta la guía sobre [por qué un descuento del 20 % + 10 % no equivale al 30 %](/blog/why-20-plus-10-is-not-30-percent-off/).

## Calcula el precio original en Excel o Google Sheets

Introduce el precio rebajado en A2 y el porcentaje de descuento en B2. Si escribes el porcentaje como un número entero, por ejemplo 20, usa esta fórmula:

    =A2/(1-B2/100)

Si B2 está formateada como porcentaje y contiene 20 %, utiliza:

    =A2/(1-B2)

Para un precio rebajado de 72 € y una tasa del 20 % guardada como porcentaje, el resultado es 90 €. Puedes añadir otra celda de comprobación con =B2*C2, si C2 contiene el precio original recuperado; así obtienes el ahorro. Al restarlo del precio original debes volver al precio rebajado. Para ver más fórmulas listas para usar y consejos de formato, consulta la guía de [fórmulas de descuento en Excel y Google Sheets](/blog/discount-formula-excel-google-sheets/).

## ¿Esta fórmula detecta una oferta falsa de Black Friday?

La fórmula comprueba las matemáticas, no el historial. Si un anuncio dice «antes 120 €, ahora 84 €, ahorra un 30 %», las cifras son coherentes entre sí. Eso no demuestra que la tienda vendiera antes el artículo por 120 €, que ese fuera su precio habitual ni que otro vendedor no lo ofrezca por menos. Un precio de referencia puede ser correcto en términos matemáticos y, aun así, no reflejar el valor de mercado del producto.

Anota el modelo exacto, el tamaño y los accesorios incluidos; después, compara el mismo producto en distintas tiendas. Comprueba si el envío, una cuota de socio, la instalación o algún complemento alteran el total. Si puedes, registra el precio antes del periodo promocional o consulta un historial de precios fiable. La [guía de compras online de la FTC](https://consumer.ftc.gov/articles/online-shopping) recomienda comparar el coste total y leer las condiciones, ya que el envío, los impuestos y las compras obligatorias pueden influir en el precio real.

En la Unión Europea, los anuncios de reducción de precio de productos suelen tomar como referencia el precio más bajo que el mismo vendedor haya aplicado durante al menos los 30 días anteriores, con las normas y excepciones correspondientes. La [guía de la Comisión Europea para consumidores sobre precios injustos](https://europa.eu/youreurope/citizens/consumers/unfair-treatment/unfair-pricing/) explica este requisito y cómo ayuda a valorar un descuento. Es una norma de la Unión Europea, no una regla universal; en otros países, consulta las recomendaciones locales de protección al consumidor.

## Compara el descuento con el precio que pagarías de verdad

Aunque la rebaja sea válida, puede que no sea el mejor precio disponible. Primero calcula el precio de oferta a partir del importe de referencia y el porcentaje. Después compáralo con el precio actual del mismo producto en otras tiendas. Compara el total con entrega, no solo el precio del anuncio. Incluye los gastos de envío y cualquier cargo obligatorio; resta un cupón solo si puedes utilizarlo en ese artículo.

En las ofertas de varios productos, revisa el total de la cesta y cuántas unidades necesitas realmente. Una promoción de «compra tres y paga dos» puede ser rentable si ya ibas a comprar tres productos iguales, pero no si solo necesitas uno. Una oferta de fidelidad puede exigir un gasto mínimo. Un cupón puede aplicarse después de otra rebaja o excluir los productos en oferta. Las condiciones escritas indican qué importe debes usar como base.

Si quieres comparar precios rebajados, introduce el importe original y el final en la [calculadora de descuentos](/#calculator). También puedes calcular el porcentaje cuando conoces ambos precios. Recuerda que elegir otra moneda cambia únicamente el formato mostrado: la herramienta no convierte divisas ni comprueba el precio de referencia que anuncia una tienda.

## Guarda un registro sencillo de precios

Si estás buscando un electrodoméstico, un teléfono o un ordenador de precio elevado, guarda la página del producto o anota la tienda, el modelo exacto y la fecha en que viste el precio por primera vez. Vuelve a comprobarlo durante la promoción y registra si cambiaron el envío, la cuota de socio o algún servicio adicional. Así crearás un historial personal sencillo. No tiene que ser perfecto: incluso unas pocas observaciones con fecha pueden ayudarte a distinguir una rebaja auténtica de un precio de referencia que apareció poco antes de la oferta.

Si comparas páginas de seguimiento de precios, asegúrate de que corresponden al mismo país, moneda y variante del modelo. Un gráfico de una unidad con 256 GB de almacenamiento no es útil para comparar una versión de 128 GB. Algunos sitios incluyen vendedores de marketplace o calculan el envío de otra manera. Usa el gráfico como una fuente más y confirma el precio en la tienda antes de comprar. La [guía de compras de la FTC](https://consumer.ftc.gov/articles/online-shopping) también recomienda comparar productos y costes totales entre vendedores en vez de depender de una sola página comparativa.

## Qué te dice un precio de referencia y qué no

El precio «original» de una etiqueta puede ser el precio de venta recomendado por el fabricante, un precio que la tienda cobró antes u otro importe comparativo. La expresión utilizada y las reglas locales son importantes. Una calculadora puede confirmar que 84 € son un 30 % menos que 120 €, pero no puede comprobar si la tienda vendía normalmente el artículo a 120 €, si ese importe se aplica a todas las tallas o si otra tienda tenía un precio habitual más bajo.

Para valorar una oferta, combina las cuentas con pruebas. Comprueba el historial reciente del producto, compara la versión exacta en varias tiendas y lee qué representa el precio de referencia según el vendedor. Si el producto se anuncia con un descuento sobre el precio recomendado, pero otras tiendas lo venden habitualmente por menos, ese porcentaje quizá no refleje el ahorro que obtendrías frente al precio normal del mercado. Fíjate en el mejor total actual para el artículo y las condiciones que te interesan, no solo en el porcentaje del anuncio.

## Lista breve para evaluar un precio rebajado

- Divide el precio de oferta entre la proporción que queda después de la rebaja para recuperar el precio original implícito.
- Multiplica el importe recuperado por el descuento anunciado para comprobar el ahorro esperado.
- Compara el producto exacto en otras tiendas e incluye los gastos inevitables de envío o las comisiones.
- Revisa las reglas del cupón, la cantidad mínima, los requisitos de socio y las condiciones de devolución.
- Trata el precio «antes» de la tienda como un dato más, no como prueba del valor de mercado habitual.
- Si el precio de referencia parece engañoso, comprueba las normas de protección al consumidor de tu país.

La fórmula inversa del descuento es rápida: divide entre la parte que queda después de la rebaja. Es una buena forma de reconstruir un precio o confirmar las matemáticas de una promoción. Combínala con una comparación de precios y la lectura de las condiciones para decidir si la oferta te conviene. Un porcentaje grande solo aporta valor si el precio final, el producto y las condiciones se ajustan a lo que necesitas.
