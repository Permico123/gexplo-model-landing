# gexplo-model-landing

Página de modelado 3D de GEXPLO: https://model.gexplo.com (inglés), /es/ y /pt/.

HTML estático, sin compilación. El 3D usa three.js (incluido). La misma versión está en gexplo.com/model/.

El formulario envía a `/enviar.php`, que `vercel.json` deriva a gexplo.com/model/enviar.php; las consultas llegan a info@gexplo.com.

Se publica solo en Vercel con cada cambio en `main`.
