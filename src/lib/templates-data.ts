import type { InvitationTheme, TemplateId, TemplateMetadata } from "@/types/invitation";

export const THEME_PRESETS: Array<{ name: string; theme: InvitationTheme }> = [
  {
    name: "Emerald & Gold",
    theme: {
      primary: "#064E3B",
      secondary: "#022C22",
      accent: "#D4AF37",
      cardBg: "#ECFDF5",
    },
  },
  {
    name: "Royal Cobalt & Gold",
    theme: {
      primary: "#1E3A8A",
      secondary: "#0F172A",
      accent: "#F59E0B",
      cardBg: "#EFF6FF",
    },
  },
  {
    name: "Ivory & Rose Gold",
    theme: {
      primary: "#881337",
      secondary: "#4C0519",
      accent: "#E11D48",
      cardBg: "#FFFBF5",
    },
  },
  {
    name: "Midnight Champagne",
    theme: {
      primary: "#0F172A",
      secondary: "#020617",
      accent: "#EAB308",
      cardBg: "#1E293B",
    },
  },
  {
    name: "Pastel Blush Peony",
    theme: {
      primary: "#F4C2C2",
      secondary: "#9D5C63",
      accent: "#C08497",
      cardBg: "#FFF5F7",
    },
  },
  {
    name: "Pastel Sage & Buttercream",
    theme: {
      primary: "#CFE1B9",
      secondary: "#4F6F52",
      accent: "#B69121",
      cardBg: "#F7FAF2",
    },
  },
  {
    name: "Pastel Lavender Mist",
    theme: {
      primary: "#DCD6F7",
      secondary: "#5B4B8A",
      accent: "#A68DAD",
      cardBg: "#F8F6FF",
    },
  },
  {
    name: "Pastel Powder Blue",
    theme: {
      primary: "#CBE4F9",
      secondary: "#3B6998",
      accent: "#D4A373",
      cardBg: "#F4FAFF",
    },
  },
];

export const TEMPLATE_CATALOG: Record<TemplateId, TemplateMetadata> = {
  "emerald-gatefold": {
    id: "emerald-gatefold",
    slug: "emerald-gatefold",
    name: "Emerald Filigree Gatefold",
    category: "Engagement",
    badge: "3D Gatefold",
    description:
      "Realistic 3D Emerald & Gold filigree gatefold doors with draggable gold satin bow & embossed wax seal, 3D flippable hero card, claymorphic cards, flip-cube countdown, and Scratch-Off Wish Card.",
    price: 1499,
    previewImage: "/previews/emerald-gatefold.svg",
    defaultData: {
      title: "Aarav & Ananya",
      hosts: "Together with their families, Mr. & Mrs. Sharma and Mr. & Mrs. Kapoor",
      monogram: "AA",
      wording:
        "Joyfully invite you to celebrate the beginning of forever as we exchange rings and promises under the stars.",
      start: "2026-12-28T18:30:00",
      date: "December 28, 2026",
      day: "Monday",
      time: "6:30 PM Onwards",
      venue: "The Taj Lake Palace Courtyard",
      address: "Pichola Lake, Udaipur, Rajasthan 313001",
      story:
        "What began as a chance conversation over monsoon coffee in Mumbai turned into five years of adventures, laughter, and building a home in each other's hearts.",
      coupleImages: [
        "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
      ],
      schedule: [
        {
          id: "s1",
          time: "6:30 PM",
          title: "Welcome & High Tea",
          location: "Lotus Pavilion",
          description: "Live acoustic sitar & artisanal refreshments",
        },
        {
          id: "s2",
          time: "7:45 PM",
          title: "Ring Ceremony",
          location: "Grand Marble Courtyard",
          description: "Exchange of vows & rings beneath the floral canopy",
        },
        {
          id: "s3",
          time: "9:00 PM",
          title: "Sangeet & Gala Dinner",
          location: "Crystal Ballroom",
          description: "Celebration dinner, cocktails & dancing",
        },
      ],
      theme: {
        primary: "#064E3B",
        secondary: "#022C22",
        accent: "#D4AF37",
        cardBg: "#ECFDF5",
      },
      rsvpContact: "+91 98765 43210",
    },
  },
  "royal-cobalt-arch": {
    id: "royal-cobalt-arch",
    slug: "royal-cobalt-arch",
    name: "Royal Cobalt Archway",
    category: "Wedding",
    badge: "3D Tilt Arch",
    description:
      "Royal Cobalt Blue & Gold 3D palatial archway invitation with ornate lattice corners, pointer-reactive 3D tilt celebration cards, live countdown, and Scratch-Off Magical Wish Card.",
    price: 1299,
    previewImage: "/previews/royal-cobalt-arch.svg",
    defaultData: {
      title: "Kabir & Meera",
      hosts: "With blessings of Smt. & Shri Malhotra and Smt. & Shri Verma",
      monogram: "KM",
      wording:
        "Request the honour of your presence at the sacred wedding ceremony celebrating our union in love and tradition.",
      start: "2027-01-18T17:00:00",
      date: "January 18, 2027",
      day: "Monday",
      time: "5:00 PM Onwards",
      venue: "Rambagh Palace Lawns",
      address: "Bhawani Singh Road, Jaipur, Rajasthan 302005",
      story:
        "From college architecture studio critiques to designing a shared life together, every blueprint led us to this moment.",
      coupleImages: [
        "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80",
      ],
      schedule: [
        {
          id: "r1",
          time: "4:30 PM",
          title: "Baraat Procession",
          location: "Palace North Gate",
          description: "Traditional royal welcome with dhol & garlands",
        },
        {
          id: "r2",
          time: "6:15 PM",
          title: "Varmala & Pheras",
          location: "Royal Arch Mandap",
          description: "Sacred wedding rituals at sunset",
        },
        {
          id: "r3",
          time: "8:30 PM",
          title: "Royal Wedding Feast",
          location: "Darbar Hall",
          description: "Heritage Rajasthani & continental banquet",
        },
      ],
      theme: {
        primary: "#1E3A8A",
        secondary: "#0F172A",
        accent: "#F59E0B",
        cardBg: "#EFF6FF",
      },
      rsvpContact: "+91 98111 22334",
    },
  },
  "ivory-floral-scroll": {
    id: "ivory-floral-scroll",
    slug: "ivory-floral-scroll",
    name: "Ivory & Rose Gold Scroll",
    category: "Reception",
    badge: "3D Scroll",
    description:
      "Warm Ivory & Rose Gold 3D unfolding parchment scroll invitation with botanical garlands, animated timeline, photo keepsakes, and interactive guest wish card.",
    price: 1199,
    previewImage: "/previews/ivory-floral-scroll.svg",
    defaultData: {
      title: "Rohan & Diya",
      hosts: "Mr. & Mrs. Deshmukh cordially invite you",
      monogram: "RD",
      wording:
        "Join us for an enchanted evening of music, candlelight, and celebration as we host our Grand Wedding Reception.",
      start: "2027-02-14T19:30:00",
      date: "February 14, 2027",
      day: "Sunday",
      time: "7:30 PM Onwards",
      venue: "The Leela Palace Conservatory",
      address: "Old Airport Road, Bengaluru, Karnataka 560008",
      story:
        "Two cities, countless late-night flights, and one unforgettable proposal in Kyoto. Now we celebrate with everyone we love.",
      coupleImages: [
        "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=80",
      ],
      schedule: [
        {
          id: "i1",
          time: "7:30 PM",
          title: "Champagne & Portraits",
          location: "Rose Garden Terrace",
          description: "Welcome toast and evening portraits",
        },
        {
          id: "i2",
          time: "8:30 PM",
          title: "Couple Entry & First Dance",
          location: "Grand Conservatory",
          description: "String quartet performance & speeches",
        },
        {
          id: "i3",
          time: "9:30 PM",
          title: "Dinner & Afterparty",
          location: "Crystal Lawn",
          description: "Curated tasting menu & DJ set",
        },
      ],
      theme: {
        primary: "#881337",
        secondary: "#4C0519",
        accent: "#E11D48",
        cardBg: "#FFFBF5",
      },
      rsvpContact: "+91 99000 11223",
    },
  },
  "modern-midnight-minimal": {
    id: "modern-midnight-minimal",
    slug: "modern-midnight-minimal",
    name: "Midnight Champagne Bento",
    category: "Save the Date",
    badge: "3D Bento",
    description:
      "Sleek Midnight Navy & Champagne Gold interactive 3D bento invitation with glassmorphic depth cards, countdown, itinerary grid, and Scratch-Off Wish Card.",
    price: 0,
    previewImage: "/previews/modern-midnight-minimal.svg",
    defaultData: {
      title: "Zoya & Neil",
      hosts: "Save the Date • Destination Weekend",
      monogram: "ZN",
      wording:
        "Save the date for an unforgettable rooftop evening of jazz, cocktails, and celebrations under the city skyline.",
      start: "2026-12-31T20:00:00",
      date: "December 31, 2026",
      day: "Thursday",
      time: "8:00 PM Onwards",
      venue: "AER Rooftop Lounge, Four Seasons",
      address: "Worli, Mumbai, Maharashtra 400018",
      story:
        "Chasing sunsets, curating playlists, and collecting memories with our favorite people. Dress in black & champagne!",
      coupleImages: [
        "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80",
      ],
      schedule: [
        {
          id: "m1",
          time: "8:00 PM",
          title: "Sunset Aperitivo",
          location: "Sky Deck",
          description: "Signature cocktails & vinyl lounge",
        },
        {
          id: "m2",
          time: "10:00 PM",
          title: "Toast & Celebration",
          location: "Glass Atrium",
          description: "Champagne tower & countdown",
        },
        {
          id: "m3",
          time: "11:00 PM",
          title: "Afterhours Dance",
          location: "Main Floor",
          description: "Live sax & deep house set",
        },
      ],
      theme: {
        primary: "#0F172A",
        secondary: "#020617",
        accent: "#EAB308",
        cardBg: "#1E293B",
      },
      rsvpContact: "+91 98200 55667",
    },
  },
  "blush-peony-envelope": {
    id: "blush-peony-envelope",
    slug: "blush-peony-envelope",
    name: "Blush Peony 3D Envelope",
    category: "Wedding",
    badge: "Pastel 3D Envelope",
    description:
      "Soft pastel Blush Pink & Rose Gold 3D pocket envelope with interactive unsealing flap, pull-out botanical keepsake card, floating 3D polaroids, and pastel wish card.",
    price: 1299,
    previewImage: "/previews/blush-peony-envelope.svg",
    defaultData: {
      title: "Tara & Vivaan",
      hosts: "With love from the Rao & Oberoi Families",
      monogram: "TV",
      wording:
        "You are warmly invited to a sunlit garden wedding filled with peonies, vows, and sweet beginnings.",
      start: "2027-03-21T16:30:00",
      date: "March 21, 2027",
      day: "Sunday",
      time: "4:30 PM Onwards",
      venue: "Olive Garden Conservatory",
      address: "Mehrauli, New Delhi 110030",
      story:
        "From rainy bookstore afternoons to Sunday farmers' markets, our story has always bloomed in quiet, joyful moments.",
      coupleImages: [
        "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=80",
      ],
      schedule: [
        {
          id: "bp1",
          time: "4:30 PM",
          title: "Garden Rose Welcome",
          location: "Peony Pergola",
          description: "Iced hibiscus tea & harp recital",
        },
        {
          id: "bp2",
          time: "5:45 PM",
          title: "Sunset Vows",
          location: "Glasshouse Courtyard",
          description: "Floral aisle ceremony",
        },
        {
          id: "bp3",
          time: "7:30 PM",
          title: "Candlelit Supper",
          location: "Olive Terrace",
          description: "Farm-to-table dinner & cake cutting",
        },
      ],
      theme: {
        primary: "#F4C2C2",
        secondary: "#9D5C63",
        accent: "#C08497",
        cardBg: "#FFF5F7",
      },
      rsvpContact: "+91 98100 77889",
    },
  },
  "sage-lavender-prism": {
    id: "sage-lavender-prism",
    slug: "sage-lavender-prism",
    name: "Sage & Lavender 3D Carousel",
    category: "Birthday",
    badge: "Pastel 3D Deck",
    description:
      "Dreamy pastel Sage, Lavender & Buttercream invitation featuring an interactive 3D rotating photo deck, pill-shaped glass cards, live countdown, and Scratch-Off Wish Card.",
    price: 1,
    previewImage: "/previews/sage-lavender-prism.svg",
    defaultData: {
      title: "Maya's 25th Garden Soirée",
      hosts: "Hosted with joy by Maya & Family",
      monogram: "M25",
      wording:
        "Come celebrate twenty-five trips around the sun with pastel blooms, acoustic music, and twilight desserts.",
      start: "2027-04-10T17:30:00",
      date: "April 10, 2027",
      day: "Saturday",
      time: "5:30 PM Onwards",
      venue: "The Glasshouse Pavilion",
      address: "Jubilee Hills, Hyderabad 500033",
      story:
        "Grateful for twenty-five years of friendship, late-night laughter, and creative dreams. Wear your favorite pastel shade!",
      coupleImages: [
        "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1464349153735-7db50ed83c84?auto=format&fit=crop&w=900&q=80",
      ],
      schedule: [
        {
          id: "sl1",
          time: "5:30 PM",
          title: "Pastel Polaroid Booth",
          location: "Lavender Lawn",
          description: "Mocktails, matchas & instant keepsakes",
        },
        {
          id: "sl2",
          time: "7:00 PM",
          title: "Cake & Toasts",
          location: "Sage Pavilion",
          description: "Artisanal berry cake & speeches",
        },
        {
          id: "sl3",
          time: "8:30 PM",
          title: "Acoustic Garden Jam",
          location: "Fairy-Light Patio",
          description: "Live indie acoustic & dessert bar",
        },
      ],
      theme: {
        primary: "#CFE1B9",
        secondary: "#4F6F52",
        accent: "#8E7AB5",
        cardBg: "#F7FAF2",
      },
      rsvpContact: "+91 98490 33445",
    },
  },
};

export const TEMPLATE_LIST = Object.values(TEMPLATE_CATALOG);
