/* Contenido del kiosco de Secretaría Académica — Centro INCA.
   Para actualizar respuestas, edite solo este archivo.
   Fuente: "Área de Secretaría Académica" y "Costos Educativos 2027". */

const CONTACTO = {
  tel: '(605) 369 7600',
  ext: 'ext. 1623 · 1622 · 1621',
  servicio: '301 674 8078',
  informatica: '301 675 0073',
  correo: 'secretaria.academica@centroinca.com',
  horario: 'Lunes a viernes, 8:00 a. m. a 5:20 p. m., jornada continua',
  sede: 'Secretaría Académica · Sede 1'
};

/* Sección "Estamos para ayudarte" */
const AYUDA = [
  { ic: 'phone', t: 'Secretaría Académica', v: '(605) 369 7600', s: 'Extensiones 1623, 1622 y 1621.', btn: 'Llamar', href: 'tel:+576053697600' },
  { ic: 'mail', t: 'Correo de Secretaría', v: 'secretaria.academica@centroinca.com', s: 'Para trámites con documentos, escribe desde el correo que tienes registrado.', btn: 'Enviar correo', href: 'mailto:secretaria.academica@centroinca.com' },
  { ic: 'phone', t: 'Servicio al Cliente', v: '301 674 8078', s: 'Orientación si tienes problemas para solicitar tu grado.', btn: 'Llamar', href: 'tel:+573016748078' }
];

const LINKS = {
  solicitud: { label: 'Solicitud de estudiantes', url: 'https://centroinca.com/centroinca/solicitud-estudiantes/' },
  gradosIns: { label: 'Inscripción a clausura de programa', url: 'https://www.centroinca.net/pattern.php?form=solicitud_inscripcion_grados_registro.php' },
  gradosCon: { label: 'Consultar respuesta de clausura', url: 'https://www.centroinca.net/pattern.php?form=solicitud_inscripcion_grados_consulta_estudiante.php' },
  infoIns: { label: 'Inscripción curso de informática', url: 'https://www.centroinca.net/pattern.php?form=cursos_inscripcion.php' },
  infoCon: { label: 'Consultar inscripción a informática', url: 'https://www.centroinca.net/pattern.php?form=cursos_consultar_inscripcion.php' }
};

const COSTOS = [
  { id: 'seguro', n: 'Seguro estudiantil', v: 11800 },
  { id: 'recibo', n: 'Duplicado de recibo de pago', v: 21200 },
  { id: 'seminarios', n: 'Seminarios', v: 31250 },
  { id: 'bienestar', n: 'Bienestar institucional', v: 26700, nota: true },
  { id: 'bienestar1', n: 'Bienestar institucional 1 módulo', v: 13350, nota: true },
  { id: 'certificado', n: 'Certificado', v: 33850 },
  { id: 'carnet', n: 'Carnet digital', v: 57900, nota: true },
  { id: 'difNormal', n: 'Diferido, habilitación normal', v: 62550 },
  { id: 'difExt', n: 'Diferido, habilitación extemporánea', v: 104500 },
  { id: 'clausura', n: 'Derecho a grado (clausura de programa)', v: 479900 },
  { id: 'dupDiploma', n: 'Duplicado de diploma', v: 116600 },
  { id: 'dupActa', n: 'Duplicado de acta de grado', v: 33700 },
  { id: 'seguroPract', n: 'Seguro de prácticas', v: 46200 },
  { id: 'contenido', n: 'Contenido programático', v: 124850 }
];

const CATEGORIAS = [
  { id: 'solicitudes', t: 'Solicitudes en línea', d: 'Cómo hacer y consultar solicitudes en el CCA', ic: 'send' },
  { id: 'certificados', t: 'Certificados', d: 'Entrega digital, antes de 2010, apostilla', ic: 'doc' },
  { id: 'recuperaciones', t: 'Recuperaciones y diferidos', d: 'Plazos, requisitos y reprogramación', ic: 'redo' },
  { id: 'grados', t: 'Grados y clausura', d: 'Inscripción, requisitos y diploma', ic: 'cap' },
  { id: 'duplicados', t: 'Duplicados de acta o diploma', d: 'Antes y después de 2010', ic: 'copy' },
  { id: 'informatica', t: 'Curso de informática', d: 'Inscripción, consulta y certificado', ic: 'pc' },
  { id: 'tramites', t: 'Otros trámites', d: 'Devoluciones, notas, homologación', ic: 'list' },
  { id: 'costos', t: 'Costos 2027', d: 'Valores de certificados y trámites', ic: 'money', vista: 'costos' },
  { id: 'contacto', t: 'Contacto y horarios', d: 'Teléfonos, correo y atención', ic: 'phone', vista: 'contacto' }
];

const DATOS_2010 = `<ul class="chk"><li>Nombre completo</li><li>Documento de identidad</li><li>Programa cursado</li><li>Año en que estudió</li><li>Número de celular</li></ul>`;

const PREGUNTAS = [
  /* ---------- Solicitudes ---------- */
  {
    id: 'hacer-solicitud', cat: 'solicitudes',
    q: '¿Cómo realizo una solicitud de estudiante?',
    k: 'solicitud tramite cca plataforma pedir hacer',
    pasos: [
      'Ingresa al <b>CCA</b> con tu usuario y contraseña.',
      'Abre el <b>módulo administrativo y financiero</b>.',
      'En la parte de abajo toca el icono <b>“Solicitud de estudiante”</b>.'
    ],
    a: 'También puedes entrar directamente con el enlace o escaneando el código QR.',
    links: ['solicitud']
  },
  {
    id: 'consultar-solicitud', cat: 'solicitudes',
    q: '¿Cómo consulto la respuesta de mis solicitudes?',
    k: 'respuesta consultar estado solicitud revisar',
    a: 'Consulta la respuesta de tus solicitudes en el mismo enlace de solicitud de estudiantes.',
    links: ['solicitud']
  },

  /* ---------- Certificados ---------- */
  {
    id: 'entrega-certificados', cat: 'certificados',
    q: '¿Los certificados se entregan presencial o virtual?',
    k: 'certificado digital virtual presencial correo descargar estudio',
    a: 'Los certificados se entregan de forma <b>digital</b>: llegan a tu <b>correo electrónico</b> y a tu <b>CCA</b>.',
    pasos: [
      'Haz la solicitud del certificado en el CCA y paga el valor.',
      'Ingresa al <b>módulo de formación</b>.',
      'Abre la opción <b>“Certificados digitales”</b>.'
    ],
    costos: ['certificado'],
    links: ['solicitud']
  },
  {
    id: 'certificado-antes-2010', cat: 'certificados',
    q: 'Estudié antes de 2010, ¿cómo pido mi certificado?',
    k: 'antes 2010 antiguo egresado viejo certificado llamar',
    a: `Comunícate al <b>${CONTACTO.tel} ${CONTACTO.ext}</b> y ten a mano estos datos:${DATOS_2010}`,
    pasos: [
      'Secretaría verifica tu información.',
      'En <b>2 a 3 días hábiles</b> te contactan para actualizar tus datos e ingresarte al sistema.',
      'Recibirás un correo con tu <b>usuario y contraseña del CCA</b> para hacer la solicitud del certificado.',
      'Los certificados de estudiantes anteriores a 2010 se entregan <b>de manera presencial</b>.'
    ],
    costos: ['certificado']
  },
  {
    id: 'certificado-exterior', cat: 'certificados',
    q: 'Necesito un certificado para el exterior o para apostillar',
    k: 'apostillar apostilla exterior extranjero firmas originales firma',
    a: `<h4>Si estudiaste antes de 2010</h4><p>Comunícate al <b>${CONTACTO.tel} ${CONTACTO.ext}</b> e infórmalo, para que te entreguen el certificado con <b>firmas originales</b>.</p>
        <h4>Si estudiaste después de 2010</h4><p>El certificado te llega al correo y a la plataforma. Imprímelo y tráelo a <b>Secretaría Académica</b> para que le pongan las firmas originales.</p>`,
    costos: ['certificado']
  },

  /* ---------- Recuperaciones y diferidos ---------- */
  {
    id: 'recuperacion', cat: 'recuperaciones',
    q: '¿Cuál es el requisito para solicitar una recuperación?',
    k: 'recuperacion recuperar modulo perdido perdi requisito plazo',
    pasos: [
      'Tienes hasta <b>3 meses</b> después de terminar el módulo para solicitarla.',
      'Solo aplica en módulos de formación <b>teórica, humana y laboral</b>.',
      'Haz la solicitud y el pago: el sistema programa la fecha automáticamente.',
      'Espera el <b>correo electrónico</b> con la fecha de tu recuperación.'
    ],
    a: 'Si no puedes asistir en la fecha programada, acércate a Secretaría Académica para pedir la reprogramación con un motivo justificable. Si aun con la reprogramación no asistes, deberás pagar otra vez la recuperación.',
    nota: 'Los módulos de enfermería <b>Administración de medicamentos, Médico quirúrgico y Salud mental</b> no son recuperables, ni en su parte teórica ni práctica.',
    links: ['solicitud']
  },
  {
    id: 'diferido', cat: 'recuperaciones',
    q: '¿Cuál es el requisito para un diferido o examen final del 40 % o 60 %?',
    k: 'diferido examen final 40 60 habilitacion requisito',
    pasos: [
      'Tienes hasta <b>3 meses</b> después de terminar el módulo para solicitarlo.',
      'Solo aplica en módulos de formación <b>teórica y práctica</b>.',
      'Haz la solicitud y el pago: el sistema programa la fecha automáticamente.',
      'Espera el <b>correo electrónico</b> con la fecha de tu diferido.'
    ],
    a: 'Si no puedes asistir en la fecha programada, acércate a Secretaría Académica para pedir la reprogramación con un motivo justificable. Si aun con la reprogramación no asistes, deberás pagar otra vez el diferido.',
    costos: ['difNormal', 'difExt'],
    links: ['solicitud']
  },
  {
    id: 'pasaron-tres-meses', cat: 'recuperaciones',
    q: 'Debo una recuperación o diferido y ya pasaron los 3 meses',
    k: 'vencido plazo tres meses tarde paso tiempo',
    a: 'En este caso debes acercarte a <b>Formación Académica</b> para que revisen tu caso.'
  },
  {
    id: 'reprogramar', cat: 'recuperaciones',
    q: 'No puedo asistir a la fecha programada, ¿qué hago?',
    k: 'reprogramar reprogramacion cambiar fecha no puedo asistir falte',
    a: 'Acércate a <b>Secretaría Académica</b> para solicitar la reprogramación e indica el motivo, que debe ser <b>justificable</b>.',
    nota: 'Si aun con la reprogramación no asistes, deberás pagar otra vez la recuperación o el diferido.'
  },

  /* ---------- Grados ---------- */
  {
    id: 'inscripcion-grados', cat: 'grados',
    q: '¿Cómo me inscribo a la clausura de programa?',
    k: 'grado graduacion inscribir clausura ceremonia inscripcion',
    a: 'Inscríbete a la clausura de programa con el primer enlace. Con el segundo puedes consultar la respuesta a tu inscripción.',
    costos: ['clausura'],
    links: ['gradosIns', 'gradosCon']
  },
  {
    id: 'requisitos-grados', cat: 'grados',
    q: '¿Cuáles son los requisitos para la clausura de programa?',
    k: 'requisitos grado clausura paz y salvo talleres practica foto documento',
    a: `<ul class="chk">
        <li>Estar a <b>paz y salvo</b> financiera y académicamente.</li>
        <li>Tener los <b>6 talleres</b> con sus notas registradas en el sistema (excepto el programa de enfermería).</li>
        <li>Tener registradas las <b>dos notas de práctica laboral</b> puestas por la empresa: 40 % y 60 %.</li>
        <li>Tener las <b>prácticas legalizadas</b>: contrato de aprendizaje o convenio interinstitucional firmado y ARL.</li>
        <li>Adjuntar <b>fotocopia del documento</b> de identidad.</li>
        <li>Adjuntar <b>1 foto tipo documento</b>, fondo azul o blanco.</li></ul>`,
    links: ['gradosIns']
  },
  {
    id: 'derecho-grado', cat: 'grados',
    q: '¿Cuánto cuesta el derecho a grado y qué pasa después de pagarlo?',
    k: 'derecho a grado pago valor invitaciones reunion correo cuanto cuesta',
    a: 'El derecho a grado (clausura de programa) tiene un valor de <b>$ 479.900</b> para 2027. Una vez pagado te llegará un <b>correo con las fechas de la reunión</b> de entrega de invitaciones.',
    costos: ['clausura']
  },
  {
    id: 'reclamar-diploma', cat: 'grados',
    q: 'No puedo ir a la ceremonia, ¿cómo reclamo mi diploma?',
    k: 'diploma reclamar ceremonia no puedo asistir autorizar tercero recoger',
    pasos: [
      `Reclámalo en <b>${CONTACTO.sede}</b>, días después de la ceremonia o fecha de grado.`,
      `Horario: <b>${CONTACTO.horario}</b>.`
    ],
    a: `<h4>¿Lo recoge otra persona?</h4><p>Envía un correo a <b>${CONTACTO.correo}</b> con el nombre completo de la persona que autorizas. Esa persona debe presentar su identificación al reclamarlo.</p>`,
    nota: 'El correo debe enviarse <b>desde el correo que tienes registrado</b> en la institución.'
  },
  {
    id: 'sistema-no-deja', cat: 'grados',
    q: 'Tengo todo listo para el grado, pero el sistema no me deja hacer la solicitud',
    k: 'error sistema no deja no puedo inscribir grado problema',
    a: `Comunícate con estos números y te guiarán:
        <div class="tels"><div><small>Servicio al cliente</small><b>${CONTACTO.servicio}</b></div>
        <div><small>Secretaría Académica</small><b>${CONTACTO.tel}</b><small>${CONTACTO.ext}</small></div></div>`
  },

  /* ---------- Duplicados ---------- */
  {
    id: 'duplicado-despues-2010', cat: 'duplicados',
    q: 'Terminé después de 2010, ¿cómo pido un duplicado de acta o diploma?',
    k: 'duplicado acta diploma perdi copia despues 2010',
    pasos: [
      'Ingresa al <b>CCA</b> (plataforma virtual del Centro INCA).',
      'Haz la solicitud del <b>duplicado de acta o de diploma</b>.',
      'Paga el volante.',
      'Recógelo <b>de manera presencial</b> en Secretaría Académica a los <b>8 días hábiles</b>.'
    ],
    costos: ['dupDiploma', 'dupActa'],
    links: ['solicitud']
  },
  {
    id: 'duplicado-antes-2010', cat: 'duplicados',
    q: 'Terminé antes de 2010, ¿cómo pido un duplicado de acta o diploma?',
    k: 'duplicado acta diploma antes 2010 antiguo egresado',
    a: `Comunícate al <b>${CONTACTO.tel} ${CONTACTO.ext}</b> con estos datos:${DATOS_2010}`,
    pasos: [
      'En <b>2 a 3 días hábiles</b> te contactan para actualizar tus datos.',
      'Recibirás un correo con tu <b>usuario y contraseña del CCA</b>.',
      'En el CCA haz la solicitud del duplicado y paga el volante.',
      'Se entrega en Secretaría Académica a los <b>8 días hábiles</b>.'
    ],
    costos: ['dupDiploma', 'dupActa']
  },

  /* ---------- Informática ---------- */
  {
    id: 'inscripcion-informatica', cat: 'informatica',
    q: '¿Cómo me inscribo al curso de informática?',
    k: 'informatica curso inscribir inscripcion sistemas computador fechas',
    a: 'Las inscripciones se realizan los días <b>15 y 30 de cada mes</b> en el enlace de inscripción.',
    links: ['infoIns', 'infoCon']
  },
  {
    id: 'consulta-informatica', cat: 'informatica',
    q: '¿Cómo consulto la respuesta de mi inscripción a informática?',
    k: 'consultar respuesta inscripcion informatica',
    a: 'Consulta la respuesta de tu inscripción al curso de informática en este enlace.',
    links: ['infoCon']
  },
  {
    id: 'fecha-informatica', cat: 'informatica',
    q: 'No recuerdo la fecha en que hice el curso de informática',
    k: 'fecha no recuerdo olvide curso informatica instructora',
    a: `Coloca una <b>fecha estimada</b> de cuando realizaste el curso. Si aun así no la recuerdas, comunícate con la instructora de informática al <b>${CONTACTO.informatica}</b>.`
  },
  {
    id: 'certificado-informatica', cat: 'informatica',
    q: '¿Cómo descargo o imprimo mi certificado de informática?',
    k: 'certificado informatica descargar imprimir obtener',
    pasos: [
      'Ingresa al <b>CCA</b> → módulo administrativo y financiero.',
      'Toca el icono <b>“Solicitud de estudiantes”</b> y solicita el certificado.',
      'Paga el valor del certificado.',
      'Descárgalo desde tu correo o en el <b>módulo de formación → Certificados digitales</b>.'
    ],
    costos: ['certificado'],
    links: ['solicitud']
  },

  /* ---------- Otros trámites ---------- */
  {
    id: 'contenido-programatico', cat: 'tramites',
    q: '¿Cómo funciona la solicitud de contenido programático?',
    k: 'contenido programatico universidad homologar modulos tematicas',
    a: 'El contenido programático se entrega <b>directamente a la entidad solicitante</b> (universidad u organismo) que necesita verificar los módulos, temáticas y competencias del programa.',
    pasos: ['Haz la solicitud y paga el valor.', 'Se entrega dentro de los <b>8 días hábiles</b> siguientes a la confirmación del pago.'],
    costos: ['contenido'],
    links: ['solicitud']
  },
  {
    id: 'aprendizajes-previos', cat: 'tramites',
    q: '¿Qué necesito para el reconocimiento de aprendizajes previos?',
    k: 'aprendizajes previos homologacion experiencia laboral carta trabajo',
    a: 'Debes haber <b>trabajado 1 año o más</b> en el área en la que pides la homologación, con un <b>contrato legal</b> vigente durante ese periodo, prestaciones sociales, afiliación a <b>EPS y ARL</b>.',
    pasos: [
      'Envía tu <b>carta laboral</b>, incluyendo las funciones desempeñadas.',
      'Tras verificarla, te llega un correo con el <b>volante de pago</b>.',
      'Después del pago presentas evaluaciones <b>teórico-prácticas</b> y valoraciones en formación humana y laboral.'
    ]
  },
  {
    id: 'correccion-notas', cat: 'tramites',
    q: '¿Cómo pido una corrección de calificaciones?',
    k: 'correccion nota calificacion error notas mal',
    pasos: [
      'Adjunta la evidencia: examen, quiz o documento verificable que demuestre que la nota correcta es aprobatoria.',
      'Secretaría Académica la verifica en un plazo de hasta <b>8 días hábiles</b>.',
      'Si es necesario, te citan para presentar las evidencias originales en el área de formación.',
      'Según el caso, se hace la corrección en el sistema.'
    ],
    links: ['solicitud']
  },
  {
    id: 'devolucion-dinero', cat: 'tramites',
    q: '¿Cómo solicito una devolución de dinero?',
    k: 'devolucion dinero reembolso plata devolver pago retiro',
    a: `<p>Procede solo si <b>no</b> has solicitado certificado de matrícula, <b>no</b> has pedido congelamiento y <b>no</b> has pagado por cuotas, subsidios o a través de empresa.</p>
        <h4>Cuando sea aprobada, envía a ${CONTACTO.correo}:</h4>
        <ul class="chk"><li>Recibo de pago</li><li>Documento de identidad</li><li>Certificación bancaria con banco, titular, tipo de cuenta (corriente o ahorros) y número de cuenta</li></ul>
        <p>Si la cuenta no está a tu nombre, adjunta una <b>carta de autorización</b> con los datos del titular, firmada por ti y por el titular.</p>
        <p>La transferencia se hace dentro de los <b>8 días hábiles</b> siguientes. Los valores se devuelven según el Reglamento Institucional para cada caso.</p>`,
    nota: 'Por seguridad, envía los documentos <b>desde el correo registrado</b> en el sistema.',
    links: ['solicitud']
  }
];
