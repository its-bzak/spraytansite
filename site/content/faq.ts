import { serviceAreaLabel } from "@/config/site";
import { services } from "./services";

/**
 * FAQ content. The first four groups, the intro, "things to remember" and the
 * closing line are Jenna's own copy (November 2026), lightly copyedited. The
 * last group only restates facts from her services copy and GlossGenius
 * listing. Policies she hasn't supplied yet (cancellation, deposits, mobile
 * setup requirements) are NOT drafted here; see CONTENT-CHECKLIST.md.
 */

/** Plain text, or an optional lead-in, a bulleted list and an optional note. */
export type FaqAnswer =
  | string
  | { lead?: string; list: readonly string[]; note?: string };

export type FaqItem = { question: string; answer: FaqAnswer };

export type FaqGroup = {
  /** Anchor id for the in-page topic links. */
  id: string;
  title: string;
  items: FaqItem[];
};

const [mobile] = services;
const addOns = services.filter(({ kind }) => kind === "add-on");

export const faqIntro =
  "Whether you're getting your first spray tan or you're a regular, here are some commonly asked questions to help you get the best results and maintain a beautiful, natural-looking glow!";

export const faqGroups: FaqGroup[] = [
  {
    id: "before",
    title: "Before your spray tan",
    items: [
      {
        question: "How should I prepare for my spray tan?",
        answer: {
          list: [
            "Exfoliate your entire body 24 hours before your appointment.",
            "Shave or wax at least 24 hours beforehand.",
            "Arrive with clean skin, free of lotions, oils, deodorant, and makeup.",
            "Avoid applying perfume or body sprays before your appointment.",
          ],
        },
      },
      {
        question: "What should I wear to my appointment?",
        answer:
          "Wear loose, dark clothing and sandals or loose-fitting shoes. Tight clothing can rub against your fresh tan and cause uneven results.",
      },
      {
        question: "Should I shave before my spray tan?",
        answer:
          "Yes! We recommend shaving at least 24 hours before your appointment to allow your pores to settle.",
      },
      {
        question: "Can I get a spray tan if I have a manicure or pedicure?",
        answer:
          "Absolutely! However, it's best to get your nails done before your spray tan.",
      },
      {
        question: "Can I get a spray tan while pregnant?",
        answer:
          "Generally yes. We recommend consulting with your healthcare provider before booking. We ensure proper ventilation to minimize overspray inhalation.",
      },
    ],
  },
  {
    id: "during",
    title: "During your spray tan",
    items: [
      {
        question: "How long does a spray tan appointment take?",
        answer: "Most appointments take approximately 20–30 minutes.",
      },
      {
        question: "Will my spray tan look orange?",
        answer:
          "Not at all! When the correct shade is selected for your skin tone and the solution is applied properly, your tan should look natural and bronzed.",
      },
      {
        question: "Do I have to be completely naked?",
        answer:
          "Not at all! You can wear whatever makes you comfortable, including underwear, a swimsuit, or disposable garments.",
      },
      {
        question: "Will a spray tan cover imperfections?",
        answer:
          "A spray tan can help minimize the appearance of uneven skin tone, redness, and minor imperfections, but it won't completely conceal scars, stretch marks, or discoloration.",
      },
    ],
  },
  {
    id: "after",
    title: "After your spray tan",
    items: [
      {
        question: "How long should I wait before showering?",
        answer: {
          lead: "This depends on the solution used:",
          list: [
            "Regular solution: typically 8–12 hours.",
            "Rapid solution: typically 1–4 hours, depending on your desired depth.",
          ],
          note: "Always follow your technician's specific rinse instructions.",
        },
      },
      {
        question: "What should I expect during my first shower?",
        answer:
          "You'll notice some color washing away. Don't worry! This is the cosmetic bronzer rinsing off. Your actual tan will continue developing over the next 12–24 hours.",
      },
      {
        question: "How long does a spray tan last?",
        answer:
          "Most spray tans last approximately 5–10 days, depending on your skin type, preparation, and aftercare routine.",
      },
      {
        question: "How can I make my spray tan last longer?",
        answer: {
          list: [
            "Moisturize daily with a fragrance-free moisturizer.",
            "Avoid long, hot showers.",
            "Pat your skin dry instead of rubbing.",
            "Avoid harsh exfoliants.",
            "Stay hydrated and keep your skin moisturized.",
          ],
        },
      },
      {
        question: "Can I work out after my spray tan?",
        answer:
          "We recommend waiting at least 24 hours before working out or doing activities that cause excessive sweating, unless your solution has different aftercare instructions.",
      },
      {
        question: "Can I swim after my spray tan?",
        answer:
          "We recommend avoiding swimming for at least 24 hours after your initial rinse. Chlorine and salt water can cause your tan to fade faster.",
      },
      {
        question: "Can I shower normally after my first rinse?",
        answer:
          "Yes! Just use lukewarm water and a gentle body wash. Avoid harsh scrubs, exfoliating gloves, and oil-based products.",
      },
    ],
  },
  {
    id: "maintaining",
    title: "Maintaining your glow",
    items: [
      {
        question: "When should I book my next spray tan?",
        answer:
          "We recommend booking every 7–10 days if you want to maintain a consistent glow. Make sure your previous tan has fully faded before your next appointment.",
      },
      {
        question: "Can I get a spray tan two days in a row?",
        answer:
          "We don't recommend layering a fresh tan over an existing one. Allow your previous tan to fade and exfoliate before your next appointment.",
      },
      {
        question: "Does a spray tan protect me from the sun?",
        answer:
          "No! Spray tans do not contain enough protection from UV rays. Always apply SPF when spending time outdoors.",
      },
      {
        question: "How do I remove my spray tan?",
        answer:
          "Once your tan begins fading, use a gentle exfoliating mitt or tan-removal product to help remove any remaining color. Avoid aggressive scrubbing.",
      },
    ],
  },
  {
    id: "booking",
    title: "Booking, pricing and training",
    items: [
      {
        question: "Where are appointments held?",
        answer: `All appointments are mobile: Jenna comes to you in ${serviceAreaLabel}.`,
      },
      {
        question: "What's included in a mobile spray tan?",
        answer:
          "An in-depth consultation to choose your custom formula, a skin-prepping and hydrating spray, full-body application, a fragrance and a skin-boosting additive of your choice, finishing powder, a full-size professional tan care product and all disposables. The Services page has the full list.",
      },
      {
        question: "How much does a spray tan cost?",
        answer: `The ${mobile.name} is listed at ${mobile.price}.${addOns
          .map(({ name, price }) => ` The ${name} add-on is ${price}.`)
          .join("")} See the Services page for everything that's included.`,
      },
      {
        question: "How do I book?",
        answer:
          "Appointments are booked online through Jenna's GlossGenius booking page. Use any Book Now button on this site.",
      },
      {
        question: "Can I buy aftercare products?",
        answer:
          "Yes. A body lotion, gradual tan extend lotion, spray-tan-safe shower gel and spray-tan-safe SPF 30 sunscreen are available to purchase at your appointment, to maintain and extend the life of your tan.",
      },
      {
        question: "Do you offer spray tan training?",
        answer:
          "Yes. Jenna offers hands-on spray tan training and consulting, for established beauty businesses and for anyone starting a business of their own. See the Training page for how it works.",
      },
    ],
  },
];

export const thingsToRemember = [
  "A spray tan is not waterproof.",
  "Everyone's skin develops color differently.",
  "Proper preparation and aftercare make a huge difference.",
  "Spray tans do not replace sunscreen.",
  "Your natural skin tone and skin chemistry influence your final results.",
];

export const faqClosing =
  "The secret to a flawless spray tan is all in the prep and aftercare!";
