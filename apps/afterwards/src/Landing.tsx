import { TIMELINE } from './data/rulebook'

type Props = { onStart: () => void; onExample: () => void; onRulebook: () => void }

export function Landing({ onStart, onExample, onRulebook }: Props) {
  return (
    <>
      <section className="wrap hero">
        <div>
          <span className="eyebrow">Free · Private · India</span>
          <h1>
            The paperwork, <em>after.</em>
          </h1>
          <p className="lede">
            When someone in the family dies, their bank accounts do not come to you by themselves. Afterwards tells you exactly which forms each bank
            must accept, and fills them in for you.
          </p>
          <div className="cta">
            <button className="btn" onClick={onStart}>
              Start with one bank account
            </button>
            <button className="btn ghost" onClick={onExample}>
              See it with an example family
            </button>
          </div>
          <p className="fine">No sign-up. No fee. Nothing you type leaves this device.</p>
        </div>

        <div className="form-preview" aria-hidden="true">
          <div className="form-preview-head">
            <span>Annex V — Application for Settlement of Claim</span>
            <span className="ready">Ready to download</span>
          </div>
          <table>
            <tbody>
              <tr><td className="flabel">Bank</td><td className="fvalue">State Bank of India</td></tr>
              <tr><td className="flabel">Branch</td><td className="fvalue">Deccan Gymkhana, Pune</td></tr>
              <tr><td className="flabel">Name of deceased</td><td className="fvalue">Ramesh Kumar Iyer</td></tr>
              <tr><td className="flabel">Date of death</td><td className="fvalue">18/09/2026, Pune</td></tr>
              <tr><td className="flabel">Claimant</td><td className="fvalue">Lakshmi Iyer (Wife)</td></tr>
              <tr><td className="flabel">Account No.</td><td className="fvalue">30211234567</td></tr>
              <tr><td className="flabel">Amount</td><td className="fvalue">₹2,84,500</td></tr>
            </tbody>
          </table>
          <div className="form-preview-foot">Filled from your answers · nothing sent anywhere</div>
        </div>
      </section>

      <section className="wrap">
        <div className="stats">
          <div className="stat">
            <strong>₹72,454 cr</strong>
            <span>lying unclaimed in Indian banks, as told to the Rajya Sabha on 10 February 2026</span>
          </div>
          <div className="stat">
            <strong>{TIMELINE.days} days</strong>
            <span>is all a bank now gets to settle, once it has every document</span>
          </div>
          <div className="stat">
            <strong>5 forms</strong>
            <span>the same for every bank since April 2026, filled here from one set of answers</span>
          </div>
          <div className="stat">
            <strong>0 bytes</strong>
            <span>of your family's details sent anywhere. There is no server to send them to</span>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <span className="eyebrow">How it works</span>
        <h2 style={{ marginTop: 14 }}>Three short steps, in plain words.</h2>
        <div className="steps">
          <div className="step">
            <div className="step-num">1</div>
            <h3>Tell us about the accounts</h3>
            <p>Which bank, roughly how much, and whether there was a nominee. You see the route for each bank as you answer.</p>
          </div>
          <div className="step">
            <div className="step-num">2</div>
            <h3>Enter the details once</h3>
            <p>Names, dates and account numbers go in a single time. You never copy the same address onto five forms.</p>
          </div>
          <div className="step">
            <div className="step-num">3</div>
            <h3>Print, sign, submit, track</h3>
            <p>Download the official forms already filled, with a cover letter and a checklist. Then track each claim against the 15-day clock.</p>
          </div>
        </div>
      </section>

      <section className="wrap section" style={{ paddingTop: 0 }}>
        <div className="split">
          <div className="quote">
            <blockquote>
              “…the bank shall not insist on production of legal documents such as Succession Certificate, Letter of Administration, Probate of
              Will, etc., or seek any bond of indemnity / surety … irrespective of the amount…”
            </blockquote>
            <cite>
              Paragraph 286 of the Reserve Bank of India's Directions, on accounts with a nominee. In force from 1 April 2026.{' '}
              <a href={TIMELINE.source.url} target="_blank" rel="noreferrer">
                Read the Directions
              </a>
            </cite>
          </div>
          <div>
            <span className="eyebrow">Why trust it</span>
            <h2 style={{ marginTop: 14 }}>A rulebook you can check, not advice you have to believe.</h2>
            <ul className="ticks">
              <li>
                <div>
                  <b>Every rule shows its source</b>
                  <span>
                    Each route names the paragraph of the RBI Directions it comes from, with a link.{' '}
                    <button className="link" style={{ padding: 0 }} onClick={onRulebook}>
                      Read the whole rulebook
                    </button>
                  </span>
                </div>
              </li>
              <li>
                <div>
                  <b>No AI decides anything</b>
                  <span>A fixed, open rulebook picks the forms. The same answers always give the same result.</span>
                </div>
              </li>
              <li>
                <div>
                  <b>It says when to get a lawyer</b>
                  <span>Disputes and court papers are outside what a form can do, and Afterwards tells you so.</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 56 }}>
        <div className="also">
          <div>
            <span className="eyebrow">Same engine, another moment</span>
            <h2 style={{ margin: '10px 0 8px', fontSize: 26 }}>Turning 18</h2>
            <p>
              Afterwards runs on a small open engine: questions, a rulebook where every rule carries its source, and official forms filled in the
              browser. The same engine helps a young adult move childhood investments and accounts into their own name.
            </p>
          </div>
          {/* ponytail: relative link, so it works wherever the two apps are deployed side by side; in dev run npm run dev:18 */}
          <a className="btn ghost" href="turning-18/">
            Open Turning 18
          </a>
        </div>
      </section>

      <footer className="wrap foot">
        <p>
          <b>Not legal advice.</b> Afterwards prepares standard forms from your answers. Banks may ask for more, and may set a higher limit of their
          own. Check the filled forms before you sign them.
        </p>
        <p>Covers bank deposits. Lockers, provident fund, insurance, shares and mutual funds are not covered yet. Open source, MIT licence.</p>
      </footer>
    </>
  )
}
