import { Globe2, Quote } from "lucide-react";
import { languages, profileScores, recommendation } from "@/data/exhibition";
import "@/app/profile-details.css";

export function ProfileDetails() {
  return <section className="section shell profile-details" id="languages" aria-labelledby="languages-title">
    <div className="profile-details-grid">
      <div>
        <header className="section-intro">
          <h2 id="languages-title">Languages.</h2>
        </header>

        <dl className="language-list">
          {languages.map(({ name, proficiency }) => <div key={name}>
            <dt>{name}</dt>
            <dd>{proficiency}</dd>
          </div>)}
        </dl>

        <section className="profile-scores" aria-labelledby="scores-title">
          <h3 id="scores-title"><Globe2 size={19} aria-hidden="true" /> Test scores</h3>
          <dl>
            {profileScores.map(({ title, score, date, detail }) => <div key={title}>
              <dt>{title}</dt>
              <dd><strong>{score}</strong> <span>{date}</span></dd>
              {detail && <dd className="profile-score-detail">{detail}</dd>}
            </div>)}
          </dl>
        </section>
      </div>

      <figure className="profile-recommendation" aria-labelledby="recommendation-title">
        <h2 id="recommendation-title">Recommendation</h2>
        <Quote size={28} aria-hidden="true" />
        <blockquote>{recommendation.quote}</blockquote>
        <figcaption>
          <strong>{recommendation.author}</strong>
          <span>{recommendation.context} · <time dateTime={recommendation.dateTime}>{recommendation.date}</time></span>
        </figcaption>
      </figure>
    </div>
  </section>;
}
