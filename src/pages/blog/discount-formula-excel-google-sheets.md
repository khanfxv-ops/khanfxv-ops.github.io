---
layout: ../../layouts/BlogPost.astro
title: "Fórmulas de descuento en Excel y Google Sheets: ejemplos listos para usar"
seoTitle: "Fórmulas de descuento para Excel y Sheets | Calculadora de descuentos"
description: "Copia fórmulas de descuento para Excel y Google Sheets y calcula precios de oferta, ahorros, descuentos inversos, cupones acumulados y porcentajes."
slug: discount-formula-excel-google-sheets
category: Hojas de cálculo
focusKeyword: fórmula de descuento en Excel
relatedKeywords:
  - fórmula de descuento en Google Sheets
  - fórmula de precio de oferta en una hoja de cálculo
  - calcular porcentaje de descuento en Excel
datePublished: "2026-12-07"
dateModified: "2026-12-07"
---

Una hoja de cálculo resulta útil cuando necesitas revisar muchos precios, comparar presupuestos de proveedores o mantener una tabla de promociones. La fórmula básica para aplicar un descuento es breve, pero el formato de los datos importa. Si una celda contiene 20 %, úsala como porcentaje. Si contiene el número 20, divídelo entre 100 en la fórmula. Mezclar estas convenciones puede convertir un descuento del 20 % en un cálculo del 2.000 % o dejar casi intacto el precio.

Esta guía incluye fórmulas para Excel y Google Sheets con el mismo ejemplo: el precio original está en la columna A y el porcentaje de descuento en la columna B. También muestra cómo calcular el ahorro, recuperar el precio original, acumular dos cupones y aplicar una rebaja a una lista. Si solo quieres revisar una oferta, prueba nuestra [calculadora de descuentos online](/#calculator) y compara su método con las fórmulas de la hoja.

## Elige cómo introducir el porcentaje de descuento

Antes de escribir una fórmula, decide si la celda del descuento guardará un valor porcentual o un porcentaje entero. Los dos formatos funcionan, pero la fórmula tiene que corresponder al dato.

- **Celda con porcentaje:** escribe 20 % en B2. Excel y Sheets lo guardan como 0,20. La fórmula del precio rebajado es =A2*(1-B2).
- **Celda con número entero:** escribe 20 en B2. La fórmula del precio rebajado es =A2*(1-B2/100).

Si el precio original es 120 € y el descuento es del 20 %, ambas fórmulas dan 96 €. El ahorro es de 24 €. Si B2 contiene 20 % pero la fórmula también divide B2 entre 100, la hoja interpreta la tasa como 0,002 y solo resta un 0,2 %. En cambio, si introduces 20 como número entero y no divides entre 100, el multiplicador 1−20 será negativo. Añade un encabezado claro sobre la columna, como «Porcentaje de descuento (escribe 20 %)» o «Descuento % (escribe 20)», para que cualquiera entienda el formato.

La [guía de Microsoft sobre porcentajes en Excel](https://support.microsoft.com/en-us/excel/multiply-by-a-percentage-in-excel) utiliza el mismo patrón de parte restante, por ejemplo =B2*(1-C2). Google Sheets también permite multiplicar con el operador *. Su documentación de la función [MULTIPLY](https://support.google.com/docs/answer/3093978?hl=en) explica que MULTIPLY(valor1, valor2) equivale a utilizar el asterisco.

## Calcula el precio rebajado

Supongamos que A2 contiene el precio original y B2 el valor 20 %. En C2, escribe:

    =A2*(1-B2)

La expresión entre paréntesis calcula la parte que queda después de la rebaja. Si B2 es 20 %, entonces 1−B2 equivale al 80 %, o 0,80. Multiplicar 120 € por 0,80 da 96 €. Si B2 contiene una tasa entera, utiliza:

    =A2*(1-B2/100)

La fórmula sirve para un artículo, una lista de precios o un presupuesto. Aplica formato de moneda con la divisa que corresponda a los datos de origen. Cambiar el formato a otra moneda no convierte el importe según tipos de cambio. Guarda el descuento como un valor porcentual y no como texto con un signo de porcentaje si quieres reutilizarlo en operaciones.

## Calcula el importe ahorrado

El ahorro es el importe original multiplicado por el porcentaje. Si B2 contiene un valor como 20 %, escribe:

    =A2*B2

Si B2 contiene el número entero 20, escribe:

    =A2*B2/100

Para 120 € con un descuento del 20 %, el ahorro es 120 € × 0,20 = 24 €. El precio rebajado y el ahorro deben sumar el precio original: 96 € + 24 € = 120 €. Esta es una comprobación rápida para revisar una fila de datos. Si el total no coincide, revisa la tasa, la fórmula y si el producto ya tenía otra rebaja antes de aplicar el cupón.

Para mostrar el porcentaje efectivo si conoces el precio original y el importe de oferta, escribe =(A2-C2)/A2 si C2 contiene el precio rebajado y aplica formato de porcentaje. La fórmula supone que A2 es mayor que cero. Es la misma reducción porcentual que se utiliza para comparar dos importes; consulta nuestra [guía para calcular el porcentaje de descuento entre dos precios](/blog/percentage-discount-between-two-prices/) para ver cómo interpretarlo y conocer sus límites.

## Calcula el precio original a partir del precio de oferta

A veces se conoce el precio actual y el porcentaje, pero falta el precio original en un recibo o en una página de producto. Coloca el precio de oferta en C2 y la tasa en B2. Si B2 está guardada como 20 %, utiliza:

    =C2/(1-B2)

Si B2 contiene el entero 20, utiliza:

    =C2/(1-B2/100)

Si un producto cuesta 72 € tras aplicar un descuento del 20 %, el cálculo es 72 € ÷ 0,80 = 90 €. Comprueba el resultado aplicando un 20 % de descuento a 90 €; volverás a obtener 72 €. La tasa debe ser inferior al 100 %, ya que una rebaja total no deja importe que permita recuperar el precio. No calcules el precio anterior simplemente sumando la misma tasa al precio de oferta: la base del porcentaje sería distinta. Si quieres investigar un precio de referencia anunciado, consulta la guía completa de la [fórmula inversa del descuento](/blog/find-original-price-before-discount/).

## Aplica dos descuentos sucesivos

Si el primer y segundo descuento están en B2 y C2, y ambas celdas contienen porcentajes, calcula el precio final así:

    =A2*(1-B2)*(1-C2)

Si las celdas contienen tasas enteras, utiliza:

    =A2*(1-B2/100)*(1-C2/100)

Con 100 € y descuentos del 20 % y 10 %, el precio final es 100 € × 0,80 × 0,90 = 72 €. El descuento efectivo es del 28 %, no del 30 %. La fórmula supone que la tienda aplica cada rebaja sobre el precio actualizado y que permite combinar las ofertas. Un cupón con compra mínima, que excluya productos rebajados o que reste una cantidad fija puede funcionar de otra manera. Lee la explicación de [por qué un descuento del 20 % + 10 % no equivale al 30 %](/blog/why-20-plus-10-is-not-30-percent-off/).

## Copia la fórmula en una lista sin mover la tasa

Para una lista de productos, guarda los precios originales en A2:A100, los descuentos en B2:B100 y los precios rebajados en C2:C100. Escribe =A2*(1-B2) en C2 y copia la fórmula hacia abajo. Las referencias de fila suelen ajustarse al copiar: la fila 3 pasará a utilizar A3 y B3. Este comportamiento es el adecuado si cada producto tiene su propio descuento.

Si todos los artículos tienen la misma tasa guardada en B1, convierte la referencia de B1 en absoluta para que no se mueva al rellenar las filas. Si B1 contiene un porcentaje, escribe =A2*(1-$B$1) en C2 y copia la fórmula. Los signos de dólar fijan la columna y la fila de la celda del descuento. Microsoft explica el uso de referencias absolutas en su guía de porcentajes. Añade una etiqueta clara a la tasa fija y considera proteger esa celda para evitar cambios involuntarios en una hoja compartida.

## Añade impuestos después del descuento

Para hacer una estimación sencilla en la que el impuesto se calcula sobre el subtotal rebajado, coloca la tasa en D2. Si D2 contiene un porcentaje, calcula el total así:

    =C2*(1+D2)

Si C2 contiene el precio original y B2 el porcentaje de descuento, puedes combinar los pasos: =A2*(1-B2)*(1+D2). Si el impuesto está escrito como número entero, divide D2 entre 100. Por ejemplo, 120 € con un 20 % de descuento queda en 96 € antes de impuestos; con una tasa indicada del 8 %, la estimación es 96 € × 1,08 = 103,68 €.

Este es un modelo matemático, no una regla fiscal universal. Los tipos, las bases imponibles, los impuestos incluidos, las exenciones por producto y el orden que aparece en las facturas varían según el lugar y la compra. Utiliza el tipo y la base que correspondan a la venta y compara el resultado con el importe final del vendedor. Nuestra [calculadora de descuentos con impuestos](/tools/vat-sales-tax-calculator/) también presenta el impuesto como una estimación.

## Aplica formato y revisa la hoja

Utiliza columnas distintas para los datos introducidos, los resultados y las notas sobre las condiciones de la oferta. Indica si los porcentajes se escriben como 20 % o como 20. Aplica formato de moneda después de confirmar la divisa de los datos de origen. Si tus reglas comerciales requieren precisión, conserva al menos dos decimales en los valores intermedios y decide si se redondea cada línea del producto o solo el total de la factura. La decisión puede provocar pequeñas diferencias en la conciliación.

Para revisar rápidamente una fórmula, comprueba que el precio de venta no supere el original cuando hay un descuento positivo, que el ahorro no sea negativo y que el ahorro más el precio rebajado coincidan con el importe inicial. En una promoción acumulada, verifica la base utilizada para cada descuento. Añade una celda aparte para el código del cupón o los requisitos, en vez de ocultar esa hipótesis dentro de la fórmula. Si algo parece incorrecto, prueba la fórmula con un ejemplo sencillo que conozcas, como 100 € con un descuento del 20 %, que debe dar 80 €.

Puedes evitar errores cuando el precio original está vacío o es cero con =IF(A2=0,"",(A2-B2)/A2), donde A2 es el precio original y B2 el de oferta. La celda se queda vacía con un precio original igual a cero, en vez de mostrar un error de división. Para marcar un precio de venta superior al original, utiliza una columna de estado como =IF(B2>A2,"Revisar aumento de precio","Descuento"). Estas comprobaciones no sustituyen la revisión de los datos del producto, pero facilitan la detección de filas poco habituales antes de compartir un presupuesto o informe.

Mantén los datos sin procesar separados de las celdas con formato de presentación. Una celda numérica con 20 % sirve en los cálculos; un texto como «20 por ciento» puede no funcionar en las operaciones. Si importas datos de un sistema de punto de venta, confirma si las tasas llegan como 0,2, 20 o como texto. Comprueba una fila manualmente antes de copiar la fórmula a miles de artículos. Una diferencia pequeña en el formato de entrada puede producir un error grande y repetido en todos los precios.

## Referencia rápida de fórmulas para hojas de cálculo

| Tarea | Celda con porcentaje | Tasa como número entero |
| --- | --- | --- |
| Precio rebajado | =A2*(1-B2) | =A2*(1-B2/100) |
| Ahorro | =A2*B2 | =A2*B2/100 |
| Precio original | =C2/(1-B2) | =C2/(1-B2/100) |
| Dos descuentos sucesivos | =A2*(1-B2)*(1-C2) | =A2*(1-B2/100)*(1-C2/100) |

Estas fórmulas funcionan tanto en Excel como en Google Sheets, porque utilizan operadores aritméticos habituales. La mejor protección es mantener la coherencia: comprueba cómo guarda la hoja los porcentajes, deja clara la base del precio y valida el resultado con un ejemplo antes de aplicarlo a una lista extensa.
