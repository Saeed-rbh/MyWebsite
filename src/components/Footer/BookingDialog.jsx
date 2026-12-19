import React, { lazy, Suspense } from "react";
import ModalDialog from "../ModalDialog";
import ErrorBoundary from "../ErrorBoundary/ErrorBoundary";

const bookingUrl = "https://calendly.com/arabha-yorku/30min";
const Calendar = lazy(() => import("react-calendly").then(mod => ({ default: mod.InlineWidget })));

export default function BookingDialog({ onClose }) {
  // Keep the close button and direct link available even if the embed is blocked.
  return (
    <ModalDialog className="booking-dialog" aria-label="Book a call" onDismiss={onClose}>
      <div className="booking-actions">
        <button type="button" onClick={onClose}>Close</button>
        <a href={bookingUrl} target="_blank" rel="noopener noreferrer">Open in Calendly ↗</a>
      </div>
      <ErrorBoundary fallback={<p role="status">The calendar couldn’t load. Use the Calendly link above to book a call.</p>}>
        <Suspense fallback={<p role="status">Loading calendar…</p>}>
          <Calendar
            url={bookingUrl}
            styles={{ height: "100%", minHeight: 0 }}
            pageSettings={{ backgroundColor: "020201", textColor: "faf9f1", primaryColor: "d49d81" }}
          />
        </Suspense>
      </ErrorBoundary>
    </ModalDialog>
  );
}
