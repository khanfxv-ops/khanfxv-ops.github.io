---
layout: ../../layouts/BlogPost.astro
title: "Cómo calcular el porcentaje de descuento entre dos precios"
seoTitle: "Porcentaje de descuento entre dos precios | Calculadora"
description: "Calcula el porcentaje de descuento entre el precio original y el de oferta con la fórmula correcta, ejemplos, una hoja de cálculo y comprobaciones."
slug: percentage-discount-between-two-prices
category: Cálculo de descuentos
focusKeyword: calcular el porcentaje de descuento entre dos precios
relatedKeywords:
  - porcentaje entre precio antiguo y precio de oferta
  - fórmula del porcentaje de descuento
  - calcular una reducción de precio
datePublished: "2026-12-07"
dateModified: "2026-12-07"
---

Si conoces el precio original y el de oferta, puedes calcular qué porcentaje se ha reducido el precio. Resta el precio de oferta al original, divide la diferencia entre el precio original y multiplica por 100. La base correcta es el importe inicial; dividir entre el precio rebajado produce otra cifra.

La fórmula sirve para revisar una etiqueta, comparar un recibo con la promoción anunciada o calcular la diferencia entre dos presupuestos. Es fácil confundir los euros ahorrados con el porcentaje de ahorro. Esta guía explica la operación, cómo interpretar resultados que no son descuentos y cómo comprobar el cálculo con una hoja de cálculo o la [calculadora de descuentos](/#calculator).

## Fórmula del porcentaje de descuento

> Porcentaje de descuento = (precio original − precio rebajado) ÷ precio original × 100

Por ejemplo, un precio baja de 120 € a 90 €. La diferencia es 30 €. Divide 30 entre el precio original, 120, y multiplica por 100: 30 ÷ 120 × 100 = 25 %. El descuento es del 25 %.

El ahorro en dinero sigue siendo 30 €, pero el porcentaje expresa qué parte del precio inicial representa esa cantidad. La fórmula requiere un precio original mayor que cero. Si los dos precios son iguales, el resultado es 0 %. Si el precio de oferta es superior al original, el cálculo dará un número negativo, que indica un aumento y no un descuento.

## Sigue los pasos con otro ejemplo

Supongamos que un electrodoméstico costaba 250 € y ahora cuesta 200 €. Primero calcula la diferencia: 250 − 200 = 50 €. Después divide 50 entre 250: 0,20. Multiplica por 100 y obtendrás un descuento del 20 %.

Comprueba la dirección de la operación: el denominador es el precio original, no el precio nuevo. Si divides 50 entre 200 obtendrías 25 %, pero eso describiría los 50 € como parte del precio de oferta, no como parte del precio inicial que se redujo.

## Por qué se divide entre el precio original

El descuento responde a «¿qué parte del precio anterior se ha eliminado?». Por eso, el precio original es la base. Un ahorro de 20 € representa el 20 % de un precio de 100 €, pero el 25 % de un precio de 80 €. El importe es el mismo; cambia la base de comparación.

Esta diferencia aparece también al comparar subidas y bajadas. Si un precio aumenta de 80 € a 100 €, el aumento es del 25 % porque se mide desde 80 €. Si baja de 100 € a 80 €, la disminución es del 20 %. Consulta la guía sobre [descuentos para revertir un aumento de precio](/blog/discount-to-offset-price-increase/) para calcular el porcentaje que devuelve un precio nuevo al anterior.

## ¿Qué pasa si el precio nuevo es más alto?

Utiliza la misma fórmula. Si el precio original era 80 € y ahora cuesta 100 €, (80 − 100) ÷ 80 × 100 = −25 %. El resultado negativo indica que el nuevo precio aumentó un 25 % respecto al inicial. No lo presentes como un descuento.

Si quieres conocer cuánto habría que rebajar los 100 € para volver a 80 €, toma el precio nuevo como base: (100 − 80) ÷ 100 × 100 = 20 %. El descuento necesario para revertir el aumento no coincide con el porcentaje de la subida, porque los importes de referencia son distintos.

## Calcula la reducción en Excel o Google Sheets

Si A2 contiene el precio original y B2 el precio de oferta, puedes usar =(A2-B2)/A2 y aplicar formato de porcentaje. No multipliques por 100 si la celda ya tiene formato porcentual; la hoja mostrará el resultado correcto como 25 %.

Para muchas filas, copia la fórmula hacia abajo y etiqueta con claridad las columnas de precio original y de oferta. Añade una columna de ahorro en euros con =A2-B2. Para verificar la tasa, calcula el importe descontado a partir del precio original: =A2*C2 si C2 contiene el porcentaje como valor. La guía de Excel de Microsoft sobre [cálculos porcentuales](https://support.microsoft.com/en-us/excel/calculate-percentages-in-excel) explica operaciones habituales, incluidos los cambios entre valores. La fórmula es la misma en Google Sheets.

## Compara descuentos acumulados con una tasa única

Si una oferta aplica un 20 % y después un 10 % sobre el precio restante, usa el precio original y el total final para calcular el descuento efectivo. Partir de 100 € y terminar en 72 € da una reducción de (100−72) ÷ 100 × 100 = 28 %. No sumes las tasas para llamarlo 30 %. La guía sobre la [fórmula de descuento doble](/blog/why-20-plus-10-is-not-30-percent-off/) explica cada paso.

Si una oferta incluye importes fijos o se aplica solo a ciertas líneas, calcula primero el total real de la cesta y luego aplica la fórmula de dos precios al importe elegible. Mantén separados los impuestos, el envío y los productos que no reciben el descuento para evitar comparaciones engañosas.

## Calcula el precio original si conoces el descuento

A veces conoces el precio de oferta y la tasa, pero no el importe anterior. En ese caso, usa la fórmula inversa: precio original = precio rebajado ÷ (1 − descuento). Si el producto cuesta 90 € después de un 25 % de descuento, divide 90 entre 0,75 para obtener 120 €. Para ejemplos y consejos sobre precios de referencia, lee [cómo encontrar el precio original antes de un descuento](/blog/find-original-price-before-discount/).

## Errores comunes

- Dividir el ahorro entre el precio de oferta en vez de entre el original.
- Escribir los precios en orden inverso y confundir un aumento con una rebaja.
- Comparar productos, cantidades o condiciones diferentes.
- Sumar porcentajes acumulados en vez de aplicar cada uno al importe restante.
- Tratar el porcentaje anunciado como prueba de que el precio anterior era habitual.

El último punto es importante al valorar una oferta. La fórmula confirma si los precios mostrados implican el porcentaje anunciado, pero no demuestra que el precio de referencia fuera habitual, actual o válido según la ley. Compara el mismo producto en otras tiendas y, si puedes, revisa su historial. En la Unión Europea, la explicación de [Your Europe sobre precios injustos](https://europa.eu/youreurope/citizens/consumers/unfair-treatment/unfair-pricing/) describe reglas que exigen utilizar el precio más bajo de los 30 días anteriores para muchos anuncios de reducción. Los requisitos varían por país.

## Comprueba que las cifras sean comparables

Antes de calcular el porcentaje, confirma que los importes corresponden al mismo producto, tamaño y cantidad. Si un envase cambió de contenido, un modelo recibió accesorios nuevos o una cotización incluye entrega y otra no, la diferencia no es solo un descuento. Ajusta la comparación para que ambas cifras representen la misma compra.

Si el precio de oferta incluye un cupón exclusivo o una tarjeta de socio, anota el requisito. Un comprador sin esa tarjeta no pagaría el mismo precio. De igual modo, compara la base fiscal de forma coherente: no contrastes un precio con impuestos incluidos con otro antes de impuestos sin indicar la diferencia.

El redondeo también puede alterar el último decimal. Si una etiqueta muestra 19,99 € en vez de 20 €, utiliza el precio visible para el resultado que pagarías y conserva los importes exactos de la factura si revisas un registro comercial. Si el descuento anunciado no coincide exactamente, comprueba si el comercio redondea por línea o sobre el total.

## Cuando el porcentaje del anuncio no coincide

Una diferencia de uno o dos céntimos puede deberse a que la tienda redondea cada línea, utiliza más decimales internamente o basa la promoción en un precio distinto del que aparece en tu comparación. Repite el cálculo con el precio que indica la etiqueta y revisa si el cupón se aplicó antes de impuestos. No asumas fraude por una pequeña diferencia; busca la explicación en el detalle del recibo y las condiciones.

Si el porcentaje anunciado es muy distinto, verifica que ambos importes correspondan al mismo modelo y que no haya una cantidad mínima o un precio de socio. Pregunta al vendedor cuál es el precio de referencia y conserva la respuesta si necesitas presentar una reclamación.

## Rutina rápida de comprobación

1. Identifica el precio original y el precio que pagas.
2. Resta el segundo al primero para hallar el ahorro.
3. Divide el ahorro entre el precio original.
4. Multiplica por 100 o aplica formato porcentual.
5. Comprueba el resultado y las condiciones de la oferta.

Si el cambio incluye un cupón, una devolución o impuestos, decide qué importes quieres comparar. El total de caja puede combinar varios factores. Mantén separado el precio del artículo, el descuento, el impuesto, el envío y la recompensa; después calcula la reducción pertinente frente a una base comparable. Nuestra guía sobre [puntos, cupones y devoluciones](/blog/loyalty-points-coupons-cashback-real-discount/) explica cómo evitar contar el mismo beneficio dos veces.

Al comparar ofertas, revisa el porcentaje y el dinero que pagarás. Una tasa mayor sobre un precio inicial alto aún puede dejar un importe final superior al de una rebaja menor en otro lugar. Incluye cargos obligatorios, entrega, impuestos y requisitos del cupón. Para comprobarlo al instante, introduce los precios original y de oferta en la [calculadora de descuentos](/#calculator) y confirma que la promoción se aplique al producto que quieres comprar.
