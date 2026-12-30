// All copy and image paths of the site in one place.
// Images live in /public/images – replace them using the same file names.

export const site = {
  name: "Handwerk",
  claim: "Your master craftsmen for renovations, extensions and refurbishment",
  address: "1 Example Street, 12345 Sample Town",
  email: "info@your-company.com",
  phone: "0123 456 789 0",
  social: {
    instagram: "#",
    tiktok: "#",
    x: "#",
  },
};

export const nav = [
  { label: "About us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  badge: "Appointments available",
  title: "Your reliable partner for high-quality craftsmanship",
  text: "We plan, build and renovate – clean, on schedule and to true master-craft standards. For spaces where you genuinely feel at home.",
  cta: "Request a project",
  image: "https://savcz589oicgvft1.public.blob.vercel-storage.com/sites/handwerk/hero.jpg",
  review:
    "“From the first measurement to the final inspection everything ran smoothly. Punctual, clean and top craftsmanship – highly recommended!”",
};

export const about = {
  badge: "About us",
  title: "Craftsmanship with heart and mind",
  text: "Welcome to your local building and craft company. For many years we have been transforming houses and apartments with precision and care – whether it's a new kitchen, a modern bathroom, a loft conversion or an extension. We combine traditional craftsmanship with modern materials and value clear agreements, dedicated contacts and a tidy building site. Together we turn your idea into a home that lasts.",
  images: [
    { src: "https://savcz589oicgvft1.public.blob.vercel-storage.com/sites/handwerk/about-1.jpg", alt: "Modern bathroom with wood and exposed concrete" },
    { src: "https://savcz589oicgvft1.public.blob.vercel-storage.com/sites/handwerk/about-2.jpg", alt: "Bright hallway with wooden floor and glass wall" },
    { src: "https://savcz589oicgvft1.public.blob.vercel-storage.com/sites/handwerk/about-3.jpg", alt: "Modern house with a timber facade in the forest" },
    { src: "https://savcz589oicgvft1.public.blob.vercel-storage.com/sites/handwerk/about-4.jpg", alt: "White new-build with divided windows and a gravel path" },
    { src: "https://savcz589oicgvft1.public.blob.vercel-storage.com/sites/handwerk/about-5.jpg", alt: "Craftsman working on a wooden staircase" },
  ],
};

export const stats = [
  { value: 25, suffix: "", title: "Years of experience", text: "A quarter century of craftsmanship with passion and care" },
  { value: 850, suffix: "+", title: "Projects completed", text: "From a small bathroom to a full conversion – delivered on time" },
  { value: 18, suffix: "", title: "Skilled team members", text: "Master craftspeople, journeymen and apprentices from every key trade" },
  { value: 98, suffix: "%", title: "Recommendation rate", text: "Almost all of our customers recommend us to others" },
];

export const services = {
  badge: "Services",
  title: "What we do for you",
  text: "Find out which of our services fits your project",
  items: [
    {
      icon: "kitchen",
      title: "Kitchens",
      text: "We plan and build kitchens made exactly for you – from handleless designer kitchens to timeless country style. With custom-made fronts, durable worktops and well-thought-out appliances, we create the heart of your home.",
      image: "https://savcz589oicgvft1.public.blob.vercel-storage.com/sites/handwerk/service-kueche.jpg",
    },
    {
      icon: "loft",
      title: "Loft conversions",
      text: "An unused attic becomes valuable living space. We take care of insulation, roof windows, staircase and interior finishing – for bright bedrooms, children's rooms or home offices under the roof.",
      image: "https://savcz589oicgvft1.public.blob.vercel-storage.com/sites/handwerk/service-dach.jpg",
    },
    {
      icon: "bath",
      title: "Bathrooms",
      text: "Whether it's a step-free shower room or a wellness retreat: we renovate your bathroom completely from a single source – including tiling, plumbing, electrics and lighting design. Neatly coordinated and completed in a short build time.",
      image: "https://savcz589oicgvft1.public.blob.vercel-storage.com/sites/handwerk/service-bad.jpg",
    },
    {
      icon: "extension",
      title: "Extensions",
      text: "More space without moving: we plan and build extensions, conservatories and garages that blend harmoniously into your existing home – from planning permission to handover.",
      image: "https://savcz589oicgvft1.public.blob.vercel-storage.com/sites/handwerk/service-anbau.jpg",
    },
    {
      icon: "restore",
      title: "Refurbishment",
      text: "Period homes with character, technology of today: we properly refurbish facades, floors, walls and pipework while preserving what makes your house special.",
      image: "https://savcz589oicgvft1.public.blob.vercel-storage.com/sites/handwerk/service-sanierung.jpg",
    },
    {
      icon: "outdoor",
      title: "Outdoor spaces",
      text: "Terraces, paths, driveways and walls – we design your outdoor area with high-quality materials so it not only looks good but lasts for decades.",
      image: "https://savcz589oicgvft1.public.blob.vercel-storage.com/sites/handwerk/service-aussen.jpg",
    },
  ],
};

export const work = {
  badge: "Projects",
  title: "Get inspired",
  text: "See how we have transformed homes with true craftsmanship and an eye for detail.",
  items: [
    {
      title: "Modern kitchen",
      text: "This kitchen combines clean design with thoughtful function. We installed custom-made cabinets, a robust natural stone worktop and high-quality built-in appliances – a room that invites you to cook and sit together.",
      tags: ["Kitchen", "4 weeks"],
      quote:
        "Our new kitchen turned out even better than we imagined. The team was punctual, friendly and incredibly tidy.",
      author: "Julia Hoffmann",
      avatar: "https://savcz589oicgvft1.public.blob.vercel-storage.com/sites/handwerk/avatar-3.jpg",
      image: "https://savcz589oicgvft1.public.blob.vercel-storage.com/sites/handwerk/projekt-kueche.jpg",
      dark: false,
    },
    {
      title: "Clinker garden path",
      text: "For this garden we planned and built a winding clinker path with a natural stone edge. It blends naturally into the planting and is safe to walk on in any weather.",
      tags: ["Outdoor spaces", "3 weeks"],
      quote:
        "The new path has completely changed our garden. They listened to us and delivered exactly what we wanted – highly recommended!",
      author: "Markus Schneider",
      avatar: "https://savcz589oicgvft1.public.blob.vercel-storage.com/sites/handwerk/avatar-4.jpg",
      image: "https://savcz589oicgvft1.public.blob.vercel-storage.com/sites/handwerk/projekt-garten.jpg",
      dark: true,
    },
    {
      title: "Bathroom renovation",
      text: "A dated bathroom became a modern shower room with large-format tiles, a wooden vanity and indirect lighting. The layout was rethought so that every inch is put to use.",
      tags: ["Bathroom", "6 weeks"],
      quote:
        "We are thrilled with our new bathroom. Everything from a single source, dedicated contacts and finished right on schedule.",
      author: "Laura Richter",
      avatar: "https://savcz589oicgvft1.public.blob.vercel-storage.com/sites/handwerk/avatar-7.jpg",
      image: "https://savcz589oicgvft1.public.blob.vercel-storage.com/sites/handwerk/projekt-bad.jpg",
      dark: false,
    },
  ],
};

export const testimonials = {
  badge: "Testimonials",
  title: "What our customers say",
  text: "Read how our customers experienced working with us and the quality of our work.",
  items: [
    { name: "Anna Becker", avatar: "https://savcz589oicgvft1.public.blob.vercel-storage.com/sites/handwerk/avatar-1.jpg", text: "The kitchen is a dream. Clean work, fair prices and a team that thinks along. We would hire them again anytime!" },
    { name: "Thomas Wagner", avatar: "https://savcz589oicgvft1.public.blob.vercel-storage.com/sites/handwerk/avatar-2.jpg", text: "Excellent from consultation to completion. Agreements were kept and the result exceeded our expectations." },
    { name: "Julia Hoffmann", avatar: "https://savcz589oicgvft1.public.blob.vercel-storage.com/sites/handwerk/avatar-3.jpg", text: "Our loft conversion turned out perfectly. Every detail is right and the site was tidied up every evening. Thank you for the stress-free time!" },
    { name: "Markus Schneider", avatar: "https://savcz589oicgvft1.public.blob.vercel-storage.com/sites/handwerk/avatar-4.jpg", text: "The new garden path looks fantastic and was finished on time. A great team with lots of experience and heart for the job." },
    { name: "Sabine Krüger", avatar: "https://savcz589oicgvft1.public.blob.vercel-storage.com/sites/handwerk/avatar-5.jpg", text: "Our bathroom was renovated with great precision and care. It now feels like a hotel. A clear recommendation." },
    { name: "Stefan Wolf", avatar: "https://savcz589oicgvft1.public.blob.vercel-storage.com/sites/handwerk/avatar-6.jpg", text: "From the first conversation to the last brushstroke everything promised was delivered. Our extension is bright, modern and beautiful." },
    { name: "Laura Richter", avatar: "https://savcz589oicgvft1.public.blob.vercel-storage.com/sites/handwerk/avatar-7.jpg", text: "Finally a building company that is reliable and stays reachable. The refurbishment of our old house went better than expected." },
    { name: "Michael Braun", avatar: "https://savcz589oicgvft1.public.blob.vercel-storage.com/sites/handwerk/avatar-8.jpg", text: "Competent advice, honest quotes and a result we can be proud of. We are completely satisfied." },
  ],
};

export const faq = {
  badge: "FAQ",
  title: "Answers to your questions",
  text: "Still unsure? Just send us your enquiry",
  cta: "Get in touch",
  items: [
    {
      q: "Which area do you cover?",
      a: "We work mainly in our city and within a radius of about 50 kilometres. For larger projects we are happy to travel further – just ask us.",
    },
    {
      q: "How long does a typical project take?",
      a: "It depends on the scope: a bathroom renovation usually takes three to six weeks, a new kitchen two to four weeks, an extension several months. After the measurement you receive a binding schedule.",
    },
    {
      q: "Is the quote free of charge?",
      a: "Yes. The initial consultation, on-site measurement and a detailed written quote are free of charge and non-binding.",
    },
    {
      q: "Do I need planning permission?",
      a: "Extensions, dormers or changes of use often require permission. We check this for your project and support you with our partners in planning and application.",
    },
    {
      q: "Is there a warranty on your work?",
      a: "Of course. You receive the statutory warranty on all work. Beyond that, we are there for you after the project ends if anything needs adjusting.",
    },
    {
      q: "Can I stay at home during the work?",
      a: "In most cases yes. We plan the work to disrupt your daily life as little as possible, protect floors and furniture and keep the site clean.",
    },
    {
      q: "How do I start my project?",
      a: "Write to us via the contact form or give us a call. We arrange an on-site appointment, discuss your wishes and then prepare an individual quote.",
    },
  ],
};

export const contact = {
  badge: "Contact",
  title: "Talk to us",
  text: "Do you have a question or want to discuss your project? Feel free to reach our team using the contact options below.",
};

export const footerLinks = [
  { label: "About us", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];
