import type { ReactNode } from "react"
import type { CatalogLocale } from "@/config/catalog-messages"

type LocalizedLabel = Record<CatalogLocale, string>

export type IconButtonGalleryGroup = {
  number: number
  label: LocalizedLabel
  variants: ReadonlyArray<{
    position: number
    label?: LocalizedLabel
    icon: ReactNode
  }>
}

function outlineIcon(path: string, strokeWidth = 1.75) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={path} />
    </svg>
  )
}

export const iconButtonGalleryGroups: readonly IconButtonGalleryGroup[] = [
  {
    number: 1,
    label: { es: "Cambiar tema claro u oscuro", en: "Switch theme" },
    variants: [
      {
        position: 1,
        label: { es: "Activar tema oscuro", en: "Switch to dark theme" },
        icon: "☾",
      },
      {
        position: 2,
        label: { es: "Activar tema claro", en: "Switch to light theme" },
        icon: "☀︎",
      },
    ],
  },
  {
    number: 2,
    label: { es: "Crear o añadir", en: "Create or add" },
    variants: [
      {
        position: 5,
        icon: outlineIcon("M12 5v14M5 12h14", 2),
      },
    ],
  },
  {
    number: 3,
    label: {
      es: "Aumentar o reducir un valor",
      en: "Increase or decrease a value",
    },
    variants: [
      {
        position: 1,
        label: { es: "Aumentar valor", en: "Increase value" },
        icon: "+",
      },
      {
        position: 2,
        label: { es: "Reducir valor", en: "Decrease value" },
        icon: "−",
      },
    ],
  },
  {
    number: 4,
    label: {
      es: "Guardar, aplicar o confirmar",
      en: "Save, apply, or confirm",
    },
    variants: [{ position: 5, icon: "✓" }],
  },
  {
    number: 5,
    label: { es: "Guardar una entrada de la bóveda", en: "Save a vault entry" },
    variants: [
      {
        position: 1,
        icon: outlineIcon("M4 4h13l3 3v13H4zM8 4v6h8V4M8 20v-6h8v6"),
      },
    ],
  },
  {
    number: 6,
    label: { es: "Cancelar o descartar", en: "Cancel or discard" },
    variants: [{ position: 1, icon: "×" }],
  },
  {
    number: 7,
    label: {
      es: "Cerrar diálogo, menú o aviso",
      en: "Close a dialog, menu, or alert",
    },
    variants: [{ position: 4, icon: "✕" }],
  },
  {
    number: 8,
    label: { es: "Limpiar búsqueda o filtros", en: "Clear search or filters" },
    variants: [
      {
        position: 2,
        icon: outlineIcon("M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13m-8 3v7m4-7v7"),
      },
    ],
  },
  {
    number: 9,
    label: { es: "Quitar un elemento con aspa", en: "Remove an item" },
    variants: [{ position: 1, icon: "×" }],
  },
  {
    number: 10,
    label: { es: "Editar", en: "Edit" },
    variants: [
      {
        position: 1,
        icon: outlineIcon(
          "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z",
          2
        ),
      },
    ],
  },
  {
    number: 11,
    label: { es: "Eliminar con papelera", en: "Delete" },
    variants: [
      {
        position: 1,
        icon: outlineIcon(
          "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M1 7h22M9 7V4a2 2 0 012-2h2a2 2 0 012 2v3",
          2
        ),
      },
    ],
  },
  {
    number: 12,
    label: { es: "Duplicar", en: "Duplicate" },
    variants: [
      {
        position: 1,
        icon: (
          <svg
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <rect
              x="8"
              y="8"
              width="12"
              height="12"
              rx="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"
            />
          </svg>
        ),
      },
    ],
  },
  {
    number: 13,
    label: { es: "Copiar al portapapeles", en: "Copy to clipboard" },
    variants: [
      {
        position: 3,
        icon: outlineIcon("M8 8h12v12H8V8ZM4 16V4h12"),
      },
    ],
  },
  {
    number: 14,
    label: { es: "Pegar desde el portapapeles", en: "Paste from clipboard" },
    variants: [
      {
        position: 1,
        icon: outlineIcon("M9 5H6v15h12V5h-3M9 4h6v4H9zM9 12h6m-6 4h6"),
      },
    ],
  },
  {
    number: 15,
    label: { es: "Continuar o desbloquear", en: "Continue or unlock" },
    variants: [
      {
        position: 1,
        icon: outlineIcon("M4 12h15m-6-6 6 6-6 6"),
      },
    ],
  },
  {
    number: 16,
    label: { es: "Volver", en: "Go back" },
    variants: [
      {
        position: 1,
        icon: outlineIcon("m12 19-7-7 7-7M5 12h14"),
      },
    ],
  },
  {
    number: 17,
    label: {
      es: "Cambiar de periodo o registro",
      en: "Change period or record",
    },
    variants: [
      { position: 1, label: { es: "Anterior", en: "Previous" }, icon: "←" },
      { position: 2, label: { es: "Siguiente", en: "Next" }, icon: "→" },
    ],
  },
  {
    number: 18,
    label: { es: "Ir al periodo actual", en: "Go to current period" },
    variants: [
      {
        position: 1,
        icon: (
          <svg
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" strokeWidth="2" />
            <path strokeLinecap="round" strokeWidth="2" d="M16 2v4M8 2v4" />
            <path strokeLinecap="round" strokeWidth="2" d="M3 10h18" />
            <rect
              x="10"
              y="14"
              width="4"
              height="4"
              rx="0.5"
              fill="currentColor"
              strokeWidth="0"
            />
          </svg>
        ),
      },
    ],
  },
  {
    number: 19,
    label: { es: "Abrir menú de navegación", en: "Open navigation menu" },
    variants: [
      {
        position: 1,
        icon: outlineIcon("M4 6h16M4 12h16M4 18h16", 2),
      },
    ],
  },
  {
    number: 20,
    label: { es: "Cambiar a vista de miembro", en: "Switch to member view" },
    variants: [
      {
        position: 1,
        icon: (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        ),
      },
    ],
  },
  {
    number: 21,
    label: { es: "Buscar", en: "Search" },
    variants: [
      {
        position: 1,
        icon: outlineIcon(
          "M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0Zm-1.8 4.2L20 20"
        ),
      },
    ],
  },
  {
    number: 22,
    label: { es: "Abrir filtros y orden", en: "Open filters and sorting" },
    variants: [
      {
        position: 1,
        icon: outlineIcon("M4 7h16M7 12h10m-7 5h4"),
      },
    ],
  },
  {
    number: 23,
    label: {
      es: "Mostrar todos los lugares de compra",
      en: "Show all shopping locations",
    },
    variants: [{ position: 1, icon: "*" }],
  },
  {
    number: 24,
    label: { es: "Abrir la fuente original", en: "Open original source" },
    variants: [
      {
        position: 1,
        icon: outlineIcon("M13 5h6v6m0-6-9 9m7-1v6H5V7h6"),
      },
    ],
  },
  {
    number: 25,
    label: { es: "Descargar Markdown", en: "Download Markdown" },
    variants: [
      {
        position: 1,
        icon: outlineIcon("M3 6h18v12H3V6Zm3 9V9l3 3 3-3v6m4-6v6m-2-2 2 2 2-2"),
      },
    ],
  },
  {
    number: 26,
    label: { es: "Descargar JSON", en: "Download JSON" },
    variants: [
      {
        position: 1,
        icon: outlineIcon("M9 4H7v4l-2 4 2 4v4h2m6-16h2v4l2 4-2 4v4h-2"),
      },
    ],
  },
  {
    number: 27,
    label: { es: "Abrir PDF", en: "Open PDF" },
    variants: [
      {
        position: 1,
        icon: (
          <svg
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M7 3h7l5 5v13H7V3z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M14 3v5h5M10 13h6M10 17h6"
            />
          </svg>
        ),
      },
    ],
  },
  {
    number: 28,
    label: { es: "Marcar o quitar favorito", en: "Toggle favorite" },
    variants: [
      {
        position: 1,
        label: { es: "Marcar como favorito", en: "Add to favorites" },
        icon: outlineIcon(
          "m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z"
        ),
      },
      {
        position: 2,
        label: { es: "Quitar de favoritos", en: "Remove from favorites" },
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path
              d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z"
              fill="currentColor"
            />
          </svg>
        ),
      },
    ],
  },
  {
    number: 29,
    label: { es: "Cambiar estado de lectura", en: "Change reading status" },
    variants: [
      {
        position: 1,
        label: { es: "Pendiente de lectura", en: "Unread" },
        icon: outlineIcon("M6 5h12v14l-6-4-6 4V5Z"),
      },
      {
        position: 2,
        label: { es: "Leyendo", en: "Reading" },
        icon: outlineIcon(
          "M4 5h6a2 2 0 0 1 2 2v13a3 3 0 0 0-3-3H4V5Zm16 0h-6a2 2 0 0 0-2 2v13a3 3 0 0 1 3-3h5V5Z"
        ),
      },
      {
        position: 3,
        label: { es: "Leído", en: "Read" },
        icon: outlineIcon("M6 4h12v16H6zM9 8h6m-6 4h6m-6 4h4"),
      },
    ],
  },
  {
    number: 30,
    label: {
      es: "Abrir ChatGPT o copiar y abrir",
      en: "Open ChatGPT or copy and open",
    },
    variants: [
      {
        position: 1,
        label: { es: "Abrir ChatGPT", en: "Open ChatGPT" },
        icon: <span className="icon-gallery-chatgpt-mark" />,
      },
      {
        position: 2,
        label: { es: "Copiar y abrir ChatGPT", en: "Copy and open ChatGPT" },
        icon: (
          <span className="icon-gallery-chatgpt">
            <span className="icon-gallery-chatgpt-mark" />
            <span className="icon-gallery-chatgpt-copy">
              {outlineIcon("M8 8h12v12H8V8ZM4 16V4h12")}
            </span>
          </span>
        ),
      },
    ],
  },
  {
    number: 31,
    label: { es: "Actualizar datos", en: "Refresh data" },
    variants: [
      {
        position: 2,
        icon: (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M21 12a9 9 0 1 1-2.64-6.36" />
            <path d="M21 3v6h-6" />
          </svg>
        ),
      },
    ],
  },
  {
    number: 32,
    label: { es: "Bloquear la bóveda", en: "Lock vault" },
    variants: [
      {
        position: 1,
        icon: outlineIcon("M7 10V7a5 5 0 0 1 10 0v3M5 10h14v11H5zM12 14v3"),
      },
    ],
  },
  {
    number: 33,
    label: { es: "Aprobar o conceder acceso", en: "Approve or grant access" },
    variants: [
      {
        position: 1,
        icon: outlineIcon("m5 12 4 4L19 6"),
      },
    ],
  },
  {
    number: 34,
    label: { es: "Rechazar o revocar acceso", en: "Reject or revoke access" },
    variants: [
      {
        position: 1,
        icon: outlineIcon("m6 6 12 12M18 6 6 18"),
      },
    ],
  },
  {
    number: 35,
    label: { es: "Mostrar u ocultar contraseña", en: "Show or hide password" },
    variants: [
      {
        position: 1,
        label: { es: "Mostrar contraseña", en: "Show password" },
        icon: outlineIcon(
          "M2 12s4-7.5 10-7.5S22 12 22 12s-4 7.5-10 7.5S2 12 2 12Zm13 0a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z"
        ),
      },
      {
        position: 2,
        label: { es: "Ocultar contraseña", en: "Hide password" },
        icon: outlineIcon(
          "m3 3 18 18M10 10a3 3 0 0 0 4 4M9 5a9 9 0 0 1 3-.5c6 0 10 7.5 10 7.5a19 19 0 0 1-3 4M6 6C3 8 2 12 2 12s4 7.5 10 7.5a10 10 0 0 0 5-1.5"
        ),
      },
    ],
  },
  {
    number: 36,
    label: { es: "Generar contraseña", en: "Generate password" },
    variants: [
      {
        position: 1,
        icon: outlineIcon(
          "m9 11 8-8 4 4-8 8m-4-4 4 4-6 6-4-4 6-6M5 3v4M3 5h4m13 9v4m-2-2h4"
        ),
      },
    ],
  },
  {
    number: 37,
    label: {
      es: "Marcar completado o pendiente",
      en: "Mark complete or pending",
    },
    variants: [
      {
        position: 1,
        label: { es: "Tarea completada", en: "Completed task" },
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="18" height="18" rx="3" />
            <path d="m7 12 3 3 7-7" />
          </svg>
        ),
      },
      {
        position: 2,
        label: { es: "Evento completado", en: "Completed event" },
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="m7 12 3 3 7-7" />
          </svg>
        ),
      },
      {
        position: 3,
        label: { es: "Cita completada", en: "Completed appointment" },
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M3 9h18M7 3v4M17 3v4" />
            <path d="m7 15 3 3 7-6" />
          </svg>
        ),
      },
      {
        position: 4,
        label: { es: "Nota completada", en: "Completed note" },
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 3h10l4 4v14H5zM15 3v4h4" />
            <path d="m7 12 3 3 7-7" />
          </svg>
        ),
      },
      {
        position: 5,
        label: {
          es: "Marcar tarea como completada",
          en: "Mark task as complete",
        },
        icon: outlineIcon("m5 12 4 4L19 6"),
      },
      {
        position: 6,
        label: {
          es: "Marcar tarea como pendiente",
          en: "Mark task as pending",
        },
        icon: outlineIcon("M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z"),
      },
      {
        position: 7,
        label: { es: "Marcar compra", en: "Mark item as purchased" },
        icon: "✓",
      },
    ],
  },
  {
    number: 38,
    label: { es: "Programar o reprogramar", en: "Schedule or reschedule" },
    variants: [
      {
        position: 1,
        label: { es: "Programar tarea", en: "Schedule task" },
        icon: outlineIcon(
          "M7 3v4m10-4v4M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm3 8h3v3H8v-3Z"
        ),
      },
      {
        position: 2,
        label: { es: "Reprogramar tarea", en: "Reschedule task" },
        icon: outlineIcon("M4 7h15m-4-4 4 4-4 4M20 17H5m4-4-4 4 4 4"),
      },
    ],
  },
  {
    number: 39,
    label: { es: "Registrar ejecución", en: "Record completion" },
    variants: [
      {
        position: 1,
        icon: outlineIcon("m7 12 3 3 7-7M21 12a9 9 0 1 1-5-8"),
      },
    ],
  },
  {
    number: 40,
    label: { es: "Ver histórico", en: "View history" },
    variants: [
      {
        position: 1,
        icon: outlineIcon("M12 7v5l3 2M21 12a9 9 0 1 1-9-9 9 9 0 0 1 9 9Z"),
      },
    ],
  },
  {
    number: 41,
    label: {
      es: "Archivar o restaurar tarea",
      en: "Archive or restore a task",
    },
    variants: [
      {
        position: 1,
        label: { es: "Archivar tarea", en: "Archive task" },
        icon: outlineIcon("M4 8h16v12H4V8ZM3 4h18v4H3V4Zm6 8h6"),
      },
      {
        position: 2,
        label: { es: "Restaurar tarea", en: "Restore task" },
        icon: outlineIcon("M20 12a8 8 0 1 1-2.34-5.66M20 4v6h-6"),
      },
    ],
  },
  {
    number: 42,
    label: {
      es: "Ver tareas activas o archivadas",
      en: "Show active or archived tasks",
    },
    variants: [
      {
        position: 1,
        label: { es: "Ver tareas activas", en: "Show active tasks" },
        icon: outlineIcon("m4 6 2 2 3-4m3 2h8M4 14l2 2 3-4m3 2h8M4 21h16"),
      },
      {
        position: 2,
        label: { es: "Ver tareas archivadas", en: "Show archived tasks" },
        icon: outlineIcon("M4 8h16v12H4V8ZM3 4h18v4H3V4Zm6 8h6"),
      },
    ],
  },
  {
    number: 43,
    label: { es: "Generar pago en efectivo", en: "Generate a cash payment" },
    variants: [
      {
        position: 1,
        icon: (
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <rect x="1.5" y="3" width="13" height="10" rx="2" />
            <circle cx="8" cy="8" r="1.8" />
            <path d="M4 5.2h.2M11.8 10.8H12" />
          </svg>
        ),
      },
    ],
  },
  {
    number: 44,
    label: { es: "Generar pago con tarjeta", en: "Generate a card payment" },
    variants: [
      {
        position: 1,
        icon: (
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <rect x="1.5" y="3" width="13" height="10" rx="2" />
            <path d="M1.5 6.3h13" />
            <path d="M4 10h3.2" />
          </svg>
        ),
      },
    ],
  },
  {
    number: 45,
    label: {
      es: "Generar transferencia bancaria",
      en: "Generate a bank transfer",
    },
    variants: [
      {
        position: 1,
        icon: (
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M2 5.5h9" />
            <path d="M9 3.5l2 2-2 2" />
            <path d="M14 10.5H5" />
            <path d="M7 8.5l-2 2 2 2" />
          </svg>
        ),
      },
    ],
  },
  {
    number: 46,
    label: { es: "Abrir pago generado", en: "Open generated payment" },
    variants: [{ position: 1, icon: "€ ✓" }],
  },
  {
    number: 47,
    label: {
      es: "Filtrar por factura o recibo",
      en: "Filter by invoice or receipt",
    },
    variants: [
      {
        position: 1,
        label: { es: "Filtrar por factura", en: "Filter by invoice" },
        icon: (
          <svg
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M7 2h7l5 5v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M14 2v5h5"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 12h6M9 16h6"
            />
          </svg>
        ),
      },
      {
        position: 2,
        label: { es: "Filtrar por recibo", en: "Filter by receipt" },
        icon: (
          <svg
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M7 3h10v17l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5-2 1.5V5a2 2 0 0 1 2-2z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 9h6M9 12h6M9 15h4"
            />
          </svg>
        ),
      },
    ],
  },
  {
    number: 48,
    label: { es: "Reordenar con arrastre", en: "Drag to reorder" },
    variants: [{ position: 1, icon: "⠿" }],
  },
  {
    number: 49,
    label: { es: "Subir o bajar bloque", en: "Move block up or down" },
    variants: [
      {
        position: 1,
        label: { es: "Subir bloque", en: "Move block up" },
        icon: outlineIcon("m6 15 6-6 6 6"),
      },
      {
        position: 2,
        label: { es: "Bajar bloque", en: "Move block down" },
        icon: outlineIcon("m6 9 6 6 6-6"),
      },
    ],
  },
  {
    number: 50,
    label: { es: "Activar o pausar música", en: "Play or pause music" },
    variants: [
      {
        position: 1,
        label: { es: "Pausar música", en: "Pause music" },
        icon: (
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path
              d="M9 18V5l12-2v13"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="6" cy="18" r="2.7" fill="currentColor" />
            <circle cx="18" cy="16" r="2.7" fill="currentColor" />
          </svg>
        ),
      },
      {
        position: 2,
        label: { es: "Activar música", en: "Play music" },
        icon: (
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path
              d="M9 18V5l12-2v13"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="6" cy="18" r="2.7" fill="currentColor" />
            <circle cx="18" cy="16" r="2.7" fill="currentColor" />
            <path
              d="M4 4 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        ),
      },
    ],
  },
  {
    number: 51,
    label: { es: "Activar micrófono", en: "Activate microphone" },
    variants: [{ position: 1, icon: "🎙" }],
  },
  {
    number: 52,
    label: {
      es: "Aplicar una nota a varias categorías",
      en: "Apply one score to multiple categories",
    },
    variants: [{ position: 1, icon: "?" }],
  },
]
