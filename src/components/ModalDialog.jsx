import React, { useLayoutEffect, useRef } from "react";

export default function ModalDialog({ onDismiss, children, ...props }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const dialog = ref.current;
    // The top layer makes the background inert and restores focus on close.
    dialog.showModal();
    dialog.querySelector("[data-initial-focus]")?.focus({ preventScroll: true });
    return () => dialog.close();
  }, []);

  // Keep Tab inside the dialog even when the browser would select its address bar.
  function wrapFocus(event) {
    if (event.key !== "Tab" || event.defaultPrevented) return;
    const controls = Array.from(ref.current.querySelectorAll(
      'button, a[href], input, select, textarea, iframe, [tabindex="0"]'
    )).filter(el => el.tabIndex >= 0 && !el.matches(":disabled") && el.getClientRects().length);
    // WebKit can skip buttons by default, even between the two ends of a dialog.
    if (!controls.length) return;
    const current = controls.indexOf(document.activeElement);
    const next = event.shiftKey
      ? (current <= 0 ? controls.length - 1 : current - 1)
      : (current + 1) % controls.length;
    event.preventDefault();
    controls[next].focus();
  }

  return (
    <dialog
      {...props}
      ref={ref}
      onKeyDown={wrapFocus}
      onCancel={event => {
        event.preventDefault();
        onDismiss();
      }}
      onClick={event => {
        if (event.target === event.currentTarget) onDismiss();
      }}
    >
      {children}
    </dialog>
  );
}
