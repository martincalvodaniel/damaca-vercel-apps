export type CatalogLocale = "es" | "en"

type Documentation = {
  category: string
  introduction: string
  usageTitle: string
  usage: [string, string][]
  api: [string, string][]
}

const es = {
  shell: {
    skip: "Saltar al contenido",
    catalog: "Catálogo",
    foundations: "Fundamentos",
    light: "Activar tema claro",
    dark: "Activar tema oscuro",
    language: "EN · Cambiar a inglés",
    description: "Catálogo de componentes React de Damaca Apps.",
  },
  home: {
    title: "Componentes",
    introduction:
      "Prueba los componentes React de Damaca Apps y copia sus ejemplos.",
    button: "Acciones principales, secundarias y destructivas.",
    textField: "Campos de texto con etiqueta, ayuda y error.",
    comboBox: "Selección de una opción en una lista desplegable.",
    checkbox: "Casilla para activar o desactivar una opción.",
    iconButton: "Acciones con un icono y nombre accesible.",
    collapsible: "Abre y cierra una sección de contenido.",
    codeBlock: "Muestra código que se puede copiar al portapapeles.",
    search: "Buscar componentes",
    clearSearch: "Limpiar búsqueda",
    categories: "Categorías",
    all: "Todas",
    actions: "Acciones",
    forms: "Formularios",
    noResults: "No hay componentes que coincidan con la búsqueda.",
    examples: "Ejemplos",
    subscription: "Prueba un formulario con TextField y Button.",
    foundations:
      "Los tokens tienen el mismo nombre en ambos temas. Cambia el tema para ver sus valores en uso.",
    colors: {
      bg: "Fondo",
      surface: "Superficie",
      text: "Texto",
      action: "Acción",
      danger: "Peligro",
      focus: "Foco",
    },
    typography: "Tipografía",
    spacing: "Espaciado",
    and: "y",
    through: "a",
    increments: "en pasos de 0,25 rem.",
  },
  docs: {
    apiTitle: "API y teclado",
    button: {
      category: "Componentes / Acciones",
      introduction:
        "Ejecuta una acción en la pantalla, como guardar cambios o eliminar un elemento.",
      usageTitle: "Cuándo usarlo",
      usage: [
        ["primary", "La acción principal de la pantalla o del formulario."],
        ["secondary", "Acciones complementarias, como ver detalles."],
        ["danger", "Acciones destructivas, como eliminar un elemento."],
      ],
      api: [
        ["variant", "primary, secondary o danger. Por defecto, primary."],
        ["size", "small o medium. Por defecto, medium."],
        [
          "Props nativas",
          'Incluye disabled, onClick, ref y type. Usa type="submit" para enviar un formulario.',
        ],
        ["Teclado", "Tab muestra el foco y Enter o Espacio activa el botón."],
      ],
    } satisfies Documentation,
    textField: {
      category: "Componentes / Formularios",
      introduction:
        "Recoge texto de una línea con una etiqueta visible y ayuda contextual.",
      usageTitle: "Cómo usarlo",
      usage: [
        [
          "label",
          "Etiqueta visible que identifica el campo y permite enfocarlo al pulsarla.",
        ],
        [
          "description",
          "Ayuda opcional, como el formato esperado o un ejemplo.",
        ],
        [
          "error",
          "Mensaje opcional que explica cómo corregir el valor y marca el campo como inválido.",
        ],
      ],
      api: [
        ["type", "text (por defecto), email, password, search, tel o url."],
        ["size", "small o medium. Por defecto, medium."],
        [
          "Props nativas",
          "Admite name, autoComplete, required, disabled, ref y los modos controlado y no controlado.",
        ],
        [
          "Accesibilidad",
          "Tab muestra el foco. La ayuda y el error se asocian al campo mediante aria-describedby.",
        ],
      ],
    } satisfies Documentation,
    checkbox: {
      category: "Componentes / Formularios",
      introduction: "Activa o desactiva una opción independiente.",
      usageTitle: "Cómo usarlo",
      usage: [
        ["label", "Texto visible y pulsable asociado a la casilla."],
        ["checked", "Valor actual cuando el padre controla la selección."],
        ["disabled", "Impide interactuar con la casilla."],
      ],
      api: [
        [
          "Props nativas",
          "Admite defaultChecked, onChange, name, value y required.",
        ],
        ["Teclado", "Tab enfoca la casilla. Espacio alterna su estado."],
      ],
    } satisfies Documentation,
    comboBox: {
      category: "Componentes / Formularios",
      introduction: "Elige un valor de una lista fija.",
      usageTitle: "Cómo usarlo",
      usage: [
        ["label", "Etiqueta visible y accesible del control."],
        ["options", "Opciones con un valor único y una etiqueta visible."],
        ["value", "Valor seleccionado."],
      ],
      api: [
        ["onValueChange", "Se ejecuta cuando cambia la selección."],
        ["disabled", "Impide abrir el control."],
        ["size", "small o medium. Por defecto, medium."],
        [
          "Teclado",
          "Explora con las flechas, selecciona con Enter o Espacio y cancela con Escape. Escribe para buscar una opción.",
        ],
      ],
    } satisfies Documentation,
    iconButton:
      "Usa IconButton para una acción con un icono reconocible, como el selector de tema. Pasa el icono en icon y el nombre accesible en label.",
    iconButtonGallery: {
      title: "Galería de iconos",
      instructions: "Pulsa un botón para previsualizar su estado activo.",
    },
  },
  preview: {
    title: "Vista previa",
    controls: "Controles de la vista previa",
    variant: "Variante",
    size: "Tamaño",
    medium: "Mediano",
    small: "Pequeño",
    disabled: "Desactivado",
    activationPrompt: "Pulsa el botón para probarlo.",
    activations: "Activaciones",
    variants: {
      primary: { name: "Primario", action: "Guardar cambios" },
      secondary: { name: "Secundario", action: "Ver detalles" },
      danger: { name: "Destructivo", action: "Eliminar elemento" },
    },
    email: "Correo electrónico",
    emailExample: "nombre@ejemplo.com",
    emailHelp: "Usa la dirección donde quieres recibir avisos.",
    showError: "Mostrar error",
  },
  comboBox: {
    label: "Frecuencia",
    daily: "Diaria",
    weekly: "Semanal",
    monthly: "Mensual",
  },
  checkbox: { label: "Recibir avisos" },
  code: {
    show: "Ver código",
    copy: "Copiar código",
    copied: "Código copiado.",
    failed: "Selecciona el código para copiarlo manualmente.",
  },
  subscription: {
    title: "Suscripción a avisos",
    category: "Ejemplos / Formularios",
    introduction: "Usa datos ficticios. El envío se simula en esta página.",
    form: {
      name: "Nombre",
      email: "Correo electrónico",
      emailHelp: "Usa una dirección ficticia, como nombre@ejemplo.com.",
      missingName: "Escribe tu nombre.",
      missingEmail: "Escribe un correo electrónico.",
      invalidEmail: "Escribe un correo válido, como nombre@ejemplo.com.",
      submit: "Suscribirme",
      invalid: "Revisa los campos indicados.",
      success: "Suscripción simulada completada.",
    },
  },
  notFound: { title: "Página no encontrada", home: "Volver al catálogo" },
}

const en: typeof es = {
  shell: {
    skip: "Skip to content",
    catalog: "Catalog",
    foundations: "Foundations",
    light: "Switch to light theme",
    dark: "Switch to dark theme",
    language: "ES · Switch to Spanish",
    description: "React component catalog for Damaca Apps.",
  },
  home: {
    title: "Components",
    introduction:
      "Try the Damaca Apps React components and copy their examples.",
    button: "Primary, secondary, and destructive actions.",
    textField: "Text fields with a label, help, and errors.",
    comboBox: "Pick one option from a dropdown list.",
    checkbox: "A checkbox for turning an option on or off.",
    iconButton: "Actions with an icon and an accessible name.",
    collapsible: "Open and close a section of content.",
    codeBlock: "Display code with a clipboard action.",
    search: "Search components",
    clearSearch: "Clear search",
    categories: "Categories",
    all: "All",
    actions: "Actions",
    forms: "Forms",
    noResults: "No components match your search.",
    examples: "Examples",
    subscription: "Try a form with TextField and Button.",
    foundations:
      "Token names are the same in both themes. Switch themes to see their values in use.",
    colors: {
      bg: "Background",
      surface: "Surface",
      text: "Text",
      action: "Action",
      danger: "Danger",
      focus: "Focus",
    },
    typography: "Typography",
    spacing: "Spacing",
    and: "and",
    through: "to",
    increments: "in 0.25 rem increments.",
  },
  docs: {
    apiTitle: "API and keyboard",
    button: {
      category: "Components / Actions",
      introduction:
        "Run an action on the screen, such as saving changes or deleting an item.",
      usageTitle: "When to use it",
      usage: [
        ["primary", "The primary action on a page or form."],
        ["secondary", "Supporting actions, such as viewing details."],
        ["danger", "Destructive actions, such as deleting an item."],
      ],
      api: [
        ["variant", "primary, secondary, or danger. Defaults to primary."],
        ["size", "small or medium. Defaults to medium."],
        [
          "Native props",
          'Includes disabled, onClick, ref, and type. Use type="submit" to submit a form.',
        ],
        ["Keyboard", "Tab shows focus. Enter or Space activates the button."],
      ],
    },
    textField: {
      category: "Components / Forms",
      introduction:
        "Collect single-line text with a visible label and contextual help.",
      usageTitle: "How to use it",
      usage: [
        [
          "label",
          "A visible label that identifies the field and focuses it when clicked.",
        ],
        [
          "description",
          "Optional help, such as the expected format or an example.",
        ],
        [
          "error",
          "An optional message that explains how to fix the value and marks the field invalid.",
        ],
      ],
      api: [
        ["type", "text (default), email, password, search, tel, or url."],
        ["size", "small or medium. Defaults to medium."],
        [
          "Native props",
          "Supports name, autoComplete, required, disabled, ref, and controlled and uncontrolled modes.",
        ],
        [
          "Accessibility",
          "Tab shows focus. Help and errors are associated with the field through aria-describedby.",
        ],
      ],
    },
    checkbox: {
      category: "Components / Forms",
      introduction: "Turn an independent option on or off.",
      usageTitle: "How to use it",
      usage: [
        ["label", "Visible, clickable text associated with the checkbox."],
        ["checked", "The current value when controlled by the parent."],
        ["disabled", "Prevents interaction with the checkbox."],
      ],
      api: [
        [
          "Native props",
          "Supports defaultChecked, onChange, name, value, and required.",
        ],
        ["Keyboard", "Tab focuses the checkbox. Space toggles it."],
      ],
    },
    comboBox: {
      category: "Components / Forms",
      introduction: "Choose one value from a fixed list.",
      usageTitle: "How to use it",
      usage: [
        ["label", "A visible and accessible label for the control."],
        ["options", "Options with a unique value and a visible label."],
        ["value", "The value currently selected."],
      ],
      api: [
        ["onValueChange", "Called when the selected value changes."],
        ["disabled", "Prevents opening the control."],
        ["size", "small or medium. Defaults to medium."],
        [
          "Keyboard",
          "Use the arrow keys to browse, Enter or Space to select, and Escape to cancel. Type to find an option.",
        ],
      ],
    },
    iconButton:
      "Use IconButton for an action with a recognizable icon, such as the header theme control. Pass the icon in icon and its accessible name in label.",
    iconButtonGallery: {
      title: "Icon gallery",
      instructions: "Press a button to preview its active state.",
    },
  },
  preview: {
    title: "Preview",
    controls: "Preview controls",
    variant: "Variant",
    size: "Size",
    medium: "Medium",
    small: "Small",
    disabled: "Disabled",
    activationPrompt: "Press the button to try it.",
    activations: "Activations",
    variants: {
      primary: { name: "Primary", action: "Save changes" },
      secondary: { name: "Secondary", action: "View details" },
      danger: { name: "Destructive", action: "Delete item" },
    },
    email: "Email address",
    emailExample: "name@example.com",
    emailHelp: "Use the address where you want to receive alerts.",
    showError: "Show error",
  },
  comboBox: {
    label: "Frequency",
    daily: "Daily",
    weekly: "Weekly",
    monthly: "Monthly",
  },
  checkbox: { label: "Receive alerts" },
  code: {
    show: "View code",
    copy: "Copy code",
    copied: "Code copied.",
    failed: "Select the code to copy it manually.",
  },
  subscription: {
    title: "Alert subscription",
    category: "Examples / Forms",
    introduction: "Use sample data. This page simulates submitting the form.",
    form: {
      name: "Name",
      email: "Email address",
      emailHelp: "Use a sample address, such as name@example.com.",
      missingName: "Enter your name.",
      missingEmail: "Enter an email address.",
      invalidEmail: "Enter a valid email address, such as name@example.com.",
      submit: "Subscribe",
      invalid: "Review the highlighted fields.",
      success: "Simulated subscription complete.",
    },
  },
  notFound: { title: "Page not found", home: "Back to the catalog" },
}

export const catalogMessages = { es, en }
