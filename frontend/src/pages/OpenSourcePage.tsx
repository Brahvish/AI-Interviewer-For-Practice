import { Link } from "react-router-dom";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { BackgroundEffects } from "@/components/layout/BackgroundEffects";
import { Footer } from "@/components/layout/Footer";

export function OpenSourcePage() {
  return (
    <>
      <BackgroundEffects />
      <PublicNavbar />
      <main>
  <div className="container">

    <div className="page-hero">
      <div className="badge glass reveal">
        <span className="badge-dot"></span>
        MIT licensed · Built on Gemma 3 + Ollama
      </div>
      <h1 className="reveal" style={{marginTop: "24px"}}>Open source,<br />by <span className="serif">design</span>.</h1>
      <p className="reveal">An interview coach that sees your career history, your stories, your weaknesses — should never be a black box. Interview Ace is MIT-licensed and built entirely on open-source foundations.</p>
    </div>

    {/* Three pillars */}
    <div className="pillars">
      <div className="pillar glass reveal">
        <span className="pillar-num">01</span>
        <h3>Privacy by architecture</h3>
        <p>Local-first isn't a marketing claim — it's a runtime property. The model runs on your CPU/GPU. There's no server to trust, because there's no server.</p>
      </div>
      <div className="pillar glass reveal">
        <span className="pillar-num">02</span>
        <h3>Cost by definition</h3>
        <p>No per-minute API charges. No "Pro tier" gating the feedback you need. Pull the model once, practice forever — even on a plane.</p>
      </div>
      <div className="pillar glass reveal">
        <span className="pillar-num">03</span>
        <h3>Trust by transparency</h3>
        <p>Audit the code, fork the prompts, swap the model. The rubric we use to score your answers is open — so you can argue with it.</p>
      </div>
    </div>

    {/* Architecture */}
    <div className="arch-card glass reveal">
      <div className="arch-title">
        <div className="eyebrow">Architecture</div>
        <h2>Three layers. Zero clouds.</h2>
        <p className="section-sub">The whole stack runs on your machine, talking over localhost.</p>
      </div>
      <div className="arch-flow">
        <div className="arch-node">
          <span className="arch-icon">🖥️</span>
          <h4>Your browser</h4>
          <p>React UI served on localhost:3000. No build artifacts shipped to a CDN.</p>
        </div>
        <div className="arch-arrow">→</div>
        <div className="arch-node highlight">
          <span className="arch-icon">🪪</span>
          <h4>Interview Ace server</h4>
          <p>Tiny Node service. Holds the prompt templates, scoring rubric, and question library.</p>
          <span className="small-mono">localhost:4242</span>
        </div>
        <div className="arch-arrow">→</div>
        <div className="arch-node">
          <span className="arch-icon">🦙</span>
          <h4>Ollama runtime</h4>
          <p>Open-source model server. Streams tokens, manages the GPU, handles context.</p>
          <span className="small-mono">localhost:11434</span>
        </div>
      </div>
    </div>

    {/* Tech blocks */}
    <div className="section-head reveal" style={{marginBottom: "48px"}}>
      <div className="eyebrow">The stack</div>
      <h2>Two open-source foundations.</h2>
    </div>
    <div className="tech-grid">
      <div className="tech-block glass reveal">
        <div className="head">
          <span className="logo" style={{background: "linear-gradient(135deg, rgba(124,140,255,0.25), rgba(176,124,255,0.15))"}}>🦙</span>
          <h3>Ollama</h3>
          <span className="ver">v0.5+</span>
        </div>
        <p>A tiny open-source runtime that makes running large language models on a laptop feel like running Docker. Handles model loading, quantization, GPU dispatch, and a clean REST API.</p>
        <ul>
          <li>Cross-platform: macOS, Linux, Windows (via WSL2)</li>
          <li>Auto-detects Apple Silicon, CUDA, ROCm, and CPU fallback</li>
          <li>Model registry with one-line pulls</li>
        </ul>
      </div>
      <div className="tech-block glass reveal">
        <div className="head">
          <span className="logo" style={{background: "linear-gradient(135deg, rgba(255,122,198,0.20), rgba(124,140,255,0.15))"}}>✨</span>
          <h3>Gemma 3</h3>
          <span className="ver">4B · 12B · 27B</span>
        </div>
        <p>Google DeepMind's open-weight model family. Strong at structured reasoning and instruction-following — exactly what an interview coach needs to give consistent, rubric-based feedback.</p>
        <ul>
          <li>Open weights under the Gemma license</li>
          <li>Strong at following JSON-structured rubrics</li>
          <li>Runs 4B comfortably on 8GB RAM laptops</li>
        </ul>
      </div>
    </div>

    {/* License */}
    <div className="license-card glass reveal">
      <div className="license-badge">🪪 MIT License</div>
      <h2>Yours to fork, audit, and ship.</h2>
      <p>The entire Interview Ace codebase — UI, prompts, scoring rubric, and server — is released under the MIT license. If we shut down tomorrow, your practice setup keeps working.</p>
      <Link to="/install" className="btn btn-secondary glass glass-btn">
        Self-host in 5 minutes
        <span className="arrow">→</span>
      </Link>
    </div>

    {/* GitHub */}
    <div className="gh-card glass reveal">
      <div className="gh-icon">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
          <path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.8 10.9.6.1.8-.2.8-.6v-2.2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.4-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2.9-.3 1.9-.4 2.9-.4s2 .1 2.9.4c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.7.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6 4.5-1.5 7.8-5.8 7.8-10.9C23.5 5.7 18.3.5 12 .5z"/>
        </svg>
      </div>
      <div className="gh-text">
        <h3>github.com/interview-ace/ace</h3>
        <p>Star the repo · file issues · send PRs · fork and rebrand it as your own.</p>
        <div className="gh-stats">
          <span>⭐ 4.2k</span>
          <span>⑂ 312</span>
          <span>◉ 89 contributors</span>
        </div>
      </div>
      <Link to="#" className="btn btn-primary glass-btn">
        View on GitHub
        <span className="arrow">→</span>
      </Link>
    </div>

    {/* Final CTA */}
    <section>
      <div className="final-cta glass reveal">
        <h2>Open source isn't a feature.<br />It's the <span style={{fontFamily: "'Instrument Serif',serif", fontStyle: "italic", fontWeight: "400"}}>foundation</span>.</h2>
        <p>Pull the repo. Run the model. Own your practice setup forever.</p>
        <Link to="/install" className="btn btn-primary glass-btn">
          Install Interview Ace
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
