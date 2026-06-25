import { Link } from "react-router-dom";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { BackgroundEffects } from "@/components/layout/BackgroundEffects";
import { Footer } from "@/components/layout/Footer";

export function FeaturesPage() {
  return (
    <>
      <BackgroundEffects />
      <PublicNavbar />
      <main>
  <div className="container">

    <div className="page-hero">
      <div className="badge glass reveal">
        <span className="badge-dot"></span>
        Eight reasons it's the only coach you need
      </div>
      <h1 className="reveal" style={{marginTop: "24px"}}>Features that <span className="serif">actually move the needle</span>.</h1>
      <p className="reveal">Every feature is built around one idea: make your reps count, and keep your data yours.</p>
    </div>

    {/* Overview tiles */}
    <div className="feature-overview">
      <div className="feature-tile glass reveal"><div className="icon">🎙️</div><h3>Realistic rounds</h3><p>Behavioral, technical, case.</p></div>
      <div className="feature-tile glass reveal"><div className="icon">⚡</div><h3>Instant feedback</h3><p>Clarity, structure, substance.</p></div>
      <div className="feature-tile glass reveal"><div className="icon">🔒</div><h3>100% local</h3><p>Nothing leaves your laptop.</p></div>
      <div className="feature-tile glass reveal"><div className="icon">🎤</div><h3>Voice or text</h3><p>Type or speak answers.</p></div>
      <div className="feature-tile glass reveal"><div className="icon">🧩</div><h3>Custom prompts</h3><p>Bring your own questions.</p></div>
      <div className="feature-tile glass reveal"><div className="icon">📈</div><h3>Progress tracking</h3><p>See your scores climb.</p></div>
      <div className="feature-tile glass reveal"><div className="icon">🎚️</div><h3>Adaptive difficulty</h3><p>Junior to staff+.</p></div>
      <div className="feature-tile glass reveal"><div className="icon">⭐</div><h3>STAR coaching</h3><p>Nudges, not lectures.</p></div>
    </div>

    {/* Deep dive: Realistic interviews */}
    <div className="feature-block">
      <div className="ft-text reveal">
        <div className="ft-eyebrow">Realism</div>
        <h2>Interviews that feel like the real thing.</h2>
        <p>Behavioral rounds that probe for self-awareness. Technical rounds that follow up on your approach. Case interviews that push back when your logic is shaky. Every preset is tuned to match the rhythm of a real interview.</p>
        <ul>
          <li>Three question styles: behavioral, technical, case / system design</li>
          <li>Six role presets across PM, SWE, DS, design, consulting, and more</li>
          <li>Follow-up questions that react to your previous answer</li>
        </ul>
      </div>
      <div className="ft-visual reveal">
        <div className="vmock glass">
          <div style={{fontSize: "12px", fontWeight: "600", color: "var(--ink-2)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "14px"}}>Question library · 240 prompts</div>
          <div className="qt-list">
            <div className="qt-item"><span className="qt-icon">🧠</span> Behavioral · conflict resolution<span className="qt-count">38</span></div>
            <div className="qt-item"><span className="qt-icon">⚙️</span> Technical · coding fundamentals<span className="qt-count">62</span></div>
            <div className="qt-item"><span className="qt-icon">🏛️</span> System design · scale &amp; tradeoffs<span className="qt-count">44</span></div>
            <div className="qt-item"><span className="qt-icon">📊</span> Case · market sizing &amp; strategy<span className="qt-count">36</span></div>
            <div className="qt-item"><span className="qt-icon">🎯</span> Product · strategy &amp; execution<span className="qt-count">60</span></div>
          </div>
        </div>
      </div>
    </div>

    {/* Deep dive: Instant feedback */}
    <div className="feature-block reverse">
      <div className="ft-text reveal">
        <div className="ft-eyebrow">Feedback</div>
        <h2>Scored the moment you submit.</h2>
        <p>Four dimensions, scored 0–100, with specific line-level tips instead of vague encouragement. Watch your scores update live as you refine an answer — and replay your best takes any time.</p>
        <ul>
          <li>Clarity, Structure, Substance, Confidence — the four things that actually win rooms</li>
          <li>Specific nudges: "name a stakeholder", "add a number", "tighten your opening"</li>
          <li>Save and replay your top-scoring answers as a personal playbook</li>
        </ul>
      </div>
      <div className="ft-visual reveal">
        <div className="vmock glass">
          <div style={{fontSize: "12px", fontWeight: "600", color: "var(--ink-2)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "14px"}}>Round 4 · Feedback</div>
          <div className="fbv-list">
            <div className="fbv-row"><span className="fbv-label">Clarity</span><span className="fbv-bar"><span className="fbv-fill" style={{width: "88%"}}></span></span><span className="fbv-num">88</span></div>
            <div className="fbv-row"><span className="fbv-label">Structure</span><span className="fbv-bar"><span className="fbv-fill" style={{width: "82%"}}></span></span><span className="fbv-num">82</span></div>
            <div className="fbv-row"><span className="fbv-label">Substance</span><span className="fbv-bar"><span className="fbv-fill" style={{width: "79%"}}></span></span><span className="fbv-num">79</span></div>
            <div className="fbv-row"><span className="fbv-label">Confidence</span><span className="fbv-bar"><span className="fbv-fill" style={{width: "91%"}}></span></span><span className="fbv-num">91</span></div>
          </div>
          <div className="fbv-hint">💡 Add a measurable result — "reduced p95 latency by 40%" hits harder than "improved performance".</div>
        </div>
      </div>
    </div>

    {/* Deep dive: Local & private */}
    <div className="feature-block">
      <div className="ft-text reveal">
        <div className="ft-eyebrow">Privacy</div>
        <h2>Your answers never leave your laptop.</h2>
        <p>The whole stack runs locally through Ollama. No API keys, no rate limits, no per-minute charges, no telemetry, no "we may review your conversations for quality". Open Activity Monitor while practicing — zero outbound traffic.</p>
        <ul>
          <li>Built on Gemma 3 + Ollama — both fully open-source</li>
          <li>No account, no login, no email gate</li>
          <li>Your practice history stays on your disk, in plain JSON you can read</li>
        </ul>
      </div>
      <div className="ft-visual reveal">
        <div className="vmock glass">
          <div style={{fontSize: "12px", fontWeight: "600", color: "var(--ink-2)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "14px"}}>Activity Monitor · network</div>
          <div className="net-list">
            <div className="net-row"><span className="net-status">·</span><span className="net-host">localhost:11434</span><span className="net-count">342 req</span></div>
            <div className="net-row"><span className="net-status">·</span><span className="net-host">127.0.0.1</span><span className="net-count">12 req</span></div>
            <div className="net-row" style={{opacity: "0.4"}}><span className="net-status">·</span><span>(no outbound traffic)</span><span className="net-count">—</span></div>
          </div>
          <div className="net-summary">
            <div className="net-big">0 KB</div>
            <div className="net-sub">sent to external servers</div>
          </div>
        </div>
      </div>
    </div>

    {/* Deep dive: Voice */}
    <div className="feature-block reverse">
      <div className="ft-text reveal">
        <div className="ft-eyebrow">Voice &amp; text</div>
        <h2>Speak the way you'll actually interview.</h2>
        <p>Most interviews happen out loud. Practice the same way. Speak your answer, watch it transcribe live, then submit. The model scores your spoken answer using the same rubric — filler words, pacing, and clarity all count.</p>
        <ul>
          <li>One-tap recording with live waveform</li>
          <li>Local speech-to-text via Whisper — nothing leaves your machine</li>
          <li>Detects filler words and flags them in your feedback</li>
        </ul>
      </div>
      <div className="ft-visual reveal">
        <div className="vmock glass">
          <div style={{fontSize: "12px", fontWeight: "600", color: "var(--ink-2)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "14px"}}>Recording</div>
          <div className="wave-area" id="wave"></div>
          <div className="wave-label">
            <div className="wave-time">01:24</div>
            <div style={{marginTop: "6px"}}>Listening… speak naturally</div>
          </div>
        </div>
      </div>
    </div>

    {/* Deep dive: Progress tracking */}
    <div className="feature-block">
      <div className="ft-text reveal">
        <div className="ft-eyebrow">Progress</div>
        <h2>Watch your scores climb session over session.</h2>
        <p>Every round you finish is logged. The dashboard shows your trajectory across dimensions, surfaces the questions you keep bombing, and predicts where the next rep will move the needle the most.</p>
        <ul>
          <li>Trailing 30-day score chart per dimension</li>
          <li>Identify weak question types automatically</li>
          <li>Export your history as a JSON / CSV anytime</li>
        </ul>
      </div>
      <div className="ft-visual reveal">
        <div className="vmock glass">
          <div className="chart-meta">
            <span className="chart-title">Last 30 days · overall</span>
            <span className="chart-delta">↑ 14 pts</span>
          </div>
          <div className="chart">
            <svg viewBox="0 0 320 140" preserveAspectRatio="none">
              <defs>
                <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stop-color="#7c8cff" stop-opacity="0.5"/>
                  <stop offset="1" stop-color="#7c8cff" stop-opacity="0"/>
                </linearGradient>
              </defs>
              {/* Grid */}
              <line x1="0" y1="35" x2="320" y2="35" stroke="rgba(255,255,255,0.04)" />
              <line x1="0" y1="70" x2="320" y2="70" stroke="rgba(255,255,255,0.04)" />
              <line x1="0" y1="105" x2="320" y2="105" stroke="rgba(255,255,255,0.04)" />
              {/* Area */}
              <path d="M0,110 L20,100 L40,105 L60,90 L80,92 L100,80 L120,82 L140,70 L160,75 L180,60 L200,62 L220,50 L240,55 L260,42 L280,40 L300,32 L320,28 L320,140 L0,140 Z" fill="url(#chartFill)" />
              {/* Line */}
              <path d="M0,110 L20,100 L40,105 L60,90 L80,92 L100,80 L120,82 L140,70 L160,75 L180,60 L200,62 L220,50 L240,55 L260,42 L280,40 L300,32 L320,28" fill="none" stroke="#b07cff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              {/* Last point */}
              <circle cx="320" cy="28" r="4" fill="#fff" stroke="#b07cff" stroke-width="2"/>
            </svg>
          </div>
        </div>
      </div>
    </div>

    {/* Deep dive: STAR coaching */}
    <div className="feature-block reverse">
      <div className="ft-text reveal">
        <div className="ft-eyebrow">STAR coaching</div>
        <h2>Nudges, not lectures.</h2>
        <p>Most interview advice is generic. Interview Ace reads your answer in real time and points at the missing piece — a Situation you skipped, a Task you buried, a Result without a number. The four-cell STAR grid lights up as you fill it in.</p>
        <ul>
          <li>Live STAR coverage meter in the answer panel</li>
          <li>Inline prompts like "what was the measurable result?"</li>
          <li>Optional: STAR-only mode for first-pass practice</li>
        </ul>
      </div>
      <div className="ft-visual reveal">
        <div className="vmock glass">
          <div style={{fontSize: "12px", fontWeight: "600", color: "var(--ink-2)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "14px"}}>STAR coverage · your answer</div>
          <div className="star-grid">
            <div className="star-cell done"><div className="star-letter">S</div><div className="star-name">Situation</div><div className="star-sub">Covered · 12s</div></div>
            <div className="star-cell done"><div className="star-letter">T</div><div className="star-name">Task</div><div className="star-sub">Covered · 8s</div></div>
            <div className="star-cell done"><div className="star-letter">A</div><div className="star-name">Action</div><div className="star-sub">Covered · 28s</div></div>
            <div className="star-cell"><div className="star-letter">R</div><div className="star-name">Result</div><div className="star-sub">Missing — add a number</div></div>
          </div>
        </div>
      </div>
    </div>

    {/* Comparison table */}
    <div className="compare glass reveal">
      <table>
        <thead>
          <tr>
            <th></th>
            <th className="col-us">Interview Ace</th>
            <th>Cloud AI coaches</th>
            <th>Human mock</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Available 24/7</td><td className="col-us yes">✓</td><td className="yes">✓</td><td className="no">—</td></tr>
          <tr><td>Unlimited reps</td><td className="col-us yes">✓</td><td>$$ per session</td><td className="no">—</td></tr>
          <tr><td>Data stays on device</td><td className="col-us yes">✓</td><td className="no">uploaded</td><td className="no">leaks</td></tr>
          <tr><td>No account required</td><td className="col-us yes">✓</td><td className="no">email gate</td><td className="no">—</td></tr>
          <tr><td>Custom question sets</td><td className="col-us yes">✓</td><td className="yes">✓</td><td className="no">—</td></tr>
          <tr><td>Free &amp; open source</td><td className="col-us yes">✓</td><td className="no">subscription</td><td className="no">$$$</td></tr>
        </tbody>
      </table>
    </div>

    {/* Final CTA */}
    <section>
      <div className="final-cta glass reveal">
        <h2>Stop reading about it.<br />Start <span style={{fontFamily: "'Instrument Serif',serif", fontStyle: "italic", fontWeight: "400"}}>reping</span>.</h2>
        <p>The fastest way to get better at interviews is to do interviews. Open the practice room, run a round, see where you stand.</p>
        <Link to="/install" className="btn btn-secondary glass glass-btn" style={{marginRight: "12px"}}>Install guide</Link>
        <Link to="/setup" className="btn btn-primary glass-btn">
          Open the practice room
          <span className="arrow">→</span>
        </Link>
      </div>
    </section>

  </div>
</main>
      <Footer />
    </>
  );
}
