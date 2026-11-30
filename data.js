/**
 * data.js — Single Source of Truth for Mrigank Singh's Portfolio Console
 *
 * All UI modules (HUD telemetry, Hero title card, SEELE monolith archive,
 * MAGI triad disciplines, Performance & Education ledger, and transmission
 * links) read exclusively from `window.PORTFOLIO_DATA`.
 *
 * Grounded in verified content extracted from mriganksingh.com,
 * Resume-Mrigank-Singh.pdf, Music_and_Demos.pdf, Recording_Certificate.pdf,
 * Bandcamp, SoundCloud, YouTube, Apple Music, and Spotify.
 */

window.PORTFOLIO_DATA = {
  /**
   * Core artist, producer & engineer identity metadata.
   */
  identity: {
    name: "MRIGANK SINGH",
    shortName: "MRIGANK",
    katakana: "ミリガンク",
    location: "MUMBAI // GURGAON",
    locations: ["MUMBAI", "SECTOR 53, GURGAON"],
    tagline:
      "Producer, guitarist, mix engineer, and composer operating across Mumbai and Gurgaon—merging math rock, progressive metal, and glitchpop with flamenco virtuosity and Indian film scoring.",
    editorialNote:
      "9+ years on guitar and 3+ years producing across conservatory orchestration, heavy genre synthesis, and visual accompaniment (500K+ Instagram views / 12K+ followers on @metal_riffage).",
    email: "singhmrigank.ms@gmail.com",
    phone: "+91-9818663938",
    whatsappUrl: "https://wa.me/919818663938",
    resumeUrl:
      "https://mriganksingh.com/wp-content/uploads/2025/07/Resume-Mrigank-Singh.pdf",
    status: {
      system: "SYS_STATUS: NOMINAL",
      mode: "STUDIO ONLINE // MUMBAI",
      sampleRate: "48.0kHz / 24-BIT",
      syncRate: "98.7%",
    },
    socials: [
      {
        id: "SPOTIFY",
        label: "Spotify",
        code: "CH-01 // SPOTIFY",
        url: "https://open.spotify.com/artist/3nRBHWoiBm0k4kfUFaZIWP",
      },
      {
        id: "APPLE_MUSIC",
        label: "Apple Music",
        code: "CH-02 // APPLE MUSIC",
        url: "https://music.apple.com/in/artist/mrigank/1467315185",
      },
      {
        id: "YOUTUBE",
        label: "YouTube",
        code: "CH-03 // YOUTUBE",
        url: "https://www.youtube.com/channel/UC2WfLuK4ZzkNeD1fXaaE48w",
      },
      {
        id: "INSTAGRAM",
        label: "Instagram",
        code: "CH-04 // @METAL_RIFFAGE",
        url: "https://www.instagram.com/metal_riffage/",
      },
      {
        id: "BANDCAMP",
        label: "Bandcamp",
        code: "CH-05 // BANDCAMP",
        url: "https://mrigank.bandcamp.com/",
      },
      {
        id: "SOUNDCLOUD",
        label: "SoundCloud",
        code: "CH-06 // SOUNDCLOUD",
        url: "https://soundcloud.com/mrigank-singh-52017235",
      },
      {
        id: "RESUME_PDF",
        label: "Resume PDF",
        code: "DOC // RESUME PDF",
        url: "https://mriganksingh.com/wp-content/uploads/2025/07/Resume-Mrigank-Singh.pdf",
      },
    ],
  },

  /**
   * Filter bar sequence for Section 02 SEELE Sound Archive.
   */
  trackCategories: ["ALL", "ORIGINAL", "BOLLYWOOD & FILM", "GUITAR & SESSION"],

  /**
   * SEELE SOUND ONLY — 8-monolith verified archive grid.
   */
  tracks: [
    {
      index: "01",
      monolithId: "SEELE-01",
      title: "NAGAKIBA",
      category: "ORIGINAL",
      genre: "Progressive Metal / Phonk Metalcore",
      role: "Composer, Producer, Heavy Guitars & Mix Engineer (Co-composed w/ Chris Bohm & Shrikar Varadarajan)",
      bpm: 145,
      bpmDisplay: "145",
      key: "F# Minor",
      timeSig: "4/4",
      duration: "02:42",
      note: "Released November 2024 via Horus Music Limited. High-impact collision of down-tuned progressive metal guitars, Memphis phonk, trap rhythm programming, and live double-bass drumming—distilling rage and anguish into precision studio impact.",
      links: [
        { label: "BANDCAMP", url: "https://mrigank.bandcamp.com/track/nagakiba" },
        { label: "YOUTUBE", url: "https://www.youtube.com/watch?v=rj8qIv6SiMk" },
        { label: "APPLE MUSIC", url: "https://music.apple.com/in/album/nagakiba-single/1774632382" },
        { label: "SPOTIFY", url: "https://open.spotify.com/artist/3nRBHWoiBm0k4kfUFaZIWP" },
      ],
      audioSrc: "",
    },
    {
      index: "02",
      monolithId: "SEELE-02",
      title: "IN THE ROUGH",
      category: "ORIGINAL",
      genre: "Glitchpop / Math Rock",
      role: "Composer, Math-Rock Guitar & IDM Programmer",
      bpm: 138,
      bpmDisplay: "138",
      key: "D Major",
      timeSig: "7/8",
      duration: "02:48",
      note: "Impressionistic math-rock guitar voicings intersecting with micro-edited IDM percussion and glitchpop synthesis—developed across multi-pass studio sketches (IntheRough 1 & 2) and featured reel performances.",
      links: [
        { label: "IG REEL", url: "https://www.instagram.com/reels/DOyc4yuD_do/" },
        {
          label: "DEMOS DRIVE",
          url: "https://drive.google.com/drive/folders/1tFfHgmeaUdSpF72ZOlrWtmQ6WCQPBomr?usp=share_link",
        },
      ],
      audioSrc: "",
    },
    {
      index: "03",
      monolithId: "SEELE-03",
      title: "RANJHA",
      category: "ORIGINAL",
      genre: "Hindi Synthpop / Glitchpop",
      role: "Music Producer, Shimmer Guitars & Arrangement (ft. Nipun Kapoor)",
      bpm: 118,
      bpmDisplay: "118",
      key: "A Minor",
      timeSig: "4/4",
      duration: "03:01",
      note: "Hindi glitchpop release (with Nipun Kapoor on vocals/lyrics, PND Records mix, D5 master, Madhavsharmavfx visuals) pairing ambient analog synths and shimmering electric guitars to capture meeting someone who drives personal evolution.",
      links: [
        { label: "BANDCAMP", url: "https://mrigank.bandcamp.com/track/ranjha" },
        { label: "YOUTUBE", url: "https://www.youtube.com/watch?v=nFfbxLE5DhA" },
      ],
      audioSrc: "",
    },
    {
      index: "04",
      monolithId: "SEELE-04",
      title: "ISSHO",
      category: "ORIGINAL",
      genre: "Organic Ambient (Unreleased)",
      role: "Composer, Synthesizer Sound Design & Field Recording",
      bpm: 72,
      bpmDisplay: "72 // FREE",
      key: "G Major",
      timeSig: "4/4",
      duration: "UNRELEASED",
      note: "Unreleased ambient study woven from organic synthesizer textures and environmental field recordings—scored to evoke quietly drifting across an endless expanse of water with someone you love.",
      links: [
        {
          label: "SOUNDCLOUD PREVIEW",
          url: "https://soundcloud.com/mrigank-singh-52017235/issho-ni-master/s-nM1XncO85pE",
        },
      ],
      audioSrc: "",
    },
    {
      index: "05",
      monolithId: "SEELE-05",
      title: "MAYA (MAHASAMADHI V2)",
      category: "ORIGINAL",
      genre: "Indian Psychedelic / Acid IDM (Unreleased)",
      role: "Composer, Electronic Producer & Sound Designer",
      bpm: 140,
      bpmDisplay: "140",
      key: "E Phrygian",
      timeSig: "4/4",
      duration: "UNRELEASED",
      note: "Unreleased psychedelic electronic piece bridging contemporary production with India's psytrance roots—synthesizing Acid, IDM, and Goa Trance in direct tribute to Charanjit Singh's analog-raga innovation.",
      links: [
        {
          label: "SOUNDCLOUD PLAYLIST",
          url: "https://soundcloud.com/mrigank-singh-52017235/sets/mahasamadhi-v2/s-tuD3Ag76EJe",
        },
      ],
      audioSrc: "",
    },
    {
      index: "06",
      monolithId: "SEELE-06",
      title: "MUMBAI FILM & BOLLYWOOD SCORES",
      category: "BOLLYWOOD & FILM",
      genre: "Indian Film Score / Hybrid Production",
      role: "Composer, Score Producer & Mix Engineer",
      bpm: 96,
      bpmDisplay: "VARIES // CUE",
      key: "C Minor",
      timeSig: "6/8",
      duration: "ACTIVE SLATE",
      note: "Based in Mumbai actively scoring and producing upcoming Indian feature film projects—applying K.M. Music Conservatory orchestral transcription alongside contemporary Logic Pro and Ableton Live sound design.",
      links: [
        {
          label: "MUSIC & DEMOS PDF",
          url: "https://drive.google.com/file/d/1d1OCzPFbudGnGezGedM5lkUQkpj0kfBo/view?usp=sharing",
        },
        {
          label: "RESUME DOSSIER",
          url: "https://mriganksingh.com/wp-content/uploads/2025/07/Resume-Mrigank-Singh.pdf",
        },
      ],
      audioSrc: "",
    },
    {
      index: "07",
      monolithId: "SEELE-07",
      title: "FLAMENCO × MATH ROCK DEMOS",
      category: "GUITAR & SESSION",
      genre: "Flamenco / Percussive Glitch / Odd-Meter Guitar",
      role: "Solo Guitarist, Composer & Recording Engineer",
      bpm: 128,
      bpmDisplay: "128 // COMPÁS",
      key: "E Phrygian",
      timeSig: "12/8",
      duration: "DEMO ARCHIVE",
      note: "Over nine years of cross-genre guitar discipline spanning flamenco compás, thrash metal, Midwest emo, and math rock—archived in studio sketches (Flamenco x Math Rock demo, Percussive Glitch) and @metal_riffage performance reels (500K+ views).",
      links: [
        {
          label: "DEMOS DRIVE",
          url: "https://drive.google.com/drive/folders/1tFfHgmeaUdSpF72ZOlrWtmQ6WCQPBomr?usp=share_link",
        },
        { label: "FLAMENCO REEL", url: "https://www.instagram.com/reels/DEMzkoNSaHC/" },
        { label: "DEMO REEL", url: "https://www.instagram.com/p/C9kEK-5Mc7s/" },
      ],
      audioSrc: "",
    },
    {
      index: "08",
      monolithId: "SEELE-08",
      title: "VIVALDI CONCERTO & LIVE SESSIONS",
      category: "GUITAR & SESSION",
      genre: "Classical Quartet / Touring Session Guitar",
      role: "Arranger, Ensemble Guitarist & Touring Musician",
      bpm: 112,
      bpmDisplay: "112 // STAGE",
      key: "D Major",
      timeSig: "4/4",
      duration: "LIVE ARCHIVE",
      note: "Arranged Vivaldi's Concerto in D Major for guitar quartet and orchestra with Matt Bacon alongside A.R. Rahman's Sunshine Orchestra; toured Thailand and Nigeria with Mohammed Faiz and performed across Chennai with Sultan of Rock (2022) and The Ode Project.",
      links: [
        { label: "SUNSHINE ORCHESTRA", url: "https://arrahmanfoundation.org/sunshine.html" },
        {
          label: "SULTAN OF ROCK (SPOTIFY)",
          url: "https://open.spotify.com/artist/6osa8T2kgyQGHDMN3cXkfu?si=auC07XQlTx29D7UCTgWHXw",
        },
      ],
      audioSrc: "",
    },
  ],

  /**
   * MAGI TRIAD — Core engineering, production, and instrumental disciplines.
   * Color-coded: MELCHIOR-01 (#E60012), BALTHASAR-02 (#00B4D8), CASPER-03 (#8A4FFF).
   */
  disciplines: [
    {
      id: "MELCHIOR-01",
      code: "MELCHIOR-01 // FILM SCORING & AUDIO ENGINEERING",
      nodeName: "MELCHIOR-01",
      title: "BOLLYWOOD & SCORE ENGINEERING",
      location: "MUMBAI // CHENNAI",
      focus: "Indian Film Production, Mix Engineering & Score Reading",
      summary:
        "Two years at A.R. Rahman's K.M. Music Conservatory (Chennai) and two years at Global Music Institute (Berklee partner, Greater Noida), pairing classical transcription and orchestral arrangement with Logic Pro and Ableton studio engineering for Mumbai film projects.",
      capabilities: [
        "Indian Film Scoring & Hybrid Production",
        "Logic Pro, Ableton Live & Multi-Track Mixing",
        "Transcription, Score Reading & Quartet Arrangement",
      ],
      specStamp: "48.0kHz / 24-BIT // SCORE & MIX",
    },
    {
      id: "BALTHASAR-02",
      code: "BALTHASAR-02 // GENRE-FUSION & VISUAL SYSTEMS",
      nodeName: "BALTHASAR-02",
      title: "GENRE-FUSION & VISUAL PRODUCTION",
      location: "MUMBAI // GURGAON",
      focus: "Phonk Metalcore, Glitchpop, IDM & Acid Psytrance",
      summary:
        "Three-plus years producing genre-colliding records—from progressive metal and Memphis phonk (Nagakiba) to Hindi glitchpop (Ranjha), ambient field synthesis (Issho), and Charanjit Singh–inspired acid psytrance (Maya)—supported by video editing and visualizers.",
      capabilities: [
        "IDM, Glitchpop & Acid Goa Trance Synthesis",
        "Progressive Metal & Phonk Metalcore Production",
        "Visualizers, Video Editing & Narrative Art Direction",
      ],
      specStamp: "IDM // PHONK // VISUAL SYNC",
    },
    {
      id: "CASPER-03",
      code: "CASPER-03 // FLAMENCO, MATH ROCK & GUITAR",
      nodeName: "CASPER-03",
      title: "FLAMENCO, MATH ROCK & LIVE GUITAR",
      location: "9+ YRS // STAGE & SESSION",
      focus: "Flamenco Compás, Thrash Metal, Math Rock & Midwest Emo",
      summary:
        "Nine-plus years of disciplined guitar craft across flamenco storytelling, 7/8 math rock, Midwest emo, and thrash metal—spanning international arena tours, classical orchestral ensembles, and a 500K+ view @metal_riffage video presence.",
      capabilities: [
        "Flamenco Compás & Percussive Glitch Technique",
        "Odd-Meter Math Rock, Midwest Emo & Thrash Riffage",
        "International Touring & Independent Scene Guitar",
      ],
      specStamp: "12/8 COMPÁS // 7/8 ODD-METER",
    },
  ],

  /**
   * PERFORMANCE, ORCHESTRAL & TRAINING LEDGER — Verified credentials.
   */
  ledger: [
    {
      index: "01",
      title: "A.R. Rahman's K.M. Music Conservatory",
      role: "Foundation & CTE in Performance; Audio Engineering & Production (2021–2023)",
      location: "Chennai",
    },
    {
      index: "02",
      title: "Global Music Institute (Berklee Partner)",
      role: "Production & Audio Engineering (2023–Present)",
      location: "Greater Noida",
    },
    {
      index: "03",
      title: "GMI Songwriting Summer Camp 2024",
      role: "Intern Producer — Academic Department (24–28 June 2024)",
      location: "Certified // GMI",
      url: "https://drive.google.com/file/d/1P97xGYugrGq_jMVerBa3sT4d6FrCKYxG/view?usp=sharing",
    },
    {
      index: "04",
      title: "A.R. Rahman's Sunshine Orchestra",
      role: "Orchestral Stage Collaboration",
      location: "Live Stage",
      url: "https://arrahmanfoundation.org/sunshine.html",
    },
    {
      index: "05",
      title: "Vivaldi's Concerto in D Major (w/ Matt Bacon)",
      role: "Arranged for Guitar Quartet & Orchestra",
      location: "Classical Ensemble",
    },
    {
      index: "06",
      title: "Mohammed Faiz — International Tour",
      role: "Live Touring Guitarist",
      location: "Thailand & Nigeria",
    },
    {
      index: "07",
      title: "Sultan of Rock (2022) & The Ode Project",
      role: "Live & Session Guitarist — Chennai & Indian Independent Scene",
      location: "Chennai / India",
      url: "https://open.spotify.com/artist/6osa8T2kgyQGHDMN3cXkfu?si=auC07XQlTx29D7UCTgWHXw",
    },
    {
      index: "08",
      title: "Academic & Ethnomusicology Mentorship",
      role: "Research on AI in Music Production & Ethnographic Fusion",
      location: "Academic Archive",
      url: "https://drive.google.com/drive/folders/1lgCd5hAKNXg88DS8QY2igRSFMWiZ4o-k?usp=share_link",
    },
    {
      index: "09",
      title: "Proactive Procrastinators",
      role: "Initiative Lead — Visual Arts, Music, Writing & Photography",
      location: "Collective",
      url: "https://www.instagram.com/proactiveprocrastinators/",
    },
  ],
};
