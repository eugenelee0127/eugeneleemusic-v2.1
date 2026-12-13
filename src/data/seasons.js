// Verified against the linked Yale Symphony Orchestra concert listings, 13 Dec 2026.
// These are ensemble programs; inclusion does not imply individual seating on every work.
const event = (slug) => `https://yso.yale.edu/events/${slug}`;
export const seasons = [
  {
    label: "2025–2026",
    title: "Beginnings",
    concerts: [
      {
        date: "2025-09-27",
        title: "Opening Concert",
        source: event("2025-09-27-yale-symphony-orchestra-opening-concert"),
        works: [
          ["Ludwig van Beethoven", "Symphony No. 1"],
          ["Adrian Pop", "Triptic (Triptych)"],
          ["John Adams", "Short Ride in a Fast Machine"],
          ["Sergei Rachmaninoff", "Piano Concerto No. 2"],
        ],
      },
      {
        date: "2025-11-20",
        title: "Nature and Humanity in 1904",
        source: event(
          "2025-11-20-yale-symphony-orchestra-nature-and-humanity-in-1904",
        ),
        works: [
          ["Charles Ives", "Hymn: Largo Cantabile"],
          ["Jean Sibelius", "Violin Concerto in D minor, Op. 47"],
          ["Giacomo Puccini", "Madama Butterfly — Prelude to Act III"],
          ["Claude Debussy", "La Mer"],
        ],
      },
      {
        date: "2025-12-07",
        title: "Messiah Audience Singalong",
        source:
          "https://issuu.com/yalelivestream/docs/2025-10-04_family_weekend_concert_program",
        works: [["George Frideric Handel", "Messiah — audience singalong"]],
      },
      {
        date: "2026-02-14",
        title: "Love and Death in 1830",
        source: event(
          "2026-02-14-yale-symphony-orchestra-love-and-death-in-1830",
        ),
        works: [
          ["Vincenzo Bellini", "I Capuleti e i Montecchi — Overture"],
          ["Frédéric Chopin", "Piano Concerto No. 2"],
          ["Hector Berlioz", "Symphonie fantastique"],
        ],
      },
      {
        date: "2026-03-28",
        title: "Celebrating 60 Years of the YSO",
        source: event(
          "2026-03-28-mahler-symphony-no-2-resurrection-celebrating-60-years-of-the-yso",
        ),
        works: [["Gustav Mahler", "Symphony No. 2 “Resurrection”"]],
      },
      {
        date: "2026-04-18",
        title: "Masses, Rites, and Folklore",
        source: event(
          "2026-04-18-yale-symphony-orchestra-masses-rites-and-folklore",
        ),
        works: [
          ["José Maurício Nunes Garcia", "Requiem in D minor"],
          ["George Gershwin", "Girl Crazy — Overture"],
          ["Igor Stravinsky", "The Firebird Suite (1945)"],
        ],
      },
    ],
  },
  {
    label: "2026–2027",
    title: "Death and Transfiguration",
    concerts: [
      {
        date: "2026-10-03",
        title: "Opening Concert",
        source: event("2026-10-03-yso-season-opening-concert"),
        works: [
          ["Maurice Ravel", "Le Tombeau de Couperin"],
          ["Shawn Okpebholo", "The Sky Between"],
          ["Carl Maria von Weber", "Der Freischütz — Overture"],
          [
            "Paul Hindemith",
            "Symphonic Metamorphosis on Themes of Carl Maria von Weber",
          ],
        ],
      },
      {
        date: "2026-11-14",
        title: "Spirits of America at 250",
        source: event(
          "2026-11-14-yale-symphony-presents-spirits-of-america-at-250",
        ),
        works: [
          ["Joan Tower", "Fanfare for the Uncommon Woman No. 1"],
          ["Margaret Bonds", "Montgomery Variations — I, II, IV & VII"],
          ["Kinds of Kings", "Nine Mothers — III. Heavy, Plodding"],
          ["Thomas C. Duffy", "Corpus Callosum"],
          ["Gabriela Lena Frank", "Apu: Tone Poem for Orchestra"],
          [
            "Charles Ives",
            "New England Holidays — Thanksgiving and Forefathers’ Day",
          ],
        ],
      },
      {
        date: "2026-12-13",
        title: "Messiah Audience Singalong",
        source: "https://gleeclub.yale.edu/concerts",
        works: [["George Frideric Handel", "Messiah — audience singalong"]],
      },
      {
        date: "2027-02-13",
        title: "Heroes and Dreams: Around the World in 1894–95",
        upcoming: true,
        source: event(
          "2027-02-13-yale-symphony-presents-heroes-and-dreams-around-the-world-in-1894-95",
        ),
        works: [
          ["Antonín Dvořák", "Cello Concerto in B minor"],
          ["Claude Debussy", "Prélude à l’après-midi d’un faune"],
          ["Alexander Glazunov", "Symphony No. 5 in B-flat major, Op. 55"],
        ],
      },
      {
        date: "2027-04-03",
        title: "Rome and Leningrad: Destruction and Transcendence",
        upcoming: true,
        source: event(
          "2027-04-03-yale-symphony-presents-rome-and-leningrad-destruction-and-transcendence",
        ),
        works: [
          ["Ludwig van Beethoven", "Coriolan — Overture"],
          [
            "Dmitri Shostakovich",
            "Symphony No. 7 in C major, Op. 60 “Leningrad”",
          ],
        ],
      },
      {
        date: "2027-04-24",
        title: "Death and Transfiguration",
        upcoming: true,
        source: event(
          "2027-04-24-yale-symphony-presents-death-and-transfiguration",
        ),
        works: [
          ["Ludwig van Beethoven", "Mass in C major, Op. 86"],
          ["Jennifer Higdon", "blue cathedral"],
          ["Richard Strauss", "Tod und Verklärung (Death and Transfiguration)"],
        ],
      },
    ],
  },
];
