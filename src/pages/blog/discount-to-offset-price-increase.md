---
layout: ../../layouts/BlogPost.astro
title: "¿Qué descuento hace falta para compensar una subida de precio?"
seoTitle: "Descuento para revertir una subida de precio"
description: "Calcula la rebaja necesaria para volver al precio anterior tras una subida y descubre por qué el porcentaje de recuperación no coincide con el aumento."
slug: discount-to-offset-price-increase
category: Cálculo de descuentos
focusKeyword: descuento para compensar una subida de precio
relatedKeywords:
  - revertir una subida de precio con un descuento
  - fórmula para recuperar un precio
  - cambio porcentual y rebaja
datePublished: "2026-12-07"
dateModified: "2026-12-07"
---

Cuando un precio sube, el descuento necesario para volver al importe anterior suele ser menor que el porcentaje de la subida. Si un producto pasa de 100 € a 120 €, el aumento es de 20 € o el 20 % del precio inicial. Para volver de 120 € a 100 €, hay que descontar esos mismos 20 €, que representan el 16,67 % del nuevo precio. La base cambió, aunque la diferencia en euros sea idéntica.

La [calculadora para revertir un aumento de precio](/tools/price-increase-recovery-calculator/) obtiene esa tasa a partir de los importes anterior y actual. Te sirve para revisar una promoción o comparar un precio nuevo con el antiguo, pero no comprueba si el precio anterior anunciado fue habitual ni si la oferta cumple las normas locales.

## Fórmula para recuperar el precio anterior

Resta el precio anterior al nuevo para obtener la reducción necesaria. Divide la diferencia entre el precio nuevo y multiplica por 100:

> Descuento de recuperación = (precio nuevo − precio anterior) ÷ precio nuevo × 100

Con un precio anterior de 100 € y uno nuevo de 120 €, la cuenta es (120 − 100) ÷ 120 × 100 = 16,67 %. Aplicar esa tasa a 120 € resta aproximadamente 20 € y devuelve el precio a 100 €.

La fórmula toma el precio nuevo como base porque es el importe sobre el que se aplicaría el descuento. Si el precio nuevo es igual o inferior al anterior, no hay una subida que compensar. El cálculo no incluye impuestos, envío ni comisiones adicionales.

## Por qué el mismo porcentaje no deshace el cambio

Los porcentajes comparan una diferencia con una base específica. Al subir de 100 € a 120 €, los 20 € adicionales se dividen entre 100 €, lo que da un 20 %. Al rebajar de 120 € a 100 €, esos 20 € se dividen entre 120 €, lo que da 16,67 %. Si aplicas un descuento del 20 % al nuevo importe, restas 24 € y llegas a 96 €, cuatro euros por debajo del precio anterior.

Este patrón aparece en muchos cambios porcentuales: un aumento y una disminución con la misma tasa no suelen anularse. Para entender la base de otras rebajas, consulta la guía sobre [cómo calcular el porcentaje de descuento entre dos precios](/blog/percentage-discount-between-two-prices/).

## Ejemplos rápidos

Si un precio sube de 80 € a 100 €, el aumento es de 20 €. Para volver a 80 €, divide 20 entre 100: el descuento necesario es del 20 %. En cambio, si sube de 100 € a 150 €, hace falta descontar 50 € de los nuevos 150 €, es decir, un 33,33 %.

Con un aumento de 100 € a 110 €, se necesita una rebaja de 10 € sobre 110 €, o un 9,09 %. Aunque el aumento fue del 10 %, aplicar un 10 % de descuento dejaría el precio en 99 €, un euro por debajo del anterior.

## Ejemplo con un precio de estantería

Imagina que una tienda aumentó un artículo de 80 € a 92 €. La subida fue de 12 €, que equivale al 15 % de 80 €. Para volver a 80 €, el descuento se calcula desde 92 €: 12 ÷ 92 × 100 = aproximadamente 13,04 %. Aplicar una rebaja del 15 % a 92 € restaría 13,80 € y llevaría el artículo a 78,20 €.

La [guía de la FTC para comparar compras online](https://consumer.ftc.gov/articles/online-shopping) recomienda revisar el coste total, incluidos envío, impuestos y otros cargos, cuando se compara una oferta. Una reducción que recupera el precio de estantería quizá no devuelva el coste final si los gastos adicionales también cambiaron.

## Usa una fórmula en una hoja de cálculo

Coloca el precio anterior en A2 y el nuevo en B2. Para calcular el porcentaje de recuperación, utiliza =(B2-A2)/B2 y aplica formato de porcentaje. Para obtener el importe que hay que reducir, utiliza =B2-A2. Esta fórmula supone que el nuevo precio es superior al anterior; puedes añadir una comprobación para que la hoja muestre un mensaje si no existe un aumento.

En Excel o Google Sheets, mantén los precios en la misma moneda y utiliza la tasa sin dividirla de nuevo si la celda ya está en formato porcentual. Si necesitas otras fórmulas de descuento, consulta nuestra [guía para calcular descuentos en Excel y Google Sheets](/blog/discount-formula-excel-google-sheets/).

## Distingue recuperar un precio de recuperar poder adquisitivo

Volver a la cifra anterior de una etiqueta no significa necesariamente recuperar el mismo poder de compra. Los precios de otros productos, impuestos, tarifas y costes de entrega pueden haber cambiado. Si el artículo cuesta 100 € ahora y costaba 100 € hace un año, el precio nominal es igual, pero el coste relativo frente a otros gastos puede ser distinto.

También importa la unidad. Un envase puede conservar el precio, pero reducir el contenido. Compara el precio por kilo, litro o unidad además del importe de la etiqueta. Para paquetes de distintos tamaños, usa el [comparador de precio por unidad](/tools/unit-price-comparator/).

## Cuándo un descuento no equivale a recuperar el precio

La herramienta relaciona dos precios. No demuestra que un valor «antes» fuera el importe habitual de venta ni garantiza que la tienda lo cobrara durante un periodo concreto. Compara el modelo exacto entre varios vendedores y guarda referencias fechadas cuando estés siguiendo una compra. Las reglas sobre precios de referencia varían según el país.

Para un negocio, el precio de recuperación también afecta al margen. Una subida pudo ser necesaria por un aumento de costes; revertirla con una promoción puede reducir la contribución aunque el precio vuelva al nivel anterior. Calcula el coste unitario y el margen junto con el precio de venta. La guía sobre [cómo ofrecer descuentos sin perder margen de beneficio](/blog/offer-discounts-without-losing-profit-margin/) explica cómo fijar un suelo de precio después de cambios en los costes.

## Distingue precio nominal y coste total

Una rebaja puede devolver el importe de la etiqueta al nivel anterior sin recuperar el mismo total de compra. El envío, la manipulación, los impuestos, las comisiones, el tipo de cambio, el tamaño del envase y el plazo de entrega pueden cambiar. Compara la misma base en ambos momentos: igual cantidad, moneda, servicio y cargos necesarios. La [guía de la FTC para comparar compras](https://consumer.ftc.gov/articles/online-shopping) recomienda revisar el coste total, incluidos envío, impuestos y otros gastos, al evaluar ofertas online.

En una compra de varios artículos, decide si quieres comparar el precio unitario o el de toda la cesta. Una subida de 10 € por unidad puede tener un efecto distinto según compres una unidad o veinte. Si el precio cambia por volumen, calcula el total según el tramo aplicable y no multipliques una rebaja anunciada por una cantidad que no cumple los requisitos.

## Comprueba el precio de referencia

El cálculo de recuperación solo conecta dos cantidades que tú introduces. No verifica cuánto tiempo se aplicó el precio anterior ni si representaba el precio normal. Guarda una captura fechada o consulta un historial de precios fiable y comprueba que la comparación sea del mismo modelo. Si la tienda presenta un precio «antes», revisa cómo define esa referencia y qué normas de publicidad rigen en tu zona.

## Planifica la comparación con una fecha y una cantidad

Al reconstruir un precio, anota cuándo se aplicó cada importe y a qué tamaño o versión correspondía. Un precio de hace un año puede ser de una presentación distinta, una tienda diferente o una promoción temporal. Si la cantidad cambió, calcula el precio por unidad antes de comparar. Un envase de menor tamaño con el mismo precio representa un coste unitario más alto aunque la etiqueta no haya aumentado.

Para una empresa, guarda el coste del producto y el precio de venta por separado. Si los costes aumentaron desde la referencia anterior, reducir el precio hasta ese punto puede no ser sostenible. Usa un margen objetivo y considera si una promoción breve puede responder mejor a la situación que restablecer un precio antiguo de forma permanente.

## Lista para revertir una subida

- Resta el precio anterior al nuevo para hallar la diferencia en dinero.
- Divide la diferencia entre el precio nuevo, no entre el antiguo.
- Aplica la tasa resultante y confirma que vuelves al importe inicial.
- Compara el coste total con impuestos, envío y comisiones.
- Comprueba cambios en el tamaño del producto y en las condiciones de la promoción.
- Si vendes el producto, revisa el efecto de la rebaja en tu margen.

La clave es utilizar como base el precio al que aplicarás el descuento. Así obtendrás la reducción que devuelve el importe a su nivel anterior, sin confundir el porcentaje de la subida con el de recuperación.
