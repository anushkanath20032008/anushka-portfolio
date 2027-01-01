import type { Content } from '../types';

// Bundled snapshot of the portfolio content. Used as the Supabase seed source
// and as the fallback when Supabase is unreachable or not configured.
export const SNAPSHOT: Content = {
  profile: {
    name: 'Anushka Nath',
    headline: 'Serial blue-sky thinker, trying my hand at building.',
    positioning: 'Learning a bit of everything and trusting the dots will connect. They only ever make sense looking backwards.',
    summary:
      'Owned a ₹3 Cr audit & advisory portfolio across 65+ engagements, then started building: live apps, an AI app for dance studios, and a leadership role in the AI & Analytics Club. Drawn to structuring fast-scaling B2B businesses and leading 0-to-1 initiatives in tech.',
    email: 'nath.anushka26@gmail.com',
    linkedin: 'https://www.linkedin.com/in/anushkanath/',
    instagram: 'https://www.instagram.com/uhhhnushka_0.o/',
    github: 'https://github.com/anushkanath20032008',
    location: 'Gurgaon / Bengaluru / Kochi, India',
    resumeUrl: 'cv/Anushka-Nath-CV.pdf',
  },

  folders: [
    { slug: 'work-experience', label: 'Work Experience', iconKey: 'work', sort: 1, source: 'master-cv' },
    { slug: 'builds', label: 'Builds', iconKey: 'builds', sort: 2, source: 'added' },
    { slug: 'education', label: 'Education', iconKey: 'education', sort: 3, source: 'master-cv' },
    { slug: 'internships', label: 'Internships', iconKey: 'internships', sort: 4, source: 'master-cv' },
    { slug: 'academic-projects', label: 'Academic Projects', iconKey: 'academic', sort: 5, source: 'master-cv' },
    { slug: 'achievements', label: 'Achievements', iconKey: 'achievements', sort: 7, source: 'master-cv' },
    { slug: 'certifications', label: 'Certifications', iconKey: 'certifications', sort: 8, source: 'master-cv' },
    { slug: 'extra-curricular', label: 'Extra-curricular', iconKey: 'extra', sort: 9, source: 'master-cv' },
    { slug: 'interests-skills', label: 'Interests & Skills', iconKey: 'skills', sort: 10, source: 'master-cv' },
  ],

  entries: [
    // ---- Work Experience
    {
      id: 'crowe',
      folder: 'work-experience',
      slug: 'crowe-advisory',
      title: 'Project Coordinator → Customer Lifecycle Manager',
      org: 'Crowe Advisory Services (India) LLP',
      role: 'Project Coordinator',
      period: "Jul'24 – Jun'26",
      location: 'Kochi, Kerala',
      kind: 'work',
      sort: 1,
      body: {
        images: [{ src: 'img/crowe-award.jpg', alt: 'Anushka receiving a thank-you plaque from the Crowe team', caption: 'Thank-you plaque from the Crowe team', pos: '30% 60%' }],
        summary:
          'Cybersecurity and assurance practice (VAPT, architecture and code review, digital forensics, SOC 1/2, ISAE 3000/3402). The practice scaled 3x in engagement volume while I moved from coordinating projects to managing the customer lifecycle.',
        gap: 'Ad-hoc quality practices, no real-time view of revenue, utilisation or profitability, and a profitability leak in Vulnerability Assessment.',
        system:
          'Modelled executive dashboards from scratch, designed a quality management system to meet an international standard mandate, and rebuilt delivery workflows and capacity planning.',
        result: '₹3 Cr portfolio, 65+ engagements, 30% faster turnaround, 1.5x resource utilisation, ~26% lead conversion.',
        metrics: ['₹3 Cr portfolio', '65+ engagements', '30% faster turnaround', '1.5x utilisation', '~26% lead conversion'],
      },
    },
    {
      id: 'stepping-stone',
      folder: 'work-experience',
      slug: 'the-stepping-stone',
      title: 'The Stepping Stone (field notes)',
      org: 'Essay',
      period: 'Autumn 2024',
      kind: 'writing',
      sort: 2,
      body: {
        summary:
          'Observations on high-velocity execution and accountability: what cross-functional operations looks like behind the scenes.',
        bullets: [
          "You will never have as much authority as you have responsibility. The only currency that works is rapport.",
          "Authority vs. responsibility: you earn attention by showing up early enough, often enough, and being useful enough that people choose to listen.",
          "Problem solver and operational leverage: you absorb what has no owner, and if you can defend your reasoning you can move leadership.",
          "Stepping stone, not destination: being in every room is access, and what you do with it is up to you.",
        ],
        tags: ['operations', 'strategy', 'field notes'],
      },
    },

    // ---- Builds
    {
      id: 'choreostudio',
      folder: 'builds',
      slug: 'choreostudio',
      title: 'ChoreoStudio',
      role: 'Founder & Builder',
      period: '2026',
      kind: 'build',
      status: 'live',
      sort: 1,
      body: {
        summary:
          'An AI-assisted operations app for independent dance studios in India: students, guardians, batches, attendance, individual fee plans, a payments ledger, and WhatsApp reminders, with a simple link for families.',
        gap: 'Independent dance studios run on WhatsApp groups and notebooks, so fees, attendance and reminders slip.',
        system:
          'A scrapbook-style studio app: batches describe where a student dances, fee plans describe what each student owes, and families see classes, attendance and balance from one link.',
        result: 'Live at choreostudio.live with a free first month for studios.',
        links: [{ label: 'Open ChoreoStudio', url: 'https://choreostudio.live' }],
        images: [
          { src: 'img/choreo-hero.png', alt: 'ChoreoStudio landing page: Less chasing, more dancing', caption: 'The landing page', pos: 'top' },
          { src: 'img/choreo-tall.png', alt: 'ChoreoStudio fee estimate calculator', caption: 'Fee calculator for studio owners', pos: '50% 24%' },
        ],
        tags: ['AI app', 'dance studios', 'live'],
      },
    },
    {
      id: 'homebody',
      folder: 'builds',
      slug: 'homebody',
      title: 'HomeBody',
      role: 'Designer & Builder',
      kind: 'build',
      status: 'live',
      sort: 2,
      body: {
        summary:
          'An au-pair inspired matching platform: verified students get affordable accommodation, and urban families get flexible domestic support.',
        gap: 'Acute shortage of affordable, safe student housing in metros, alongside families struggling to find trustworthy household help.',
        system:
          'A two-sided matching ecosystem where students exchange structured help for a stay with vetted host families, with mutual verification and schedule compatibility.',
        result: 'Live MVP with onboarding, compatibility filtering and profile verification.',
        links: [{ label: 'Open HomeBody', url: 'https://homebodyindia.lovable.app' }],
        tags: ['marketplace', 'AI-assisted', 'Lovable', 'Supabase'],
      },
    },
    {
      id: 'scribbleverse',
      folder: 'builds',
      slug: 'scribbleverse',
      title: 'Scribbleverse',
      role: 'Game Designer & Builder',
      kind: 'build',
      status: 'live',
      sort: 3,
      body: {
        summary:
          "A multiplayer 'exquisite corpse' drawing game: players sketch sequential canvas segments blind, then reveal the whole creature together.",
        gap: 'Party games are either fiercely competitive or intimidating to non-artists.',
        system: 'Room-based play for 3 to 8 players with folded-edge guides, timed turns and a joint reveal.',
        result: 'Live and playable with room codes and exportable canvases.',
        links: [{ label: 'Play Scribbleverse', url: 'https://scribblverse.lovable.app' }],
        tags: ['game design', 'real-time', 'canvas'],
      },
    },
    {
      id: 'style-dna',
      folder: 'builds',
      slug: 'style-dna',
      title: 'Style DNA',
      role: 'AI Designer & Builder',
      kind: 'build',
      status: 'live',
      sort: 4,
      body: {
        summary:
          'An AI jewellery discovery engine that reads saved inspiration photos and returns a curated wishlist with a reason for each match.',
        gap: "Shoppers can't put their taste into a search box, and style quizzes give generic results.",
        system:
          'Upload 10-20 inspiration images; the model extracts colour harmony, metal finishes, geometry and design eras, then explains why each item fits.',
        result: 'Live prototype with an upload queue, style profile and explainable recommendations.',
        links: [{ label: 'Open Style DNA', url: 'https://vestelle.lovable.app' }],
        tags: ['AI-assisted', 'e-commerce', 'vision'],
      },
    },

    // ---- Education
    {
      id: 'mu',
      folder: 'education',
      slug: 'masters-union',
      title: 'PGP in Technology & Business Management',
      org: "Masters' Union",
      period: '2026 – Present',
      location: 'Gurgaon',
      kind: 'education',
      sort: 1,
      body: { summary: 'Postgraduate programme in technology and business management.' },
    },
    {
      id: 'sju',
      folder: 'education',
      slug: 'st-josephs',
      title: 'B.A. Economics & Industrial Relations',
      org: "St. Joseph's University",
      period: '2021 – 2024',
      location: 'Bengaluru',
      kind: 'education',
      sort: 2,
      body: {
        summary: 'CGPA 8.89. Editor of Aatmasaat Vol. 4 (School of Humanities & Social Sciences newsletter). College Gold Medalist in German.',
        metrics: ['CGPA 8.89'],
      },
    },
    {
      id: 'primus',
      folder: 'education',
      slug: 'primus',
      title: 'IGCSE and AS/A Levels',
      org: 'Primus Public School',
      period: '2019 – 2021',
      location: 'Bengaluru',
      kind: 'education',
      sort: 3,
      body: {
        summary: 'IGCSE Class 10 (PCMB) 90.63%ile. Classes 11 and 12 (PCM) 89.50%ile. Four-year Diwali dance competition winner.',
        metrics: ['90.63%ile (Class 10)', '89.50%ile (Class 11-12)'],
      },
    },

    // ---- Internships
    {
      id: 'medigrow',
      folder: 'internships',
      slug: 'medigrow',
      title: 'Business Development Intern',
      org: 'MediGrow',
      period: "Feb'24 – Mar'24",
      location: 'Dubai (remote)',
      kind: 'internship',
      sort: 1,
      body: {
        summary: 'Expanded the prospect pipeline for a healthcare marketing startup through targeted market research and outreach.',
        bullets: [
          'Lead generation and market research via targeted data scraping and prospect identification.',
          'Prepared and delivered proposals; handled coordination and scheduling.',
          'LinkedIn outreach and networking to strengthen industry connections.',
          'Supported discussions on business expansion strategies for the start-up.',
        ],
      },
    },
    {
      id: 'kloudmate',
      folder: 'internships',
      slug: 'kloudmate',
      title: 'Sales & Marketing Intern',
      org: 'KloudMate',
      period: "Jan'23 – Dec'23",
      location: 'Bengaluru',
      kind: 'internship',
      sort: 2,
      body: {
        summary: 'Built B2B prospect pipelines through targeted segmentation and outbound outreach.',
        bullets: [
          'Identified prospects using tools like Intricately.',
          'Cold outreach to decision-makers using Lusha and Apollo for B2B contact intelligence.',
          'Kept records of client interactions and pipeline activity in HubSpot.',
          'Market research and competitor analysis to support strategy.',
        ],
      },
    },

    // ---- Academic projects
    {
      id: 'book-the-gap',
      folder: 'academic-projects',
      slug: 'book-the-gap',
      title: 'Book The Gap',
      org: 'Global Perspectives academic team project',
      role: 'Team Member',
      period: '2019',
      location: 'Bengaluru',
      kind: 'project',
      sort: 1,
      body: {
        summary:
          'Field research and educator interviews led the team to set up a multilingual library for Grades 1-5 at an underfunded government school.',
        gap: 'Lack of prioritisation and funding for public education left a government school without reading resources.',
        system:
          'Used-book drives across school and apartment communities, resold to raise funds, then bought English, Kannada and Hindi books after talking to the headteacher; co-created a website and produced a documentary.',
        result: 'A working library for Grades 1-5 and a documentary raising awareness of educational inequity.',
        links: [
          { label: 'Initiative website', url: 'https://bookthegap.weebly.com/' },
          { label: 'Documentary', url: 'https://www.youtube.com/watch?v=yPln43BsJro' },
        ],
      },
    },

    {
      id: 'dropshipping',
      folder: 'academic-projects',
      slug: 'dropshipping',
      title: 'ShopKar',
      org: "Dropshipping venture, Team Black Pearl, Masters' Union",
      role: 'Team member, led creatives & brand',
      period: "Jul'26-Sep'26",
      location: 'Delhi NCR & Bengaluru',
      kind: 'project',
      sort: 2,
      body: {
        summary:
          "A dropshipping venture that only started selling once we stopped chasing clicks and went where people could see and touch the product.",
        gap: 'Meta ads drew 1.7K impressions but only 2 website orders. The problem was trust, not reach: buyers would not pay a store they had never heard of.',
        system:
          'We moved from the Shopify store to branded offline stalls across Delhi NCR, sourcing from Delhi wholesale markets across 5 product categories, and closed a high-ticket iPad sale. When vendors ran late I switched suppliers and re-planned stock around each stall date. I led creatives, product shoots and catalogue design so the brand looked the same on Instagram, the store and the stalls, and opened a new channel in Bengaluru through my own network.',
        result: 'More than ₹1 lakh in sales, at 29-40% weekly gross margins.',
        metrics: ['₹1L+ in sales', '29-40% weekly gross margin', '₹12K+ closed personally'],
        tags: ['e-commerce', 'pivot', 'brand & creatives', 'sourcing'],
        images: [
          { src: 'img/shopkar/stall-night.webp', alt: 'Anushka and two teammates behind the ShopKar stall at night, with jewellery, lanyards and ceramics on the table', caption: 'Setting up our stall' },
          { src: 'img/shopkar/mela-team.webp', alt: 'Anushka with her team and the college founder at the dropshipping mela', caption: 'At the college dropshipping mela, with our founder' },
          { src: 'img/shopkar/poster.webp', alt: 'ShopKar "Coming soon" poster with the tagline Jewels that speak you', caption: 'One of our posters' },
          { src: 'img/shopkar/selling-table.webp', alt: 'Anushka and two teammates at a table of jewellery with a payment QR code', caption: 'Selling on campus' },
          { src: 'img/shopkar/lanyard.webp', alt: 'Anushka with a customer after selling a phone lanyard', caption: 'Selling a phone lanyard', pos: '50% 40%' },
          { src: 'img/shopkar/bracelet.webp', alt: 'Anushka with a customer after selling a bracelet', caption: 'Selling a bracelet', pos: '50% 30%' },
        ],
      },
    },
    {
      id: 'vip-formal-wear',
      folder: 'academic-projects',
      slug: 'womens-formal-wear',
      title: "Women's formal wear venture",
      org: "Venture Initiation Program (VIP), Masters' Union",
      role: 'Co-founder',
      period: "Oct'26-present",
      location: 'Delhi NCR',
      kind: 'project',
      status: 'in progress',
      sort: 3,
      body: {
        summary:
          'A venture that began as occasion wear and became formal wear after an investor told us the first idea would sit on our shelves.',
        gap: 'Embroidery-heavy occasion wear is bought once, costs a lot, is hard to sell online and impossible to forecast. Stocking it meant betting money on guesses.',
        system:
          'We pitched the idea to an angel investor, took the feedback seriously and pivoted to formal wear. Then we costed it properly: about ₹10K per sample from Delhi NCR markets, about ₹3K a piece from a contract manufacturer, and fabric, fit and feel tested through a co-founder’s textile shop. To understand the problem we spoke to 60 women, 40 of them in depth.',
        result: 'Avoided about ₹75K of stock risk by pivoting before committing to a 25-piece minimum order. Market research and new designs are underway.',
        metrics: ['60 women spoken to', '40 in-depth interviews', '₹75K stock risk avoided'],
        tags: ['customer research', 'pivot', 'unit costing', 'in progress'],
      },
    },
    {
      id: 'one8-heatproof',
      folder: 'academic-projects',
      slug: 'one8-heatproof',
      title: 'one8 HEATPROOF',
      org: "one8 One Day Challenge, Team Underdogs, Masters' Union",
      role: 'Led consumer research & segmentation',
      period: "Dec'26",
      location: 'Gurgaon',
      kind: 'project',
      sort: 4,
      body: {
        summary:
          "A one-day brand challenge for one8. Our team pitched HEATPROOF, a gym-to-desk tee rated for heat (H35, H40, H45), so there is no visible sweat between a 7 am workout and a 10 am meeting. \"Heat doesn't get a vote.\"",
        gap: "60% of people are embarrassed by sweat marks, and 1 in 3 workers skip workday exercise to avoid looking sweaty. Yet none of one8's 221 apparel pieces made a claim about heat.",
        system:
          "I led the consumer research and segmentation. I built an evidence wall from 29 public posts, scored five need-based segments and picked \"workday movers\": people who train before work and go straight to the office. Then I sized the market, from 230M gym members worldwide to 12.3M in India and about 0.87M who train and work in tech. The team built the rest on that: positioning (parity on wicking, difference on proof), lab and city wear tests, a creator and office-league launch, and a ₹2,499 price that keeps GST at 5%.",
        result: 'Shortlisted in the top 8 of 54 teams. We did not place in the final ranking.',
        metrics: ['Top 8 of 54 teams', '5 need-based segments scored', '29-post evidence wall'],
        tags: ['consumer research', 'segmentation', 'market sizing', 'brand strategy'],
        images: [
          { src: 'img/one8/presenting-targeting.webp', alt: 'Anushka presenting the category choice and targeting slide, with market sizing from 230M gym members down to 26K buyers', caption: 'Presenting who we target first, and how big that market is' },
          { src: 'img/one8/presenting-proposition.webp', alt: 'Anushka presenting the HEATPROOF core proposition slide with the H35, H40 and H45 ratings', caption: 'The proposition: rated, not claimed' },
          { src: 'img/one8/team-qa.webp', alt: 'Anushka answering a question on stage beside her three Team Underdogs teammates', caption: 'Team Underdogs taking questions' },
          { src: 'img/one8/finalists.webp', alt: 'Group photo of participants and judges on stage at the one8 One Day Challenge', caption: 'Everyone on stage at the end of the day, 7 Dec 2026' },
        ],
      },
    },

    // ---- Achievements
    {
      id: 'iim-case-comps',
      folder: 'achievements',
      slug: 'iim-campus-finals',
      title: 'Two IIMs, two campus finals',
      org: 'IIM Jammu · IIM Lucknow',
      period: '2026',
      location: 'Jammu · Noida',
      kind: 'competition',
      sort: 0,
      body: {
        summary: "Selected for the on-campus finals at two IIM competitions. At IIM Jammu's E-Summit Ideation Arena, we pitched SmartPet, a device that lets owners play with their pets even when they're away from home. At IIM Lucknow, we took on Blue Yonder's supply chain case.",
        result: 'Invited to pitch on campus at both.',
        metrics: ['2 campus finals', 'SmartPet pitch', 'Blue Yonder supply chain case'],
        tags: ['case competition', 'pitching', 'strategy'],
        images: [
          {
            src: 'img/casecomps/iimj-pitch.webp',
            alt: 'Anushka pitching the SmartPet market slide with a teammate at the IIM Jammu E-Summit Ideation Arena',
            caption: 'Pitching SmartPet at IIM Jammu',
          },
          {
            src: 'img/casecomps/iiml-campus.webp',
            alt: 'Anushka standing beside the IIM Lucknow Noida Campus sign',
            caption: 'IIM Lucknow, Noida campus, for the Blue Yonder final',
          },
        ],
      },
    },
    {
      id: 'german-gold',
      folder: 'achievements',
      slug: 'german-gold-medal',
      title: 'Gold Medal in German',
      org: "St. Joseph's University",
      period: "Jun'24",
      kind: 'achievement',
      sort: 1,
      body: { summary: 'College gold medalist in German.' },
    },
    {
      id: 'diwali-dance',
      folder: 'achievements',
      slug: 'diwali-dance',
      title: 'Inter-house Diwali dance winners',
      org: 'Primus Public School',
      period: "Jun'18 – Jun'21",
      kind: 'achievement',
      sort: 2,
      body: { summary: 'Winners four consecutive years.' },
    },

    // ---- Certifications
    ...[
      ['KICKOFF Project Management', 'Project Management Institute (PMI)', '2025'],
      ['AI Tools Workshop', 'Be10X', '2026'],
      ['Corporate Finance', 'Verzeo', '2022'],
      ['Digital Marketing & Advertising', "St. Joseph's University", '2022'],
      ['Introduction to Artificial Intelligence', 'Infosys Springboard', '2022'],
      ['Big Data, Artificial Intelligence, and Ethics', 'Coursera - UC Davis', '2022'],
      ['Artificial Intelligence and Machine Learning Fundamentals', 'Infosys Springboard', '2022'],
      ['Hands-on Artificial Intelligence with TensorFlow', 'Infosys Springboard', '2022'],
    ].map(([title, org, period], i) => ({
      id: `cert-${i + 1}`,
      folder: 'certifications',
      slug: `cert-${i + 1}`,
      title,
      org,
      period,
      kind: 'certification',
      sort: i + 1,
      body: {},
    })),

    // ---- Extra-curricular
    {
      id: 'sinchan',
      folder: 'extra-curricular',
      slug: 'sinchan-kurumutu',
      title: 'Sinchan NGO: Project Kurumutu',
      role: 'Volunteer',
      period: '2020 – 2022',
      location: 'Bengaluru',
      kind: 'volunteering',
      sort: 1,
      body: {
        summary: 'Urban-rural peer-learning initiative for English and digital literacy.',
        gap: 'Learners had gaps in conversational English and digital literacy, and rote methods led to drop-off.',
        system:
          'Designed peer-learning sessions with visual story pedagogy tied to learners’ lived experience, standardised session structures across cohorts, and onboarded volunteers.',
        result:
          'Programme scaled across cohorts; I led the rebranding of Project Lahanti as Kurumutu. Acknowledged in a published reflection by the project founder.',
      },
    },
    {
      id: 'newsletter',
      folder: 'extra-curricular',
      slug: 'newsletter-editor',
      title: 'Editor, Aatmasaat Vol. 4',
      org: "St. Joseph's School of Humanities & Social Sciences",
      period: '2023',
      kind: 'leadership',
      sort: 2,
      body: { summary: 'Oversaw the editorial team for the quarterly newsletter: content selection, design and layout, editing and proofreading.' },
    },
    {
      id: 'volunteering',
      folder: 'extra-curricular',
      slug: 'community-volunteering',
      title: 'Community volunteering',
      kind: 'volunteering',
      sort: 3,
      body: {
        bullets: [
          'Karunashraya (2020): prepared food for individuals in palliative care.',
          'Samarthanam Trust for the Disabled (2020-21): recorded an audiobook for the visually impaired.',
          'Robinhood Army (2021): held classes for underprivileged children; food and clothing drives.',
        ],
      },
    },
    {
      id: 'class-talk',
      folder: 'extra-curricular',
      slug: 'ted-style-talk',
      title: 'TED-style talk in class',
      org: "Masters' Union",
      period: "Jul'26",
      location: 'Gurgaon',
      kind: 'talk',
      sort: 4,
      body: {
        summary:
          "A 1.5-minute unscripted talk in class, early in my time at Masters' Union. Our professor is a TED speaker and encouraged us to try it: no topic, no notes, just walk up and say something.",
        result: "I spoke about my road to Masters' Union. It was scary and intimidating, and I went up and did it anyway.",
        tags: ['public speaking'],
        images: [{ src: 'img/ted-talk.webp', alt: 'Anushka speaking to her class in front of a projector screen', caption: 'Mid-talk, about 90 seconds in total', pos: '40% 35%' }],
      },
    },
    {
      id: 'akashvani',
      folder: 'extra-curricular',
      slug: 'akashvani-voice-ai-hackathon',
      title: 'Akashvani.ai voice AI hackathon',
      org: "AI & Analytics Wing, Masters' Union",
      role: "Led the event as VP, standing in for the president",
      period: "Dec'26",
      location: 'Gurgaon',
      kind: 'event',
      sort: 5,
      body: {
        summary:
          "An inter-college voice AI workshop and hackathon run by the AI & Analytics Wing at Masters' Union on 18 Dec 2026. The brief: \"Everyone wants a Jarvis. Build yours.\" Teams had one day to ship a working voice agent, and AI and human judges scored it on real calls.",
        result: '30 teams built and launched voice agents. The winning team took home ₹10,000.',
        metrics: ['30 teams', 'Inter-college', 'One day to ship'],
        tags: ['voice AI', 'hackathon', 'event'],
        images: [
          { src: 'img/akashvani/podium.webp', alt: 'Anushka at the podium beside the speaker, with the hackathon countdown timer on the screen behind them', caption: 'On stage with the clock running' },
          { src: 'img/akashvani/room.webp', alt: 'A full lecture hall of students working on laptops during the hackathon', caption: 'A full room of builders' },
          { src: 'img/akashvani/with-speaker.webp', alt: 'Anushka talking to the room, standing beside the seated speaker', caption: 'With the speaker' },
          { src: 'img/akashvani/winners.webp', alt: 'Anushka with the winning team and judges, holding the ₹10,000 winner cheque', caption: 'The winning team and their ₹10,000 cheque' },
          { src: 'img/akashvani/thank-you.webp', alt: "Anushka with the speaker and a colleague, holding a Masters' Union gift bag", caption: 'Thanking the speaker' },
        ],
      },
    },

    // ---- Interests: art & craft
    {
      id: 'art-sketchbook',
      folder: 'interests-skills',
      slug: 'art',
      title: 'Art & craft',
      kind: 'art',
      sort: 1,
      body: {
        summary: 'Ink, acrylic, watercolour and air-dry clay. Made for fun, mostly in the gaps between everything else.',
        images: [
          { src: 'img/art/birds.webp', alt: 'Birds in ink', caption: 'Birds in ink' },
          { src: 'img/art/mandala.webp', alt: 'Pink pen mandala', caption: 'Pink pen mandala' },
          { src: 'img/art/portrait-green.webp', alt: 'Portrait in acrylic', caption: 'Portrait in acrylic' },
          { src: 'img/art/taxi-bookmark.webp', alt: 'Yellow taxi bookmark', caption: 'Yellow taxi bookmark' },
          { src: 'img/art/still-life.webp', alt: 'Still life with an 8-ball', caption: 'Still life with an 8-ball' },
          { src: 'img/art/guitar.webp', alt: 'Guitar duet', caption: 'Guitar duet' },
          { src: 'img/art/in-progress.webp', alt: 'Painting in progress', caption: 'Painting in progress' },
          { src: 'img/art/clay-pair.webp', alt: 'Clay bunny and octopus', caption: 'Clay bunny and octopus' },
          { src: 'img/art/ink-face.webp', alt: 'Ink portrait', caption: 'Ink portrait' },
          { src: 'img/art/clay-cat.webp', alt: 'Clay cat', caption: 'Clay cat' },
        ],
        tags: ['sketching', 'acrylic', 'watercolour', 'air-dry clay'],
      },
    },

    // ---- Interests: dance and gymnastics
    {
      id: 'bharatanatyam',
      folder: 'interests-skills',
      slug: 'bharatanatyam',
      title: 'Bharatanatyam',
      kind: 'interests',
      sort: 2,
      body: {
        summary: 'Trained in classical dance for 6+ years.',
        images: [
          { src: 'img/dance/stage-1.webp', alt: 'Bharatanatyam performance, standing pose on stage', caption: 'On stage' },
          { src: 'img/dance/stage-2.webp', alt: 'Bharatanatyam performance at a dance festival', caption: 'Dance festival' },
          { src: 'img/dance/stage-3.webp', alt: 'Bharatanatyam performance, mid-movement', caption: 'Mid-performance' },
        ],
      },
    },
    {
      id: 'gymnastics',
      folder: 'interests-skills',
      slug: 'gymnastics',
      title: 'Gymnastics',
      kind: 'interests',
      sort: 3,
      body: { summary: 'Took it up as an adult, deliberately choosing to be a beginner again.' },
    },
  ],

  metrics: [
    { label: 'Portfolio owned', value: '₹3 Cr', sublabel: 'across EMEA, APAC & the Americas' },
    { label: 'Engagements', value: '65+', sublabel: 'audit & advisory' },
    { label: 'Faster turnaround', value: '30%', sublabel: 'through workflow redesign' },
    { label: 'Resource utilisation', value: '1.5x', sublabel: '15+ auditors' },
    { label: 'Lead conversion', value: '~26%', sublabel: 'stronger solutioning' },
    { label: 'Apps built', value: '4', sublabel: '3 live, 1 in development' },
  ],

  now: [
    {
      id: 'now-choreo',
      label: 'ChoreoStudio',
      short: 'Choreo',
      kind: 'building',
      statusText: 'Live: fee tracking for dance studios',
      progress: 55,
      detail:
        'An operations app for independent dance studios in India: students, batches, attendance, fee plans, a payments ledger and WhatsApp reminders. Live at choreostudio.live.',
    },
    {
      id: 'now-club',
      label: 'AI & Analytics Club',
      short: 'Club VP',
      kind: 'role',
      statusText: 'New: Vice President',
      detail: 'Recently became Vice President of the AI & Analytics Club.',
    },
    {
      id: 'now-mu',
      label: "Masters' Union",
      short: "Masters' Union",
      kind: 'note',
      statusText: 'PGP in Technology & Business Management',
      detail: 'Currently pursuing the PGP in Technology & Business Management at Masters\' Union, Gurgaon.',
    },
  ],

  skills: [
    ...[
      'Customer Lifecycle Management',
      'Strategic Planning',
      'Program Management',
      'Business Operations',
      'Stakeholder Management',
      'Cross-functional Collaboration',
      'Process Improvement',
      'Business Analysis',
      'Capacity Planning',
    ].map((name) => ({ group: 'business' as const, name })),
    ...[
      'Advanced Excel',
      'Dashboarding & KPI Tracking',
      'CRM (HubSpot, Zoho)',
      'Microsoft Planner',
      'Wrike',
      'Basic Power Automate',
      'Jira',
      'Apollo',
      'Lusha',
      'Canva',
      'PowerPoint',
    ].map((name) => ({ group: 'technical' as const, name })),
  ],
};
