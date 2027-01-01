# Explora el Mundo

Atlas interactivo en español para estudiar **continentes, países y capitales** a nivel de Bachillerato.

## Uso

Sitio estático sin cuentas, dependencias de ejecución ni backend. Para probarlo en local:

```bash
python -m http.server 8000
```

Abre http://localhost:8000. El mapa se sirve desde el repositorio, sin llamadas a servicios de mapas ni APIs externas. El progreso se almacena en localStorage del navegador.

## Calidad y fuentes

```bash
npm run check
```

El catálogo se basa en los 193 miembros de ONU y sus dos Estados observadores permanentes, con las regiones M49 y seis continentes de enseñanza. Las referencias oficiales y las excepciones están disponibles dentro de la aplicación. La cartografía vectorial simplificada Natural Earth 1:110m es de dominio público. Los mapas no resuelven ni implican reconocimiento de límites controvertidos.

## Arquitectura

- index.html: interfaz base.
- app/countries.js: catálogo y referencias institucionales.
- app/map-data.js: geometría estática y marcadores.
- app/map.js: interacción con el mapa.
- app/quiz.js: dominio, preguntas, evaluación y progreso.
- app/main.js + app/style.css: aplicación.
- tests/: regresiones del catálogo y dominio.
- docs/PROJECT_GOVERNANCE.md: alcance y ADR.

## Publicación

GitHub Pages requiere habilitar Pages en Settings → Pages, seleccionar Deploy from a branch, rama main y carpeta /(root). La URL de publicación la confirma GitHub cuando termina su despliegue. No se requieren servidores ni secretos.
