import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import AlbumCard from './components/AlbumCard'
import PerformanceCard from './components/PerformanceCard'
import { seasons } from './data/yso'
import { papers } from './data/pieces'
import { FaInstagram, FaYoutube, FaSpotify, FaApple, FaLinkedin, FaAmazon } from 'react-icons/fa'

// Utility: Responsive iframe wrapper
function ResponsiveVideo({ src, title }) {
  return (
    <div className="w-full rounded-2xl overflow-hidden shadow-sm">
      <div className="aspect-video">
        <iframe
          className="w-full h-full"
          src={src}
          title={title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    </div>
  )
}

// Improved Carousel: respects reduced motion, adds alt + sizes
function Carousel({ images, interval = 15000 }) {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mq.matches || !images?.length) return

    const timer = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % images.length)
    }, interval)
    return () => clearInterval(timer)
  }, [images, interval])

  return (
    <div className="relative w-full h-full">
      {images.map((src, index) => (
        <img
          key={index}
          src={src}
          alt={`Eugene Lee carousel image ${index + 1}`}
          loading="eager"
          decoding="async"
          sizes="(max-width: 768px) 100vw, 50vw"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}
        />
      ))}
    </div>
  )
}

function Section({ id, title, className = '', children }) {
  return (
    <section id={id} className={`scroll-mt-24 bg-bone ${className}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        {title && <h2 className="text-2xl font-semibold mb-6 text-center">{title}</h2>}
        {children}
      </div>
    </section>
  )
}

function FillerBlock({ className = '' }) {
  return <div className={`bg-neutral-100 text-neutral-300 text-xs p-4 leading-4 ${className}`}>{'filler '.repeat(80)}</div>
}

const concertDate = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' })

function WorkList({ works }) {
  return (
    <ul className="list-disc pl-5 text-sm text-neutral-700 mt-2 space-y-1">
      {works.map(([composer, title, part]) => (
        <li key={title}>
          <span className="font-medium">{composer}:</span> {title}
          {part && <span className="text-neutral-600"> — <span className="whitespace-nowrap">{part}</span></span>}
        </li>
      ))}
    </ul>
  )
}

function YaleRepertoire() {
  const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/New_York' }).format(new Date())

  return (
    <section id="orchestral-repertoire" className="scroll-mt-24 space-y-5">
      <h4 className="font-semibold">Orchestral Repertoire</h4>
      {seasons.map(({ label, concerts }) => (
        <div key={label}>
          <h5 className="font-medium">Yale Symphony Orchestra, {label}</h5>
          <WorkList works={concerts.flatMap(concert => concert.works.filter(([, , part]) => part))} />
          <details className="mt-3 text-sm text-neutral-700">
            <summary className="cursor-pointer hover:text-black">
              {label} Woolsey Hall programs{concerts.some(({ date }) => date > today) && ' and upcoming concerts'}
            </summary>
            <div className="mt-4 pl-4 space-y-5 border-l border-black/10">
              <p>Flute and piccolo parts are noted beside the works performed.</p>
              {concerts.map(({ date, title, url, works }) => (
                <div key={date}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-black">
                    <time dateTime={date}>{concertDate.format(new Date(date))}</time> — {title}
                  </a>
                  {date > today && <span className="text-neutral-600"> (Upcoming)</span>}
                  <WorkList works={works} />
                </div>
              ))}
            </div>
          </details>
        </div>
      ))}
    </section>
  )
}

function Resume() {
  return (
    <div className="space-y-12">
      {/* Albums Section */}
      <section>
        <h3 className="text-lg sm:text-xl font-semibold border-b pb-2 mb-4">Albums</h3>
        <div className="mb-2">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
            <span className="font-medium">Going Solo: 20th-Century Virtuosities for Solo Flute</span>
            <span className="text-neutral-500">October 14, 2024</span>
          </div>
          <div className="text-sm text-neutral-600 mt-1">Available on All Platforms</div>
        </div>
      </section>

      {/* Awards Section */}
      <section>
        <h3 className="text-lg sm:text-xl font-semibold border-b pb-2 mb-4">Awards</h3>
        <div className="space-y-4">
          {[
            {
              title: "Massachusetts Governor’s Citation in Recognition",
              date: 'November 25, 2024',
              sub: 'Awarded for excellence in music by Maura T. Healey, Governor of Massachusetts',
            },
            {
              title: "Finalist for From the Top's Learning and Media Lab Fellowship",
              date: 'December 4, 2024',
              sub: 'Awarded by the National Public Radio',
            },
            {
              title: '2025 National YoungArts Award Winner (Classical Music/Flute)',
              date: 'November 26, 2024',
              sub: 'Awarded by YoungArts - The National Foundation for the Advancement of Artists',
            },
            {
              title: '2024 National YoungArts Award Winner (Classical Music/Flute)',
              date: 'November 30, 2023',
              sub: 'Awarded by YoungArts - The National Foundation for the Advancement of Artists',
            },
            {
              title: "1st Place in Woodwinds & Brass - UMASS Amherst Young Artist Awards 2023",
              date: 'June 10, 2023',
              sub: 'Awarded by UMASS Amherst College of Humanities & Fine Arts Department of Music and Dance',
            },
            {
              title: '2nd Place - 21st National Student Music Scholarship Competition of Seoul',
              date: 'March 3, 2021',
              sub: 'Awarded by the Venusto Musicians Association',
            },
            {
              title: '1st Place - 20th National Student Music Scholarship Competition of Seoul',
              date: 'September 13, 2020',
              sub: 'Awarded by the Venusto Musicians Association',
            },
            {
              title: '1st Place - 39th Haneum Music Competition',
              date: 'December 28, 2019',
              sub: 'Awarded by Haneum Music Competition',
            },
            {
              title: '1st place in Flute & Overall 2nd place in Winds - 19th Music Education News Competition',
              date: 'October 28, 2019',
              sub: 'Awarded by the president of the Music Education News',
            },
            {
              title: '3rd place - 23rd National Wind Instrument Competition',
              date: 'August 17, 2019',
              sub: 'Awarded by the Wind Music Alumni Association at Seoul National University College of Music',
            },
            {
              title: '1st Place - 2019 Semester 1 Hanye Music Competition',
              date: 'June 8, 2019',
              sub: 'Awarded by the president of the Korea Arts Evaluation Committee',
            },
          ].map((a, i) => (
            <div key={i}>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                <span className="font-medium">{a.title}</span>
                <span className="text-neutral-500">{a.date}</span>
              </div>
              <div className="text-sm text-neutral-600">{a.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Performing Experiences Section */}
      <section>
        <h3 className="text-lg sm:text-xl font-semibold border-b pb-2 mb-4">Performance Experience</h3>
        <div className="space-y-4">
          {[
            { t: 'Yale Symphony Orchestra', d: 'August 2025 – Present', sub: 'Flute (rotating principal) and piccolo' },
            { t: 'Yale Symphony Orchestra Halloween Show', d: 'October 2025 and 2026', sub: 'Flute' },
            { t: 'Yale Symphony Orchestra at the Center for Engineering Innovation and Design', d: 'January 30, 2026', sub: 'Flute in chamber selections from Appalachian Spring and Interstellar' },
            { t: 'Yale Family Weekend Concert', d: 'October 4, 2025', sub: 'First flute in Adrian Pop’s Triptic with the Yale Symphony Orchestra' },
            { t: 'Boston Ballet Next Generation Orchestra', d: 'February - May 2025', sub: 'Flute/Piccolo' },
            { t: 'Youth Philharmonic Orchestra - New England Conservatory Preparatory School', d: 'September 2024 - May 2025', sub: 'Principal Flute/Piccolo' },
            { t: 'Continuo Music Goddard House Recital for Senior Citizens', d: 'November 10, 2024' },
            { t: 'Boston City Showcase Sponsored Solo Recital', d: 'September 25, 2024' },
            { t: '2024 Greece Tour: Youth Symphony Orchestra New England Conservatory Preparatory School', d: 'June 2024', sub: 'Principal Flute/Piccolo' },
            { t: 'Youth Symphony - New England Conservatory Preparatory School', d: 'September 2023 - June 2024', sub: 'Principal Flute/Piccolo' },
            { t: 'Honors Woodwind Quintet - New England Conservatory Preparatory School', d: 'September 2023 - May 2024', sub: 'Flute' },
            { t: 'Junior Repertory Orchestra - New England Conservatory Preparatory School', d: 'September 2022 - April 2023', sub: 'Principal Flute' },
            { t: '59th Music Education News Competition Winners’ Concert', d: 'January 19, 2020' },
          ].map((p, i) => (
            <div key={i}>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                <span className="font-medium">{p.t}</span>
                <span className="text-neutral-500">{p.d}</span>
              </div>
              {p.sub && <div className="text-sm text-neutral-600">{p.sub}</div>}
            </div>
          ))}
        </div>
      </section>

      {/* Musical Education Section */}
      <section>
        <h3 className="text-lg sm:text-xl font-semibold border-b pb-2 mb-4">Education</h3>
        <div className="space-y-2">
          <div>
            <span className="font-medium">Yale University, New Haven, CT</span>
            <span className="text-neutral-500 block">Expected May 2029</span>
            <div className="text-sm text-neutral-600">B.A. in Architecture</div>
          </div>
          <div>
            <span className="font-medium">New England Conservatory of Music, Preparatory School, Boston, MA</span>
            <span className="text-neutral-500 block">April 2022 - May 2025</span>
            <div className="text-sm text-neutral-600">Flute studies with Nina Barwell</div>
          </div>
          <div>
            <span className="font-medium">Yewon School (예원학교), Seoul, South Korea</span>
            <span className="text-neutral-500 block">March 2020 - December 2021</span>
            <div className="text-sm text-neutral-600">Classical Flute Performance Major</div>
          </div>
        </div>
      </section>

      {/* Repertoire Section */}
      <section>
        <h3 className="text-lg sm:text-xl font-semibold border-b pb-2 mb-4">Repertoire</h3>
        <div className="space-y-6">
          {[
            {
              h: 'Concertos',
              items: [
                ['Franz Benda', 'Flute Concerto in E minor'],
                ['Michel Blavet', 'Flute Concerto in A minor'],
                ['François Devienne', 'Flute Concerto No. 4 in G major; Flute Concerto No. 7 in E minor'],
                ['Jacques Ibert', 'Flute Concerto'],
                ['Saverio Mercadante', 'Flute Concerto in E minor'],
                ['Carl Nielsen', 'Flute Concerto, CNW. 42'],
                ['Carl Reinecke', 'Flute Concerto in D major, Op. 283'],
                ['Carl Stamitz', 'Flute Concerto in G major, Op. 29'],
                ['Wolfgang Amadeus Mozart', 'Flute Concerto No. 1 in G major, KV. 313; Flute Concerto No. 2 in D major, KV. 314'],
              ],
            },
            {
              h: 'Flute with Accompaniment',
              items: [
                ['Johann Sebastian Bach', 'Flute Sonata in E♭ major, BWV 1031; Flute Sonata in C major, BWV 1033'],
                ['Carl Philipp Emanuel Bach', 'Hamburger Sonata for Flute and Basso Continuo in G major'],
                ['Eldon Burton', 'Sonatina for Flute and Piano'],
                ['Cécile Chaminade', 'Flute Concertino, Op. 107'],
                ['Albert Franz Doppler', 'Andante and Rondo, Op. 25 for Two Flutes and Piano'],
                ['Gabriel Fauré', 'Fantaisie, Op. 79'],
                ['Philippe Gaubert', 'Fantaisie; Nocturne et Allegro Scherzando'],
                ['Paul Agricol Genin', 'Carnaval de Venice, Op. 14'],
                ['Howard Hanson', 'Serenade for Solo Flute, Harp, and String Orchestra'],
                ['Paul Hindemith', 'Sonata for Flute and Keyboard'],
                ['Wolfgang Amadeus Mozart', 'Flute Sonata No. 4 in F major, KV. 13'],
                ['Robert Muczynski', 'Sonata for Flute and Piano'],
                ['Otar Taktakishvili', 'Sonata in G major for Flute and Piano'],
                ['Georg Philipp Telemann', 'Sonata in F minor for Flute and Piano'],
                ['Paul Taffanel', 'Andante Pastoral and Scherzettino'],
              ],
            },
            {
              h: 'Solo Flute Without Accompaniment',
              items: [
                ['Johann Sebastian Bach', 'Partita in A minor, BWV 1013'],
                ['Ian Clarke', 'The Great Train Race'],
                ['Valerie Coleman', 'Danza de la Mariposa'],
                ['Claude Debussy', 'Syrinx'],
                ['Gabriel Fauré', 'Morceau de Concours'],
                ['Paul Hindemith', 'Acht Stücke für Flöte Allein'],
                ['Sigfrid Karg-Elert', 'Sonata Appassionata, Op. 140'],
                ['Robert Muczynski', 'Three Preludes for Solo Flute'],
                ['Georg Philipp Telemann', 'Twelve Fantasias for Flute Without Bass'],
              ],
            },
            {
              h: 'Chamber Ensembles',
              items: [
                ['Jenni Brandon', 'Five Frogs for Woodwind Quintet'],
                ['Aaron Copland', 'Appalachian Spring (excerpts for 13 instruments)'],
                ['François-René Gebauer', 'Quatuor concertant, Op. 27, No. 2'],
                ['Modest Mussorgsky', 'Pictures at an Exhibition (Arr. Joachim Linckelmann for Woodwind Quintet)'],
                ['Anton Reicha', 'Quintette for Flute, Oboe, Clarinet, Horn, and Bassoon in E minor'],
                ['Hans Zimmer', 'Interstellar (arr. Tommaso Bailo)'],
              ],
            },
          ].map(group => (
            <div key={group.h}>
              <h4 className="font-semibold">{group.h}</h4>
              <WorkList works={group.items} />
            </div>
          ))}
          <YaleRepertoire />
          <div>
            <h4 className="font-semibold">Additional Orchestral Repertoire</h4>
            <WorkList works={[
              ['Adolphe Adam', 'Excerpts from Giselle'],
              ['Ludwig van Beethoven', 'The Creatures of Prometheus Overture'],
              ['Luigi Cherubini', 'Overture to Eliza'],
              ['Aaron Copland', 'John Henry'],
              ['Antonín Dvořák', 'Symphony No. 8'],
              ['George Gershwin', 'An American in Paris'],
              ['Mikhail Glinka', 'Ruslan and Ludmila – Overture'],
              ['Camargo Guarnieri', 'Abertura Concertante'],
              ['James P. Johnson', 'Victory Stride'],
              ['Aleksandr Krein', 'Laurencia'],
              ['Steven Karidoyanes', 'Yerakina'],
              ['Quinn Mason', 'Toast of the Town Overture'],
              ['Wolfgang Amadeus Mozart', 'Symphony No. 31 in D major, “Paris”'],
              ['Sergei Prokofiev', 'Piano Concerto No. 3'],
              ['Giacomo Puccini', 'Nessun Dorma (from Turandot)'],
              ['Sergei Rachmaninoff', 'Piano Concerto No. 2'],
              ['Nikolai Rimsky-Korsakov', 'The Snow Maiden: Dance of the Tumblers'],
              ['Gioachino Rossini', 'La Cenerentola Overture'],
              ['Camille Saint-Saëns', 'Rigaudon'],
              ['Robert Schumann', 'Symphony No. 1'],
              ['Jean Sibelius', 'Violin Concerto in D minor, Op. 47'],
              ['Bedřich Smetana', 'Ma Vlast No. 2: The Moldau'],
              ['William Grant Still', 'Threnody in Memory of Jan Sibelius'],
              ['Johan Svendsen', 'Andante Funèbre'],
            ]} />
          </div>
        </div>
      </section>

      {/* Selected Writing Section */}
      <section id="writing" className="scroll-mt-24">
        <h3 className="text-lg sm:text-xl font-semibold border-b pb-2 mb-4">Selected Writing</h3>
        <div className="space-y-6">
          {papers.map((paper) => (
            <div key={paper.title} className="space-y-1">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                <span className="font-medium">
                  <em>{paper.title}:</em> {paper.subtitle}
                </span>
                <span className="text-neutral-500">{paper.date}</span>
              </div>
              <div className="text-xs text-neutral-500">{paper.context}</div>
              <p className="text-sm text-neutral-700 leading-6">{paper.description}</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm pt-0.5">
                {paper.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neutral-700 underline underline-offset-4 hover:text-black"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

function VideoGallery() {
  return (
    <div className="grid gap-8">
      {[
        { src: 'https://www.youtube.com/embed/YskuS02cvYo?si=mVDKhEAqe75gphLz', title: 'Sigfrid Karg-Elert: Sonata Appassionata, Op. 140' },
        { src: 'https://www.youtube.com/embed/GRLJ8DWT-IU?si=lTS5O491hxz1kk-L', title: 'Carl Nielsen: Flute Concerto, CNW. 42' },
        { src: 'https://www.youtube.com/embed/t-SRyJskQ4o?si=1QSxIei9_5XayZx2', title: 'Paul Hindemith: Sonata for Flute and Keyboard' },
        { src: 'https://www.youtube.com/embed/WVuYRpQ_BDI?si=bvJ9xr4te3lpZNyU', title: 'Ian Clarke: The Great Train Race' },
      ].map((v, i) => (
        <div className="flex justify-center" key={i}>
          <ResponsiveVideo src={v.src} title={v.title} />
        </div>
      ))}
    </div>
  )
}

export default function App() {
  const [albums, setAlbums] = useState([])
  const [performances, setPerformances] = useState([])

  // The target of an incoming section link only exists after React mounts.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  useEffect(() => {
    fetch('/api/discography')
      .then(r => r.json())
      .then(d => setAlbums(d.albums || []))
      .catch(() => {})
    fetch('/api/performances')
      .then(r => r.json())
      .then(d => setPerformances(d.performances || []))
      .catch(() => {})
  }, [])

  return (
    <div className="font-sans">
      <Navbar />
      
      {/* HOME / HERO with rotating images */}
      <Section
        id="home"
        /* Mobile: fill viewport minus 4rem navbar, center vertically.
          Desktop: remove the min-height + flex so layout stays exactly as before. */
        className="pt-20 md:pt-0 min-h-[calc(100svh-3rem)] md:min-h-0 flex items-center md:block"
      >
        <div
          className={
            /* Optional: simulate ~90% zoom on desktop without affecting mobile.
              Remove `md:scale-[0.9] lg:scale-100` if you want 100% everywhere. */
            "grid md:grid-cols-2 gap-8 lg:gap-10 items-center w-full transform md:scale-[0.9] lg:scale-100 md:origin-top"
          }
        >
          {/* Left side: text (always visible) */}
          <div className="text-center md:text-left">
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold tracking-tight">Eugene Lee</h1>
            <p className="mt-4 text-base md:text-lg text-neutral-700 leading-relaxed">
              Music isn’t a hobby.<br />
              Collecting coins is a hobby.<br />
              Being a musician is a way of life.<br />
              It’s who you are, not merely<br />
              something you do.
            </p>
            <div className="mt-6 flex justify-center md:justify-start items-center gap-4">
              <a
                href="https://instagram.com/eugene.__lee"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram: @eugene.__lee"
                className="text-neutral-700 hover:text-neutral-900 touch-manipulation"
              >
                <FaInstagram className="w-7 h-7 text-pink-500" />
              </a>
              <a
                href="https://www.youtube.com/@CubingFlutist"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube: @CubingFlutist"
                className="text-neutral-700 hover:text-neutral-900 touch-manipulation"
              >
                <FaYoutube className="w-7 h-7 text-red-500" />
              </a>
              <a
                href="https://open.spotify.com/artist/37tG8lF6Kh3cpf6tfvEHsA"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Spotify artist page"
                className="text-neutral-700 hover:text-neutral-900 touch-manipulation"
              >
                <FaSpotify className="w-7 h-7 text-green-500" />
              </a>
              <a
                href="https://www.linkedin.com/in/eugene-lee-yale/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="text-neutral-700 hover:text-neutral-900 touch-manipulation"
              >
                <FaLinkedin className="w-7 h-7 text-blue-500" />
              </a>
            </div>
          </div>

          {/* Right side: carousel — hidden on mobile, unchanged on desktop */}
          <div className="relative aspect-[3/4] rounded-2xl overflow-hidden hidden md:block">
            <Carousel
              images={['/eugenelee1.JPG', '/eugenelee2.JPG', '/eugenelee3.JPG']}
              interval={3000}
            />
          </div>
        </div>
      </Section>

      {/* Mobile-only rotating photo below the hero */}
      <Section id="gallery"> 
        <div className="mt-10 md:hidden w-full">
          <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
            <Carousel
              images={['/eugenelee1.JPG', '/eugenelee2.JPG', '/eugenelee3.JPG']}
              interval={3000}
            />
          </div>
        </div>
      </Section>
      
      {/* BIO */}
      <Section id="bio" title="Bio">
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          <div className="md:col-span-2 space-y-4">
            <p className="leading-7 text-neutral-800 text-justify text-sm sm:text-base">
              Eugene Lee is a Boston-based flutist and piccolo player at Yale University (Class of 2029), where he studies architecture and performs as a rotating principal flutist with the Yale Symphony Orchestra. Recent highlights in Woolsey Hall include playing second flute and piccolo in Mahler’s <em>Resurrection</em> Symphony under John Mauceri at the orchestra’s 60th anniversary concert, and opening the following season on first flute in Ravel’s <em>Le Tombeau de Couperin</em>.
            </p>
            <p className="leading-7 text-neutral-800 text-justify text-sm sm:text-base">
              Eugene began his classical flute studies at Korea’s Yewon School (예원학교) before moving to Cambridge, Massachusetts, in 2022. A graduate of Cambridge Rindge and Latin School, he trained at the New England Conservatory Preparatory School in the studio of Nina Barwell, serving as principal flutist of the Youth Philharmonic Orchestra under Juliano Aniceto, touring Greece with the Youth Symphony, and playing in the Honors Woodwind Quintet coached by Gregory Newton. He also credits Steven Karidoyanes (YS), Adam Grossman (JRO), and Peter Jarvis (YSO) for shaping his orchestral playing during his earlier years at NEC Prep.
            </p>
            <p className="leading-7 text-neutral-800 text-justify text-sm sm:text-base">
              Recent musical projects include his debut solo album, <em>Going Solo: 20th-Century Virtuosities for Solo Flute</em> (2024), and an appearance as a guest soloist with the Boston City Showcase at First Church in Cambridge. His honors include being named a National YoungArts Award Winner in classical flute in both 2024 and 2025, receiving a 2024 Massachusetts Governor’s Citation for excellence in music, first prize in woodwinds and brass at the 2023 UMass Amherst Young Artist Awards, and a finalist spot in NPR’s <em>From the Top</em> Learning &amp; Media Lab Fellowship.
            </p>
            <p className="leading-7 text-neutral-800 text-justify text-sm sm:text-base">
              Beyond performance, Eugene’s curiosity about how buildings shape sound has guided his studies in architecture. In <em>Reverence in Reverberance</em> (2025), an illustrated paper bringing the architectural plans and acoustics of Hagia Sophia and St. Peter’s Basilica into dialogue with Johann Joseph Fux’s sixteenth-century counterpoint treatise <em>Gradus ad Parnassum</em>, he explored how Abrahamic sacred domes linger over vocal polyphony. Following that interest in Abrahamic sacred domes to Italy, he spent a summer in Rome with Pratt Institute and ended up studying Palazzo Madama—the Renaissance palace that currently houses the Italian Senate—in <em>The Contingent Center</em> (2026). Away from the flute and the library, he contributes photography to <em>The Yale Politic</em>, works on the Yale Symphony Orchestra’s stage crew, and teaches Korean at Yale as a tutor and undergraduate learning assistant.
            </p>
            <p className="leading-7 text-neutral-800 text-justify text-sm sm:text-base">
              Prior to Yale, Eugene spent two semesters and a summer at the Center for Astrophysics | Harvard &amp; Smithsonian with the Minor Planet Center’s “Planetary Defenders” team, refining an equation for asteroid-orbit uncertainty and building a Python workflow to verify coordinates for more than 2,500 observatories worldwide. He also tutors English for Korean professionals through Ringle and founded the Rubik’s Cube Club at Cambridge Rindge and Latin School, launching youth workshops and hosting a World Cube Association–sanctioned competition for more than 150 competitors from across New England.
            </p>
          </div>
          <div className="space-y-3">
            <div className="rounded-xl bg-white shadow-soft border border-black/5 p-4">
              <h4 className="font-semibold">Highlights</h4>
              <ul className="text-sm mt-2 list-disc pl-5 text-neutral-700 space-y-1">
                <li>Based in Boston and New Haven</li>
                <li>Yale College ’29, Architecture</li>
                <li>Flute (rotating principal) and piccolo, Yale Symphony Orchestra</li>
                <li>Former principal flute, NEC Prep Youth Philharmonic Orchestra</li>
                <li>YoungArts award winner in classical flute, 2024 and 2025</li>
                <li>MA Governor’s Citation for excellence in music (2024)</li>
                <li>Korean language tutor and undergraduate learning assistant at Yale</li>
                <li>English tutor for Korean professionals at Ringle</li>
                <li>Former intern, Minor Planet Center at the Center for Astrophysics | Harvard &amp; Smithsonian</li>
                <li>Founder of the Cambridge Rindge and Latin School Rubik’s Cube Club</li>
              </ul>
              <p className="mt-3 text-sm">
                <a className="underline underline-offset-4" href="#orchestral-repertoire">View orchestral repertoire</a>
              </p>
            </div>
            <div className="rounded-xl bg-white shadow-soft border border-black/5 p-4">
              <h4 className="font-semibold">Press</h4>
              <p className="text-sm text-neutral-700 mt-2">
                <a
                  href="https://www.daily-joy.org/video/wartime-flute/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-700 underline"
                >
                  “Wartime Flute” on Daily Joy
                </a>
                <br />Karg-Elert’s <em>Sonata Appassionata</em>
              </p>
            </div>
            <div className="rounded-xl bg-white shadow-soft border border-black/5 p-4">
              <h4 className="font-semibold">Writing</h4>
              <ul className="text-sm text-neutral-700 mt-2 space-y-2">
                <li>
                  <a
                    href="/papers/reverence-in-reverberance.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-black"
                  >
                    <em>Reverence in Reverberance</em> (2025)
                  </a>
                  <span className="block text-xs text-neutral-600 mt-0.5">
                    Sacred domes &amp; 16th-century counterpoint ·{' '}
                    <a
                      href="https://youtu.be/i6hLHBwCyHw"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-black"
                    >
                      HaeSun Paik interview
                    </a>
                  </span>
                </li>
                <li>
                  <a
                    href="/papers/the-contingent-center.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-black"
                  >
                    <em>The Contingent Center</em> (2026)
                  </a>
                  <span className="block text-xs text-neutral-600 mt-0.5">
                    Palazzo Madama &amp; Medici power in Rome
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* DISCOGRAPHY */}
      <Section id="discography" title="Discography">
        <div className="space-y-8">
          {/* Static block for the Going Solo album */}
          <div className="flex flex-col items-center mb-6 text-center">
            <img
              src="/Going_Solo_Album_Cover.PNG"
              alt="Going Solo album cover"
              width="2100"
              height="2100"
              loading="lazy"
              decoding="async"
              className="rounded-2xl shadow-lg w-56 sm:w-64 md:w-72 h-auto"
            />
            <h2 className="mt-4 text-lg sm:text-xl font-semibold">Going Solo: 20th-Century Virtuosities for Solo Flute</h2>
            <div className="mt-2 text-sm text-neutral-500">October 14, 2024</div>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
              <span className="text-sm font-medium">Available on</span>
              <a href="https://open.spotify.com/album/6RwizD13N0X1XNJVCyE791" target="_blank" rel="noopener noreferrer" aria-label="Listen on Spotify">
                <FaSpotify className="w-6 h-6 text-green-500" />
              </a>
              <a href="https://www.youtube.com/playlist?list=OLAK5uy_lUG6lmj8KOKkDQjsvs8VwLl8vBetI8rT0" target="_blank" rel="noopener noreferrer" aria-label="Listen on YouTube">
                <FaYoutube className="w-6 h-6 text-red-500" />
              </a>
              <a href="https://music.amazon.com/albums/B0DK2H8VXD" target="_blank" rel="noopener noreferrer" aria-label="Listen on Amazon Music">
                <FaAmazon className="w-6 h-6 text-orange-500" />
              </a>
            </div>
          </div>

          {/* Sorted dynamic albums (if more than one album exists) */}
          {albums && albums.length > 1 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {albums
                .sort((a, b) => new Date(b.released) - new Date(a.released))
                .map((a, idx) => (
                  <AlbumCard key={idx} album={a} />
                ))}
            </div>
          )}
        </div>
      </Section>

      {/* PERFORMANCES */}
      <Section id="performances" title="Performance Highlights">
        <div className="space-y-12">
          {/* Solo Performances */}
          <div>
            <h3 className="text-lg sm:text-xl font-semibold mb-4">Solo</h3>
            <div className="space-y-8">
              {[
                { src: 'https://www.youtube.com/embed/YskuS02cvYo?si=mVDKhEAqe75gphLz', title: 'Sigfrid Karg-Elert: Sonata Appassionata, Op. 140', meta: ['Performed as a guest soloist of the Boston City Showcase', 'September 25, 2024', 'First Church of Cambridge'] },
                { src: 'https://www.youtube.com/embed/GRLJ8DWT-IU?si=lTS5O491hxz1kk-L', title: 'Carl Nielsen: Flute Concerto, CNW. 42' },
                { src: 'https://www.youtube.com/embed/t-SRyJskQ4o?si=1QSxIei9_5XayZx2', title: 'Paul Hindemith: Sonata for Flute and Keyboard' },
                { src: 'https://www.youtube.com/embed/WVuYRpQ_BDI?si=bvJ9xr4te3lpZNyU', title: 'Ian Clarke: The Great Train Race' },
              ].map((v, i) => (
                <div className="flex flex-col md:flex-row items-center gap-4" key={i}>
                  <div className="w-full md:w-1/2">
                    <ResponsiveVideo src={v.src} title={v.title} />
                  </div>
                  <div className="w-full md:w-1/2 text-center md:text-left">
                    <p className="text-base sm:text-lg font-medium">{v.title}</p>
                    {v.meta && (
                      <p className="text-sm text-neutral-600">
                        {v.meta[0]}<br />{v.meta[1]}<br />{v.meta[2]}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chamber Performances */}
          <div>
            <h3 className="text-lg sm:text-xl font-semibold mb-4">Chamber</h3>
            <div className="space-y-8">
              {[
                {
                  src: 'https://www.youtube.com/embed/w1NgcwAcpn4',
                  title: 'Modest Mussorgsky: Pictures at an Exhibition',
                  meta: ['(arr. for Woodwind Quintet by Joachim Linckelmann)', 'Performed by the NEC Prep Honors Woodwind Quintet', 'NEC Prep Chamber Music Showcase', 'May 22, 2024', 'Jordan Hall, Boston'],
                },
                {
                  src: 'https://www.youtube.com/embed/a9sRL40ADUc',
                  title: 'François René Gebauer: QUATUOR CONCERTANT',
                  meta: ['für Flöte, Klarinette (Oboe), Fagott und Horn. Opus 27, 2', 'Performed by the NEC Prep Honors Woodwind Quintet', 'NEC Prep Chamber Music Showcase', 'May 23, 2025', 'Jordan Hall, Boston'],
                },
              ].map((v, i) => (
                <div className="flex flex-col md:flex-row items-center gap-4" key={i}>
                  <div className="w-full md:w-1/2">
                    <ResponsiveVideo src={v.src} title={v.title} />
                  </div>
                  <div className="w-full md:w-1/2 text-center md:text-left">
                    <p className="text-base sm:text-lg font-medium">
                      {v.title}
                      {v.meta?.[0] && (
                        <>
                          <br />
                          <span className="text-sm text-neutral-700">{v.meta[0]}</span>
                        </>
                      )}
                    </p>
                    {v.meta && (
                      <p className="text-sm text-neutral-600">
                        {v.meta.slice(1).map((line, li) => (
                          <span key={line}>
                            {li > 0 && <br />}
                            {line}
                          </span>
                        ))}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* RESUME */}
      <Section id="resume" title="Resume">
        <Resume />
      </Section>

      {/* Footer */}
      <footer className="py-4 text-center text-xs sm:text-sm text-neutral-500">
        © {new Date().getFullYear()} Eugene Lee
        <img src="/FluteClearImageArtistWebsite.PNG" alt="Flute logo" className="h-7 sm:h-8 w-auto inline align-middle ml-2" />
      </footer>
    </div>
  )
}
