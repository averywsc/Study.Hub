/* ==========================================================================
   Study.Hub Curated NCEA Flashcard Decks (Spaced Repetition SRS)
   80 high-yield NCEA flashcards across all 8 core subjects (10 per subject).
   Students can also create custom cards saved to their browser/account.
   ========================================================================== */

(function () {
  "use strict";

  function fc(id, subject, strand, standard, front, back) {
    return { id, subject, strand, standard, front, back };
  }

  const FLASHCARDS = [
    // Mathematics & Statistics (10)
    fc("fc-math-01", "math", "Algebra", "AS91261", "Quadratic Discriminant Δ = b² - 4ac: What do Δ > 0, Δ = 0, and Δ < 0 tell you?", "Δ > 0: 2 distinct real roots. Δ = 0: 1 repeated real root (tangent to x-axis). Δ < 0: no real roots."),
    fc("fc-math-02", "math", "Algebra", "AS91261", "State the three core Logarithm Laws for log(ab), log(a/b), and log(aⁿ).", "log(ab) = log a + log b; log(a/b) = log a - log b; log(aⁿ) = n log a."),
    fc("fc-math-03", "math", "Algebra", "AS91261", "How do you rewrite a fractional power a^(m/n) in radical form?", "a^(m/n) = (ⁿ√a)ᵐ. Take the nth root first, then raise to the power m."),
    fc("fc-math-04", "math", "Calculus", "AS91262", "How do you classify a stationary point where f'(x) = 0 using the second derivative?", "If f''(x) < 0 it is a local MAXIMUM; if f''(x) > 0 it is a local MINIMUM."),
    fc("fc-math-05", "math", "Calculus", "AS91578", "State the Product Rule and Quotient Rule for differentiation.", "Product: (uv)' = u'v + uv'. Quotient: (u/v)' = (u'v - uv') / v²."),
    fc("fc-math-06", "math", "Calculus", "AS91578", "What are the derivatives of sin(x), cos(x), e^x, and ln(x)?", "d/dx[sin x] = cos x; d/dx[cos x] = -sin x; d/dx[e^x] = e^x; d/dx[ln x] = 1/x (in radians!)."),
    fc("fc-math-07", "math", "Calculus", "AS91579", "What is ∫ (1/x) dx and ∫ e^(kx) dx?", "∫ (1/x) dx = ln|x| + c; ∫ e^(kx) dx = (1/k) e^(kx) + c."),
    fc("fc-math-08", "math", "Statistics & Probability", "AS91267", "What is the Normal Distribution z-score formula and what does z measure?", "z = (x - μ) / σ. It measures how many standard deviations x sits above (+) or below (-) the mean μ."),
    fc("fc-math-09", "math", "Statistics & Probability", "AS91585", "What is the mathematical test for Independent events vs Mutually Exclusive events?", "Independent: P(A ∩ B) = P(A) × P(B). Mutually Exclusive: P(A ∩ B) = 0."),
    fc("fc-math-10", "math", "Statistics & Probability", "AS91586", "List the 4 conditions for a Binomial distribution B(n, p).", "Fixed number of trials (n), two outcomes (success/failure), constant probability p, independent trials."),

    // Biology (10)
    fc("fc-bio-01", "biology", "Genetics & Meiosis", "AS91157", "How does Crossing Over during Prophase I increase genetic variation?", "Non-sister chromatids of homologous chromosomes exchange segments at chiasmata, creating new recombinant allele combinations on chromatids."),
    fc("fc-bio-02", "biology", "Genetics & Meiosis", "AS91157", "Why do Linked Genes deviate from a 9:3:3:1 dihybrid ratio?", "Linked genes sit on the same chromosome and travel together into gametes unless separated by crossing over, yielding mostly parental phenotypes."),
    fc("fc-bio-03", "biology", "Genetics & Meiosis", "AS91157", "Distinguish Bottleneck Effect from Founder Effect.", "Bottleneck: a disaster sharply shrinks a population in place. Founder Effect: a small unrepresentative group migrates to establish a new isolated population."),
    fc("fc-bio-04", "biology", "Gene Expression & Mutations", "AS91159", "Where do Transcription and Translation occur, and what enzyme builds mRNA?", "Transcription occurs in the nucleus using RNA polymerase to build mRNA from the DNA template strand. Translation occurs at ribosomes in the cytoplasm using tRNA."),
    fc("fc-bio-05", "biology", "Gene Expression & Mutations", "AS91159", "Why can a point substitution sometimes cause a Silent Mutation?", "The genetic code is degenerate (redundant): multiple mRNA codons code for the same amino acid, so the polypeptide sequence and 3D folding remain unchanged."),
    fc("fc-bio-06", "biology", "Gene Expression & Mutations", "AS91159", "Why is a single-base frameshift (insertion/deletion) usually severe?", "It shifts the triplet reading frame for every downstream codon, altering all subsequent amino acids or creating a premature stop codon, ruining protein folding."),
    fc("fc-bio-07", "biology", "Speciation & Evolution", "AS91605", "Contrast Allopatric and Sympatric speciation.", "Allopatric: geographic barrier halts gene flow, then different selection pressures/mutations diverge gene pools. Sympatric: reproductive isolation arises in the SAME geographic area (e.g. polyploidy, niche shift)."),
    fc("fc-bio-08", "biology", "Speciation & Evolution", "AS91605", "Contrast Divergent Evolution (Homologous structures) with Convergent Evolution (Analogous structures).", "Divergent: shared ancestor evolves different traits for different niches (homologous). Convergent: unrelated species evolve similar traits under similar selection pressures (analogous)."),
    fc("fc-bio-09", "biology", "Speciation & Evolution", "AS91605", "Name 4 Pre-zygotic Reproductive Isolating Mechanisms.", "Temporal (mating times), Behavioural (courtship calls/dances), Structural/Mechanical (incompatible anatomy), Ecological/Habitat, Gametic."),
    fc("fc-bio-10", "biology", "Cells & Human Biology", "AS91156", "State the overall equation for Aerobic Cellular Respiration and where ATP is maximised.", "C₆H₁₂O₆ + 6 O₂ -> 6 CO₂ + 6 H₂O + ~36-38 ATP. Most ATP is produced along the folded inner mitochondrial membrane (cristae) via the electron transport chain."),

    // Chemistry (10)
    fc("fc-chem-01", "chemistry", "Bonding & Structure", "AS91164", "What are the two requirements for a substance to conduct electricity?", "It must contain CHARGED particles (ions or delocalised electrons) that are FREE TO MOVE."),
    fc("fc-chem-02", "chemistry", "Bonding & Structure", "AS91164", "Why is CO₂ non-polar even though C=O bonds are polar?", "CO₂ has 2 bonding regions around C -> linear shape (180°), symmetrical, so the two equal bond dipoles cancel out."),
    fc("fc-chem-03", "chemistry", "Bonding & Structure", "AS91164", "Why is NH₃ polar while BF₃ is non-polar?", "BF₃ has 3 bonding regions (trigonal planar, 120°, symmetrical -> dipoles cancel). NH₃ has 4 regions with 1 lone pair (trigonal pyramidal, asymmetrical -> dipoles do not cancel)."),
    fc("fc-chem-04", "chemistry", "Organic Chemistry", "AS91165", "State Markovnikov's Rule for addition of HX/H₂O to an asymmetric alkene.", "The hydrogen atom bonds predominantly to the C=C carbon that already has MORE hydrogen atoms ('the rich get richer'), forming the major product."),
    fc("fc-chem-05", "chemistry", "Organic Chemistry", "AS91165", "Compare KOH(aq) vs KOH(alc) when heated with a haloalkane.", "KOH(aq): Substitution (haloalkane -> alcohol). KOH(alc) + heat: Elimination (haloalkane -> alkene; follows Zaitsev's rule for major product)."),
    fc("fc-chem-06", "chemistry", "Organic Chemistry", "AS91165", "What reagent oxidises a primary alcohol to a carboxylic acid, and what colour change occurs?", "Acidified dichromate (Cr₂O₇²⁻/H⁺, heat under reflux): orange -> green. Or acidified permanganate (MnO₄⁻/H⁺): purple -> colourless."),
    fc("fc-chem-07", "chemistry", "Chemical Reactivity & pH", "AS91166", "State the formulas linking pH, [H₃O⁺], [OH⁻], and Kw at 25 °C.", "pH = -log₁₀[H₃O⁺]; [H₃O⁺] = 10^(-pH); Kw = [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴."),
    fc("fc-chem-08", "chemistry", "Chemical Reactivity & pH", "AS91166", "State Le Chatelier's Principle for temperature changes in equilibrium.", "Increasing temperature favours the ENDOTHERMIC direction (absorbs added heat); decreasing temperature favours the EXOTHERMIC direction."),
    fc("fc-chem-09", "chemistry", "Thermochemistry & Periodic Trends", "AS91164", "State the Bond Enthalpy formula for ΔrH and what its sign means.", "ΔrH = Σ(bonds broken) - Σ(bonds formed). Negative ΔrH = exothermic (releases heat); positive ΔrH = endothermic (absorbs heat)."),
    fc("fc-chem-10", "chemistry", "Thermochemistry & Periodic Trends", "AS91390", "When transition metals form cations (e.g. Fe²⁺), which subshell loses electrons first?", "Electrons are ALWAYS removed from the 4s subshell BEFORE the 3d subshell (so Fe²⁺ is [Ar] 3d⁶)."),

    // Physics (10)
    fc("fc-phys-01", "physics", "Mechanics & Motion", "AS91171", "State the 4 core kinematic equations for constant acceleration.", "vf = vi + at; d = vi·t + ½at²; vf² = vi² + 2ad; d = ½(vi + vf)t."),
    fc("fc-phys-02", "physics", "Mechanics & Motion", "AS91171", "Explain how a crumple zone reduces injury using Impulse and Momentum.", "Δp = mΔv is the SAME from speed v to 0. Deforming increases impact time Δt. Since F = Δp / Δt, larger Δt means a smaller average impact force F."),
    fc("fc-phys-03", "physics", "Mechanics & Motion", "AS91171", "In projectile motion (no air resistance), what is true about horizontal vs vertical motion?", "Horizontal velocity vx is CONSTANT (ax = 0). Vertical motion has constant downward acceleration ay = -9.8 m s⁻²; at max height, vy = 0."),
    fc("fc-phys-04", "physics", "Waves & Optics", "AS91170", "When light enters glass (higher n) from air, what happens to speed, wavelength, and frequency?", "Speed decreases, wavelength decreases (v = fλ), and frequency stays CONSTANT (fixed by the light source)."),
    fc("fc-phys-05", "physics", "Waves & Optics", "AS91170", "What are the two conditions required for Total Internal Reflection (TIR)?", "1. Light travels from a higher to lower refractive index (n₁ > n₂). 2. Angle of incidence exceeds the critical angle θc (sin θc = n₂/n₁)."),
    fc("fc-phys-06", "physics", "Electricity & Electromagnetism", "AS91173", "Contrast Current and Voltage in Series vs Parallel circuits.", "Series: Current is the SAME everywhere; Voltage splits across components. Parallel: Voltage is the SAME across branches; Current splits."),
    fc("fc-phys-07", "physics", "Electricity & Electromagnetism", "AS91173", "State the magnetic force on a current-carrying wire and on a moving charge.", "Wire: F = BIL (perpendicular). Moving charge: F = Bqv (perpendicular; gives circular path when perpendicular to v)."),
    fc("fc-phys-08", "physics", "Rotational & SHM", "AS91524", "State the rotational equivalents of F = ma, p = mv, and Ek = ½mv².", "τ = Iα (torque = rotational inertia × angular acceleration); L = Iω (angular momentum); Ek(rot) = ½Iω²."),
    fc("fc-phys-09", "physics", "Rotational & SHM", "AS91524", "Why does a solid sphere beat a hollow hoop rolling down a ramp?", "A solid sphere has smaller rotational inertia (I = 2/5 mr² vs mr²), so less gravitational potential energy converts into rotational Ek and more goes into translational speed."),
    fc("fc-phys-10", "physics", "Rotational & SHM", "AS91524", "What is the defining condition of Simple Harmonic Motion (SHM)?", "Restoring force (and acceleration) is directly proportional to displacement from equilibrium and always directed toward equilibrium: a = -ω²y."),

    // English (10)
    fc("fc-eng-01", "english", "Written Texts", "AS91098", "What separates a Merit paragraph from an Excellence paragraph in NCEA English?", "Merit explains how techniques build ideas in the text. Excellence evaluates authorial purpose, analyses combined craft, and connects perceptively beyond the text to society/human nature."),
    fc("fc-eng-02", "english", "Written Texts", "AS91098", "How should you embed quotations in an NCEA Written Text essay?", "Weave short, high-impact quotes (3 to 7 words) grammatically into your own analytical sentence instead of dropping long standalone sentences."),
    fc("fc-eng-03", "english", "Visual & Film Texts", "AS91099", "Contrast Diegetic and Non-Diegetic sound in film analysis.", "Diegetic sound originates inside the story world (dialogue, footsteps, radio). Non-diegetic sound is added for the audience only (score, voiceover)."),
    fc("fc-eng-04", "english", "Visual & Film Texts", "AS91099", "What visual effect do High-Angle vs Low-Angle shots typically create?", "High-angle (looking down): diminishes the subject, signalling vulnerability or powerlessness. Low-angle (looking up): enlarges the subject, conveying dominance or threat."),
    fc("fc-eng-05", "english", "Visual & Film Texts", "AS91099", "What does Mise-en-scène cover in a film essay?", "Everything deliberately arranged inside the frame: lighting (high/low-key), colour palette, costume, props, setting, and character blocking/proxemics."),
    fc("fc-eng-06", "english", "Unfamiliar Close Reading", "AS91100", "What is a Volta / Structural Turn in Unfamiliar Texts?", "A deliberate shift in tone, perspective, tense, or syntax (often signalled by 'Yet', 'Still', 'However', or a sudden short sentence) that reveals the writer's core insight."),
    fc("fc-eng-07", "english", "Unfamiliar Close Reading", "AS91100", "Contrast Juxtaposition and Oxymoron.", "Juxtaposition places two contrasting ideas/images side by side across a passage or scene. An oxymoron compresses two contradictory words right next to each other ('deafening silence')."),
    fc("fc-eng-08", "english", "Essay & Language Craft", "AS91098", "What is Syntax analysis in Close Reading?", "Examining sentence length, fragments, listing (asyndeton/polysyndeton), repetition, or inversion to explain pacing, urgency, or emotional tension."),
    fc("fc-eng-09", "english", "Essay & Language Craft", "AS91098", "What does the 'Beyond the Text' link achieve in an Excellence essay?", "It evaluates why the creator's message still matters to readers/viewers today, linking the text's microcosm to universal human behaviour or social structures."),
    fc("fc-eng-10", "english", "Written Texts", "AS91472", "What is an Unreliable Narrator and why do authors use one?", "A narrator whose credibility is compromised by bias, naivety, or self-deception, forcing readers to read between the lines and question truth or perspective."),

    // History (10)
    fc("fc-hist-01", "history", "Source Analysis", "AS91231", "Why does bias NOT make a primary source useless to a historian?", "While bias limits factual objectivity (reliability), it makes a source highly USEFUL for revealing the author's perspective, ideology, emotion, and propaganda at the time."),
    fc("fc-hist-02", "history", "Source Analysis", "AS91231", "What is Corroboration vs Cross-Referencing in NCEA History?", "Comparing multiple sources to check where evidence agrees (corroborates), contradicts, or reveals missing perspectives/silences in the historical record."),
    fc("fc-hist-03", "history", "Causes & Consequences", "AS91233", "Distinguish Long-Term Structural Causes from Short-Term Triggers.", "Structural causes build underlying pressure over years/decades; triggers are immediate flashpoints that determine WHEN and HOW tensions erupt."),
    fc("fc-hist-04", "history", "Aotearoa NZ Contexts", "AS92026", "What is the central difference between Article 1 of the English Treaty of Waitangi and Te Tiriti o Waitangi?", "The English text ceded 'sovereignty'; Te Tiriti (Māori text) granted 'kāwanatanga' (governance) while Article 2 guaranteed 'tino rangatiratanga' (chiefly authority/self-determination)."),
    fc("fc-hist-05", "history", "Aotearoa NZ Contexts", "AS92026", "What were the 5Rs / criteria for Historical Significance in Aotearoa NZ?", "Importance at the time (Remarkable), depth/duration of consequences (Resulted in change), collective memory (Remembered), ongoing relevance (Resonant), and what it reveals about the past (Revealing)."),
    fc("fc-hist-06", "history", "Aotearoa NZ Contexts", "AS91233", "What was the 1975 Māori Land March (Te Roopu o te Matakite)?", "Led by Dame Whina Cooper from Te Hāpua to Parliament (~1,000 km) under the slogan 'Not one more acre of Māori land', galvanising national awareness and leading to the Waitangi Tribunal."),
    fc("fc-hist-07", "history", "Aotearoa NZ Contexts", "AS91233", "Why was the 1981 Springbok Tour so deeply divisive in New Zealand?", "It clashed NZ's sporting ties with anti-apartheid human rights opposition (HART, Halt All Racist Tours), triggering nationwide protests, police baton charges, and lasting reflection on racism in Aotearoa."),
    fc("fc-hist-08", "history", "Perspectives & Historiography", "AS91438", "What is Presentism and why do historians avoid it?", "Judging past actors solely by modern moral assumptions without understanding the historical context, beliefs, and constraints of their own era."),
    fc("fc-hist-09", "history", "Perspectives & Historiography", "AS91438", "What is Historiography (key for Level 3 / Scholarship History)?", "The study of how historians' interpretations of an event have changed over time depending on new evidence, methodology, and contemporary perspectives."),
    fc("fc-hist-10", "history", "Source Analysis", "AS91231", "What should you always check first in a source's Provenance?", "Author/creator, date/context of creation, format/type, intended audience, and purpose (persuade, inform, record, protest)."),

    // Geography (10)
    fc("fc-geo-01", "geography", "Geographic Skills & Concepts", "AS91240", "Distinguish Spatial Variation from Temporal Variation.", "Spatial = how features or impacts vary across SPACE/location (where). Temporal = how they change over TIME (when)."),
    fc("fc-geo-02", "geography", "Geographic Skills & Concepts", "AS91240", "What does FACKTS stand for on an NCEA Geography sketch map?", "Frame, Arrow (North), Colour/Key shading, Key/Legend, Title, Scale."),
    fc("fc-geo-03", "geography", "Geographic Skills & Concepts", "AS91240", "List the 7 core NCEA Geographic Concepts.", "Environments, Perspectives, Processes, Patterns, Interaction, Change, Sustainability (plus Māori concepts such as Kaitiakitanga and Taonga)."),
    fc("fc-geo-04", "geography", "Development Differences", "AS91242", "What 3 dimensions make up the Human Development Index (HDI)?", "Health (life expectancy at birth), Education (mean and expected years of schooling), and Standard of Living (GNI per capita PPP)."),
    fc("fc-geo-05", "geography", "Development Differences", "AS91242", "What is a major limitation of national HDI and GDP per capita figures?", "They are national AVERAGES that can hide stark internal regional, ethnic, or urban-rural inequalities inside a country."),
    fc("fc-geo-06", "geography", "Natural Environments", "AS91240", "Explain Orographic Rainfall across New Zealand's Southern Alps.", "Prevailing moist westerly winds rise over the Alps, cool adiabatically, condense, and drop heavy rain on the West Coast, leaving a drier rain shadow over Canterbury/Otago."),
    fc("fc-geo-07", "geography", "Natural Environments", "AS91240", "What plate boundary drives volcanism in the Taupō Volcanic Zone (TVZ)?", "Convergent subduction: the dense oceanic Pacific Plate subducts beneath the continental Australian Plate, releasing water that lowers mantle melting point and creates silica-rich magma."),
    fc("fc-geo-08", "geography", "Cultural Processes", "AS91427", "What is Butler's Tourism Area Life Cycle (TALC) model?", "Tracks a destination's temporal evolution through Exploration -> Involvement -> Development -> Consolidation -> Stagnation -> Rejuvenation or Decline."),
    fc("fc-geo-09", "geography", "Geographic Skills & Concepts", "AS91934", "What is Kaitiakitanga in Aotearoa New Zealand Geography?", "Intergenerational guardianship and sustainable stewardship of the natural environment grounded in whakapapa and reciprocal care between people and te taiao."),
    fc("fc-geo-10", "geography", "Cultural Processes", "AS91427", "What is Spatial Clustering vs Linear Pattern on a map?", "Clustered: features grouped tightly around a focal point (e.g. CBD/lakefront). Linear: features arranged along a line (e.g. coastline, highway, or river valley)."),

    // Economics (10)
    fc("fc-econ-01", "economics", "Inflation & AD/AS", "AS91222", "State the CPI Inflation Rate formula.", "Inflation (%) = ((CPI₂ - CPI₁) / CPI₁) × 100. Always divide by the STARTING CPI₁."),
    fc("fc-econ-02", "economics", "Inflation & AD/AS", "AS91222", "Distinguish Demand-Pull Inflation from Cost-Push Inflation on AD/AS.", "Demand-Pull: AD shifts right (PL rises, Y rises). Cost-Push: AS shifts left due to higher production costs (PL rises, Y falls)."),
    fc("fc-econ-03", "economics", "Inflation & AD/AS", "AS91222", "Distinguish Disinflation from Deflation.", "Disinflation: inflation rate slows down (e.g. 5% -> 2%), so prices STILL rise, just more slowly. Deflation: negative inflation (< 0%), general price level FALLS."),
    fc("fc-econ-04", "economics", "Inflation & AD/AS", "AS91222", "What is the RBNZ's Official Cash Rate (OCR) target band for CPI inflation?", "1% to 3% over the medium term, with a focus on the 2% midpoint."),
    fc("fc-econ-05", "economics", "International Trade & FOREX", "AS91223", "If the $NZ appreciates against the $US, who wins and who loses?", "Importers & NZ travellers abroad WIN (foreign goods cheaper in NZD). NZ Exporters LOSE (fewer NZD per USD earned, or NZ goods pricier overseas)."),
    fc("fc-econ-06", "economics", "International Trade & FOREX", "AS91223", "What shifts Demand for $NZ right on the FOREX market?", "Higher NZ interest rates (foreign capital inflow), surging demand for NZ exports (dairy, tourism), or stronger global confidence in NZ."),
    fc("fc-econ-07", "economics", "Market Efficiency & Micro", "AS91399", "State the Deadweight Loss (DWL) triangle formula for a per-unit indirect tax.", "DWL = ½ × ΔQ × tax, where ΔQ = Q(initial) - Q(after tax)."),
    fc("fc-econ-08", "economics", "Market Efficiency & Micro", "AS91400", "Why does a free market OVER-PRODUCE goods with Negative Externalities?", "Firms only consider Marginal Private Cost (MPC) and ignore external costs to third parties, so market output Qe exceeds socially optimal Qs where MSC = MSB."),
    fc("fc-econ-09", "economics", "Macro Policy & Interdependence", "AS92030", "Name the 3 Injections and 3 Withdrawals in the 5-Sector Circular Flow model.", "Injections: Investment (I), Government Spending (G), Exports (X). Withdrawals (leakages): Savings (S), Taxation (T), Imports (M)."),
    fc("fc-econ-10", "economics", "Macro Policy & Interdependence", "AS91403", "Who controls Fiscal Policy vs Monetary Policy in New Zealand?", "NZ Government (Treasury/Parliament) controls Fiscal Policy (taxes & government spending). The independent Reserve Bank (RBNZ) controls Monetary Policy (OCR).")
  ];

  window.STUDYHUB_FLASHCARDS = {
    items: FLASHCARDS,
    getBySubject(subjectId) {
      return subjectId === "all" ? FLASHCARDS : FLASHCARDS.filter((c) => c.subject === subjectId);
    }
  };
})();
