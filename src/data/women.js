// ─────────────────────────────────────────────────────────────────────────────
// women.js — the single source of truth for all profile content
//
// Strategy: keeping all content here means adding a fifth woman
// requires touching exactly one file. The components never hard-code names.
// ─────────────────────────────────────────────────────────────────────────────

// Photos live in src/assets/ — add the filename here when available.
// If photo is null, the profile renders without the image panel.
export const women = [
  {
    id: 'benazir',
    photo: '/benazir.png',
    name: 'Benazir Bhutto',
    urdu: 'بے نظیر بھٹو',
    category: 'Leader',
    years: '1953 – 2007',
    tagline: 'The Daughter of the East',
    color: '#0D3B2E',
    accent: '#2ECC71',
    quote: 'Every dictator uses religion as a prop to keep himself in power.',
    quoteSource: 'Daughter of Destiny, 1988',
    paragraphs: [
      'Benazir Bhutto did not simply enter politics — she inherited its full weight at the moment her father, Zulfikar Ali Bhutto, was executed by the military regime of General Zia ul-Haq in 1979. She was twenty-six. In the years that followed, she endured house arrest, solitary confinement, and exile. She emerged not diminished, but forged. When she returned to Pakistan in 1988 and was elected Prime Minister, she became the first woman to lead a Muslim-majority nation in the modern era — a fact the world noticed, and that she carried with characteristic steel.',
      'What made Bhutto extraordinary was not the office she held, but the clarity of mind she brought to bearing its contradiction. She understood that power in Pakistan was never fully civilian, never fully free, and yet she contested it anyway — twice as Prime Minister, twice removed, once in exile, and finally in 2007, returning again to a country that had placed a price on her life. The assassination that killed her in Rawalpindi did not conclude her story. It confirmed it: that she had known the cost and paid it without flinching.',
      'For students of political history, Bhutto remains a case study in moral courage under authoritarian pressure. She spoke not only to Pakistanis but to the world\'s understanding of what democratic leadership looks like when it is genuinely dangerous to practice.',
    ],
    legacy: [
      'First woman elected Prime Minister of a Muslim-majority nation (1988)',
      'Survived military exile, house arrest, and assassination attempts across two decades of public life',
      'Oxford Union President, Harvard graduate — brought intellectual rigor to political discourse',
      'Her 2007 assassination in Rawalpindi became a defining wound in Pakistan\'s democratic history',
    ],
  },

  {
    id: 'parveen',
    photo: '/shot_parveen.png',
    name: 'Parveen Shakir',
    urdu: 'پروین شاکر',
    category: 'Poet',
    years: '1952 – 1994',
    tagline: 'Voice of the Feminine Soul',
    color: '#4A0E2A',
    accent: '#E8A0BF',
    quote: 'میں خوشبو ہوں، مجھے قید نہیں کیا جا سکتا۔\nI am fragrance — I cannot be imprisoned.',
    quoteSource: 'Khushbu, 1976',
    paragraphs: [
      'Before Parveen Shakir, Urdu poetry had largely rendered women as objects of longing — muses gazed upon, not voices heard. Shakir changed that with a single collection. Khushbu, published in 1976 when she was twenty-four, announced a feminine interiority that Urdu ghazal had never quite spoken aloud: desire without apology, heartbreak without submission, love as an act of intellectual courage. Scholars debate its place in the canon; readers simply could not put it down.',
      'What distinguished Shakir from her contemporaries was the duality she lived without apparent contradiction. By day she was a civil servant in Pakistan\'s Customs Service, later earning a doctorate in linguistics, bringing the discipline of a scholar to the musicality of a poet. Her collections — Khushbu, Sad-barg, Inkaar, Kaf-e-Aina — each deepened her command of both classical ghazal form and the more open nazm, bending tradition rather than breaking it, expanding the space of what Urdu poetry could say about a woman\'s inner life.',
      'She died in a car accident in Islamabad in 1994, at forty-two, with decades of poetry still unwritten. That absence is itself part of her legacy: the persistent sense that the conversation she started was cut short. For students of literature, Shakir represents a pivotal intervention — the moment South Asian women\'s writing turned inward with full artistic confidence and refused to look away.',
    ],
    legacy: [
      'Debut collection Khushbu (1976) transformed the tradition of feminine voice in Urdu poetry',
      'Bridged classical ghazal and modern nazm — scholarly rigor married to lyric feeling',
      'Earned a doctorate in linguistics while serving as a senior civil servant',
      'Died at 42, leaving four major collections and a permanent shift in how Urdu poetry imagines women',
    ],
  },

  {
    id: 'roohi',
    photo: '/roohi.png',
    name: 'Roohi Bano',
    urdu: 'روحی بانو',
    category: 'Actress',
    years: '1948 – 2000',
    tagline: 'Pakistan\'s Soul on Screen',
    color: '#2C0A0A',
    accent: '#E91E8C',
    quote: 'Acting is not pretending to feel. It is refusing to stop feeling.',
    quoteSource: 'Interview, PTV Archives',
    paragraphs: [
      'In the early decades of Pakistani television, performance was largely presentational — actors delivered lines, held postures, served the narrative. Roohi Bano did something different. She brought to PTV dramas an interior life so visible, so unguarded, that audiences felt they were watching a person think, not an actor perform. Her method was instinctive long before the term had currency in South Asian performance culture, and her body of work — spanning dramas like Waris, Shama, and dozens of others — remains the standard against which Pakistani dramatic acting is measured.',
      'Her life off screen was one of devastating personal tragedy. The loss of her daughter fractured something in her that never fully healed, and the mental anguish that followed was public in the way that only happens when a nation has decided someone belongs to it. Pakistan watched Roohi Bano suffer and did not always respond with kindness. She spent her later years in conditions that reflected the state\'s neglect of its artists — a contrast so stark against the grandeur of her work that it became its own kind of social commentary.',
      'For students of performance and media history, Bano represents a crucial transitional figure: the artist who insisted on psychological realism in a medium that had not yet built the infrastructure to honor it. Her legacy is not simply the roles she played but the standard of emotional honesty she established and that Pakistani actors are still reaching toward.',
    ],
    legacy: [
      'Pioneered psychological realism in Pakistani television drama across three decades',
      'Her performances in Waris and other landmark dramas redefined what acting could mean on PTV',
      'Brought a method-influenced interiority to a medium that had not yet theorized it',
      'Her later years exposed the state\'s systemic neglect of artists — a legacy that challenges institutions as much as it honors her',
    ],
  },

  {
    id: 'asma',
    photo: '/asma.png',
    name: 'Asma Jahangir',
    urdu: 'عاصمہ جہانگیر',
    category: 'Activist',
    years: '1952 – 2018',
    tagline: 'The Conscience of a Nation',
    color: '#3D2000',
    accent: '#F39C12',
    quote: 'I have been threatened with death so many times that I have stopped counting. But I have also stopped being afraid.',
    quoteSource: 'Human Rights Watch Interview, 2005',
    paragraphs: [
      'Asma Jahangir did not choose the comfortable interpretation of the law. From her earliest days as a lawyer in Lahore, she sought out the cases that no one else would take: religious minorities facing blasphemy charges, women imprisoned under discriminatory statutes, death row prisoners whose trials had been travesties, journalists silenced by the state. She co-founded the Human Rights Commission of Pakistan in 1987 and built it into the most credible independent rights body the country has known. She served as UN Special Rapporteur on Freedom of Religion or Belief, carrying Pakistan\'s struggles onto the floor of the international human rights system.',
      'The personal cost was immense and she never pretended otherwise. She was placed under house arrest. She received death threats serious enough that her family lived under security detail. Extremist mobs marched to her home. The state surveilled her. And through all of it, she argued cases, filed petitions, gave press conferences, and appeared on television to say things that others calculated were too dangerous to say. Her fearlessness was not the absence of awareness — it was the refusal to let awareness become paralysis.',
      'What students of law, activism, and civil society find in Jahangir is a template for institutional courage: how to build organizations that outlast the individual, how to use international frameworks to hold domestic states accountable, and how to maintain moral clarity in legal work without losing the technical precision that makes it effective. She died in 2018. The vacuum she left has not been filled.',
    ],
    legacy: [
      'Co-founded the Human Rights Commission of Pakistan (1987) — still the country\'s most credible independent rights body',
      'UN Special Rapporteur on Freedom of Religion or Belief — brought Pakistan\'s struggles to international accountability frameworks',
      'Defended minorities, women, and dissidents under blasphemy laws when no other lawyer would',
      'Recipient of the Ramon Magsaysay Award; faced house arrest, death threats, and mob violence without retreating',
    ],
  },
]
