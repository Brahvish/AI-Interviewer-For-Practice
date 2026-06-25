import { Link } from "react-router-dom";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { BackgroundEffects } from "@/components/layout/BackgroundEffects";
import { Footer } from "@/components/layout/Footer";

export function LandingPage() {
  return (
    <>
      <BackgroundEffects />
      <PublicNavbar />
      <main>
        <div className="container">
          {/* Hero */}
          <section className="hero">
            <div className="badge glass reveal">
              <span className="badge-dot"></span>
              Now running on Gemma 3
            </div>
            <h1 className="reveal">
              Ace your next<br />
              interview with <span className="serif">AI</span>.
            </h1>
            <p className="hero-sub reveal">
              Realistic mock interviews powered by open-source AI — running entirely on your machine.
              Sharpen your answers, get instant feedback, never share your data.
            </p>
            <div className="cta-row reveal">
              <Link to="/setup" className="btn btn-primary glass-btn">
                Start practicing
                <span className="arrow">→</span>
              </Link>
              <Link to="/how-it-works" className="btn btn-secondary glass glass-btn">
                <span style={{ fontSize: "12px" }}>▶</span>
                See how it works
              </Link>
            </div>
            <div className="hero-stats glass reveal">
              <div className="stat">
                <span className="stat-num">100%</span>
                <span className="stat-label">Local</span>
              </div>
              <div className="stat">
                <span className="stat-num">0</span>
                <span className="stat-label">Cloud calls</span>
              </div>
              <div className="stat">
                <span className="stat-num">∞</span>
                <span className="stat-label">Practice reps</span>
              </div>
            </div>
          </section>

          {/* Features preview */}
          <section id="features">
            <div className="section-head reveal">
              <div className="eyebrow">Features</div>
              <h2>Built for serious practice.</h2>
              <p className="section-sub">
                Everything you need to walk into your next interview calm, clear, and prepared.
              </p>
            </div>
            <div className="feature-grid">
              <Link to="/features" className="feature-card glass reveal">
                <div className="feature-icon">🎙️</div>
                <h3>Realistic interviews</h3>
                <p>Behavioral, technical, and case rounds — across PM, engineering, consulting, and more.</p>
              </Link>
              <Link to="/features" className="feature-card glass reveal">
                <div className="feature-icon">⚡</div>
                <h3>Instant feedback</h3>
                <p>Get scored on clarity, structure, and substance the moment you finish answering.</p>
              </Link>
              <Link to="/features" className="feature-card glass reveal">
                <div className="feature-icon">🔒</div>
                <h3>Stays on your device</h3>
                <p>Runs locally through Ollama. Your answers, your stories, your career — never uploaded.</p>
              </Link>
              <Link to="/features" className="feature-card glass reveal">
                <div className="feature-icon">📈</div>
                <h3>Track your edge</h3>
                <p>Watch your scores improve across sessions. Spot patterns, fix weaknesses, ship answers.</p>
              </Link>
            </div>
            <div style={{ textAlign: "center", marginTop: "48px" }} className="reveal">
              <Link to="/features" className="btn btn-secondary glass glass-btn">
                Explore all features
                <span className="arrow">→</span>
              </Link>
            </div>
          </section>

          {/* How it works preview */}
          <section id="how">
            <div className="section-head reveal">
              <div className="eyebrow">How it works</div>
              <h2>Three steps. Zero friction.</h2>
              <p className="section-sub">
                From unboxing your laptop to running your first mock interview in under five minutes.
              </p>
            </div>
            <div className="steps">
              <div className="step glass reveal">
                <span className="step-num">01</span>
                <h3>Install Ollama</h3>
                <p>One command, one model. Pull Gemma 3 and you're ready — no API keys, no accounts.</p>
              </div>
              <div className="step glass reveal">
                <span className="step-num">02</span>
                <h3>Pick your interview</h3>
                <p>Choose a role, a seniority level, and a question set. Or write your own prompt.</p>
              </div>
              <div className="step glass reveal">
                <span className="step-num">03</span>
                <h3>Practice & improve</h3>
                <p>Talk or type through the round. Get structured feedback. Repeat until it clicks.</p>
              </div>
            </div>
            <div style={{ textAlign: "center", marginTop: "48px" }} className="reveal">
              <Link to="/how-it-works" className="btn btn-secondary glass glass-btn">
                Full walkthrough
                <span className="arrow">→</span>
              </Link>
            </div>
          </section>

          {/* Tech / Open Source */}
          <section id="tech">
            <div className="tech-card glass reveal">
              <div className="eyebrow">Open source, by design</div>
              <h2>Powered by Gemma 3 &amp; Ollama.</h2>
              <p>
                Interview Ace runs on Google's Gemma 3 model, served locally through Ollama. No API keys. No per-minute charges. No data leaving your laptop. Your practice stays yours.
              </p>
              <div className="tech-pills">
                <span className="tech-pill glass">🦙 Ollama</span>
                <span className="tech-pill glass">✨ Gemma 3</span>
                <span className="tech-pill glass">🏠 Local-first</span>
                <span className="tech-pill glass">🪪 MIT License</span>
              </div>
              <div className="code-snippet glass">
                <span className="comment"># Install &amp; run in 2 commands</span><br />
                <span className="prompt">$</span> curl -fsSL https://ollama.com/install.sh | sh<br />
                <span className="prompt">$</span> ollama run gemma3
              </div>
              <div style={{ marginTop: "40px" }}>
                <Link to="/open-source" className="btn btn-secondary glass glass-btn">
                  Why open source matters
                  <span className="arrow">→</span>
                </Link>
              </div>
            </div>
          </section>

          {/* Final CTA */}
          <section id="start">
            <div className="final-cta glass reveal">
              <h2>
                Your next interview<br />
                starts <span style={{ fontFamily: "'Instrument Serif',serif", fontStyle: "italic", fontWeight: 400 }}>tonight</span>.
              </h2>
              <p>
                Pull the model, open Interview Ace, run your first round. The only thing standing between you and the offer is reps.
              </p>
              <Link to="/install" className="btn btn-secondary glass glass-btn" style={{ marginRight: "12px" }}>
                Install guide
              </Link>
              <Link to="/setup" className="btn btn-primary glass-btn">
                Start your first interview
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
