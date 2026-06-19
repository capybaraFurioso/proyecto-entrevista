# MyFirstAngularApp

aqui los retos que encontre:

-No sabía iniciar un proyecto de Angular, entonces busqué en Google.
-Primero encontré que no tenía instalado npm install -g @angular/cli (primer paso).
-No sabía cómo iniciar un proyecto. Después busqué en Google y encontré que, haciendo [ng new], lo hacía. Por lo tanto, hice "ng new my-first-angular-app".
-Vi que el proyecto era .ts y .html, diferente a React, que es .JSX.
-No sabía por dónde modificaba mi aplicación. Alguien del equipo me dio una idea de empezar con un “Hola, mundo” y, al poco tiempo, lo hice.
-Luego me di cuenta de que estaba dentro de una carpeta src/app. Entré al .html y lo cambié, logrando así el “Hola, mundo”.
-Ahora que conocí cómo modificarlo, comencé a ver cómo es el Lifecycle en Angular.
-Después conocí lo que hace [ng g] para generar los archivos.
-Después vi que, usando ng g component, ng g interface y ng g services, ya generé los componentes y los servicios.
-Ahora que tengo ambos, pregunté a la IA cómo hacer un CRUD en Angular y me dio un código.
-Lo analicé, pero parece mal generado.
-Descargué un libro sobre Angular llamado “Pro Angular”, de Freeman.
-Comencé a leerlo y analicé cómo está escrito el código y cómo hacer una API RESTful.
-Después de haber leído, ya tenía una mejor idea de cómo se hace en este framework (Angular).
-Hablé con ChatGPT para que me guiara desde donde estoy y me dijera qué tengo que hacer.
-Me dio una guía más clara.
-La IA me dijo que tengo que hacer un json-server para consumir una API local sencilla (en JSON).
-Vi lo que era y, para no crear una API completa con backend, esto funcionará mejor como prueba.
-Como ya había creado los servicios, ya puedo consumir la API.
-Hago la prueba.

DATOS DEMO
![datos_api](image.png)


-Continúo y agrego más datos al .json para poder ver mejor el funcionamiento de los filtros a futuro.
-Apliqué logs porque me estaba mostrando datos solo a veces en el frontend.
-Le dije a la IA que me ayudara a ver por qué no me abría bien el serve e hizo unos logs.
-Leí los logs y pedí el arreglo para poder desplegar bien.
-Resuelto el serve.
-Ahora busco en Google cómo hacer un filtro para datos en Angular.js.
-Hice un tipo usando "type" de TypeScript que tenga 'asc' y 'desc' para diferenciar cuándo los datos se muestran de la manera en la que se aplique el “filtro”.
-Hago que siempre inicie ascendente.
-Hice un getter que se llama "sortedProducts", haciendo get "sortedProducts() ...".
-Hice una función llamada "setSortOrder(order: string)" que se encarga de actualizar sortOrder cuando el usuario cambia de opción.
-Hice el selector tipo ID usando id="sortOrder" y change(), que detecta los eventos de cuando se interactúa con ese elemento del filtro, donde se usa un dropdown con <option>, donde el usuario selecciona ese filtro.
-Aplico un CSS sencillo en components\product-manager\product-manager.css y src\style.css.

FILTRO ASCENDENTE
![filtro-ascendente-aplicado](image-1.png)

FILTRO DESCENDENTE
![filtr-descendente-aplicado](image-2.png)

