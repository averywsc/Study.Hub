/* ==========================================================================
   Study.Hub Quick NCEA Reference & Formula Sheets
   Calm slide-over reference sheets accessible from Practice & Standard pages.
   ========================================================================== */

(function () {
  "use strict";

  window.STUDYHUB_REFERENCE_SHEETS = [
    {
      id: "math",
      label: "Mathematics & Calculus",
      note: "Check your calculator mode: DEGREES for L1/L2 Trig, RADIANS for L3 Calculus.",
      groups: [
        {
          title: "Algebra & Quadratics",
          rows: [
            ["Quadratic Formula", "x = (-b ± √(b² - 4ac)) / 2a"],
            ["Discriminant Δ", "Δ = b² - 4ac (>0: 2 roots, =0: 1 root, <0: none)"],
            ["Logarithm Laws", "log(ab) = log a + log b | log(a/b) = log a - log b | log(aⁿ) = n log a"],
            ["Change of Base", "log_a(b) = log(b) / log(a)"],
            ["Fractional Indices", "a^(m/n) = (ⁿ√a)ᵐ   and   a⁻ⁿ = 1 / aⁿ"]
          ]
        },
        {
          title: "Differentiation & Integration (L2 & L3)",
          rows: [
            ["Power Rule", "d/dx [xⁿ] = n·xⁿ⁻¹   |   ∫ xⁿ dx = xⁿ⁺¹/(n+1) + c (n ≠ -1)"],
            ["Product Rule", "(uv)' = u'v + uv'"],
            ["Quotient Rule", "(u/v)' = (u'v - uv') / v²"],
            ["Chain Rule", "dy/dx = (dy/du) · (du/dx)"],
            ["Exponentials & Logs", "d/dx[e^x] = e^x   |   d/dx[ln x] = 1/x   |   ∫(1/x)dx = ln|x| + c"],
            ["Trig (Radians)", "d/dx[sin x] = cos x   |   d/dx[cos x] = -sin x   |   d/dx[tan x] = sec²x"]
          ]
        },
        {
          title: "Statistics & Probability",
          rows: [
            ["Normal z-score", "z = (x - μ) / σ"],
            ["Conditional Probability", "P(A | B) = P(A ∩ B) / P(B)"],
            ["Independence Test", "P(A ∩ B) = P(A) · P(B)"],
            ["Expected Value", "E(X) = Σ x · P(X = x)"]
          ]
        }
      ]
    },
    {
      id: "physics",
      label: "Physics",
      note: "Standard NCEA constants: g = 9.81 m s⁻² (or 9.8 m s⁻² at L2), c = 3.00 × 10⁸ m s⁻¹. Round final answers to 3 s.f. with SI units.",
      groups: [
        {
          title: "Mechanics, Momentum & Energy",
          rows: [
            ["Kinematics", "vf = vi + at  |  d = vi·t + ½at²  |  vf² = vi² + 2ad"],
            ["Newton's 2nd Law & Torque", "Fnet = ma   |   τ = F·d (perpendicular)"],
            ["Momentum & Impulse", "p = mv   |   Δp = F·Δt"],
            ["Work, Energy & Power", "W = Fd  |  Ek = ½mv²  |  Ep = mgh  |  Ep(spring) = ½kx²  |  P = W/t"],
            ["Circular Motion", "Fc = mv² / r   |   ac = v² / r"]
          ]
        },
        {
          title: "Waves, Optics & Electricity",
          rows: [
            ["Wave Equation & Snell", "v = fλ   |   n₁ sin θ₁ = n₂ sin θ₂"],
            ["Curved Mirrors / Lenses", "1/f = 1/do + 1/di   |   m = hi/ho = -di/do"],
            ["Circuits", "V = IR   |   P = IV = I²R = V²/R"],
            ["Electromagnetism", "F = BIL   |   F = Bqv   |   V = BvL"]
          ]
        },
        {
          title: "Level 3 Rotational & SHM",
          rows: [
            ["Rotational Kinematics", "ω = Δθ/t  |  α = Δω/t  |  v = rω  |  a = rα"],
            ["Rotational Dynamics", "τ = Iα   |   L = Iω   |   Ek(rot) = ½Iω²"],
            ["SHM", "a = -ω²y   |   T = 2π√(l/g) (pendulum)   |   T = 2π√(m/k) (spring)"]
          ]
        }
      ]
    },
    {
      id: "chemistry",
      label: "Chemistry",
      note: "Always name the exact particle type (ions, atoms, molecules) and bonding force, and include sign (+ / -) on ΔrH values.",
      groups: [
        {
          title: "Quantitative, pH & Thermochemistry",
          rows: [
            ["Moles & Concentration", "n = m / M   |   c = n / V   |   1 L = 1000 mL"],
            ["Acids & Bases (25 °C)", "pH = -log₁₀[H₃O⁺]   |   Kw = [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴"],
            ["Calorimetry", "q = m c ΔT   |   ΔrH = -q / n   (c = 4.18 J g⁻¹ °C⁻¹)"],
            ["Bond Enthalpy", "ΔrH = Σ(bonds broken) - Σ(bonds formed)"]
          ]
        },
        {
          title: "VSEPR Molecular Shapes",
          rows: [
            ["2 regions (2 bond, 0 lone)", "Linear (180°)"],
            ["3 regions (3 bond, 0 lone)", "Trigonal planar (120°)   |   (2 bond, 1 lone): Bent (~120°)"],
            ["4 regions (4 bond, 0 lone)", "Tetrahedral (109.5°)"],
            ["4 regions (3 bond, 1 lone)", "Trigonal pyramidal (~109.5°)   |   (2 bond, 2 lone): Bent (~109.5°)"]
          ]
        },
        {
          title: "Organic Chemistry Key Reagents",
          rows: [
            ["Haloalkane -> Alcohol", "KOH(aq) (Substitution)"],
            ["Haloalkane -> Alkene", "KOH(alc) + heat (Elimination, Zaitsev's rule)"],
            ["Alkene -> Haloalkane / Alcohol", "HX or H₂O/H⁺ (Addition, Markovnikov's rule)"],
            ["Primary Alcohol -> Carboxylic Acid", "Cr₂O₇²⁻/H⁺ (orange -> green) or MnO₄⁻/H⁺ + heat under reflux"]
          ]
        }
      ]
    },
    {
      id: "biology",
      label: "Biology",
      note: "Excellence answers build unbroken cause-and-effect chains and explicitly compare BOTH sides using 'whereas' or 'in contrast'.",
      groups: [
        {
          title: "Genetics & Gene Expression",
          rows: [
            ["Meiosis Variation", "Crossing over (Prophase I) + Independent assortment (Metaphase I) + Segregation"],
            ["Unlinked vs Linked", "Unlinked dihybrid = 9:3:3:1; Linked = mostly parental + rare recombinants"],
            ["Central Dogma", "DNA (template) --[RNA polymerase]--> mRNA --[ribosome + tRNA]--> Polypeptide"],
            ["Mutations", "Substitution (silent/missense/nonsense) vs Frameshift (insertion/deletion)"]
          ]
        },
        {
          title: "Speciation & Evolution",
          rows: [
            ["Drift vs Selection", "Genetic drift = random allele changes (strong in small populations); Selection = non-random differential survival"],
            ["Allopatric vs Sympatric", "Allopatric = geographic barrier; Sympatric = same area (polyploidy, niche/temporal)"],
            ["Pre-zygotic RIMs", "Temporal, Behavioural, Structural/Mechanical, Habitat, Gametic"],
            ["Post-zygotic RIMs", "Hybrid inviability, Hybrid sterility (e.g. mule), Hybrid breakdown"]
          ]
        }
      ]
    },
    {
      id: "humanities",
      label: "English, History, Geography & Economics",
      note: "Structure beats length: answer every command verb directly and support every claim with exact evidence.",
      groups: [
        {
          title: "English & History Frameworks",
          rows: [
            ["PEEL / SEXY Paragraph", "Sharp Claim -> Embedded Short Evidence -> Craft / Cause Analysis -> Beyond-the-Text Link"],
            ["Film Craft Pairs", "Camera angle + Lighting + Colour + Diegetic/Non-diegetic sound + Editing"],
            ["History Sources", "Provenance first -> Separate Reliability (facts) from Usefulness (attitudes/perspectives) -> Cross-reference"],
            ["NZ History Significance", "Remarkable at the time, Resulted in lasting change, Remembered, Resonant today, Revealing"]
          ]
        },
        {
          title: "Geography & Economics Essentials",
          rows: [
            ["Geography Map & Concepts", "FACKTS (Frame, Arrow, Colour, Key, Title, Scale) | Spatial (where) vs Temporal (when)"],
            ["CPI Inflation", "Inflation (%) = ((CPI₂ - CPI₁) / CPI₁) × 100   (RBNZ target: 1–3%)"],
            ["AD/AS & OCR", "AD = C + I + G + (X - M)   |   Higher OCR -> higher interest & $NZ -> C, I, (X-M) fall -> AD left"],
            ["Deadweight Loss", "DWL = ½ × ΔQ × per-unit tax (or subsidy)"]
          ]
        }
      ]
    }
  ];
})();
