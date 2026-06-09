/**
 * Authoritative content layer for hometown.cool Next.js site.
 * ALL text here is copied verbatim from ./migration-files/content-raw.md
 * (with ONLY the placeholder cleanups explicitly called for in the source notes).
 * Do not rewrite, expand, or improve marketing copy.
 */

export const business = {
  name: "Home Town Heating & Cooling",
  address: "241 Hedges Pond Rd, Plymouth, MA 02360",
  phone: "(774) 454-0290",
  email: "mike@hometown.cool",
  hours: "Mon–Fri, 7am – 3pm",
  serviceArea: "Plymouth and surrounding areas",
} as const;

export const social = {
  facebook: "https://www.facebook.com/hometowncool/",
  // X/Twitter and Instagram referenced in source but no confirmed hrefs in live scrape.
  // Using conventional handle as placeholder; update when exact URLs provided.
  x: "https://x.com/hometowncool",
  instagram: "#", // TODO: provide real URL
} as const;

export const footerLinks = {
  siteMap: [
    { label: "Home", href: "/" },
    { label: "Contact Us", href: "/contact" },
    { label: "Services", href: "/services" },
    { label: "Service Areas", href: "/service-areas" },
  ],
  quick: [
    { label: "Free Estimate", href: "#estimate", action: "modal" as const },
    { label: "Customer Reviews", href: "/reviews" },
    { label: "Media", href: "/media" },
  ],
} as const;

/** Home page content (verbatim where possible) */
export const homeContent = {
  hero: "At Home Town, we pride ourselves on delivering top-notch HVAC solutions for Plymouth and surrounding areas.",
  coolingTeaser:
    "Beat the heat with Home Town's top-notch cooling services. New installation, repair, or maintenance for existing systems — our team of certified experts is dedicated to keeping your home or business cool and comfortable.",
  missionTitle: "Our Mission & Values",
  mission:
    "At Home Town Heating & Cooling, our mission is to provide exceptional heating, ventilation, and air conditioning services that ensure the comfort, health, and satisfaction of our customers. We are committed to delivering innovative, energy-efficient solutions and top-quality workmanship through our team of skilled professionals.\n\nOur goal is to build lasting relationships with our clients by exceeding their expectations, offering reliable and timely service, and maintaining the highest standards of integrity and excellence in everything we do. We strive to create a comfortable and sustainable indoor environment for homes and businesses alike, contributing positively to the Plymouth community and the surrounding areas.",
} as const;

/** Services page - cleaned per source notes */
export const servicesContent = {
  // Cleaned: replaced [HVAC Company Name] + noted phone fix as instructed in source
  intro:
    "Stay warm and comfortable all winter long with Home Town Heating & Cooling's comprehensive heating services. We offer a full range of heating solutions designed to meet your specific needs and ensure your home or business remains cozy and energy-efficient throughout the colder months.",
  ctaNote: "Schedule a Free Inspection — (774) 454-0290",
  services: [
    {
      title: "Heating System Installation",
      body: "Whether you're looking to install a new heating system or replace an old one, our expert technicians provide top-quality installation services. We work with a variety of heating systems, including furnaces, boilers, heat pumps, and radiant heating systems, ensuring the perfect fit for your property.",
    },
    {
      title: "Heating System Repair",
      body: "When your heating system breaks down, you need fast and reliable repair services. Our certified technicians are available 24/7 to diagnose and fix any issues, restoring warmth to your home or business quickly and efficiently. We handle all types of heating system repairs, from minor fixes to major overhauls.",
    },
    {
      title: "Heating System Maintenance",
      body: "Regular maintenance is essential for keeping your heating system running smoothly and efficiently. Our maintenance services include thorough inspections, cleaning, and tuning of your system to prevent breakdowns and extend its lifespan. We offer customizable maintenance plans to fit your schedule and budget.",
    },
    {
      title: "Emergency Heating Services",
      body: "Heating emergencies can happen at any time, and we're here to help. Our emergency heating services are available around the clock to address urgent issues and ensure your comfort and safety. We respond promptly to all emergency calls and provide reliable solutions to get your heating system back up and running.",
    },
    {
      title: "Energy-Efficient Upgrades",
      body: "Looking to improve your heating system's efficiency and reduce energy costs? We offer energy-efficient upgrades, including programmable thermostats, high-efficiency units, and smart home integration. Our experts can help you choose the best options for maximizing comfort and savings.",
    },
    {
      title: "Indoor Air Quality Solutions",
      body: "A well-functioning heating system is crucial for maintaining good indoor air quality. We provide a range of solutions to improve air quality, including humidifiers, air purifiers, and ventilation systems, ensuring a healthier and more comfortable indoor environment.",
    },
    {
      title: "Air Conditioning Repair",
      body: "When your AC system isn't performing as it should, you can count on us for prompt and effective repairs. Our certified technicians are available to diagnose and resolve cooling issues quickly.",
    },
  ],
} as const;

/** Mass Save page - verbatim */
export const massSaveContent = {
  intro:
    "The **Mass Save** program is a collaborative energy efficiency initiative in Massachusetts, aimed at helping residents, businesses, and communities reduce energy consumption and costs. It is sponsored by a collection of the state's gas and electric utility companies and energy efficiency service providers, such as National Grid, Eversource, Cape Light Compact, and others.",
  features: [
    {
      title: "Energy Assessments",
      body: "Mass Save offers free home and business energy assessments. During these assessments, experts evaluate the building's energy use and provide recommendations for efficiency improvements.",
    },
    {
      title: "Rebates and Incentives",
      body: "The program provides rebates and financial incentives for energy-efficient appliances, HVAC systems, water heaters, insulation, windows, and lighting. These rebates help reduce the upfront cost of purchasing more efficient equipment.",
    },
    {
      title: "Discounts and Instant Savings",
      body: "Customers can take advantage of discounts on energy-efficient products like LED bulbs, thermostats, and smart power strips. Often, these products are available at reduced prices in retail stores or through the Mass Save online marketplace.",
    },
    {
      title: "Weatherization and Insulation Services",
      body: "Mass Save offers discounts on insulation and weatherization services. By improving insulation, homeowners and businesses can reduce heating and cooling costs.",
    },
    {
      title: "Heat Pump Programs",
      body: "Financial incentives are available for installing energy-efficient heating and cooling systems, such as air-source or ground-source heat pumps, which reduce reliance on fossil fuels.",
    },
    {
      title: "Income-Eligible Programs",
      body: "Special programs are available for low- and moderate-income households to ensure that everyone can benefit from energy-saving measures, often at no cost.",
    },
    {
      title: "Financing Options",
      body: "Mass Save provides access to 0% interest financing for qualifying energy-efficient upgrades through the *Mass Save HEAT Loan Program*. This helps spread out the cost of energy-efficient improvements over time.",
    },
    {
      title: "Business Programs",
      body: "The program also extends to businesses, offering customized energy-saving recommendations, financial incentives, and support for commercial energy projects.",
    },
  ],
  goals: [
    {
      title: "Energy Reduction",
      body: "To help the state meet its ambitious energy and carbon reduction goals by promoting energy-efficient practices.",
    },
    {
      title: "Cost Savings",
      body: "To lower energy bills for Massachusetts residents and businesses by reducing energy consumption.",
    },
    {
      title: "Environmental Impact",
      body: "To contribute to the state's climate goals by lowering greenhouse gas emissions through energy efficiency.",
    },
  ],
  closing:
    "Mass Save is part of Massachusetts' broader effort to transition to a more sustainable energy future, making it one of the leading states in energy efficiency in the U.S.",
} as const;

/** About Us - verbatim (note: nearly identical to mission on Home) */
export const aboutContent = {
  heading: "Offering the Most Professional HVAC Services",
  body:
    "At Home Town Heating & Cooling, our mission is to provide exceptional heating, ventilation, and air conditioning services that ensure the comfort, health, and satisfaction of our customers. We are committed to delivering innovative, energy-efficient solutions and top-quality workmanship through our team of skilled professionals.\n\nOur goal is to build lasting relationships with our clients by exceeding their expectations, offering reliable and timely service, and maintaining the highest standards of integrity and excellence in everything we do. We strive to create a comfortable and sustainable indoor environment for homes and businesses alike, contributing positively to the Plymouth community and the surrounding areas.",
  cta: "Schedule a Free Inspection",
} as const;

/** Contact Us - verbatim */
export const contactContent = {
  intro:
    "Got questions about your heating or cooling system? Need expert advice or assistance with a service request? We're here to help! Our dedicated team of HVAC professionals is ready to provide you with the information and support you need.",
  details: {
    address: business.address,
    phone: business.phone,
    hours: "Mon–Friday: 7am – 3pm",
  },
  mapNote: "Includes a Plymouth County service-area map image.",
  faq: [
    {
      q: "What services do you offer?",
      a: "We offer a comprehensive range of HVAC services, including installation, repair, and maintenance of heating, cooling, and ventilation systems. Our services cover air conditioners, furnaces, heat pumps, ductless systems, and indoor air quality solutions.",
    },
    {
      q: "How often should I have my HVAC system serviced?",
      a: "We recommend having your HVAC system serviced at least twice a year: once in the spring for your cooling system and once in the fall for your heating system. Regular maintenance ensures optimal performance and helps prevent costly breakdowns.",
    },
    {
      q: "What are the signs that my HVAC system needs repair?",
      a: "Common signs that your HVAC system may need repair include unusual noises, poor airflow, inconsistent temperatures, high energy bills, and frequent cycling on and off. If you notice any of these issues, it's best to contact us for a professional inspection.",
    },
    {
      q: "How do I choose the right HVAC system for my home?",
      a: "Choosing the right HVAC system depends on various factors, including the size of your home, your budget, energy efficiency preferences, and specific comfort needs. Our experts can help you evaluate your options and select the best system for your requirements.",
    },
  ],
  formTitle: "Send Us a Message",
  ctaPhone: "(774) 454-0290",
} as const;

/** Customer Reviews - placeholders preserved exactly as flagged */
export const reviewsContent = {
  heading: "What People Are Saying",
  placeholderWarning:
    "⚠️ All testimonials below are Lorem ipsum placeholders in the source. Replace with real customer reviews before migration.",
  testimonials: [
    {
      quote:
        "Nulla quis lorem ut libero malesuada feugiat. Vivamus magna justo, lacinia eget consectetur sed, convallis at tellus. Vivamus suscipit tortor eget felis porttitor volutpat. Lorem ipsum dolor sit amet",
    },
    {
      quote:
        "Nulla quis lorem ut libero malesuada feugiat. Vivamus magna justo, lacinia eget consectetur sed, convallis at tellus. Vivamus suscipit tortor eget felis porttitor volutpat. Lorem ipsum dolor sit amet",
    },
    {
      quote:
        "Nulla quis lorem ut libero malesuada feugiat. Vivamus magna justo, lacinia eget consectetur sed, convallis at tellus. Vivamus suscipit tortor eget felis porttitor volutpat. Lorem ipsum dolor sit amet",
    },
  ],
  contactBlock: {
    address: business.address,
    note: 'Includes a "Send a Message" form.',
  },
} as const;

/** Media page - minimal per source */
export const mediaContent = {
  note: "This page currently has no real media content — only a Contact block and form.",
  contactBlock: {
    call: business.phone,
    address: business.address,
  },
  formFieldsNote: "Fields: Name, Email Address, Message",
} as const;

/** Shared inquiry form labels */
export const formContent = {
  defaultTitle: "Send Us a Message",
  estimateTitle: "Get a Free Estimate",
  inspectionTitle: "Schedule a Free Inspection",
  fields: {
    name: "Name",
    email: "Email Address",
    phone: "Phone (optional)",
    message: "Message",
  },
  submit: "Submit",
  success: "Thank you! We'll contact you shortly.",
} as const;
