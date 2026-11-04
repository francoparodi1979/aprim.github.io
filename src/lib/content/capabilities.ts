/**
 * Site capabilities — shared by the About page (capabilities table) and the
 * Sponsors page. One list, no copy drift.
 */
export const CAPABILITIES = [
  {
    label: "Pulmonary testing",
    title: "Full PFT laboratory",
    desc: "Spirometry · lung volumes · DLCO · 6-minute walk · FeNO",
    have: "Calibrated daily, NBRC-certified technologist",
  },
  {
    label: "Imaging",
    title: "HRCT + chest radiography",
    desc: "Via partner imaging center · across the street from site",
    have: "Same-day scheduling, secure sponsor transfer",
  },
  {
    label: "Specimen",
    title: "Specimen processing & shipping",
    desc: "Central lab processing · on-site -80°C freezer · courier chain",
    have: "Sponsor-qualified for oncology-grade chain of custody",
  },
  {
    label: "Systems",
    title: "EDC · CTMS · eSource-ready",
    desc: "CTMS: Advarra Clinical Conductor · EDC: Veeva · Medidata Rave · Oracle Siebel",
    have: "Part 11 compliant, typical activation 28 days",
  },
  {
    label: "Regulatory",
    title: "Full IRB submission infrastructure",
    desc: "Central IRB workflows · 1572/FDF on file",
    have: "GCP-trained staff · sponsor-monitored",
  },
] as const;

/** Spanish version of CAPABILITIES for the Spanish About page. */
export const CAPABILITIES_ES = [
  {
    label: "Pruebas pulmonares",
    title: "Laboratorio completo de función pulmonar",
    desc: "Espirometría · volúmenes pulmonares · DLCO · caminata de 6 minutos · FeNO",
    have: "Calibrado a diario, técnico certificado por la NBRC",
  },
  {
    label: "Imágenes",
    title: "TACAR + radiografía de tórax",
    desc: "En un centro de imágenes asociado · al otro lado de la calle",
    have: "Citas el mismo día, envío seguro al patrocinador",
  },
  {
    label: "Muestras",
    title: "Procesamiento y envío de muestras",
    desc: "Procesamiento para laboratorio central · congelador de -80 °C en el centro · cadena de mensajería",
    have: "Cadena de custodia calificada por patrocinadores a nivel oncológico",
  },
  {
    label: "Sistemas",
    title: "EDC · CTMS · listo para eSource",
    desc: "CTMS: Advarra Clinical Conductor · EDC: Veeva · Medidata Rave · Oracle Siebel",
    have: "Cumple con Part 11, activación típica en 28 días",
  },
  {
    label: "Regulatorio",
    title: "Infraestructura completa para presentaciones al IRB",
    desc: "Flujos con IRB central · formularios 1572/FDF archivados",
    have: "Personal capacitado en BPC · monitoreado por patrocinadores",
  },
] as const;
