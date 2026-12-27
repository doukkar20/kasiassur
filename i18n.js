(function () {
  const STORAGE_KEY = "kasiassur_language";
  const DEFAULT_LANGUAGE = "fr";
  const SUPPORTED_LANGUAGES = ["fr", "en", "es"];

  const translations = {
    fr: {
      common: {},
      index: {},
      legal: {},
      privacy: {}
    },
    en: {
      common: {
        "switcher.label": "Language switcher"
      },
      index: {},
      legal: {},
      privacy: {}
    },
    es: {
      common: {
        "switcher.label": "Selector de idioma"
      },
      index: {},
      legal: {},
      privacy: {}
    }
  };

  Object.assign(translations.fr.index, {
    "quote.auto": "Bonjour, je souhaite un devis pour une assurance auto.",
    "quote.home": "Bonjour, je souhaite un devis pour une assurance habitation.",
    "quote.health": "Bonjour, je souhaite un devis pour une assurance santé.",
    "quote.pro": "Bonjour, je souhaite un devis pour une assurance professionnelle.",
    "registry.copied": "Numéro copié",
    "registry.copyFailed": "Copie impossible",
    "messages.nameRequired": "Indiquez votre nom et votre prénom.",
    "messages.emailRequired": "Indiquez votre adresse e-mail.",
    "messages.emailInvalid": "Vérifiez le format, par exemple nom@domaine.fr.",
    "messages.phoneRequired": "Indiquez votre numéro de téléphone.",
    "messages.phoneInvalid": "Vérifiez le numéro, par exemple +33 6 12 34 56 78.",
    "messages.formInvalid": "Corrigez les champs signalés, puis réessayez.",
    "messages.formRouted": "E-mail prêt pour {email}. Envoyez-le depuis votre messagerie.",
    "messages.mailSubject": "KASIASSUR - {label}",
    "messages.mailGreeting": "Bonjour,",
    "messages.mailIntent": "Je souhaite vous contacter au sujet de : {label}.",
    "messages.mailName": "Nom et prénom : {value}",
    "messages.mailEmail": "E-mail : {value}",
    "messages.mailPhone": "Téléphone : {value}",
    "messages.mailMessage": "Message :",
    "messages.mailSpecify": "À préciser",
    "messages.mailRegards": "Cordialement"
  });

  Object.assign(translations.en.index, {
    "meta.title": "KASIASSUR | Insurance broker in Paris for auto, home, health and business",
    "meta.description": "KASIASSUR, insurance broker in Paris, supports individuals and businesses across France for auto, home, health and business insurance. ORIAS 26004041.",
    "brand.tagline": "Your trusted partner",
    "nav.skip": "Skip to content",
    "nav.label": "Main navigation",
    "nav.solutions": "Solutions",
    "nav.method": "Method",
    "nav.faq": "FAQ",
    "nav.contact": "Contact",
    "cta.advisor": "Talk to an advisor",
    "hero.title": "Protection, with the precision of real advice.",
    "hero.copy": "KASIASSUR is your insurance broker in Paris. We help individuals and businesses choose clear, suitable cover for auto, home, health or business.",
    "hero.photo": "An advisor shaking hands with a client couple",
    "hero.cta.solutions": "Explore our solutions",
    "hero.proof": "Broker registered with ORIAS under number",
    "solutions.title": "Four types of insurance that protect what matters.",
    "solutions.desc": "Choose one piece or bring them all together: a single contact looks after all your policies.",
    "solutions.auto.title": "Auto",
    "solutions.auto.desc": "Simple cover that is easy to understand, so you know exactly how you are protected on the road.",
    "solutions.auto.cta": "Request an auto quote",
    "solutions.home.title": "Home",
    "solutions.home.desc": "Clear cover to protect your home, your belongings and your everyday life.",
    "solutions.home.cta": "Request a home quote",
    "solutions.health.title": "Health",
    "solutions.health.desc": "A flexible approach that matches your family's health cover to its real needs.",
    "solutions.health.cta": "Request a health quote",
    "solutions.pro.title": "Business",
    "solutions.pro.desc": "Solutions designed for freelancers, executives and companies that need a responsive broker.",
    "solutions.pro.cta": "Request a business quote",
    "quote.auto": "Hello, I would like a quote for auto insurance.",
    "quote.home": "Hello, I would like a quote for home insurance.",
    "quote.health": "Hello, I would like a quote for health insurance.",
    "quote.pro": "Hello, I would like a quote for business insurance.",
    "method.photo": "A couple talking with an advisor over their paperwork",
    "method.title": "A clear process, from first conversation to follow-up.",
    "method.step1.title": "Define the need",
    "method.step1.desc": "We translate your situation into concrete protection priorities.",
    "method.step2.title": "Compare with clarity",
    "method.step2.desc": "You read the cover without jargon and know what you are signing.",
    "method.step3.title": "Support over time",
    "method.step3.desc": "Policy management, new request or complaint: each topic has its own address.",
    "registry.title": "A broker you can verify.",
    "registry.desc": "Every insurance broker operating in France must be registered with ORIAS. Here is our number.",
    "registry.copy": "Copy the number",
    "registry.copied": "Number copied",
    "registry.copyFailed": "Could not copy",
    "registry.check": "Check on orias.fr",
    "registry.siren": "SIREN number",
    "registry.office": "Registered office",
    "registry.phone": "Phone",
    "reviews.title": "What our clients remember.",
    "reviews.starsLabel": "5 stars out of 5",
    "reviews.review1.text": "Fast and professional service. Very good overall experience.",
    "reviews.review2.text": "Clear advice and strong support from start to finish.",
    "reviews.review3.text": "Simple, fast and efficient process. I recommend it.",
    "faq.title": "Your questions, answered.",
    "faq.desc": "Can't find yours? Write to us and an advisor will reply.",
    "faq.q1.title": "What insurance does KASIASSUR offer?",
    "faq.q1.desc": "We support individuals and businesses with auto, home, health and business insurance, and explain the cover in plain terms.",
    "faq.q2.title": "How do I contact the right department?",
    "faq.q2.desc": "Choose a subject in the form: general information, policy management or complaint. Your message goes to the relevant department's address.",
    "faq.q3.title": "Do you support both individuals and businesses?",
    "faq.q3.desc": "Yes. We advise individuals, freelancers, executives and companies throughout France.",
    "faq.q4.title": "How do I request a quote?",
    "faq.q4.desc": "Describe your needs in the contact form. Your email app opens with a pre-filled message, ready for you to send.",
    "contact.title": "Let's talk about your situation.",
    "contact.desc": "Describe your needs in a few lines, or call us directly.",
    "contact.form.subject.label": "Your subject",
    "contact.form.subject.general": "General information",
    "contact.form.subject.gestion": "Policy management",
    "contact.form.subject.reclamation": "Complaint",
    "contact.routes.general.desc": "Quotes, solutions or guidance.",
    "contact.routes.gestion.desc": "Documents, amendments or policy questions.",
    "contact.routes.reclamation.desc": "Report a problem or dissatisfaction.",
    "contact.form.name.label": "Full name",
    "contact.form.email.label": "Email address",
    "contact.form.email.placeholder": "name@domain.com",
    "contact.form.phone.label": "Phone",
    "contact.form.message.label": "Your message",
    "contact.form.message.placeholder": "Your need, project or question.",
    "contact.form.destination": "Your message will be addressed to",
    "contact.form.submit": "Prepare my email",
    "contact.form.status.idle": "Your email app will open with the message ready to send.",
    "footer.tagline": "Digital brokerage, human advice.",
    "footer.label": "Legal information",
    "footer.links.legal": "Legal notice",
    "footer.links.privacy": "Privacy",
    "messages.nameRequired": "Enter your full name.",
    "messages.emailRequired": "Enter your email address.",
    "messages.emailInvalid": "Check the format, for example name@domain.com.",
    "messages.phoneRequired": "Enter your phone number.",
    "messages.phoneInvalid": "Check the number, for example +33 6 12 34 56 78.",
    "messages.formInvalid": "Correct the highlighted fields, then try again.",
    "messages.formRouted": "Email ready for {email}. Send it from your email app.",
    "messages.mailSubject": "KASIASSUR - {label}",
    "messages.mailGreeting": "Hello,",
    "messages.mailIntent": "I would like to contact you regarding: {label}.",
    "messages.mailName": "Full name: {value}",
    "messages.mailEmail": "Email: {value}",
    "messages.mailPhone": "Phone: {value}",
    "messages.mailMessage": "Message:",
    "messages.mailSpecify": "To be specified",
    "messages.mailRegards": "Kind regards"
  });

  Object.assign(translations.es.index, {
    "meta.title": "KASIASSUR | Corredor de seguros en París para auto, hogar, salud y empresa",
    "meta.description": "KASIASSUR, corredor de seguros en París, acompaña a particulares y empresas en Francia para auto, hogar, salud y empresa. ORIAS 26004041.",
    "brand.tagline": "Su socio de confianza",
    "nav.skip": "Ir al contenido",
    "nav.label": "Navegación principal",
    "nav.solutions": "Soluciones",
    "nav.method": "Método",
    "nav.faq": "FAQ",
    "nav.contact": "Contacto",
    "cta.advisor": "Hablar con un asesor",
    "hero.title": "Protección, con la precisión de un verdadero asesoramiento.",
    "hero.copy": "KASIASSUR es su corredor de seguros en París. Ayudamos a particulares y empresas a elegir una cobertura de auto, hogar, salud o empresa clara y adecuada.",
    "hero.photo": "Un asesor estrecha la mano de una pareja de clientes",
    "hero.cta.solutions": "Ver nuestras soluciones",
    "hero.proof": "Corredor registrado en el ORIAS con el número",
    "solutions.title": "Cuatro seguros que protegen lo esencial.",
    "solutions.desc": "Elija una pieza o reúnalas todas: un solo interlocutor sigue todos sus contratos.",
    "solutions.auto.title": "Auto",
    "solutions.auto.desc": "Garantías sencillas y fáciles de entender, para saber exactamente cómo está protegido al volante.",
    "solutions.auto.cta": "Pedir presupuesto de auto",
    "solutions.home.title": "Hogar",
    "solutions.home.desc": "Una cobertura clara para proteger su vivienda, sus bienes y su vida diaria.",
    "solutions.home.cta": "Pedir presupuesto de hogar",
    "solutions.health.title": "Salud",
    "solutions.health.desc": "Un enfoque flexible que adapta la protección de salud a las necesidades reales de su familia.",
    "solutions.health.cta": "Pedir presupuesto de salud",
    "solutions.pro.title": "Profesionales",
    "solutions.pro.desc": "Soluciones diseñadas para autónomos, directivos y empresas que necesitan un corredor ágil.",
    "solutions.pro.cta": "Pedir presupuesto profesional",
    "quote.auto": "Hola, deseo un presupuesto para un seguro de auto.",
    "quote.home": "Hola, deseo un presupuesto para un seguro de hogar.",
    "quote.health": "Hola, deseo un presupuesto para un seguro de salud.",
    "quote.pro": "Hola, deseo un presupuesto para un seguro profesional.",
    "method.photo": "Una pareja conversa con una asesora sobre su expediente",
    "method.title": "Un proceso claro, de la primera conversación al seguimiento.",
    "method.step1.title": "Definir la necesidad",
    "method.step1.desc": "Traducimos su situación en prioridades concretas de protección.",
    "method.step2.title": "Comparar con claridad",
    "method.step2.desc": "Usted lee las garantías sin jerga y sabe lo que firma.",
    "method.step3.title": "Acompañar a largo plazo",
    "method.step3.desc": "Gestión, nueva solicitud o reclamación: cada tema tiene su propia dirección.",
    "registry.title": "Un corredor que puede verificar.",
    "registry.desc": "Todo corredor de seguros que ejerce en Francia debe estar inscrito en el ORIAS. Este es nuestro número.",
    "registry.copy": "Copiar el número",
    "registry.copied": "Número copiado",
    "registry.copyFailed": "No se pudo copiar",
    "registry.check": "Verificar en orias.fr",
    "registry.siren": "Número SIREN",
    "registry.office": "Domicilio social",
    "registry.phone": "Teléfono",
    "reviews.title": "Lo que recuerdan nuestros clientes.",
    "reviews.starsLabel": "5 estrellas de 5",
    "reviews.review1.text": "Servicio rápido y profesional. Muy buena experiencia general.",
    "reviews.review2.text": "Consejos claros y acompañamiento serio de principio a fin.",
    "reviews.review3.text": "Proceso simple, rápido y eficaz. Lo recomiendo.",
    "faq.title": "Sus preguntas, nuestras respuestas.",
    "faq.desc": "¿No encuentra la suya? Escríbanos y un asesor le responderá.",
    "faq.q1.title": "¿Qué seguros ofrece KASIASSUR?",
    "faq.q1.desc": "Acompañamos a particulares y empresas en seguros de auto, hogar, salud y empresa, con una lectura sencilla de las garantías.",
    "faq.q2.title": "¿Cómo contactar con el servicio adecuado?",
    "faq.q2.desc": "Elija un asunto en el formulario: información general, gestión de expediente o reclamación. Su mensaje irá a la dirección del servicio correspondiente.",
    "faq.q3.title": "¿Acompañan a particulares y empresas?",
    "faq.q3.desc": "Sí. Asesoramos a particulares, autónomos, directivos y empresas en toda Francia.",
    "faq.q4.title": "¿Cómo solicitar un presupuesto?",
    "faq.q4.desc": "Describa su necesidad en el formulario de contacto. Su correo se abrirá con un mensaje ya preparado, listo para enviar.",
    "contact.title": "Hablemos de su situación.",
    "contact.desc": "Describa su necesidad en unas líneas o llámenos directamente.",
    "contact.form.subject.label": "Su asunto",
    "contact.form.subject.general": "Información general",
    "contact.form.subject.gestion": "Gestión de expediente",
    "contact.form.subject.reclamation": "Reclamación",
    "contact.routes.general.desc": "Presupuestos, soluciones u orientación.",
    "contact.routes.gestion.desc": "Documentos, anexos o preguntas sobre un contrato.",
    "contact.routes.reclamation.desc": "Señalar un problema o una insatisfacción.",
    "contact.form.name.label": "Nombre y apellidos",
    "contact.form.email.label": "Correo electrónico",
    "contact.form.email.placeholder": "nombre@dominio.com",
    "contact.form.phone.label": "Teléfono",
    "contact.form.message.label": "Su mensaje",
    "contact.form.message.placeholder": "Su necesidad, su proyecto o su pregunta.",
    "contact.form.destination": "Su mensaje se dirigirá a",
    "contact.form.submit": "Preparar mi correo",
    "contact.form.status.idle": "Su correo se abrirá con el mensaje listo para enviar.",
    "footer.tagline": "Correduría digital, asesoramiento humano.",
    "footer.label": "Información legal",
    "footer.links.legal": "Aviso legal",
    "footer.links.privacy": "Privacidad",
    "messages.nameRequired": "Indique su nombre y apellidos.",
    "messages.emailRequired": "Indique su correo electrónico.",
    "messages.emailInvalid": "Revise el formato, por ejemplo nombre@dominio.com.",
    "messages.phoneRequired": "Indique su número de teléfono.",
    "messages.phoneInvalid": "Revise el número, por ejemplo +33 6 12 34 56 78.",
    "messages.formInvalid": "Corrija los campos señalados e inténtelo de nuevo.",
    "messages.formRouted": "Correo listo para {email}. Envíelo desde su aplicación de correo.",
    "messages.mailSubject": "KASIASSUR - {label}",
    "messages.mailGreeting": "Hola:",
    "messages.mailIntent": "Deseo ponerme en contacto con ustedes sobre: {label}.",
    "messages.mailName": "Nombre y apellidos: {value}",
    "messages.mailEmail": "Correo electrónico: {value}",
    "messages.mailPhone": "Teléfono: {value}",
    "messages.mailMessage": "Mensaje:",
    "messages.mailSpecify": "Por precisar",
    "messages.mailRegards": "Saludos cordiales"
  });

  Object.assign(translations.en.legal, {
    "meta.title": "Legal notice | KASIASSUR",
    "meta.description": "Legal notice for the KASIASSUR website.",
    "header.back": "Back to home",
    "header.eyebrow": "Legal information",
    "header.title": "Legal notice",
    "header.desc": "KASIASSUR provides visitors with the essential legal information relating to website publishing, its insurance brokerage activity and its professional contact details.",
    "summary.phone": "Phone",
    "summary.orias": "ORIAS",
    "summary.siren": "SIREN",
    "editor.title": "Website publisher",
    "editor.company": "Company name: KASIASSUR",
    "editor.legalForm": "Legal form: Single-member simplified joint-stock company (SASU)",
    "editor.capital": "Share capital: EUR 100.00",
    "editor.office": "Registered office: 50 avenue des Champs-Elysees, 75008 Paris",
    "editor.siren": "SIREN: 100 898 089",
    "editor.rcs": "Trade register: Paris",
    "editor.vat": "VAT number: FR751001898089",
    "editor.director": "Publishing director: Kawtar Soubhani",
    "brokerage.title": "Insurance brokerage activity",
    "brokerage.desc": "KASIASSUR carries out insurance brokerage activities in compliance with the regulations applicable to insurance intermediaries.",
    "brokerage.item1": "ORIAS number: 26004041",
    "brokerage.item2": "Can be verified on www.orias.fr",
    "brokerage.item3": "Supervisory authority: Autorité de Contrôle Prudentiel et de Résolution (ACPR), 4 Place de Budapest, 75009 Paris",
    "brokerage.item4": "Professional indemnity insurance compliant with the law",
    "contact.title": "Contact details",
    "contact.phone": "Phone:",
    "contact.email": "General email:",
    "contact.management": "File management:",
    "contact.claims": "Complaints:",
    "ip.title": "Intellectual property",
    "ip.desc": "All content available on this website, including texts, visuals, illustrations, graphic elements and interface components, is protected by intellectual property law. Any full or partial reproduction without prior authorization is prohibited.",
    "regulatory.title": "Regulatory information",
    "regulatory.desc": "The legal information published on this page is intended to ensure a clear identification of the publisher and its activity, with a view to transparency, trust and compliance with the French regulations applicable to professional websites."
  });

  Object.assign(translations.en.privacy, {
    "meta.title": "Privacy policy | KASIASSUR",
    "meta.description": "Privacy policy and GDPR information for the KASIASSUR website.",
    "header.back": "Back to home",
    "header.eyebrow": "GDPR",
    "header.title": "Privacy policy",
    "header.desc": "This document presents the essential information relating to the protection of personal data processed by KASIASSUR through its website.",
    "summary.contact": "Contact",
    "summary.phone": "Phone",
    "summary.company": "Company",
    "controller.title": "Data controller",
    "controller.desc1": "KASIASSUR is the controller of personal data processing.",
    "controller.desc2": "GDPR contact details: contact@kasiassur.fr.",
    "data.title": "Collected data",
    "data.desc": "The data that may be collected through the contact form are: full name, email address, phone number, request subject and message.",
    "purposes.title": "Purposes",
    "purposes.item1": "Respond to contact requests.",
    "purposes.item2": "Route messages to the right internal department.",
    "purposes.item3": "Ensure follow-up of the client or prospect relationship.",
    "legalBasis.title": "Legal basis",
    "legalBasis.desc": "Processing is based on KASIASSUR's legitimate interest in responding to requests received and, where applicable, on the performance of pre-contractual measures at the request of the data subject.",
    "retention.title": "Retention period",
    "retention.desc": "Data are kept for the time necessary to process the request, then archived or deleted according to applicable legal and regulatory obligations.",
    "recipients.title": "Recipients",
    "recipients.desc": "The data are intended for KASIASSUR's authorized teams and, where applicable, its strictly authorized technical service providers within the scope of their missions.",
    "rights.title": "Your rights",
    "rights.item1": "Right of access, rectification and erasure.",
    "rights.item2": "Right to restriction and objection.",
    "rights.item3": "Right to portability where applicable.",
    "rights.item4": "Right to lodge a complaint with the competent authority.",
    "contact.title": "GDPR contact",
    "contact.desc": "To exercise your rights or ask a question about privacy, you can write to: contact@kasiassur.fr"
  });

  Object.assign(translations.es.legal, {
    "meta.title": "Aviso legal | KASIASSUR",
    "meta.description": "Aviso legal del sitio web de KASIASSUR.",
    "header.back": "Volver al inicio",
    "header.eyebrow": "Información legal",
    "header.title": "Aviso legal",
    "header.desc": "KASIASSUR pone a disposición de los visitantes la información legal esencial relativa a la edición del sitio, a su actividad de correduría de seguros y a sus datos de contacto profesionales.",
    "summary.phone": "Teléfono",
    "summary.orias": "ORIAS",
    "summary.siren": "SIREN",
    "editor.title": "Editor del sitio",
    "editor.company": "Razón social: KASIASSUR",
    "editor.legalForm": "Forma jurídica: Sociedad por acciones simplificada unipersonal (SASU)",
    "editor.capital": "Capital social: 100,00 EUR",
    "editor.office": "Domicilio social: 50 avenue des Champs-Élysées, 75008 París",
    "editor.siren": "SIREN: 100 898 089",
    "editor.rcs": "Registro mercantil: París",
    "editor.vat": "Número de IVA intracomunitario: FR751001898089",
    "editor.director": "Director de publicación: Kawtar Soubhani",
    "brokerage.title": "Actividad de correduría de seguros",
    "brokerage.desc": "KASIASSUR ejerce una actividad de correduría de seguros conforme a la normativa aplicable a los intermediarios de seguros.",
    "brokerage.item1": "Número ORIAS: 26004041",
    "brokerage.item2": "Verificable en www.orias.fr",
    "brokerage.item3": "Autoridad de control: Autorité de Contrôle Prudentiel et de Résolution (ACPR), 4 Place de Budapest, 75009 París",
    "brokerage.item4": "Responsabilidad civil profesional conforme a la ley",
    "contact.title": "Datos de contacto",
    "contact.phone": "Teléfono:",
    "contact.email": "Correo electrónico general:",
    "contact.management": "Gestión de expediente:",
    "contact.claims": "Reclamaciones:",
    "ip.title": "Propiedad intelectual",
    "ip.desc": "Todos los contenidos presentes en este sitio, en particular textos, elementos visuales, ilustraciones, elementos gráficos y componentes de interfaz, están protegidos por la normativa de propiedad intelectual. Queda prohibida toda reproducción total o parcial sin autorización previa.",
    "regulatory.title": "Información reglamentaria",
    "regulatory.desc": "La información legal publicada en esta página tiene como objetivo asegurar una identificación clara del editor y de su actividad, con fines de transparencia, confianza y conformidad con la normativa francesa aplicable a los sitios profesionales."
  });

  Object.assign(translations.es.privacy, {
    "meta.title": "Política de privacidad | KASIASSUR",
    "meta.description": "Política de privacidad e información RGPD del sitio KASIASSUR.",
    "header.back": "Volver al inicio",
    "header.eyebrow": "RGPD",
    "header.title": "Política de privacidad",
    "header.desc": "Este documento presenta la información esencial relativa a la protección de los datos personales tratados por KASIASSUR a traves de su sitio web.",
    "summary.contact": "Contacto",
    "summary.phone": "Teléfono",
    "summary.company": "Empresa",
    "controller.title": "Responsable del tratamiento",
    "controller.desc1": "KASIASSUR es el responsable del tratamiento de los datos personales.",
    "controller.desc2": "Datos de contacto RGPD: contact@kasiassur.fr.",
    "data.title": "Datos recopilados",
    "data.desc": "Los datos que pueden recopilarse a traves del formulario de contacto son: nombre y apellidos, correo electrónico, número de teléfono, asunto de la solicitud y mensaje.",
    "purposes.title": "Finalidades",
    "purposes.item1": "Responder a las solicitudes de contacto.",
    "purposes.item2": "Dirigir los mensajes al servicio interno adecuado.",
    "purposes.item3": "Asegurar el seguimiento de la relación con clientes o prospectos.",
    "legalBasis.title": "Base jurídica",
    "legalBasis.desc": "El tratamiento se basa en el interés legítimo de KASIASSUR en responder a las solicitudes recibidas y, en su caso, en la ejecución de medidas precontractuales a petición del interesado.",
    "retention.title": "Plazo de conservación",
    "retention.desc": "Los datos se conservan durante el tiempo necesario para tramitar la solicitud y después se archivan o eliminan de acuerdo con las obligaciones legales y reglamentarias aplicables.",
    "recipients.title": "Destinatarios",
    "recipients.desc": "Los datos están destinados a los equipos autorizados de KASIASSUR y, en su caso, a sus proveedores técnicos estrictamente autorizados dentro del marco de sus misiones.",
    "rights.title": "Sus derechos",
    "rights.item1": "Derecho de acceso, rectificación y supresión.",
    "rights.item2": "Derecho de limitación y oposición.",
    "rights.item3": "Derecho a la portabilidad cuando proceda.",
    "rights.item4": "Derecho a presentar una reclamación ante la autoridad competente.",
    "contact.title": "Contacto RGPD",
    "contact.desc": "Para ejercer sus derechos o plantear una pregunta sobre privacidad, puede escribir a: contact@kasiassur.fr"
  });

  function getStoredLanguage() {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      return SUPPORTED_LANGUAGES.includes(stored) ? stored : DEFAULT_LANGUAGE;
    } catch (error) {
      return DEFAULT_LANGUAGE;
    }
  }

  function storeLanguage(language) {
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch (error) {
      // Ignore storage errors.
    }
  }

  function getPageName() {
    return document.body?.dataset?.page || "index";
  }

  const baselineTranslations = {};

  function ensureBaseline(pageName) {
    if (baselineTranslations[pageName]) {
      return;
    }

    baselineTranslations[pageName] = {};

    const store = baselineTranslations[pageName];

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      store[element.dataset.i18n] = element.textContent;
    });

    document.querySelectorAll("[data-i18n-html]").forEach((element) => {
      store[element.dataset.i18nHtml] = element.innerHTML;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
      store[element.dataset.i18nPlaceholder] = element.getAttribute("placeholder") || "";
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
      store[element.dataset.i18nAriaLabel] = element.getAttribute("aria-label") || "";
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
      store[element.dataset.i18nAlt] = element.alt;
    });

    document.querySelectorAll("[data-i18n-title]").forEach((element) => {
      store[element.dataset.i18nTitle] = element.getAttribute("title") || "";
    });

    if (!store["meta.title"]) {
      store["meta.title"] = document.title;
    }

    const description = document.querySelector('meta[name="description"]');
    if (description && !store["meta.description"]) {
      store["meta.description"] = description.getAttribute("content") || "";
    }

    if (!store["switcher.label"]) {
      store["switcher.label"] = "Sélecteur de langue";
    }
  }

  function translateKey(language, pageName, key) {
    return (
      translations[language]?.[pageName]?.[key] ??
      translations[language]?.common?.[key] ??
      baselineTranslations[pageName]?.[key] ??
      translations[DEFAULT_LANGUAGE]?.common?.[key] ??
      ""
    );
  }

  function formatString(template, values) {
    return String(template).replace(/\{(\w+)\}/g, (_, token) => (values[token] != null ? values[token] : ""));
  }

  let currentLanguage = getStoredLanguage();

  function applyTranslations(language) {
    const pageName = getPageName();
    currentLanguage = SUPPORTED_LANGUAGES.includes(language) ? language : DEFAULT_LANGUAGE;
    document.documentElement.lang = currentLanguage;
    ensureBaseline(pageName);

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      element.textContent = translateKey(currentLanguage, pageName, element.dataset.i18n);
    });

    document.querySelectorAll("[data-i18n-html]").forEach((element) => {
      element.innerHTML = translateKey(currentLanguage, pageName, element.dataset.i18nHtml);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
      element.setAttribute("placeholder", translateKey(currentLanguage, pageName, element.dataset.i18nPlaceholder));
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
      element.setAttribute("aria-label", translateKey(currentLanguage, pageName, element.dataset.i18nAriaLabel));
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
      element.alt = translateKey(currentLanguage, pageName, element.dataset.i18nAlt);
    });

    document.querySelectorAll("[data-i18n-title]").forEach((element) => {
      element.setAttribute("title", translateKey(currentLanguage, pageName, element.dataset.i18nTitle));
    });

    const titleText = translateKey(currentLanguage, pageName, "meta.title");
    if (titleText) {
      document.title = titleText;
    }

    const description = document.querySelector('meta[name="description"]');
    const descriptionText = translateKey(currentLanguage, pageName, "meta.description");
    if (description && descriptionText) {
      description.setAttribute("content", descriptionText);
    }

    document.querySelectorAll("[data-language-switcher]").forEach((switcher) => {
      switcher.setAttribute("aria-label", translateKey(currentLanguage, pageName, "switcher.label"));

      switcher.querySelectorAll("[data-lang]").forEach((button) => {
        const isActive = button.dataset.lang === currentLanguage;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", isActive ? "true" : "false");
      });
    });

    document.dispatchEvent(
      new CustomEvent("kasiassur:languagechange", {
        detail: {
          language: currentLanguage,
          page: pageName
        }
      })
    );
  }

  function setLanguage(language) {
    const nextLanguage = SUPPORTED_LANGUAGES.includes(language) ? language : DEFAULT_LANGUAGE;
    storeLanguage(nextLanguage);
    applyTranslations(nextLanguage);
  }

  function t(key) {
    return translateKey(currentLanguage, getPageName(), key);
  }

  function format(key, values) {
    return formatString(t(key), values || {});
  }

  function initSwitchers() {
    document.querySelectorAll("[data-language-switcher] [data-lang]").forEach((button) => {
      button.addEventListener("click", () => setLanguage(button.dataset.lang));
    });
  }

  window.KASIASSUR_I18N = {
    defaultLanguage: DEFAULT_LANGUAGE,
    supportedLanguages: SUPPORTED_LANGUAGES.slice(),
    getLanguage: () => currentLanguage,
    setLanguage,
    t,
    format
  };

  initSwitchers();
  applyTranslations(currentLanguage);
})();
