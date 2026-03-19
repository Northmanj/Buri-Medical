export const business = {
  name: "Buri Medical and Laboratory Supplies",
  shortName: "Buri Medical Supplies",
  addressLines: ["Charles Rubia Street", "Kibugi House", "Nairobi, Kenya"],
  phoneDisplay: "0703931346",
  phoneE164Kenya: "254703931346",
  email: "burisupplies@gmail.com",
  workingHours: [
    { days: "Monday – Friday", hours: "9:00 AM – 5:00 PM" },
    { days: "Saturday", hours: "9:00 AM – 2:00 PM" },
  ],
} as const;

export function getWhatsAppCheckoutUrl(message: string) {
  const base = `https://wa.me/${business.phoneE164Kenya}`;
  const encoded = encodeURIComponent(message);
  return `${base}?text=${encoded}`;
}

