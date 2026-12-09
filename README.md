# Calculadora de descuentos

Sitio web de calculadoras de descuentos para calculadoradedescuentos.com. Los cálculos se realizan en el navegador.

## Desarrollo

```sh
npm install
npm run dev
```

## Google Analytics 4

1. Crea una propiedad de GA4 y copia su ID de medición, con formato `G-XXXXXXXXXX`.
2. Añade `PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX` a `.env` en desarrollo y a las variables de entorno de producción.
3. Publica de nuevo el sitio. La etiqueta de Analytics permanecerá bloqueada hasta que la persona permita la analítica en el aviso de privacidad.

Si no se configura un ID, el sitio no carga la etiqueta ni envía solicitudes a Google Analytics.

## Producción

```sh
npm run build
npm run preview
```

El aviso actual gestiona el consentimiento de analítica. Antes de activar Google AdSense, configura una plataforma de gestión del consentimiento certificada por Google para las regiones donde sea necesaria.
