# OficiosConnect IA — Plataforma de Vinculación Laboral Inteligente

Proyecto académico desarrollado para la asignatura de **Fundamentos de Inteligencia Artificial** (7° "A") de la **Universidad Tecnológica de Tabasco (UTTAB)**.

## Integrantes
* **Jorge Alberto Alamilla González**
* **Kevin Fabrizio Collado Aguilar**

## Descripción del Proyecto
Plataforma digital diseñada para combatir la informalidad laboral y fomentar el acceso al trabajo digno conectando de forma directa a trabajadores de oficios independientes (plomería, electricidad, carpintería, herrería, etc.) con clientes locales.

## Funcionamiento de la Inteligencia Artificial
El sistema implementa un motor de emparejamiento (*Matching Algorithm*) apoyado en técnicas básicas de **Procesamiento de Lenguaje Natural (PLN)**:
1. **Normalización y Tokenización:** Limpia la solicitud redactada en lenguaje cotidiano por el cliente eliminando acentos, signos y palabras vacías (*stopwords*).
2. **Inferencia de Categoría:** Contrasta los tokens extraídos contra un diccionario semántico de dominio para identificar el oficio requerido.
3. **Cálculo de Compatibilidad:** Asigna un puntaje ponderado considerando la categoría inferida, coincidencia directa de habilidades, zona geográfica de cobertura y años de experiencia.

## Ejecución
No requiere instalación de dependencias externas. Basta con descargar el repositorio y abrir el archivo `index.html` en cualquier navegador web moderno.