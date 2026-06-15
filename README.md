# Iguana Page - Enciclopedia Web del Reptil Verde

[![Bootstrap 5](https://img.shields.io/badge/Bootstrap-v5.3.3-purple?logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![HTML5/CSS3/JS](https://img.shields.io/badge/Tech-HTML5%20%7C%20CSS3%20%7C%20JS%20ES6-orange?logo=javascript&logoColor=white)](#tecnologías-utilizadas)

## Descripción

Este proyecto es una landing page informativa dedicada a las **iguanas**, detallando datos esenciales acerca de su anatomía, alimentación, temperamento y características biológicas distintivas. El objetivo de la modernización fue migrar el código antiguo a **Bootstrap 5.3.3**, eliminando por completo el sistema de maquetación basado en floats, altos fijos de `350px` y anchos absolutos que rompían el renderizado en móviles. Además, se corrigieron problemas de favicon local y se incorporó interactividad científica dinámica en **JavaScript Vanilla ES6+** a través de tooltips informativos y modales descriptivos para las características del reptil.

## Características (Features)

- **Diseño Adaptable (Responsive)**: Estructuración mediante grillas fluidas de Bootstrap para una lectura y visualización perfectas tanto en pantallas de escritorio como en móviles.
- **Interactividad Científica**: Las características del animal ("Tercer ojo", "Pacíficas" y "Cambian de color") actúan como botones interactivos que despliegan un modal conteniendo información detallada del tema.
- **Ruta de Favicon Corregida**: Modificación del enlace absoluto `/assets/img/...` a relativo para evitar iconos rotos al abrir el archivo de forma local.
- **Galería con Zoom Interactivo**: Transiciones visuales con escalado y sombreado en hover sobre la galería fotográfica de iguanas.
- **Tooltips Informativos**: Mensajes flotantes de ayuda nativos al pasar el cursor por los iconos de características.
- **Estilos Organizados**: Código de estilos modular basado en variables CSS nativas (:root), eliminando overrides innecesarios.

## Tecnologías utilizadas

- <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg" alt="HTML5" width="20"/> **HTML5**: Estructura semántica y accesibilidad web.
- <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg" alt="CSS3" width="20"/> **CSS3**: Estilos adaptados con variables y fuentes de Google Fonts (Raleway).
- <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg" alt="JS" width="20"/> **JavaScript ES6**: Gestión de eventos, inicialización de tooltips e inyección interactiva de datos científicos en el modal.
- <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/bootstrap/bootstrap-original.svg" alt="Bootstrap" width="20"/> **Bootstrap 5.3.3**: Framework CSS para contenedores fluidos, grillas adaptables y componentes modales.
- **Font Awesome 6**: Biblioteca de iconos de características biológicas.

## Vista Previa / Capturas

![Preview](./screenshot.png)

## Instalación / Cómo ejecutar

1. Clona el repositorio en tu máquina local:
   ```bash
   git clone https://github.com/tu-usuario/proyecto-iguana.git
   ```
2. Entra a la carpeta del proyecto:
   ```bash
   cd proyecto-iguana
   ```
3. Abre el archivo `index.html` en tu navegador favorito para ejecutar el proyecto localmente.
