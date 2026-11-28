// Duke Tennis Seasonal Events Configuration
// Centralized config to manage event lifecycle, pricing, details, and auto-expiry.

export const festivalConfig = {
  id: "december-festival",
  slug: "december-festival",
  name: "DUKE TENNIS FESTIVAL 2026",
  title: "DUKE TENNIS FESTIVAL 2026 – The Biggest Tennis Carnival Party",
  subtitle: "The Biggest Tennis Carnival Party",
  tagline: "Where Tennis Meets The Dance Floor",
  dates: "19th December 2026",
  startDate: "2026-12-19",
  endDate: "2026-12-19",
  startTime: "5:00 PM",
  scheduleOverview: "19th December 2026 • 5PM TYD",
  dressCode: "Dress to party but Promote Tennis",
  rate: "GHC 250.00",
  ticketUrl: process.env.REACT_APP_FESTIVAL_TICKET_URL || "https://duke-tennis-tickets.ziemwellu.workers.dev/e/festival-2026?src=web",

  // Set to true to force active, false to force disabled/expired, or null to auto-expire based on endDate
  forceActive: null,

  location: "Rolider Sports Complex, Accra, Ghana",
  venue: "Rolider Sports Complex",

  // Payment & Contact Info
  momo: {
    number: "0530051334",
    name: "George Nyarkoh / DUKETENNIS",
    network: "MTN Mobile Money",
    instructions: "Send payment with your Full Name + Festival 2026 as the reference, then share screenshot for instant confirmation."
  },
  contact: {
    phone: "0558315717",
    formattedPhone: "+233 55 831 5717",
    whatsappLink: "https://wa.me/233558315717"
  },

  // Festival Ticket Pass
  packages: [
    {
      id: "festival-pass",
      name: "Festival Ticket",
      price: 250,
      currency: "GHC",
      badge: "All-Access Pass",
      colorTheme: "volt",
      popular: true,
      period: "19th Dec • 5PM TYD",
      includes: [
        "Full entry to Duke Tennis Festival 2026",
        "Date & Time: 19th December 2026 • 5:00 PM TYD",
        "Venue: Rolider Sports Complex, Accra, Ghana",
        "Tennis Carnival & Party Night access",
        "Music, Food & Drinks",
        "Dress Code: Dress to party but Promote Tennis"
      ]
    }
  ]
};

/**
 * Checks whether the festival is currently active.
 * Automatically marks as inactive after the event ends,
 * or allows manual override via festivalConfig.forceActive.
 */
export const isFestivalActive = () => {
  if (typeof festivalConfig.forceActive === "boolean") {
    return festivalConfig.forceActive;
  }
  const now = new Date();
  const expiryDate = new Date(`${festivalConfig.endDate}T23:59:59`);
  return now <= expiryDate;
};
