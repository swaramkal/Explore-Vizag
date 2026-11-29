/**
 * Explore Vizag — Verified Initial Dataset
 * Every destination strictly separates geographical groups:
 *   - visakhapatnam-city (Group A: Visakhapatnam City)
 *   - visakhapatnam-district (Group B: Visakhapatnam District)
 *   - nearby-outside-district (Group C: Nearby Destinations Outside Visakhapatnam District)
 *
 * Price verification policy:
 *   - Never invent prices.
 *   - If confirmed free, status = "free" ("Free entry").
 *   - If verified paid, status = "verified" with sourceName, sourceUrl, lastVerifiedDate.
 *   - If unverified, status = "not_verified" ("Entry price: Not verified"). Never use ₹0 for unknown.
 */

export const CATEGORIES = [
  { id: "beaches", icon: "🏖️", en: "Beaches", te: "బీచ్‌లు", hi: "समुद्र तट" },
  { id: "hills-viewpoints", icon: "⛰️", en: "Hills and viewpoints", te: "కొండలు మరియు వ్యూపాయింట్లు", hi: "पहाड़ियाँ और व्यूपॉइंट" },
  { id: "waterfalls", icon: "💧", en: "Waterfalls", te: "జలపాతాలు", hi: "झरने" },
  { id: "temples-spiritual", icon: "🛕", en: "Temples and spiritual places", te: "దేవాలయాలు మరియు ఆధ్యాత్మిక ప్రదేశాలు", hi: "मंदिर और आध्यात्मिक स्थल" },
  { id: "caves", icon: "🪨", en: "Caves", te: "గుహలు", hi: "गुफाएँ" },
  { id: "parks-gardens", icon: "🌿", en: "Parks and gardens", te: "పార్కులు మరియు ఉద్యానవనాలు", hi: "पार्क और उद्यान" },
  { id: "museums-heritage", icon: "🏛️", en: "Museums and heritage", te: "మ్యూజియంలు మరియు వారసత్వ ప్రదేశాలు", hi: "संग्रहालय और विरासत" },
  { id: "wildlife-nature", icon: "🦚", en: "Wildlife and nature", te: "వన్యప్రాణులు మరియు ప్రకృతి", hi: "वन्यजीव और प्रकृति" },
  { id: "food-local", icon: "🍛", en: "Food and local experiences", te: "ఆహారం మరియు స్థానిక అనుభవాలు", hi: "भोजन और स्थानीय अनुभव" },
  { id: "shopping-markets", icon: "🛍️", en: "Shopping and markets", te: "షాపింగ్ మరియు మార్కెట్లు", hi: "खरीदारी और बाज़ार" }
];

export const GEO_GROUPS = [
  {
    id: "visakhapatnam-city",
    code: "A",
    en: "Visakhapatnam City",
    te: "విశాఖపట్నం నగరం",
    hi: "विशाखापत्तनम शहर"
  },
  {
    id: "visakhapatnam-district",
    code: "B",
    en: "Visakhapatnam District",
    te: "విశాఖపట్నం జిల్లా",
    hi: "विशाखापत्तनम जिला"
  },
  {
    id: "nearby-outside-district",
    code: "C",
    en: "Nearby Destinations Outside Visakhapatnam District",
    te: "విశాఖపట్నం జిల్లా వెలుపలి సమీప ప్రదేశాలు",
    hi: "विशाखापत्तनम जिले के बाहर के निकटवर्ती स्थान"
  }
];

export const DESTINATIONS = [
  {
    id: "rk-beach",
    name: "Ramakrishna Beach (RK Beach)",
    featured: true,
    status: "published",
    category: "beaches",
    geoGroup: "visakhapatnam-city",
    district: "Visakhapatnam",
    locationLabel: "Beach Road, Visakhapatnam",
    coords: { lat: 17.7143, lng: 83.3237 },
    image: "assets/images/hero-vizag-coast.jpg",
    shortDesc: "Visakhapatnam's signature urban shoreline along Beach Road, ideal for evening walks and sunrise views.",
    intro: "Stretching roughly 3.7 km along the Bay of Bengal, Ramakrishna Beach is the cultural and social heart of Visakhapatnam's coastline.",
    description: "Lined with the Beach Road promenade, RK Beach connects several coastal landmarks including the Victory at Sea War Memorial, INS Kurusura Submarine Museum, and Kali Temple. Early mornings bring joggers and fishermen, while evenings are popular for coastal breezes and street snacks.",
    significance: "Named after the nearby Ramakrishna Mission Ashrama, the shoreline has long served as Visakhapatnam's primary civic waterfront.",
    openingHours: "Open 24 hours (public promenade)",
    weeklyClosing: "Open all days",
    pricing: {
      status: "free",
      adultPrice: null,
      childPrice: null,
      displayText: "Free entry",
      sourceName: "Visakhapatnam District Official Portal",
      sourceUrl: "https://visakhapatnam.ap.gov.in/beaches/",
      lastVerifiedDate: "2026-11-01"
    },
    facilities: ["Public promenade", "Nearby parking bays", "Street food kiosks", "Restrooms along Beach Road"],
    accessibility: "Paved footpath along Beach Road is wheelchair accessible; sandy shore has uneven terrain.",
    activities: ["Sunrise viewing", "Promenade walks", "Photography", "Visiting adjacent coastal museums"],
    guidelines: ["Swimming is discouraged due to strong rip currents; heed lifeguard and coastal police advisories."],
    bestTime: "October to March (early mornings or evenings)",
    distanceInfo: "Approx. 5 km from Visakhapatnam Railway Station",
    translations: {
      te: {
        name: "రామకృష్ణ బీచ్ (ఆర్.కె. బీచ్)",
        shortDesc: "బీచ్ రోడ్ వెంబడి విశాఖపట్నం యొక్క ప్రధాన సముద్ర తీరం, సాయంత్రం నడకకు మరియు సూర్యోదయానికి ప్రసిద్ధి."
      },
      hi: {
        name: "रामकृष्ण बीच (आर.के. बीच)",
        shortDesc: "बीच रोड के किनारे विशाखापत्तनम का प्रमुख शहरी समुद्र तट, सुबह की सैर और सूर्योदय के लिए प्रसिद्ध।"
      }
    }
  },
  {
    id: "ins-kurusura-submarine-museum",
    name: "INS Kurusura Submarine Museum",
    featured: true,
    status: "published",
    category: "museums-heritage",
    geoGroup: "visakhapatnam-city",
    district: "Visakhapatnam",
    locationLabel: "RK Beach Road, Chinna Waltair, Visakhapatnam",
    coords: { lat: 17.7172, lng: 83.3302 },
    image: "assets/images/submarine-museum.jpg",
    shortDesc: "Decommissioned Kalvari-class diesel-electric submarine preserved on RK Beach as a naval museum.",
    intro: "Opened to the public in August 2002, INS Kurusura offers a rare walk-through inside an actual Indian Navy submarine.",
    description: "Commissioned in 1969, INS Kurusura served the Indian Navy for 31 years before being placed on concrete foundations along RK Beach by VMRDA. Visitors walk through the torpedo room, control room, periscope station, and crew quarters with guided commentary.",
    significance: "South Asia's first submarine museum, honoring the service of Indian Navy submariners including the 1971 Indo-Pak conflict.",
    openingHours: "Tue–Sat: 2:00 PM – 8:30 PM; Sun: 10:00 AM – 12:30 PM & 2:00 PM – 8:30 PM",
    weeklyClosing: "Closed on Mondays",
    pricing: {
      status: "verified",
      adultPrice: 70,
      childPrice: 40,
      currency: "INR",
      displayText: "₹70 Adult / ₹40 Child",
      sourceName: "MyHolidayHappiness / MakeMyTrip Listing",
      sourceUrl: "https://www.makemytrip.com/tripideas/attractions/ins-kursura-submarine",
      lastVerifiedDate: "2026-11-01"
    },
    facilities: ["Ticket counter", "Guided tour inside hull", "Washrooms near entrance", "Beach Road parking"],
    accessibility: "Narrow hatches and vertical ladders inside the submarine; not wheelchair accessible inside the vessel.",
    activities: ["Submarine interior tour", "Naval heritage photography"],
    guidelines: ["Verify current camera fee at ticket counter; follow guide instructions inside narrow compartments."],
    bestTime: "Weekday afternoons to avoid weekend queues",
    distanceInfo: "Approx. 5.5 km from Visakhapatnam Railway Station",
    translations: {
      te: {
        name: "ఐ.ఎన్.ఎస్. కురుసుర సబ్‌మెరైన్ మ్యూజియం",
        shortDesc: "ఆర్.కె. బీచ్‌లో సందర్శకుల కోసం ఏర్పాటు చేసిన భారత నౌకాదళ సబ్‌మెరైన్ మ్యూజియం."
      },
      hi: {
        name: "आई.एन.एस. कुरसुरा पनडुब्बी संग्रहालय",
        shortDesc: "आर.के. बीच पर स्थित भारतीय नौसेना की सेवामुक्त पनडुब्बी का अनूठा संग्रहालय।"
      }
    }
  },
  {
    id: "kailasagiri-hill-park",
    name: "Kailasagiri Hill Park",
    featured: true,
    status: "published",
    category: "hills-viewpoints",
    geoGroup: "visakhapatnam-city",
    district: "Visakhapatnam",
    locationLabel: "Hill Top Road, Kailasagiri, Visakhapatnam",
    coords: { lat: 17.7492, lng: 83.3422 },
    image: "assets/images/kailasagiri.jpg",
    shortDesc: "VMRDA hilltop park offering panoramic views of Visakhapatnam city, beaches, and the Bay of Bengal.",
    intro: "Perched above the northern end of RK Beach, Kailasagiri is one of Visakhapatnam's most visited viewpoints.",
    description: "Developed by VMRDA, Kailasagiri features manicured gardens, viewpoints overlooking the curving coastline, iconic Shiva-Parvati statues, a circular rail track, and a ropeway connecting the foothills to the summit.",
    significance: "A flagship urban hill park and green lung overlooking the port city.",
    openingHours: "10:00 AM – 8:00 PM (general park hours)",
    weeklyClosing: "Open all days",
    pricing: {
      status: "not_verified",
      adultPrice: null,
      childPrice: null,
      displayText: "Entry price: Not verified",
      sourceName: "Pending official VMRDA tariff verification",
      sourceUrl: "https://vizagtourism.org.in/kailasagiri-park-vizag",
      lastVerifiedDate: "2026-11-01"
    },
    facilities: ["Hilltop parking", "Ropeway & circular train (separate tickets)", "Viewpoint decks", "Food kiosks", "Restrooms"],
    accessibility: "Road access to summit parking; paved walkways on the main hilltop plateau.",
    activities: ["Coastal panorama viewing", "Sunset photography", "Ropeway ride"],
    guidelines: ["Plastic-free hill zone; verify ropeway maintenance schedules before arrival."],
    bestTime: "Late afternoon to sunset (4:00 PM – 7:00 PM)",
    distanceInfo: "Approx. 9 km from Visakhapatnam Railway Station"
  },
  {
    id: "rushikonda-beach",
    name: "Rushikonda Beach",
    featured: true,
    status: "published",
    category: "beaches",
    geoGroup: "visakhapatnam-city",
    district: "Visakhapatnam",
    locationLabel: "Bheemili Road, Rushikonda, Visakhapatnam",
    coords: { lat: 17.7824, lng: 83.3853 },
    image: "assets/images/yarada-beach.jpg",
    shortDesc: "Golden-sand bay north of the city framed by green hills and popular for supervised water sports.",
    intro: "Located along the scenic Beach Road corridor toward Bheemili, Rushikonda Beach is known for its curved bay and clean sands.",
    description: "Maintained by Andhra Pradesh Tourism, Rushikonda offers a spacious shoreline backed by coastal hills. It is a major hub for supervised water activities when weather and sea conditions permit.",
    significance: "One of the premier coastal recreation zones along the Visakhapatnam–Bheemili corridor.",
    openingHours: "6:00 AM – 9:00 PM",
    weeklyClosing: "Open all days",
    pricing: {
      status: "free",
      adultPrice: null,
      childPrice: null,
      displayText: "Free entry",
      sourceName: "Visakhapatnam District Official Portal",
      sourceUrl: "https://visakhapatnam.ap.gov.in/beaches/",
      lastVerifiedDate: "2026-11-01"
    },
    facilities: ["Parking area", "Changing rooms", "Food stalls", "Lifeguard posts"],
    accessibility: "Roadside parking near promenade; sand access via steps.",
    activities: ["Coastal walks", "Supervised water sports (subject to sea conditions)", "Sunrise photography"],
    guidelines: ["Follow lifeguard flags and avoid swimming during rough surf or monsoon alerts."],
    bestTime: "October to March, early mornings",
    distanceInfo: "Approx. 14 km from Visakhapatnam RTC Complex"
  },
  {
    id: "simhachalam-temple",
    name: "Sri Varaha Lakshmi Narasimha Swamy Temple, Simhachalam",
    featured: true,
    status: "published",
    category: "temples-spiritual",
    geoGroup: "visakhapatnam-city",
    district: "Visakhapatnam",
    locationLabel: "Simhachalam Hills, Adavivaram, Visakhapatnam",
    coords: { lat: 17.7664, lng: 83.2505 },
    image: "assets/images/simhachalam-temple.jpg",
    shortDesc: "Historic hilltop Vaishnavite temple renowned for Kalinga-style stone architecture and inscriptions.",
    intro: "Set amid the Simhachalam hill range, this revered shrine is one of the most important heritage temples in coastal Andhra Pradesh.",
    description: "Dating back centuries with major architectural contributions from the Eastern Ganga and Vijayanagara eras, the temple features intricately carved stone mandapams, a towering gopuram, and a serene hill setting. The deity is covered in sandalwood paste throughout the year except during Chandanotsavam.",
    significance: "A major pilgrimage and architectural heritage site of coastal Andhra Pradesh.",
    openingHours: "7:00 AM – 11:30 AM, 12:30 PM – 2:30 PM, 3:30 PM – 7:00 PM, 8:30 PM – 9:00 PM",
    weeklyClosing: "Open all days",
    pricing: {
      status: "free",
      adultPrice: null,
      childPrice: null,
      displayText: "Free entry (general darshan)",
      sourceName: "Temple Devasthanam Public Access",
      sourceUrl: "https://visakhapatnam.ap.gov.in/how-to-reach/",
      lastVerifiedDate: "2026-11-01"
    },
    facilities: ["Ghat road & steps", "Cloakroom & shoe stand", "Prasadam counters", "Drinking water"],
    accessibility: "Hilltop road allows vehicles up to the upper complex; temple courtyard has stone steps.",
    activities: ["Darshan", "Exploring historic Kalinga stone carvings"],
    guidelines: ["Traditional modest attire recommended; photography restricted inside the sanctum."],
    bestTime: "Early morning hours; October to March",
    distanceInfo: "Approx. 16 km from Visakhapatnam Railway Station"
  },
  {
    id: "yarada-beach",
    name: "Yarada Beach",
    featured: false,
    status: "published",
    category: "beaches",
    geoGroup: "visakhapatnam-city",
    district: "Visakhapatnam",
    locationLabel: "Yarada Village, South Visakhapatnam",
    coords: { lat: 17.6548, lng: 83.2683 },
    image: "assets/images/yarada-beach.jpg",
    shortDesc: "Secluded golden-sand cove nestled between steep green headlands south of Visakhapatnam Harbour.",
    intro: "Reached via a scenic hill road past Dolphin's Nose, Yarada Beach offers a quieter coastal atmosphere.",
    description: "Surrounded on three sides by verdant hills and opening to the Bay of Bengal, Yarada Beach is favored by visitors seeking less crowded sands and dramatic coastal vistas.",
    significance: "Scenic southern headland cove adjacent to Dolphin's Nose.",
    openingHours: "6:00 AM – 6:00 PM (daylight hours recommended)",
    weeklyClosing: "Open all days",
    pricing: {
      status: "free",
      adultPrice: null,
      childPrice: null,
      displayText: "Free entry",
      sourceName: "Visakhapatnam District Tourism",
      sourceUrl: "https://vizagtourism.org.in/yarada-beach-vizag",
      lastVerifiedDate: "2026-11-01"
    },
    facilities: ["Basic parking", "Small refreshment stalls"],
    accessibility: "Steep ghat approach road; uneven sand.",
    activities: ["Scenic walks", "Coastal photography"],
    guidelines: ["Return before dark as the ghat road has limited lighting; avoid deep water."],
    bestTime: "October to February, mornings or late afternoons",
    distanceInfo: "Approx. 15 km from Visakhapatnam Railway Station"
  },
  {
    id: "tu-142-aircraft-museum",
    name: "TU 142 Aircraft Museum",
    featured: false,
    status: "published",
    category: "museums-heritage",
    geoGroup: "visakhapatnam-city",
    district: "Visakhapatnam",
    locationLabel: "Beach Road, opposite Kurusura Submarine Museum, Visakhapatnam",
    coords: { lat: 17.7178, lng: 83.3306 },
    image: "assets/images/submarine-museum.jpg",
    shortDesc: "Retired Indian Navy long-range maritime reconnaissance aircraft converted into an aviation museum.",
    intro: "Located directly across from the Submarine Museum on RK Beach Road, the TU 142M aircraft showcases maritime aviation history.",
    description: "After 29 years of service with the Indian Navy, the Tupolev Tu-142M was preserved as a public museum with an exhibition hall displaying radar, sonar, and cockpit instruments.",
    significance: "Highlights India's long-range maritime patrol heritage.",
    openingHours: "Mon–Sat: 2:00 PM – 8:30 PM; Sun: 10:00 AM – 12:30 PM & 2:00 PM – 8:30 PM",
    weeklyClosing: "Open all days (confirm Monday schedule locally)",
    pricing: {
      status: "not_verified",
      adultPrice: null,
      childPrice: null,
      displayText: "Entry price: Not verified",
      sourceName: "Pending official VMRDA tariff verification",
      sourceUrl: "https://vizagtourism.org.in/tu-142-aircraft-museum-vizag",
      lastVerifiedDate: "2026-11-01"
    },
    facilities: ["Ticket booth", "Exhibition gallery", "Washrooms"],
    accessibility: "Stairs required to board the aircraft fuselage.",
    activities: ["Aviation exhibition tour", "Cockpit viewing"],
    guidelines: ["Follow museum staff instructions inside the aircraft cabin."],
    bestTime: "Evenings paired with RK Beach",
    distanceInfo: "Approx. 5.5 km from Visakhapatnam Railway Station"
  },
  {
    id: "visakha-museum",
    name: "Visakha Museum",
    featured: false,
    status: "published",
    category: "museums-heritage",
    geoGroup: "visakhapatnam-city",
    district: "Visakhapatnam",
    locationLabel: "505 Beach Road, Chinna Waltair, Visakhapatnam",
    coords: { lat: 17.7196, lng: 83.3340 },
    image: "assets/images/simhachalam-temple.jpg",
    shortDesc: "Municipal heritage museum housing maritime artifacts, historical armor, and regional archives.",
    intro: "Housed in a restored heritage bungalow on Beach Road, Visakha Museum preserves the history of Visakhapatnam and Kalingandhra.",
    description: "Exhibits include antique weaponry, maritime models, historical maps, royal portraits, and archaeological finds from the region.",
    significance: "Preserves Visakhapatnam's civic, colonial, and maritime past.",
    openingHours: "Mon–Thu: 11:00 AM – 7:00 PM; Sat–Sun: 12:00 PM – 8:00 PM",
    weeklyClosing: "Closed on Fridays",
    pricing: {
      status: "not_verified",
      adultPrice: null,
      childPrice: null,
      displayText: "Entry price: Not verified",
      sourceName: "Pending official GVMC tariff verification",
      sourceUrl: "https://vizagtourism.org.in/visakha-museum-vizag",
      lastVerifiedDate: "2026-11-01"
    },
    facilities: ["Exhibition halls", "Garden courtyard", "Parking"],
    accessibility: "Ground-floor galleries accessible; some steps at entrance.",
    activities: ["Regional history exploration"],
    guidelines: ["No flash photography inside artifact rooms."],
    bestTime: "Afternoon visits before Beach Road sunset",
    distanceInfo: "Approx. 6 km from Visakhapatnam Railway Station"
  },
  {
    id: "indira-gandhi-zoological-park",
    name: "Indira Gandhi Zoological Park",
    featured: false,
    status: "published",
    category: "wildlife-nature",
    geoGroup: "visakhapatnam-city",
    district: "Visakhapatnam",
    locationLabel: "Seethakonda Reserve Forest, NH 16, Visakhapatnam",
    coords: { lat: 17.7686, lng: 83.3444 },
    image: "assets/images/katiki-waterfalls.jpg",
    shortDesc: "Large coastal zoological park nestled inside the Kambalakonda Reserve Forest hills.",
    intro: "Surrounded by the Eastern Ghats on three sides and the Bay of Bengal on the fourth, the zoo spans forested terrain along NH 16.",
    description: "Home to diverse mammal, bird, and reptile enclosures set in natural woodland habitats, the park is a popular family destination.",
    significance: "One of the largest forest-integrated zoological parks in Andhra Pradesh.",
    openingHours: "9:00 AM – 5:00 PM (typical daylight hours; confirm locally)",
    weeklyClosing: "Closed on Mondays (standard zoo schedule; verify before visit)",
    pricing: {
      status: "not_verified",
      adultPrice: null,
      childPrice: null,
      displayText: "Entry price: Not verified",
      sourceName: "Pending official Forest Department tariff verification",
      sourceUrl: "https://visakhapatnam.ap.gov.in/",
      lastVerifiedDate: "2026-11-01"
    },
    facilities: ["Parking", "Battery-operated vehicles", "Drinking water", "Restrooms"],
    accessibility: "Wide paved internal roads; battery carts available for seniors and families.",
    activities: ["Wildlife viewing", "Nature walks"],
    guidelines: ["Do not feed animals or carry single-use plastics inside the park."],
    bestTime: "Morning hours (9:00 AM – 12:00 PM), October to February",
    distanceInfo: "Approx. 10 km from Visakhapatnam RTC Complex"
  },
  {
    id: "tenneti-park",
    name: "Tenneti Park",
    featured: false,
    status: "published",
    category: "parks-gardens",
    geoGroup: "visakhapatnam-city",
    district: "Visakhapatnam",
    locationLabel: "Beach Road, Jodugullapalem, Visakhapatnam",
    coords: { lat: 17.7478, lng: 83.3489 },
    image: "assets/images/kailasagiri.jpg",
    shortDesc: "Elevated cliffside coastal park overlooking Kailasagiri's seafront bend and Bay of Bengal.",
    intro: "Named after freedom fighter Tenneti Viswanadham, this landscaped seafront park sits at the base of Kailasagiri.",
    description: "Known for unobstructed ocean views, shaded lawns, and coastal paths leading down toward rocky shoreline coves.",
    significance: "Beloved neighborhood seafront park along Beach Road.",
    openingHours: "6:00 AM – 8:00 PM",
    weeklyClosing: "Open all days",
    pricing: {
      status: "free",
      adultPrice: null,
      childPrice: null,
      displayText: "Free entry",
      sourceName: "Public Municipal Park",
      sourceUrl: "https://visakhapatnam.ap.gov.in/",
      lastVerifiedDate: "2026-11-01"
    },
    facilities: ["Seating", "Walkways", "Nearby parking"],
    accessibility: "Paved upper lawns; steps lead down toward the beach.",
    activities: ["Sunrise & sunset viewing", "Family picnics", "Photography"],
    guidelines: ["Exercise caution on wet coastal rocks below the park."],
    bestTime: "Sunrise or 4:30 PM – 6:30 PM",
    distanceInfo: "Approx. 8.5 km from Visakhapatnam Railway Station"
  },
  {
    id: "bheemili-beach",
    name: "Bheemunipatnam (Bheemili) Beach & Dutch Heritage",
    featured: false,
    status: "published",
    category: "beaches",
    geoGroup: "visakhapatnam-district",
    district: "Visakhapatnam",
    locationLabel: "Bheemunipatnam, Visakhapatnam District",
    coords: { lat: 17.8903, lng: 83.4526 },
    image: "assets/images/hero-vizag-coast.jpg",
    shortDesc: "Historic coastal town at the Gosthani River mouth featuring calm beaches and 17th-century Dutch ruins.",
    intro: "A scenic 45-minute drive north along the coastal road from Visakhapatnam city brings you to Bheemunipatnam.",
    description: "One of the oldest municipalities in India, Bheemili blends a tranquil shoreline with colonial-era landmarks including the Dutch Cemetery, Red Church, and lighthouse.",
    significance: "Important 17th-century Dutch East India Company trading settlement.",
    openingHours: "Open 24 hours (beach); heritage sites during daylight",
    weeklyClosing: "Open all days",
    pricing: {
      status: "free",
      adultPrice: null,
      childPrice: null,
      displayText: "Free entry",
      sourceName: "Public Beach & Heritage Precinct",
      sourceUrl: "https://visakhapatnam.ap.gov.in/",
      lastVerifiedDate: "2026-11-01"
    },
    facilities: ["Roadside parking", "Local eateries", "Benches"],
    accessibility: "Flat coastal road access.",
    activities: ["Heritage walk", "Coastal drive", "Sunset watching"],
    guidelines: ["Avoid swimming near the river estuary mouth due to currents."],
    bestTime: "October to March, late afternoons",
    distanceInfo: "Approx. 28 km north of Visakhapatnam RTC Complex"
  },
  {
    id: "thotlakonda-buddhist-complex",
    name: "Thotlakonda Buddhist Complex",
    featured: false,
    status: "published",
    category: "museums-heritage",
    geoGroup: "visakhapatnam-district",
    district: "Visakhapatnam",
    locationLabel: "Mangamaripeta Hill, Visakhapatnam District",
    coords: { lat: 17.8261, lng: 83.4106 },
    image: "assets/images/simhachalam-temple.jpg",
    shortDesc: "Ancient hilltop Hinayana Buddhist monastery ruins overlooking the Bay of Bengal.",
    intro: "Situated on a quiet hillock overlooking the coast near Mangamaripeta, Thotlakonda dates back to 3rd century BCE – 2nd century CE.",
    description: "Excavated by the Andhra Pradesh State Archaeology Department, the complex features stupas, viharas, chaityas, and rock-cut cisterns.",
    significance: "A key archaeological link in the maritime spread of Buddhism along India's east coast.",
    openingHours: "9:00 AM – 5:30 PM (daylight hours)",
    weeklyClosing: "Open all days",
    pricing: {
      status: "not_verified",
      adultPrice: null,
      childPrice: null,
      displayText: "Entry price: Not verified",
      sourceName: "Pending State Archaeology tariff verification",
      sourceUrl: "https://visakhapatnam.ap.gov.in/",
      lastVerifiedDate: "2026-11-01"
    },
    facilities: ["Hilltop parking", "Information plaques"],
    accessibility: "Vehicle road reaches the hilltop; uneven stone pathways across ruins.",
    activities: ["Archaeological exploration", "Coastal ridge photography"],
    guidelines: ["Do not climb on ancient brick stupas or disturb archaeological structures."],
    bestTime: "Morning or late afternoon for pleasant breeze",
    distanceInfo: "Approx. 18 km north of Visakhapatnam RTC Complex"
  },
  {
    id: "borra-caves",
    name: "Borra Caves",
    featured: true,
    status: "published",
    category: "caves",
    geoGroup: "nearby-outside-district",
    district: "Alluri Sitharama Raju",
    locationLabel: "Ananthagiri Hills, Alluri Sitharama Raju District",
    coords: { lat: 18.2806, lng: 83.0394 },
    image: "assets/images/borra-caves.jpg",
    shortDesc: "Dramatic million-year-old karst limestone caverns in the Ananthagiri Hills of Alluri Sitharama Raju district.",
    intro: "Carved by the Gosthani River over geological ages, Borra Caves are among the largest and deepest limestone caves in India.",
    description: "Located in Alluri Sitharama Raju district (outside Visakhapatnam district) along the scenic route to Araku Valley, the caves feature illuminated stalactite and stalagmite formations and stone walkways descending into cool underground chambers.",
    significance: "Discovered in 1807 by William King George of the Geological Survey of India; major geological and cultural landmark.",
    openingHours: "10:00 AM – 1:00 PM & 2:00 PM – 5:00 PM (last entry approx. 4:30 PM)",
    weeklyClosing: "Open all days",
    pricing: {
      status: "verified",
      adultPrice: 60,
      childPrice: 45,
      currency: "INR",
      displayText: "₹60 Adult / ₹45 Child",
      sourceName: "MakeMyTrip / MyHolidayHappiness Listing",
      sourceUrl: "https://www.makemytrip.com/tripideas/attractions/borra-caves",
      lastVerifiedDate: "2026-11-01"
    },
    facilities: ["Ticket counter", "Illuminated pathways & railings", "Local stalls outside", "Restrooms"],
    accessibility: "Hundreds of steep stone steps inside the cavern; not wheelchair accessible.",
    activities: ["Cave exploration", "Geological photography", "Scenic train/ghat drive"],
    guidelines: ["Wear sturdy non-slip footwear; cave floors can be damp."],
    bestTime: "November to February (arrive before noon to avoid lunch closure 1:00–2:00 PM)",
    distanceInfo: "Approx. 90 km northwest of Visakhapatnam RTC Complex",
    translations: {
      te: {
        name: "బొర్రా గుహలు",
        shortDesc: "అల్లూరి సీతారామరాజు జిల్లా అనంతగిరి కొండల్లోని సున్నపురాయి గుహలు."
      },
      hi: {
        name: "बोर्रा गुफाएँ",
        shortDesc: "अल्लूरी सीताराम राजू जिले की अनंतगिरि पहाड़ियों में स्थित विशाल चूना पत्थर की गुफाएँ।"
      }
    }
  },
  {
    id: "araku-valley",
    name: "Araku Valley (Padmapuram Gardens & Tribal Museum)",
    featured: true,
    status: "published",
    category: "hills-viewpoints",
    geoGroup: "nearby-outside-district",
    district: "Alluri Sitharama Raju",
    locationLabel: "Araku Valley, Alluri Sitharama Raju District",
    coords: { lat: 18.3273, lng: 82.8775 },
    image: "assets/images/araku-valley.jpg",
    shortDesc: "High-altitude Eastern Ghats valley in Alluri Sitharama Raju district famous for coffee, mist, and tribal heritage.",
    intro: "Situated at ~900 m elevation in Alluri Sitharama Raju district, Araku Valley offers cool mountain air, coffee estates, and indigenous culture.",
    description: "Visitors explore Padmapuram Botanical Gardens, the Araku Tribal Museum, coffee plantations, and nearby viewpoints such as Galikonda. Accessible via the scenic ghat road or the Vistadome rail route passing through dozens of tunnels.",
    significance: "Cultural and ecological heartland of the Eastern Ghats tribal belt and organic Araku coffee.",
    openingHours: "Padmapuram Gardens: Mon–Sat 8:30 AM – 6:00 PM, Sun 8:00 AM – 5:00 PM",
    weeklyClosing: "Open all days (individual attractions vary)",
    pricing: {
      status: "not_verified",
      adultPrice: null,
      childPrice: null,
      displayText: "Entry price: Not verified",
      sourceName: "Individual attraction fees vary; pending verification",
      sourceUrl: "https://allurisitharamaraju.ap.gov.in/tourism/",
      lastVerifiedDate: "2026-11-01"
    },
    facilities: ["APTDC & private stays", "Restaurants", "Tribal craft markets", "ATMs in Araku town"],
    accessibility: "Valley town roads are paved; some viewpoint trails are steep.",
    activities: ["Coffee plantation visits", "Tribal Museum tour", "Padmapuram Gardens walk", "Dhimsa folk dance viewing"],
    guidelines: ["Carry warm layers in winter (Nov–Feb) and respect local tribal communities."],
    bestTime: "October to March",
    distanceInfo: "Approx. 112 km northwest of Visakhapatnam RTC Complex",
    translations: {
      te: {
        name: "అరకు లోయ",
        shortDesc: "అల్లూరి సీతారామరాజు జిల్లాలోని కాఫీ తోటలు, పొగమంచు మరియు గిరిజన సంస్కృతికి ప్రసిద్ధి చెందిన లోయ."
      },
      hi: {
        name: "अराकू घाटी",
        shortDesc: "अल्लूरी सीताराम राजू जिले में कॉफी बागानों, धुंध और जनजातीय संस्कृति के लिए प्रसिद्ध हिल स्टेशन।"
      }
    }
  },
  {
    id: "katiki-waterfalls",
    name: "Katiki Waterfalls",
    featured: false,
    status: "published",
    category: "waterfalls",
    geoGroup: "nearby-outside-district",
    district: "Alluri Sitharama Raju",
    locationLabel: "Near Borra Caves, Alluri Sitharama Raju District",
    coords: { lat: 18.2735, lng: 83.0218 },
    image: "assets/images/katiki-waterfalls.jpg",
    shortDesc: "Forest waterfall fed by the Gosthani River near Borra Caves in Alluri Sitharama Raju district.",
    intro: "Tucked into dense Eastern Ghats forest near Borra Caves, Katiki Waterfalls rewards a short trek with a refreshing cascade.",
    description: "Fed by the Gosthani River, the ~50-foot cascade is reached via a rugged local jeep track followed by a foot trail through bamboo and forest groves.",
    significance: "Natural forest waterfall along the Borra–Araku eco-tourism corridor.",
    openingHours: "Daylight hours (approx. 7:00 AM – 5:00 PM)",
    weeklyClosing: "Open all days (weather dependent)",
    pricing: {
      status: "not_verified",
      adultPrice: null,
      childPrice: null,
      displayText: "Entry price: Not verified",
      sourceName: "Local jeep/trail charges vary; pending verification",
      sourceUrl: "https://allurisitharamaraju.ap.gov.in/eco-tourism/",
      lastVerifiedDate: "2026-11-01"
    },
    facilities: ["Local jeep stand near Borra", "Bamboo chicken stalls along trail"],
    accessibility: "Requires rough off-road jeep transfer and uneven forest trekking; not wheelchair accessible.",
    activities: ["Forest trek", "Nature photography"],
    guidelines: ["Avoid slippery rocks near the pool; do not visit during heavy monsoon flash-flood warnings."],
    bestTime: "September to February",
    distanceInfo: "Approx. 92 km from Visakhapatnam (4 km from Borra Caves)"
  },
  {
    id: "lambasingi",
    name: "Lambasingi",
    featured: false,
    status: "published",
    category: "hills-viewpoints",
    geoGroup: "nearby-outside-district",
    district: "Alluri Sitharama Raju",
    locationLabel: "Chintapalli Mandal, Alluri Sitharama Raju District",
    coords: { lat: 17.8186, lng: 82.4886 },
    image: "assets/images/araku-valley.jpg",
    shortDesc: "Misty Eastern Ghats hamlet in Alluri Sitharama Raju district known for crisp winter mornings.",
    intro: "Located at ~1,000 m elevation in Chintapalli mandal of Alluri Sitharama Raju district, Lambasingi is famous for winter fog and cool temperatures.",
    description: "Often called the 'Kashmir of Andhra Pradesh', Lambasingi draws early-morning visitors for mist-blanketed valleys, pepper and coffee farms, and nearby Kothapalli Waterfalls.",
    significance: "One of the coolest winter highland pockets in coastal Andhra Pradesh.",
    openingHours: "Open 24 hours (best visited at sunrise)",
    weeklyClosing: "Open all days",
    pricing: {
      status: "free",
      adultPrice: null,
      childPrice: null,
      displayText: "Free entry",
      sourceName: "Public Hill Hamlet",
      sourceUrl: "https://allurisitharamaraju.ap.gov.in/tourism/",
      lastVerifiedDate: "2026-11-01"
    },
    facilities: ["Basic homestays & campsites", "Tea & breakfast stalls"],
    accessibility: "Ghat road access; sunrise viewpoints require short walks.",
    activities: ["Sunrise mist viewing", "Plantation walks"],
    guidelines: ["Carry heavy woolens between November and January; drive carefully in dense morning fog."],
    bestTime: "November to February",
    distanceInfo: "Approx. 102 km west of Visakhapatnam RTC Complex"
  },
  {
    id: "bojjannakonda",
    name: "Bojjannakonda & Lingalametta",
    featured: false,
    status: "published",
    category: "museums-heritage",
    geoGroup: "nearby-outside-district",
    district: "Anakapalli",
    locationLabel: "Sankaram Village, Anakapalli District",
    coords: { lat: 17.7097, lng: 83.0156 },
    image: "assets/images/simhachalam-temple.jpg",
    shortDesc: "2,000-year-old rock-cut Buddhist monastic site on twin hillocks in Anakapalli district.",
    intro: "Located near Anakapalle in Anakapalli district, Bojjannakonda and Lingalametta preserve Hinayana, Mahayana, and Vajrayana Buddhist monuments.",
    description: "Dating from roughly the 3rd century BCE to 7th century CE, the twin hills feature rock-cut Buddha images, a double-storied cave hall, and hundreds of monolithic stupas carved directly out of rock.",
    significance: "Archaeological Survey of India protected monument reflecting over a millennium of Buddhist heritage.",
    openingHours: "9:00 AM – 5:30 PM",
    weeklyClosing: "Open all days",
    pricing: {
      status: "not_verified",
      adultPrice: null,
      childPrice: null,
      displayText: "Entry price: Not verified",
      sourceName: "Pending ASI / State Archaeology tariff verification",
      sourceUrl: "https://en.wikivoyage.org/wiki/Anakapalle",
      lastVerifiedDate: "2026-11-01"
    },
    facilities: ["Parking at foothills", "Information boards"],
    accessibility: "Stone steps lead up both hillocks; not wheelchair accessible.",
    activities: ["Heritage exploration", "Photography"],
    guidelines: ["Respect protected monument rules; carry drinking water."],
    bestTime: "October to February, mornings",
    distanceInfo: "Approx. 45 km southwest of Visakhapatnam RTC Complex"
  },
  {
    id: "kondakarla-ava",
    name: "Kondakarla Ava Bird Sanctuary",
    featured: false,
    status: "published",
    category: "wildlife-nature",
    geoGroup: "nearby-outside-district",
    district: "Anakapalli",
    locationLabel: "Kondakarla, Atchutapuram Mandal, Anakapalli District",
    coords: { lat: 17.5994, lng: 82.9972 },
    image: "assets/images/katiki-waterfalls.jpg",
    shortDesc: "Freshwater lake and wetland bird habitat in Anakapalli district surrounded by palm groves.",
    intro: "Situated in Atchutapuram mandal of Anakapalli district, Kondakarla Ava is a serene freshwater lake attracting migratory and resident waterbirds.",
    description: "Surrounded by green hills and coconut palms, the lake is known for traditional palm-trunk boat rides and quiet birdwatching at dawn.",
    significance: "Important wetland ecosystem and bird habitat south of Visakhapatnam.",
    openingHours: "6:00 AM – 5:30 PM",
    weeklyClosing: "Open all days",
    pricing: {
      status: "not_verified",
      adultPrice: null,
      childPrice: null,
      displayText: "Entry price: Not verified",
      sourceName: "Boating charges vary locally; pending verification",
      sourceUrl: "https://vizagtourism.org.in/kondakarla-bird-sanctuary-vizag",
      lastVerifiedDate: "2026-11-01"
    },
    facilities: ["Local boatmen", "Lakeside seating"],
    accessibility: "Village road access; traditional boats require stepping over uneven banks.",
    activities: ["Birdwatching", "Sunrise boating", "Nature photography"],
    guidelines: ["Maintain quiet around bird nesting zones; wear lifejackets if boating."],
    bestTime: "November to February, early mornings",
    distanceInfo: "Approx. 50 km southwest of Visakhapatnam RTC Complex"
  }
];

export const INITIAL_BLOGS = [
  {
    id: "complete-travel-guide-visakhapatnam",
    title: "Explore Vizag: A Complete Travel Guide to Visakhapatnam",
    category: "City Guides",
    author: "Explore Vizag Editorial Team",
    publishedAt: "2026-11-10",
    status: "published",
    image: "assets/images/hero-vizag-coast.jpg",
    excerpt: "From Beach Road's naval museums to Simhachalam's Kalinga stone carvings and the Eastern Ghats corridor, plan a balanced Visakhapatnam trip.",
    content: [
      "Visakhapatnam—often called Vizag or the City of Destiny—sits uniquely between the Bay of Bengal and the Eastern Ghats. Few Indian coastal cities allow travelers to watch sunrise over the ocean, walk inside a decommissioned submarine by afternoon, and reach 900-meter-high coffee valleys within three hours.",
      "For first-time visitors, organizing your days by geography saves hours of travel. Dedicate Day 1 to the Beach Road corridor: start at Ramakrishna Beach, visit the INS Kurusura Submarine Museum and TU 142 Aircraft Museum in the afternoon, and ride up to Kailasagiri Hill Park before sunset.",
      "Dedicate Day 2 to heritage and northern coastlines: visit Sri Varaha Lakshmi Narasimha Swamy Temple at Simhachalam in the early morning, then drive north along the coastal road past Rushikonda Beach and Thotlakonda Buddhist Complex toward historic Bheemunipatnam.",
      "If you have extra days, cross into neighboring Alluri Sitharama Raju district for Borra Caves and Araku Valley, or Anakapalli district for Bojjannakonda's rock-cut stupas. Always verify current museum timings and seasonal road advisories before setting out."
    ],
    translations: {
      te: {
        title: "విశాఖపట్నం పూర్తి ప్రయాణ మార్గదర్శి",
        excerpt: "బీచ్ రోడ్ మ్యూజియంల నుండి సింహాచలం దేవాలయం మరియు తూర్పు కనుమల వరకు విశాఖ ప్రయాణ ప్రణాళిక."
      },
      hi: {
        title: "विशाखापत्तनम की संपूर्ण यात्रा मार्गदर्शिका",
        excerpt: "बीच रोड के संग्रहालयों से लेकर सिंहाचलम मंदिर और पूर्वी घाट तक विशाखापत्तनम यात्रा की पूरी योजना।"
      }
    }
  },
  {
    id: "best-beaches-in-vizag",
    title: "The Best Beaches in Vizag: Exploring Visakhapatnam's Coastline",
    category: "Beaches & Coast",
    author: "Explore Vizag Editorial Team",
    publishedAt: "2026-11-15",
    status: "published",
    image: "assets/images/yarada-beach.jpg",
    excerpt: "Compare Ramakrishna Beach, Rushikonda, Yarada, and Bheemili to find the right shoreline for sunrise walks, family outings, or quiet coves.",
    content: [
      "Visakhapatnam's coastline stretches for tens of kilometers, offering distinctly different beach personalities within short drives of the city center.",
      "Ramakrishna Beach (RK Beach) is the bustling civic promenade—ideal for evening strolls, street food, and easy access to naval museums, though swimming is discouraged due to strong currents.",
      "North of the city, Rushikonda Beach offers a wide golden bay backed by hills and supervised water recreation when sea conditions are calm. Further north in Visakhapatnam district, Bheemunipatnam (Bheemili) Beach pairs quiet sands with 17th-century Dutch heritage.",
      "South of the port headland, Yarada Beach rewards the ghat-road climb with a secluded cove framed by steep green hills. Whichever beach you choose, always heed lifeguard flags and avoid entering deep water during rough surf."
    ]
  },
  {
    id: "beyond-vizag-araku-borra-eastern-ghats",
    title: "Beyond Vizag: Exploring Araku Valley, Borra Caves and the Eastern Ghats",
    category: "Hills & Nature",
    author: "Explore Vizag Editorial Team",
    publishedAt: "2026-11-20",
    status: "published",
    image: "assets/images/araku-valley.jpg",
    excerpt: "Understanding the Eastern Ghats route through Alluri Sitharama Raju district—from limestone caverns to coffee estates and waterfalls.",
    content: [
      "While travelers commonly start from Visakhapatnam, Araku Valley, Borra Caves, Katiki Waterfalls, and Lambasingi lie within Alluri Sitharama Raju district (headquartered at Paderu), carved out during Andhra Pradesh's 2022 district reorganization.",
      "A classic route stops first at Borra Caves (~90 km from Vizag), where the Gosthani River sculpted vast limestone chambers. Note that Borra Caves observes a midday break (1:00 PM – 2:00 PM) and involves steep steps inside.",
      "Continuing 30 km further brings you to Araku Valley, where Padmapuram Gardens, the Tribal Museum, and shade-grown coffee plantations offer a refreshing highland contrast to the coast. Between November and February, winter mornings bring crisp mist—pack warm layers and plan daylight driving on ghat curves."
    ]
  }
];

export const INITIAL_UPDATES = [
  {
    id: "upd-museum-mondays",
    title: "Weekly Closing Reminder: INS Kurusura Submarine Museum & Zoo",
    description: "INS Kurusura Submarine Museum and Indira Gandhi Zoological Park observe weekly maintenance closures on Mondays. Visakha Museum is closed on Fridays.",
    source: "VMRDA / Visakhapatnam Public Listings",
    publishedAt: "2026-11-01",
    updatedAt: "2026-11-25",
    validityStatus: "Active"
  },
  {
    id: "upd-borra-lunch-break",
    title: "Borra Caves Midday Break Schedule",
    description: "Borra Caves operates 10:00 AM – 1:00 PM and 2:00 PM – 5:00 PM (with a 1:00 PM – 2:00 PM midday break). Plan arrival before 4:30 PM for final entry.",
    source: "Alluri Sitharama Raju District Tourism Listings",
    publishedAt: "2026-11-05",
    updatedAt: "2026-11-25",
    validityStatus: "Active"
  },
  {
    id: "upd-beach-safety",
    title: "Coastal Surf & Swimming Safety Advisory",
    description: "Strong rip currents occur along RK Beach and Yarada Beach. Visitors are advised not to swim in unguarded waters and to follow coastal police and lifeguard flags.",
    source: "Visakhapatnam Coastal Safety Notices",
    publishedAt: "2026-11-10",
    updatedAt: "2026-11-25",
    validityStatus: "Ongoing Advisory"
  }
];

export const EXPERIENCES = [
  {
    id: "exp-beach",
    title: "Beach & Coastal Walks",
    category: "beaches",
    image: "assets/images/yarada-beach.jpg",
    summary: "Sunrise promenades at RK Beach, scenic coves at Yarada, and historic coastal drives to Bheemili.",
    safetyNote: "Stay within lifeguard-monitored zones; avoid deep water during strong currents."
  },
  {
    id: "exp-hills",
    title: "Nature & Hill Viewpoints",
    category: "hills-viewpoints",
    image: "assets/images/araku-valley.jpg",
    summary: "Sweeping bay panoramas from Kailasagiri and misty Eastern Ghats mornings in Araku Valley and Lambasingi.",
    safetyNote: "Drive cautiously on ghat curves and carry warm layers during winter mornings."
  },
  {
    id: "exp-heritage",
    title: "Heritage & Cultural Trails",
    category: "museums-heritage",
    image: "assets/images/simhachalam-temple.jpg",
    summary: "Explore Kalinga temple carvings at Simhachalam, ancient Buddhist stupas at Thotlakonda & Bojjannakonda, and naval museums.",
    safetyNote: "Respect dress codes at temples and preservation rules at ASI monuments."
  },
  {
    id: "exp-food",
    title: "Food & Local Flavours",
    category: "food-local",
    image: "assets/images/hero-vizag-coast.jpg",
    summary: "Sample Coastal Andhra seafood, Beach Road moori mixture, Simhachalam pulihora prasadam, and organic Araku coffee.",
    safetyNote: "Choose busy, hygienic stalls and carry bottled drinking water."
  },
  {
    id: "exp-family",
    title: "Family-Friendly Outings",
    category: "parks-gardens",
    image: "assets/images/kailasagiri.jpg",
    summary: "Kailasagiri Hill Park, Tenneti Park, Indira Gandhi Zoological Park, and the walk-through Submarine & Aircraft museums.",
    safetyNote: "Check Monday/Friday museum closing days before planning family outings."
  },
  {
    id: "exp-photo",
    title: "Photography Locations",
    category: "hills-viewpoints",
    image: "assets/images/borra-caves.jpg",
    summary: "Golden hour at Tenneti Park, coastal cliffs at Yarada, limestone formations in Borra Caves, and Araku coffee slopes.",
    safetyNote: "Verify camera ticket rules at museums and caves; stay clear of cliff edges."
  },
  {
    id: "exp-adventure",
    title: "Supervised Outdoor & Eco-Trails",
    category: "waterfalls",
    image: "assets/images/katiki-waterfalls.jpg",
    summary: "Forest trail to Katiki Waterfalls, dawn boating at Kondakarla Ava, and supervised water sports at Rushikonda when permitted.",
    safetyNote: "Only participate in water or trail activities with licensed operators and proper safety gear."
  }
];

export const OFFICIAL_CONTACTS = [
  { label: "National Emergency Number", value: "112" },
  { label: "Police Control Room", value: "100 / 112" },
  { label: "Ambulance / Medical Emergency", value: "108" },
  { label: "Fire Services", value: "101" },
  { label: "Women Helpline", value: "181 / 1091" },
  { label: "Visakhapatnam District Portal", value: "https://visakhapatnam.ap.gov.in" },
  { label: "Alluri Sitharama Raju District Portal", value: "https://allurisitharamaraju.ap.gov.in" }
];

export const FAQS = [
  {
    q: "Is Explore Vizag an official government website?",
    a: "No. Explore Vizag is an independent tourism information and discovery platform. We cite official portals and verified public sources wherever available."
  },
  {
    q: "Why are Araku Valley and Borra Caves listed outside Visakhapatnam District?",
    a: "Following Andhra Pradesh's 2022 district reorganization, Araku Valley, Borra Caves, Katiki Waterfalls, and Lambasingi fall under Alluri Sitharama Raju district (headquarters: Paderu), while Bojjannakonda and Kondakarla Ava fall under Anakapalli district."
  },
  {
    q: "Why do some destinations show 'Entry price: Not verified'?",
    a: "Explore Vizag never invents or guesses ticket prices. When an official tariff has not been recently verified from a primary source, we explicitly display 'Entry price: Not verified' rather than ₹0."
  },
  {
    q: "Can I use the Trip Planner without creating an account?",
    a: "Yes. You can build, reorder, and export your manual itinerary locally in your browser without registering. Creating an account is optional for syncing trips across devices."
  },
  {
    q: "How does transportation booking work?",
    a: "Transportation enquiries are handled through our single associated travels provider. Submitting an enquiry does not confirm a booking—availability and fares are confirmed directly by the provider."
  }
];

export const TRANSPORT_PROVIDER = {
  name: "Vizag Coastal Travels",
  type: "Single Associated Travels Provider",
  note: "Explore Vizag is not a multi-provider taxi marketplace and does not offer self-drive rentals. All enquiries are routed exclusively to our single associated provider, Vizag Coastal Travels. Availability and fares are subject to direct confirmation.",
  vehicles: [
    { id: "hatchback", name: "Hatchback", capacity: "Up to 4 passengers", bestFor: "Solo travelers, couples, city sightseeing" },
    { id: "sedan", name: "Sedan", capacity: "Up to 4 passengers", bestFor: "Airport/station transfers, city & Bheemili corridor" },
    { id: "suv", name: "SUV", capacity: "Up to 6–7 passengers", bestFor: "Families, Araku & Borra Caves ghat road trips" },
    { id: "force-traveller", name: "Force Traveller", capacity: "9–17 passengers", bestFor: "Extended families, student & friend groups" },
    { id: "tourist-coach", name: "Tourist Coach", capacity: "25–45 passengers", bestFor: "Large groups, educational tours, corporate outings" }
  ]
};
