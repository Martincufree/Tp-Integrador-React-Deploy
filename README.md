Tp-Integrador-React-Deploy

Objetivo del Proyecto
Este trabajo práctico integrador tiene como propósito consolidar el desarrollo de interfaces en React, el consumo de datos desde una API externa, la sincronización del estado con el hook useEffect, el despliegue de la aplicación y la gestión global del estado con Redux Toolkit.

Tecnologías Utilizadas
Vite + React: Entorno de desarrollo y librería base.
React Router: Para la navegación entre las vistas de Inicio y Listado.
Redux Toolkit: Para el manejo del estado global (favoritos).
Fetch API: Para el consumo de datos desde la API de Rick and Morty.
gh-pages: Herramienta utilizada para el despliegue en producción.

Enlace del DeployLa aplicación se encuentra desplegada y es accesible en la siguiente URL: https://Martincufree.github.io/Tp-Integrador-React-Deploy/ 

Instrucciones de Instalación y Ejecución

Si deseas ejecutar este proyecto de forma local, sigue estos pasos:

Clonar el repositorio: git clone https://github.com/Martincufree/Tp-Integrador-React-Deploy.git
Instalar las dependencias: npm install
Iniciar el servidor de desarrollo:npm run dev

Procedimiento de Despliegue Para publicar la aplicación en GitHub Pages se realizaron los siguientes pasos: 
Se instaló la dependencia de desarrollo gh-pages.
Se configuró el campo homepage en el archivo package.json.
Se agregaron los scripts predeploy (para ejecutar npm run build) y deploy .
Se ejecutó el comando npm run deploy para generar la carpeta dist optimizada y subirla al servidor.