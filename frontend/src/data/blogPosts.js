// Blog posts — static content, easy to extend later via MongoDB if needed.

export const BLOG_POSTS = [
    {
        slug: "ai-voice-agent-workflow-vapi-make-calendar",
        title: "Inside an AI Voice Agent: How Calls Become Bookings in 30 Seconds",
        excerpt:
            "A real production workflow — Vapi + Make + Google Calendar — that turns a simple phone call into a confirmed appointment while your phone line sleeps.",
        cover: "https://customer-assets.emergentagent.com/job_luxury-automation-3/artifacts/iar6gx4z_IMG_9032.jpeg",
        tag: "AI Voice Agents",
        readTime: "6 min",
        publishedAt: "2026-02-18",
        author: "Naga Sarath Chandra",
        content: [
            {
                type: "p",
                text: "Most businesses lose money at the exact moment a customer is most motivated to buy — the first phone call. If no one picks up, they move on. If the reply is slow, interest cools. This is the single highest-leverage fix any service business can make today, and it takes less than a week to ship.",
            },
            {
                type: "p",
                text: "Below is the exact production workflow NACH deploys for clinics, salons, consultants and real-estate teams. One phone number. Zero missed calls. Bookings dropped directly onto your Google Calendar. No human on standby.",
            },
            { type: "h", text: "The 5-step workflow, simplified" },
            {
                type: "ol",
                items: [
                    "The customer calls your number. The AI assistant answers instantly — no ringing, no queue.",
                    "The AI collects the information that matters: name, preferred date, service, callback number. Tone stays human and brand-on.",
                    "Vapi (the voice orchestration layer) pushes the structured data to Make.com via webhook.",
                    "Make checks your Google Calendar for live availability against the requested window.",
                    "If a slot is open, Make creates the event. If not, the AI is fed 2–3 nearby alternatives and offers them on the same call.",
                ],
            },
            { type: "h", text: "Why this beats a human receptionist (and a chatbot)" },
            {
                type: "p",
                text: "A receptionist costs salary, training, sick leave, and only works business hours. A chatbot on a website misses the 60–70% of customers who still prefer calling. An AI voice agent gives you the reach of a phone line with the cost profile of software — and it never drops a lead at 11pm on a Sunday.",
            },
            {
                type: "p",
                text: "We consistently see response times fall from hours to seconds, and booking conversion lift 30–60% in the first month. Not because the AI is magic — because calls are no longer dying silently.",
            },
            { type: "h", text: "What actually needs to be built" },
            {
                type: "ul",
                items: [
                    "A voice persona trained on your FAQs, pricing, and tone — not a generic template.",
                    "Call routing that knows when to escalate, cancel, or reschedule.",
                    "A Make.com scenario that listens to the webhook, validates, and writes to Google Calendar.",
                    "Fallback flows: no answer, no slot, angry caller, follow-up SMS.",
                    "A dashboard for you to review every call transcript the next morning.",
                ],
            },
            {
                type: "p",
                text: "End-to-end timeline at NACH: 7 days. First system goes live, we tune, then hand you the keys. If it isn't booking customers in week one, you don't pay.",
            },
            { type: "h", text: "Should your business have one?" },
            {
                type: "p",
                text: "If a missed call costs you more than ₹500 in lifetime value, the math already works. Clinics, salons, property agents, coaches, agencies, restaurants — anyone whose pipeline starts with a conversation — will feel the lift inside a week.",
            },
            {
                type: "cta",
                text: "Want one of these running on your number? Book a free 30-minute setup audit.",
                href: "/#contact",
            },
        ],
    },
    {
        slug: "ai-design-workflow-prototype-to-refined",
        title: "The 6-Node Design Workflow I Use To Ship Premium Sites In Days",
        excerpt:
            "Prototype → References → Personality → Palette → Anchor → Refine. A compact map from brand idea to polished, production-ready interface.",
        cover: "https://customer-assets.emergentagent.com/job_luxury-automation-3/artifacts/xbf37mgn_IMG_7700.jpeg",
        tag: "Design Systems",
        readTime: "5 min",
        publishedAt: "2026-02-22",
        author: "Naga Sarath Chandra",
        content: [
            {
                type: "p",
                text: "Every premium site looks inevitable once it's built — like there was only one way it could have turned out. That feeling doesn't come from luck. It comes from following a tight, repeatable workflow that kills guesswork and compresses time from brief to launch.",
            },
            {
                type: "p",
                text: "This is the 6-node flow I run for every NACH build. It's simple enough to fit on a napkin, strict enough to produce the same premium bar every single time.",
            },
            { type: "h", text: "1 · Prototype (the intent)" },
            {
                type: "p",
                text: "Before any pixel moves, I lock down what the site must do — lead magnet, booking engine, storefront, authority play. A prototype here isn't a Figma file. It's a one-paragraph description of what a user feels in the first 15 seconds and the one action we want them to take.",
            },
            { type: "h", text: "2 · References (the taste)" },
            {
                type: "p",
                text: "Curated mood board: 12–20 sites, packaging shots, editorial layouts, motion reels. Not for copying — for calibrating the bar. If the reference board is average, the output will be average. No exceptions.",
            },
            { type: "h", text: "3 · Personality (the voice)" },
            {
                type: "p",
                text: "Three adjectives max. For NACH clients I often land on pairs like 'sharp & quiet,' 'luxurious & confident,' or 'playful & fast.' These words become the filter for every type, spacing and motion decision.",
            },
            { type: "h", text: "4 · Palette (the atmosphere)" },
            {
                type: "p",
                text: "I use AI-assisted generation here (Flux 2 Pro) to explore 20–30 color directions in minutes rather than hours. Then I commit to a single dominant, one accent, and one utility surface — and use them everywhere. Restraint reads as expensive.",
            },
            { type: "h", text: "5 · Anchor (the core pattern)" },
            {
                type: "p",
                text: "The anchor is the one recognizable pattern that repeats through the product — a card style, a hero treatment, a shape language. For NACH it's the dark-glass card with a 1px emerald trace and an inset glow. Once the anchor exists, every new screen takes 20% of the original time.",
            },
            { type: "h", text: "6 · Refine (the obsession)" },
            {
                type: "p",
                text: "This is where average teams stop and premium teams begin. Micro-animations, letterspacing, cursor affordances, loading skeletons, empty states. The last 10% of polish is what turns a good site into a billion-dollar-looking site.",
            },
            { type: "h", text: "Why this works" },
            {
                type: "p",
                text: "Each stage is a decision gate. No pixels ship from a stage until the previous one is locked. It eliminates the 'three weeks of aimless iteration' that drains most agency budgets — and it scales from a single landing page to a full product.",
            },
            {
                type: "cta",
                text: "Want this workflow applied to your brand? Book a free design audit.",
                href: "/#contact",
            },
        ],
    },
];

export const getPostBySlug = (slug) =>
    BLOG_POSTS.find((p) => p.slug === slug) || null;
