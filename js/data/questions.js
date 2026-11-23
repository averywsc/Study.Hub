/* ==========================================================================
   Study.Hub Central Question Bank & Technique-Based Practice Guides
   All practice items are authored specifically as Study.Hub Practice items
   (never falsely labelled as official NZQA past exam questions). Official
   NZQA exam papers are linked separately in curriculum.js.
   ========================================================================== */

(function () {
  "use strict";

  const QUESTIONS = [
    // ======================= MATHEMATICS =======================
    {
      id: "math-l1-01",
      subject: "math",
      level: "L1",
      standard: "AS91947",
      topic: "Algebraic Manipulation",
      difficulty: "Achieved",
      assessmentType: "External",
      type: "mcq",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "Which expression is equivalent to (x - 5)²?",
      options: ["x² - 25", "x² + 25", "x² - 10x + 25", "x² - 5x + 25"],
      answerIndex: 2,
      hint: "Write (x - 5)² as (x - 5)(x - 5) and expand all four products.",
      workedSolution: "(x - 5)(x - 5) = x² - 5x - 5x + 25 = x² - 10x + 25.",
      markingGuidance: "Achieved: Correctly expands a squared binomial including the middle term and positive constant.",
      commonErrors: "Forgetting the -10x middle term and writing x² - 25 or x² + 25."
    },
    {
      id: "math-l1-02",
      subject: "math",
      level: "L1",
      standard: "AS91947",
      topic: "Geometric Reasoning",
      difficulty: "Merit",
      assessmentType: "External",
      type: "numeric",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "A ladder of length 5.0 m leans against a vertical wall. Its foot sits 1.4 m from the base of the wall. How high up the wall (in metres) does the ladder reach? Enter a number rounded to 1 decimal place.",
      answer: 4.8,
      tolerance: 0.05,
      units: "m",
      hint: "The ladder is the hypotenuse (c = 5.0 m). Use a² + b² = c².",
      workedSolution: "h² + 1.4² = 5.0² → h² = 25 - 1.96 = 23.04 → h = √23.04 = 4.8 m.",
      markingGuidance: "Merit: Correctly identifies the hypotenuse and solves for the shorter vertical side.",
      commonErrors: "Adding 5.0² + 1.4² instead of subtracting, giving an answer longer than the ladder."
    },
    {
      id: "math-l2-01",
      subject: "math",
      level: "L2",
      standard: "AS91261",
      topic: "Indices & Fractional Powers",
      difficulty: "Achieved",
      assessmentType: "External",
      type: "mcq",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "Simplify (27x⁶)^(2/3).",
      options: ["9x⁴", "18x⁴", "9x⁹", "3x⁴"],
      answerIndex: 0,
      hint: "Apply the 2/3 power to BOTH the coefficient 27 and x⁶.",
      workedSolution: "27^(2/3) = (∛27)² = 3² = 9. For the power of x: (x⁶)^(2/3) = x^(12/3) = x⁴. Combined: 9x⁴.",
      markingGuidance: "Achieved: Applies fractional index laws accurately to both numeric coefficient and variable power.",
      commonErrors: "Multiplying 27 by 2/3 to get 18 instead of taking the cube root and squaring."
    },
    {
      id: "math-l2-02",
      subject: "math",
      level: "L2",
      standard: "AS91261",
      topic: "Logarithms",
      difficulty: "Merit",
      assessmentType: "External",
      type: "numeric",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "Solve 3^(2x - 1) = 81 for x. Enter the exact numeric value.",
      answer: 2.5,
      tolerance: 0.01,
      units: "",
      hint: "Rewrite 81 as a power of 3 (81 = 3⁴), or take log of both sides.",
      workedSolution: "Since 81 = 3⁴, we have 3^(2x - 1) = 3⁴, so 2x - 1 = 4 → 2x = 5 → x = 2.5.",
      markingGuidance: "Merit: Uses matching bases or logarithms to isolate and solve for the linear exponent.",
      commonErrors: "Forgetting to add 1 before dividing by 2."
    },
    {
      id: "math-l2-03",
      subject: "math",
      level: "L2",
      standard: "AS91261",
      topic: "Quadratics & Discriminant",
      difficulty: "Excellence",
      assessmentType: "External",
      type: "mcq",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "For what values of k does the quadratic equation 2x² + kx + 8 = 0 have NO real solutions?",
      options: ["k > 8 or k < -8", "-8 < k < 8", "k = 8 or k = -8", "k < 8 only"],
      answerIndex: 1,
      hint: "No real roots requires the discriminant b² - 4ac < 0.",
      workedSolution: "Δ = k² - 4(2)(8) = k² - 64 < 0 → k² < 64 → -8 < k < 8.",
      markingGuidance: "Excellence: Forms the discriminant inequality and solves the quadratic inequality correctly across both bounds.",
      commonErrors: "Writing only k < 8 and forgetting the lower bound k > -8."
    },
    {
      id: "math-l2-04",
      subject: "math",
      level: "L2",
      standard: "AS91262",
      topic: "Differentiation of Polynomials",
      difficulty: "Achieved",
      assessmentType: "External",
      type: "numeric",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "Given f(x) = 3x³ - 4x² + 5x - 7, find the gradient of the curve at x = 2.",
      answer: 25,
      tolerance: 0.01,
      units: "",
      hint: "Differentiate term by term to find f'(x), then substitute x = 2.",
      workedSolution: "f'(x) = 9x² - 8x + 5. At x = 2: f'(2) = 9(4) - 8(2) + 5 = 36 - 16 + 5 = 25.",
      markingGuidance: "Achieved: Correctly differentiates a cubic polynomial and evaluates the derivative at a point.",
      commonErrors: "Substituting x = 2 into f(x) instead of f'(x)."
    },
    {
      id: "math-l2-05",
      subject: "math",
      level: "L2",
      standard: "AS91262",
      topic: "Optimisation",
      difficulty: "Merit",
      assessmentType: "External",
      type: "numeric",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "A curve has equation y = x³ - 6x² + 9x + 2. Find the x-coordinate of its local MAXIMUM turning point.",
      answer: 1,
      tolerance: 0.01,
      units: "",
      hint: "Solve dy/dx = 0, then check d²y/dx² < 0 to pick the maximum.",
      workedSolution: "dy/dx = 3x² - 12x + 9 = 3(x - 1)(x - 3) = 0 → x = 1 or x = 3. Second derivative d²y/dx² = 6x - 12. At x = 1, d²y/dx² = -6 < 0 (local maximum). At x = 3, d²y/dx² = +6 > 0 (local minimum).",
      markingGuidance: "Merit: Locates both stationary points and accurately classifies the local maximum.",
      commonErrors: "Assuming the larger x-value (x = 3) must be the maximum without checking the second derivative or cubic shape."
    },
    {
      id: "math-l2-06",
      subject: "math",
      level: "L2",
      standard: "AS91267",
      topic: "Two-Way Tables & Conditional Probability",
      difficulty: "Merit",
      assessmentType: "External",
      type: "numeric",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "In a school survey of 200 students, 80 play sport, and 50 of those 80 sport players also play music. Overall, 90 students play music. What is the probability that a randomly selected student plays sport, GIVEN that they play music? Round to 2 decimal places.",
      answer: 0.56,
      tolerance: 0.01,
      units: "",
      hint: "Restrict your denominator to the 90 students who play music: P(Sport | Music) = n(Sport and Music) / n(Music).",
      workedSolution: "P(Sport | Music) = 50 / 90 = 5/9 ≈ 0.5556, which rounds to 0.56.",
      markingGuidance: "Merit: Correctly identifies the conditioning group (music = 90) as the denominator.",
      commonErrors: "Dividing 50 by 200 (joint probability) or 50 by 80 (reversed conditional probability)."
    },
    {
      id: "math-l2-07",
      subject: "math",
      level: "L2",
      standard: "AS91267",
      topic: "Normal Distribution",
      difficulty: "Achieved",
      assessmentType: "External",
      type: "mcq",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "Test scores are normally distributed with mean μ = 70 and standard deviation σ = 8. What is the z-score of a student who scores 82?",
      options: ["1.5", "-1.5", "1.2", "0.67"],
      answerIndex: 0,
      hint: "Use z = (x - μ) / σ.",
      workedSolution: "z = (82 - 70) / 8 = 12 / 8 = 1.5 standard deviations above the mean.",
      markingGuidance: "Achieved: Correctly computes and signs a standard Normal z-score.",
      commonErrors: "Computing (μ - x) / σ and getting a negative z-score for a value above the mean."
    },
    {
      id: "math-l3-01",
      subject: "math",
      level: "L3",
      standard: "AS91578",
      topic: "Product, Quotient & Chain Rules",
      difficulty: "Achieved",
      assessmentType: "External",
      type: "mcq",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "Find the derivative of y = ln(4x² + 1) with respect to x.",
      options: ["1 / (4x² + 1)", "8x / (4x² + 1)", "8x · ln(4x² + 1)", "4x / (4x² + 1)"],
      answerIndex: 1,
      hint: "Use the chain rule for logarithms: d/dx [ln(f(x))] = f'(x) / f(x).",
      workedSolution: "Let f(x) = 4x² + 1, so f'(x) = 8x. Therefore dy/dx = 8x / (4x² + 1).",
      markingGuidance: "Achieved: Applies chain rule correctly to a natural logarithm.",
      commonErrors: "Forgetting to multiply by the inner derivative 8x."
    },
    {
      id: "math-l3-02",
      subject: "math",
      level: "L3",
      standard: "AS91579",
      topic: "Definite Integrals & Area",
      difficulty: "Merit",
      assessmentType: "External",
      type: "numeric",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "Evaluate the definite integral ∫₀² (3x² + 2x) dx.",
      answer: 12,
      tolerance: 0.01,
      units: "",
      hint: "Anti-differentiate to [x³ + x²] and substitute upper limit 2 minus lower limit 0.",
      workedSolution: "∫(3x² + 2x) dx = x³ + x². Evaluated from 0 to 2: (2³ + 2²) - (0) = 8 + 4 = 12.",
      markingGuidance: "Merit: Correctly integrates polynomial terms and evaluates limits accurately.",
      commonErrors: "Differentiating instead of integrating."
    },
    {
      id: "math-l3-03",
      subject: "math",
      level: "L3",
      standard: "AS91585",
      topic: "Independent vs Mutually Exclusive",
      difficulty: "Merit",
      assessmentType: "External",
      type: "mcq",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "Events A and B have P(A) = 0.4, P(B) = 0.5, and P(A ∩ B) = 0.2. Which statement is true?",
      options: [
        "A and B are mutually exclusive only.",
        "A and B are independent, and NOT mutually exclusive.",
        "A and B are both mutually exclusive and independent.",
        "A and B are neither mutually exclusive nor independent."
      ],
      answerIndex: 1,
      hint: "Check P(A ∩ B) == 0 for mutual exclusivity, and P(A ∩ B) == P(A) × P(B) for independence.",
      workedSolution: "Since P(A ∩ B) = 0.2 ≠ 0, they are NOT mutually exclusive. Since P(A) × P(B) = 0.4 × 0.5 = 0.20 = P(A ∩ B), they ARE independent.",
      markingGuidance: "Merit: Applies the exact numeric definitions of mutual exclusivity and independence.",
      commonErrors: "Assuming mutually exclusive and independent mean the same thing."
    },
    {
      id: "math-schol-01",
      subject: "math",
      level: "Scholarship",
      standard: "93202",
      topic: "Proof & Synthesis",
      difficulty: "Scholarship",
      assessmentType: "External",
      type: "extended",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "Prove that for every positive real number x > 0, x + 1/x ≥ 2, and determine the exact value of x where equality holds. Then use calculus to confirm this minimum.",
      hint: "Start from (√x - 1/√x)² ≥ 0 for the algebraic proof, and differentiate f(x) = x + x⁻¹ for the calculus confirmation.",
      workedSolution: "Algebraic proof: For any x > 0, (√x - 1/√x)² ≥ 0 since squares of real numbers are non-negative. Expanding gives x - 2 + 1/x ≥ 0, hence x + 1/x ≥ 2. Equality holds iff √x = 1/√x, i.e., x = 1. Calculus check: f'(x) = 1 - x⁻² = 0 ⇒ x² = 1 ⇒ x = 1 (for x > 0). Since f''(x) = 2x⁻³ > 0 for all x > 0, f(1) = 2 is the global minimum on (0, ∞).",
      markingGuidance: "Self-check rubric: Achieved-level foundation = sets up derivative correctly; Merit/Excellence = completes both algebraic and calculus proofs cleanly; Scholarship = notes global convexity (f''(x) > 0 for all x > 0) and exact equality condition.",
      rubric: [
        "Constructed a valid general algebraic proof (not just plugging in test numbers).",
        "Identified x = 1 as the exact equality condition for x > 0.",
        "Confirmed the minimum using f'(x) = 0 and f''(x) > 0."
      ],
      commonErrors: "Checking x = 1, 2, 3 and claiming that constitutes a proof."
    },

    // ======================= BIOLOGY =======================
    {
      id: "bio-l1-01",
      subject: "biology",
      level: "L1",
      standard: "AS92022",
      topic: "DNA, Genes & Alleles",
      difficulty: "Achieved",
      assessmentType: "External",
      type: "mcq",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "Which statement accurately describes the relationship between a gene and an allele?",
      options: [
        "A gene is a whole chromosome, while an allele is a protein.",
        "An allele is an alternative form of a specific gene caused by differences in DNA base sequence.",
        "Alleles are only found in animals, while genes are found in plants.",
        "A gene determines environmental traits, while alleles determine inherited traits."
      ],
      answerIndex: 1,
      hint: "Think about flower colour gene vs purple/white versions of that gene.",
      workedSolution: "A gene is a section of DNA coding for a protein/trait, and alleles are different versions of that same gene with slightly different base sequences.",
      markingGuidance: "Achieved: Accurately defines alleles as alternative versions of a gene.",
      commonErrors: "Confusing alleles with entire chromosomes."
    },
    {
      id: "bio-l2-01",
      subject: "biology",
      level: "L2",
      standard: "AS91157",
      topic: "Meiosis (Crossing Over & Independent Assortment)",
      difficulty: "Merit",
      assessmentType: "External",
      type: "mcq",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "In a dihybrid cross AaBb × AaBb, why does a phenotypic ratio strongly skewed toward parental phenotypes (e.g. 70% AB, 22% ab, 4% Ab, 4% aB) occur?",
      options: [
        "The two genes are on different chromosomes and assort independently.",
        "Both alleles are lethal in the homozygous recessive state.",
        "The two genes are linked on the same chromosome, with occasional crossing over producing the rare recombinants.",
        "Random fertilisation eliminated all heterozygous offspring."
      ],
      answerIndex: 2,
      hint: "Compare the observed ratio against the unlinked 9:3:3:1 expectation.",
      workedSolution: "Linked genes sit on the same chromosome and travel together into gametes unless separated by crossing over between non-sister chromatids during Prophase I, yielding mostly parental phenotypes and small numbers of recombinants.",
      markingGuidance: "Merit: Correctly identifies linked genes and attributes the small recombinant fraction to crossing over.",
      commonErrors: "Blaming independent assortment for deviations from 9:3:3:1."
    },
    {
      id: "bio-l2-02",
      subject: "biology",
      level: "L2",
      standard: "AS91157",
      topic: "Genetic Drift, Bottleneck & Founder Effect",
      difficulty: "Excellence",
      assessmentType: "External",
      type: "extended",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "A small flock of 12 mainland birds is blown by a storm onto a predator-free offshore island and establishes a new population. Explain how the Founder Effect and Genetic Drift could alter the island population's allele frequencies compared to the mainland.",
      hint: "Address (1) unrepresentative sample of alleles, (2) reduced genetic diversity, (3) random drift in small populations, and (4) contrast with natural selection.",
      workedSolution: "Because only 12 birds colonised the island, the founder population carries only a small, random subset of the mainland gene pool (Founder Effect). Some rare mainland alleles may be lost completely while others become over-represented by chance, sharply reducing genetic diversity. Because the island population remains small, random chance events in survival and mating (Genetic Drift) cause large, non-adaptive fluctuations in allele frequencies each generation, potentially fixing neutral or even mildly harmful alleles while losing beneficial ones. Unlike natural selection, these initial shifts are random rather than driven by differential reproductive success.",
      markingGuidance: "Rubric self-check: Achieved = defines founder effect; Merit = explains reduced genetic diversity and unrepresentative gene pool; Excellence = links small population size to amplified genetic drift and explicitly contrasts random drift with non-random natural selection.",
      rubric: [
        "Explained that the 12 founders carry only a small, unrepresentative subset of the mainland gene pool.",
        "Linked reduced genetic diversity and small population size to stronger random Genetic Drift.",
        "Explicitly contrasted random allele frequency shifts (drift) with non-random differential reproductive success (selection)."
      ],
      commonErrors: "Calling this a Bottleneck Effect (a bottleneck shrinks a population in place due to a disaster; migrating to a new island is the Founder Effect)."
    },
    {
      id: "bio-l2-03",
      subject: "biology",
      level: "L2",
      standard: "AS91159",
      topic: "Point & Frameshift Mutations",
      difficulty: "Merit",
      assessmentType: "External",
      type: "mcq",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "Why is a single-base deletion near the start of a coding gene usually much more harmful to protein function than a single-base substitution?",
      options: [
        "Deletions prevent RNA polymerase from entering the nucleus.",
        "A single-base deletion shifts the reading frame for every downstream codon (frameshift), altering almost all subsequent amino acids or creating an early stop codon.",
        "Substitutions never change amino acids under any circumstances.",
        "Deletions destroy the ribosomes during translation."
      ],
      answerIndex: 1,
      hint: "mRNA is read in non-overlapping triplets (codons).",
      workedSolution: "Removing one base shifts the triplet reading frame from that point onward, altering every downstream codon and amino acid (or causing a premature stop codon), which dramatically disrupts polypeptide folding and active-site shape.",
      markingGuidance: "Merit: Connects reading-frame shift to downstream amino acid changes and final 3D protein folding.",
      commonErrors: "Saying a substitution can NEVER alter protein function (missense and nonsense substitutions can)."
    },
    {
      id: "bio-l3-01",
      subject: "biology",
      level: "L3",
      standard: "AS91605",
      topic: "Allopatric & Sympatric Speciation",
      difficulty: "Merit",
      assessmentType: "External",
      type: "mcq",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "Two closely related New Zealand alpine cicada species live in the same valley, but one mates only in November and the other only in February. What type of reproductive isolating mechanism is this?",
      options: [
        "Post-zygotic hybrid sterility",
        "Pre-zygotic temporal isolation",
        "Pre-zygotic geographical isolation",
        "Post-zygotic hybrid inviability"
      ],
      answerIndex: 1,
      hint: "They live in the same place, so mating is prevented BEFORE fertilisation by timing.",
      workedSolution: "Differences in breeding season or time of day prevent mating before a zygote forms, which is pre-zygotic temporal isolation.",
      markingGuidance: "Merit: Accurately classifies both pre/post-zygotic status and specific mechanism (temporal).",
      commonErrors: "Confusing temporal (time) with habitat/geographical (space)."
    },

    // ======================= CHEMISTRY =======================
    {
      id: "chem-l1-01",
      subject: "chemistry",
      level: "L1",
      standard: "AS92023",
      topic: "Bonding & Structure",
      difficulty: "Merit",
      assessmentType: "External",
      type: "mcq",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "Why does solid sodium chloride (NaCl) NOT conduct electricity, whereas molten NaCl DOES conduct electricity?",
      options: [
        "Molten NaCl gains free electrons when heated.",
        "In solid NaCl, Na⁺ and Cl⁻ ions are fixed in a rigid 3D ionic lattice and cannot move; when molten, the lattice breaks and the charged ions are free to move and carry charge.",
        "Solid NaCl is composed of neutral covalent molecules.",
        "Heating breaks covalent bonds inside the sodium atoms."
      ],
      answerIndex: 1,
      hint: "Electrical conductivity requires CHARGED particles that are FREE TO MOVE.",
      workedSolution: "Ionic solids consist of alternating positive and negative ions held rigidly in a 3D lattice. Melting overcomes ionic attractions so ions become mobile and conduct electric current.",
      markingGuidance: "Merit: Names the exact charged particles (ions, not electrons) and contrasts fixed vs free-moving states.",
      commonErrors: "Writing that molten ionic compounds conduct because of 'free electrons'."
    },
    {
      id: "chem-l2-01",
      subject: "chemistry",
      level: "L2",
      standard: "AS91164",
      topic: "Lewis Structures & VSEPR Shapes",
      difficulty: "Merit",
      assessmentType: "External",
      type: "mcq",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "What is the molecular shape and approximate bond angle of water (H₂O)?",
      options: [
        "Linear, 180°",
        "Trigonal planar, 120°",
        "Bent (V-shaped), ~109.5°",
        "Tetrahedral, 109.5°"
      ],
      answerIndex: 2,
      hint: "Oxygen has 4 regions of negative charge: 2 bonding pairs and 2 lone pairs.",
      workedSolution: "Four regions of negative charge repel into a tetrahedral base arrangement (~109.5°). With 2 bonding and 2 non-bonding pairs, the observed molecular shape is bent (V-shaped).",
      markingGuidance: "Merit: Distinguishes base tetrahedral electron geometry from final bent molecular shape.",
      commonErrors: "Ignoring the two lone pairs on oxygen and predicting linear (180°)."
    },
    {
      id: "chem-l2-02",
      subject: "chemistry",
      level: "L2",
      standard: "AS91164",
      topic: "Enthalpy & Bond Energy Calculations",
      difficulty: "Merit",
      assessmentType: "External",
      type: "numeric",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "For H₂(g) + Cl₂(g) → 2 HCl(g), average bond enthalpies are: H-H = 436 kJ mol⁻¹, Cl-Cl = 242 kJ mol⁻¹, H-Cl = 431 kJ mol⁻¹. Calculate ΔrH in kJ mol⁻¹ (include the negative sign if exothermic).",
      answer: -184,
      tolerance: 1,
      units: "kJ mol⁻¹",
      hint: "ΔrH = Σ(bonds broken) - Σ(bonds formed). Notice TWO H-Cl bonds are formed.",
      workedSolution: "Broken: 436 + 242 = 678 kJ. Formed: 2 × 431 = 862 kJ. ΔrH = 678 - 862 = -184 kJ mol⁻¹ (exothermic).",
      markingGuidance: "Merit: Multiplies H-Cl by 2 and applies Broken minus Formed accurately.",
      commonErrors: "Forgetting the factor of 2 on 2 HCl, or subtracting Broken from Formed to get +184."
    },
    {
      id: "chem-l2-03",
      subject: "chemistry",
      level: "L2",
      standard: "AS91165",
      topic: "Addition, Substitution & Elimination",
      difficulty: "Merit",
      assessmentType: "External",
      type: "mcq",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "According to Markovnikov's rule, what is the MAJOR organic product when HBr adds to propene (CH₂=CH-CH₃)?",
      options: [
        "1-bromopropane",
        "2-bromopropane",
        "1,2-dibromopropane",
        "Propan-1-ol"
      ],
      answerIndex: 1,
      hint: "The hydrogen atom bonds preferentially to the double-bond carbon that already holds MORE hydrogens (C1).",
      workedSolution: "C1 has two H atoms while C2 has one H atom. H adds mainly to C1 and Br adds mainly to C2, yielding 2-bromopropane as the major product (and 1-bromopropane as minor).",
      markingGuidance: "Merit: Correctly applies Markovnikov's rule to an asymmetric alkene.",
      commonErrors: "Swapping major and minor products."
    },
    {
      id: "chem-l2-04",
      subject: "chemistry",
      level: "L2",
      standard: "AS91166",
      topic: "Acids, Bases, pH & Kw",
      difficulty: "Achieved",
      assessmentType: "External",
      type: "numeric",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "Calculate the pH of a 0.025 mol L⁻¹ solution of the strong monoprotic acid HCl. Round to 2 decimal places.",
      answer: 1.60,
      tolerance: 0.02,
      units: "",
      hint: "HCl completely dissociates, so [H₃O⁺] = 0.025 mol L⁻¹. Use pH = -log₁₀[H₃O⁺].",
      workedSolution: "pH = -log₁₀(0.025) = 1.602 ≈ 1.60.",
      markingGuidance: "Achieved: Correctly computes pH from strong acid concentration.",
      commonErrors: "Using natural log (ln) instead of base-10 log."
    },
    {
      id: "chem-l3-01",
      subject: "chemistry",
      level: "L3",
      standard: "AS91390",
      topic: "Electron Configurations (s,p,d)",
      difficulty: "Merit",
      assessmentType: "External",
      type: "mcq",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "What is the correct ground-state electron configuration of the Fe²⁺ ion (atomic number of Fe = 26)?",
      options: [
        "1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁴ 4s²",
        "1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁶",
        "1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁵ 4s¹",
        "1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁸"
      ],
      answerIndex: 1,
      hint: "Fe atom is [Ar] 3d⁶ 4s². Transition metals ALWAYS lose 4s electrons BEFORE 3d electrons.",
      workedSolution: "Removing 2 electrons from neutral Fe (1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁶ 4s²) removes the two outer 4s electrons first, leaving 1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁶.",
      markingGuidance: "Merit: Correctly removes 4s electrons prior to 3d when forming transition-metal cations.",
      commonErrors: "Removing electrons from 3d instead of 4s to write 3d⁴ 4s²."
    },

    // ======================= PHYSICS =======================
    {
      id: "phys-l1-01",
      subject: "physics",
      level: "L1",
      standard: "AS92047",
      topic: "Energy Conservation & Transfers",
      difficulty: "Achieved",
      assessmentType: "External",
      type: "numeric",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "A 4.0 kg skateboard rolls at 5.0 m s⁻¹. Calculate its kinetic energy in Joules.",
      answer: 50,
      tolerance: 0.5,
      units: "J",
      hint: "Use Ek = ½ m v².",
      workedSolution: "Ek = 0.5 × 4.0 × 5.0² = 2.0 × 25 = 50 J.",
      markingGuidance: "Achieved: Substitutes accurately into Ek = ½ m v².",
      commonErrors: "Forgetting to square the speed (calculating ½ × 4 × 5 = 10 J)."
    },
    {
      id: "phys-l2-01",
      subject: "physics",
      level: "L2",
      standard: "AS91170",
      topic: "Refraction & Snell's Law / TIR",
      difficulty: "Merit",
      assessmentType: "External",
      type: "mcq",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "A beam of red laser light travels from air (n = 1.00) into glass (n = 1.50). What happens to its speed, wavelength, and frequency?",
      options: [
        "Speed decreases, wavelength decreases, frequency decreases.",
        "Speed decreases, wavelength decreases, frequency remains constant.",
        "Speed increases, wavelength decreases, frequency remains constant.",
        "Speed decreases, wavelength remains constant, frequency decreases."
      ],
      answerIndex: 1,
      hint: "Frequency is determined strictly by the source. Use v = f λ.",
      workedSolution: "Entering a higher-index medium slows the wave (v decreases). Frequency f stays constant because it depends only on the source, so by v = f λ, wavelength λ must decrease proportionally.",
      markingGuidance: "Merit: Correctly links wave speed, constant frequency, and wavelength reduction.",
      commonErrors: "Claiming frequency decreases when light slows down in glass."
    },
    {
      id: "phys-l2-02",
      subject: "physics",
      level: "L2",
      standard: "AS91171",
      topic: "Kinematics & Projectiles",
      difficulty: "Merit",
      assessmentType: "External",
      type: "numeric",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "A ball is thrown horizontally off a 19.6 m tall cliff at 12.0 m s⁻¹. Ignoring air resistance (g = 9.8 m s⁻²), how far horizontally from the base of the cliff (in metres) does it land?",
      answer: 24,
      tolerance: 0.3,
      units: "m",
      hint: "First find fall time from vertical motion d = ½ g t² (since vyi = 0), then multiply vx × t.",
      workedSolution: "Vertical: 19.6 = 0.5 × 9.8 × t² ⇒ 19.6 = 4.9 t² ⇒ t² = 4 ⇒ t = 2.0 s. Horizontal: d = vx × t = 12.0 × 2.0 = 24.0 m.",
      markingGuidance: "Merit: Separates vertical fall time from constant horizontal velocity cleanly.",
      commonErrors: "Using 12.0 m s⁻¹ as the initial vertical velocity."
    },
    {
      id: "phys-l2-03",
      subject: "physics",
      level: "L2",
      standard: "AS91171",
      topic: "Momentum, Impulse & Energy Conservation",
      difficulty: "Excellence",
      assessmentType: "External",
      type: "extended",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "Using impulse and momentum physics, explain how a car's crumple zone reduces the risk of injury to passengers during a collision.",
      hint: "Structure your answer around the fixed momentum change Δp, increased collision time Δt, and F = Δp / Δt.",
      workedSolution: "During a collision from a given initial speed to rest, the passenger experiences the same total change in momentum (Δp = mΔv) regardless of whether the car has a crumple zone. Impulse equals change in momentum (Δp = FΔt). The crumple zone deforms progressively, increasing the stopping time (Δt) over which the collision occurs. Because Δp is constant and F = Δp / Δt, increasing Δt significantly decreases the average net stopping force (F) exerted on the passenger, reducing injury.",
      markingGuidance: "Rubric self-check: Achieved = states crumple zone increases collision time; Merit = links increased Δt to smaller force via F = Δp / Δt; Excellence = explicitly states that total change in momentum Δp is the same in both cases.",
      rubric: [
        "Stated explicitly that the total change in momentum (Δp) is the same with or without the crumple zone.",
        "Explained that deformation extends the time of impact (Δt).",
        "Linked Δp = FΔt (or F = Δp / Δt) to show average impact force decreases."
      ],
      commonErrors: "Claiming the crumple zone 'reduces the change in momentum' (Δp is identical from speed v to 0!)."
    },
    {
      id: "phys-l3-01",
      subject: "physics",
      level: "L3",
      standard: "AS91524",
      topic: "Rotational Motion & Angular Momentum",
      difficulty: "Merit",
      assessmentType: "External",
      type: "mcq",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "A spinning figure skater pulls their outstretched arms tightly in toward their chest. Ignoring ice friction, what happens to their rotational inertia (I), angular velocity (ω), and rotational kinetic energy?",
      options: [
        "I decreases, ω increases, rotational kinetic energy stays constant.",
        "I decreases, ω increases, rotational kinetic energy INCREASES.",
        "I increases, ω decreases, rotational kinetic energy decreases.",
        "I decreases, ω stays constant, angular momentum increases."
      ],
      answerIndex: 1,
      hint: "Angular momentum L = Iω is conserved (zero external torque), and Ek = ½ I ω² = L² / (2I).",
      workedSolution: "Pulling mass closer to the axis reduces I. With no external torque, L = Iω is conserved, so ω must increase. Because the skater's muscles do internal positive work pulling their arms inward, Ek = ½ L ω INCREASES.",
      markingGuidance: "Merit/Excellence: Recognises conserved L = Iω AND the increase in Ek from internal muscular work.",
      commonErrors: "Assuming rotational kinetic energy is conserved alongside angular momentum."
    },

    // ======================= ENGLISH =======================
    {
      id: "eng-l1-01",
      subject: "english",
      level: "L1",
      standard: "AS91927",
      topic: "Language Features & Effects",
      difficulty: "Achieved",
      assessmentType: "External",
      type: "mcq",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "In the line 'The empty corridor swallowed his footsteps whole', which primary language technique is used and what effect does it create?",
      options: [
        "Alliteration, creating a joyful rhythm.",
        "Personification, portraying the setting as vast, consuming, and isolating.",
        "Statistics, proving the building is large.",
        "Rhetorical question, inviting the reader to disagree."
      ],
      answerIndex: 1,
      hint: "Notice the human action 'swallowed' given to an inanimate hallway.",
      workedSolution: "Personifying the corridor as 'swallowing' footsteps makes the space feel predatory and overwhelming, intensifying the character's isolation.",
      markingGuidance: "Achieved: Correctly names the technique and links it to specific atmosphere.",
      commonErrors: "Writing a vague effect like 'it paints a picture in the reader's head'."
    },
    {
      id: "eng-l2-01",
      subject: "english",
      level: "L2",
      standard: "AS91098",
      topic: "Essay Thesis & Line of Argument",
      difficulty: "Merit",
      assessmentType: "External",
      type: "mcq",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "Which thesis statement best sets up an Excellence-level NCEA Level 2 Written Text essay on the prompt: 'Analyse how a pivotal conflict revealed a flaw in society'?",
      options: [
        "In this essay I will write about three conflicts in the book and show what happens to the main character.",
        "The book has lots of conflict which makes it interesting to read and shows society can be unfair.",
        "Through the escalating clash between the protagonist's integrity and institutional conformity, the author exposes how rigid social hierarchies silence moral courage, warning modern readers against passive compliance.",
        "Conflict happens in Chapter 2, Chapter 6, and Chapter 11 of the novel."
      ],
      answerIndex: 2,
      hint: "Look for specific argument, authorial intent, and connection beyond the text.",
      workedSolution: "Option C directly answers both halves of the prompt (pivotal conflict + specific societal flaw), treats the text as deliberately crafted by an author, and establishes a perceptive beyond-the-text insight.",
      markingGuidance: "Merit/Excellence: Moves beyond plot signposting into an evaluative line of argument.",
      commonErrors: "Listing chapter numbers or writing 'In this essay I will talk about...'."
    },
    {
      id: "eng-l2-02",
      subject: "english",
      level: "L2",
      standard: "AS91099",
      topic: "Cinematography & Framing",
      difficulty: "Merit",
      assessmentType: "External",
      type: "mcq",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "Why might a film director combine a high-angle wide shot with cold blue colour grading and sparse non-diegetic piano notes?",
      options: [
        "To make the character appear dominant and triumphant over their surroundings.",
        "To visually diminish the character, emphasising vulnerability, emotional isolation, and powerlessness.",
        "To speed up the editing rhythm during an action sequence.",
        "To ensure all dialogue is heard through diegetic microphones."
      ],
      answerIndex: 1,
      hint: "High-angle shots look down on a subject; wide framing shows vast empty space around them.",
      workedSolution: "Looking down from a high angle shrinks the character in the frame, while cold blue tones and sparse music reinforce emotional alienation: a classic combined-technique analysis.",
      markingGuidance: "Merit: Explains how visual and sound choices work together to position audience empathy.",
      commonErrors: "Confusing high-angle (subject looks small/vulnerable) with low-angle (subject looks powerful/imposing)."
    },
    {
      id: "eng-l2-03",
      subject: "english",
      level: "L2",
      standard: "AS91100",
      topic: "Close Reading of Prose, Poetry & Non-Fiction",
      difficulty: "Excellence",
      assessmentType: "External",
      type: "extended",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "Close-read this original 3-line extract: 'Every morning the tide erases our footprints without apology. Still, we return with buckets and stubborn blueprints. Perhaps permanence was never the point.' Analyse how the writer uses language features and structure to convey an idea about human persistence.",
      hint: "Unpack personification ('erases... without apology'), contrast ('Still'), metaphor ('stubborn blueprints'), and the final short reflective sentence.",
      workedSolution: "The writer immediately establishes nature's indifference through the personification 'erases our footprints without apology', suggesting human effort is inherently transient. However, the sharp structural turn on the opening adverb 'Still' introduces resilient defiance; pairing childhood 'buckets' with the architectural metaphor 'stubborn blueprints' elevates ordinary play into a symbol of human determination to create meaning despite impermanence. Finally, the concise closing sentence ('Perhaps permanence was never the point') shifts the tone from struggle to quiet wisdom, suggesting to readers that the value of human striving lies in the act of creating rather than lasting forever.",
      markingGuidance: "Rubric self-check: Achieved = identifies 2+ features with quotes; Merit = explains how features build the idea of persistence; Excellence = analyses structural shift + combined craft + wider human insight.",
      rubric: [
        "Embedded accurate short quotations and named specific techniques (personification, metaphor, contrast/syntax).",
        "Analysed the structural turn ('Still') and final reflective tone shift.",
        "Connected the writer's craft to a perceptive wider insight about human resilience."
      ],
      commonErrors: "Listing techniques separately without connecting how the sentences shift in tone from line 1 to line 3."
    },

    // ======================= HISTORY =======================
    {
      id: "hist-l2-01",
      subject: "history",
      level: "L2",
      standard: "AS91231",
      topic: "Reliability & Usefulness",
      difficulty: "Merit",
      assessmentType: "External",
      type: "mcq",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "A 1981 protest poster opposing the Springbok Tour uses emotionally charged slogans and caricatures. How should a historian assess its value?",
      options: [
        "Reject it completely because emotional language makes it useless to historians.",
        "Treat it as an objective statistical record of majority New Zealand opinion.",
        "Recognise its clear bias limits factual objectivity, yet value it as highly useful primary evidence of anti-tour activists' arguments, urgency, and visual propaganda.",
        "Classify it as a secondary source because it was printed on paper."
      ],
      answerIndex: 2,
      hint: "Distinguish between reliability for neutral facts vs usefulness for understanding historical perspectives.",
      workedSolution: "Biased primary sources are invaluable for revealing how participants felt, argued, and mobilised public support at the time, provided historians corroborate factual claims with other sources.",
      markingGuidance: "Merit/Excellence: Clearly separates reliability from historical usefulness.",
      commonErrors: "Equating bias with worthlessness."
    },
    {
      id: "hist-l2-02",
      subject: "history",
      level: "L2",
      standard: "AS91233",
      topic: "Long-Term, Short-Term & Trigger Causes",
      difficulty: "Excellence",
      assessmentType: "External",
      type: "extended",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "Explain why distinguishing between long-term structural causes and short-term triggers strengthens a History essay on any significant event, using an example from Aotearoa New Zealand or world history you have studied.",
      hint: "Show how underlying tensions make an event possible while a trigger determines WHEN and HOW it erupts.",
      workedSolution: "A high-scoring History essay does not treat all causes as equal items on a list. Long-term structural causes (such as systemic land alienation, imperial rivalry, or entrenched legal inequality) create underlying pressure over years or decades. Short-term triggers (such as a specific decree, arrest, march, or assassination) ignite those tensions at a particular historical moment. Weighing how the trigger could not have produced the same scale of upheaval without the long-term conditions demonstrates Excellence-level causal evaluation.",
      markingGuidance: "Rubric self-check: Achieved = defines both types of cause; Merit = links them with a concrete historical example; Excellence = explicitly evaluates the interplay and relative weight of structural conditions vs trigger.",
      rubric: [
        "Clearly distinguished long-term structural causes from short-term triggers.",
        "Integrated concrete historical evidence (names, dates, or events).",
        "Evaluated how structural conditions and triggers interacted rather than listing them in isolation."
      ],
      commonErrors: "Listing causes chronologically without evaluating which were foundational versus immediate catalysts."
    },
    {
      id: "hist-l1-01",
      subject: "history",
      level: "L1",
      standard: "AS92026",
      topic: "Significance to Aotearoa NZ",
      difficulty: "Achieved",
      assessmentType: "External",
      type: "mcq",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "Which combination of criteria do historians in Aotearoa New Zealand commonly use to assess the historical significance of an event?",
      options: [
        "How many pages it fills in a textbook only.",
        "Importance at the time, depth and duration of consequences, resonance in collective memory, and relevance to people today.",
        "Whether it happened more than 200 years ago.",
        "Whether only one primary source survives."
      ],
      answerIndex: 1,
      hint: "Think about Counsell's 5Rs or NZ History significance criteria (remembered, resulted in change, resonant, remarkable, revealing).",
      workedSolution: "Historical significance evaluates immediate impact, lasting change across generations, and ongoing resonance for communities and Aotearoa New Zealand today.",
      markingGuidance: "Achieved: Recognises multi-dimensional criteria for historical significance.",
      commonErrors: "Assuming significance means only 'it happened a long time ago'."
    },

    // ======================= GEOGRAPHY =======================
    {
      id: "geo-l2-01",
      subject: "geography",
      level: "L2",
      standard: "AS91242",
      topic: "Development Indicators (GDP, HDI, GINI)",
      difficulty: "Merit",
      assessmentType: "External",
      type: "mcq",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "Why is the Human Development Index (HDI) considered a more balanced measure of development than GDP per capita alone?",
      options: [
        "HDI measures only total national military spending.",
        "HDI combines economic income (GNI per capita) with social wellbeing indicators (life expectancy and education years).",
        "HDI automatically eliminates all regional inequality inside a country.",
        "GDP per capita cannot be expressed in currency."
      ],
      answerIndex: 1,
      hint: "HDI is a composite index across three dimensions.",
      workedSolution: "While GDP per capita measures only average economic output, HDI integrates health (life expectancy), education (mean and expected years of schooling), and standard of living (GNI per capita). Note that HDI is still a national average and can mask internal regional gaps.",
      markingGuidance: "Merit: Explains the composite nature of HDI and its advantage over a single economic metric.",
      commonErrors: "Assuming HDI captures income inequality or subjective happiness (it still averages across the country)."
    },
    {
      id: "geo-l2-02",
      subject: "geography",
      level: "L2",
      standard: "AS91240",
      topic: "Interacting Natural Processes",
      difficulty: "Merit",
      assessmentType: "External",
      type: "mcq",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "In an AS91240 exam on a large natural environment (such as the Tongariro Volcanic Centre or Southern Alps), which strategy most reliably helps elevate an answer from Merit to Excellence?",
      options: [
        "Avoiding specific place names so the answer stays general.",
        "Integrating geographic concepts (processes, environments, change), annotated diagrams, and precise case-study measurements showing spatial and temporal variation.",
        "Listing ten unrelated facts without explaining processes.",
        "Drawing an unlabelled picture with no reference to it in the text."
      ],
      answerIndex: 1,
      hint: "Think about the three pillars of NCEA Geography Excellence: insight, concepts, and specific case-study detail.",
      workedSolution: "Excellence Geography responses weave specific measurements, place names, annotated visuals, and core geographic concepts directly into spatial and temporal process explanations.",
      markingGuidance: "Merit: Identifies the essential elements required for comprehensive geographic insight.",
      commonErrors: "Memorising generic definitions without anchoring them in specific places, heights, dates, or processes."
    },
    {
      id: "geo-l3-01",
      subject: "geography",
      level: "L3",
      standard: "AS91427",
      topic: "Spatial & Temporal Variations",
      difficulty: "Achieved",
      assessmentType: "External",
      type: "mcq",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "In Level 3 Geography, what does 'spatial variation' refer to when analysing a cultural process such as tourism development?",
      options: [
        "How visitor numbers change between winter and summer.",
        "How features, land uses, and impacts of the process differ across different locations within the environment (e.g. clustered core vs peripheral suburbs).",
        "How much money tourists spend on flights.",
        "The chronological timeline of hotel openings."
      ],
      answerIndex: 1,
      hint: "Spatial = space/location; Temporal = time.",
      workedSolution: "Spatial variation examines WHERE phenomena concentrate, disperse, or differ across a landscape, whereas temporal variation examines HOW they change over time.",
      markingGuidance: "Achieved: Correctly distinguishes spatial (where) from temporal (when).",
      commonErrors: "Writing a historical timeline when asked for spatial variation."
    },

    // ======================= ECONOMICS =======================
    {
      id: "econ-l2-01",
      subject: "economics",
      level: "L2",
      standard: "AS91222",
      topic: "CPI & Measuring Inflation",
      difficulty: "Achieved",
      assessmentType: "External",
      type: "numeric",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "The Consumer Price Index (CPI) rises from 1200 to 1254 over one year. Calculate the annual inflation rate (as a percentage, to 1 decimal place).",
      answer: 4.5,
      tolerance: 0.05,
      units: "%",
      hint: "Inflation (%) = ((CPI₂ - CPI₁) / CPI₁) × 100.",
      workedSolution: "((1254 - 1200) / 1200) × 100 = (54 / 1200) × 100 = 4.5%.",
      markingGuidance: "Achieved: Applies percentage change accurately using the starting CPI as base.",
      commonErrors: "Dividing by the new CPI (1254) instead of the original CPI (1200)."
    },
    {
      id: "econ-l2-02",
      subject: "economics",
      level: "L2",
      standard: "AS91222",
      topic: "Demand-Pull vs Cost-Push (AD/AS Model)",
      difficulty: "Merit",
      assessmentType: "External",
      type: "mcq",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "A sharp global surge in crude oil and freight costs increases production expenses across New Zealand firms. On the AD/AS model, what shift and outcome occurs?",
      options: [
        "AD shifts right; Price Level rises and Real GDP rises (demand-pull inflation).",
        "AS shifts left; Price Level rises and Real GDP falls (cost-push inflation).",
        "AS shifts right; Price Level falls and Real GDP rises.",
        "AD shifts left; Price Level falls and Real GDP falls."
      ],
      answerIndex: 1,
      hint: "Higher input/production costs reduce firms' profitability and willingness to supply at each price level.",
      workedSolution: "Higher production costs shift Aggregate Supply left (AS → AS₁), causing cost-push inflation: Price Level increases (PL → PL₁) while Real GDP falls (Y → Y₁).",
      markingGuidance: "Merit: Correctly identifies cost-push AS leftward shift and both macro outcomes (higher PL, lower Y).",
      commonErrors: "Shifting AD instead of AS for a firm production-cost shock."
    },
    {
      id: "econ-l2-03",
      subject: "economics",
      level: "L2",
      standard: "AS91223",
      topic: "Exchange Rates (FOREX Market)",
      difficulty: "Merit",
      assessmentType: "External",
      type: "mcq",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "If the New Zealand dollar ($NZ) appreciates against the US dollar, what is the immediate effect on NZ exporters priced in USD and NZ consumers buying imported electronics?",
      options: [
        "NZ exporters receive MORE NZD per unit sold; imported electronics become MORE expensive.",
        "NZ exporters receive LESS NZD per unit sold (or lose price competitiveness); imported electronics become CHEAPER in NZD.",
        "Both exporters and importers receive higher NZD profits.",
        "Exchange rate movements have no impact on trade volumes."
      ],
      answerIndex: 1,
      hint: "A stronger $NZ buys more foreign currency, making overseas goods cheaper in NZD and NZ goods pricier abroad.",
      workedSolution: "An appreciation makes NZ exports more expensive in foreign currency (or lowers NZD receipts when foreign revenue is converted home), hurting exporters, while lowering the NZD cost of imports for NZ consumers and firms.",
      markingGuidance: "Merit: Accurately traces opposite impacts of an appreciation on exporters vs importers.",
      commonErrors: "Assuming a 'stronger dollar' is automatically good for NZ exporters."
    },
    {
      id: "econ-l3-01",
      subject: "economics",
      level: "L3",
      standard: "AS91399",
      topic: "Allocative Efficiency & Deadweight Loss",
      difficulty: "Merit",
      assessmentType: "External",
      type: "numeric",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "A $4 per-unit indirect tax reduces equilibrium quantity sold in a market from 100 units to 70 units. Assuming linear supply and demand curves, calculate the Deadweight Loss (in dollars).",
      answer: 60,
      tolerance: 0.5,
      units: "$",
      hint: "DWL is a triangle with height = tax ($4) and base = reduction in quantity (100 - 70 = 30).",
      workedSolution: "DWL = ½ × ΔQ × tax = ½ × (100 - 70) × 4 = ½ × 30 × 4 = $60.",
      markingGuidance: "Merit: Uses exact triangle geometry ½ × base × height for deadweight loss.",
      commonErrors: "Calculating the rectangle 30 × 4 = $120 instead of a triangle, or using final quantity 70 instead of ΔQ = 30."
    },
    {
      id: "econ-l2-04",
      subject: "economics",
      level: "L2",
      standard: "AS91222",
      topic: "Impacts on Groups & RBNZ OCR Policy",
      difficulty: "Excellence",
      assessmentType: "External",
      type: "extended",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "Explain how an increase in the Reserve Bank's Official Cash Rate (OCR) works through BOTH domestic spending (C and I) and the exchange rate (X and M) to reduce inflationary pressure in New Zealand.",
      hint: "Trace OCR → interest rates → C & I → AD left, AND OCR → foreign capital inflow → $NZ appreciates → X falls, M rises → AD left + cheaper imported inputs (AS right).",
      workedSolution: "When the RBNZ raises the OCR, commercial banks raise mortgage and savings interest rates. Higher interest rates increase the return on saving and the cost of borrowing, so households cut discretionary Consumption (C) and firms cancel or delay capital Investment (I). Simultaneously, higher NZ interest rates attract overseas financial investors seeking better returns, increasing demand for $NZ and causing the $NZ to appreciate. A stronger $NZ makes NZ exports less competitive (X falls) and imports cheaper (M rises), reducing net exports (X - M). Together, lower C, I, and (X - M) shift Aggregate Demand left (AD → AD₁), easing demand-pull inflation (PL falls from PL to PL₁), while cheaper imported raw materials can also shift AS slightly right.",
      markingGuidance: "Rubric self-check: Achieved = links higher OCR to higher interest rates and lower spending; Merit = clearly explains C and I channels on AD/AS; Excellence = integrates BOTH domestic interest-rate channel AND exchange-rate (X - M) transmission channel coherently.",
      rubric: [
        "Linked OCR increase to higher commercial interest rates and reduced Consumption (C) and Investment (I).",
        "Linked higher interest rates to foreign capital inflow, $NZ appreciation, and lower Net Exports (X - M).",
        "Explicitly connected these shifts to AD shifting left and lower Price Level (PL → PL₁) on the AD/AS model."
      ],
      commonErrors: "Saying the RBNZ directly changes household tax rates (taxes are Fiscal Policy set by Government, not Monetary Policy)."
    },

    // ======================= ADDITIONAL NCEA SUBJECTS =======================
    {
      id: "acct-l2-01",
      subject: "accounting",
      level: "L2",
      standard: "AS91176",
      topic: "Balance Day Adjustments",
      difficulty: "Merit",
      assessmentType: "External",
      type: "mcq",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "On balance day, $650 of staff wages have been earned by employees but not yet paid. How does this accrual affect the financial statements?",
      options: [
        "Increases Wages expense by $650 and creates a Current Asset (Prepayment) of $650.",
        "Increases Wages expense by $650 and creates a Current Liability (Accrued Expenses) of $650.",
        "Decreases Wages expense by $650 and increases Bank by $650.",
        "Has no effect until cash is paid next month."
      ],
      answerIndex: 1,
      hint: "Under accrual accounting, unpaid expenses incurred before balance day are owed by the business (a liability).",
      workedSolution: "Wages earned during the period must be recognised as an expense (+$650 in the Income Statement), and because they remain unpaid on balance day, they are recorded as Accrued Expenses (+$650 Current Liability in the Statement of Financial Position).",
      markingGuidance: "Merit: Correctly identifies both Income Statement and Statement of Financial Position impacts of an accrual.",
      commonErrors: "Confusing Accrued Expenses (Current Liability) with Prepayments (Current Asset)."
    },
    {
      id: "dtec-l2-01",
      subject: "digital-technologies",
      level: "L2",
      standard: "AS91898",
      topic: "Algorithms & Searching/Sorting",
      difficulty: "Merit",
      assessmentType: "External",
      type: "mcq",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "Why is Binary Search dramatically faster than Linear Search on a sorted list of 1,000,000 items?",
      options: [
        "Binary Search checks items randomly until it gets lucky.",
        "Binary Search halves the remaining search space on every comparison (at most ~20 checks for 1,000,000 items), whereas Linear Search may check all 1,000,000 items.",
        "Binary Search works on unsorted lists without needing any comparisons.",
        "Linear Search only works on numbers while Binary Search works on text."
      ],
      answerIndex: 1,
      hint: "Think about log₂(1,000,000) vs 1,000,000.",
      workedSolution: "Because 2²⁰ = 1,048,576, halving a sorted array of 1,000,000 elements takes at most 20 comparisons (O(log n)), compared to up to 1,000,000 comparisons for Linear Search (O(n)). The trade-off is that Binary Search requires the data to be sorted first.",
      markingGuidance: "Merit/Excellence: Quantifies logarithmic vs linear growth and notes the sorted-data prerequisite.",
      commonErrors: "Forgetting that Binary Search only works when the list is already sorted."
    },
    {
      id: "ess-l2-01",
      subject: "earth-space-science",
      level: "L2",
      standard: "AS91191",
      topic: "Volcanism (Taupō / Auckland)",
      difficulty: "Merit",
      assessmentType: "External",
      type: "mcq",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "Why are rhyolitic eruptions in the Taupō Volcanic Zone far more explosive than basaltic eruptions in the Auckland Volcanic Field?",
      options: [
        "Rhyolitic magma has very low silica content and lets gases escape freely.",
        "Rhyolitic magma has high silica content, making it highly viscous so dissolved gases are trapped under immense pressure until explosive fragmentation occurs.",
        "Basaltic magma is colder and more viscous than rhyolite.",
        "Auckland sits directly on a deep oceanic subduction trench."
      ],
      answerIndex: 1,
      hint: "Link silica content -> viscosity -> gas trapping -> pressure build-up.",
      workedSolution: "High-silica rhyolite magma has strong silica chains that create very high viscosity, trapping volcanic gases (water vapour, CO₂, SO₂) until pressure violently shatters the magma into ash and pyroclastic flows. Low-silica basalt is runny, letting gases escape more gently.",
      markingGuidance: "Merit: Connects magma composition (silica) to viscosity, gas pressure, and eruption style.",
      commonErrors: "Reversing basalt (low silica, runny) and rhyolite (high silica, viscous/explosive)."
    },
    {
      id: "bus-l2-01",
      subject: "business-studies",
      level: "L2",
      standard: "AS90843",
      topic: "Organisational Structure",
      difficulty: "Achieved",
      assessmentType: "External",
      type: "mcq",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "What is a key advantage of a flat organisational structure compared with a tall hierarchical structure?",
      options: [
        "Every manager has a very narrow span of control with many layers of approval.",
        "Communication flows faster between leadership and frontline staff with lower management overhead and greater employee autonomy.",
        "Employees never need to communicate with customers.",
        "It eliminates the need for any managers in large businesses."
      ],
      answerIndex: 1,
      hint: "Flat structures have fewer management layers and wider spans of control.",
      workedSolution: "Fewer layers shorten the chain of command, speeding up decision-making and communication while empowering employees, though managers may face heavier workloads from a wider span of control.",
      markingGuidance: "Achieved/Merit: Links fewer layers cleanly to faster communication and empowerment.",
      commonErrors: "Confusing a narrow span of control (tall) with a wide span of control (flat)."
    },
    {
      id: "hlth-l2-01",
      subject: "health",
      level: "L2",
      standard: "AS91235",
      topic: "Te Whare Tapa Whā / Hauora",
      difficulty: "Merit",
      assessmentType: "External",
      type: "mcq",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "In the socio-ecological perspective used in NCEA Health, why must strategies address personal, interpersonal, AND societal levels?",
      options: [
        "Because only individual willpower matters for long-term wellbeing.",
        "Because individual health choices are constantly shaped by peer/whānau relationships and wider policies, environments, and social norms.",
        "Because societal laws have no effect on teenagers.",
        "Because hauora only measures physical fitness."
      ],
      answerIndex: 1,
      hint: "Think about how the three layers reinforce each other.",
      workedSolution: "Addressing only the personal level leaves harmful peer norms or unsafe environments unchanged. Sustainable health promotion aligns supportive policies/environments (societal), whānau/peer support (interpersonal), and personal skills.",
      markingGuidance: "Merit/Excellence: Demonstrates interconnectedness across all three socio-ecological layers.",
      commonErrors: "Proposing purely individual advice ('just say no') without interpersonal or societal strategies."
    },
    {
      id: "caa-l1-01",
      subject: "literacy-numeracy",
      level: "L1",
      standard: "US32406",
      topic: "Percentages, Ratios & Budgets",
      difficulty: "Achieved",
      assessmentType: "External",
      type: "numeric",
      source: "Study.Hub Practice",
      year: "2025",
      prompt: "A jacket normally costs $120 in a New Zealand store and is discounted by 25% in a sale. What is the sale price in dollars?",
      answer: 90,
      tolerance: 0.01,
      units: "$",
      hint: "Find 25% of $120 ($30) and subtract it from $120, or multiply $120 × 0.75.",
      workedSolution: "25% of $120 = 0.25 × 120 = $30 discount. Sale price = $120 - $30 = $90.",
      markingGuidance: "Achieved: Calculates a percentage discount accurately in a real-world NZ budget context.",
      commonErrors: "Stopping at the discount amount ($30) instead of subtracting to find the sale price ($90)."
    }
  ];

  const TECHNIQUE_GUIDES = [
    {
      id: "tech-math",
      title: "Mathematics Problem-Solving & Proof",
      subjects: ["Mathematics"],
      badge: "STEM Strategy",
      summary: "How to earn full method marks and unpack unfamiliar Excellence algebra or calculus problems.",
      steps: [
        "Decode the prompt: underline every number, unit, constraint, and what exact variable is requested.",
        "Translate words into an equation or sketch a diagram before touching your calculator.",
        "Show every algebraic rearrangement line cleanly: NZQA awards grade evidence for valid method even if a final arithmetic slip happens.",
        "Interpret your mathematical solution back into context: check units, reject impossible negative lengths or invalid log arguments, and justify maxima/minima."
      ],
      comparison: {
        achieved: "Differentiates A(x) = 80x - 2x² to get A'(x) = 80 - 4x.",
        merit: "Sets A'(x) = 0 to solve x = 20 m and computes A(20) = 800 m².",
        excellence: "Also proves x = 20 is a maximum using A''(x) = -4 < 0 and states exact enclosure dimensions (20 m × 40 m) with units."
      }
    },
    {
      id: "tech-science",
      title: "Scientific Explanations (Link, Explain, Justify)",
      subjects: ["Biology", "Chemistry", "Physics"],
      badge: "Science Craft",
      summary: "Turning short textbook facts into cohesive Excellence cause-and-effect paragraphs.",
      steps: [
        "Name the exact microscopic or physical entity involved (ions vs delocalised electrons, homologous chromosomes, regions of negative charge, net force).",
        "State the governing rule, equation, or biological mechanism explicitly.",
        "Build an unbroken causal chain from micro-level cause to macro-level observation.",
        "When comparing two cases (e.g. NH₃ vs BF₃, or frameshift vs substitution), explicitly discuss BOTH cases using comparative connectives ('whereas', 'in contrast')."
      ],
      comparison: {
        achieved: "NH₃ is polar and BF₃ is non-polar.",
        merit: "BF₃ is trigonal planar so dipoles cancel; NH₃ is trigonal pyramidal so dipoles do not cancel.",
        excellence: "Identifies electronegativity difference creating polar bonds in both, links electron regions (3 vs 4 with 1 lone pair) to 3D symmetry, and concludes exact dipole cancellation vs net molecular dipole."
      }
    },
    {
      id: "tech-graphs",
      title: "Graph & Data Interpretation",
      subjects: ["Mathematics", "Biology", "Physics", "Economics", "Geography"],
      badge: "Data Literacy",
      summary: "Extracting full credit from scatterplots, Normal curves, motion graphs, and AD/AS diagrams.",
      steps: [
        "Read both axis labels AND units first (e.g. Velocity vs Time has acceleration as gradient and distance as area!).",
        "Quote exact numerical coordinates, medians, IQRs, or percentage shifts with units directly in your sentence.",
        "State direction, strength, and exceptions (outliers or turning points) in context.",
        "For Excellence, evaluate model limits, sample size, or underlying mechanisms causing the pattern."
      ],
      comparison: {
        achieved: "The line goes up as time increases.",
        merit: "Between 0 s and 4 s, velocity increases linearly from 0 to 12 m s⁻¹, showing constant acceleration of 3.0 m s⁻².",
        excellence: "Calculates both constant acceleration (3.0 m s⁻²) and displacement via area under graph (24 m), linking constant gradient to constant net force via Fnet = ma."
      }
    },
    {
      id: "tech-extended",
      title: "Extended Written Answers (PEEL / SEXY)",
      subjects: ["English", "History", "Geography"],
      badge: "Essay Writing",
      summary: "Structuring analytical paragraphs so every sentence pushes your argument forward.",
      steps: [
        "Point / Claim: Open with a sharp analytical claim answering the exact exam question (never a plot summary!).",
        "Evidence: Embed short, precise quotes, dates, or case-study statistics seamlessly inside your prose.",
        "Explain / Analyse: Unpack HOW language, film craft, or causal processes create meaning or change.",
        "Link / Beyond the Text: Connect back to the prompt and evaluate authorial purpose, human nature, or wider society."
      ],
      comparison: {
        achieved: "The director uses dark lighting when the character is alone in the room.",
        merit: "Low-key chiaroscuro lighting casts heavy shadows across the protagonist's face, highlighting their growing guilt and isolation.",
        excellence: "Combining low-key chiaroscuro lighting with tight claustrophobic framing, the director visually traps the protagonist inside their own secrecy, exposing how unchecked ambition corrodes moral integrity."
      }
    },
    {
      id: "tech-sources",
      title: "Historical Source Analysis & Cross-Referencing",
      subjects: ["History"],
      badge: "Source Skills",
      summary: "Evaluating reliability, perspective, and usefulness without falling into the 'biased = bad' trap.",
      steps: [
        "Read the provenance (who created it, when, what format, intended audience) BEFORE reading the excerpt.",
        "Quote brief, revealing phrases or visual details from the source directly.",
        "Weigh Reliability (factual accuracy/limits) separately from Usefulness (what attitudes, ideology, or experiences it reveals).",
        "Cross-reference at least two sources explicitly: identify corroboration, contradiction, and whose perspective is missing."
      ],
      comparison: {
        achieved: "Source A says workers were unhappy and it is biased because a union leader wrote it.",
        merit: "Written by a union leader during the 1913 strike, Source A reflects strong pro-worker bias, limiting its neutrality while revealing strikers' grievances.",
        excellence: "Cross-referencing Source A with Source C (government newspaper) exposes polarised class rhetoric, while highlighting the absence of rural or Māori voices in the archive."
      }
    },
    {
      id: "tech-essay-plan",
      title: "5-Minute Exam Essay Planning",
      subjects: ["English", "History", "Geography", "Economics"],
      badge: "Exam Technique",
      summary: "Why spending 5 to 7 minutes planning prevents mid-essay drift and boosts Excellence rates.",
      steps: [
        "Circle EVERY command verb and constraint word in the prompt ('Analyse', 'Compare', 'Evaluate', 'To what extent').",
        "Draft a 1-sentence thesis that explicitly answers ALL parts of the prompt.",
        "Map 3 to 4 body paragraphs with 1 core argument + 2 concrete pieces of evidence per paragraph.",
        "Reserve the final 4 minutes to proofread topic sentences and ensure your conclusion synthesises rather than repeats."
      ],
      comparison: {
        achieved: "Starts writing immediately and drifts into retelling the whole topic chronologically.",
        merit: "Uses a quick bullet outline so every paragraph links clearly back to the prompt.",
        excellence: "Plans a deliberate line of progression across paragraphs (e.g. short-term → structural → long-term legacy) with balanced evidence."
      }
    },
    {
      id: "tech-eval",
      title: "Economic Evaluation & Justification",
      subjects: ["Economics", "Geography"],
      badge: "Evaluation",
      summary: "Weighing trade-offs, models, and competing stakeholder impacts for Excellence.",
      steps: [
        "Draw and label your economic model cleanly first (axes, initial equilibrium, shift arrows, new equilibrium).",
        "Reference exact graph labels (e.g. PL → PL₁, Y → Y₁, shaded DWL area) directly inside your prose.",
        "Trace multi-step flow-on effects explicitly rather than jumping straight to conclusions.",
        "Weigh trade-offs: identify winners vs losers, short-run vs long-run effects, and equity vs efficiency."
      ],
      comparison: {
        achieved: "Raising the OCR lowers inflation because interest rates go up.",
        merit: "Higher OCR increases borrowing costs, lowering C and I so AD shifts left (AD → AD₁) and PL falls (PL → PL₁).",
        excellence: "Links domestic (C, I) and exchange-rate (X - M) channels to AD/AS shifts, while evaluating the short-run trade-off of slower GDP growth (Y → Y₁) and higher unemployment."
      }
    }
  ];

  const BASE_STRANDS = {
    "math-l1-01": "Algebra",
    "math-l1-02": "Geometry & Number",
    "math-l2-01": "Algebra",
    "math-l2-02": "Algebra",
    "math-l2-03": "Algebra",
    "math-l2-04": "Calculus",
    "math-l2-05": "Calculus",
    "math-l2-06": "Statistics & Probability",
    "math-l2-07": "Statistics & Probability",
    "math-l3-01": "Calculus",
    "math-l3-02": "Calculus",
    "math-l3-03": "Statistics & Probability",
    "math-schol-01": "Calculus",
    "bio-l1-01": "Genetics & Meiosis",
    "bio-l2-01": "Genetics & Meiosis",
    "bio-l2-02": "Speciation & Evolution",
    "bio-l2-03": "Gene Expression & Mutations",
    "bio-l3-01": "Speciation & Evolution",
    "chem-l1-01": "Bonding & Structure",
    "chem-l2-01": "Bonding & Structure",
    "chem-l2-02": "Thermochemistry & Periodic Trends",
    "chem-l2-03": "Organic Chemistry",
    "chem-l2-04": "Chemical Reactivity & pH",
    "chem-l3-01": "Thermochemistry & Periodic Trends",
    "phys-l1-01": "Mechanics & Motion",
    "phys-l2-01": "Waves & Optics",
    "phys-l2-02": "Mechanics & Motion",
    "phys-l2-03": "Mechanics & Motion",
    "phys-l3-01": "Rotational & SHM",
    "eng-l1-01": "Unfamiliar Close Reading",
    "eng-l2-01": "Written Texts",
    "eng-l2-02": "Visual & Film Texts",
    "eng-l2-03": "Unfamiliar Close Reading",
    "hist-l2-01": "Source Analysis",
    "hist-l2-02": "Causes & Consequences",
    "hist-l1-01": "Aotearoa NZ Contexts",
    "geo-l2-01": "Development Differences",
    "geo-l2-02": "Natural Environments",
    "geo-l3-01": "Cultural Processes",
    "econ-l2-01": "Inflation & AD/AS",
    "econ-l2-02": "Inflation & AD/AS",
    "econ-l2-03": "International Trade & FOREX",
    "econ-l3-01": "Market Efficiency & Micro",
    "econ-l2-04": "Macro Policy & Interdependence",
    "acct-l2-01": "Financial Statements",
    "dtec-l2-01": "Computer Science",
    "ess-l2-01": "Geological Processes",
    "bus-l2-01": "Business Operations",
    "hlth-l2-01": "Wellbeing & Hauora",
    "caa-l1-01": "Numeracy Co-Requisite"
  };

  QUESTIONS.forEach((q) => {
    if (!q.strand) q.strand = BASE_STRANDS[q.id] || q.topic || "General";
  });

  const ALL_QUESTIONS = QUESTIONS.concat(
    Array.isArray(window.STUDYHUB_QUESTIONS_STEM) ? window.STUDYHUB_QUESTIONS_STEM : [],
    Array.isArray(window.STUDYHUB_QUESTIONS_HUMANITIES) ? window.STUDYHUB_QUESTIONS_HUMANITIES : []
  );

  const SUBJECT_GUIDES = window.STUDYHUB_SUBJECT_GUIDES || {};

  window.STUDYHUB_QUESTIONS = {
    items: ALL_QUESTIONS,
    techniques: TECHNIQUE_GUIDES,
    subjectGuides: SUBJECT_GUIDES,
    getByStandard(code) {
      return ALL_QUESTIONS.filter((q) => q.standard === code);
    },
    getBySubject(subjectId) {
      return ALL_QUESTIONS.filter((q) => q.subject === subjectId);
    },
    getByStrand(subjectId, strand) {
      return ALL_QUESTIONS.filter((q) => q.subject === subjectId && q.strand === strand);
    },
    getStrandsForSubject(subjectId) {
      if (SUBJECT_GUIDES[subjectId] && Array.isArray(SUBJECT_GUIDES[subjectId].strands)) {
        const present = new Set(ALL_QUESTIONS.filter((q) => q.subject === subjectId).map((q) => q.strand));
        const ordered = SUBJECT_GUIDES[subjectId].strands.filter((s) => present.has(s));
        present.forEach((s) => {
          if (!ordered.includes(s)) ordered.push(s);
        });
        return ordered;
      }
      return Array.from(new Set(ALL_QUESTIONS.filter((q) => q.subject === subjectId).map((q) => q.strand).filter(Boolean)));
    },
    getGuideForSubject(subjectId) {
      return SUBJECT_GUIDES[subjectId] || null;
    },
    getById(id) {
      return ALL_QUESTIONS.find((q) => q.id === id) || null;
    }
  };
})();
