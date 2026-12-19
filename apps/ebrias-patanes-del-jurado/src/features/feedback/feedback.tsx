"use client"

import { IconButton } from "@damaca/ui/icon-button"
import {
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react"
import { notifyAction, type useConfirmation } from "./actions-client"

export function Confirmation({
  controls,
  title,
  children,
}: {
  controls: ReturnType<typeof useConfirmation>
  title: string
  children: ReactNode
}) {
  const titleId = useId()
  return (
    <dialog
      ref={controls.dialog}
      className="action-confirmation"
      aria-labelledby={titleId}
    >
      <header>
        <h2 id={titleId}>{title}</h2>
        <IconButton
          type="button"
          className="action-cancel"
          onClick={controls.cancel}
          label="Cancelar"
          icon="×"
        />
        <IconButton
          type="button"
          className="action-accept"
          onClick={controls.accept}
          label="Confirmar"
          icon="✓"
        />
      </header>
      <div className="action-confirmation-copy">{children}</div>
    </dialog>
  )
}

export function ActionFeedback({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (children) notifyAction(children)
  }, [children])
  return null
}

export function ActionPopup() {
  const [message, setMessage] = useState<ReactNode>(null)
  const popup = useRef<HTMLDivElement>(null)
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const dismiss = useCallback(() => {
    clearTimeout(timeout.current)
    popup.current?.hidePopover()
    setMessage(null)
  }, [])
  useEffect(() => {
    function onFeedback(event: Event) {
      setMessage((event as CustomEvent<ReactNode>).detail)
      popup.current?.showPopover()
      clearTimeout(timeout.current)
      timeout.current = setTimeout(dismiss, 5000)
    }
    window.addEventListener("ebrias-action-feedback", onFeedback)
    return () => {
      clearTimeout(timeout.current)
      window.removeEventListener("ebrias-action-feedback", onFeedback)
    }
  }, [dismiss])
  return (
    <div ref={popup} popover="manual" className="action-popup">
      <div role="status">{message}</div>
      <IconButton
        type="button"
        className="action-cancel"
        onClick={dismiss}
        label="Cerrar aviso"
        icon="×"
      />
    </div>
  )
}

export function DialogActions({
  formId,
  cancel,
  pending,
}: {
  formId?: string
  cancel: () => void
  pending: boolean
}) {
  return (
    <>
      <IconButton
        type="button"
        className="action-cancel"
        onClick={cancel}
        label="Cancelar"
        icon="×"
      />
      <IconButton
        type="submit"
        form={formId}
        className="action-accept"
        disabled={pending}
        label="Confirmar"
        icon="✓"
      />
    </>
  )
}
