import { Link } from "react-router-dom";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { BackgroundEffects } from "@/components/layout/BackgroundEffects";
import { Footer } from "@/components/layout/Footer";

export function InstallPage() {
  return (
    <>
      <BackgroundEffects />
      <PublicNavbar />
      <main>
  <div className="container">

    <div className="page-hero">
      <div className="badge glass reveal">
        <span className="badge-dot"></span>
        Five-minute setup
      </div>
      <h1 className="reveal" style={{marginTop: "24px"}}>Install <span className="serif">Interview Ace</span>.</h1>
      <p className="reveal">From a clean machine to your first mock interview in under five minutes. No accounts, no API keys.</p>
    </div>

    {/* Progress chips */}
    <div className="steps-progress reveal">
      <div className="step-chip done"><span className="n">✓</span> Prereqs</div>
      <div className="step-chip active"><span className="n">2</span> Install Ollama</div>
      <div className="step-chip"><span className="n">3</span> Pull model</div>
      <div className="step-chip"><span className="n">4</span> Run app</div>
    </div>

    {/* Prereqs */}
    <div className="prereqs glass reveal">
      <h2>What you'll need</h2>
      <p>Anything from the last four years will work. You almost certainly already have it.</p>
      <div className="prereq-grid">
        <div className="prereq-item"><div className="lbl">OS</div><div className="val">macOS 13+ · Linux · Win WSL2</div></div>
        <div className="prereq-item"><div className="lbl">RAM</div><div className="val">8 GB minimum</div></div>
        <div className="prereq-item"><div className="lbl">Disk</div><div className="val">8 GB free</div></div>
        <div className="prereq-item"><div className="lbl">Node</div><div className="val">v20 LTS+</div></div>
        <div className="prereq-item"><div className="lbl">GPU (optional)</div><div className="val">Apple Silicon · CUDA · ROCm</div></div>
        <div className="prereq-item"><div className="lbl">Internet</div><div className="val">Just for setup</div></div>
      </div>
    </div>

    {/* OS tabs */}
    <div className="section-head reveal">
      <div className="eyebrow">Step 1</div>
      <h2>Install Ollama.</h2>
      <p className="section-sub">One command. Ollama is the local model runtime — Interview Ace talks to it over HTTP.</p>
    </div>

    <div className="os-tabs reveal" role="tablist">
      <div className="os-tab active" data-os="mac" role="tab">🍎 macOS</div>
      <div className="os-tab" data-os="linux" role="tab">🐧 Linux</div>
      <div className="os-tab" data-os="win" role="tab">🪟 Windows</div>
    </div>

    {/* macOS panel */}
    <div className="os-panel active" data-os="mac">
      <div className="install-section">
        <div className="install-grid">
          <div className="install-steps">
            <div className="install-step">
              <span className="n">1</span>
              <div><h3>Download the app</h3><p>Grab <code>Ollama.dmg</code> from ollama.com and drag it to Applications. Or use Homebrew:</p></div>
            </div>
            <div className="install-step">
              <span className="n">2</span>
              <div><h3>Launch &amp; grant access</h3><p>Open Ollama once. It'll register itself as a background service on <code>localhost:11434</code>. macOS will ask for permission to run a server — allow it.</p></div>
            </div>
            <div className="install-step">
              <span className="n">3</span>
              <div><h3>Verify</h3><p>Run <code>ollama --version</code> in Terminal. You should see a version string, not a "command not found" error.</p></div>
            </div>
          </div>
          <div className="terminal glass">
            <div className="terminal-head">
              <span></span><span></span><span></span>
              <span className="terminal-title">zsh — ollama</span>
            </div>
            <div className="terminal-body">
              <span className="ln"><span className="term-comment"># Option A — Homebrew</span></span>
              <span className="ln"><span className="term-prompt">$</span> brew install ollama</span>
              <span className="ln"><span className="term-ok">✓ ollama installed</span></span>
              <span className="ln">&nbsp;</span>
              <span className="ln"><span className="term-comment"># Option B — direct download</span></span>
              <span className="ln"><span className="term-prompt">$</span> open https://ollama.com/download/mac</span>
              <span className="ln">&nbsp;</span>
              <span className="ln"><span className="term-comment"># Verify</span></span>
              <span className="ln"><span className="term-prompt">$</span> ollama --version</span>
              <span className="ln"><span className="term-flag">ollama version 0.5.7</span></span>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Linux panel */}
    <div className="os-panel" data-os="linux">
      <div className="install-section">
        <div className="install-grid">
          <div className="install-steps">
            <div className="install-step">
              <span className="n">1</span>
              <div><h3>Run the installer</h3><p>The official install script handles systemd, PATH, and user setup in one shot. Works on Ubuntu, Debian, Fedora, Arch, and more.</p></div>
            </div>
            <div className="install-step">
              <span className="n">2</span>
              <div><h3>Start the service</h3><p>Ollama ships a systemd unit. Enable it so the runtime is available every time you boot.</p></div>
            </div>
            <div className="install-step">
              <span className="n">3</span>
              <div><h3>Verify</h3><p>Run <code>curl http://localhost:11434</code> — you should get <code>Ollama is running</code>.</p></div>
            </div>
          </div>
          <div className="terminal glass">
            <div className="terminal-head">
              <span></span><span></span><span></span>
              <span className="terminal-title">bash — ollama</span>
            </div>
            <div className="terminal-body">
              <span className="ln"><span className="term-comment"># Install</span></span>
              <span className="ln"><span className="term-prompt">$</span> curl -fsSL https://ollama.com/install.sh | sh</span>
              <span className="ln"><span className="term-ok">✓ Ollama installed</span></span>
              <span className="ln">&nbsp;</span>
              <span className="ln"><span className="term-comment"># Start the service</span></span>
              <span className="ln"><span className="term-prompt">$</span> sudo systemctl enable --now ollama</span>
              <span className="ln">&nbsp;</span>
              <span className="ln"><span className="term-comment"># Verify</span></span>
              <span className="ln"><span className="term-prompt">$</span> ollama --version</span>
              <span className="ln"><span className="term-flag">ollama version 0.5.7</span></span>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Windows panel */}
    <div className="os-panel" data-os="win">
      <div className="install-section">
        <div className="install-grid">
          <div className="install-steps">
            <div className="install-step">
              <span className="n">1</span>
              <div><h3>Install WSL2</h3><p>Open PowerShell as admin and run <code>wsl --install</code>. Reboot. Ubuntu will be your default distro.</p></div>
            </div>
            <div className="install-step">
              <span className="n">2</span>
              <div><h3>Install Ollama inside WSL</h3><p>Open the Ubuntu terminal and run the Linux install command. Everything else is identical.</p></div>
            </div>
            <div className="install-step">
              <span className="n">3</span>
              <div><h3>(Optional) Native Windows build</h3><p>A native Windows installer is in preview at ollama.com/download/windows. CUDA-only for now; AMD users stick with WSL2.</p></div>
            </div>
          </div>
          <div className="terminal glass">
            <div className="terminal-head">
              <span></span><span></span><span></span>
              <span className="terminal-title">powershell — wsl</span>
            </div>
            <div className="terminal-body">
              <span className="ln"><span className="term-comment"># PowerShell (admin)</span></span>
              <span className="ln"><span className="term-prompt">PS&gt;</span> wsl --install</span>
              <span className="ln"><span className="term-warn">!</span> Reboot required</span>
              <span className="ln">&nbsp;</span>
              <span className="ln"><span className="term-comment"># Inside Ubuntu (WSL)</span></span>
              <span className="ln"><span className="term-prompt">$</span> curl -fsSL https://ollama.com/install.sh | sh</span>
              <span className="ln"><span className="term-ok">✓ Ollama installed</span></span>
              <span className="ln">&nbsp;</span>
              <span className="ln"><span className="term-prompt">$</span> ollama --version</span>
              <span className="ln"><span className="term-flag">ollama version 0.5.7</span></span>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Pull the model */}
    <div className="section-head reveal" style={{marginTop: "60px"}}>
      <div className="eyebrow">Step 2</div>
      <h2>Pull Gemma 3.</h2>
      <p className="section-sub">~5 GB for the 4B model. Bigger variants available if you have the hardware.</p>
    </div>
    <div className="install-grid">
      <div className="install-steps">
        <div className="install-step">
          <span className="n">A</span>
          <div><h3>Default · Gemma 3 4B</h3><p>Runs on 8GB RAM. Fast, sharp, perfect for most laptops. Recommended starting point.</p></div>
        </div>
        <div className="install-step">
          <span className="n">B</span>
          <div><h3>Sharper · Gemma 3 12B</h3><p>Better feedback nuance. Needs 16GB+ RAM or a modern GPU. Worth it if you have the headroom.</p></div>
        </div>
        <div className="install-step">
          <span className="n">C</span>
          <div><h3>Max · Gemma 3 27B</h3><p>Strongest scoring. Best on a 32GB+ Mac or a beefy desktop GPU. Heavy on resources.</p></div>
        </div>
      </div>
      <div className="terminal glass">
        <div className="terminal-head">
          <span></span><span></span><span></span>
          <span className="terminal-title">zsh — ollama pull</span>
        </div>
        <div className="terminal-body">
          <span className="ln"><span className="term-comment"># Recommended — 4B, ~5 GB</span></span>
          <span className="ln"><span className="term-prompt">$</span> ollama pull gemma3:4b</span>
          <span className="ln">pulling manifest ...</span>
          <span className="ln">pulling [████████████████] 4.9 GB</span>
          <span className="ln"><span className="term-ok">✓ success</span></span>
          <span className="ln">&nbsp;</span>
          <span className="ln"><span className="term-comment"># Optional — bigger variants</span></span>
          <span className="ln"><span className="term-prompt">$</span> ollama pull gemma3:12b</span>
          <span className="ln"><span className="term-prompt">$</span> ollama pull gemma3:27b</span>
        </div>
      </div>
    </div>

    {/* Run the app */}
    <div className="section-head reveal" style={{marginTop: "80px"}}>
      <div className="eyebrow">Step 3</div>
      <h2>Run Interview Ace.</h2>
      <p className="section-sub">Clone, install deps, start the UI. Two commands.</p>
    </div>
    <div className="terminal glass reveal" style={{maxWidth: "720px", margin: "0 auto 60px"}}>
      <div className="terminal-head">
        <span></span><span></span><span></span>
        <span className="terminal-title">zsh — interview-ace</span>
      </div>
      <div className="terminal-body">
        <span className="ln"><span className="term-prompt">$</span> git clone https://github.com/interview-ace/ace.git</span>
        <span className="ln"><span className="term-prompt">$</span> cd ace && npm install && npm run dev</span>
        <span className="ln">&nbsp;</span>
        <span className="ln"><span className="term-flag">▲ Next.js ready in 1.4s</span></span>
        <span className="ln"><span className="term-ok">✓ Local: http://localhost:3000</span></span>
        <span className="ln">&nbsp;</span>
        <span className="ln"><span className="term-comment"># Open the URL in your browser. Done.</span></span>
      </div>
    </div>

    {/* Verify */}
    <div className="verify-card glass reveal">
      <div className="badge" style={{marginBottom: "20px"}}>
        <span className="badge-dot"></span>
        Step 4 · Verify
      </div>
      <h2>Did it work?</h2>
      <p>If all four of these are green, you're ready to run your first mock interview.</p>
      <div className="check-list">
        <div className="check-item"><span className="check-icon">✓</span> <code>ollama --version</code> returns a version number</div>
        <div className="check-item"><span className="check-icon">✓</span> <code>ollama list</code> shows <code>gemma3</code> in the registry</div>
        <div className="check-item"><span className="check-icon">✓</span> <code>curl localhost:11434</code> returns "Ollama is running"</div>
        <div className="check-item"><span className="check-icon">✓</span> Browser opens localhost:3000 and shows the role picker</div>
      </div>
      <div style={{marginTop: "32px"}}>
        <Link to="/setup" className="btn btn-primary glass-btn">
          Run your first interview
          <span className="arrow">→</span>
        </Link>
      </div>
    </div>

    {/* Troubleshooting */}
    <div className="section-head reveal" style={{marginTop: "60px"}}>
      <div className="eyebrow">Troubleshooting</div>
      <h2>Common snags.</h2>
    </div>
    <div className="trouble">
      <details className="trouble-item reveal">
        <summary>Ollama command not found</summary>
        <p>The installer added Ollama to your PATH, but your terminal might not have picked it up. Close and reopen the terminal, or:</p>
        <pre>source ~/.zshrc   # or ~/.bashrc on Linux</pre>
      </details>
      <details className="trouble-item reveal">
        <summary>Model download is painfully slow</summary>
        <p>Ollama defaults to a CDN with regional caching. If your region is slow, set a mirror:</p>
        <pre>export OLLAMA_HOST=https://your-mirror.example.com
ollama pull gemma3:4b</pre>
      </details>
      <details className="trouble-item reveal">
        <summary>Out of memory errors when running the model</summary>
        <p>You're trying to load a model larger than your RAM. Drop to the 4B variant, or close other heavy apps while practicing.</p>
        <pre>ollama pull gemma3:4b
# then update config in Interview Ace to use gemma3:4b</pre>
      </details>
      <details className="trouble-item reveal">
        <summary>Responses are slow on CPU-only</summary>
        <p>4B on CPU is fine for short answers. 12B+ on CPU is brutal. Either stay on 4B, or enable GPU acceleration:</p>
        <pre># macOS — Apple Silicon is on by default
# Linux — install CUDA toolkit + matching Ollama build
# Windows — WSL2 with CUDA passthrough</pre>
      </details>
      <details className="trouble-item reveal">
        <summary>Port 11434 already in use</summary>
        <p>Another process is squatting on Ollama's default port. Find and stop it, or change Ollama's port:</p>
        <pre>lsof -i :11434             # find the squatter
OLLAMA_HOST=:11435 ollama serve   # use a different port</pre>
      </details>
    </div>

    {/* Final CTA */}
    <section>
      <div className="final-cta glass reveal">
        <h2>Setup done.<br />Time to <span style={{fontFamily: "'Instrument Serif',serif", fontStyle: "italic", fontWeight: "400"}}>ace</span>.</h2>
        <p>Pick a role, run a round, see where you stand. The rest is reps.</p>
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
