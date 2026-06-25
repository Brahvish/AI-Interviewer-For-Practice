import { Link } from "react-router-dom";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { BackgroundEffects } from "@/components/layout/BackgroundEffects";
import { Footer } from "@/components/layout/Footer";

export function HowItWorksPage() {
  return (
    <>
      <BackgroundEffects />
      <PublicNavbar />
      <main>
  <div className="container">

    {/* Page hero */}
    <div className="page-hero">
      <div className="badge glass reveal">
        <span className="badge-dot"></span>
        From zero to first mock in 5 minutes
      </div>
      <h1 className="reveal" style={{marginTop: "24px"}}>How Interview Ace <span className="serif">works</span>.</h1>
      <p className="reveal">Three deliberate steps. No accounts. No cloud. No nonsense.</p>
    </div>

    {/* Step 1: Install */}
    <div className="step-row">
      <div className="step-text reveal">
        <span className="step-num-large">01</span>
        <h2>Install Ollama &amp; pull Gemma 3.</h2>
        <p>One installer, one command. Ollama runs as a local server on your laptop. Pulling the model is a single line. No accounts, no API keys, no credit card.</p>
        <ul>
          <li>~5 min install on a modern laptop (M-series Mac, Linux, Windows WSL2)</li>
          <li>Gemma 3 4B runs comfortably on 8GB RAM; 12B / 27B scale up if you have the hardware</li>
          <li>Works fully offline after the initial model download</li>
        </ul>
      </div>
      <div className="step-visual reveal">
        <div className="visual-card glass">
          <div className="term-bar"><span></span><span></span><span></span></div>
          <div className="term-body">
            <span className="ln"><span className="term-comment"># Step 1 — install the runtime</span></span>
            <span className="ln"><span className="term-prompt">$</span> curl -fsSL https://ollama.com/install.sh | sh</span>
            <span className="ln"><span className="term-ok">✓ Ollama installed</span></span>
            <span className="ln">&nbsp;</span>
            <span className="ln"><span className="term-comment"># Step 2 — pull Gemma 3</span></span>
            <span className="ln"><span className="term-prompt">$</span> ollama pull gemma3</span>
            <span className="ln">pulling manifest ...</span>
            <span className="ln"><span className="term-ok">✓ success</span></span>
            <span className="ln">&nbsp;</span>
            <span className="ln"><span className="term-prompt">$</span> ollama run gemma3 <span className="cursor"></span></span>
          </div>
        </div>
      </div>
    </div>

    {/* Step 2: Pick interview */}
    <div className="step-row reverse">
      <div className="step-text reveal">
        <span className="step-num-large">02</span>
        <h2>Pick the role you're prepping for.</h2>
        <p>Choose a role, a seniority level, and a question style — or bring your own prompt. Each preset is tuned with system instructions that prime Gemma 3 for that interview's tone.</p>
        <ul>
          <li>Behavioral, technical, case, and system-design rounds</li>
          <li>Pre-built presets for PM, SWE, DS, consulting, design, and more</li>
          <li>Custom mode: paste the JD or your own question bank</li>
        </ul>
      </div>
      <div className="step-visual reveal">
        <div className="visual-card glass">
          <div style={{fontSize: "12px", fontWeight: "600", color: "var(--ink-2)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "14px"}}>Choose a role</div>
          <div className="role-grid-mock">
            <div className="role-mock">
              <span className="role-mock-icon">💼</span>
              <span className="role-mock-name">Product Manager</span>
              <span className="role-mock-sub">Behavioral · Strategy</span>
            </div>
            <div className="role-mock sel">
              <span className="role-mock-icon">🧑‍💻</span>
              <span className="role-mock-name">Software Engineer</span>
              <span className="role-mock-sub">Coding · System design</span>
            </div>
            <div className="role-mock">
              <span className="role-mock-icon">📊</span>
              <span className="role-mock-name">Data Scientist</span>
              <span className="role-mock-sub">Stats · Product sense</span>
            </div>
            <div className="role-mock">
              <span className="role-mock-icon">🎨</span>
              <span className="role-mock-name">Designer</span>
              <span className="role-mock-sub">Portfolio · Critique</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Step 3: Practice */}
    <div className="step-row">
      <div className="step-text reveal">
        <span className="step-num-large">03</span>
        <h2>Practice, get scored, improve.</h2>
        <p>Walk through the round like it's real. Type or speak your answers, get structured feedback the moment you submit, and watch your scores climb session over session.</p>
        <ul>
          <li>Live scores for Clarity, Structure, and Substance — updated as you type</li>
          <li>Specific, line-level tips instead of generic "be more confident"</li>
          <li>Session history so you can see your trajectory over time</li>
        </ul>
      </div>
      <div className="step-visual reveal">
        <div className="visual-card glass">
          <div style={{fontSize: "12px", fontWeight: "600", color: "var(--ink-2)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "6px"}}>Round 4 · Overall score</div>
          <div className="fb-bars">
            <div className="fb-bar-row">
              <span className="fb-bar-label">Clarity</span>
              <span className="fb-bar-track"><span className="fb-bar-fill" style={{width: "88%"}}></span></span>
              <span className="fb-bar-score">88</span>
            </div>
            <div className="fb-bar-row">
              <span className="fb-bar-label">Structure</span>
              <span className="fb-bar-track"><span className="fb-bar-fill" style={{width: "82%"}}></span></span>
              <span className="fb-bar-score">82</span>
            </div>
            <div className="fb-bar-row">
              <span className="fb-bar-label">Substance</span>
              <span className="fb-bar-track"><span className="fb-bar-fill" style={{width: "79%"}}></span></span>
              <span className="fb-bar-score">79</span>
            </div>
            <div className="fb-bar-row">
              <span className="fb-bar-label">Confidence</span>
              <span className="fb-bar-track"><span className="fb-bar-fill" style={{width: "91%"}}></span></span>
              <span className="fb-bar-score">91</span>
            </div>
          </div>
          <div className="fb-overall">
            <div className="fb-overall-num">85</div>
            <div className="fb-overall-label">Overall</div>
          </div>
        </div>
      </div>
    </div>

    {/* FAQ */}
    <div className="faq">
      <div className="section-head reveal">
        <div className="eyebrow">FAQ</div>
        <h2>Quick answers.</h2>
      </div>
      <details className="faq-item glass reveal">
        <summary>Does this really run offline?</summary>
        <p>Yes. Once you've pulled the Gemma 3 model weights through Ollama, the entire interview loop — questions, answers, feedback — runs locally on your machine. No outbound calls, no telemetry.</p>
      </details>
      <details className="faq-item glass reveal">
        <summary>What hardware do I need?</summary>
        <p>The 4B parameter Gemma 3 runs on any modern laptop with 8GB of RAM. The 12B and 27B variants deliver sharper feedback but benefit from an Apple Silicon chip, a recent Nvidia GPU, or 16GB+ of unified memory.</p>
      </details>
      <details className="faq-item glass reveal">
        <summary>How is the feedback generated?</summary>
        <p>Gemma 3 acts as both interviewer and coach. Each answer is scored against a rubric (Clarity, Structure, Substance, Confidence) using a structured prompt. The same model that asks the question gives you the critique, so feedback stays consistent.</p>
      </details>
      <details className="faq-item glass reveal">
        <summary>Can I customize the questions?</summary>
        <p>Yes. Use the Custom mode to paste your own question set, a job description, or a single tough question you want to drill. The interviewer will adapt to whatever you give it.</p>
      </details>
      <details className="faq-item glass reveal">
        <summary>Is my data private?</summary>
        <p>Completely. Nothing leaves your device. Your answers, your stories, your career history — none of it touches a server. You can audit this by watching your network monitor while practicing.</p>
      </details>
    </div>

    {/* Final CTA */}
    <section>
      <div className="final-cta glass reveal">
        <h2>Ready to run your first <span style={{fontFamily: "'Instrument Serif',serif", fontStyle: "italic", fontWeight: "400"}}>rep</span>?</h2>
        <p>Install in five minutes, practice in five more. The only thing standing between you and the offer is reps.</p>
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
