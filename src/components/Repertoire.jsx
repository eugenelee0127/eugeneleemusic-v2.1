import { useState } from "react";
import { categories, filterRepertoire } from "../data/music";
import { seasons } from "../data/seasons";

export default function Repertoire() {
  const [category, setCategory] = useState("Orchestral");
  const [season, setSeason] = useState("All seasons");
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);
  const works = filterRepertoire(category, season, query);
  const visible = expanded ? works : works.slice(0, 10);
  const reset = () => {
    setQuery("");
    setSeason("All seasons");
    setExpanded(false);
  };
  return (
    <section
      className="section repertoire-section"
      id="repertoire"
      aria-labelledby="repertoire-title"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">THE REPERTOIRE</p>
          <h2 id="repertoire-title">
            A continuing
            <br />
            <em>conversation.</em>
          </h2>
        </div>
        <p>
          From the intimacy of a solo voice to the scale of a full orchestra.
          Explore works for flute, piccolo, and ensemble.
        </p>
      </div>
      <div
        className="category-tabs"
        role="group"
        aria-label="Repertoire category"
      >
        {categories.map((item) => (
          <button
            type="button"
            key={item}
            aria-pressed={category === item}
            onClick={() => {
              setCategory(item);
              setSeason("All seasons");
              setExpanded(false);
            }}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="repertoire-tools">
        <div className="search-field">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m16 16 4.5 4.5" />
          </svg>
          <label className="sr-only" htmlFor="repertoire-search">
            Search composer or work
          </label>
          <input
            id="repertoire-search"
            type="search"
            value={query}
            placeholder="Search composer or work"
            onChange={(e) => {
              setQuery(e.target.value);
              setExpanded(false);
            }}
          />
        </div>
        {category === "Orchestral" && (
          <div className="season-select">
            <label className="sr-only" htmlFor="season-filter">
              Filter by YSO season
            </label>
            <select
              id="season-filter"
              value={season}
              onChange={(e) => {
                setSeason(e.target.value);
                setExpanded(false);
              }}
            >
              <option>All seasons</option>
              {seasons.map((s) => (
                <option key={s.label} value={s.label}>
                  YSO {s.label}
                </option>
              ))}
            </select>
            <span aria-hidden="true">⌄</span>
          </div>
        )}
        <span className="result-count" role="status">
          {works.length} {works.length === 1 ? "work" : "works"}
        </span>
      </div>
      {category === "Orchestral" && (
        <p className="repertoire-note">
          Includes YSO’s published 2025–26 and 2026–27 programs.{" "}
          <span className="upcoming-tag">Upcoming</span> marks spring 2027
          programming.
        </p>
      )}
      <div
        className="repertoire-table"
        role="region"
        aria-label="Repertoire results"
        tabIndex={0}
      >
        <table>
          <thead>
            <tr>
              <th scope="col">Composer</th>
              <th scope="col">Work</th>
              <th scope="col">Season / program</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((work) => (
              <tr key={`${work.composer}-${work.title}`}>
                <th scope="row">{work.composer}</th>
                <td>{work.title}</td>
                <td>
                  {work.programs.length ? (
                    work.programs
                      .filter(
                        (p) => season === "All seasons" || p.season === season,
                      )
                      .map((program) => (
                        <div className="program-reference" key={program.date}>
                          <a
                            href={program.source}
                            target="_blank"
                            rel="noreferrer"
                            title={`${program.title} · ${program.date}`}
                          >
                            YSO {program.season}
                          </a>
                          {program.upcoming && (
                            <span className="upcoming-tag">Upcoming</span>
                          )}
                        </div>
                      ))
                  ) : (
                    <span className="repertoire-type">
                      {work.category === "Orchestral"
                        ? "Earlier repertoire"
                        : work.category}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {works.length === 0 && (
          <div className="empty-state">
            <p>No works found. Try another composer or title.</p>
            <button className="text-link" type="button" onClick={reset}>
              Clear filters
            </button>
          </div>
        )}
      </div>
      {works.length > 10 && (
        <button
          type="button"
          className="button button-outline repertoire-more"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Show fewer works" : `View all ${works.length} works`}
        </button>
      )}
      {category === "Orchestral" && (
        <details className="source-note">
          <summary>About the YSO programs</summary>
          <p>
            YSO entries document ensemble programming, including works without
            flute parts; they do not specify individual seating. The list
            includes all works published for the main concert series and the
            Messiah singalongs. Unpublished Halloween and Commencement
            selections are not listed. Programs may change.
          </p>
          <div>
            {seasons.map((s) => (
              <a
                key={s.label}
                href={s.concerts[0].source}
                target="_blank"
                rel="noreferrer"
              >
                {s.label} season
              </a>
            ))}
          </div>
        </details>
      )}
    </section>
  );
}
