export const SITE_URL = "https://elevate-creative-learning-studio.lovable.app";
export const OG_IMAGE =
  "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/lovp_47a9wkqvey90ktswkmaby50kt7/5b6c4459486c5a227f35d66ae44c24e5_1793306888591.png";
export const WHATSAPP_DISPLAY = "+92 300 0000000";
export const WHATSAPP_NUMBER = "923000000000";

export type Service = {
  slug: string;
  name: string;
  short: string;
  description: string;
  image: string;
  included: { title: string; text: string }[];
  steps: string[];
};

export const services: Service[] = [
  {
    slug: "animation",
    name: "Animation",
    short: "2D, 3D & motion graphics that make your story move.",
    description:
      "From explainer videos to 3D characters, we bring ideas to life with animation that grabs attention in the first second.",
    image: "/assets/animation.jpg",
    included: [
      { title: "2D Explainers", text: "Clear, fun videos that explain your product fast." },
      { title: "3D Animation", text: "Characters, products and scenes in full 3D." },
      { title: "Motion Graphics", text: "Logo reveals, reels and social media motion." },
      { title: "Video Editing", text: "Polished edits with sound, color and effects." },
    ],
    steps: ["Script & storyboard", "Style frames", "Animation", "Sound & delivery"],
  },
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    short: "Grow your audience and sales with data-driven campaigns.",
    description:
      "We plan, run and optimize campaigns across social media and search so your brand reaches the right people.",
    image: "/assets/marketing.jpg",
    included: [
      { title: "Social Media", text: "Content, posting and community management." },
      { title: "Paid Ads", text: "Meta, Google and TikTok ads that convert." },
      { title: "SEO", text: "Rank higher on Google and get organic traffic." },
      { title: "Branding", text: "A consistent voice and look across every channel." },
    ],
    steps: ["Audit & research", "Strategy", "Launch campaigns", "Report & optimize"],
  },
  {
    slug: "web-development",
    name: "Web Design & Development",
    short: "Fast, modern websites that look great and sell.",
    description:
      "We design and build websites and web apps that are beautiful, fast and easy to use on every device.",
    image: "/assets/web.jpg",
    included: [
      { title: "UI/UX Design", text: "Modern layouts focused on your users." },
      { title: "Business Websites", text: "Professional sites that build trust." },
      { title: "E-commerce", text: "Online stores with secure payments." },
      { title: "Web Apps", text: "Custom dashboards and platforms." },
    ],
    steps: ["Discovery", "Design", "Development", "Launch & support"],
  },
  {
    slug: "mobile-apps",
    name: "Mobile App Development",
    short: "iOS & Android apps people love to use.",
    description:
      "We build smooth, reliable mobile apps for iOS and Android — from idea to app store launch.",
    image: "/assets/mobile.jpg",
    included: [
      { title: "iOS & Android", text: "One codebase, both platforms." },
      { title: "App Design", text: "Intuitive screens and smooth interactions." },
      { title: "Backend & APIs", text: "Secure data, logins and notifications." },
      { title: "Store Launch", text: "We handle App Store & Play Store publishing." },
    ],
    steps: ["Idea & planning", "Prototype", "Build & test", "Publish"],
  },
];

export const features = [
  { title: "Fast delivery", text: "Clear timelines and quick turnarounds." },
  { title: "Friendly team", text: "Simple communication, no jargon." },
  { title: "Real results", text: "Work that grows your brand." },
];

export const process = [
  { title: "Discover", text: "We listen and learn about your business, goals and audience." },
  { title: "Strategize", text: "We plan the right solution with clear timelines and costs." },
  { title: "Design", text: "We create the look and feel, and share it with you for feedback." },
  { title: "Build", text: "Our team brings it to life with quality and attention to detail." },
  { title: "Launch", text: "We deliver, test and launch your project smoothly." },
  { title: "Grow", text: "We keep supporting and improving so you keep growing." },
];

export const stats = [
  { value: "4", label: "Core services" },
  { value: "100%", label: "Client focus" },
  { value: "24h", label: "Reply time" },
  { value: "1", label: "Team for everything" },
];

export const beliefs = [
  { title: "Creativity", text: "Fresh ideas that make brands stand out." },
  { title: "Results", text: "Everything we do is focused on your goals." },
  { title: "Care", text: "Honest, friendly and always on your side." },
];
