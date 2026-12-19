// Brand and contact details, in one place. Every section reads from here,
// so a real email, phone or Instagram only needs changing once.
// Aarohi is a concept brand: these are placeholders.

export const SITE = {
  name: "Aarohi",
  email: "concierge@aarohisarees.com",
  phone: { display: "+91 33 2249 8890", tel: "+913322498890" },
  hours: "Mon to Sat · 10:30 AM to 8:00 PM IST",
  studios: [
    {
      city: "Kolkata",
      name: "Park Street Heritage Court",
      address: "Park Street, Kolkata 700016",
      note: "Flagship · By appointment",
    },
    {
      city: "New Delhi",
      name: "Mehrauli Atelier",
      address: "One Style Mile, Mehrauli, New Delhi 110030",
      note: "Walk-ins & appointments",
    },
  ],
  // Leave empty to hide the icon
  instagram: "",
  pinterest: "",
};

/** A mailto: link to the concierge with a subject and an optional prefilled body. */
export function mailto(subject: string, body?: string) {
  const params = new URLSearchParams({ subject });
  if (body) params.set("body", body);
  // URLSearchParams encodes spaces as "+", which mail apps show literally
  return `mailto:${SITE.email}?${params.toString().replace(/\+/g, "%20")}`;
}
