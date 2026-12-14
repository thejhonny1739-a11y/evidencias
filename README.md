# Evidencias

Página para tomar fotos de evidencia con la tablet o el celular y convertirlas en **un solo PDF**
(una foto por hoja A4), que se guarda en el mismo dispositivo para adjuntarlo al caso.

- Funciona sin PC y, una vez instalada, también sin internet.
- Las fotos **no salen del dispositivo**: esta página no las sube a ningún servidor.
- Es la misma página del "Receptor de fotos" (v5.12), en modo "solo tablet".

## Instalar en la pantalla de inicio

**iPad / iPhone (Safari):** abrir la dirección → botón Compartir (cuadro con flecha) →
"Agregar a pantalla de inicio" → Agregar.

**Android (Chrome):** abrir la dirección → menú ⋮ → "Agregar a la pantalla principal"
(o "Instalar app") → Agregar.

Ábrala una vez con internet; después funciona aunque la red de la tienda no tenga salida.

## Uso

1. Al abrir, la cámara está cerrada. **📷 Abrir cámara** abre la cámara de la página
   (**✕ Cerrar cámara** la apaga), o tome las fotos con la cámara normal del equipo y súbalas
   con **🖼️ Galería** (puede elegir varias de una vez).
2. Escriba la **ODS** (recomendado; si se deja vacía no pasa nada). El PDF queda con nombre corto:
   `ODS12345_1214_1352.pdf` (ODS, mes y día, hora y minuto) o `Evid_1214_1352.pdf` sin ODS.
3. **✨ Calidad**: Máxima / Alta (recomendada) / Media / Ligera.
4. **Listo ✓** → "Guardar en el dispositivo" → Guardar.
   iPad: elegir "Guardar en Archivos". Android: queda en Descargas.
5. Adjuntar ese PDF al caso.

## Actualizar

Reemplazar `index.html` y cambiar `VERSION` en `sw.js`. Las tablets reciben la versión nueva
la próxima vez que abran la página con internet.
