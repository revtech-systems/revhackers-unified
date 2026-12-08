/**
 * src/components/shared/GhlBookingEmbed.tsx
 *
 * GHL native booking/calendar embed component.
 * Loads the booking calendar iframe from api.leadconnectorhq.com.
 *
 * Pattern: https://github.com/usefunnels/usefunnels/blob/main/components/booking/BookingCard.tsx
 *
 * Props:
 *   - calendarId: GHL calendar ID (get from GHL › Calendars › [calendar name])
 *   - title: accessibility title (default "Agendar")
 *   - params: query string params to pass (utm_campaign, etc.)
 *   - minHeight: iframe min-height in px (default 650)
 *
 * Sizing note: the widget renders two steps (calendar, then form). The form
 * step needs ~850px on desktop and ~900px on mobile (measured 2026-12), so
 * embeds sized below that cut the "Agendar reunião" button (scrolling="no").
 * Use minHeight >= 920 for placements that reach the form step.
 */

import { useEffect, useMemo, useRef } from 'react';
import { GHL_EMBED_BASE } from '@/config/ghl';
import { getPersistedUtmParams } from '@/utils/utm';
import { pushOnce } from '@/utils/dataLayer';

export interface GhlBookingEmbedProps {
  calendarId: string;
  title?: string;
  params?: Record<string, string>;
  minHeight?: number;
}

export function GhlBookingEmbed({
  calendarId,
  title = 'Agendar',
  params = {},
  minHeight = 650,
}: GhlBookingEmbedProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // O widget avisa o agendamento confirmado via postMessage ["msgsndr-booking-complete", {...}].
  useEffect(() => {
    const allowedOrigin = new URL(GHL_EMBED_BASE).origin;
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== allowedOrigin) return;
      if (event.source !== iframeRef.current?.contentWindow) return;
      if (Array.isArray(event.data) && event.data[0] === 'msgsndr-booking-complete') {
        pushOnce(`booking_confirmed:${calendarId}`, {
          event: 'booking_confirmed',
          calendar_id: calendarId,
          page_path: window.location.pathname,
        });
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [calendarId]);

  // Build the iframe src with UTM and custom params
  const iframeSrc = useMemo(() => {
    if (!calendarId) return '';

    const utmParams = getPersistedUtmParams();
    const allParams = new URLSearchParams({
      ...utmParams,
      ...params,
    });

    return `${GHL_EMBED_BASE}/widget/booking/${calendarId}?${allParams.toString()}`;
  }, [calendarId, params]);

  if (!calendarId) {
    console.error('[GhlBookingEmbed] calendarId is missing. Calendar will not render.');
    return null;
  }

  return (
    <iframe
      ref={iframeRef}
      id={`${calendarId}_embed`}
      src={iframeSrc}
      title={title}
      scrolling="no"
      style={{
        width: '100%',
        border: 'none',
        overflow: 'hidden',
        minHeight: `${minHeight}px`,
      }}
    />
  );
}
