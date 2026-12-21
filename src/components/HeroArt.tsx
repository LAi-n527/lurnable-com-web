// Two candidate hero visuals for Home, built in code (no screenshots, no people).
// Home picks one with the HERO build setting; the default stays the current screen until the founder chooses.

const STOPS = [
  { age: "Around 14", title: "Choose Subjects", line: "GCSEs, IB MYP or CBSE" },
  { age: "Around 16", title: "Choose a Route", line: "A Levels, IB, T Levels or an Apprenticeship", here: true },
  { age: "Around 18", title: "Choose a University & Course", line: "Where, What & Why" },
  { age: "21 & Beyond", title: "Choose a Career", line: "A First Role, Further Study or Your Own Venture" },
];

export function HeroJourney() {
  return (
    <div className="ha-card ha-journey" role="img" aria-label="The big decisions from around 14 to 21 and beyond, with the current one marked You Are Here">
      <p className="ha-kicker">The Big Decisions</p>
      <ol>
        {STOPS.map((s, i) => (
          <li key={s.title} className={s.here ? "here" : undefined}>
            <span className="ha-dot" aria-hidden="true">{i + 1}</span>
            <div>
              <span className="ha-age">{s.age}</span>
              <b>{s.title}</b>
              <span className="ha-line">{s.line}</span>
            </div>
            {s.here && <span className="ha-here">You Are Here</span>}
          </li>
        ))}
      </ol>
      <p className="ha-foot">One Advisor & the Same Evidence at Every Step</p>
    </div>
  );
}

export function HeroEvidence() {
  return (
    <div className="ha-evidence" role="img" aria-label="Illustrative example: a taster day, a question from Atri and an advisor note together point to one strongest option, with reasons for and against">
      <div className="ha-inputs">
        <div className="ha-chip gold"><span>Taster Done</span><b>Biology Lab Day&nbsp;✓</b></div>
        <div className="ha-chip indigo"><span>Atri Asked</span><b>“What Surprised You Most?”</b></div>
        <div className="ha-chip coral"><span>Advisor Note</span><b>Loves Solving Problems With People</b></div>
      </div>
      <div className="ha-flow" aria-hidden="true" />
      <div className="ha-card ha-answer">
        <div className="ha-row"><p className="ha-kicker">Strongest Option, Today</p><span className="ha-ok">Advisor Approved ✓</span></div>
        <h2 className="ha-option">Medicine</h2>
        <p className="ha-for"><b>For</b> Enjoyed the lab day & the patient-facing work</p>
        <p className="ha-against"><b>Against</b> Long training, so test it with work experience first</p>
        <p className="ha-next">Next Step: A Hospital Volunteering Taster</p>
      </div>
      <p className="ha-note">Illustrative Example</p>
    </div>
  );
}
