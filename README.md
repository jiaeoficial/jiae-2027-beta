# JIAE 2027

Sitio estático de las Jornadas de Inteligencia Artificial y Educación. Está preparado para publicarse en GitHub Pages sin proceso de compilación.

## Crear el formulario de propuestas en Google Drive

El script `crear-formulario-jiae.gs` crea un Google Form y una hoja de cálculo
para las respuestas en la cuenta de Google con la que lo ejecutes.

1. Iniciá sesión en la cuenta de Google donde quieras guardar el formulario.
2. Abrí [script.google.com](https://script.google.com/) y creá un proyecto nuevo.
3. Reemplazá todo el contenido del editor por el contenido completo de
   `crear-formulario-jiae.gs` y guardalo; no lo pegues al final del código anterior.
4. Seleccioná `crearFormularioJIAE2027` y presioná **Ejecutar**. Aceptá los
   permisos solicitados por Google.
5. En el registro de ejecución, copiá el **Enlace para responder** y guardalo.
   El enlace de edición y el de la planilla de respuestas también aparecerán allí.
   Si falla, abrí **Ejecuciones** en el panel izquierdo para ver el paso y el
   mensaje del error; el enlace de edición también queda registrado si el
   formulario llegó a crearse.

Si la ejecución anterior creó un formulario vacío, ejecutá la versión actualizada
del script. Va a crear un formulario nuevo la primera vez; usá el enlace que
aparezca en esa nueva ejecución y podés borrar el formulario vacío anterior.
Las ejecuciones posteriores del script reutilizan el formulario creado por ese
proyecto y no reemplazan preguntas si ya hay respuestas.

El formulario recoge el título, tipo de presentación, descripción, autoría,
afiliación, correo de contacto y palabras clave. No solicita archivos ni datos
de acceso a Google. Revisá el formulario y sus permisos de uso compartido antes
de difundirlo. La fecha límite publicada es el 28 de febrero de 2027; el
formulario no se cierra automáticamente, así que habrá que dejar de aceptar
respuestas manualmente al vencer el plazo.

El formulario ya está conectado al botón **Presentá tu propuesta** del sitio.
Cuando publiques el cambio, quienes visiten el sitio podrán abrirlo para enviar
sus propuestas.

## Sitio beta en GitHub Pages

- Sitio: [jiaeoficial.github.io/jiae-2027-beta](https://jiaeoficial.github.io/jiae-2027-beta/)
- Repositorio: [jiaeoficial/jiae-2027-beta](https://github.com/jiaeoficial/jiae-2027-beta)

Los cambios enviados a la rama `main` se publican automáticamente con GitHub Actions.

El correo de contacto publicado en el sitio es `jiaeoficial@gmail.com`.

## Retratos del equipo

El equipo organizador incluye retratos de Manuela Cabezas, Ivana Marsicano y
Santiago Hernández proporcionados para el sitio. El retrato de Matti Tedre
incluye enlace a su perfil institucional:

- Matti Tedre: [UEFConnect](https://uefconnect.uef.fi/en/matti.tedre/)

Las tarjetas restantes muestran iniciales hasta contar con retratos autorizados
para publicación.
