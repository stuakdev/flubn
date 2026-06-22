export const MOCK_INFLUENCERS = [
  {
    id: "1",
    name: "Priya Sharma",
    photo: "https://images.unsplash.com/photo-1667382137969-a11fd256717d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    bio: "Fashion & Lifestyle Blogger. Spreading positivity, style, and travel inspiration. Collaborated with top Indian brands.",
    category: "Fashion",
    location: "Mumbai, India",
    followers: 450000,
    ratePerPost: 15000,
    gender: "Female",
    platforms: ["Instagram", "YouTube"],
    platformFollowers: { Instagram: 300000, YouTube: 150000 },
    instagram: "https://instagram.com/priya_styles",
    youtube: "https://youtube.com/priyasharmavlogs",
    email: "priya@email.com",
    phone: "+91 98765 43210",
    status: "active",
    isFeatured: true,
    isTrending: true,
    isVerified: true,
    badges: ["tb1", "tb2", "tb7"], // Verified Creator, Top Rated, Brand Favorite
    createdAt: new Date("2026-01-15").toISOString(),
    currency: "INR",
    username: "priya-sharma",
    socialLinks: [
      { platformId: "Instagram", url: "https://instagram.com/priya_styles" },
      { platformId: "YouTube", url: "https://youtube.com/priyasharmavlogs" }
    ],
    portfolio: [
      { id: "p1", title: "Ethnic Wear Shoot", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500" },
      { id: "p2", title: "Summer Style Guide", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500" }
    ],
    contentSpecialties: ["Styling", "Reels Creation", "Brand Ambassadorship"]
  },
  {
    id: "2",
    name: "Arjun Kapoor",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    bio: "Tech enthusiast, gadget reviewer, and hardcore gamer. Making complex technology simple and fun for everyone.",
    category: "Technology",
    location: "Delhi, India",
    followers: 620000,
    ratePerPost: 22000,
    gender: "Male",
    platforms: ["YouTube", "Twitter"],
    platformFollowers: { YouTube: 500000, Twitter: 120000 },
    youtube: "https://youtube.com/arjun_tech",
    email: "arjun@email.com",
    phone: "+91 98765 12345",
    status: "active",
    isFeatured: true,
    isTrending: true,
    isVerified: true,
    badges: ["tb1", "tb5"], // Verified Creator, Rising Star
    createdAt: new Date("2026-02-10").toISOString(),
    currency: "INR",
    username: "arjun-kapoor",
    socialLinks: [
      { platformId: "YouTube", url: "https://youtube.com/arjun_tech" }
    ],
    portfolio: [
      { id: "pt1", title: "Ultimate Gaming Setup v2", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=500" },
      { id: "pt2", title: "Flagship Phone Unboxing", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500" }
    ],
    contentSpecialties: ["Gadget Reviews", "Tech News", "Live Streaming"]
  },
  {
    id: "3",
    name: "Sneha Patel",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    bio: "Wandering soul capturing beauty across the globe. Travel tips, budget guides, and luxury escapes.",
    category: "Travel",
    location: "Bangalore, India",
    followers: 250000,
    ratePerPost: 12000,
    gender: "Female",
    platforms: ["Instagram"],
    platformFollowers: { Instagram: 250000 },
    instagram: "https://instagram.com/sneha_travels",
    email: "sneha@email.com",
    phone: "+91 99999 88888",
    status: "active",
    isFeatured: true,
    isVerified: true,
    badges: ["tb1", "tb3"], // Verified Creator, Fast Responder
    createdAt: new Date("2026-01-20").toISOString(),
    currency: "INR",
    username: "sneha-travels",
    socialLinks: [
      { platformId: "Instagram", url: "https://instagram.com/sneha_travels" }
    ],
    portfolio: [
      { id: "ps1", title: "Backpacking through Spiti", image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=500" }
    ],
    contentSpecialties: ["Vlogging", "Destination Promotion", "Photography"]
  },
  {
    id: "4",
    name: "Vikram Singh",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    bio: "Certified fitness coach and nutritionist. Helping you build a sustainable lifestyle. Lift heavy, eat clean.",
    category: "Fitness",
    location: "Pune, India",
    followers: 180000,
    ratePerPost: 9000,
    gender: "Male",
    platforms: ["Instagram", "YouTube"],
    platformFollowers: { Instagram: 100000, YouTube: 80000 },
    email: "vikram@email.com",
    phone: "+91 88888 77777",
    status: "active",
    isFeatured: true,
    isVerified: false,
    badges: ["tb2", "tb4"], // Top Rated, Professional
    createdAt: new Date("2026-03-01").toISOString(),
    currency: "INR",
    username: "vikram-fit",
    socialLinks: [],
    portfolio: [],
    contentSpecialties: ["Workout Guides", "Diet Plans", "Supplement Reviews"]
  },
  {
    id: "5",
    name: "Neha Sen",
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    bio: "Exploring daily lifestyle, organic foods, and home decor. Bringing calm, aesthetic vibes to your feed.",
    category: "Lifestyle",
    location: "Kolkata, India",
    followers: 540000,
    ratePerPost: 25000,
    gender: "Female",
    platforms: ["Instagram", "Pinterest"],
    platformFollowers: { Instagram: 440000, Pinterest: 100000 },
    email: "neha@email.com",
    phone: "+91 77777 66666",
    status: "active",
    isFeatured: false,
    isVerified: true,
    badges: ["tb1", "tb3", "tb6"], // Verified Creator, Fast Responder, Quality Content
    createdAt: new Date("2026-02-18").toISOString(),
    currency: "INR",
    username: "neha-sen",
    socialLinks: [],
    portfolio: []
  },
  {
    id: "6",
    name: "Chen Wei",
    photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    bio: "Software architect and web dev creator. Explaining JavaScript, Next.js, and coding tricks.",
    category: "Education",
    location: "Singapore",
    followers: 290000,
    ratePerPost: 18000,
    gender: "Male",
    platforms: ["YouTube", "LinkedIn"],
    platformFollowers: { YouTube: 190000, LinkedIn: 100000 },
    email: "chen@email.com",
    phone: "+65 8765 4321",
    status: "active",
    isFeatured: false,
    isVerified: true,
    badges: ["tb1", "tb4"], // Verified Creator, Professional
    createdAt: new Date("2026-03-05").toISOString(),
    currency: "USD",
    username: "chen-code",
    socialLinks: []
  }
];

export const MOCK_BLOG_POSTS = [
  {
    id: "1",
    title: "How to Grow Your Instagram Audience in 2026",
    excerpt: "Discover the latest algorithm shifts and dynamic strategies for gaining organic followers on Instagram.",
    category: "Marketing",
    author: "Marketing Team",
    readTime: "5 min",
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800",
    date: "June 15, 2026",
    content: "Building an audience on Instagram in 2026 requires understanding the shift towards AI-curated discovery feeds. Reels remain the dominant format, but carousels with micro-insights are making a huge comeback. Focus on high-retention storytelling, consistent posting, and authentic engagement."
  },
  {
    id: "2",
    title: "Why Micro-Influencers Lead the ROI Race",
    excerpt: "Learn why brands are targeting influencers with 10k-50k followers rather than massive celebrities.",
    category: "Insights",
    author: "Pranay Gupta",
    readTime: "8 min",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800",
    date: "May 28, 2026",
    content: "Micro-influencers command highly dedicated communities. Because they actively converse in comments and maintain close relationships with their audience, their recommendation carries the weight of a friend's advice. Research indicates engagement rates are 3-4x higher than macro-influencers."
  }
];

export const MOCK_TESTIMONIALS_DATA = [
  {
    id: "t1",
    name: "Rohan Malhotra",
    role: "Founder",
    company: "StyleCraft India",
    quote: "Flubn completely revolutionized how we run campaigns. We sourced 10 creators within 48 hours and saw a 30% increase in click-through rates.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100",
    type: "brand",
    rating: 5,
    status: "active",
    featured: true,
    createdDate: "Jan 10, 2026",
    submissionStatus: "approved"
  },
  {
    id: "t2",
    name: "Sarah Jenkins",
    role: "Marketing lead",
    company: "FitLife Pro",
    quote: "Finding high-quality, professional fitness influencers used to take weeks. Flubn's verified badges made filter selection easy and transparent.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100",
    type: "brand",
    rating: 5,
    status: "active",
    featured: true,
    createdDate: "Jan 12, 2026",
    submissionStatus: "approved"
  },
  {
    id: "t3",
    name: "Priya Sharma",
    role: "Fashion Creator",
    quote: "As a creator, getting timely payments and clear communication from brands is crucial. Flubn has streamlined my partnerships enormously.",
    avatar: "https://images.unsplash.com/photo-1667382137969-a11fd256717d?w=100",
    type: "influencer",
    rating: 5,
    status: "active",
    featured: true,
    createdDate: "Jan 15, 2026",
    submissionStatus: "approved"
  }
];

export const MOCK_COLLABORATIONS = [
  {
    id: "101",
    brandId: "brand_stylecraft",
    brandName: "StyleCraft India",
    influencerId: "1",
    influencerName: "Priya Sharma",
    campaignName: "Festive Season Launch 2026",
    budget: 15000,
    status: "accepted",
    platform: "Instagram",
    details: "Promote our new premium ethnic wear collection in a lifestyle Reel. Showcase fit, comfort, and color options.",
    negotiationRound: 1,
    contactShareStatus: "shared",
    chatMessages: [
      {
        id: "msg_1",
        senderId: "brand_stylecraft",
        senderName: "StyleCraft India",
        text: "Hi Priya! We'd love to collaborate on our upcoming ethnic launch. Can you create a 30s Reel showcasing the new colors?",
        timestamp: new Date("2026-06-15T10:00:00Z").toISOString()
      },
      {
        id: "msg_2",
        senderId: "1",
        senderName: "Priya Sharma",
        text: "Hi! That sounds lovely. My rate for an Instagram Reel with ethnic styling is ₹15,000. Let me know if that works for you.",
        timestamp: new Date("2026-06-15T11:30:00Z").toISOString()
      },
      {
        id: "msg_3",
        senderId: "brand_stylecraft",
        senderName: "StyleCraft India",
        text: "Yes, ₹15,000 works for us. I have approved the collaboration on the platform. Let's exchange details and coordinate delivery!",
        timestamp: new Date("2026-06-15T12:00:00Z").toISOString()
      }
    ]
  },
  {
    id: "102",
    brandId: "brand_fitlife",
    brandName: "FitLife Pro",
    influencerId: "4",
    influencerName: "Vikram Singh",
    campaignName: "Protein Shake Launch",
    budget: 9000,
    status: "pending",
    platform: "Instagram",
    details: "Showcase the new chocolate flavor in a post-workout recovery Reel. Share nutrition values.",
    negotiationRound: 0,
    contactShareStatus: "none",
    chatMessages: [
      {
        id: "msg_4",
        senderId: "brand_fitlife",
        senderName: "FitLife Pro",
        text: "Hey Vikram, we liked your workout guides. We'd love to sponsor a recovery video using our new Whey Protein.",
        timestamp: new Date("2026-06-20T09:00:00Z").toISOString()
      }
    ]
  }
];

export const MOCK_ADMIN_USERS = [
  {
    id: "brand_stylecraft",
    name: "Rohan Malhotra",
    email: "contact@stylecraft.com",
    role: "brand",
    status: "active",
    joinDate: "Jan 10, 2026",
    plan: "Pro",
    companyName: "StyleCraft India"
  },
  {
    id: "brand_fitlife",
    name: "Sarah Jenkins",
    email: "hello@fitlifepro.com",
    role: "brand",
    status: "active",
    joinDate: "Jan 12, 2026",
    plan: "Basic",
    companyName: "FitLife Pro"
  },
  {
    id: "1",
    name: "Priya Sharma",
    email: "priya@email.com",
    role: "influencer",
    status: "active",
    joinDate: "Jan 15, 2026"
  },
  {
    id: "2",
    name: "Arjun Kapoor",
    email: "arjun@email.com",
    role: "influencer",
    status: "active",
    joinDate: "Feb 10, 2026"
  }
];

export const MOCK_RATINGS = [
  {
    id: "r1",
    influencerId: "1",
    influencerName: "Priya Sharma",
    brandId: "brand_stylecraft",
    brandName: "StyleCraft India",
    collaborationId: "101",
    campaignName: "Ethnic Wear Shoot",
    communication: 5,
    contentQuality: 5,
    timeliness: 4.8,
    professionalism: 5,
    overallRating: 4.95,
    review: "Incredible attention to detail, very responsive, and created beautiful Reels that drove real sales.",
    createdDate: "June 20, 2026",
    status: "approved"
  }
];
