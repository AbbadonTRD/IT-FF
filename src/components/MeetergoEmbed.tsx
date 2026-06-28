import React from "react";

/**
 * meetergo scheduler embed.
 *
 * Replace MEETERGO_BOOKING_URL with your real booking link — either your
 * self-hosted meetergo instance or your meetergo SaaS booking page
 * (e.g. "https://my.meetergo.com/your-team/beratung").
 *
 * Until a real URL is set, a placeholder notice is shown instead of the iframe.
 */
const MEETERGO_BOOKING_URL = ""; // TODO: set your meetergo booking URL

const MeetergoEmbed = () => {
  if (!MEETERGO_BOOKING_URL) {
    return (
      <div className="max-w-3xl mx-auto glassmorphism p-8 md:p-12 text-center">
        <h3 className="text-xl font-medium text-foreground mb-3">
          Online-Terminbuchung wird eingerichtet
        </h3>
        <p className="text-muted-foreground mb-6">
          Unser Buchungskalender wird gerade angebunden. In der Zwischenzeit
          erreichen Sie uns direkt — wir vereinbaren Ihren Termin gerne persönlich.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="tel:+41527205670"
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-colors"
          >
            +41 52 720 56 70
          </a>
          <a
            href="mailto:support@it-frauenfeld.ch"
            className="bg-transparent border border-blue-600 text-blue-600 dark:text-blue-400 hover:bg-blue-500/10 font-medium py-3 px-8 rounded-lg transition-colors"
          >
            support@it-frauenfeld.ch
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <iframe
        src={MEETERGO_BOOKING_URL}
        title="Termin buchen"
        className="w-full rounded-lg border border-blue-500/20 shadow-lg"
        style={{ height: "720px" }}
        loading="lazy"
        allow="camera; microphone; fullscreen"
      />
    </div>
  );
};

export default MeetergoEmbed;
