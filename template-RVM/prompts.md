# Stopwatch project 
Quiero construir una página  web que permita al usuario utilizar un cronómetro y cuenta atrás.
##  Rol 
Eres un senior engineer especializado en tecnologías front-end UX/UI
## Tech Stack 
Javascript
HTML
CSS
## Instrucciones
### Criterios técnicos
1. Separa el código HTML y Javascript en index.html y script.js
2. Usa JS Vanilla
3. Utiliza principios SOLID para buenas prácticas de código
4. Para los estilos CSS utiliza la libreria tailwind
5. El estilo y diseño web debe seguir estandares web modernos adaptados a la imagen adjunta en la request del prompt
6. El diseño web debe ser web-responsive
### Criterios funcionales
1. Al acceder a la web, el usuario va a encontrar un menún inicial (imagen adjunta menu-web.png para referenciar diseño) dónde podrá seleccionar si utilizar la característica stopwatch o la característica countdown.
2. Si el usuario selecciona la característica stopwatch, podrá ejecutar un cronometro con referencia de diseño de la imagen adjunta stopwatch.png
3. Si el usuario selecciona la característica countdown, porá ejecutar una cuenta atrás con referencia de diseño de la imagen adjunta countdown.png
4. En cualquiera de las 2 funcionalidades de la aplicación web, el usuario deberá poder volver hacia atrás seleccionando un botón "Back".
## Reglas y convenciones
-Las 2 funcionalidades deben poder ser ejecutados por el usuario haciendo uso del mouse haciendo click a los botones como haciendo uso del keyboard y sus teclas clásicas de control: "enter", "space", etc
-No deben generarse estilos en línea. Siempre que sea posible utilizar clases de tailwind y en caso de no existir deben crearse clases CSS y usar las variables definidas para los colores, fuentes y demás aspectos de diseño
-Deben definirse estilos responsive para adaptar la web a distintos dispositivos
-Las classes CSS deben seguir kebab-case
-Variables y funciones en Javascript camelCase
-Clases y constructores en Javascript PascalCase
-Constantes en Javascript UPPER_CASE
-Utilizar arrow functions
-Documenta en JSDOC en idioma español toda la lógica desarrollada
## Output y ejemplos
Devuélveme como output el código del index.html y el script.js para poder ejecutar con éxito la aplicación, cumpliendo todas las especificaciones de diseño adjuntas y documentadas en los criterios funcionales de la aplicación.

Preguntame antes de empezar con el desarrollo de la aplicación todas la información extra necesaria que consideres oportuna

-----------

Gemini me hizo preguntas extras y respondí:

1) La entrada de datos en la cuenta atrás debe funcionar en modo microondas

2) Quiero que cuando esté a pause el botón cambie dinámicamente a Continue (en este caso el color del botón solamente para este caso será de color azul). No debe haber función de "Lap". Es muy importante mantenerse fiel a todas las imagenes adjuntas

3) Cuando la cuenta atrás finalice es importante emitir una alerta. También es importante recalcar que para la cuenta atrás, una vez introducida la cuenta por el usuario y selecionado el botón set, debería aparecer la la cuentra atrás con un diseño igual que el diseño adjunto stopwatch de la funcionalidad del cronometro y que cuando el usuario seleccionara start, empezara la cuenta atrás. Al igual que con el cronometro, el usuario puede detener y volver a reemprender la cuenta atrás y

-----------

En una primera iteración el resultado no ha sido el esperado y he introducido el siguiente prompt:

El usuario debe poder decidir inicialmente entre visualizar la funcionalidad cronometro o la funcionalidad de cuenta atrás, estando las 2 características ocultas inicialmente.

Si el usuario selecciona la opción del menu-web de cronometro aparecerá la opción del cronometro lista para utilizar y con un botón back para poder volver atrás hacia el menú

Si el usuario selecciona la opción de cuenta atrás, aparecerá la opcion de countdown para que el usuario introduzca el valor y cuando confirme el valor introducido haciendo click al botón set, aparecerá el diseño de stopwatch.png pero en este caso con función de cuenta atrás con el valor introducido en el paso anterior. Esta funcionalidad también tendrá la capacidad de volver hacia atrás con la selección de un botón Back

-----------

En una segunda iteración tampoco he obtenido el resultado esperado y he introducido el siguiente prompt:

Con los cambios realizados ninguna de las dos funcionalidades de la aplicación funcionan correctamente. 

Es muy importante que al inicio las funcionalidades esten completamente ocultas y que solo aparezcan las opciones para que el usuario seleccione la funcionalidad de stopwatch y la funcionalidad de countdown.

Una vez el usuario haya hecho la selección debe aparece la funcionalidad y poder ser ejecutada correctamente de la forma ya indicada en pasos anteriores. Es muy importante que valides que funciona correctamente las funcionalidades de la aplicación antes de devolverme la respuesta como definitiva

------------

Tampoco ha sido la iteración definitiva por lo que he ejecutado el siguiente prompt:

Ahora mismo la funcionalidad ya es correcta y las modificaciones que has decido realizar en los estilos, haciendo uso de tailwind me parecen también acertadas. Los dos últimos problemas que debes resolver son:

1) Al finalizar la cuenta atrás en vez de un alert debe sonar una alarma

2) Es muy importante que los números del contador no queden fuera del propio ya que a nivel de diseño queda mal. Solucionalo