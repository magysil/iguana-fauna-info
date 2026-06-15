/**
 * Proyecto_Iguana - Scripts de Interactividad
 * 
 * Este archivo implementa:
 * 1. Inicialización nativa de Tooltips de Bootstrap 5.
 * 2. Visualización dinámica de un Modal de Bootstrap conteniendo datos científicos
 *    sobre la característica biológica seleccionada.
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // === 1. Inicializar Tooltips de Bootstrap 5 ===
  const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
  const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl));

  // === 2. Modal Dinámico de Características Científicas ===
  const characteristicsData = {
    ojo: {
      title: "El Tercer Ojo (Ojo Parietal)",
      content: "Las iguanas poseen una estructura fotorreceptora llamada 'ojo parietal' o 'tercer ojo' en la parte superior de la cabeza. Aunque no puede formar imágenes detalladas como los ojos normales, es extremadamente sensible a los cambios de luz. Esto les permite detectar sombras de depredadores (como aves rapaces) que vuelan sobre ellas, dándoles tiempo para huir y ponerse a salvo."
    },
    pacifica: {
      title: "Comportamiento Pacífico",
      content: "Las iguanas son reptiles de naturaleza dócil, pacífica y solitaria. Pasan la mayor parte del tiempo asoleándose en las copas de los árboles para regular su temperatura. Ante una amenaza, su primera opción siempre será huir (son excelentes nadadoras y pueden saltar al agua desde gran altura). Solo se defenderán mordiendo o usando su cola como un látigo fuerte si se ven acorraladas."
    },
    color: {
      title: "Coloración Adaptativa",
      content: "Aunque no cambian de color al instante como los camaleones, las iguanas alteran sus tonalidades de forma gradual. Cuando están jóvenes, exhiben un verde brillante que les sirve para camuflarse en el follaje. Al madurar, su piel adopta tonos grisáceos, marrones e incluso naranjas o rojizos durante la época de apareamiento para indicar dominancia territorial y madurez biológica."
    }
  };

  const characteristicsElements = document.querySelectorAll('.caracteristica');
  const modalElement = document.getElementById('characteristicModal');
  const modalTitle = document.getElementById('characteristicModalLabel');
  const modalBody = document.getElementById('characteristicModalBody');

  if (characteristicsElements.length > 0 && modalElement && modalTitle && modalBody) {
    const bootstrapModal = new bootstrap.Modal(modalElement);

    characteristicsElements.forEach((item) => {
      item.addEventListener('click', () => {
        const featureKey = item.getAttribute('data-feature');
        const data = characteristicsData[featureKey];

        if (data) {
          // Inyectar datos en el modal
          modalTitle.innerHTML = `<i class="fa-solid fa-circle-info text-success me-2"></i> ${data.title}`;
          modalBody.textContent = data.content;

          // Desplegar modal
          bootstrapModal.show();
        }
      });
    });
  }
});
