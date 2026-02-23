/**
 * Wix Velo — Services & About Page Code
 *
 * HOW TO USE:
 * 1. Open your Wix Editor and navigate to the page that holds your
 *    Services and/or About sections.
 * 2. Click "Dev Mode" in the top bar → "Turn on Dev Mode".
 * 3. In the code panel at the bottom, paste this file's contents into
 *    the Page Code tab (not Site Code).
 * 4. Assign the correct IDs to your Wix elements (see the ID reference
 *    at the bottom of this file).
 * 5. Click Publish.
 *
 * ELEMENT ID REFERENCE (set these in the Wix Editor Inspector panel):
 *
 *  About Section:
 *    #aboutHeadline      — Text element: section headline
 *    #aboutSubheadline   — Text element: section subheadline
 *    #aboutBody          — Text element: main about paragraph
 *    #aboutCTA           — Button element: "Learn More About Us"
 *
 *  Services Section:
 *    #servicesHeadline       — Text element: section headline
 *    #servicesSubheadline    — Text element: section subheadline
 *    #servicesRepeater       — Repeater element containing service cards
 *
 *  Inside each Repeater item:
 *    #serviceTitle           — Text element: service name
 *    #serviceDescription     — Text element: service description
 *    #serviceCTA             — Button element: per-card CTA
 */

import wixLocation from 'wix-location';

// ─────────────────────────────────────────────
// CONTENT DATA
// ─────────────────────────────────────────────

const ABOUT = {
  headline: "Trusted Expertise. Tailored Solutions. Real Results.",
  subheadline:
    "Your success is our priority. We provide strategic professional services " +
    "designed to help you navigate complexity, make confident decisions, and " +
    "achieve lasting outcomes.",
  body:
    "Founded on a commitment to integrity and results, our firm has built a " +
    "reputation for going beyond surface-level advice. We take the time to " +
    "understand your unique situation, goals, and constraints before recommending " +
    "a path forward. Our team draws on years of hands-on experience across a wide " +
    "range of professional service disciplines. We believe great advice is only as " +
    "valuable as its execution, which is why we stay involved throughout every " +
    "stage of the process.",
  ctaLabel: "Learn More About Us",
  ctaPage: "/about",
};

const SERVICES = {
  headline: "How We Can Help You",
  subheadline:
    "From initial consultation to ongoing support, we offer a comprehensive suite " +
    "of professional services tailored to your needs.",
  items: [
    {
      _id: "service-1",
      title: "Strategic Consulting",
      description:
        "We work closely with you to assess your current position, identify " +
        "opportunities, and build a clear roadmap for sustainable growth. Our " +
        "strategic guidance is grounded in data, experience, and a deep " +
        "understanding of your industry landscape.",
      ctaLabel: "Get Started",
      ctaPage: "/contact",
    },
    {
      _id: "service-2",
      title: "Compliance & Risk Management",
      description:
        "Stay ahead of regulations and protect your organization from costly " +
        "exposure. We help you establish robust compliance frameworks, conduct " +
        "thorough risk assessments, and implement controls that keep you on " +
        "solid footing.",
      ctaLabel: "Learn More",
      ctaPage: "/services",
    },
    {
      _id: "service-3",
      title: "Financial Advisory",
      description:
        "Make smarter financial decisions with clarity and confidence. From " +
        "budgeting and forecasting to investment planning and cost optimization, " +
        "our advisors provide the financial intelligence you need to grow and " +
        "protect your assets.",
      ctaLabel: "Explore Services",
      ctaPage: "/services",
    },
    {
      _id: "service-4",
      title: "Operations & Process Improvement",
      description:
        "Unlock efficiency and eliminate bottlenecks across your business " +
        "operations. We analyze your workflows, identify areas of friction, and " +
        "implement practical improvements that save time, reduce costs, and " +
        "improve team performance.",
      ctaLabel: "Start Optimizing",
      ctaPage: "/contact",
    },
  ],
};

// ─────────────────────────────────────────────
// PAGE READY
// ─────────────────────────────────────────────

$w.onReady(function () {
  populateAboutSection();
  populateServicesSection();
});

// ─────────────────────────────────────────────
// ABOUT SECTION
// ─────────────────────────────────────────────

function populateAboutSection() {
  $w("#aboutHeadline").text = ABOUT.headline;
  $w("#aboutSubheadline").text = ABOUT.subheadline;
  $w("#aboutBody").text = ABOUT.body;

  $w("#aboutCTA").label = ABOUT.ctaLabel;
  $w("#aboutCTA").onClick(() => {
    wixLocation.to(ABOUT.ctaPage);
  });
}

// ─────────────────────────────────────────────
// SERVICES SECTION — Repeater
// ─────────────────────────────────────────────

function populateServicesSection() {
  $w("#servicesHeadline").text = SERVICES.headline;
  $w("#servicesSubheadline").text = SERVICES.subheadline;

  // Load service cards into the repeater
  $w("#servicesRepeater").data = SERVICES.items;

  $w("#servicesRepeater").onItemReady(($item, itemData) => {
    $item("#serviceTitle").text = itemData.title;
    $item("#serviceDescription").text = itemData.description;

    $item("#serviceCTA").label = itemData.ctaLabel;
    $item("#serviceCTA").onClick(() => {
      wixLocation.to(itemData.ctaPage);
    });
  });
}
