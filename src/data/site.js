// All editable site content lives here. Change text, links or items in this
// file and the pages update — no need to touch the components.
// `art` / `tone` pick the placeholder illustration (see components/ui/Art.jsx).
// When you have real photos, add an `image` field and swap <Art /> for <img />.

export const brand = {
  name: "AVYRA Beauty",
  short: "AVYRA",
  tagline: "Cosmetics and daily self-care products",
  footerBlurb:
    "Cosmetics and daily self-care products made with gentle, thoughtful ingredients, so your everyday rituals feel good.",
};

// `hash: true` links scroll to a section on the home page.
export const navLinks = [
  { label: "Home", to: "/", end: true },
  { label: "Skincare", to: "/#collection", hash: true },
  { label: "Rituals", to: "/#spotlight", hash: true },
  { label: "Shop", to: "/#range", hash: true },
  { label: "About Us", to: "/about" },
  { label: "Gallery", to: "/#gallery", hash: true },
];

export const hero = {
  eyebrow: "New Arrival",
  titleLines: ["Discover Our", "New Collection"],
  text: "Gentle formulas for your daily self-care ritual. Cleansers, serums and creams made to leave your skin calm, glowing and cared for.",
  cta: { label: "Shop Now", to: "/#range" },
  art: { variant: "hero", tone: "blush", label: "AVYRA skincare bottles on a shelf" },
};

// `icon` must match a key in components/sections/Features.jsx
export const features = [
  { icon: "delivery", title: "Free Delivery", text: "On every order over $50." },
  { icon: "support", title: "Support 24/7", text: "Skin advice whenever you need it." },
  { icon: "authentic", title: "100% Authentic", text: "Dermatologist-tested formulas." },
];

export const collection = {
  title: "Inspiration Collection",
  text: "Small rituals, simple formulas and a little more calm in your day.",
  tiles: [
    { variant: "serum", tone: "sage", label: "Glow serum" },
    { variant: "cream", tone: "sky", label: "Barrier cream" },
    { variant: "tube", tone: "mist", label: "Daily cleanser" },
  ],
};

export const spotlight = {
  title: "Beautify Your Self-Care",
  text: "Every AVYRA product is made to turn the small moments of your day into rituals. Clean ingredients, soft textures and gentle scents, so caring for yourself feels effortless.",
  cta: { label: "Learn More", to: "/about" },
  art: { variant: "portrait", tone: "rose", label: "Woman enjoying her skincare routine" },
};

export const range = {
  title: "Browse The Range",
  text: "Find the care that fits your skin, your routine and your day.",
  cards: [
    { name: "Face", variant: "cream", tone: "blush" },
    { name: "Body", variant: "bath", tone: "sage" },
    { name: "Ritual Sets", variant: "ritual", tone: "sand" },
  ],
};

export const howItWorks = {
  title: "How It Works",
  text: "From your cart to your shelf in three simple steps.",
  steps: [
    {
      title: "Order Securely",
      text: "Choose your favourites and check out safely in a few taps.",
      variant: "pay",
      tone: "sky",
    },
    {
      title: "Ships From Our Studio",
      text: "Each order is packed by hand and shipped within 24 hours.",
      variant: "box",
      tone: "sand",
    },
    {
      title: "Start Your Ritual",
      text: "Unbox, apply and enjoy a few quiet minutes just for you.",
      variant: "shelf",
      tone: "mist",
    },
  ],
};

export const newsletter = {
  title: "Join Our Mailing List",
  text: "Sign up to receive self-care tips, new arrivals, and special offers from the AVYRA team.",
  placeholder: "example@gmail.com",
  success: "Thank you for subscribing to AVYRA Beauty!",
  error: "Please enter a valid email address.",
};

export const footerPosts = [
  { variant: "insta1", tone: "blush" },
  { variant: "insta2", tone: "sage" },
  { variant: "insta3", tone: "sky" },
  { variant: "insta4", tone: "sand" },
];

// ---------- About page (placeholder copy — replace with your real story) ----------
export const about = {
  hero: {
    eyebrow: "About Us",
    titleLines: ["Care that feels", "as good as it works"],
    text: "AVYRA Beauty makes cosmetics and daily self-care products for people who want simple, gentle and effective routines.",
  },
  story: {
    title: "Our Story",
    paragraphs: [
      "AVYRA started with a simple idea: taking care of yourself should never feel complicated. We began with a handful of gentle skincare essentials made in small batches, and a promise to keep every ingredient honest.",
      "Today our range covers cleansers, serums, creams and body care, all designed to work together so your daily ritual feels calm, easy and a little bit luxurious.",
    ],
    cta: { label: "Shop The Range", to: "/#range" },
    art: { variant: "hero", tone: "blush", label: "AVYRA product shelf" },
  },
  stats: [
    { value: "120+", label: "Skin-friendly formulas" },
    { value: "50k", label: "Happy customers" },
    { value: "100%", label: "Cruelty free" },
    { value: "24/7", label: "Skin support" },
  ],
  values: {
    title: "What We Believe",
    text: "The values behind every bottle, jar and tube we make.",
    items: [
      {
        title: "Gentle by Design",
        text: "Every formula is kind to skin, tested with dermatologists and free from harsh additives.",
        variant: "serum",
        tone: "sage",
      },
      {
        title: "Rituals, Not Routines",
        text: "We make products that turn quick daily steps into small moments of calm.",
        variant: "ritual",
        tone: "sand",
      },
      {
        title: "Honest & Responsible",
        text: "Clear ingredient lists, recyclable packaging and no animal testing. Ever.",
        variant: "cream",
        tone: "sky",
      },
    ],
  },
};
