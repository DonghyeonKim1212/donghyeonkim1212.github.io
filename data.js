// Edit this file to update both Home and Publications.
// Optional fields: image, imageCredit, video, project, pdf, badges, selected.
window.SITE = {
  profile: {
    name: "Donghyeon Kim",
    role: "Ph.D. Candidate",
    institution: "Gwangju Institute of Science and Technology (GIST)",
    advisor: "Gunhyuk Park",
    lab: "Haptic Assistive Media Laboratory (HAM Lab)",
    labUrl: "https://sites.google.com/view/gist-hamlab",
    email: "hayate1212@gm.gist.ac.kr",
    orcid: "https://orcid.org/0009-0007-8538-7011",
    linkedin: "https://kr.linkedin.com/in/donghyeon-kim-77a016280/ko",
    photo: "assets/profile.webp", // Replace with a preferred public-facing portrait
    cv: "assets/CV.pdf", // Public CV (personal phone, birthdate and signature removed)
    interests: ["Haptics", "Human–Computer Interaction", "Wearable Interfaces", "XR"],
    bio: [
      "I am a Ph.D. candidate in the Department of AI Convergence at Gwangju Institute of Science and Technology (GIST), advised by Prof. Gunhyuk Park.",
      "My research lies at the intersection of human–computer interaction, haptics, and human perception, with the ultimate goal of enabling **hyper-realistic VR experiences**.",
      "My research focuses on designing haptic interfaces that go beyond conventional vibrotactile feedback to deliver realistic, controllable tactile experiences. I explore how physical skin–surface interactions, programmable texture rendering, and thermal feedback can enrich interaction in virtual and augmented environments."
    ]
  },
  publications: [
    {
      id: "thermaltexture", name: "ThermalTexture", year: 2026, type: "Journal", selected: true,
      title: "ThermalTexture: Temperature-Integrated Surface Rendering Using Thermal Referral Induced by Texture Slip-Feedback",
      authors: ["Donghyeon Kim", "Chungman Lim", "Gunhyuk Park"],
      venue: "IEEE Transactions on Haptics",
      image: "assets/thermaltexture.webp", imageCredit: "Source: ThermalTexture, Fig. 2 (Kim et al., 2026).",
      imageAlt: "Exploded view and photographs of the ThermalTexture device",
      description: "A fingertip haptic interface that integrates thermal and skin-slip feedback to investigate thermal referral and enable temperature-integrated virtual texture experiences.",
      summary: "We investigated thermal referral in passive and active touch conditions by combining thermal stimulation at the middle phalanx with skin-slip stimulation at the fingertip. The results highlight how temperature cues and active movement can influence the perceptual location of thermal sensations and enrich virtual surface interactions.",
      doi: "10.1109/TOH.2026.3676774",
      badges: ["Digital Cover"]
    },
    {
      id: "apt", name: "APT", year: 2026, type: "Journal", selected: true,
      title: "APT: Artificial Pin Twirler for Rendering Rough–Smooth Textures Using Pin Height Modulation in VR",
      authors: ["Donghyeon Kim", "Chungman Lim", "Gunhyuk Park"],
      venue: "International Journal of Human–Computer Interaction",
      image: "assets/apt.webp", imageCredit: "Source: APT, Fig. 1 (Kim et al., 2026).",
      imageAlt: "APT device and its physical and virtual interaction scenarios",
      description: "A programmable handheld pin-array display that renders a wide range of perceived roughness by adjusting pin height and synchronizing rotation with scanning motion.",
      summary: "APT uses a rotating pin array instead of interchangeable textured materials. Psychophysical studies mapped pin heights to perceived roughness and evaluated scanning realism across eight textures, supporting programmable rough–smooth rendering.",
      doi: "10.1080/10447318.2026.2717499"
    },
    {
      id: "spintexture", name: "SpinTexture", year: 2025, type: "Journal", selected: true,
      title: "SpinTexture: Exploring Scanning Realism From Concentric to Uni-Directional Slip Feedback Using a Spinning Textured Disk",
      authors: ["Donghyeon Kim", "Gunhyuk Park"],
      venue: "IEEE Transactions on Haptics",
      image: "assets/spintexture.webp", imageAlt: "SpinTexture teaser illustrating virtual scanning, unidirectional and concentric slip feedback at different center distances", imageCredit: "Source: SpinTexture teaser image supplied by Donghyeon Kim.",
      description: "A haptic display that investigates how concentric and unidirectional skin-slip feedback influence the realism of virtual texture scanning.",
      summary: "SpinTexture varies finger contact position relative to a rotating textured disk while synchronizing disk speed to scanning motion. The studies found comparable scanning realism across the tested center distances, motivating compact fingertip-sized rotational displays.",
      doi: "10.1109/TOH.2025.3623645"
    },
    {
      id: "whc-thermal-referral", name: "Thermal Referral", year: 2025, type: "Conference",
      title: "Exploring Fingertip Slip Feedback for Haptic Augmentation and Referral Using Thermal Feedback",
      authors: ["Donghyeon Kim", "Chungman Lim", "Gunhyuk Park"],
      venue: "IEEE World Haptics Conference (WHC)",
      image: "assets/thermal-referral.webp", imageAlt: "Diagram of texture-slip feedback and thermal referral",
      imageCredit: "Source: research presentation by Donghyeon Kim (related thermal-referral research).",
      description: "An exploration of how thermal stimulation augments slip-based texture perception and can elicit thermal referral at the fingertip.",
      summary: "The study examined perceived warmth, roughness, stickiness, intensity, and thermal localization using combined temperature and texture-slip stimuli. It received an Honorable Mention at WHC 2025.",
      doi: "10.1109/WHC64065.2025.11123352", badges: ["Honorable Mention"]
    },
    {
      id: "whc-thermal-emotion", name: "Thermal Sensation & Emotion", year: 2025, type: "Conference",
      title: "Investigating and Predicting Impacts of Thermal Feedback on Human Sensation and Emotion",
      authors: ["Chungman Lim", "Su-Yeon Kang", "Donghyeon Kim", "Hasti Seifi", "Gunhyuk Park"],
      venue: "IEEE World Haptics Conference (WHC)",
      image: "assets/thermal-emotion.webp", imageAlt: "Train and test results predicting arousal, valence and sensation intensity from thermal feedback", imageCredit: "Source: research figure supplied by Donghyeon Kim.",
      description: "A study investigating thermal feedback parameters and their relationships with human sensations and emotional responses.",
      summary: "The work examines thermal patterns across different body sites, considering changes in temperature amplitude and rate in relation to sensory and affective responses.",
      doi: "10.1109/WHC64065.2025.11123361"
    }
  ],
  projects: [
    {
      id: "fintex", name: "FinTex",
      title: "FinTex: Finger-Mounted Haptic Display for Programmable Virtual Texture Rendering",
      status: "On-going project",
      image: "assets/fintex.webp",
      imageAlt: "FinTex project teaser"
    }
  ],
  patents: [
    {
      title: "Methods and Devices for Controlling Haptic Devices",
      name: "Haptic Device Control",
      image: "assets/patent-haptic-control.webp",
      imageAlt: "Patent illustration of a pin array, rack-and-pinion mechanism, and haptic device controller",
      inventors: ["Donghyeon Kim", "Gunhyuk Park"],
      registrations: [{ label: "Korean Patent · Registration No. 10-3036056" }]
    },
    {
      name: "Force and Complex Vibration Rendering",
      image: "assets/patent-force-vibration.webp",
      imageAlt: "Dental handpiece force and vibration data collection, simulator modeling and testing",
      title: "Force and Complex Vibration Rendering System Using a Force Feedback Device and a Wideband Resonance Actuator and Method for Providing Force and Complex Vibration Using the System",
      inventors: ["Gunhyuk Park", "Gyeongdeok Kim", "Donghyeon Kim", "Bongsoo Kim", "Sungho Kim"],
      registrations: [
        { label: "Korean Patent KR102885148B1 · Granted Nov. 12, 2025", url: "https://patents.google.com/patent/KR102885148B1/en" },
        { label: "U.S. Patent US12809463B2 · Granted Nov. 24, 2026", url: "https://patentsgazette.uspto.gov/week47/OG/html/1552-4/US12809463-20261124.html" }
      ]
    }
  ],
  news: [
    { date: "2026-12", label: "December 2026", title: "Research Interview — Seoul Economic Daily", text: "I was interviewed about our research, ThermalTexture, its findings, technical challenges, and potential applications.", url: "https://www.sedaily.com/article/20130414" },
    { date: "2026-10-21", label: "October 21, 2026", title: "Media Coverage — DongA Science", text: "Our research, ThermalTexture, was featured in DongA Science, highlighting our approach to temperature-integrated virtual texture rendering.", url: "https://www.dongascience.com/ko/news/80466" },
    { date: "2026-10-01", label: "October 1, 2026", title: "ThermalTexture selected for the IEEE ToH digital cover", text: "ThermalTexture was selected as the digital cover of IEEE Transactions on Haptics, July–September 2026.", url: "https://doi.org/10.1109/TOH.2026.3676774" },
    { date: "2026-08-24", label: "August 24, 2026", title: "APT published in IJHCI", text: "Our work on programmable roughness rendering using pin-height modulation was published online.", url: "https://doi.org/10.1080/10447318.2026.2717499" },
    { date: "2025", label: "2025", title: "Honorable Mention — IEEE World Haptics Conference", text: "Our paper on fingertip slip feedback and thermal referral received an Honorable Mention Award.", url: "https://doi.org/10.1109/WHC64065.2025.11123352" }
  ]
};
