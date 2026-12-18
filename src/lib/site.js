export const BUSINESS = {
  name: "LA INTERIOR & CARPENTRY WORKS",
  owner: "Anand",
  phoneDisplay: "+91 97900 06649",
  phoneRaw: "+919790006649",
  waNumber: "919790006649",
  address:
    "272, 2nd Cross, Malai, Shanmuga Nagar, UKT, Tiruchirappalli, Tamil Nadu 620102",
  city: "Tiruchirappalli, Tamil Nadu",
  rating: "4.9",
  reviewCount: 17,
};

export const waLink = (text) =>
  `https://wa.me/${BUSINESS.waNumber}?text=${encodeURIComponent(text)}`;

export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(
  BUSINESS.address
)}&output=embed`;

export const mapsDirections = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  BUSINESS.address
)}`;

export const DEFAULT_WA_MESSAGE = `Hello ${BUSINESS.owner}, I'd like to discuss a project with LA Interior & Carpentry Works.`;
