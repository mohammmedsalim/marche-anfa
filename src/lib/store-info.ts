export const storeInfo = {
  name: "Marché Anfa",
  address: {
    line: "8892 Boul Langelier, Saint-Léonard, QC H1P 3C8",
    street: "8892 Boul Langelier",
    city: "Saint-Léonard",
    region: "QC",
    postalCode: "H1P 3C8",
    country: "CA",
  },
  hours: {
    sunday: "10h00 – 20h00",
    weekday: "9h00 – 20h00",
    saturday: "9h00 – 20h00",
  },
  hoursSummary: "Lun – Ven : 9h00 – 20h00 · Sam : 9h00 – 20h00 · Dim : 10h00 – 20h00",
  hoursShort: "Lun–Ven 9h–20h · Sam 9h–20h · Dim 10h–20h",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=8892+Boul+Langelier+Saint-L%C3%A9onard+QC+H1P+3C8&output=embed",
  geo: {
    latitude: 45.5897,
    longitude: -73.5949,
  },
} as const;
