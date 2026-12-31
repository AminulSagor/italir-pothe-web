import type {
  ExamProgram,
  Subscriber,
  SubscriptionStatItem,
} from "@/types/subscription-hub/subscription.type";

export const subscriptionStatsMock: Record<ExamProgram, SubscriptionStatItem[]> = {
  cefr: [
    { id: "students", label: "Enrolled Students", value: "2,840" },
    { id: "active", label: "Active Subscriptions", value: "928" },
    { id: "purchases", label: "Package Purchases (30d)", value: "€24,680" },
    { id: "conversion", label: "Free Trial Conversion Rate", value: "18.4%" },
  ],
  cils: [
    { id: "students", label: "Enrolled Students", value: "1,412" },
    { id: "active", label: "Active Subscriptions", value: "536" },
    { id: "purchases", label: "Package Purchases (30d)", value: "€18,240" },
    { id: "conversion", label: "Free Trial Conversion Rate", value: "21.7%" },
  ],
};

// Amounts follow the base prices and tiers in credit-pricing.mock.ts.
export const subscribersMock: Record<ExamProgram, Subscriber[]> = {
  cefr: [
    {
      id: "SUB-101",
      name: "Sofia Conti",
      email: "sofia.conti@milano-edu.it",
      initials: "SC",
      level: "CEFR B1.2",
      paymentMethod: "Card",
      status: "active",
      purchases: [
        { invoice: "#INV-8492", date: "Nov 14, 2026", credits: 10, amount: 40.5 },
        { invoice: "#INV-7910", date: "Aug 14, 2026", credits: 5, amount: 20.25 },
        { invoice: "#INV-7204", date: "May 14, 2026", credits: 2, amount: 9 },
      ],
    },
    {
      id: "SUB-102",
      name: "Matteo Ferretti",
      email: "matteo.ferretti@roma.it",
      initials: "MF",
      level: "CEFR A2.1",
      paymentMethod: "Apple Pay",
      status: "active",
      purchases: [
        { invoice: "#INV-8510", date: "Dec 05, 2026", credits: 3, amount: 13.5 },
      ],
    },
    {
      id: "SUB-103",
      name: "Giulia Verdi",
      email: "giulia.verdi@venezia.it",
      initials: "GV",
      level: "CEFR A2.2",
      paymentMethod: "Bank Transfer",
      status: "refund_requested",
      purchases: [
        { invoice: "#INV-8433", date: "Nov 10, 2026", credits: 2, amount: 9 },
      ],
    },
    {
      id: "SUB-104",
      name: "Elena Moretti",
      email: "elena.moretti@torino.it",
      initials: "EM",
      level: "CEFR B2.1",
      paymentMethod: "Apple Pay",
      status: "active",
      purchases: [
        { invoice: "#INV-8521", date: "Nov 28, 2026", credits: 20, amount: 73.8 },
        { invoice: "#INV-7940", date: "Aug 28, 2026", credits: 5, amount: 20.25 },
      ],
    },
    {
      id: "SUB-105",
      name: "Marco Bellini",
      email: "marco.bellini@bologna.it",
      initials: "MB",
      level: "CEFR A1.2",
      paymentMethod: "Card",
      status: "refunded",
      purchases: [
        { invoice: "#INV-8301", date: "Oct 02, 2026", credits: 2, amount: 9 },
      ],
    },
    {
      id: "SUB-106",
      name: "Alessandro Greco",
      email: "a.greco@palermo.it",
      initials: "AG",
      level: "CEFR B1.1",
      paymentMethod: "Google Pay",
      status: "refunded",
      purchases: [
        { invoice: "#INV-8398", date: "Nov 12, 2026", credits: 4, amount: 18 },
      ],
    },
    {
      id: "SUB-107",
      name: "Beatrice Lombardi",
      email: "b.lombardi@verona.it",
      initials: "BL",
      level: "CEFR C1.1",
      paymentMethod: "Card",
      status: "active",
      purchases: [
        { invoice: "#INV-8544", date: "Dec 08, 2026", credits: 10, amount: 40.5 },
      ],
    },
  ],
  cils: [
    {
      id: "SUB-201",
      name: "Luca Bianchi",
      email: "luca.bianchi@napoli.it",
      initials: "LB",
      level: "CILS A2",
      paymentMethod: "Card",
      status: "active",
      purchases: [
        { invoice: "#INV-9102", date: "Dec 22, 2026", credits: 6, amount: 59.04 },
        { invoice: "#INV-8520", date: "Sep 22, 2026", credits: 1, amount: 12 },
      ],
    },
    {
      id: "SUB-202",
      name: "Davide Romano",
      email: "davide.romano@napoli.it",
      initials: "DR",
      level: "CILS B1",
      paymentMethod: "Apple Pay",
      status: "active",
      purchases: [
        { invoice: "#INV-9088", date: "Dec 02, 2026", credits: 12, amount: 103.68 },
      ],
    },
    {
      id: "SUB-203",
      name: "Chiara Galli",
      email: "chiara.galli@firenze.it",
      initials: "CG",
      level: "CILS A2",
      paymentMethod: "Google Pay",
      status: "refund_requested",
      purchases: [
        { invoice: "#INV-9011", date: "Nov 18, 2026", credits: 3, amount: 32.4 },
      ],
    },
    {
      id: "SUB-204",
      name: "Giulia Bianchi",
      email: "giulia.bianchi@milano.it",
      initials: "GB",
      level: "CILS A2",
      paymentMethod: "Card",
      status: "active",
      purchases: [
        { invoice: "#INV-9140", date: "Dec 28, 2026", credits: 20, amount: 156 },
      ],
    },
    {
      id: "SUB-205",
      name: "Paolo Esposito",
      email: "paolo.esposito@bari.it",
      initials: "PE",
      level: "CILS B1",
      paymentMethod: "Card",
      status: "refunded",
      purchases: [
        { invoice: "#INV-8977", date: "Oct 14, 2026", credits: 1, amount: 12 },
      ],
    },
    {
      id: "SUB-206",
      name: "Francesca Rizzo",
      email: "f.rizzo@genova.it",
      initials: "FR",
      level: "CILS A2",
      paymentMethod: "Apple Pay",
      status: "refunded",
      purchases: [
        { invoice: "#INV-9020", date: "Nov 25, 2026", credits: 3, amount: 32.4 },
      ],
    },
  ],
};
