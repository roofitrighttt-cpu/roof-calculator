import RoofPitchCalculator from "@/components/RoofPitchCalculator";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/60 bg-background">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-foreground tracking-tight">
            Roof It Wise!
          </h1>
          <a
            href="https://roofitwise.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-primary font-medium hover:underline"
          >
            ← Back to Blog
          </a>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-4xl mx-auto px-4 py-8 md:py-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Roof Pitch Calculator
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Quickly calculate your roof's pitch, slope angle, and rafter length. Enter any two measurements and we'll do the math.
          </p>
        </div>

        <RoofPitchCalculator />

        {/* SEO Content Section */}
        <article className="mt-14 max-w-2xl mx-auto space-y-8 text-muted-foreground leading-relaxed">
          <section>
            <h3 className="text-xl font-bold text-foreground mb-3">How Do I Calculate Roof Pitch?</h3>
            <p>
              If you've ever wondered <strong>"how do I calculate roof pitch?"</strong>, you're not alone. It's one of the most common questions homeowners and contractors ask before starting any roofing project. Roof pitch refers to the steepness or slope of a roof, and it's typically expressed as a ratio of vertical rise to horizontal run. For example, a 6:12 pitch means your roof rises 6 inches for every 12 inches of horizontal distance.
            </p>
            <p className="mt-3">
              To calculate roof pitch manually, you only need two measurements: the <strong>rise</strong> (how high the roof goes vertically) and the <strong>run</strong> (the horizontal distance from the edge of the roof to the point directly below the peak). Once you have those numbers, divide the rise by the run. Multiply the result by 12, and you get your pitch in the standard x:12 format. Our free <strong>roofing calculator</strong> above does all of this instantly — just plug in your numbers and get accurate results in seconds.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-foreground mb-3">How Do You Calculate Pitch of a Roof?</h3>
            <p>
              Understanding <strong>how do you calculate pitch of a roof</strong> goes beyond just plugging numbers into a formula. There are a few practical methods depending on where you're measuring from:
            </p>
            <ul className="mt-3 space-y-2 list-disc list-inside">
              <li><strong>From the attic:</strong> Place a level horizontally against a rafter, measure 12 inches along it, then measure the vertical distance from that point down to the level. That vertical measurement is your pitch per foot.</li>
              <li><strong>From the rooftop:</strong> Using a 2-foot level and a tape measure, hold the level flat against the roof surface and measure the vertical drop at 12 inches. This gives you the slope ratio directly.</li>
              <li><strong>Using this roofing calculator:</strong> Enter any two known values — rise and run, pitch in degrees, or slope percentage — and our tool computes everything else, including rafter length.</li>
            </ul>
            <p className="mt-3">
              Knowing the pitch is essential for material estimation, structural planning, and meeting local building codes. Steeper roofs shed water and snow more effectively but require more materials and are harder to work on. Flatter roofs are economical but need special waterproofing membranes to prevent leaks.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-foreground mb-3">Why Roof Pitch Matters for Your Roofing Project</h3>
            <p>
              Roof pitch isn't just a number — it directly impacts your choice of roofing materials, installation cost, and long-term maintenance. A <strong>roofing calculator</strong> helps you make smarter decisions before you ever call a contractor. For instance, asphalt shingles typically require a minimum pitch of 4:12, while metal roofing can work on slopes as low as 3:12. Flat roofs (below 2:12) need built-up roofing systems or single-ply membranes.
            </p>
            <p className="mt-3">
              The pitch also determines how much usable attic space you'll have, how your home handles rain and snow loads, and even its curb appeal. Homes with steeper pitches tend to have a more traditional, dramatic look, while low-slope designs suit modern and minimalist architecture. Whatever your preference, accurately calculating your roof's pitch is the critical first step in any roofing project.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-foreground mb-3">Pitch Categories at a Glance</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong>Flat Roof (0.5:12 – 2:12):</strong> Not truly flat — has slight slope for drainage. Requires specialized waterproofing. Common in commercial buildings and modern homes.</li>
              <li><strong>Low Pitch (2:12 – 4:12):</strong> Walkable but prone to leaks without proper materials. Often found in ranch-style homes and additions.</li>
              <li><strong>Conventional Pitch (4:12 – 9:12):</strong> The most common range for residential roofs. Easy to install, good water runoff, and compatible with most roofing materials.</li>
              <li><strong>Steep Pitch (9:12+):</strong> Excellent drainage and snow shedding. Creates dramatic rooflines but increases material and labor costs significantly.</li>
            </ul>
          </section>

          {/* FAQ Section */}
          <section>
            <h3 className="text-xl font-bold text-foreground mb-4">Frequently Asked Questions</h3>
            <div className="space-y-5">
              <div>
                <h4 className="font-semibold text-foreground">How do I calculate roof pitch without going on the roof?</h4>
                <p className="mt-1">
                  You can measure from inside your attic. Hold a level against a rafter, measure 12 inches horizontally, then measure the vertical distance from the end of the level down to the rafter. That vertical measurement is your rise per foot, giving you the pitch ratio (e.g., 6:12). Alternatively, enter any two known measurements into this roofing calculator for instant results.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground">What is a good roof pitch for residential homes?</h4>
                <p className="mt-1">
                  Most residential homes use a pitch between 4:12 and 9:12. A 4:12 pitch is the minimum for standard asphalt shingles, while a 6:12 pitch offers a great balance of aesthetics, drainage, and walkability. The ideal pitch depends on your climate, roofing material, and architectural style.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground">How do you calculate pitch of a roof using degrees?</h4>
                <p className="mt-1">
                  To convert a roof pitch ratio to degrees, use the formula: angle = arctan(rise / run). For example, a 6:12 pitch equals arctan(6/12) = 26.57°. Our roofing calculator handles this conversion automatically — enter your rise and run, and it displays the angle in degrees, percentage, and x:12 ratio simultaneously.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground">Can I use this roofing calculator for rafter length?</h4>
                <p className="mt-1">
                  Yes! Once you enter the rise and run, the calculator automatically computes the rafter length using the Pythagorean theorem (rafter = √(rise² + run²)). This is useful for estimating lumber needs and planning your roof structure before purchasing materials.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground">What's the difference between roof pitch and roof slope?</h4>
                <p className="mt-1">
                  Roof pitch and slope are closely related but expressed differently. Pitch is the ratio of rise to run (e.g., 6:12), while slope is typically expressed as a percentage or angle in degrees. A 6:12 pitch equals a 50% slope or approximately 26.57°. This calculator shows all three formats so you can use whichever your project requires.
                </p>
              </div>
            </div>
          </section>
        </article>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/60 mt-12">
        <div className="max-w-4xl mx-auto px-4 py-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} <a href="https://roofitwise.com/" className="text-primary hover:underline">Roof It Wise!</a> — Free Roofing Tools & Resources
        </div>
      </footer>
    </div>
  );
};

export default Index;
