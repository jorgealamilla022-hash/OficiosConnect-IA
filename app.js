// BASE DE DATOS INICIAL DE TRABAJADORES (Simulación de Persistencia Local)
const trabajadoresIniciales = [
  {
    id: 1,
    nombre: "Carlos Mendoza Pérez",
    oficio: "Plomería",
    zona: "Centro",
    telefono: "9931122334",
    experiencia: 8,
    habilidades: "Reparación urgente de fugas de agua, tuberías rotas, cambio de llaves mezcladoras, instalación de tinacos, bombas de agua y destape de drenajes en baños y cocinas."
  },
  {
    id: 2,
    nombre: "José Luis Ramírez",
    oficio: "Electricidad",
    zona: "Parrilla",
    telefono: "9932233445",
    experiencia: 10,
    habilidades: "Detección y reparación de corto circuito, cambio de pastillas termomagnéticas, cableado residencial, instalación de lámparas, contactos, apagadores y centros de carga."
  },
  {
    id: 3,
    nombre: "Miguel Ángel Torres",
    oficio: "Carpintería",
    zona: "Atasta",
    telefono: "9933344556",
    experiencia: 12,
    habilidades: "Fabricación y reparación de muebles de madera, clósets a medida, puertas, cocinas integrales, barnizado, lijado y ajuste de chapas y bisagras."
  },
  {
    id: 4,
    nombre: "Fernando Domínguez",
    oficio: "Climatización",
    zona: "Tamulté",
    telefono: "9934455667",
    experiencia: 6,
    habilidades: "Mantenimiento preventivo y correctivo de aires acondicionados minisplit y de ventana, carga de gas refrigerante, limpieza de filtros y reparación de fugas de agua en climas."
  },
  {
    id: 5,
    nombre: "Héctor Gómez Silván",
    oficio: "Albañilería",
    zona: "Parrilla",
    telefono: "9935566778",
    experiencia: 15,
    habilidades: "Construcción de bardas, repellos, colocación de pisos y azulejos, impermeabilización de techos, reparación de grietas y remodelaciones generales del hogar."
  },
  {
    id: 6,
    nombre: "Antonio Morales Cruz",
    oficio: "Herrería",
    zona: "Gaviotas",
    telefono: "9936677889",
    experiencia: 9,
    habilidades: "Fabricación e instalación de portones, protectores para ventanas, rejas de seguridad, estructuras metálicas, soldadura eléctrica y reparación de cerraduras."
  }
];

// Cargar desde localStorage o inicializar
let trabajadores = JSON.parse(localStorage.getItem("oficios_trabajadores")) || trabajadoresIniciales;
guardarEnStorage();

// DICCIONARIO SEMÁNTICO DE DOMINIO (Conocimiento por categoría de oficio)
const diccionarioOficios = {
  "Plomería": ["agua", "fuga", "tuberia", "tubo", "llave", "bano", "fregadero", "tinaco", "bomba", "drenaje", "lavabo", "inodoro", "goteo", "plomero"],
  "Electricidad": ["luz", "corto", "circuito", "pastilla", "cable", "apagador", "contacto", "lampara", "corriente", "voltaje", "electrico", "electricista", "energia"],
  "Carpintería": ["madera", "closet", "puerta", "mueble", "barniz", "cocina", "silla", "mesa", "bisagra", "carpintero", "tabla", "ropero"],
  "Climatización": ["clima", "aire", "acondicionado", "minisplit", "frio", "gas", "enfriar", "refrigeracion", "ventilador", "compresor"],
  "Albañilería": ["pared", "barda", "piso", "azulejo", "techo", "impermeabilizar", "cemento", "grieta", "construccion", "albanil", "humedad"],
  "Herrería": ["porton", "reja", "protector", "ventana", "metal", "soldadura", "fierro", "herrero", "cerradura", "estructura"]
};

// Palabras vacías (Stopwords en español) a ignorar en el procesamiento de texto
const stopwords = new Set([
  "el", "la", "los", "las", "un", "una", "unos", "unas", "de", "del", "al", "a", "en", "con", "por", "para",
  "que", "se", "mi", "me", "te", "su", "sus", "es", "son", "esta", "estoy", "tengo", "necesito", "quiero",
  "hacer", "mandar", "muy", "mucho", "mucha", "urgente", "favor", "hola", "buen", "dia", "y", "o", "pero"
]);

// PROCESAMIENTO DE LENGUAJE NATURAL (PLN): Tokenización y Normalización
function preprocesarTexto(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // Eliminar acentos
    .replace(/[^a-z0-9\s]/g, " ")   // Eliminar signos de puntuación
    .split(/\s+/)
    .filter(token => token.length > 2 && !stopwords.has(token));
}

// ALGORITMO DE EMPAREJAMIENTO (MATCHING) Y PUNTUACIÓN
function ejecutarEmparejamiento() {
  const consulta = document.getElementById("consulta-cliente").value.trim();
  const zonaSeleccionada = document.getElementById("filtro-zona").value;

  if (!consulta) {
    alert("Por favor describe el problema o servicio que necesitas.");
    return;
  }

  // Extraer tokens limpios de la solicitud del cliente
  const tokensConsulta = preprocesarTexto(consulta);

  // Inferir la categoría más probable comparando contra el diccionario de dominio
  let categoriaInferida = "General";
  let maxCoincidenciasDiccionario = 0;

  for (const [oficio, palabrasClave] of Object.entries(diccionarioOficios)) {
    let coincidencias = 0;
    tokensConsulta.forEach(token => {
      if (palabrasClave.some(palabra => palabra.includes(token) || token.includes(palabra))) {
        coincidencias++;
      }
    });
    if (coincidencias > maxCoincidenciasDiccionario) {
      maxCoincidenciasDiccionario = coincidencias;
      categoriaInferida = oficio;
    }
  }

  // Mostrar análisis técnico en pantalla (útil para explicar el algoritmo)
  const panelNlp = document.getElementById("panel-nlp");
  panelNlp.classList.remove("hidden");
  document.getElementById("tokens-detectados").textContent = tokensConsulta.join(", ") || "Ninguno específico";
  document.getElementById("categoria-inferida").textContent = maxCoincidenciasDiccionario > 0 ? categoriaInferida : "No determinada (búsqueda abierta)";

  // Calcular puntaje de compatibilidad para cada trabajador
  const resultadosEvaluados = trabajadores.map(trabajador => {
    let puntaje = 0;
    const tokensPerfil = preprocesarTexto(`${trabajador.oficio} ${trabajador.habilidades}`);

    // Peso por categoría inferida (+50 puntos)
    if (trabajador.oficio === categoriaInferida) {
      puntaje += 50;
    }

    // Peso por coincidencia directa de palabras clave en habilidades (+12 puntos por token)
    let matchesDirectos = 0;
    tokensConsulta.forEach(tokenC => {
      if (tokensPerfil.some(tokenP => tokenP.includes(tokenC) || tokenC.includes(tokenP))) {
        matchesDirectos++;
      }
    });
    puntaje += matchesDirectos * 12;

    // Peso por coincidencia geográfica (+20 puntos si coincide con la zona filtrada)
    if (zonaSeleccionada !== "todas" && trabajador.zona === zonaSeleccionada) {
      puntaje += 20;
    }

    // Bonificación leve por experiencia (+1 punto por año, máx 10)
    puntaje += Math.min(trabajador.experiencia, 10);

    // Normalizar porcentaje de afinidad (tope 99%)
    const afinidad = Math.min(Math.round((puntaje / 95) * 100), 99);

    return {
      ...trabajador,
      puntaje,
      afinidad
    };
  });

  // Filtrar irrelevantes y ordenar de mayor a menor compatibilidad
  const sugerencias = resultadosEvaluados
    .filter(t => t.puntaje >= 15)
    .sort((a, b) => b.puntaje - a.puntaje);

  renderizarTarjetas(sugerencias, "resultados-container", true);
}

// GESTIÓN DE VISTAS Y REGISTRO DE PERFILES
function renderizarTarjetas(lista, contenedorId, mostrarAfinidad) {
  const contenedor = document.getElementById(contenedorId);
  contenedor.innerHTML = "";

  if (lista.length === 0) {
    contenedor.innerHTML = `<div class="card"><p>No se encontraron trabajadores compatibles con esa descripción. Intenta detallar más el tipo de servicio o registra un nuevo perfil.</p></div>`;
    return;
  }

  lista.forEach(t => {
    const mensajeWhatsApp = encodeURIComponent(`Hola ${t.nombre}, encontré tu perfil en OficiosConnect IA y me gustaría cotizar un servicio de ${t.oficio}.`);
    const badgeHtml = mostrarAfinidad ? `<span class="match-badge">${t.afinidad}% compatibilidad</span>` : "";

    const card = document.createElement("div");
    card.className = "worker-card";
    card.innerHTML = `
      <div>
        <div class="worker-header">
          <div>
            <span class="worker-oficio">${t.oficio}</span>
            <h3>${t.nombre}</h3>
          </div>
          ${badgeHtml}
        </div>
        <div class="worker-meta">
           Zona: <strong>${t.zona}</strong> •  ${t.experiencia} años de exp.
        </div>
        <p class="worker-desc">${t.habilidades}</p>
      </div>
      <div class="contact-actions">
        <a href="https://wa.me/52${t.telefono}?text=${mensajeWhatsApp}" target="_blank" class="btn-whatsapp"> Contactar por WhatsApp</a>
        <a href="tel:${t.telefono}" class="btn-call"> Llamar</a>
      </div>
    `;
    contenedor.appendChild(card);
  });
}

function registrarTrabajador(event) {
  event.preventDefault();

  const nuevoTrabajador = {
    id: Date.now(),
    nombre: document.getElementById("nombre").value.trim(),
    oficio: document.getElementById("oficio").value,
    zona: document.getElementById("zona").value,
    telefono: document.getElementById("telefono").value.trim(),
    experiencia: parseInt(document.getElementById("experiencia").value, 10),
    habilidades: document.getElementById("habilidades").value.trim()
  };

  trabajadores.unshift(nuevoTrabajador);
  guardarEnStorage();
  document.getElementById("form-trabajador").reset();

  alert(" ¡Perfil registrado con éxito! Ahora aparecerá en las búsquedas inteligentes.");
  cambiarVista("directorio");
}

function cambiarVista(vista) {
  document.querySelectorAll(".vista").forEach(v => v.classList.remove("active"));
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));

  document.getElementById(`vista-${vista}`).classList.add("active");
  event.target.classList.add("active");

  if (vista === "directorio") {
    renderizarTarjetas(trabajadores, "directorio-container", false);
  }
}

function cargarEjemplo(texto, zona) {
  document.getElementById("consulta-cliente").value = texto;
  document.getElementById("filtro-zona").value = zona;
  ejecutarEmparejamiento();
}

function guardarEnStorage() {
  localStorage.setItem("oficios_trabajadores", JSON.stringify(trabajadores));
  document.getElementById("contador-perfiles").textContent = trabajadores.length;
}