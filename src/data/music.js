import { originalRepertoire } from "./catalog.js";
import { seasons } from "./seasons.js";

export const links = {
  spotify: "https://open.spotify.com/artist/37tG8lF6Kh3cpf6tfvEHsA",
  album: "https://open.spotify.com/album/6RwizD13N0X1XNJVCyE791",
  youtube: "https://www.youtube.com/@CubingFlutist",
  youtubeAlbum:
    "https://www.youtube.com/playlist?list=OLAK5uy_lUG6lmj8KOKkDQjsvs8VwLl8vBetI8rT0",
  amazon: "https://music.amazon.com/albums/B0DK2H8VXD",
  instagram: "https://instagram.com/eugene.__lee",
  press: "https://www.daily-joy.org/video/wartime-flute/",
};

export const recordings = [
  {
    id: "YskuS02cvYo",
    composer: "Sigfrid Karg-Elert",
    title: "Sonata Appassionata, Op. 140",
    category: "Solo",
    detail:
      "Boston City Showcase · First Church of Cambridge · September 25, 2024",
  },
  {
    id: "GRLJ8DWT-IU",
    composer: "Carl Nielsen",
    title: "Flute Concerto, CNW 42",
    category: "Solo",
    detail: "With accompaniment",
  },
  {
    id: "t-SRyJskQ4o",
    composer: "Paul Hindemith",
    title: "Sonata for Flute and Keyboard",
    category: "Solo",
    detail: "With accompaniment",
  },
  {
    id: "WVuYRpQ_BDI",
    composer: "Ian Clarke",
    title: "The Great Train Race",
    category: "Solo",
    detail: "Unaccompanied flute",
  },
  {
    id: "w1NgcwAcpn4",
    composer: "Modest Mussorgsky",
    title: "Pictures at an Exhibition",
    category: "Chamber",
    detail:
      "Arr. Joachim Linckelmann · NEC Prep Honors Woodwind Quintet · Jordan Hall · May 22, 2024",
  },
  {
    id: "a9sRL40ADUc",
    composer: "François René Gebauer",
    title: "Quatuor concertant, Op. 27, No. 2",
    category: "Chamber",
    detail: "NEC Prep chamber musicians · Jordan Hall · May 23, 2025",
  },
];

export const categories = [
  "Orchestral",
  "Concertos",
  "With accompaniment",
  "Solo flute",
  "Chamber",
];
const categoryMap = [
  "Concertos",
  "With accompaniment",
  "Solo flute",
  "Chamber",
  "Orchestral",
];
const works = originalRepertoire.flatMap((group, index) =>
  group.items.flatMap(([composer, titles]) =>
    titles
      .split("; ")
      .map((title) => ({
        composer,
        title,
        category: categoryMap[index],
        programs: [],
      })),
  ),
);
for (const season of seasons) {
  for (const concert of season.concerts) {
    for (const [composer, title] of concert.works) {
      let work = works.find(
        (item) =>
          item.category === "Orchestral" &&
          item.composer === composer &&
          item.title === title,
      );
      if (!work) {
        work = { composer, title, category: "Orchestral", programs: [] };
        works.push(work);
      }
      work.programs.push({
        season: season.label,
        date: concert.date,
        title: concert.title,
        source: concert.source,
        upcoming: Boolean(concert.upcoming),
      });
    }
  }
}
export const repertoire = works.sort(
  (a, b) =>
    a.composer.localeCompare(b.composer) || a.title.localeCompare(b.title),
);
export const normalize = (value) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
export function filterRepertoire(category, season, query) {
  const search = normalize(query.trim());
  return repertoire.filter(
    (work) =>
      work.category === category &&
      (season === "All seasons" ||
        work.programs.some((program) => program.season === season)) &&
      (!search || normalize(`${work.composer} ${work.title}`).includes(search)),
  );
}
