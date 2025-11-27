export default function HomePage() {
  return (
    <main>
      <header className="container">
        <a className="brand" href="#home">
          <img src="/logo.svg" width={28} height={28} alt="AquaFlow Pro logo" />
          <span>AquaFlow Pro</span>
        </a>
        <nav className="nav">
          <a href="#features">Features</a>
          <a href="#specs">Specs</a>
          <a href="#testimonials">Testimonials</a>
          <a className="btn" href="#contact">Get Quote</a>
        </nav>
      </header>

      <section id="home" className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <h1>Industrial Water Pump, Reimagined.</h1>
            <p>
              Meet the AquaFlow Pro ? a high?efficiency, corrosion?resistant pump
              engineered for continuous operation with smart remote monitoring.
            </p>
            <div className="cta">
              <a className="btn btn-primary" href="#contact">Request a Quote</a>
              <a className="btn btn-ghost" href="#specs">View Specifications</a>
            </div>
            <ul className="highlights">
              <li>Up to 30% energy savings</li>
              <li>IP68 sealed housing</li>
              <li>Smart IoT telemetry</li>
            </ul>
          </div>
          <div className="hero-media">
            <div className="pump-card">
              <img src="/pump-illustration.svg" alt="AquaFlow Pro water pump" />
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="features">
        <div className="container section-header">
          <h2>Why AquaFlow Pro</h2>
          <p>Built to run cooler, longer, and smarter.</p>
        </div>
        <div className="container feature-grid">
          <article>
            <h3>High Efficiency Motor</h3>
            <p>IE4-class brushless motor cuts power consumption and heat output.</p>
          </article>
          <article>
            <h3>Corrosion Resistant</h3>
            <p>Marine-grade stainless steel and ceramic seals extend lifecycle.</p>
          </article>
          <article>
            <h3>Smart Monitoring</h3>
            <p>Real-time vibration, flow, and temp data via secure cloud.</p>
          </article>
          <article>
            <h3>Quiet Operation</h3>
            <p>Precision-balanced impellers reduce noise to 48 dB at 1m.</p>
          </article>
          <article>
            <h3>Tool-less Maintenance</h3>
            <p>Quarter-turn access and modular cartridge assemblies.</p>
          </article>
          <article>
            <h3>Global Support</h3>
            <p>24/7 parts availability and on-site commissioning.</p>
          </article>
        </div>
      </section>

      <section id="specs" className="specs">
        <div className="container section-header">
          <h2>Technical Specifications</h2>
          <p>Key parameters for engineers and procurement.</p>
        </div>
        <div className="container specs-table">
          <div className="row">
            <div>Flow Rate</div><div>Up to 240 m?/h</div>
          </div>
          <div className="row">
            <div>Head</div><div>Max 80 m</div>
          </div>
          <div className="row">
            <div>Efficiency</div><div>Up to 92%</div>
          </div>
          <div className="row">
            <div>Power</div><div>3.0 ? 22 kW</div>
          </div>
          <div className="row">
            <div>Materials</div><div>316L SS, Ceramic, Viton</div>
          </div>
          <div className="row">
            <div>Ingress Protection</div><div>IP68</div>
          </div>
          <div className="row">
            <div>Connectivity</div><div>Modbus TCP, 4?20mA, LTE</div>
          </div>
          <div className="row">
            <div>Operating Temp</div><div>-20?C to 85?C</div>
          </div>
        </div>
      </section>

      <section id="testimonials" className="testimonials">
        <div className="container section-header">
          <h2>Trusted by Industry Leaders</h2>
          <p>Deployed across manufacturing, utilities, and marine sectors.</p>
        </div>
        <div className="container quotes">
          <figure>
            <blockquote>
              ?The AquaFlow Pro cut our energy bill by 18% in the first quarter.?
            </blockquote>
            <figcaption>? Plant Manager, Midwest Packaging</figcaption>
          </figure>
          <figure>
            <blockquote>
              ?Diagnostics helped us predict a bearing failure weeks in advance.?
            </blockquote>
            <figcaption>? Operations Lead, Delta Utilities</figcaption>
          </figure>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="container section-header">
          <h2>Request a Quote</h2>
          <p>Tell us about your application. We respond within 1 business day.</p>
        </div>
        <div className="container contact-grid">
          <form action="https://formsubmit.co/your@email" method="POST" className="card">
            <input type="hidden" name="_subject" value="AquaFlow Pro Quote Request" />
            <label>
              Company
              <input name="company" placeholder="Your company name" required />
            </label>
            <label>
              Email
              <input type="email" name="email" placeholder="you@company.com" required />
            </label>
            <label>
              Flow Requirements (m?/h)
              <input name="flow" placeholder="e.g. 120" />
            </label>
            <label>
              Notes
              <textarea name="notes" rows={4} placeholder="Site conditions, media, head, etc." />
            </label>
            <button type="submit" className="btn btn-primary">Submit</button>
            <p className="alt">Prefer email? <a href="mailto:sales@aquaflow.example">sales@aquaflow.example</a></p>
          </form>
          <div className="card">
            <h3>Contact</h3>
            <p>
              Global Sales
              <br />
              +1 (555) 013-0130
              <br />
              1200 Harbor Ave, Suite 300
              <br />
              Seattle, WA 98101
            </p>
            <h4>Business Hours</h4>
            <p>Mon?Fri, 8:00?18:00 (PT)</p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="foot-brand">
            <img src="/logo.svg" width={22} height={22} alt="logo" />
            <span>AquaFlow Pro</span>
          </div>
          <nav>
            <a href="#features">Features</a>
            <a href="#specs">Specs</a>
            <a href="#contact">Contact</a>
          </nav>
          <small>? {new Date().getFullYear()} AquaFlow Inc. All rights reserved.</small>
        </div>
      </footer>
    </main>
  );
}
