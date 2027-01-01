# Entrega v1

## Alcance
195 Estados del catálogo (193 Estados miembros y dos observadores de Naciones Unidas); seis continentes, América unificada. Antártida sin países ni capitales. Mapa interactivo y mudo, buscador, fichas, tarjetas, exámenes con nota sobre diez y repaso de errores. Sin estadísticas personales externas.

## Decisión arquitectónica
Sitio estático sin backend, dependencias ni compilación: suficiente para contenido público, accesibilidad, progreso en dispositivo y alojamiento GitHub Pages. Separación de datos, lógica de evaluación, cartografía y presentación para ampliación futura. Evita un servidor innecesario.

## Datos: referencias y límites
- ONU: https://www.un.org/es/about-us/member-states y https://www.un.org/es/about-us/non-member-states
- M49: https://unstats.un.org/unsd/methodology/m49/
- UNGEGN: https://unstats.un.org/unsd/geoinfo/geonames/About.htm
- Atlas IGN: https://www.ign.es/web/catalogo-cartoteca/resources/html/031459.html
- Fichas MAE: https://exteriores.gob.es/es/Comunicacion/Paginas/Ficha.aspx
- Currículo: https://www.boe.es/eli/es/rd/2022/04/05/243
- Guinea Ecuatorial: Decreto Ley 1/2026, Ciudad de la Paz.
- Indonesia: ficha española de 2026, Yakarta; traslado de Nusantara en desarrollo.

Las referencias se han consultado para el criterio de cobertura y los casos recientes. No se ha completado una auditoría documental individual de las 195 fichas. Los nombres se presentan en español de uso habitual, no todos como denominaciones oficiales largas. Los cambios futuros deben revisarse contra el Estado correspondiente.

Cartografía Natural Earth Admin 0 countries 1:110m (dominio público); geometría convertida a SVG en proyección equirectangular, precisión gráfica de 0,1 unidades. 29 marcadores aproximados complementan países ausentes por escala. No es un mapa de delimitación jurídica.

## Pruebas previstas y ejecutadas
- Regresión del catálogo, conteos, cobertura de mapa, casos especiales, generación de preguntas, evaluación y progreso: npm run check.
- Smoke local del navegador: revisar atlas, tarjetas, examen, persistencia y versión móvil.
- CI: GitHub Actions.
- Publicación: GitHub Pages y comprobación de URL.

## Limitaciones
No hay cuentas, sincronización entre dispositivos ni analítica en servidor. Mapas de baja resolución, sin pretensiones jurídicas. El modelo de regiones es didáctico; existen otros modelos escolares. No se ha incluido geografía física, económica ni humana.

## Resultado inicial
Siete pruebas automatizadas de dominio pasaron en Node 24. La prueba de navegador local no pudo arrancar: el ejecutable Chromium de este entorno no está instalado aunque existe su lanzador; se solicita el smoke en CI con Chrome del runner. No confundir la prueba pendiente con una prueba superada.
