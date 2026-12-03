// Contenido de la web del GEC. Para cambiar textos, integrantes, proyectos o
// publicaciones basta con editar este archivo y volver a generar la web con
// «node build.js» (ver README).
// Los campos marcados con «PENDIENTE» faltan por confirmar.

module.exports = {
  grupo: {
    siglas: "GEC",
    // Dirección pública de la web (con barra final). Se usa en el sitemap y en las
    // direcciones canónicas. PENDIENTE: cambiarla si el repositorio o el dominio son otros.
    url: "https://lorenalozano.github.io/web-gec/",
    nombre: "Grupo de Electromagnetismo Computacional",
    nombreEn: "Computational Electromagnetics Group",
    universidad: "Universidad de Alcalá",
    lema: "Simulación electromagnética eficiente e inteligencia artificial aplicada al electromagnetismo",
    presentacion: [
      "El Grupo de Electromagnetismo Computacional (GEC) de la Universidad de Alcalá es un Grupo de Alto Rendimiento de la UAH. Desde hace más de dos décadas desarrolla métodos numéricos, rigurosos y asintóticos, para el análisis eficiente de problemas electromagnéticos eléctricamente grandes: sección radar (RCS), antenas embarcadas, radomos, reflectores y propagación radioeléctrica.",
      "En 2010 miembros del grupo fundaron la empresa de base tecnológica (EBT) newFASANT para llevar sus técnicas al mercado; adquirida por Altair Engineering en 2019, su tecnología forma parte hoy de las herramientas comerciales de simulación Altair newFASANT y Altair Feko. En los últimos años el grupo ha incorporado la inteligencia artificial y la gestión de datos a la simulación electromagnética: clasificación de blancos aéreos a partir de su RCS e imágenes ISAR, estimación de la dirección de llegada con redes neuronales y bases de datos relacionales para acelerar el trazado de rayos."
    ],
    cifras: [
      { valor: "+25", texto: "años de trayectoria" },
      { valor: "+100", texto: "proyectos y contratos" },
      { valor: "9", texto: "países con contratos internacionales" },
      { valor: "1", texto: "EBT: newFASANT, adquirida por Altair" }
    ],
    constituido: "1 de noviembre de 2019",
    responsable: "Manuel Felipe Cátedra Pérez",
    departamento: "Ciencias de la Computación",
    reconocimiento: "Grupo de Alto Rendimiento de la UAH: ha mantenido la categoría en todas las evaluaciones de 2020 a 2025.",
    areaUnesco: "Tecnología de las Telecomunicaciones",
    lineaOficial: "Desarrollo de métodos de simulación y diseño por ordenador para diversas aplicaciones radio. Medidas en cámara anecoica de antenas y otros dispositivos de microondas.",
    webInstitucional: "https://www.uah.es/es/investigacion/unidades-de-investigacion/grupos-de-investigacion/Grupo-de-electromagnetismo-computacional-Computational-Electromagnetic-Group/",
    portalCientifico: "https://portalcientifico.uah.es/grupos/9631/detalle",
    contacto: {
      direccion: [
        "Departamento de Ciencias de la Computación",
        "Escuela Politécnica Superior, Universidad de Alcalá",
        "Campus Científico-Tecnológico, Ctra. Madrid-Barcelona, km 33,6",
        "28805 Alcalá de Henares (Madrid)"
      ],
      correo: "lorena.lozano@uah.es",
      telefono: ""
    }
  },

  lineas: [
    {
      titulo: "Inteligencia artificial aplicada al electromagnetismo",
      texto: "Clasificación de aeronaves con redes convolucionales a partir de datos RCS e imágenes ISAR, estimación de la dirección de llegada (DOA) con redes neuronales y evaluación de la robustez de estos modelos, con datos sintéticos generados por las herramientas del grupo.",
      etiquetas: ["Deep learning", "ISAR", "DOA"]
    },
    {
      titulo: "Imagen por microondas para aplicaciones biomédicas",
      texto: "Línea emergente que combina la simulación electromagnética, el procesamiento del lenguaje natural y los grafos de conocimiento, en colaboración con el Hospital General Universitario Gregorio Marañón.",
      etiquetas: ["Microondas", "PLN", "Grafos de conocimiento"]
    },
    {
      titulo: "Métodos numéricos rigurosos",
      texto: "Método de los momentos acelerado con MLFMA, funciones base características (CBFM), aproximación cruzada adaptativa (ACA) y precondicionadores dispersos para estructuras eléctricamente grandes, radomos y dieléctricos volumétricos.",
      etiquetas: ["MoM", "MLFMA", "CBFM", "ACA"]
    },
    {
      titulo: "Métodos asintóticos y trazado de rayos",
      texto: "Óptica física, GO/UTD y métodos híbridos para la predicción de la RCS, el análisis de antenas embarcadas y reflectores, y el radar del automóvil.",
      etiquetas: ["PO", "GO/UTD", "RCS", "Antenas embarcadas"]
    },
    {
      titulo: "Propagación radioeléctrica y canal",
      texto: "Simulación de la propagación en entornos urbanos y abiertos, canal vehicular y herramientas de análisis y diseño de sistemas radio para la seguridad vial y las comunicaciones de vehículos.",
      etiquetas: ["Propagación", "V2X", "5G"]
    },
    {
      titulo: "Computación de alto rendimiento y datos",
      texto: "Paralelización de algoritmos de electromagnetismo computacional, aceleración en GPU y bases de datos relacionales para acelerar el trazado de rayos.",
      etiquetas: ["HPC", "GPU", "Bases de datos"]
    }
  ],

  // Fuente: portal científico de la UAH (consultado el 03/12/2026).
  // Fuente: memorias de los proyectos del grupo (PID2025) y portal científico de la UAH
  trayectoria: [
    { titulo: "Métodos pioneros", texto: "El responsable del grupo, Felipe Cátedra (IEEE Fellow), formalizó el método CG-FFT para el electromagnetismo, introdujo las superficies NURBS en el electromagnetismo aplicado y combinó el método multinivel de multipolos rápidos con las funciones base características (CBFM)." },
    { titulo: "Simulación de alta frecuencia", texto: "Desde sus inicios el grupo desarrolla técnicas de aceleración del trazado de rayos y métodos asintóticos (óptica física, GO/UTD) para la predicción de la RCS y el análisis de antenas embarcadas, recogidas en herramientas como FASANT y newFASANT." },
    { titulo: "Optimización electromagnética", texto: "Algoritmos genéticos para optimizar la ubicación de antenas en entornos urbanos (proyecto FASPRO, aplicado en Madrid), optimización por enjambre de partículas (PSO) sobre superficies NURBS y para la estimación de la dirección de llegada en colaboración con el INTA, y funciones multiobjetivo para el diseño de antenas." },
    { titulo: "Diseño y medida de antenas", texto: "Diseños para Rymsa con prototipos fabricados y medidos, antenas tipo PIFA y trabajos para el diseño de estructuras aeronáuticas. El grupo realiza medidas en cámara anecoica de antenas y otros dispositivos de microondas." },
    { titulo: "Inteligencia artificial", texto: "Desde 2024, dentro de la Cátedra ENIA IA3 con Indra, aplica el aprendizaje profundo a la clasificación de blancos aéreos (RCS e ISAR), la estimación de la dirección de llegada y la generación automática de conjuntos de datos sintéticos." }
  ],

  infraestructura: [
    { titulo: "Servidor para inteligencia artificial", texto: "2 procesadores AMD EPYC Genoa 9224 (24 núcleos), 1 TB de RAM y 3 GPU NVIDIA RTX 6000 Ada." },
    { titulo: "Clúster de computación de altas prestaciones", texto: "5 servidores con 2 procesadores Intel Xeon 6252 (Cascade Lake, 24 núcleos) cada uno: 240 núcleos y 7,5 TB de RAM en total." },
    { titulo: "Servidores de cálculo", texto: "2 servidores Supermicro con procesadores Intel Xeon de 16 núcleos y 256 GB de memoria cada uno." },
    { titulo: "Medidas", texto: "Medidas en cámara anecoica de antenas y otros dispositivos de microondas." }
  ],

  // categoria: "investigador" | "doctorando" | "colaborador"
  // portal: id en portalcientifico.uah.es/investigadores/<id>/detalle
  // financiacion: lo que el portal registra para la persona (proyectos y contratos, todos los años)
  integrantes: [
    {
      slug: "manuel-felipe-catedra-perez",
      nombre: "Cátedra Pérez, Manuel Felipe",
      cargo: "Profesor Emérito",
      rol: "Responsable",
      doctor: true,
      categoria: "investigador",
      departamento: "Ciencias de la Computación",
      area: "Ciencia de la Computación e Inteligencia Artificial",
      email: "felipe.catedra@uah.es",
      tesis: { titulo: "Contribución al estudio del acoplo electromagnético entre antenas lineales en campo próximo y en las cercanías de cuerpos conductores", anio: 1982, universidad: "Universidad Politécnica de Madrid", directores: "Dr. Miguel Calvo Ramón" },
      portal: 150338,
      ids: { orcid: "0000-0003-0914-6391", scopus: "15842946800", wos: "DVU-3301-2022", scholar: "rbOBOLQAAAAJ", dialnet: "2629531" },
      financiacion: { n: 122, importe: "7.844.448 €", desde: 1996 },
      bio: [
        "IEEE Fellow (2008). Ingeniero y doctor en Ingeniería de Telecomunicación por la Universidad Politécnica de Madrid (1977 y 1982). Trabajó en el Departamento de Radiocomunicación y Procesado de Señal de la UPM de 1976 a 1989, fue catedrático en la Universidad de Cantabria de 1989 a 1998 y en la Universidad de Alcalá de 1998 a 2025, donde hoy es Profesor Emérito. Tiene seis sexenios de investigación.",
        "Formalizó el método del gradiente conjugado con la transformada rápida de Fourier (CG-FFT) para el electromagnetismo, desarrolló técnicas avanzadas de trazado de rayos para la Teoría Geométrica de la Difracción y una técnica rigurosa que combina el método multinivel de multipolos rápidos con el de funciones base características (CBFM), e introdujo el uso de superficies NURBS en el electromagnetismo aplicado.",
        "Ha trabajado en más de 100 proyectos de compatibilidad electromagnética, antenas, componentes de microondas, sección radar y comunicaciones móviles, y ha desarrollado herramientas de simulación para empresas e instituciones como EADS, JPL, la Agencia Espacial Europea, el INTA, Indra o el Ministerio de Defensa. Impulsó la creación de la EBT newFASANT, adquirida por Altair en 2019, y fue investigador principal de la Cátedra ENIA IA3 de 2023 a 2025.",
        "Ha dirigido 25 tesis doctorales y ha publicado más de 100 artículos, tres libros y unos 12 capítulos de libro, y ha impartido cursos y más de doscientas presentaciones en congresos internacionales."
      ]
    },
    {
      slug: "carlos-delgado-hita",
      nombre: "Delgado Hita, Carlos",
      cargo: "Catedrático de Universidad",
      doctor: true,
      categoria: "investigador",
      departamento: "Ciencias de la Computación",
      area: "Ciencia de la Computación e Inteligencia Artificial",
      email: "carlos.delgado@uah.es",
      tesis: { titulo: "Desarrollo de técnicas basadas en funciones base características para el análisis de radiación, propagación y dispersión en entornos complejos", anio: 2006, universidad: "Universidad de Alcalá", directores: "Dr. Manuel Felipe Cátedra Pérez" },
      portal: 150402,
      ids: { orcid: "0000-0003-0981-6527", scopus: "12778351900", wos: "F-8096-2016", scholar: "iXdh_dkAAAAJ", dialnet: "2165333" },
      financiacion: { n: 57, importe: "5.802.841 €", desde: 1998 }
    },
    {
      slug: "maria-del-pilar-garcia-diaz",
      nombre: "García Díaz, María del Pilar",
      cargo: "Profesora Titular de Universidad",
      doctor: true,
      categoria: "investigador",
      departamento: "Teoría de la Señal y Comunicaciones",
      area: "Teoría de la Señal y Comunicaciones",
      email: "pilar.garcia@uah.es",
      tesis: { titulo: "Técnicas de soft-computing para el desarrollo de redes de acceso móvil con control de polución electromagnética", anio: 2014, universidad: "Universidad de Alcalá", directores: "Dr. Sancho Salcedo Sanz y Dr. José Antonio Portilla Figueras" },
      portal: 150526,
      ids: { orcid: "0000-0002-5361-6947", scopus: "12790265900", wos: "T-2991-2017", scholar: "SC5lLAcAAAAJ", dialnet: "4224041" },
      financiacion: { n: 21, importe: "1.536.619 €", desde: 2004 }
    },
    {
      slug: "eliseo-garcia-garcia",
      nombre: "García García, Eliseo",
      cargo: "Profesor Titular de Universidad",
      doctor: true,
      categoria: "investigador",
      departamento: "Automática",
      area: "Arquitectura y Tecnología de Computadores",
      email: "eliseo.garcia@uah.es",
      tesis: { titulo: "Contribución al análisis de problemas electromagnéticos mediante el método de los momentos con bajo coste computacional", anio: 2005, universidad: "Universidad de Alcalá", directores: "Dr. Manuel Felipe Cátedra Pérez" },
      portal: 150534,
      ids: { orcid: "0000-0002-4411-5307", scopus: "56036195000", wos: "L-2651-2017", scholar: "Kspq1DkAAAAJ", dialnet: "4850731" },
      financiacion: { n: 63, importe: "5.990.327 €", desde: 2000 }
    },
    {
      slug: "ivan-gonzalez-diego",
      nombre: "González Diego, Iván",
      cargo: "Profesor Titular de Universidad",
      doctor: true,
      categoria: "investigador",
      departamento: "Ciencias de la Computación",
      area: "Ciencia de la Computación e Inteligencia Artificial",
      email: "ivan.gonzalez@uah.es",
      tesis: { titulo: "Contribución a la mejora de la GTD en la predicción de los sistemas radiantes sobre estructuras complejas", anio: 2004, universidad: "Universidad de Alcalá", directores: "Dr. Manuel Felipe Cátedra Pérez y Dr. Francisco Manuel Sáez de Adana Herrero" },
      portal: 150626,
      ids: { orcid: "0000-0002-3252-199X", scopus: "7102176686", wos: "L-2754-2017", scholar: "6ED0xe8AAAAJ", dialnet: "1894612" },
      financiacion: { n: 85, importe: "6.712.664 €", desde: 1998 }
    },
    {
      slug: "lorena-lozano-plata",
      nombre: "Lozano Plata, Lorena",
      cargo: "Profesora Titular de Universidad",
      rol: "Contacto",
      doctor: true,
      categoria: "investigador",
      departamento: "Ciencias de la Computación",
      area: "Ciencia de la Computación e Inteligencia Artificial",
      email: "lorena.lozano@uah.es",
      tesis: { titulo: "Desarrollo de técnicas de aceleración de trazados de rayos para la reducción del coste computacional asociado al análisis de la sección radar utilizando óptica física", anio: 2006, universidad: "Universidad de Alcalá", directores: "Dr. Francisco Manuel Sáez de Adana Herrero y Dr. Óscar Gutiérrez Blanco" },
      portal: 150820,
      ids: { orcid: "0000-0002-0137-7868", scopus: "7007164964", wos: "L-5333-2015", scholar: "3CMD69MAAAAJ", dialnet: "4828099" },
      financiacion: { n: 51, importe: "5.002.148 €" },
      bio: [
        "Doctora por la Universidad de Alcalá (2006, sobresaliente cum laude) y Profesora Titular del Departamento de Ciencias de la Computación, del que es subdirectora. Tiene tres sexenios de investigación. En 2004 fue Research Associate en la Arizona State University (EE. UU.).",
        "Desde hace más de dos décadas trabaja en la simulación electromagnética eficiente de problemas eléctricamente grandes (óptica física, GO/UTD y métodos híbridos con MLFMA y computación de alto rendimiento), con aplicación a la RCS, las antenas embarcadas y los reflectores, la propagación radioeléctrica y el radar del automóvil. En los últimos años ha incorporado la inteligencia artificial y la gestión de datos a la simulación electromagnética.",
        "Ha participado en más de 100 proyectos competitivos y ha sido investigadora principal de siete. Es investigadora principal de la Cátedra ENIA de Inteligencia Artificial en Aeronáutica y Aeroespacio (IA3, con Indra), donde dirige el paquete de trabajo 6. En 2010 cofundó newFASANT S.L., adquirida por Altair Engineering en 2019, y es coinventora de una patente estadounidense licenciada a MWI Laboratories."
      ]
    },
    {
      slug: "alvaro-somolinos-yague",
      nombre: "Somolinos Yagüe, Álvaro",
      cargo: "Profesor Permanente Laboral",
      doctor: true,
      categoria: "investigador",
      departamento: "Ciencias de la Computación",
      area: "Lenguajes y Sistemas Informáticos",
      email: "alvaro.somolinos@uah.es",
      tesis: { titulo: "Diseño e implementación de un motor gráfico para la creación y visualización de objetos complejos en programas de simulación electromagnética", anio: 2019, universidad: "Universidad de Alcalá", directores: "Dr. Iván González Diego" },
      portal: 151308,
      ids: { orcid: "0000-0001-6708-5406", scopus: "55263214800", wos: "ABG-6378-2020", dialnet: "4939700" },
      financiacion: { n: 18, importe: "2.698.155 €", desde: 2010 }
    },
    {
      slug: "oscar-gutierrez-blanco",
      nombre: "Gutiérrez Blanco, Óscar",
      cargo: "Profesor Titular de Universidad",
      doctor: true,
      categoria: "investigador",
      departamento: "Ciencias de la Computación",
      area: "Ciencia de la Computación e Inteligencia Artificial",
      email: "oscar.gutierrez@uah.es",
      tesis: { titulo: "Contribución a la mejora de la óptica física para el cálculo del campo radiado y dispersado por cuerpos complejos", anio: 2002, universidad: "Universidad de Alcalá", directores: "Dr. Manuel Felipe Cátedra Pérez y Dr. Francisco Manuel Sáez de Adana Herrero" },
      portal: 150663,
      ids: { orcid: "0000-0001-6153-7125", scopus: "7004776238", wos: "U-1604-2017", scholar: "rwWK3y4AAAAJ", dialnet: "1094056" },
      financiacion: { n: 44, importe: "3.333.764 €" },
      bio: [
        "Doctor en Ingeniería de Telecomunicación por la Universidad de Alcalá (2002) y Profesor Titular del Departamento de Ciencias de la Computación. Tiene tres sexenios de investigación y uno de transferencia. Fue investigador en la Arizona State University (EE. UU., 2002) e investigador posdoctoral visitante en la Cologne University of Applied Sciences (Alemania, 2009).",
        "Durante más de 25 años ha trabajado en electromagnetismo computacional y propagación radioeléctrica: óptica física y trazado de rayos GO/UTD para la RCS y las antenas embarcadas, trazado de rayos en el dominio del tiempo para canales de banda ultraancha, optimización bioinspirada y localización basada en trazado de rayos. Ha estudiado la compatibilidad electromagnética en entornos hospitalarios y ha desarrollado simuladores de propagación web y acelerados en GPU. Hoy aplica la inteligencia artificial a los datos electromagnéticos y codirige una línea de imagen por microondas con el Hospital General Universitario Gregorio Marañón.",
        "Es autor de 26 artículos en revistas, un libro internacional (Artech House, 2010), 7 capítulos de libro y más de 55 comunicaciones a congresos. Ha participado en 20 proyectos competitivos y en 25 contratos de I+D con Airbus Defence and Space, EADS, Indra, INTA, ESA y CNES, entre otros. En 2010 cofundó la empresa de base tecnológica newFASANT S.L., adquirida por Altair Engineering en 2019."
      ]
    },
    {
      slug: "david-cabornero-pascual",
      nombre: "Cabornero Pascual, David",
      cargo: "Profesor Sustituto",
      doctor: true,
      categoria: "investigador",
      departamento: "Ciencias de la Computación",
      area: "Lenguajes y Sistemas Informáticos",
      email: "david.cabornero@uah.es",
      tesis: { titulo: "Contribución a la mejora de los métodos de computación electromagnética de alta frecuencia", anio: 2026, universidad: "Universidad de Alcalá", directores: "Dra. Lorena Lozano Plata y Dr. Iván González Diego" },
      portal: 1090379,
      ids: { orcid: "0009-0004-9284-8451", scopus: "59314059800", dialnet: "6291270" }
    },
    {
      slug: "diego-parames-martinez",
      nombre: "Paramés Martínez, Diego",
      cargo: "Profesor Sustituto",
      doctor: false,
      categoria: "doctorando",
      departamento: "Ciencias de la Computación",
      area: "Ciencia de la Computación e Inteligencia Artificial",
      email: "diego.parames@uah.es",
      portal: 1324318,
      ids: { orcid: "0009-0008-5871-1725", dialnet: "6645068" }
    },
    {
      slug: "pedro-martin-calzada",
      nombre: "Martín Calzada, Pedro",
      cargo: "Doctorando",
      doctor: false,
      categoria: "doctorando"
    }
  ],

  // Fuente: notas del grupo y pestaña «Financiación» del GEC en el portal científico (2017-2026).
  proyectos: [
    { titulo: "Cátedra ENIA de Inteligencia Artificial en Aeronáutica y Aeroespacio (IA3)", referencia: "TSI-100920-2023-1", periodo: "2024 – 2027", financiador: "Programa de Cátedras ENIA, con Indra", importe: "883.584 €", tipo: "Proyecto competitivo" },
    { titulo: "Avance en las Redes de Comunicación del Futuro: Innovación mediante Aprendizaje Profundo", periodo: "2024", importe: "7.000 €", tipo: "Proyecto competitivo" },
    { titulo: "Mejora y aplicaciones de herramientas para el análisis y diseño de sistemas radio en seguridad vial y comunicaciones de vehículos (SIMUVIAL)", referencia: "SBPLY/21/180501/000264", periodo: "2023 – 2025", financiador: "Junta de Comunidades de Castilla-La Mancha y FEDER", importe: "100.326,25 €", tipo: "Proyecto competitivo" },
    { titulo: "Avances en el Diseño y Análisis de Sistemas Radiantes Inteligentes (SMARTSIM)", referencia: "PID2020-114362RB-I00", periodo: "2021 – 2025", financiador: "Agencia Estatal de Investigación", importe: "60.500 €", tipo: "Proyecto competitivo" },
    { titulo: "Mejora de las capacidades de radares pasivos mediante técnicas cognitivas radio para control del espacio aéreo y detección de UAVs (ALERTER)", periodo: "2021", importe: "5.500 €", tipo: "Proyecto competitivo" },
    { titulo: "Desarrollo de Métodos Avanzados de Simulación para Problemas Electromagnéticos (AVANTSIM)", periodo: "2021", importe: "5.500 €", tipo: "Proyecto competitivo" },
    { titulo: "Herramienta de Simulación Electromagnética Híbrida para el Análisis de Escenarios de Gran Tamaño", periodo: "2020", importe: "7.000 €", tipo: "Proyecto competitivo" },
    { titulo: "Herramienta para el análisis y diseño de sistemas radio en seguridad vial y comunicaciones de vehículos (SEGUVIAL)", periodo: "2018", importe: "123.732 €", tipo: "Proyecto competitivo" },
    { titulo: "Avance en la solución de problemas electromagnéticos multiescala (MULTIESCALA)", periodo: "2018", importe: "153.670 €", tipo: "Proyecto competitivo" },
    { titulo: "Servidor de cálculo de altas prestaciones", periodo: "2019", importe: "106.510 €", tipo: "Infraestructura" },
    { titulo: "Enhanced Algorithms for Computational Electromagnetics: Graphical User Interfaces", periodo: "2020", financiador: "Altair", importe: "91.839 €", tipo: "Contrato de I+D" },
    { titulo: "Enhanced Algorithms for Computational Electromagnetics: Parallelization", periodo: "2019", financiador: "Altair", importe: "229.597,50 €", tipo: "Contrato de I+D" },
    { titulo: "Enhanced Algorithms for Computational Electromagnetics: Fast Methods", periodo: "2019", financiador: "Altair", importe: "229.597,50 €", tipo: "Contrato de I+D" },
    { titulo: "Enhanced Algorithms for Computational Electromagnetics: Integration", periodo: "2019", financiador: "Altair", importe: "292.215 €", tipo: "Contrato de I+D" },
    { titulo: "Enhanced Algorithms for Computational Electromagnetics: Mathematical Basis", periodo: "2019", financiador: "Altair", importe: "229.597,50 €", tipo: "Contrato de I+D" },
    { titulo: "Advanced algorithms for computational electromagnetics", periodo: "2019", financiador: "Altair", importe: "333.960 €", tipo: "Contrato de I+D" }
  ],

  // doi sin el prefijo https://doi.org/
  publicaciones: [
    { anio: 2026, titulo: "Aircraft Classification Using Convolutional Neural Networks on RCS Data and ISAR Images", autores: "D. Paramés, A. Del Barrio, D. Cabornero, I. González, L. Lozano, M. F. Cátedra", revista: "IEEE Transactions on Aerospace and Electronic Systems, 62", doi: "10.1109/TAES.2026.3733936" },
    { anio: 2025, titulo: "Application of Relational Databases to the Acceleration of Ray Tracing in High Frequency Asymptotic Techniques", autores: "D. Cabornero, L. Lozano, I. González, Á. Somolinos, M. F. Cátedra", revista: "IEEE Open Journal of Antennas and Propagation, 6(3), pp. 810-820", doi: "10.1109/OJAP.2025.3549922" },
    { anio: 2024, titulo: "Efficient Interpolation Technique for the Analysis of RCS Problems", autores: "E. García, C. Delgado, M. F. Cátedra", revista: "IEEE Transactions on Antennas and Propagation, 72(8)", doi: "10.1109/TAP.2024.3428413" },
    { anio: 2024, titulo: "A Computationally Efficient Technique Using Characteristic Basis Functions and Large Block Sizes", autores: "E. García, C. Delgado, M. F. Cátedra", revista: "IEEE Antennas and Wireless Propagation Letters, 23(4)", doi: "10.1109/LAWP.2024.3355539" },
    { anio: 2024, titulo: "An Efficient Dual Application of the Adaptive Cross Approximation for Scattering and Radiation Problems", autores: "E. García, C. Delgado, M. F. Cátedra", revista: "Electronics, 13(24)", doi: "10.3390/electronics13244890" },
    { anio: 2024, titulo: "Computation of monostatic RCS using adaptive sparsity pattern preconditioning with an MBF‐MLFMM approach", autores: "C. Delgado, E. García, M. F. Cátedra", revista: "IET Microwaves, Antennas & Propagation, 18(12)", doi: "10.1049/mia2.12531" },
    { anio: 2024, titulo: "Use of the Adaptive Cross Approximation for the Efficient Computation of the Reduced Matrix with the Characteristic Basis Function Method", autores: "E. García, C. Delgado, M. F. Cátedra", revista: "Mathematics, 12(10)", doi: "10.3390/math12101565" },
    { anio: 2024, titulo: "Flexible Approach for the Generation of Macro-Basis Functions Using the Characteristic Basis Function Method", autores: "E. García, C. Delgado, M. F. Cátedra", revista: "Electronics, 13(3)", doi: "10.3390/electronics13030657" },
    { anio: 2021, titulo: "Efficient Iterative Analysis Technique of Complex Radome Antennas Based on the Characteristic Basis Function Method", autores: "E. García, C. Delgado, M. F. Cátedra", revista: "IEEE Transactions on Antennas and Propagation, 69(9)", doi: "10.1109/TAP.2021.3069525" },
    { anio: 2021, titulo: "Full-Wave Computation of Monostatic RCS Using Ray-Tracing and Adaptive Macro-Basis Functions", autores: "C. Delgado, E. García, L. Lozano, M. F. Cátedra", revista: "IEEE Transactions on Antennas and Propagation, 69(6)", doi: "10.1109/TAP.2020.3037664" },
    { anio: 2021, titulo: "Fast Computation by MLFMM-FFT with NURBS in Large Volumetric Dielectric Structures", autores: "Á. Somolinos, I. González, M. F. Cátedra", revista: "Electronics, 10(13)", doi: "10.3390/electronics10131560" },
    { anio: 2021, titulo: "Fast Hybrid Computational Technique for the Analysis of Radome Structures Using Dual Domain Decomposition", autores: "C. Delgado, E. García, M. F. Cátedra", revista: "Electronics, 10(18)", doi: "10.3390/electronics10182196" },
    { anio: 2019, titulo: "Ray-Tracing-Based Dual-Domain Analysis Technique Using the Method of Moments and the Multilevel Fast Multipole Algorithm", autores: "C. Delgado, E. García, M. F. Cátedra", revista: "IEEE Transactions on Antennas and Propagation, 67(12)", doi: "10.1109/TAP.2019.2930187" },
    { anio: 2019, titulo: "Experimental Validation of Generating Two Spaced Beams With Reflectarrays by VRT", autores: "Á. Somolinos, R. Florencio, I. González, J. A. Encinar, M. F. Cátedra", revista: "IEEE Transactions on Antennas and Propagation, 67(6)", doi: "10.1109/TAP.2019.2907862" },
    { anio: 2019, titulo: "Efficient Strategy for Parallelisation of Multilevel Fast Multipole Algorithm Using CUDA", autores: "E. García, C. Delgado, L. Lozano, M. F. Cátedra", revista: "IET Microwaves, Antennas & Propagation, 13(10)", doi: "10.1049/iet-map.2018.5568" },
    { anio: 2019, titulo: "A Novel and Efficient Technique Based on the Characteristic Basis Functions Method for Solving Scattering Problems", autores: "E. García, C. Delgado, M. F. Cátedra", revista: "IEEE Transactions on Antennas and Propagation, 67(5)", doi: "10.1109/TAP.2019.2901068" },
    { anio: 2018, titulo: "Combination of Ray-Tracing and the Method of Moments for Electromagnetic Radiation Analysis Using Reduced Meshes", autores: "C. Delgado, M. F. Cátedra", revista: "Journal of Computational Physics, 361", doi: "10.1016/j.jcp.2018.01.040" },
    { anio: 2018, titulo: "Sparse Approximate Inverse Preconditioner With Parametric Sparsity Pattern Applied to the Macrobasis Function Methods", autores: "C. Delgado, M. F. Cátedra", revista: "IEEE Antennas and Wireless Propagation Letters, 17(5)", doi: "10.1109/LAWP.2018.2819085" },
    { anio: 2017, titulo: "Efficient combination of acceleration techniques applied to high frequency methods for solving radiation and scattering problems", autores: "L. Lozano, M. J. Algar, E. García, I. González, M. F. Cátedra", revista: "Computer Physics Communications, 221", doi: "10.1016/j.cpc.2017.07.014" },
    { anio: 2017, titulo: "An efficient hybrid technique in RCS predictions of complex targets at high frequencies", autores: "M. J. Algar, L. Lozano, J. Moreno, I. González, M. F. Cátedra", revista: "Journal of Computational Physics, 345", doi: "10.1016/j.jcp.2017.05.035" },
    { anio: 2012, titulo: "Application of the Particle Swarm Optimization to the Computation of the GO/UTD Reflection Points over NURBS Surfaces", autores: "O. Gutiérrez, F. Sáez de Adana, A. del Corte", revista: "Progress In Electromagnetics Research Letters, 35", doi: "10.2528/PIERL12062507" }
  ],

  // Comunicaciones a congresos (fuente: memorias de la Cátedra ENIA IA3 y del PID2025)
  congresos: [
    { anio: 2026, titulo: "Convolutional Neural Network-Based DOA Estimation for Multiple Incident Signals in Noisy Environments", autores: "O. Gutiérrez-Blanco, D. Cabornero, L. Lozano", congreso: "European Conference on Antennas and Propagation (EuCAP 2026), Dublín" },
    { anio: 2026, titulo: "Acceleration of Physical Optics Integral with Relational Databases", congreso: "European Conference on Antennas and Propagation (EuCAP 2026), Dublín" },
    { anio: 2025, titulo: "First Experiences Applying Artificial Intelligence (AI) to Electromagnetic Problems in Electronic Warfare", congreso: "Iberian Meeting on Computational Electromagnetics (EIEC 2025), Aveiro" },
    { anio: 2010, titulo: "FASANT: A Versatile Tool to Analyze Radio Localization System at Indoor or Outdoor Environments", autores: "L. Lozano, M. J. Algar, I. González, M. F. Cátedra", congreso: "Distributed Computing and Artificial Intelligence (DCAI 2010), Advances in Intelligent and Soft Computing, pp. 259-266", doi: "10.1007/978-3-642-14883-5_34" }
  ],

  libros: [
    { anio: 1995, titulo: "The CG-FFT Method: Application of Signal Processing Techniques to Electromagnetics", autores: "M. F. Cátedra, R. P. Torres, J. Basterrechea, E. Gago", revista: "Artech House, Norwood (MA)" }
  ],

  preprints: [
    { anio: 2026, titulo: "Automated Generation of RCS and ISAR Datasets for Macro and Micro Scale Aircraft Recognition", autores: "D. Paramés, D. Cabornero, I. González, L. Lozano, M. F. Cátedra", revista: "TechRxiv", doi: "10.36227/techrxiv.177162479.97136700/v1" }
  ],

  transferencia: {
    // Empresa de base tecnológica (EBT) surgida del grupo
    ebt: {
      nombre: "newFASANT S.L.",
      etiqueta: "EBT · Empresa de base tecnológica",
      lema: "La spin-off del GEC",
      texto: [
        "newFASANT es la empresa de base tecnológica (EBT) fundada en 2010 por miembros del GEC para llevar al mercado las técnicas de simulación electromagnética desarrolladas en el grupo, entre ellas la suite de simulación FASANT para el análisis de la sección radar, las antenas embarcadas y la propagación.",
        "Firmó 15 contratos internacionales en 9 países, con clientes como NASA JPL, Israel Aerospace Industries y Defence R&D Canada. En 2019 fue adquirida por Altair Engineering, y su tecnología forma parte hoy de Altair newFASANT y de Altair Feko. Desde entonces el grupo mantiene una colaboración continuada con Altair mediante contratos de investigación."
      ],
      datos: [
        { valor: "2010", texto: "fundación" },
        { valor: "15", texto: "contratos internacionales" },
        { valor: "9", texto: "países" },
        { valor: "2019", texto: "adquirida por Altair" }
      ]
    },
    texto: "El grupo transfiere sus técnicas de simulación a la industria aeroespacial, de defensa y de telecomunicaciones desde hace más de dos décadas.",
    // Fuente: CV de M. F. Cátedra (2026)
    clientes: ["Agencia Espacial Europea (ESA)", "NASA JPL", "CNES", "INTA", "Ministerio de Defensa", "EADS", "CASA", "Indra", "Alcatel", "Alenia", "DASA", "Matra Space", "SAAB", "Volvo", "Ericsson", "Telefónica", "Bosch", "Mitsubishi", "Kawasaki Heavy Industries", "Israel Aerospace Industries", "Bazán", "Rymsa", "Isdefe", "ENSA", "KTH", "Universidad de Texas", "Drexel University"],
    hitos: [
      { titulo: "Altair Feko y Altair newFASANT", texto: "Técnicas del grupo integradas en herramientas comerciales de simulación electromagnética, con contratos de investigación con Altair desde 2019." },
      { titulo: "Contratos con la industria", texto: "Más de 70 contratos de I+D con empresas y organismos como Airbus Defence and Space, EADS-CASA, Indra, INTA, ESA, CNES, FICOSA y Acciona Energía." },
      { titulo: "Patente", texto: "Patente estadounidense licenciada a MWI Laboratories." }
    ]
  },

  formacion: {
    tesis: [
      { autor: "David Cabornero Pascual", titulo: "Contribución a la mejora de los métodos de computación electromagnética de alta frecuencia", directores: "Lorena Lozano Plata e Iván González Diego", anio: "2026", universidad: "Universidad de Alcalá", calificacion: "Sobresaliente cum laude" },
      { autor: "Álvaro Somolinos Yagüe", titulo: "Diseño e implementación de un motor gráfico para la creación y visualización de objetos complejos en programas de simulación electromagnética", directores: "Iván González Diego", anio: "2019", universidad: "Universidad de Alcalá", nota: "Doctorado industrial de la Comunidad de Madrid en newFASANT S.L." },
      { autor: "David Poyatos Martínez", titulo: "Diseño y aplicación de un sistema de medida polivalente para la realización de ensayos de dispersión electromagnética sobre materiales y recubrimientos", directores: "Iván González Diego", anio: "2017", universidad: "Universidad de Alcalá" },
      { autor: "Sergio Fernández Romero", titulo: "Aplicación de la teoría del equilibrio de potencias en entornos reverberantes para el cálculo de la efectividad de apantallamiento", anio: "2016", universidad: "Universidad de Alcalá" },
      { autor: "Juan Ignacio Pérez Sanz", titulo: "Aceleración del método de las funciones base características por medio de tarjetas gráficas", anio: "2015", universidad: "Universidad de Alcalá" },
      { autor: "M. J. Algar Díaz", anio: "2011", universidad: "Universidad de Alcalá", calificacion: "Sobresaliente cum laude" }
    ],
    enCurso: [
      { autor: "Pedro Martín Calzada", texto: "Tesis doctoral en curso (Universidad de Alcalá)." }
    ],
    // Trabajos de fin de grado vinculados a la Cátedra ENIA IA3 (memoria técnica 2025)
    tfg: [
      { titulo: "Contribución a la generación automática de datasets y aplicación de redes neuronales en imágenes ISAR", curso: "2024-2025" },
      { titulo: "Mejora de la clasificación de blancos ISAR mediante redes neuronales usando conjuntos de imágenes multiconfiguración", curso: "2024-2025" },
      { titulo: "Entrenamiento multi-GPU de diferentes arquitecturas de redes neuronales", curso: "2024-2025" },
      { titulo: "Predicción de valores de campo mediante inteligencia artificial", curso: "2025-2026" },
      { titulo: "Aplicación de técnicas de IA para el cálculo del trazado de rayos aplicado a radiopropagación", curso: "2025-2026" },
      { titulo: "Aceleración del cálculo de reflexiones en superficies NURBS con IA", curso: "2025-2026" },
      { titulo: "Inteligencia artificial para predecir la visibilidad entre puntos en un escenario 3D", curso: "2025-2026" }
    ],
    dirigidas: "El responsable del grupo, Felipe Cátedra, ha dirigido 25 tesis doctorales a lo largo de su carrera; aquí se recogen las más recientes defendidas en el grupo.",
    egresados: "Los doctores formados en el grupo trabajan en la universidad, en organismos públicos de investigación y en la industria: entre otros, como profesores de la Universidad de Alcalá o al frente del Laboratorio de Detectabilidad y Guerra Electrónica del INTA.",
    texto: "Los miembros del grupo dirigen tesis doctorales y trabajos de fin de grado y de máster en electromagnetismo computacional, inteligencia artificial y bases de datos."
  }
};
