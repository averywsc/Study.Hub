/* ==========================================================================
   Study.Hub Complete NCEA Curriculum Database
   Covers NCEA Level 1 (2024+ current & historical legacy), Level 2, Level 3,
   and NZ Scholarship across core subjects, plus automatic indexing of all
   official Western Springs College / Ngā Puna o Waiōrea course book standards.
   ========================================================================== */

(function () {
  "use strict";

  const EXTRA_META = window.STUDYHUB_ALL_SUBJECTS || null;

  const SUBJECTS = EXTRA_META && EXTRA_META.subjects
    ? EXTRA_META.subjects
    : [
        { id: "math", name: "Mathematics", code: "MATH", page: "math.html", accentClass: "border-math", group: "Mathematics & Statistics", layoutType: "stem", levels: ["L1", "L2", "L3", "Scholarship"], summary: "Algebra, calculus, probability, and statistical inference." },
        { id: "english", name: "English", code: "ENGL", page: "english.html", accentClass: "border-lit", group: "English & Literacy", layoutType: "essay", levels: ["L1", "L2", "L3", "Scholarship"], summary: "Studied texts, unfamiliar text close reading, and crafted writing." },
        { id: "biology", name: "Biology", code: "BIOL", page: "biology.html", accentClass: "border-bio", group: "Sciences", layoutType: "science", levels: ["L1", "L2", "L3", "Scholarship"], summary: "Genetics, gene expression, cellular processes, and speciation." },
        { id: "chemistry", name: "Chemistry", code: "CHEM", page: "chemistry.html", accentClass: "border-chem", group: "Sciences", layoutType: "science", levels: ["L1", "L2", "L3", "Scholarship"], summary: "Bonding, organic chemistry, reactivity, and thermochemistry." },
        { id: "physics", name: "Physics", code: "PHYS", page: "physics.html", accentClass: "border-physics", group: "Sciences", layoutType: "stem", levels: ["L1", "L2", "L3", "Scholarship"], summary: "Mechanics, waves, electricity, and rotational systems." },
        { id: "history", name: "History", code: "HIST", page: "history.html", accentClass: "border-history", group: "Social Sciences & Commerce", layoutType: "humanities", levels: ["L1", "L2", "L3", "Scholarship"], summary: "Historical sources, causes and consequences, and Aotearoa contexts." },
        { id: "geography", name: "Geography", code: "GEOG", page: "geography.html", accentClass: "border-geo", group: "Social Sciences & Commerce", layoutType: "humanities", levels: ["L1", "L2", "L3", "Scholarship"], summary: "Natural environments, cultural processes, and development." },
        { id: "economics", name: "Economics", code: "ECON", page: "economics.html", accentClass: "border-econ", group: "Social Sciences & Commerce", layoutType: "economics", levels: ["L1", "L2", "L3", "Scholarship"], summary: "Inflation, international trade, and market efficiency." }
      ];

  // Helper for clean official NZQA search URL for any standard number
  function nzqaSearchUrl(code) {
    const digits = String(code).replace(/[^0-9]/g, "");
    return "https://www.nzqa.govt.nz/ncea/assessment/search.do?query=" + encodeURIComponent(digits || code) + "&view=all&level=01";
  }

  function nzqaStandardSearchUrl(code, level) {
    const digits = String(code).replace(/[^0-9]/g, "");
    const lvlMap = { L1: "01", L2: "02", L3: "03", Scholarship: "04" };
    return "https://www.nzqa.govt.nz/ncea/assessment/search.do?query=" + encodeURIComponent(digits || code) + "&view=all&level=" + (lvlMap[level] || "01");
  }

  const CORE_STANDARDS = [
    // =========================================================================
    // MATHEMATICS (L1 Current, L1 Historical, L2, L3, Scholarship)
    // =========================================================================
    {
      code: "AS91947",
      title: "Demonstrate mathematical reasoning",
      level: "L1",
      subject: "math",
      assessmentType: "External",
      credits: 5,
      assessmentYear: "2024 to Current",
      status: "current",
      topics: ["Number & Ratios", "Algebraic Manipulation", "Linear & Quadratic Graphs", "Geometric Reasoning"],
      overview: "Assesses your ability to select and apply mathematical reasoning across number, algebra, geometry, and measurement in unfamiliar multi-step problems under exam conditions.",
      whatAssessmentInvolves: "Written or digital external examination with multi-part contextual problems requiring clear algebraic working, relational thinking, and logical justification.",
      objectives: [
        "Manipulate algebraic expressions, expand, factorise, and solve linear and quadratic equations.",
        "Interpret and connect equations, tables, and graphs of linear, quadratic, and exponential relationships.",
        "Apply Pythagoras, right-angled trigonometry, angle properties, and scale factors with geometric reasons."
      ],
      requiredKnowledge: ["Fraction and percentage fluency", "Order of operations and index notation", "Basic coordinate geometry and angle rules"],
      formulas: [
        { name: "Linear Equation", expr: "y = mx + c", note: "m is gradient (rise / run), c is y-intercept" },
        { name: "Pythagoras Theorem", expr: "a² + b² = c²", note: "c is the hypotenuse of a right-angled triangle" },
        { name: "Trigonometric Ratios", expr: "sin θ = O/H,  cos θ = A/H,  tan θ = O/A", note: "Right-angled triangles only" },
        { name: "Difference of Two Squares", expr: "a² - b² = (a - b)(a + b)", note: "Key factorising pattern" }
      ],
      terminology: [
        { term: "Gradient", def: "Rate of change of y with respect to x; vertical change divided by horizontal change." },
        { term: "Factorise", def: "Rewrite a sum or difference of terms as a product of factors." },
        { term: "Generalise", def: "Express a mathematical rule using algebra so it holds for any valid input value." }
      ],
      diagramType: "quadratic-graph",
      learnSections: [
        {
          id: "l1-alg",
          title: "Algebraic Manipulation and Solving Equations",
          summary: "Expanding, factorising, rearranging formulas, and solving linear or quadratic equations accurately.",
          content: "In AS91947, showing each line of algebraic working is essential because NZQA awards credit for valid mathematical reasoning even when a minor arithmetic slip happens later. Always simplify inside brackets first, check signs carefully when expanding negatives, and verify quadratic solutions by substituting back into the original equation.",
          keyPoints: [
            "Factorise quadratics x² + bx + c by finding two integers that multiply to c and add to b.",
            "For equations set equal to zero, (x - p)(x - q) = 0 gives x = p or x = q by the null factor law.",
            "Keep equations balanced by applying the same inverse operation to both sides."
          ]
        },
        {
          id: "l1-rel",
          title: "Connecting Tables, Rules, and Graphs",
          summary: "Moving smoothly between visual patterns, algebraic rules, and coordinate graphs.",
          content: "First differences between consecutive y-values are constant for linear rules (y = mx + c). Second differences are constant for quadratic rules (y = ax² + bx + c), where 2a equals the constant second difference. Exponential relationships multiply by a constant ratio each step.",
          keyPoints: [
            "Constant first difference indicates a linear model with gradient equal to that difference.",
            "Constant second difference indicates a quadratic model; half the second difference gives the coefficient of x².",
            "Always interpret intercepts and intersection points back in the real-world context of the problem."
          ]
        },
        {
          id: "l1-geo",
          title: "Geometric Reasoning and Trigonometry",
          summary: "Using angle properties, similar shapes, Pythagoras, and SOHCAHTOA with explicit reasons.",
          content: "Merit and Excellence questions combine multiple geometric steps into a single diagram. State each geometric reason briefly beside your step (for example, angles on a straight line sum to 180 degrees, alternate angles on parallel lines are equal) so the marker can follow your chain of deduction.",
          keyPoints: [
            "Label Opposite, Adjacent, and Hypotenuse relative to the target angle before picking sin, cos, or tan.",
            "Keep full calculator precision during intermediate steps and round only your final answer appropriately."
          ]
        }
      ],
      workedExamples: [
        {
          title: "Solving a Contextual Quadratic Area Problem",
          difficulty: "Merit",
          problem: "A rectangular garden bed is 4 m longer than it is wide. Its total area is 60 m². Find the width of the garden bed.",
          steps: [
            { step: "Define a variable: Let w be the width (m). Then length = w + 4.", why: "Translating words into algebra lets you form a single solvable equation." },
            { step: "Form the area equation: w(w + 4) = 60, which expands to w² + 4w - 60 = 0.", why: "Setting a quadratic equal to 0 prepares it for factorising via the null factor law." },
            { step: "Factorise: (w + 10)(w - 6) = 0, giving w = -10 or w = 6.", why: "10 and -6 multiply to -60 and add to +4." },
            { step: "Interpret in context: Since width must be positive, w = 6 m (and length = 10 m).", why: "Rejecting impossible negative lengths is required for full Merit/Excellence credit." }
          ],
          alternative: "You could also complete the square: (w + 2)² = 64, giving w + 2 = 8, so w = 6 m.",
          commonError: "Stopping at w = -10 and w = 6 without rejecting the negative root in context."
        }
      ],
      commonMistakes: [
        "Expanding (x + 3)² as x² + 9 instead of x² + 6x + 9.",
        "Rounding intermediate trigonometric calculations too early, causing final answers to drift.",
        "Leaving algebraic solutions abstract without stating units or answering what the question asked."
      ],
      ameCriteria: {
        achieved: "Select and apply mathematical methods accurately in straightforward problems.",
        merit: "Connect concepts across steps with relational thinking and clear logical chains.",
        excellence: "Generalise results, construct algebraic proofs, or evaluate models in unfamiliar contexts."
      },
      examTips: [
        "Write down the formula or geometric reason before substituting numbers.",
        "Check if your answer is physically sensible (positive lengths, realistic percentages).",
        "If stuck on a general Excellence proof, test 2 or 3 concrete numbers first to spot the algebraic pattern."
      ],
      nzqaYears: []
    },
    {
      code: "AS91944",
      title: "Explore data using a statistical enquiry process",
      level: "L1",
      subject: "math",
      assessmentType: "Internal",
      credits: 5,
      assessmentYear: "2024 to Current",
      status: "current",
      topics: ["PPDAC Enquiry Cycle", "Multivariate Comparison", "Bivariate Scatterplots", "Statistical Features"],
      overview: "Guides you through posing an investigative question, visualising real datasets (such as using NZGrapher), describing distribution features in context, and making a supported conclusion.",
      whatAssessmentInvolves: "Internal statistical investigation report using real multivariate or bivariate data, supported by computer-generated displays and contextual interpretation.",
      objectives: [
        "Pose a clear investigative question specifying variable, group(s), and population.",
        "Describe centre, spread, shape, clusters, and unusual values with numeric evidence and units.",
        "Reflect on sampling variation, data sources, and limitations of the investigation."
      ],
      requiredKnowledge: ["Median, mean, interquartile range (IQR), range", "Reading dot plots, box plots, and scatterplots"],
      formulas: [
        { name: "Interquartile Range", expr: "IQR = UQ - LQ", note: "Measures spread of the middle 50% of data" },
        { name: "Overall Visual Spread", expr: "OVS = max(UQ) - min(LQ)", note: "Used when comparing median shift visually" }
      ],
      terminology: [
        { term: "PPDAC Cycle", def: "Problem, Plan, Data, Analysis, Conclusion framework for statistical enquiries." },
        { term: "Sampling Variation", def: "The natural variation between different random samples taken from the same population." }
      ],
      learnSections: [
        {
          id: "l1-ppdac",
          title: "Structuring a High-Grade PPDAC Report",
          summary: "Moving from basic plot descriptions to contextual Merit and Excellence insight.",
          content: "Every statistical statement must include three elements: the feature (e.g. median or IQR), the exact numeric value with units, and the real-world variable and groups being compared. Use NZGrapher to produce clean dot and box plots.",
          keyPoints: [
            "Always link statistical observations back to the real context rather than reciting numbers alone.",
            "For Excellence, integrate external contextual knowledge, discuss confounding variables, and reflect on how the data was collected."
          ]
        }
      ],
      workedExamples: [
        {
          title: "Writing a Contextual Median Comparison",
          difficulty: "Merit",
          problem: "Group A (morning athletes) has median reaction time 0.24 s (IQR 0.04 s). Group B (evening athletes) has median 0.29 s (IQR 0.07 s). Write a Merit-level analysis sentence.",
          steps: [
            { step: "Compare centres with numbers and units: The median reaction time for morning athletes (0.24 s) is 0.05 s faster than for evening athletes (0.29 s).", why: "Quantifies the exact shift in context." },
            { step: "Compare spread: Morning athletes also show more consistent times (IQR 0.04 s vs 0.07 s).", why: "Connects IQR directly to consistency in context." }
          ],
          commonError: "Saying 'Group A is smaller than Group B' without naming the variable (reaction time) or giving units."
        }
      ],
      commonMistakes: [
        "Claiming causation from observational data instead of correlation or association.",
        "Forgetting to specify the population in the investigative question and final conclusion."
      ],
      ameCriteria: {
        achieved: "Follow the statistical enquiry process and describe key graph features with values.",
        merit: "Justify findings by linking multiple features and context clearly.",
        excellence: "Evaluate findings deeply, discussing sampling variation, bias, limitations, and wider context."
      },
      examTips: ["Check every paragraph for Variable + Group + Statistic + Units + Context."],
      nzqaYears: []
    },
    {
      code: "AS91027",
      title: "Apply algebraic procedures in solving problems (MCAT)",
      level: "L1",
      subject: "math",
      assessmentType: "External",
      credits: 4,
      assessmentYear: "2011 to 2023 (Replaced by AS91947)",
      status: "historical",
      replacedBy: "AS91947",
      topics: ["Algebraic Manipulation", "Quadratics", "Exponents", "Simultaneous Equations"],
      overview: "Historical Level 1 Algebra external standard (commonly known as MCAT). Replaced in 2024 by AS91947 Demonstrate mathematical reasoning, though past MCAT papers remain excellent algebra drills.",
      whatAssessmentInvolves: "Legacy non-calculator algebraic examination. No longer assessed for NCEA credits, archived here for historical reference and skill practice.",
      objectives: ["Factorise and expand algebraic expressions without a calculator.", "Solve linear, quadratic, and exponential equations."],
      requiredKnowledge: ["Basic number operations and algebraic laws"],
      formulas: [{ name: "Index Law", expr: "a^m × a^n = a^(m+n)", note: "Multiply powers with the same base by adding exponents" }],
      terminology: [{ term: "Historical Standard", def: "An expired NZQA standard no longer assessed, kept clearly marked so students do not confuse it with current standards." }],
      learnSections: [
        {
          id: "hist-mcat",
          title: "Why This Historical Standard Is Still Useful",
          summary: "Understanding the transition from AS91027 to AS91947.",
          content: "Although AS91027 expired at the end of 2023 and was replaced by AS91947, its past papers are superb practice for pure algebraic manipulation needed in both Level 1 AS91947 and Level 2 AS91261.",
          keyPoints: ["Do not use AS91027 for current credit planning.", "Use its problems strictly for extra algebra fluency practice."]
        }
      ],
      workedExamples: [],
      commonMistakes: ["Mistaking this expired standard for a current Level 1 assessment."],
      ameCriteria: { achieved: "Historical standard (expired 2023).", merit: "Replaced by AS91947.", excellence: "See AS91947 for current Level 1 requirements." },
      examTips: ["Switch to AS91947 for current Level 1 external exam preparation."],
      nzqaYears: []
    },
    {
      code: "AS91261",
      title: "Apply algebraic methods in solving problems",
      level: "L2",
      subject: "math",
      assessmentType: "External",
      credits: 4,
      assessmentYear: "Current",
      status: "current",
      topics: ["Indices & Fractional Powers", "Logarithms", "Quadratics & Discriminant", "Rational Expressions"],
      overview: "Core NCEA Level 2 Mathematics external covering manipulation of algebraic fractions, exponents, logarithms, quadratic equations, and the discriminant in abstract and contextual problems.",
      whatAssessmentInvolves: "External written exam (part of the 3-hour Level 2 Maths exam session). Three multi-part questions graded N0 to E8, using a scientific or graphics calculator (non-CAS).",
      objectives: [
        "Simplify expressions involving negative and fractional indices and algebraic fractions.",
        "Solve exponential and logarithmic equations using log laws.",
        "Use the quadratic formula and discriminant (b² - 4ac) to analyse the nature of roots."
      ],
      requiredKnowledge: ["Factorising quadratics (including a ≠ 1)", "Rearranging formulas", "Basic index laws"],
      formulas: [
        { name: "Quadratic Formula", expr: "x = (-b ± √(b² - 4ac)) / (2a)", note: "Solves ax² + bx + c = 0" },
        { name: "Discriminant", expr: "Δ = b² - 4ac", note: "Δ > 0: 2 real roots; Δ = 0: 1 repeated root; Δ < 0: no real roots" },
        { name: "Logarithm Equivalence", expr: "y = b^x  ⇔  x = log_b(y)", note: "Fundamental bridge between exponents and logs" },
        { name: "Log Power Rule", expr: "log(a^n) = n · log(a)", note: "Essential for solving unknown exponents" }
      ],
      terminology: [
        { term: "Discriminant (Δ)", def: "The expression b² - 4ac inside the quadratic formula, determining how many real solutions a quadratic equation has." },
        { term: "Extraneous Solution", def: "An algebraic result (such as taking log of a negative number or dividing by zero) that is invalid in the original equation and must be rejected." }
      ],
      diagramType: "quadratic-graph",
      learnSections: [
        {
          id: "l2-indices",
          title: "Fractional & Negative Indices and Rational Expressions",
          summary: "Converting roots to powers and simplifying algebraic fractions cleanly.",
          content: "Rewrite every root using fractional powers before applying index laws: √x = x^(1/2) and ∛(x²) = x^(2/3). A negative exponent takes the reciprocal: a^(-n) = 1 / a^n. When simplifying algebraic fractions, factorise numerator and denominator completely before cancelling common factors (never cancel individual terms inside a sum).",
          keyPoints: [
            "(a^m)^n = a^(mn), and (ab)^n = a^n b^n.",
            "Remember the power applies to numeric coefficients too: (8x^6)^(1/3) = 2x².",
            "When adding algebraic fractions, find a lowest common denominator before expanding numerators."
          ]
        },
        {
          id: "l2-logs",
          title: "Logarithms and Exponential Equations",
          summary: "Using log laws to solve growth, decay, and algebraic log equations.",
          content: "Whenever the unknown sits in the exponent (like 3^(2x-1) = 40), take log of both sides and bring the exponent to the front using log(a^n) = n log(a). For equations combining multiple logs of the same base, merge them using log(A) + log(B) = log(AB) and log(A) - log(B) = log(A/B), then convert to exponential form.",
          keyPoints: [
            "Logarithms are only defined for strictly positive arguments (A > 0) and positive bases b ≠ 1.",
            "Always check candidate solutions in the original log equation to discard extraneous negative roots."
          ]
        },
        {
          id: "l2-discriminant",
          title: "Quadratic Equations and the Discriminant",
          summary: "Solving disguised quadratics and proving root conditions with b² - 4ac.",
          content: "Excellence questions frequently ask for the range of values of a parameter k so that a line is tangent to a parabola (Δ = 0), intersects twice (Δ > 0), or never meets it (Δ < 0). Set the two equations equal, rearrange into ax² + bx + c = 0, identify a, b, and c in terms of k, and solve the resulting inequality carefully.",
          keyPoints: [
            "Sketch a quick parabola when solving quadratic inequalities like k² - 16 > 0 to avoid sign mistakes.",
            "Watch for disguised quadratics such as 2^(2x) - 5(2^x) + 4 = 0 by letting u = 2^x."
          ]
        }
      ],
      workedExamples: [
        {
          title: "Finding Parameter k for a Tangent Line Using the Discriminant",
          difficulty: "Excellence",
          problem: "Find the values of k for which the line y = kx - 4 is tangent to the parabola y = x² + 2x + 5.",
          steps: [
            { step: "Set the equations equal: x² + 2x + 5 = kx - 4.", why: "Intersection points satisfy both equations simultaneously." },
            { step: "Rearrange to standard quadratic form: x² + (2 - k)x + 9 = 0.", why: "We need exact coefficients a = 1, b = (2 - k), c = 9." },
            { step: "Apply the tangent condition Δ = 0: (2 - k)² - 4(1)(9) = 0.", why: "A tangent touches the parabola at exactly one point, so there is one repeated real root." },
            { step: "Solve for k: (2 - k)² = 36, so 2 - k = ±6, giving k = -4 or k = 8.", why: "Taking both positive and negative square roots ensures no valid value of k is missed." }
          ],
          alternative: "Expand (2 - k)² - 36 = k² - 4k - 32 = (k - 8)(k + 4) = 0 to obtain the same two values.",
          commonError: "Forgetting the ± when taking the square root of 36, finding only k = -4."
        },
        {
          title: "Solving an Exponential Growth Equation with Logarithms",
          difficulty: "Merit",
          problem: "A bacterial culture starts at 500 cells and grows according to N = 500 × 1.18^t. Find the time t (in hours) when the population reaches 4000.",
          steps: [
            { step: "Substitute N = 4000: 4000 = 500 × 1.18^t.", why: "Isolates the relationship for the target population." },
            { step: "Divide both sides by 500: 8 = 1.18^t.", why: "You must isolate the exponential term before applying logarithms." },
            { step: "Take log of both sides: log(8) = t · log(1.18).", why: "The log power law brings the unknown exponent down." },
            { step: "Divide: t = log(8) / log(1.18) ≈ 12.56 hours.", why: "Gives the exact time rounded sensibly to 2 decimal places." }
          ],
          commonError: "Writing log(4000) = t · log(500 × 1.18) before dividing by 500."
        }
      ],
      commonMistakes: [
        "Cancelling terms instead of factors in rational expressions, e.g. (x² + 4) / (x + 2) ≠ x + 2.",
        "Forgetting to flip an inequality sign when multiplying or dividing by a negative number.",
        "Forgetting to reject invalid solutions where the argument of a logarithm becomes ≤ 0."
      ],
      ameCriteria: {
        achieved: "Apply algebraic procedures (indices, logs, quadratics, rational expressions) accurately.",
        merit: "Apply relational thinking across multi-step algebraic problems and contextual modelling.",
        excellence: "Use extended abstract thinking, algebraic proofs, parameter constraints (discriminant), and generalisations."
      },
      examTips: [
        "Show every rearrangement step clearly; NZQA markers award grade evidence for valid method even if a final arithmetic slip occurs.",
        "Use the NZQA Formula Sheet to double-check the quadratic formula before substituting."
      ],
      nzqaYears: [
        {
          year: "2025",
          exam: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exams/2025/91261-exm-2025.pdf",
          formula: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exams/2025/91261-frm-2025.pdf"
        }
      ]
    },
    {
      code: "AS91262",
      title: "Apply calculus methods in solving problems",
      level: "L2",
      subject: "math",
      assessmentType: "External",
      credits: 5,
      assessmentYear: "Current",
      status: "current",
      topics: ["Differentiation of Polynomials", "Tangents & Turning Points", "Optimisation", "Anti-differentiation & Kinematics"],
      overview: "Introduces differential and integral calculus for polynomial functions: finding gradients, equations of tangents, local maxima/minima, optimisation problems, and motion (displacement, velocity, acceleration).",
      whatAssessmentInvolves: "External examination (5 credits) with three multi-part questions testing polynomial differentiation, graph sketching between f(x) and f'(x), optimisation, and anti-differentiation with boundary conditions.",
      objectives: [
        "Differentiate polynomials and determine gradients, tangents, and turning points.",
        "Sketch gradient functions f'(x) from f(x) and original functions f(x) from f'(x).",
        "Anti-differentiate polynomials, find the constant of integration c, and solve kinematics problems."
      ],
      requiredKnowledge: ["Polynomial expansion and factorising", "Coordinate geometry (y - y₁ = m(x - x₁))", "Quadratic roots"],
      formulas: [
        { name: "Power Rule (Differentiation)", expr: "d/dx (ax^n) = a·n·x^(n-1)", note: "Multiply by power, reduce power by 1" },
        { name: "Power Rule (Integration)", expr: "∫ ax^n dx = (a / (n+1)) x^(n+1) + c", note: "Increase power by 1, divide by new power, add + c" },
        { name: "Kinematics Chain", expr: "s(t) →[d/dt]→ v(t) →[d/dt]→ a(t)", note: "Differentiate down, anti-differentiate up" },
        { name: "Tangent Line", expr: "y - y₁ = f'(x₁)(x - x₁)", note: "Uses gradient at x₁ and point (x₁, y₁)" }
      ],
      terminology: [
        { term: "Stationary / Turning Point", def: "A point where the gradient function equals zero: f'(x) = 0." },
        { term: "Second Derivative f''(x)", def: "Rate of change of the gradient; f''(x) < 0 confirms a local maximum and f''(x) > 0 confirms a local minimum." }
      ],
      diagramType: "calculus-tangent",
      learnSections: [
        {
          id: "l2-diff",
          title: "Differentiation, Tangents, and Turning Points",
          summary: "Using f'(x) to find exact slopes and classify maxima or minima.",
          content: "Before differentiating, expand brackets so every term is in the form ax^n. Setting f'(x) = 0 finds the x-coordinates of turning points. Always remember to substitute back into the original f(x) if the question asks for the coordinates or the maximum/minimum value, and justify the nature using f''(x) or a gradient sign table.",
          keyPoints: [
            "A function is increasing where f'(x) > 0 and decreasing where f'(x) < 0.",
            "When sketching f'(x) from f(x), every turning point of f(x) becomes an x-intercept of f'(x)."
          ]
        },
        {
          id: "l2-antidiff",
          title: "Anti-Differentiation and Kinematics",
          summary: "Recovering original functions and solving motion problems with + c.",
          content: "Anti-differentiation reverses differentiation, introducing an unknown constant + c. Use the given point or initial condition (such as 'starts from rest' meaning v(0) = 0, or 'passes through (2, 7)') to solve for c explicitly.",
          keyPoints: [
            "Velocity is the derivative of displacement: v = ds/dt.",
            "Acceleration is the derivative of velocity: a = dv/dt.",
            "An object changes direction when v(t) = 0 and changes sign."
          ]
        }
      ],
      workedExamples: [
        {
          title: "Optimising an Open-Topped Box Volume",
          difficulty: "Excellence",
          problem: "A rectangular enclosure uses a straight barn wall as one side and 80 m of fencing for the other three sides. Find the maximum enclosed area using calculus.",
          steps: [
            { step: "Let the two sides perpendicular to the wall be x. Then the parallel side is 80 - 2x.", why: "Uses the 80 m perimeter constraint to express area in one variable." },
            { step: "Write Area function: A(x) = x(80 - 2x) = 80x - 2x².", why: "Expanding makes polynomial differentiation straightforward." },
            { step: "Differentiate and set to 0: A'(x) = 80 - 4x = 0, giving x = 20 m.", why: "Maximum area occurs at a stationary point where A'(x) = 0." },
            { step: "Confirm maximum: A''(x) = -4 < 0, so x = 20 gives a maximum. Area = 20(40) = 800 m².", why: "Justifying that it is a maximum (not a minimum) is essential for Excellence." }
          ],
          commonError: "Stopping after finding x = 20 without calculating the actual maximum area (800 m²) or proving it is a maximum."
        }
      ],
      commonMistakes: [
        "Forgetting the constant of integration + c when anti-differentiating.",
        "Substituting x into f'(x) instead of f(x) when finding the y-coordinate of a turning point.",
        "Confusing the shape of f(x) with f'(x) when sketching gradient graphs."
      ],
      ameCriteria: {
        achieved: "Differentiate and anti-differentiate polynomials, find gradients, and sketch basic gradient graphs.",
        merit: "Find tangent equations, locate and classify turning points, and solve multi-step kinematics problems.",
        excellence: "Solve contextual optimisation problems with justification, connect f, f', and f'' abstractly, and handle symbolic parameters."
      },
      examTips: [
        "Label your derivative clearly as f'(x) or dy/dx so you never confuse it with the original function.",
        "For kinematics, write out the meaning of key phrases: 'initially' means t = 0, 'at rest' means v = 0, 'constant velocity' means a = 0."
      ],
      nzqaYears: [
        { year: "2025", exam: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exams/2025/91262-exm-2025.pdf" },
        { year: "2024", exam: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exams/2024/91262-exm-2024.pdf" }
      ]
    },
    {
      code: "AS91267",
      title: "Apply probability methods in solving problems",
      level: "L2",
      subject: "math",
      assessmentType: "External",
      credits: 4,
      assessmentYear: "Current",
      status: "current",
      topics: ["Probability Trees", "Two-Way Tables & Conditional Probability", "Relative Risk", "Normal Distribution"],
      overview: "Develops probability modelling through two-way tables, conditional probability, risk comparisons, probability trees, and the Normal distribution (including inverse normal and finding mean or standard deviation).",
      whatAssessmentInvolves: "External examination (4 credits) requiring accurate probability calculations, normal distribution sketching, and thoughtful evaluation of model assumptions.",
      objectives: [
        "Calculate joint, marginal, and conditional probabilities from tables and tree diagrams.",
        "Compute and clearly interpret relative risk in real-world contexts.",
        "Solve forward and inverse Normal distribution problems, including finding unknown μ or σ using z-scores."
      ],
      requiredKnowledge: ["Fraction/decimal/percentage conversions", "Reading tables", "Graphics calculator Normal distribution menu (Ncd / InvN)"],
      formulas: [
        { name: "Conditional Probability", expr: "P(A | B) = P(A ∩ B) / P(B)", note: "Probability of A given that B has occurred" },
        { name: "Standard Normal z-score", expr: "z = (x - μ) / σ", note: "Converts any Normal value x to standard normal N(0, 1)" },
        { name: "Relative Risk", expr: "RR = P(event | exposed) / P(event | baseline)", note: "Ratio of two conditional probabilities" }
      ],
      terminology: [
        { term: "Independent Events", def: "Events where P(A | B) = P(A), meaning one event does not alter the probability of the other." },
        { term: "Continuity & Model Fit", def: "Evaluating whether real data is symmetric, unimodal, and continuous enough for a Normal model to be appropriate." }
      ],
      diagramType: "normal-curve",
      learnSections: [
        {
          id: "l2-normal",
          title: "Normal Distribution and Inverse Normal",
          summary: "Sketching the bell curve first to prevent tail-direction errors.",
          content: "Always draw a quick bell curve, mark the mean μ in the centre, and shade the exact area you want. For finding an unknown μ or σ, look up the z-score for the cumulative left-tail area using InvN(area, 1, 0), then solve z = (x - μ) / σ.",
          keyPoints: [
            "Symmetry: 50% of values lie below μ and 50% above.",
            "When asked to compare a Normal model with empirical histogram data, comment on centre, spread, symmetry/skew, and tails."
          ]
        },
        {
          id: "l2-trees",
          title: "Trees, Tables, Conditional Probability, and Relative Risk",
          summary: "Distinguishing P(A and B) from P(A given B).",
          content: "Read wording carefully: 'given that', 'of those who', or 'if a randomly selected student is...' restricts your denominator to that subgroup. Relative risk compares two probabilities by division: state clearly 'times as likely' in context.",
          keyPoints: [
            "Multiply along branches of a probability tree; add across separate winning pathways.",
            "Always round final probabilities to 4 decimal places (or exact fractions)."
          ]
        }
      ],
      workedExamples: [
        {
          title: "Finding an Unknown Standard Deviation Using z-Scores",
          difficulty: "Excellence",
          problem: "Apple weights are normally distributed with mean μ = 180 g. If 15% of apples weigh more than 205 g, find the standard deviation σ.",
          steps: [
            { step: "Identify left-tail area: Since 15% are above 205 g, 85% (0.85) are below 205 g.", why: "Standard z-tables and left-tail InvN use cumulative area from the left." },
            { step: "Find z-score: InvN(0.85, 1, 0) gives z ≈ 1.0364.", why: "205 g lies 1.0364 standard deviations above the mean." },
            { step: "Solve z = (x - μ) / σ: 1.0364 = (205 - 180) / σ, so σ = 25 / 1.0364 ≈ 24.12 g.", why: "Rearranging cleanly gives σ with units." }
          ],
          commonError: "Entering 0.15 as a left-tail area and getting a negative standard deviation."
        }
      ],
      commonMistakes: [
        "Confusing P(A | B) with P(B | A) in conditional tree questions (Bayes reverse-tree questions).",
        "Using percentage points instead of a ratio when explaining relative risk."
      ],
      ameCriteria: {
        achieved: "Calculate straightforward probabilities from trees, tables, and standard Normal distributions.",
        merit: "Solve reverse conditional probabilities, relative risk interpretations, and inverse normal problems.",
        excellence: "Solve for unknown μ or σ, combine Normal distributions with binomial/tree layers, and critically evaluate model assumptions."
      },
      examTips: ["Sketch a tiny Normal curve for every Normal question so you never mix up left and right tails."],
      nzqaYears: [
        { year: "2025", exam: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exams/2025/91267-exm-2025.pdf" },
        { year: "2024", exam: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exams/2024/91267-exm-2024.pdf" }
      ]
    },
    {
      code: "AS91578",
      title: "Apply differentiation methods in solving problems",
      level: "L3",
      subject: "math",
      assessmentType: "External",
      credits: 6,
      assessmentYear: "Current",
      status: "current",
      topics: ["Product, Quotient & Chain Rules", "Trigonometric, Exponential & Log Derivatives", "Implicit & Parametric Differentiation", "Related Rates & Optimisation"],
      overview: "NCEA Level 3 Calculus external (6 credits) extending differentiation to exponential, logarithmic, and trigonometric functions, composite rules, concavity, parametric equations, and related rates of change.",
      whatAssessmentInvolves: "External written exam (6 credits). Demands fluency with differentiation rules plus strong algebraic setup for related rates and optimisation proofs.",
      objectives: [
        "Apply chain, product, and quotient rules to exponential, log, and trig functions.",
        "Determine concavity, points of inflection, and limits/continuity features.",
        "Solve parametric differentiation, related rates, and constrained optimisation problems."
      ],
      requiredKnowledge: ["Level 2 AS91262 polynomial calculus", "Level 2 AS91261 algebra & logs", "Trigonometric identities"],
      formulas: [
        { name: "Chain Rule", expr: "dy/dx = (dy/du) · (du/dx)", note: "Derivative of outer times derivative of inner" },
        { name: "Product Rule", expr: "(uv)' = u'v + uv'", note: "Differentiating a product of two functions" },
        { name: "Quotient Rule", expr: "(u/v)' = (u'v - uv') / v²", note: "Differentiating a quotient" },
        { name: "Parametric Gradient", expr: "dy/dx = (dy/dt) / (dx/dt)", note: "When x and y are functions of parameter t" }
      ],
      terminology: [
        { term: "Point of Inflection", def: "A point where concavity changes sign (typically where f''(x) = 0 and f'' changes sign)." },
        { term: "Related Rates", def: "Linking rates of change of two connected quantities via the chain rule, e.g. dV/dt = (dV/dr)(dr/dt)." }
      ],
      diagramType: "calculus-tangent",
      learnSections: [
        {
          id: "l3-rules",
          title: "Chain, Product, and Quotient Rules",
          summary: "Choosing the right structure before differentiating.",
          content: "Identify the outermost operation first. For sin(3x²), the outer function is sine and the inner is 3x², so chain rule gives 6x cos(3x²). For x² e^(3x), multiply two functions using product rule: 2x e^(3x) + 3x² e^(3x).",
          keyPoints: [
            "d/dx [ln(f(x))] = f'(x) / f(x).",
            "In Achieved questions, you do not need to over-simplify derivatives unless solving f'(x) = 0."
          ]
        },
        {
          id: "l3-related",
          title: "Related Rates and Excellence Optimisation",
          summary: "Building chain-rule rate equations from geometry.",
          content: "List every rate given (with units and sign: negative if decreasing!) and the target rate. Write a geometric equation connecting the variables (such as cone volume V = (1/3)πr²h), eliminate extra variables using similar triangles if needed, then differentiate with respect to t.",
          keyPoints: ["Always check whether a rate is positive (increasing) or negative (draining/shrinking)."]
        }
      ],
      workedExamples: [
        {
          title: "Related Rates on an Expanding Sphere",
          difficulty: "Merit",
          problem: "Air is pumped into a spherical balloon at 100 cm³/s. Find the rate at which the radius is increasing when r = 5 cm.",
          steps: [
            { step: "Identify known rate: dV/dt = 100 cm³/s, target: dr/dt at r = 5.", why: "Clarifies the chain rule link needed." },
            { step: "Differentiate volume V = (4/3)πr³ with respect to r: dV/dr = 4πr².", why: "Connects volume change to radius change." },
            { step: "Apply chain rule: dr/dt = (dV/dt) / (dV/dr) = 100 / (4π × 25) = 1 / π ≈ 0.318 cm/s.", why: "Produces the exact instantaneous rate of change with units." }
          ],
          commonError: "Substituting r = 5 into V before differentiating (which makes V a constant with derivative 0)."
        }
      ],
      commonMistakes: ["Forgetting to multiply by the inner derivative in the chain rule.", "Using degrees instead of radians when differentiating trig functions."],
      ameCriteria: {
        achieved: "Differentiate standard Level 3 functions and identify graph features.",
        merit: "Apply differentiation to tangents, normals, parametric curves, kinematics, and related rates.",
        excellence: "Solve complex optimisation, abstract proofs, and multi-variable related rates."
      },
      examTips: ["Always set your calculator to RADIANS for every Level 3 Calculus exam."],
      nzqaYears: []
    },
    {
      code: "AS91579",
      title: "Apply integration methods in solving problems",
      level: "L3",
      subject: "math",
      assessmentType: "External",
      credits: 6,
      assessmentYear: "Current",
      status: "current",
      topics: ["Integration Techniques", "Definite Integrals & Area", "Numerical Integration", "Differential Equations"],
      overview: "NCEA Level 3 Calculus external (6 credits) covering indefinite and definite integration, area between curves, Simpson's/Trapezium rules, and separable differential equations.",
      whatAssessmentInvolves: "External examination (6 credits) covering symbolic integration, area calculations, kinematics, and growth/decay differential equations.",
      objectives: [
        "Integrate algebraic, exponential, trigonometric, and 1/x functions including substitution and reverse chain rule.",
        "Calculate areas between curves and apply Trapezium or Simpson's Rule.",
        "Solve separable differential equations such as dy/dt = ky for exponential growth/decay and Newton's law of cooling."
      ],
      requiredKnowledge: ["AS91578 Differentiation", "Logarithm laws", "Trigonometric identities"],
      formulas: [
        { name: "Log Integral", expr: "∫ (f'(x) / f(x)) dx = ln|f(x)| + c", note: "Key pattern when numerator is derivative of denominator" },
        { name: "Exponential Decay/Growth", expr: "dy/dt = ky  ⇒  y = A e^(kt)", note: "Standard separable differential equation solution" }
      ],
      terminology: [{ term: "Separable Differential Equation", def: "An equation where all y terms and dy can be moved to one side and all x/t terms and dx/dt to the other before integrating." }],
      learnSections: [
        {
          id: "l3-int-tech",
          title: "Integration by Inspection, Substitution, and Differential Equations",
          summary: "Choosing the right technique quickly under exam pressure.",
          content: "Check first whether the integrand is a direct formula or a reverse chain rule (linear inside ax + b, or f'(x)/f(x)). For areas below the x-axis, remember the definite integral is negative, so take the absolute value or split at the x-intercept.",
          keyPoints: ["Always keep + c until boundary conditions are applied.", "Check integration answers by differentiating back mentally."]
        }
      ],
      workedExamples: [],
      commonMistakes: ["Forgetting to split an integral where a curve crosses the x-axis when asked for total shaded area."],
      ameCriteria: { achieved: "Integrate standard Level 3 expressions and compute simple definite integrals.", merit: "Solve areas between curves, kinematics, and straightforward differential equations.", excellence: "Solve complex differential equations, algebraic substitution problems, and symbolic area proofs." },
      examTips: ["Check the NZQA Calculus formula sheet for trig double-angle identities (cos²x, sin²x) used in integration."],
      nzqaYears: []
    },
    {
      code: "AS91585",
      title: "Apply probability concepts in solving problems",
      level: "L3",
      subject: "math",
      assessmentType: "External",
      credits: 4,
      assessmentYear: "Current",
      status: "current",
      topics: ["Venn Diagrams & Set Theory", "Conditional Probability & Bayes", "Independent vs Mutually Exclusive", "Expected Value & Simulation"],
      overview: "NCEA Level 3 Statistics external examining compound probability, Venn diagrams, conditional probability trees, independence tests, and critiques of deterministic vs probabilistic models.",
      whatAssessmentInvolves: "External written exam (4 credits) focusing on clear probability reasoning, justifying independence or exclusivity, and evaluating assumptions.",
      objectives: [
        "Use Venn diagrams, two-way tables, and probability trees to solve conditional probability problems.",
        "Test mathematically whether two events are independent: P(A ∩ B) = P(A) × P(B).",
        "Discuss real-world validity of model assumptions and randomness."
      ],
      requiredKnowledge: ["AS91267 Level 2 Probability"],
      formulas: [
        { name: "Addition Rule", expr: "P(A ∪ B) = P(A) + P(B) - P(A ∩ B)", note: "Subtract overlap to avoid double counting" },
        { name: "Independence Test", expr: "P(A ∩ B) = P(A) · P(B)", note: "Must hold numerically for events to be independent" }
      ],
      terminology: [{ term: "Mutually Exclusive", def: "Two events that cannot happen at the same time: P(A ∩ B) = 0." }],
      learnSections: [
        {
          id: "l3-prob-concepts",
          title: "Independence vs Mutually Exclusive Events",
          summary: "Avoiding the single most common Level 3 Statistics misconception.",
          content: "Students frequently confuse 'mutually exclusive' with 'independent'. In fact, two events with non-zero probabilities that are mutually exclusive can NEVER be independent, because knowing one happened forces the probability of the other to 0.",
          keyPoints: ["Always prove independence with explicit numbers: compare P(A ∩ B) against P(A) × P(B)."]
        }
      ],
      workedExamples: [],
      commonMistakes: ["Confusing mutually exclusive events with independent events."],
      ameCriteria: { achieved: "Calculate single and multi-step probabilities accurately.", merit: "Solve reverse conditional probabilities and justify mathematical properties.", excellence: "Solve algebraic/three-set Venn problems and critically evaluate model limitations." },
      examTips: ["Draw a clean Venn diagram or 2x2 table whenever percentages overlap."],
      nzqaYears: []
    },
    {
      code: "93202",
      title: "New Zealand Scholarship Calculus",
      level: "Scholarship",
      subject: "math",
      assessmentType: "External",
      credits: 0,
      assessmentYear: "Current",
      status: "current",
      topics: ["Complex Numbers & Roots of Unity", "Conics & Parametric Curves", "Advanced Integration & ODEs", "Proof & Synthesis"],
      overview: "New Zealand Scholarship Calculus examines high-level mathematical synthesis, abstraction, and proof across all Level 3 Calculus domains. Awards no NCEA credits; graded Not Achieved, Scholarship, or Outstanding Scholarship.",
      whatAssessmentInvolves: "3-hour external examination consisting of 5 extended, unfamiliar multi-concept problems requiring creative synthesis and rigorous proof.",
      objectives: [
        "Synthesise algebra, complex numbers, trigonometry, differentiation, and integration within a single unfamiliar problem.",
        "Construct rigorous mathematical proofs without relying on numerical examples alone."
      ],
      requiredKnowledge: ["Complete mastery of AS91577, AS91578, AS91579"],
      formulas: [{ name: "De Moivre's Theorem", expr: "[r cis θ]^n = r^n cis(nθ)", note: "Key tool for complex roots and trig identities" }],
      terminology: [{ term: "Synthesis", def: "Combining techniques from multiple mathematical branches to solve an unseen problem." }],
      learnSections: [
        {
          id: "schol-calc",
          title: "Approaching Unfamiliar Scholarship Problems",
          summary: "Turning open-ended proofs into structured sub-goals.",
          content: "Scholarship questions deliberately combine ideas (for instance, using a substitution integral inside a differential equation, or connecting complex loci to conic geometry). Start by rewriting every constraint algebraically, sketching a rough diagram, and testing boundary cases to build intuition before formalising the proof.",
          keyPoints: ["Partial progress earns significant marks out of 8 per question; never leave a question blank.", "Clearly state every identity or theorem you invoke."]
        }
      ],
      workedExamples: [],
      commonMistakes: ["Treating a proof by checking only one numeric example instead of generalising."],
      ameCriteria: { achieved: "Not applicable (Scholarship is graded N, Scholarship, or Outstanding).", merit: "Scholarship requires sustained high-level synthesis across questions.", excellence: "Outstanding Scholarship requires exceptional insight and near-complete rigour across the paper." },
      examTips: ["Budget roughly 35 minutes per question across the 5 questions and bank marks systematically."],
      nzqaYears: []
    },

    // =========================================================================
    // BIOLOGY (L1, L2, L3, Scholarship)
    // =========================================================================
    {
      code: "AS92022",
      title: "Demonstrate understanding of genetic variation in relation to an identified characteristic",
      level: "L1",
      subject: "biology",
      assessmentType: "External",
      credits: 5,
      assessmentYear: "2024 to Current",
      status: "current",
      topics: ["DNA, Genes & Alleles", "Mutations & Meiosis", "Inheritance & Punnett Squares", "Variation & Survival"],
      overview: "Current NCEA Level 1 Chemistry and Biology external standard exploring how genetic variation arises in a population and how it relates to a specific biological characteristic and survival.",
      whatAssessmentInvolves: "External assessment requiring clear biological explanations connecting DNA/alleles, inheritance, mutation, and environmental selection.",
      objectives: [
        "Explain the relationship between DNA, genes, alleles, genotype, and phenotype.",
        "Describe how mutation and sexual reproduction generate genetic variation.",
        "Link genetic variation within a population to survival during environmental change."
      ],
      requiredKnowledge: ["Basic cell structure and nucleus", "Dominant and recessive alleles"],
      formulas: [],
      terminology: [
        { term: "Allele", def: "An alternative version of a gene occupying the same locus on homologous chromosomes." },
        { term: "Phenotype", def: "The observable physical or biochemical characteristic resulting from genotype and environment." }
      ],
      learnSections: [
        {
          id: "l1-bio-gen",
          title: "From DNA to Population Survival",
          summary: "Linking molecular changes to whole-population resilience.",
          content: "A mutation changes the base sequence of DNA, creating a new allele. During sexual reproduction, meiosis and fertilisation shuffle existing alleles into new combinations. When an environment changes (such as a new disease or climate shift), higher genetic variation increases the likelihood that some individuals carry alleles suited to survive and reproduce.",
          keyPoints: ["Only mutations in gametes (sex cells) are inherited by offspring.", "Variation acts as the raw material for survival during environmental change."]
        }
      ],
      workedExamples: [],
      commonMistakes: ["Saying organisms 'choose to mutate' in order to survive an environmental change."],
      ameCriteria: { achieved: "Describe genetic concepts and inheritance patterns accurately.", merit: "Explain how genetic processes generate variation and influence a characteristic.", excellence: "Discuss comprehensively how genetic variation links to long-term survival in changing environments." },
      examTips: ["Always connect DNA → Gene → Allele → Genotype → Phenotype → Survival."],
      nzqaYears: []
    },
    {
      code: "AS91157",
      title: "Demonstrate understanding of genetic variation and change",
      level: "L2",
      subject: "biology",
      assessmentType: "External",
      credits: 4,
      assessmentYear: "Current",
      status: "current",
      topics: ["Meiosis (Crossing Over & Independent Assortment)", "Dihybrid Crosses & Linked Genes", "Natural Selection", "Genetic Drift, Bottleneck & Founder Effect"],
      overview: "Core NCEA Level 2 Biology external covering sources of genetic variation (meiosis and mutation), inheritance patterns (monohybrid, dihybrid, incomplete/co-dominance, lethal alleles, linked genes), and mechanisms of allele frequency change.",
      whatAssessmentInvolves: "External written exam with three extended structured questions graded N0 to E8. Requires precise biological terminology and cause-and-effect chains.",
      objectives: [
        "Explain how independent assortment, crossing over, and segregation during meiosis produce genetically unique gametes.",
        "Predict and explain phenotypic ratios in dihybrid crosses, including deviations caused by linked genes.",
        "Compare natural selection (directional, stabilising, disruptive) with genetic drift, bottleneck, and founder effects."
      ],
      requiredKnowledge: ["Mitosis vs meiosis basics", "Punnett squares", "Genotype vs phenotype"],
      formulas: [
        { name: "Unlinked Dihybrid Ratio", expr: "9 : 3 : 3 : 1", note: "Expected phenotypic ratio from AaBb × AaBb when genes are on separate chromosomes" }
      ],
      terminology: [
        { term: "Crossing Over", def: "Exchange of corresponding chromosome segments between non-sister chromatids of homologous chromosomes during Prophase I of meiosis, creating recombinant chromosomes." },
        { term: "Independent Assortment", def: "Random alignment of homologous chromosome pairs at the cell equator during Metaphase I, producing diverse allele combinations." },
        { term: "Genetic Drift", def: "Random, non-selective change in allele frequencies from generation to generation, strongest in small populations." },
        { term: "Bottleneck Effect", def: "Severe sudden reduction in population size that randomly eliminates alleles and sharply reduces genetic diversity." }
      ],
      diagramType: "punnett-visual",
      learnSections: [
        {
          id: "l2-meiosis",
          title: "Meiosis and Linked Genes",
          summary: "Why crossing over matters especially when two genes sit on the same chromosome.",
          content: "Independent assortment shuffles genes located on DIFFERENT chromosomes. When two genes are located on the SAME chromosome (linked genes), they tend to be inherited together, producing mostly parental phenotypes instead of a 9:3:3:1 ratio. Only crossing over between the two gene loci during Prophase I can separate linked alleles to produce small numbers of recombinant offspring.",
          keyPoints: [
            "Always name 'homologous chromosomes' and 'non-sister chromatids' when explaining crossing over.",
            "State clearly that crossing over creates new combinations of alleles on a chromosome (recombinants)."
          ]
        },
        {
          id: "l2-evo",
          title: "Natural Selection vs Genetic Drift",
          summary: "Distinguishing adaptive selection from random chance.",
          content: "Natural selection is NON-RANDOM: individuals with favourable phenotypes survive and reproduce more successfully (differential reproductive success), increasing beneficial allele frequency over generations. Genetic drift (including founder and bottleneck effects) is RANDOM: allele frequencies shift by chance alone and can fix harmful alleles or lose beneficial ones, especially in small island populations.",
          keyPoints: [
            "Never say 'individuals evolve': populations evolve as allele frequencies change over generations.",
            "Explicitly mention 'selection pressure', 'differential reproductive success', and 'allele frequency'."
          ]
        }
      ],
      workedExamples: [
        {
          title: "Explaining Why a Dihybrid Cross Deviates from 9:3:3:1",
          difficulty: "Excellence",
          problem: "A cross between two heterozygous plants (AaBb × AaBb) produces 72% A_B_, 22% aabb, 3% A_bb, and 3% aaB_. Explain why this differs from 9:3:3:1.",
          steps: [
            { step: "Identify the pattern: Parental phenotypes (A_B_ and aabb) are massively over-represented while recombinant types (A_bb, aaB_) are rare (3% each).", why: "Recognising parental vs recombinant ratios immediately identifies gene linkage." },
            { step: "Explain linkage: Genes A and B are located close together on the same chromosome (linked), so they do not assort independently during Metaphase I.", why: "Links chromosomal position directly to the absence of 9:3:3:1." },
            { step: "Account for the rare 3% recombinants: Crossing over between non-sister chromatids of homologous chromosomes during Prophase I occasionally separates A from B, creating a small proportion of Ab and aB gametes.", why: "Complete Excellence answers explain BOTH why parental types dominate AND why small numbers of recombinants still appear." }
          ],
          commonError: "Mentioning independent assortment as the cause of recombinant offspring when the genes are linked."
        }
      ],
      commonMistakes: [
        "Confusing founder effect (a small subgroup migrates to colonise a new area) with bottleneck effect (a disaster sharply shrinks an existing population).",
        "Saying crossing over occurs between sister chromatids (it occurs between NON-SISTER chromatids of homologous chromosomes)."
      ],
      ameCriteria: {
        achieved: "Define and describe meiosis mechanisms, inheritance ratios, and population genetics terms.",
        merit: "Explain in depth how meiosis or selection/drift affects allele frequencies and phenotypic ratios.",
        excellence: "Link molecular, cellular, and population-level processes into a cohesive discussion comparing multiple mechanisms."
      },
      examTips: [
        "Use the biological chain: Source of variation → Selection pressure / Random event → Survival & reproduction → Change in allele frequency over generations."
      ],
      nzqaYears: [
        {
          year: "2025",
          exam: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exams/2025/91157-exm-2025.pdf",
          excellence: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2025/91157-exp-2025-excellence.pdf",
          merit: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2025/91157-exp-2025-merit.pdf",
          achieved: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2025/91157-exp-2025-achievement.pdf"
        }
      ]
    },
    {
      code: "AS91159",
      title: "Demonstrate understanding of gene expression",
      level: "L2",
      subject: "biology",
      assessmentType: "External",
      credits: 4,
      assessmentYear: "Current",
      status: "current",
      topics: ["Transcription & Translation", "Codons & Redundancy", "Point & Frameshift Mutations", "Metabolic Pathways & Environment"],
      overview: "Explores how DNA instructions are transcribed into mRNA and translated into functional proteins, how mutations alter protein folding and enzymes, and how genes and environment interact in metabolic pathways.",
      whatAssessmentInvolves: "External written exam (4 credits) testing protein synthesis accuracy, mutation impact comparisons (substitution vs insertion/deletion), and metabolic pathway reasoning.",
      objectives: [
        "Explain transcription (nucleus, RNA polymerase, template strand) and translation (ribosome, codons, tRNA anticodons, peptide bonds).",
        "Compare silent, missense, nonsense, and frameshift mutations on final protein structure and function.",
        "Analyse multi-step enzyme metabolic pathways and environmental effects on phenotype."
      ],
      requiredKnowledge: ["DNA base pairing (A-T, C-G; RNA uses U instead of T)", "Enzyme active sites"],
      formulas: [],
      terminology: [
        { term: "Degeneracy / Redundancy", def: "Multiple mRNA codons can code for the same amino acid, buffering some base substitutions against phenotype change (silent mutations)." },
        { term: "Frameshift Mutation", def: "An insertion or deletion of bases (not a multiple of 3) that shifts the reading frame from the mutation onward, altering every downstream codon." },
        { term: "Metabolic Pathway", def: "A sequence of enzyme-catalysed biochemical reactions where the product of one step becomes the substrate for the next." }
      ],
      learnSections: [
        {
          id: "l2-protein",
          title: "Transcription and Translation Step-by-Step",
          summary: "Tracking information flow from DNA template to folded 3D protein.",
          content: "In transcription inside the nucleus, RNA polymerase unzips the DNA double helix and builds a complementary single-stranded mRNA copy from the DNA template strand (A→U, T→A, C→G, G→C). mRNA exits via nuclear pores to a ribosome in the cytoplasm. During translation, the ribosome reads mRNA in triplets (codons) starting at AUG. tRNA molecules carrying complementary anticodons deliver specific amino acids, which join by peptide bonds into a polypeptide chain that folds into a specific 3D shape.",
          keyPoints: [
            "Always distinguish DNA triplets, mRNA codons, and tRNA anticodons.",
            "Protein function depends directly on its 3D folded shape, which is determined by the exact amino acid sequence."
          ]
        },
        {
          id: "l2-mutations",
          title: "Why Frameshift Mutations Are Usually More Severe Than Substitutions",
          summary: "Comparing single-codon changes against reading-frame shifts.",
          content: "A point substitution affects only ONE codon. Thanks to the redundancy of the genetic code, it may even code for the same amino acid (silent mutation), or change just one amino acid (missense). In contrast, inserting or deleting a single base shifts the reading frame for EVERY subsequent codon, dramatically changing the entire downstream amino acid sequence or introducing a premature STOP codon, almost always yielding a non-functional protein.",
          keyPoints: ["Always trace the exact codon table when a DNA sequence is given in the exam."]
        }
      ],
      workedExamples: [
        {
          title: "Tracing a DNA Substitution Through to Enzyme Function",
          difficulty: "Merit",
          problem: "A template DNA triplet changes from GAA to GAG. Explain the likely impact on the resulting enzyme.",
          steps: [
            { step: "Transcribe original and mutated triplets: DNA GAA → mRNA CUU (Leu); DNA GAG → mRNA CUC (Leu).", why: "Using exact base pairing and the codon table proves the amino acid outcome." },
            { step: "Identify mutation type: This is a silent point substitution caused by the redundancy/degeneracy of the genetic code.", why: "Uses precise NCEA terminology." },
            { step: "Link to enzyme structure: Because the amino acid sequence is unchanged, the polypeptide folds into the exact same 3D shape with an unchanged active site, so enzyme function is unaffected.", why: "Links molecular genetics to protein folding and phenotype." }
          ],
          commonError: "Reading the DNA triplet directly off an mRNA codon table without transcribing to mRNA first."
        }
      ],
      commonMistakes: [
        "Looking up DNA triplets or tRNA anticodons in an mRNA codon table.",
        "Forgetting that environmental factors change phenotype without altering the underlying DNA sequence (except mutagens)."
      ],
      ameCriteria: {
        achieved: "Describe transcription, translation, mutations, and metabolic pathway steps.",
        merit: "Explain how specific mutations alter amino acid order, protein folding, and enzyme pathways.",
        excellence: "Compare mutation severity comprehensively and integrate gene-environment interactions across multi-step pathways."
      },
      examTips: ["Double check whether the exam gives you the DNA TEMPLATE strand or CODING strand before transcribing."],
      nzqaYears: [
        {
          year: "2025",
          exam: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exams/2025/91159-exm-2025.pdf",
          excellence: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2025/91159-exp-2025-excellence.pdf",
          merit: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2025/91159-exp-2025-merit.pdf",
          achieved: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2025/91159-exp-2025-achievement.pdf"
        },
        {
          year: "2024",
          exam: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exams/2024/91159-exm-2024.pdf",
          excellence: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2024/91159-exp-2024-excellence.pdf",
          merit: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2024/91159-exp-2024-merit.pdf",
          achieved: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2024/91159-exp-2024-achievement.pdf"
        }
      ]
    },
    {
      code: "AS91605",
      title: "Demonstrate understanding of evolutionary processes leading to speciation",
      level: "L3",
      subject: "biology",
      assessmentType: "External",
      credits: 4,
      assessmentYear: "Current",
      status: "current",
      topics: ["Allopatric & Sympatric Speciation", "Reproductive Isolating Mechanisms", "Polyploidy", "Patterns of Evolution"],
      overview: "NCEA Level 3 Biology external examining how populations diverge into new species via reproductive isolation, allopatric and sympatric speciation, polyploidy in plants, and macroevolutionary patterns.",
      whatAssessmentInvolves: "External written exam (4 credits) applying speciation principles to Aotearoa New Zealand flora and fauna case studies (such as alpine wētā, moa, Hebe, or kākāpō).",
      objectives: [
        "Explain how pre-zygotic and post-zygotic isolating mechanisms prevent gene flow.",
        "Compare allopatric speciation (geographical barrier) with sympatric speciation (including instant polyploidy).",
        "Distinguish divergent evolution, adaptive radiation, convergent evolution, and co-evolution."
      ],
      requiredKnowledge: ["AS91157 Genetic Variation & Natural Selection"],
      formulas: [],
      terminology: [
        { term: "Allopatric Speciation", def: "Speciation initiated when a physical geographical barrier splits one population into two, halting gene flow." },
        { term: "Allopolyploidy", def: "Hybridisation between two different species followed by chromosome doubling, creating an instantly reproductively isolated fertile new species." }
      ],
      learnSections: [
        {
          id: "l3-speciation",
          title: "The Five-Step Speciation Chain",
          summary: "Structuring an Excellence speciation explanation every time.",
          content: "Every allopatric speciation essay follows a reliable causal sequence: (1) Ancestral population shares one gene pool; (2) Geographical barrier prevents gene flow; (3) Separated populations experience different selection pressures and independent mutations/genetic drift; (4) Allele frequencies diverge over many generations; (5) Reproductive isolating mechanisms evolve so that even if populations meet again, they can no longer interbreed to produce fertile offspring.",
          keyPoints: ["Always name specific pre-zygotic barriers (temporal, behavioural, habitat, structural, gametic) or post-zygotic barriers (hybrid inviability/sterility)."]
        }
      ],
      workedExamples: [],
      commonMistakes: ["Forgetting to state that gene flow is halted AND that independent mutations/selection pressures act separately on each population."],
      ameCriteria: { achieved: "Describe speciation types and isolating mechanisms.", merit: "Explain how reduced gene flow and differing selection pressures produce new species.", excellence: "Evaluate complex evolutionary patterns (such as NZ adaptive radiation or allopolyploidy) with integrated evidence." },
      examTips: ["Always refer directly to the exact New Zealand species and data provided in the exam resource booklet."],
      nzqaYears: []
    },
    {
      code: "93101",
      title: "New Zealand Scholarship Biology",
      level: "Scholarship",
      subject: "biology",
      assessmentType: "External",
      credits: 0,
      assessmentYear: "Current",
      status: "current",
      topics: ["Integrated Evolutionary & Ecological Synthesis", "Molecular Genetics & Gene Regulation", "Human Evolution Synthesis"],
      overview: "New Zealand Scholarship Biology tests deep conceptual integration across Level 2 and Level 3 Biology using unfamiliar scientific research contexts and data analysis.",
      whatAssessmentInvolves: "3-hour external examination with 3 extended essay-style synthesis questions based on rich contemporary scientific resource material.",
      objectives: ["Synthesise molecular, organismal, and evolutionary biology to interpret unfamiliar research data."],
      requiredKnowledge: ["Full mastery of Level 2 and Level 3 Biology externals"],
      formulas: [],
      terminology: [{ term: "Epigenetics & Gene Flow", def: "Frequently tested advanced links connecting phenotype plasticity, evolutionary fitness, and conservation genetics." }],
      learnSections: [
        {
          id: "schol-bio",
          title: "Planning High-Scoring Scholarship Biology Essays",
          summary: "Balancing resource data analysis with wider biological theory.",
          content: "Spend 10 minutes per question annotating the resource graphs and building a clear paragraph plan before writing. Weave specific figures from the resource tables directly into biological explanations, and explicitly discuss alternative hypotheses or limitations in the evidence.",
          keyPoints: ["Plan first, quote data directly, and link across multiple biological levels (DNA → physiology → ecology → evolution)."]
        }
      ],
      workedExamples: [],
      commonMistakes: ["Simply summarising the resource booklet without bringing in deeper biological mechanisms."],
      ameCriteria: { achieved: "Graded N, Scholarship, or Outstanding.", merit: "Clear biological synthesis integrating resource data.", excellence: "Perceptive critical evaluation across multiple biological concepts." },
      examTips: ["Allocate ~55 minutes per question (10 min plan, 40 min writing, 5 min review)."],
      nzqaYears: []
    },

    // =========================================================================
    // CHEMISTRY (L1, L2, L3, Scholarship)
    // =========================================================================
    {
      code: "AS92023",
      title: "Demonstrate understanding of how the physical properties of materials inform their use",
      level: "L1",
      subject: "chemistry",
      assessmentType: "External",
      credits: 4,
      assessmentYear: "2024 to Current",
      status: "current",
      topics: ["Particle Types", "Bonding & Structure", "Conductivity, Melting Point & Malleability", "Material Selection"],
      overview: "Current NCEA Level 1 Chemistry & Biology external linking atomic/particle structure (metals, ionic compounds, covalent molecules, covalent networks) to real-world material uses.",
      whatAssessmentInvolves: "External assessment asking you to justify why specific materials are chosen for practical uses based on their particles, attractive forces, and physical properties.",
      objectives: [
        "Identify the particles and attractive forces in metallic, ionic, molecular, and covalent network solids.",
        "Explain melting point, electrical conductivity, solubility, and malleability using particle models."
      ],
      requiredKnowledge: ["Periodic table metals vs non-metals", "Ions and electron transfer/sharing"],
      formulas: [],
      terminology: [{ term: "Delocalised Electrons", def: "Valence electrons free to move throughout a metallic lattice, enabling electrical conductivity and malleability." }],
      learnSections: [
        {
          id: "l1-chem-mat",
          title: "Particle Type → Force → Property → Use",
          summary: "The four-step explanation template for every materials question.",
          content: "Always name (1) the type of solid and its particles, (2) the attractive force holding those particles together, (3) how much energy is needed to overcome that force (or whether charged particles are free to move), and (4) why that property suits the material's real-world use.",
          keyPoints: ["For conductivity, ALWAYS specify which charged particles (free-moving ions OR delocalised electrons) are free to move."]
        }
      ],
      workedExamples: [],
      commonMistakes: ["Saying ionic solids conduct electricity because they 'have electrons' instead of discussing whether ions are fixed in a lattice or free to move when molten/aqueous."],
      ameCriteria: { achieved: "Identify solid types and describe properties.", merit: "Explain physical properties using particles and bonding forces.", excellence: "Compare materials comprehensively and justify suitability for specific contexts." },
      examTips: ["Build a quick 4-row mental table: Metallic, Ionic, Molecular, Covalent Network."],
      nzqaYears: []
    },
    {
      code: "AS91164",
      title: "Demonstrate understanding of bonding, structure, properties and energy changes",
      level: "L2",
      subject: "chemistry",
      assessmentType: "External",
      credits: 5,
      assessmentYear: "Current",
      status: "current",
      topics: ["Lewis Structures & VSEPR Shapes", "Molecular Polarity", "Types of Solids", "Enthalpy & Bond Energy Calculations"],
      overview: "Major NCEA Level 2 Chemistry external (5 credits) covering Lewis diagrams, 3D molecular shape and polarity, linking solid structure to properties, and thermochemical calculations (ΔrH, q = mcΔT, bond enthalpies).",
      whatAssessmentInvolves: "External written exam (5 credits) mixing precise structured explanations (shapes, polarity, solids) with quantitative enthalpy calculations.",
      objectives: [
        "Draw accurate Lewis diagrams and predict shapes and bond angles (109.5°, 120°, 180°) using VSEPR.",
        "Justify whether a molecule is polar or non-polar using bond dipoles and symmetry.",
        "Calculate enthalpy changes from molar quantities and average bond enthalpies (ΔrH = Σ broken - Σ formed)."
      ],
      requiredKnowledge: ["Valence electrons from Periodic Table", "Moles: n = m / M"],
      formulas: [
        { name: "Moles from Mass", expr: "n = m / M", note: "m in grams, M in g mol⁻¹" },
        { name: "Bond Enthalpy", expr: "ΔrH = Σ E(bonds broken) - Σ E(bonds formed)", note: "Broken (endothermic, +) minus Formed (exothermic, -)" },
        { name: "Reaction Energy", expr: "q = n × ΔrH", note: "Watch stoichiometric coefficients in the balanced equation" }
      ],
      terminology: [
        { term: "VSEPR", def: "Valence Shell Electron Pair Repulsion theory: regions of negative charge around a central atom arrange as far apart as possible to minimise repulsion." },
        { term: "Exothermic (ΔrH < 0)", def: "A reaction that releases heat energy to the surroundings because more energy is released forming product bonds than absorbed breaking reactant bonds." }
      ],
      diagramType: "enthalpy-profile",
      learnSections: [
        {
          id: "l2-vsepr",
          title: "Shapes and Polarity (The Exact NZQA Template)",
          summary: "Never lose a Merit/Excellence mark on shape or polarity explanations.",
          content: "For SHAPE: state (1) total regions of negative charge around the central atom, (2) they repel to be as far apart as possible giving the base geometry and bond angle, (3) how many regions are bonding vs non-bonding, giving the final molecular shape. For POLARITY: state (1) difference in electronegativity creates polar bonds (bond dipoles), (2) shape symmetry causes dipoles to either cancel (non-polar) or NOT cancel (polar).",
          keyPoints: [
            "4 regions: tetrahedral (4 bonding, 109.5°), trigonal pyramidal (3 bonding + 1 lone pair), bent (2 bonding + 2 lone pairs).",
            "Never say 'the atoms repel': say 'regions of negative charge repel'."
          ]
        },
        {
          id: "l2-thermo",
          title: "Enthalpy and Bond Energy Calculations",
          summary: "Avoiding sign and stoichiometry traps in thermochemistry.",
          content: "Breaking bonds ALWAYS absorbs energy (+); forming bonds ALWAYS releases energy (-). Using ΔrH = Σ(broken) - Σ(formed) handles the signs automatically. Remember to multiply every bond energy by the stoichiometric coefficient in the balanced equation, and round final answers to 3 significant figures with units (kJ or kJ mol⁻¹).",
          keyPoints: ["Always check whether the equation has 2 mol of a reactant before multiplying n × ΔrH."]
        }
      ],
      workedExamples: [
        {
          title: "Justifying the Polarity of Ammonia (NH₃) vs Boron Trifluoride (BF₃)",
          difficulty: "Excellence",
          problem: "Explain why NH₃ is a polar molecule whereas BF₃ is non-polar, even though both contain three polar bonds.",
          steps: [
            { step: "Identify polar bonds: Both N-H and B-F bonds are polar due to electronegativity differences between the bonded atoms, creating bond dipoles.", why: "Establishes that bond polarity exists in both molecules." },
            { step: "Compare 3D shapes: BF₃ has 3 bonding regions and 0 lone pairs around B, forming a symmetric trigonal planar shape (120°). NH₃ has 4 regions (3 bonding, 1 lone pair) around N, forming an asymmetric trigonal pyramidal shape (~109.5°).", why: "Connects electron regions to symmetry." },
            { step: "Conclude dipole cancellation: In symmetric BF₃ the three identical bond dipoles cancel out completely, making BF₃ non-polar. In asymmetric NH₃ the dipoles do not cancel, giving a net molecular dipole (polar).", why: "Completes the exact NZQA Excellence chain." }
          ],
          commonError: "Saying BF₃ is non-polar because it has non-polar bonds (the B-F bonds ARE very polar; it is symmetry that cancels them)."
        }
      ],
      commonMistakes: [
        "Saying covalent bonds break when molecular solids like iodine or ice melt (only weak intermolecular forces are overcome!).",
        "Calculating ΔrH as Formed minus Broken instead of Broken minus Formed."
      ],
      ameCriteria: {
        achieved: "Draw Lewis structures, name shapes, identify solid types, and do single-step mole/energy calculations.",
        merit: "Explain shapes, polarity, and solid properties accurately with particle-level links.",
        excellence: "Compare pairs of molecules/solids fully and complete multi-step thermochemical calculations to 3 s.f. with units."
      },
      examTips: ["Always give calculated chemistry answers to 3 significant figures with units (kJ mol⁻¹ or kJ)."],
      nzqaYears: [
        {
          year: "2025",
          exam: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exams/2025/91164-exm-2025.pdf",
          excellence: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2025/91164-exp-2025-excellence.pdf",
          merit: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2025/91164-exp-2025-merit.pdf",
          achieved: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2025/91164-exp-2025-achievement.pdf"
        }
      ]
    },
    {
      code: "AS91165",
      title: "Demonstrate understanding of the properties of selected organic compounds",
      level: "L2",
      subject: "chemistry",
      assessmentType: "External",
      credits: 4,
      assessmentYear: "Current",
      status: "current",
      topics: ["IUPAC Naming & Structural Isomers", "Cis-Trans (Geometric) Isomerism", "Addition, Substitution & Elimination", "Oxidation, Acid-Base & Identification Tests"],
      overview: "Covers naming, drawing, isomerism, physical properties, and reaction pathways of alkanes, alkenes, alkynes, haloalkanes, alcohols, amines, and carboxylic acids.",
      whatAssessmentInvolves: "External exam (4 credits) featuring reaction scheme flowcharts, IUPAC naming/drawing, cis-trans justifications, Markovnikov/Zaitsev major-minor product predictions, and reagent identification tests.",
      objectives: [
        "Name and draw organic molecules up to 8 carbons, including constitutional and cis-trans isomers.",
        "Predict major and minor products for asymmetric alkene addition (Markovnikov) and elimination (Zaitsev).",
        "Design chemical test sequences (Br₂ water, acidified Cr₂O₇²⁻/MnO₄⁻, litmus, Na₂CO₃) to distinguish unknown organic liquids."
      ],
      requiredKnowledge: ["Carbon forms 4 covalent bonds", "Basic acid-base reactions"],
      formulas: [],
      terminology: [
        { term: "Cis-Trans Isomerism", def: "Requires (1) a C=C double bond preventing free rotation, AND (2) two DIFFERENT groups attached to EACH carbon of the double bond." },
        { term: "Markovnikov's Rule", def: "In addition of H-X to an unsymmetrical alkene, the H atom adds primarily to the double-bond carbon that already has MORE hydrogen atoms ('the rich get richer')." }
      ],
      learnSections: [
        {
          id: "l2-org-reagents",
          title: "Essential Level 2 Organic Reagents & Reaction Map",
          summary: "Mastering the core conversions for flowcharts and identification tests.",
          content: "Know the reagent and condition for every key transformation: Alkene → Alkane (H₂ / Pt or Ni); Alkene → Alcohol (H₂O / H⁺); Alcohol → Alkene (conc. H₂SO₄, heat); Primary Alcohol → Carboxylic Acid (Cr₂O₇²⁻/H⁺ heat: orange to green, or MnO₄⁻/H⁺: purple to colourless); Haloalkane → Alcohol (KOH(aq)); Haloalkane → Alkene (KOH(alc), heat); Haloalkane → Amine (NH₃(alc)).",
          keyPoints: [
            "KOH(aq) causes substitution (→ alcohol); KOH(alc) causes elimination (→ alkene). Always write (aq) or (alc)!",
            "Bromine water (orange-brown) decolourises RAPIDLY with alkenes (addition) and slowly only under UV light with alkanes (substitution)."
          ]
        }
      ],
      workedExamples: [],
      commonMistakes: ["Writing 'KOH' without specifying (aq) or (alc).", "Drawing carbon atoms with 5 bonds or missing hydrogens on condensed structural formulas."],
      ameCriteria: { achieved: "Name/draw molecules and identify reaction types.", merit: "Explain geometric isomerism, major/minor products, and identification tests.", excellence: "Synthesise multi-step reaction schemes and fully justify reagent test observations and equations." },
      examTips: ["Count bonds on EVERY carbon atom you draw: each carbon must have exactly 4 bonds."],
      nzqaYears: [
        {
          year: "2025",
          exam: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exams/2025/91165-exm-2025.pdf",
          excellence: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2025/91165-exp-2025-excellence.pdf",
          merit: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2025/91165-exp-2025-merit.pdf",
          achieved: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2025/91165-exp-2025-achievement.pdf"
        }
      ]
    },
    {
      code: "AS91166",
      title: "Demonstrate understanding of chemical reactivity",
      level: "L2",
      subject: "chemistry",
      assessmentType: "External",
      credits: 4,
      assessmentYear: "Current",
      status: "current",
      topics: ["Collision Theory & Reaction Rates", "Chemical Equilibrium & Le Chatelier", "Kc Expressions & Calculations", "Acids, Bases, pH &Kw"],
      overview: "Covers collision theory (rate factors and catalysts), dynamic equilibrium, equilibrium constant Kc, Le Chatelier's Principle, and strong vs weak acids/bases with pH and Kw calculations.",
      whatAssessmentInvolves: "External exam (4 credits) testing rate explanations, equilibrium shifts, Kc calculations, and pH / [H₃O⁺] / [OH⁻] quantitative problems.",
      objectives: [
        "Explain effects of concentration, surface area, temperature, and catalysts using collision frequency and activation energy.",
        "Write Kc expressions and predict equilibrium shifts using Le Chatelier's Principle.",
        "Calculate pH, [H₃O⁺], and [OH⁻] and explain differences between strong and weak acids/bases (conductivity, rate, pH)."
      ],
      requiredKnowledge: ["Logarithms (base 10)", "Concentration c = n / V"],
      formulas: [
        { name: "pH Definition", expr: "pH = -log₁₀[H₃O⁺]", note: "And [H₃O⁺] = 10^(-pH)" },
        { name: "Ionic Product of Water", expr: "Kw = [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴", note: "At 25°C" },
        { name: "Equilibrium Constant", expr: "Kc = [Products]^coeff / [Reactants]^coeff", note: "Omit pure solids (s) and pure liquids (l)" }
      ],
      terminology: [
        { term: "Effective Collision", def: "A collision between reactant particles with sufficient kinetic energy (≥ Ea) AND correct orientation to break existing bonds." },
        { term: "Strong vs Weak Acid", def: "A strong acid (e.g. HCl) completely dissociates in water; a weak acid (e.g. CH₃COOH) only partially dissociates, establishing an equilibrium." }
      ],
      learnSections: [
        {
          id: "l2-rates-eq",
          title: "Collision Theory, Equilibrium, and pH",
          summary: "Precision wording that separates Merit from Excellence.",
          content: "When explaining temperature effects on rate, ALWAYS give BOTH reasons: (1) particles move faster, increasing collision frequency per unit time, AND (2) a greater proportion of particles now have kinetic energy ≥ activation energy (Ea), increasing the frequency of EFFECTIVE collisions. For catalysts, state they provide an alternative reaction pathway with a lower activation energy without being used up.",
          keyPoints: [
            "Only TEMPERATURE changes the numeric value of Kc; pressure and concentration shift position while Kc remains constant.",
            "Compare strong and weak acids of equal concentration by linking degree of dissociation to [H₃O⁺] (pH & reaction rate) and total free-moving ion concentration (electrical conductivity)."
          ]
        }
      ],
      workedExamples: [],
      commonMistakes: ["Including solid (s) or liquid water (l) inside a Kc expression.", "Writing that a catalyst 'lowers the activation energy' without mentioning an alternative pathway."],
      ameCriteria: { achieved: "Describe collision theory, write Kc, and compute direct pH values.", merit: "Explain Le Chatelier shifts, strong vs weak acids, and complete Kc/Kw calculations.", excellence: "Justify temperature effects on both Kc and reaction direction, and compare multiple acid/base solutions completely." },
      examTips: ["Always write balanced proton-transfer equations with water (using ⇌ for weak acids/bases and → for strong)."],
      nzqaYears: [
        {
          year: "2025",
          exam: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exams/2025/91166-exm-2025.pdf",
          excellence: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2025/91166-exp-2025-excellence.pdf",
          merit: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2025/91166-exp-2025-merit.pdf",
          achieved: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2025/91166-exp-2025-achievement.pdf"
        }
      ]
    },
    {
      code: "AS91390",
      title: "Demonstrate understanding of thermochemical principles and the properties of particles and substances",
      level: "L3",
      subject: "chemistry",
      assessmentType: "External",
      credits: 5,
      assessmentYear: "Current",
      status: "current",
      topics: ["Electron Configurations (s,p,d)", "Periodic Trends (IE, Radius, EN)", "Expanded Octet Shapes & Intermolecular Forces", "Hess's Law, Calorimetry & Entropy"],
      overview: "NCEA Level 3 Chemistry external (5 credits) deepening atomic structure, periodic trends, intermolecular forces (temporary/permanent dipoles, hydrogen bonding), Hess's Law, calorimetry, and entropy spontaneity.",
      whatAssessmentInvolves: "External written exam (5 credits) combining periodic-trend justifications, intermolecular force boiling-point comparisons, and quantitative thermochemistry.",
      objectives: [
        "Write s, p, d electron configurations for atoms and transition-metal ions (removing 4s before 3d!).",
        "Explain atomic/ionic radius, ionisation energy, and electronegativity trends using nuclear charge, energy levels, and shielding.",
        "Apply Hess's Law, calorimetry (q = mcΔT), and entropy changes (ΔS system & surroundings) to justify spontaneity."
      ],
      requiredKnowledge: ["AS91164 Level 2 Structure, Bonding & Energy"],
      formulas: [
        { name: "Calorimetry", expr: "q = m · c · ΔT,   ΔrH = -q / n", note: "Watch J vs kJ conversion (divide by 1000)" },
        { name: "Hess's Law", expr: "ΔrH° = Σ ΔfH°(products) - Σ ΔfH°(reactants)", note: "Standard enthalpies of formation of elements = 0" }
      ],
      terminology: [{ term: "Entropy (ΔS)", def: "Measure of dispersal of matter and energy; increases when solids dissolve, liquids vaporise, or gas moles increase." }],
      learnSections: [
        {
          id: "l3-chem-thermo",
          title: "Intermolecular Forces and Hess's Law",
          summary: "Explaining boiling point differences with exact intermolecular language.",
          content: "Always name EVERY intermolecular force present in BOTH substances being compared (temporary dipole-dipole attractions exist in ALL molecules and increase with molar mass / electron cloud size; permanent dipoles exist in polar molecules; hydrogen bonding occurs when H is directly bonded to N, O, or F). Never say covalent bonds break on boiling.",
          keyPoints: ["For transition metal cations like Fe²⁺, remove 4s electrons BEFORE 3d electrons."]
        }
      ],
      workedExamples: [],
      commonMistakes: ["Forgetting to convert q from Joules to kiloJoules before dividing by moles.", "Forgetting that temporary dipole forces increase with molar mass."],
      ameCriteria: { achieved: "Write electron configurations, name shapes/IMFs, and perform basic calorimetry.", merit: "Explain periodic trends, IMFs, and Hess's Law steps accurately.", excellence: "Compare complex boiling points, solve multi-step Hess/calorimetry problems, and justify spontaneity via ΔH and ΔS." },
      examTips: ["Check signs on exothermic calorimetry: temperature rise means ΔrH is NEGATIVE."],
      nzqaYears: []
    },
    {
      code: "93102",
      title: "New Zealand Scholarship Chemistry",
      level: "Scholarship",
      subject: "chemistry",
      assessmentType: "External",
      credits: 0,
      assessmentYear: "Current",
      status: "current",
      topics: ["Integrated Quantitative Stoichiometry", "Advanced Organic Synthesis & Spectroscopy", "Thermodynamics & Aqueous Equilibria"],
      overview: "New Zealand Scholarship Chemistry integrates thermochemistry, equilibrium, organic synthesis, spectroscopy (IR, MS, ¹³C NMR), and stoichiometry in unseen research-style problems.",
      whatAssessmentInvolves: "3-hour external examination testing multi-step quantitative chemistry and logical structure elucidation.",
      objectives: ["Deduce unknown organic structures from combined spectral and chemical evidence.", "Synthesise equilibrium, redox, and thermodynamic reasoning."],
      requiredKnowledge: ["Complete Level 3 Chemistry (AS91390, AS91391, AS91392, AS91393)"],
      formulas: [],
      terminology: [{ term: "Structure Elucidation", def: "Combining formula, IR peaks, mass spec fragments, ¹³C NMR environments, and chemical tests to prove an exact structure." }],
      learnSections: [
        {
          id: "schol-chem",
          title: "Systematic Spectroscopy & Multi-Step Problem Solving",
          summary: "Keeping quantitative and spectral arguments airtight.",
          content: "Calculate Degree of Unsaturation (IHD) first whenever given a molecular formula. Cross-check every proposed functional group against ALL three spectra (IR, MS, NMR) and chemical test results: if one peak contradicts your structure, revise before committing.",
          keyPoints: ["Show every mole step clearly with units so partial credit is preserved."]
        }
      ],
      workedExamples: [],
      commonMistakes: ["Ignoring one piece of spectroscopic evidence that rules out a proposed isomer."],
      ameCriteria: { achieved: "Graded N, Scholarship, or Outstanding.", merit: "Consistent multi-concept chemical accuracy.", excellence: "Exceptional quantitative precision and complete structural/equilibrium synthesis." },
      examTips: ["Track units rigorously in every calculation."],
      nzqaYears: []
    },

    // =========================================================================
    // PHYSICS (L1, L2, L3, Scholarship)
    // =========================================================================
    {
      code: "AS92047",
      title: "Demonstrate understanding of a physical system using energy concepts",
      level: "L1",
      subject: "physics",
      assessmentType: "External",
      credits: 5,
      assessmentYear: "2024 to Current",
      status: "current",
      topics: ["Energy Conservation & Transfers", "Work & Power", "Thermal Energy & Specific Heat", "Electrical Power & Efficiency"],
      overview: "Current NCEA Level 1 Physics, Earth and Space Science external examining how energy is conserved, transferred, and transformed in mechanical, thermal, and electrical systems.",
      whatAssessmentInvolves: "External exam applying conservation of energy, work/power calculations, thermal heat transfer, and efficiency analysis to real systems.",
      objectives: [
        "Apply conservation of energy to connect kinetic, gravitational potential, thermal, and electrical energy.",
        "Calculate work, power, specific heat energy (Q = mcΔT), and efficiency."
      ],
      requiredKnowledge: ["Rearranging 3-variable formulas", "SI units (J, W, kg, s, °C)"],
      formulas: [
        { name: "Kinetic Energy", expr: "Ek = ½ m v²", note: "Measured in Joules (J)" },
        { name: "Gravitational Potential", expr: "Ep = m g Δh", note: "g = 9.8 or 10 m s⁻² as specified" },
        { name: "Power", expr: "P = E / t  =  V I", note: "Measured in Watts (J s⁻¹)" }
      ],
      terminology: [{ term: "Efficiency", def: "Useful output energy divided by total input energy, expressed as a decimal or percentage." }],
      learnSections: [
        {
          id: "l1-phys-energy",
          title: "Tracking Energy Transformations Clearly",
          summary: "Accounting for 'lost' energy as thermal energy via friction or resistance.",
          content: "Energy is never destroyed; in real systems, efficiency is below 100% because friction or electrical resistance transforms some input energy into thermal energy dissipated to the surroundings.",
          keyPoints: ["Always check units before substituting (convert kJ to J, minutes to seconds, grams to kg)."]
        }
      ],
      workedExamples: [],
      commonMistakes: ["Saying energy is 'lost' or 'used up' rather than transformed into thermal energy."],
      ameCriteria: { achieved: "Identify energy forms and perform single-step calculations.", merit: "Link energy conservation across multi-step calculations and explain efficiency.", excellence: "Analyse complex physical systems integrating multiple energy domains." },
      examTips: ["List Given → Formula → Substitution → Answer + SI Units for every calculation."],
      nzqaYears: []
    },
    {
      code: "AS91170",
      title: "Demonstrate understanding of waves",
      level: "L2",
      subject: "physics",
      assessmentType: "External",
      credits: 4,
      assessmentYear: "Current",
      status: "current",
      topics: ["Reflection & Curved Mirrors", "Refraction & Snell's Law / TIR", "Thin Lenses & Ray Diagrams", "Wave Diffraction & Two-Point Interference"],
      overview: "NCEA Level 2 Physics external covering geometrical optics (curved mirrors and lenses), refraction and total internal reflection, wave equations, diffraction, and two-source interference patterns.",
      whatAssessmentInvolves: "External written exam (4 credits) requiring accurate ray diagrams, mirror/lens calculations (Descartes' or Newton's formula), Snell's law, and clear interference/diffraction explanations.",
      objectives: [
        "Draw accurate ray diagrams and calculate image position, magnification, and nature (real/virtual, upright/inverted) for mirrors and lenses.",
        "Apply Snell's law (n₁ sin θ₁ = n₂ sin θ₂) and explain critical angle and total internal reflection.",
        "Explain diffraction through gaps and constructive/destructive interference using path difference."
      ],
      requiredKnowledge: ["Trigonometry (sin, inverse sin)", "Wave speed v = f λ"],
      formulas: [
        { name: "Wave Equation", expr: "v = f λ", note: "Wave speed = frequency × wavelength" },
        { name: "Snell's Law", expr: "n₁ sin θ₁ = n₂ sin θ₂", note: "Angles ALWAYS measured from the NORMAL" },
        { name: "Descartes' Formula", expr: "1/f = 1/di + 1/do", note: "Virtual images/convex mirrors/diverging lenses take NEGATIVE values" },
        { name: "Magnification", expr: "m = hi / ho = -di / do", note: "Ratio of image height to object height" }
      ],
      terminology: [
        { term: "Total Internal Reflection (TIR)", def: "Occurs when light travels from a higher-index (optically denser) medium toward a lower-index medium at an angle of incidence greater than the critical angle." },
        { term: "Path Difference", def: "Difference in distance travelled by waves from two coherent sources to a point; nλ produces constructive interference (antinode), (n - ½)λ produces destructive interference (node)." }
      ],
      diagramType: "wave-interference",
      learnSections: [
        {
          id: "l2-optics",
          title: "Curved Mirrors, Lenses, and Refraction",
          summary: "Sign conventions and normal-line discipline.",
          content: "In Descartes' formula (1/f = 1/di + 1/do), sign conventions are everything: converging mirrors (concave) and converging lenses (convex) have POSITIVE focal length f; diverging mirrors (convex) and diverging lenses (concave) have NEGATIVE f. Virtual images always have negative di. For refraction, ALWAYS measure angles from the normal line perpendicular to the boundary, never from the surface!",
          keyPoints: [
            "When light enters a higher refractive index medium, speed decreases, wavelength decreases, frequency stays CONSTANT, and the ray bends TOWARD the normal.",
            "Frequency is set by the source and NEVER changes during refraction."
          ]
        },
        {
          id: "l2-interference",
          title: "Diffraction and Two-Point Interference",
          summary: "Explaining antinodal and nodal lines using path difference.",
          content: "Diffraction is greatest when the gap width is roughly equal to (or smaller than) the wavelength. In two-source interference, waves arriving in phase (path difference = whole number of wavelengths, nλ) undergo constructive interference to form loud/bright antinodes; waves arriving 180° out of phase (path difference = (n - ½)λ) cancel out to form quiet/dark nodes.",
          keyPoints: ["Increasing frequency decreases wavelength (since v = fλ is constant), which moves antinodal lines closer together."]
        }
      ],
      workedExamples: [
        {
          title: "Finding Critical Angle for Glass-to-Air TIR",
          difficulty: "Merit",
          problem: "Calculate the critical angle for light travelling from glass (n = 1.52) into air (n = 1.00).",
          steps: [
            { step: "At the critical angle θc, the refracted angle in air is 90°.", why: "Defines the boundary condition for total internal reflection." },
            { step: "Apply Snell's law: 1.52 × sin(θc) = 1.00 × sin(90°).", why: "sin(90°) = 1." },
            { step: "Solve: sin(θc) = 1.00 / 1.52 = 0.6579, so θc = sin⁻¹(0.6579) = 41.1°.", why: "Any incidence angle larger than 41.1° undergoes total internal reflection." }
          ],
          commonError: "Swapping n₁ and n₂ and attempting sin⁻¹(1.52), which gives a calculator error."
        }
      ],
      commonMistakes: [
        "Measuring incidence and refraction angles from the surface instead of from the normal.",
        "Saying frequency changes when a wave enters a denser medium (only speed and wavelength change)."
      ],
      ameCriteria: {
        achieved: "Draw ray diagrams and perform single-step wave, Snell, or lens calculations.",
        merit: "Explain refraction, TIR, diffraction, and interference clearly with accurate multi-step calculations.",
        excellence: "Link frequency/wavelength changes to interference spacing and handle virtual/diverging optics cleanly."
      },
      examTips: ["Use a ruler for ray diagrams and draw arrow heads on every light ray."],
      nzqaYears: [
        {
          year: "2025",
          exam: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exams/2025/91170-exm-2025.pdf",
          excellence: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2025/91170-exp-2025-excellence.pdf",
          merit: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2025/91170-exp-2025-merit.pdf",
          achieved: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2025/91170-exp-2025-achievement.pdf"
        }
      ]
    },
    {
      code: "AS91171",
      title: "Demonstrate understanding of mechanics",
      level: "L2",
      subject: "physics",
      assessmentType: "External",
      credits: 6,
      assessmentYear: "Current",
      status: "current",
      topics: ["Kinematics & Projectiles", "Forces, Torque & Equilibrium", "Uniform Circular Motion", "Momentum, Impulse & Energy Conservation"],
      overview: "Flagship NCEA Level 2 Physics external (6 credits) covering 1D and 2D projectile motion, Newton's laws, static torque equilibrium, circular motion, impulse-momentum, and conservation of energy.",
      whatAssessmentInvolves: "External written exam (6 credits) combining vector calculations, free-body diagrams, and physics explanations linking formulas to real situations.",
      objectives: [
        "Solve 2D projectile motion by separating independent horizontal (constant v) and vertical (a = -9.8 m s⁻²) components.",
        "Apply Fnet = ma, torque equilibrium (Στ clockwise = Στ anticlockwise), and centripetal force (Fc = mv²/r).",
        "Use impulse (Δp = FΔt), conservation of momentum (including 2D vectors), and Hooke's law / energy conservation."
      ],
      requiredKnowledge: ["Vector trigonometry (cos / sin components)", "Algebraic rearrangement"],
      formulas: [
        { name: "Kinematics", expr: "vf = vi + at,   d = vi·t + ½at²,   vf² = vi² + 2ad", note: "Valid for constant acceleration" },
        { name: "Torque", expr: "τ = F · d", note: "d is perpendicular distance to pivot" },
        { name: "Centripetal Force", expr: "Fc = m v² / r", note: "Directed toward the centre of the circular path" },
        { name: "Impulse & Momentum", expr: "p = mv,   Δp = F · Δt", note: "Momentum is conserved if net external force = 0" },
        { name: "Elastic Potential Energy", expr: "Ep = ½ k x²,   F = -kx", note: "Springs obeying Hooke's law" }
      ],
      terminology: [
        { term: "Equilibrium", def: "Both net force equals zero (ΣF = 0, no linear acceleration) AND net torque equals zero (Στ = 0, no rotational acceleration)." },
        { term: "Impulse", def: "Change in momentum (Δp = FΔt). Extending collision time Δt for the same Δp reduces the average impact force F." }
      ],
      diagramType: "projectile-arc",
      learnSections: [
        {
          id: "l2-proj",
          title: "2D Projectile Motion and Circular Motion",
          summary: "Keeping horizontal and vertical motion strictly separate.",
          content: "In projectile motion (ignoring air resistance), the ONLY force acting is gravity downwards. Therefore horizontal velocity vx = v cos θ stays CONSTANT (ax = 0), while vertical velocity vy changes at -9.8 m s⁻². Time t is the only quantity shared by both columns! In uniform circular motion, speed is constant, but velocity continuously changes direction, meaning there is a net centripetal force pointing strictly toward the centre.",
          keyPoints: [
            "At the peak of a projectile's flight, vertical velocity vy = 0, while horizontal velocity vx is STILL non-zero.",
            "Never say 'centrifugal force pushes you outward': explain inertia (tendency to travel straight along the tangent) and inward centripetal force."
          ]
        },
        {
          id: "l2-mom-torque",
          title: "Torque Equilibrium and Impulse-Momentum",
          summary: "Choosing the smartest pivot and explaining safety features cleanly.",
          content: "For beam equilibrium problems with two supports, take torques about ONE of the supports so its unknown support force has d = 0 and disappears from the equation! For airbag/crumple-zone impulse explanations, always state the 3-step chain: (1) same change in momentum Δp, (2) time of impact Δt increases, (3) since F = Δp / Δt, average force F on the passenger decreases.",
          keyPoints: ["Always check whether momentum is conserved: state 'provided no net external force acts on the system'."]
        }
      ],
      workedExamples: [
        {
          title: "Horizontal Range of an Angled Projectile",
          difficulty: "Merit",
          problem: "A rugby ball is kicked at 18.0 m s⁻¹ at 35° above level ground. Find the total horizontal distance travelled before it lands (use g = 9.8 m s⁻²).",
          steps: [
            { step: "Split initial velocity: vx = 18 cos(35°) = 14.74 m s⁻¹; vyi = 18 sin(35°) = 10.32 m s⁻¹.", why: "Horizontal and vertical motions are independent." },
            { step: "Find time to peak (vy = 0): 0 = 10.32 - 9.8t, so t_up = 1.053 s. Total flight time t = 2 × 1.053 = 2.107 s.", why: "Level ground launch makes flight symmetrical." },
            { step: "Calculate horizontal range: d = vx × t = 14.74 × 2.107 = 31.1 m (3 s.f.).", why: "Horizontal velocity is constant throughout flight." }
          ],
          commonError: "Using full speed 18 m s⁻¹ directly in the vertical equation instead of the vertical component 18 sin(35°)."
        }
      ],
      commonMistakes: [
        "Forgetting to double the time to peak when finding total flight time of a level projectile.",
        "Drawing an extra outward arrow labelled 'centrifugal force' on a free-body diagram."
      ],
      ameCriteria: {
        achieved: "Resolve vectors and solve single-step kinematics, force, torque, or momentum calculations.",
        merit: "Solve multi-step projectile, torque equilibrium, and momentum/energy problems with accurate explanations.",
        excellence: "Handle non-level projectiles, 2D vector momentum collisions, and comprehensive linked force/energy arguments."
      },
      examTips: ["Write your knowns in separate Horizontal and Vertical columns for every projectile question."],
      nzqaYears: [
        {
          year: "2025",
          exam: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exams/2025/91171-exm-2025.pdf",
          excellence: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2025/91171-exp-2025-excellence.pdf",
          merit: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2025/91171-exp-2025-merit.pdf",
          achieved: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2025/91171-exp-2025-achievement.pdf"
        }
      ]
    },
    {
      code: "AS91524",
      title: "Demonstrate understanding of mechanical systems",
      level: "L3",
      subject: "physics",
      assessmentType: "External",
      credits: 6,
      assessmentYear: "Current",
      status: "current",
      topics: ["Centre of Mass & 2D Momentum", "Banked Curves & Conical Pendulums", "Rotational Motion & Angular Momentum", "Simple Harmonic Motion (SHM)"],
      overview: "NCEA Level 3 Physics external (6 credits) extending mechanics into translational and rotational dynamics, rotational inertia, angular momentum conservation, gravitation, and Simple Harmonic Motion.",
      whatAssessmentInvolves: "External written exam (6 credits) featuring rotational kinematics, phasor/SHM calculations, banked curves, and linked physics explanations.",
      objectives: [
        "Apply rotational kinematics, torque (τ = Iα), rotational kinetic energy (Ek = ½Iω²), and angular momentum conservation (L = Iω).",
        "Analyse Simple Harmonic Motion (a = -ω²y, T = 2π√(m/k), T = 2π√(l/g)) using equations and reference-circle phasors.",
        "Apply Newton's Law of Gravitation and satellite orbital mechanics."
      ],
      requiredKnowledge: ["AS91171 Level 2 Mechanics", "Radian angle measure"],
      formulas: [
        { name: "Angular Dynamics", expr: "τ = I α,   L = I ω,   Ek(rot) = ½ I ω²", note: "Direct rotational analogues of F=ma, p=mv, Ek=½mv²" },
        { name: "SHM Acceleration", expr: "a = -ω² y", note: "Proportional to displacement and opposite in direction" },
        { name: "Spring & Pendulum Period", expr: "T = 2π√(m/k),   T = 2π√(l/g)", note: "Independent of amplitude for ideal SHM" }
      ],
      terminology: [{ term: "Rotational Inertia (I)", def: "Resistance to angular acceleration, depending on both mass AND how far mass is distributed from the axis of rotation." }],
      learnSections: [
        {
          id: "l3-rot-shm",
          title: "Rotational Inertia and Simple Harmonic Motion",
          summary: "Explaining ice skaters, rolling cylinders, and SHM conditions.",
          content: "For a rolling object descending a ramp, gravitational potential energy splits into BOTH translational (½mv²) AND rotational (½Iω²) kinetic energy. Objects with smaller rotational inertia (mass concentrated near the centre, like a solid sphere) reach the bottom faster than hollow hoops of the same mass and radius.",
          keyPoints: ["SHM requires a restoring force proportional to displacement from equilibrium and always directed toward equilibrium."]
        }
      ],
      workedExamples: [],
      commonMistakes: ["Mixing degrees and radians in SHM phasor equations y = A sin(ωt)."],
      ameCriteria: { achieved: "Perform standard rotational, SHM, or centre-of-mass calculations.", merit: "Solve multi-step angular momentum, rolling energy, and SHM phasor problems.", excellence: "Synthesise banked-curve forces, energy/momentum conservation, and damped/driven SHM explanations." },
      examTips: ["Check your calculator is in RADIANS before using y = A sin(ωt) or v = Aω cos(ωt)."],
      nzqaYears: []
    },
    {
      code: "93103",
      title: "New Zealand Scholarship Physics",
      level: "Scholarship",
      subject: "physics",
      assessmentType: "External",
      credits: 0,
      assessmentYear: "Current",
      status: "current",
      topics: ["Mechanics & Relativity", "Electromagnetism & Induction", "Waves, Doppler & Quantum Synthesis"],
      overview: "New Zealand Scholarship Physics challenges students with unfamiliar physical scenarios requiring first-principles modelling, dimensional analysis, and multi-domain physics synthesis.",
      whatAssessmentInvolves: "3-hour external exam with 4 extended multi-part questions combining calculations and concise conceptual derivations.",
      objectives: ["Derive expressions from first principles and link mechanics, waves, electricity, and modern physics."],
      requiredKnowledge: ["Full Level 3 Physics (AS91523, AS91524, AS91526)"],
      formulas: [],
      terminology: [{ term: "First-Principles Derivation", def: "Starting from fundamental conservation laws (energy, momentum, charge, flux) to build an equation for an unfamiliar system." }],
      learnSections: [
        {
          id: "schol-phys",
          title: "First-Principles Modelling in Scholarship Physics",
          summary: "Checking limiting cases and dimensions to verify derivations.",
          content: "Whenever you derive a symbolic expression, test its units and extreme limits (for instance, what happens if m → 0 or θ → 0?). If the physics matches intuition at the extremes, your algebra is almost certainly sound.",
          keyPoints: ["Always draw a clean force or circuit diagram before writing equations."]
        }
      ],
      workedExamples: [],
      commonMistakes: ["Plugging numbers in too early instead of keeping symbols until the end."],
      ameCriteria: { achieved: "Graded N, Scholarship, or Outstanding.", merit: "Strong physical reasoning across multiple contexts.", excellence: "Rigorous derivations and deep physical insight throughout." },
      examTips: ["Keep work symbolic until the very last line to catch cancellation and avoid rounding errors."],
      nzqaYears: []
    },

    // =========================================================================
    // ENGLISH (L1, L2, L3, Scholarship)
    // =========================================================================
    {
      code: "AS91927",
      title: "Demonstrate understanding of significant aspects of unfamiliar texts",
      level: "L1",
      subject: "english",
      assessmentType: "External",
      credits: 5,
      assessmentYear: "2024 to Current",
      status: "current",
      topics: ["Close Reading", "Language Features & Effects", "Author's Purpose", "Wider Human/Society Links"],
      overview: "Current NCEA Level 1 English external assessing your ability to read unseen written texts closely, analyse how language techniques create meaning, and connect ideas to wider human experience.",
      whatAssessmentInvolves: "External examination featuring unseen prose, poetry, or non-fiction extracts with analytical close-reading questions.",
      objectives: [
        "Identify specific language features (imagery, metaphor, syntax, tone, contrast) accurately.",
        "Explain how techniques work together to develop ideas and shape reader response."
      ],
      requiredKnowledge: ["Core language techniques", "Quotation integration"],
      formulas: [],
      terminology: [
        { term: "Syntax", def: "Sentence structure and length (such as short abrupt sentences creating tension or listing creating overwhelm)." },
        { term: "Connotation", def: "The emotional and cultural associations carried by a specific word choice beyond its literal meaning." }
      ],
      learnSections: [
        {
          id: "l1-eng-unfam",
          title: "Moving from Technique Spotting to Perceptive Analysis",
          summary: "How to turn a quote into a Merit or Excellence response.",
          content: "Never stop at 'the author uses a metaphor to create an image in the reader's mind'. Instead, unpack the EXACT connotations of the image, explain what it reveals about the speaker's attitude or conflict, and link that effect to the writer's broader message about society or human nature.",
          keyPoints: ["Embed short, precise quotes (2 to 6 words) seamlessly inside your own sentences."]
        }
      ],
      workedExamples: [],
      commonMistakes: ["Using generic filler phrases like 'this draws the reader in' or 'makes the reader want to read on'."],
      ameCriteria: { achieved: "Identify techniques and describe ideas using textual evidence.", merit: "Explain convincingly how combined language features develop meaning.", excellence: "Analyse perceptively, linking writer's craft to wider human or societal truths." },
      examTips: ["Read the title and context blurb of each extract carefully: they almost always signal the central theme."],
      nzqaYears: []
    },
    {
      code: "AS91098",
      title: "Analyse specified aspect(s) of studied written text(s), supported by evidence",
      level: "L2",
      subject: "english",
      assessmentType: "External",
      credits: 4,
      assessmentYear: "Current",
      status: "current",
      topics: ["Essay Thesis & Line of Argument", "Character, Theme, Setting & Conflict", "Author's Craft & Purpose", "Beyond-the-Text Connections"],
      overview: "NCEA Level 2 English external essay standard where you analyse a studied novel, play, short stories, or poetry collection in response to an essay prompt, supported by close textual evidence.",
      whatAssessmentInvolves: "External written essay (4 credits). Choose one prompt from roughly 7 options and write a structured, evidence-rich critical essay.",
      objectives: [
        "Formulate a sharp thesis answering ALL parts of the chosen essay question.",
        "Analyse how the author's language and structural choices shape character, setting, or theme.",
        "Extend analysis beyond the text to the author's purpose and relevance to contemporary society."
      ],
      requiredKnowledge: ["Memorised short quotes from your class text", "Essay paragraph structure (PEEL / SEXY)"],
      formulas: [],
      terminology: [
        { term: "Authorial Intent / Purpose", def: "What the writer aims to critique, expose, celebrate, or warn the reader about through the text." },
        { term: "Line of Argument", def: "A developing thesis that progresses across body paragraphs rather than repeating the same point three times." }
      ],
      learnSections: [
        {
          id: "l2-eng-essay",
          title: "Building an Excellence Essay Architecture",
          summary: "Planning, thesis precision, and 'Beyond the Text' insight.",
          content: "Spend 5 to 8 minutes unpacking EVERY key word in the essay prompt (especially two-part prompts like 'Analyse how conflict revealed a flaw in society'). Build three body paragraphs that show progression (for example: initial illusion → turning point → lasting consequence). In every body paragraph, analyse HOW a technique creates meaning and WHY the author crafted it for their audience.",
          keyPoints: [
            "Integrate short quotations grammatically inside your sentences rather than dropping whole lines standalone.",
            "Avoid plot summary: assume the marker has already read the book."
          ]
        }
      ],
      workedExamples: [
        {
          title: "Upgrading an Achieved Sentence to Excellence Analysis",
          difficulty: "Excellence",
          problem: "Achieved draft: 'The author uses weather imagery like dark storm clouds to show the character is sad and angry.' Upgrade this toward Excellence.",
          steps: [
            { step: "Name the exact craft choice: Identify pathetic fallacy and specific lexical connotations.", why: "Replaces vague labels with precise literary vocabulary." },
            { step: "Connect craft to inner conflict and author's purpose: 'Through the pathetic fallacy of \"bruised, iron-grey clouds\", the author externalises the protagonist's suppressed grief, warning readers how unspoken trauma eventually eclipses rational judgement.'", why: "Links exact quotation → connotation → psychological meaning → wider human insight." }
          ],
          commonError: "Retelling what happens next in the chapter instead of unpacking the language and author's purpose."
        }
      ],
      commonMistakes: [
        "Writing a pre-memorised essay that ignores the exact wording of the chosen exam question.",
        "Retelling plot events instead of analysing writer's techniques and purpose."
      ],
      ameCriteria: {
        achieved: "Address the prompt with clear points and relevant textual evidence.",
        merit: "Develop a convincing analysis explaining how writer's choices shape meaning.",
        excellence: "Sustain a perceptive, cohesive argument integrating craft, structure, and wider human/societal insight."
      },
      examTips: ["Echo the key terms of the prompt at the start and end of every body paragraph to stay laser-focused."],
      nzqaYears: [
        {
          year: "2025",
          exam: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exams/2025/91098-exm-2025.pdf",
          excellence: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2025/91098-exp-2025-excellence.pdf",
          merit: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2025/91098-exp-2025-merit.pdf",
          achieved: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2025/91098-exp-2025-achievement.pdf"
        }
      ]
    },
    {
      code: "AS91099",
      title: "Analyse specified aspect(s) of studied visual or oral text(s), supported by evidence",
      level: "L2",
      subject: "english",
      assessmentType: "External",
      credits: 4,
      assessmentYear: "Current",
      status: "current",
      topics: ["Cinematography & Framing", "Lighting, Colour & Mise-en-scène", "Sound & Editing", "Director's Purpose"],
      overview: "NCEA Level 2 English external essay analysing a studied film, documentary, or oral text, focusing on how visual and verbal film techniques work together to communicate the director's ideas.",
      whatAssessmentInvolves: "External written essay (4 credits) requiring analysis of specific film/visual techniques (not just dialogue!) across key scenes.",
      objectives: [
        "Analyse visual and sound techniques (camera angle, shot size, lighting, diegetic/non-diegetic sound, editing).",
        "Explain how techniques work IN COMBINATION to shape audience emotion and director's message."
      ],
      requiredKnowledge: ["Film language glossary", "Key scenes from your studied film"],
      formulas: [],
      terminology: [
        { term: "Mise-en-scène", def: "Everything placed within the camera frame: costume, props, lighting, colour palette, and blocking." },
        { term: "Non-diegetic Sound", def: "Audio added in post-production (musical score, narration) that characters inside the story world cannot hear." }
      ],
      learnSections: [
        {
          id: "l2-film-combo",
          title: "Analysing Combined Film Techniques",
          summary: "Why pairing visual + sound craft unlocks Excellence.",
          content: "Directors rarely rely on a single technique in isolation. Pairing a low-angle close-up with chiaroscuro lighting and a swelling discordant non-diegetic score shows how visual and auditory craft reinforce power, isolation, or dread simultaneously.",
          keyPoints: ["Always treat the film as a deliberate construction by a director, never as real life."]
        }
      ],
      workedExamples: [],
      commonMistakes: ["Analysing a film like a novel using only plot and dialogue without discussing cinematography, sound, or editing."],
      ameCriteria: { achieved: "Identify film techniques and describe ideas in the film.", merit: "Explain convincingly how specific film techniques shape meaning and audience response.", excellence: "Analyse perceptively how combined visual/aural craft communicates the director's wider critique." },
      examTips: ["Memorise 3 to 4 pivotal scenes with 2 visual techniques + 1 sound/dialogue detail per scene."],
      nzqaYears: [
        {
          year: "2024",
          exam: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exams/2024/91099-exm-2024.pdf",
          excellence: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2024/91099-exp-2024-excellence.pdf",
          merit: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2024/91099-exp-2024-merit.pdf",
          achieved: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2024/91099-exp-2024-achievement.pdf"
        },
        {
          year: "2022",
          exam: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exams/2022/91099-exm-2022.pdf",
          excellence: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2022/91099-exp-2022-excellence.pdf",
          merit: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2022/91099-exp-2022-merit.pdf",
          achieved: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2022/91099-exp-2022-achievement.pdf"
        }
      ]
    },
    {
      code: "AS91100",
      title: "Analyse significant aspects of unfamiliar written text(s) through close reading, supported by evidence",
      level: "L2",
      subject: "english",
      assessmentType: "External",
      credits: 4,
      assessmentYear: "Current",
      status: "current",
      topics: ["Close Reading of Prose, Poetry & Non-Fiction", "Tone & Voice", "Imagery & Syntax", "Writer's Purpose"],
      overview: "Tests independent close reading of three unseen texts (typically prose, poetry, and non-fiction) under exam conditions.",
      whatAssessmentInvolves: "External exam (4 credits) with three texts in a resource booklet and focused analytical prompts for each.",
      objectives: [
        "Identify multiple language features across unseen prose, poetry, and non-fiction.",
        "Explain how tone shifts, structure, and imagery work together to convey the writer's viewpoint."
      ],
      requiredKnowledge: ["Language features glossary", "Close-reading annotation strategies"],
      formulas: [],
      terminology: [{ term: "Volta / Tone Shift", def: "A deliberate turning point in a poem or passage where mood, perspective, or pace shifts." }],
      learnSections: [
        {
          id: "l2-unfam-strat",
          title: "The 3-Pass Reading Method for Unfamiliar Texts",
          summary: "How to extract deep insight quickly in an exam.",
          content: "Pass 1: Read for overall meaning, mood, and speaker's attitude. Pass 2: Underline 3 strong, varied features (e.g. one imagery/metaphor, one sound/syntax choice, one structural contrast or tone shift). Pass 3: Write a cohesive mini-essay linking those techniques to the exact exam prompt and the author's wider message.",
          keyPoints: ["Analysing how TWO features work together or contrast is a hallmark of Excellence."]
        }
      ],
      workedExamples: [],
      commonMistakes: ["Listing 6 techniques superficially instead of deeply analysing 2 to 3 rich examples."],
      ameCriteria: { achieved: "Identify features and describe what they show.", merit: "Convincingly explain how techniques develop ideas.", excellence: "Perceptively evaluate how craft, tone, and structure shape meaning and wider human resonance." },
      examTips: ["Watch for structural shifts between the opening and closing lines of every unfamiliar text."],
      nzqaYears: [
        {
          year: "2025",
          exam: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exams/2025/91100-exm-2025.pdf",
          excellence: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2025/91100-exp-2025-excellence.pdf",
          merit: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2025/91100-exp-2025-merit.pdf",
          achieved: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2025/91100-exp-2025-achievement.pdf"
        }
      ]
    },
    {
      code: "AS91472",
      title: "Respond critically to specified aspect(s) of studied written text(s), supported by evidence",
      level: "L3",
      subject: "english",
      assessmentType: "External",
      credits: 4,
      assessmentYear: "Current",
      status: "current",
      topics: ["Critical Literary Response", "Contextual & Theoretical Lenses", "Structural Craft", "Evaluative Argument"],
      overview: "NCEA Level 3 English external requiring critical evaluation of a studied written text, moving beyond analysis into evaluating the writer's ideological choices, literary context, and artistic impact.",
      whatAssessmentInvolves: "External critical essay (4 credits). Expects sustained evaluative voice, nuanced engagement with the statement, and contextual awareness.",
      objectives: [
        "Construct a perceptive, original critical stance engaging directly with the exam statement.",
        "Evaluate how historical, cultural, or literary context shapes the text's meaning and reception."
      ],
      requiredKnowledge: ["AS91098 Level 2 Written Text Analysis"],
      formulas: [],
      terminology: [{ term: "Critical Evaluation", def: "Judging HOW effectively and WHY a writer shapes a reader's beliefs, rather than merely describing techniques." }],
      learnSections: [
        {
          id: "l3-eng-crit",
          title: "Stepping Up from Level 2 Analysis to Level 3 Criticism",
          summary: "Developing an authoritative evaluative voice.",
          content: "At Level 3, you are invited to challenge, qualify, or deepen the prompt statement. Examine how the writer's historical context and formal structure (narrative voice, framing, genre conventions) position the reader to question power, identity, or morality.",
          keyPoints: ["Challenge simplistic readings: explore ambiguity, irony, and tension inside the text."]
        }
      ],
      workedExamples: [],
      commonMistakes: ["Writing a Level 2-style theme essay without evaluating authorial craft or literary context."],
      ameCriteria: { achieved: "Respond critically to the text with supporting evidence.", merit: "Respond critically and convincingly with integrated textual analysis.", excellence: "Respond critically and perceptively with original insight, structural evaluation, and contextual depth." },
      examTips: ["Qualify the prompt in your thesis (e.g. 'While X appears true on the surface, the writer ultimately exposes Y')."],
      nzqaYears: []
    },
    {
      code: "93001",
      title: "New Zealand Scholarship English",
      level: "Scholarship",
      subject: "english",
      assessmentType: "External",
      credits: 0,
      assessmentYear: "Current",
      status: "current",
      topics: ["Close Reading Comparison (Section A)", "Genre / Author / Text Synthesis (Sections B & C)"],
      overview: "New Zealand Scholarship English evaluates mature, independent critical thinking across three essays: comparative close reading of unseen texts plus two broad literary essays.",
      whatAssessmentInvolves: "3-hour external exam with 3 essays (Section A comparative close reading, Section B genre/form, Section C broad literary/thematic synthesis).",
      objectives: ["Demonstrate independent critical voice, sophisticated synthesis across multiple texts, and agile close reading."],
      requiredKnowledge: ["Broad reading across genres and Level 3 English mastery"],
      formulas: [],
      terminology: [{ term: "Comparative Synthesis", def: "Weaving two texts together around shared ideas and contrasting stylistic craft rather than writing two separate essays." }],
      learnSections: [
        {
          id: "schol-eng",
          title: "Integrating Comparison in Section A",
          summary: "Avoiding block-by-block summaries.",
          content: "In Section A, structure paragraphs conceptually (by tone, voice, perspective, or form) so both unseen texts speak to each other inside every paragraph. Highlight where their stylistic choices converge and diverge.",
          keyPoints: ["Bring an authentic, confident critical voice rather than rigid mechanical templates."]
        }
      ],
      workedExamples: [],
      commonMistakes: ["Writing about Text A for half the essay and Text B for the second half with almost no comparison."],
      ameCriteria: { achieved: "Graded N, Scholarship, or Outstanding.", merit: "Sustained critical sophistication across all three sections.", excellence: "Outstanding originality, precision, and elegance of thought." },
      examTips: ["Keep strict timing: 60 minutes per section so no essay is rushed."],
      nzqaYears: []
    },

    // =========================================================================
    // HISTORY (L1, L2, L3, Scholarship)
    // =========================================================================
    {
      code: "AS92026",
      title: "Demonstrate understanding of historical concepts in contexts of significance to Aotearoa New Zealand",
      level: "L1",
      subject: "history",
      assessmentType: "External",
      credits: 5,
      assessmentYear: "2024 to Current",
      status: "current",
      topics: ["Cause & Effect", "Mana & Tūrangawaewae", "Whakapapa & Continuity/Change", "Significance to Aotearoa NZ"],
      overview: "Current NCEA Level 1 History external examining key historical concepts (such as mana, cause and effect, continuity and change, and significance) in Aotearoa New Zealand contexts.",
      whatAssessmentInvolves: "External assessment using historical evidence and concepts to explain events significant to Aotearoa New Zealand.",
      objectives: ["Apply historical concepts accurately using specific historical dates, people, and evidence from Aotearoa NZ."],
      requiredKnowledge: ["Core Aotearoa NZ historical contexts studied in class"],
      formulas: [],
      terminology: [{ term: "Continuity and Change", def: "Evaluating what transformed over a historical period alongside what remained persistent." }],
      learnSections: [
        {
          id: "l1-hist-concepts",
          title: "Applying Historical Concepts with Evidence",
          summary: "Anchoring abstract concepts in concrete historical facts.",
          content: "Always define how a concept operates in your exact historical event, back it up with specific dates, names, legislation, or primary quotes, and explain its lasting significance for Aotearoa New Zealand.",
          keyPoints: ["Specific names, dates, and locations turn general statements into credible history."]
        }
      ],
      workedExamples: [],
      commonMistakes: ["Defining a concept in the abstract without tying it to specific historical evidence."],
      ameCriteria: { achieved: "Describe historical concepts using relevant evidence.", merit: "Explain how concepts shaped events with detailed supporting evidence.", excellence: "Examine relationships between concepts and evaluate historical significance perceptively." },
      examTips: ["Memorise 5 to 6 exact dates, key figures, and primary quotes for your studied context."],
      nzqaYears: []
    },
    {
      code: "AS91231",
      title: "Examine sources of an historical event that is of significance to New Zealanders",
      level: "L2",
      subject: "history",
      assessmentType: "External",
      credits: 4,
      assessmentYear: "Current",
      status: "current",
      topics: ["Primary & Secondary Source Analysis", "Reliability & Usefulness", "Perspective & Bias", "Cross-Referencing Sources"],
      overview: "NCEA Level 2 History external source-examination paper assessing your ability to read unfamiliar historical sources closely, evaluate reliability, usefulness, and perspective, and cross-reference evidence.",
      whatAssessmentInvolves: "External resource-based examination (4 credits) using a booklet of primary and secondary texts, cartoons, photographs, and statistics.",
      objectives: [
        "Evaluate source origin, purpose, intended audience, reliability, and limitations.",
        "Cross-reference multiple sources to identify corroboration, contradiction, and historical gaps."
      ],
      requiredKnowledge: ["Primary vs secondary sources", "OPVL (Origin, Purpose, Value, Limitation) framework"],
      formulas: [],
      terminology: [
        { term: "Corroboration", def: "When two or more independent sources confirm the same fact or interpretation, strengthening reliability." },
        { term: "Usefulness vs Reliability", def: "Even a heavily biased source (low factual reliability) can be HIGHLY USEFUL for revealing the attitudes or propaganda of its era." }
      ],
      learnSections: [
        {
          id: "l2-hist-sources",
          title: "Mastering Reliability, Usefulness, and Cross-Referencing",
          summary: "Moving past simplistic 'this source is biased so it is bad' claims.",
          content: "Never dismiss a primary source simply because it is biased! Explain WHO produced it, WHEN, and WHY (purpose/audience), quote a specific phrase or visual detail from the source, and explain BOTH what makes it valuable to a historian AND what limitations or missing perspectives require checking another source in the booklet.",
          keyPoints: [
            "Always cite sources explicitly by label (e.g. 'Source A') and quote brief phrases.",
            "Cross-referencing ('Source C corroborates Source A's claim that..., however Source D challenges this by...') is a strong Excellence indicator."
          ]
        }
      ],
      workedExamples: [
        {
          title: "Evaluating a Biased Wartime Newspaper Editorial",
          difficulty: "Excellence",
          problem: "How should a historian evaluate a 1915 government-censored editorial urging enlistment?",
          steps: [
            { step: "Origin & Purpose: Published in 1915 under wartime censorship to boost public morale and recruitment.", why: "Establishes historical context and motive." },
            { step: "Reliability limit: Unreliable as an objective measure of soldiers' true front-line conditions or dissent.", why: "Identifies specific distortion." },
            { step: "Usefulness value: Highly useful primary evidence of official state ideology and persuasive language used on the home front.", why: "Separates usefulness from reliability for Excellence credit." }
          ],
          commonError: "Writing 'Source A is biased so it is unreliable and useless'."
        }
      ],
      commonMistakes: ["Paraphrasing sources without analysing origin, purpose, or perspective.", "Claiming a biased source has no historical value."],
      ameCriteria: { achieved: "Extract relevant evidence from sources to answer questions.", merit: "Examine sources in depth, explaining reliability, perspective, and context.", excellence: "Perceptively cross-reference sources, weigh usefulness vs reliability, and identify silent/missing perspectives." },
      examTips: ["Read the caption and provenance line beneath every source BEFORE reading the source itself."],
      nzqaYears: [
        {
          year: "2025",
          exam: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exams/2025/91231-exm-2025.pdf",
          excellence: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2025/91231-exp-2025-excellence.pdf",
          merit: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2025/91231-exp-2025-merit.pdf",
          achieved: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2025/91231-exp-2025-achievement.pdf"
        }
      ]
    },
    {
      code: "AS91233",
      title: "Examine causes and consequences of a significant historical event",
      level: "L2",
      subject: "history",
      assessmentType: "External",
      credits: 5,
      assessmentYear: "Current",
      status: "current",
      topics: ["Long-Term, Short-Term & Trigger Causes", "Immediate & Long-Term Consequences", "Causation Hierarchy", "Historical Essay Argument"],
      overview: "NCEA Level 2 History external essay (5 credits) examining the causes and consequences of a major historical event studied in class.",
      whatAssessmentInvolves: "External structured essay (5 credits) requiring balanced analysis of both causes and consequences backed by accurate historical detail.",
      objectives: [
        "Distinguish long-term structural causes, short-term catalysts, and immediate triggers.",
        "Evaluate immediate and long-term consequences across political, social, and economic dimensions."
      ],
      requiredKnowledge: ["Detailed timeline, statistics, and key figures for your studied event"],
      formulas: [],
      terminology: [{ term: "Causation Interplay", def: "Showing how underlying long-term conditions enabled a short-term trigger to ignite a major event." }],
      learnSections: [
        {
          id: "l2-hist-cc",
          title: "Weighing Causes and Consequences for Excellence",
          summary: "Turning a chronological list into an analytical argument.",
          content: "Do not just narrate a timeline. Explicitly weigh which cause was most fundamental versus which acted as the spark, and show how causes connect directly to consequences (for example, how unresolved grievances created after an event shaped decades of later political activism).",
          keyPoints: ["Maintain balanced coverage: do not write 3 pages on causes and only 1 short paragraph on consequences."]
        }
      ],
      workedExamples: [],
      commonMistakes: ["Writing narrative storytelling instead of analysing causation and consequence.", "Running out of time before thoroughly addressing consequences."],
      ameCriteria: { achieved: "Describe causes and consequences with supporting facts.", merit: "Explain in depth how causes led to the event and produced significant consequences.", excellence: "Perceptively evaluate relative importance and interconnection of causes and consequences." },
      examTips: ["Split your essay plan cleanly: Intro → 2-3 Cause paragraphs → 2-3 Consequence paragraphs → Evaluative Conclusion."],
      nzqaYears: [
        {
          year: "2023",
          exam: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exams/2023/91233-mex-2023.pdf",
          excellence: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2023/91233-exp-2023-excellence.pdf",
          achieved: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2023/91233-exp-2023-achievement.pdf"
        }
      ]
    },
    {
      code: "AS91438",
      title: "Analyse the causes and consequences of a significant historical event",
      level: "L3",
      subject: "history",
      assessmentType: "External",
      credits: 6,
      assessmentYear: "Current",
      status: "current",
      topics: ["Historiography & Debates", "Complex Multi-Factor Causation", "Short vs Long-Term Legacy"],
      overview: "NCEA Level 3 History external essay (6 credits) demanding sustained analytical judgement, historiographical awareness, and nuanced evaluation of causes and consequences.",
      whatAssessmentInvolves: "External essay (6 credits) integrating rich historical evidence with evaluative judgement and awareness of differing historical interpretations.",
      objectives: ["Evaluate competing causal explanations and trace complex short- and long-term legacies."],
      requiredKnowledge: ["AS91233 essay craft + detailed Level 3 topic historiography"],
      formulas: [],
      terminology: [{ term: "Historiography", def: "How historians' interpretations of an event have evolved and differed over time." }],
      learnSections: [
        {
          id: "l3-hist-essay",
          title: "Integrating Historiography Naturally",
          summary: "Using historians' debates to strengthen your own judgement.",
          content: "Referencing differing historians' perspectives (such as structural vs intentionalist views, or revisionist interpretations) elevates a Level 3 essay when you weigh their evidence and defend your own substantiated thesis.",
          keyPoints: ["Always support any historian's view with concrete primary evidence."]
        }
      ],
      workedExamples: [],
      commonMistakes: ["Name-dropping historians without explaining their argument or weighing the evidence."],
      ameCriteria: { achieved: "Analyse causes and consequences with accurate evidence.", merit: "Analyse in depth with clear causal links and balanced coverage.", excellence: "Perceptively evaluate complexity, contingency, and competing historical interpretations." },
      examTips: ["Lead every paragraph with an evaluative claim rather than a date or event description."],
      nzqaYears: []
    },
    {
      code: "93403",
      title: "New Zealand Scholarship History",
      level: "Scholarship",
      subject: "history",
      assessmentType: "External",
      credits: 0,
      assessmentYear: "Current",
      status: "current",
      topics: ["Critical Source Synthesis", "Historiographical Essay", "Independent Historical Judgement"],
      overview: "New Zealand Scholarship History requires synthesising a substantial booklet of unfamiliar primary and secondary sources into a coherent, original historiographical argument.",
      whatAssessmentInvolves: "3-hour external exam built around a themed source pack requiring critical synthesis, source interrogation, and sustained essay writing.",
      objectives: ["Weave unseen source evidence with broader historical methodology and historiographical critique."],
      requiredKnowledge: ["Mastery of Level 3 History source and essay analysis"],
      formulas: [],
      terminology: [{ term: "Historical Methodology", def: "How historians construct narratives from incomplete, contested, and perspectival archives." }],
      learnSections: [
        {
          id: "schol-hist",
          title: "Synthesising a 12+ Source Pack Without Getting Lost",
          summary: "Grouping sources by theme and tension before writing.",
          content: "Spend the first 35 minutes reading and grouping the sources into 3 or 4 thematic debates (for example: economic motives, cultural resistance, state narrative, silenced voices). Build your essay around those debates rather than walking through Source A, then Source B in order.",
          keyPoints: ["Interrogate whose voices are ABSENT from the archive as well as whose are present."]
        }
      ],
      workedExamples: [],
      commonMistakes: ["Going through sources one-by-one in alphabetical order instead of organising thematically."],
      ameCriteria: { achieved: "Graded N, Scholarship, or Outstanding.", merit: "Cohesive synthesis and critical interrogation of sources.", excellence: "Original, commanding historical argument with deep historiographical sophistication." },
      examTips: ["Group sources into thematic clusters on a planning sheet before writing a single sentence."],
      nzqaYears: []
    },

    // =========================================================================
    // GEOGRAPHY (L1, L2, L3, Scholarship)
    // =========================================================================
    {
      code: "AS91934",
      title: "Demonstrate understanding of how natural processes shape an environment",
      level: "L1",
      subject: "geography",
      assessmentType: "External",
      credits: 5,
      assessmentYear: "2024 to Current",
      status: "current",
      topics: ["Natural Processes", "Landform Evolution", "Geographic Concepts & Diagrams", "Human-Environment Links"],
      overview: "Current NCEA Level 1 Geography external examining how interacting natural processes (tectonic, climatic, fluvial, coastal, or volcanic) shape a specific real-world environment over time.",
      whatAssessmentInvolves: "External assessment using annotated maps/diagrams and specific case-study evidence to explain landscape formation.",
      objectives: ["Explain how natural processes interact spatially and temporally to create distinct landforms."],
      requiredKnowledge: ["Geographic concepts (environments, processes, change, interaction)", "Annotated sketch mapping"],
      formulas: [],
      terminology: [{ term: "Spatial & Temporal Variation", def: "How processes vary across different locations (spatial) and over different timescales from minutes to millions of years (temporal)." }],
      learnSections: [
        {
          id: "l1-geo-nat",
          title: "Annotated Diagrams and Case-Study Specificity",
          summary: "Why specific place names and numbers elevate Geography answers.",
          content: "In Geography, a clear annotated cross-section or sketch map (with title, orientation/scale, and explanatory labels) communicates spatial processes rapidly and supports Excellence explanations. Always anchor explanations in exact place names, heights, rainfall figures, or dates.",
          keyPoints: ["Integrate geographic concepts naturally throughout your paragraphs."]
        }
      ],
      workedExamples: [],
      commonMistakes: ["Drawing an unlabelled sketch without linking it into the written explanation."],
      ameCriteria: { achieved: "Describe natural processes and resulting features.", merit: "Explain in depth how processes interact to shape the environment.", excellence: "Comprehensively analyse spatial/temporal variation with integrated concepts and case-study detail." },
      examTips: ["Always include specific NZ or global place names, measurements, and dates from your class case study."],
      nzqaYears: []
    },
    {
      code: "AS91240",
      title: "Demonstrate geographic understanding of a large natural environment",
      level: "L2",
      subject: "geography",
      assessmentType: "External",
      credits: 4,
      assessmentYear: "Current",
      status: "current",
      topics: ["Characteristics of a Large Natural Environment", "Interacting Natural Processes", "Spatial & Temporal Change", "Human Interaction & Perception"],
      overview: "NCEA Level 2 Geography external investigating a major natural environment (such as the Tongariro Volcanic Centre, South Island High Country, or Amazon Basin), its natural processes, and how people interact with it.",
      whatAssessmentInvolves: "External written exam (4 credits) requiring detailed case-study evidence, annotated maps/diagrams, and integrated geographic concepts.",
      objectives: [
        "Explain how interacting natural processes (tectonic, volcanic, glacial, climatic) create spatial variation across the environment.",
        "Explain how different groups of people perceive, use, and modify the environment over time."
      ],
      requiredKnowledge: ["Detailed case study statistics, landforms, and timelines", "Geographic concepts"],
      formulas: [],
      terminology: [
        { term: "Environments & Interaction", def: "Core NZ Geography concepts describing how natural and cultural elements influence one another." },
        { term: "Kaitiakitanga", def: "Māori guardianship and sustainable stewardship of natural environments." }
      ],
      learnSections: [
        {
          id: "l2-geo-lne",
          title: "Structuring Case-Study Excellence in AS91240",
          summary: "Combining spatial detail, process chains, and geographic concepts.",
          content: "Every paragraph should weave together (1) a specific named feature/sub-region with real data (elevation, rainfall, eruption year), (2) the exact natural process chain operating there, and (3) a key geographic concept (such as Change, Processes, Environments, or Perspectives).",
          keyPoints: ["Include an annotated map or cross-section directly referenced in your prose ('As shown in Figure 1...')."]
        }
      ],
      workedExamples: [],
      commonMistakes: ["Describing features of the environment without explaining the underlying natural processes that formed them."],
      ameCriteria: { achieved: "Describe characteristics and processes of the studied environment.", merit: "Explain in depth with specific case-study evidence and diagrams.", excellence: "Comprehensively integrate geographic concepts, spatial/temporal variation, and precise case-study detail." },
      examTips: ["Prepare one clean, reproducible sketch map of your large natural environment that you can draw in 90 seconds."],
      nzqaYears: [
        {
          year: "2024",
          exam: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exams/2024/91240-exm-2024.pdf",
          excellence: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2024/91240-exp-2024-excellence.pdf",
          merit: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2024/91240-exp-2024-merit.pdf",
          achieved: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2024/91240-exp-2024-achievement.pdf"
        }
      ]
    },
    {
      code: "AS91242",
      title: "Demonstrate geographic understanding of differences in development",
      level: "L2",
      subject: "geography",
      assessmentType: "External",
      credits: 4,
      assessmentYear: "Current",
      status: "current",
      topics: ["Development Indicators (GDP, HDI, GINI)", "Natural & Cultural Factors", "Cumulative Causation", "Strategies to Reduce Inequality"],
      overview: "NCEA Level 2 Geography external examining how development is measured, why uneven development arises within or between countries, and how strategies aim to reduce disparities.",
      whatAssessmentInvolves: "External written exam (4 credits) using comparative case-study statistics (e.g. comparing regions within a country or two contrasting nations).",
      objectives: [
        "Compare objective (GDP per capita, life expectancy, literacy, HDI) and subjective indicators of wellbeing.",
        "Explain how natural factors (climate, resources, relief) and cultural factors (colonialism, trade, governance) interact to create uneven development."
      ],
      requiredKnowledge: ["Composite vs single indicators", "Case study comparison statistics"],
      formulas: [],
      terminology: [
        { term: "HDI (Human Development Index)", def: "Composite indicator combining life expectancy, education years, and GNI per capita (0 to 1 scale)." },
        { term: "Cumulative Causation", def: "Self-reinforcing cycle where wealthy regions attract more investment and talent while peripheral regions fall further behind." }
      ],
      learnSections: [
        {
          id: "l2-geo-dev",
          title: "Evaluating Development Indicators and Strategies",
          summary: "Why single economic metrics like GDP never tell the whole story.",
          content: "GDP per capita averages total output across the population, hiding severe income inequality (GINI), unpaid labour, environmental degradation, and cultural wellbeing. Composite indicators like HDI provide a broader picture, yet still omit political freedom and subjective wellbeing. When evaluating strategies (microfinance, education, fair trade, infrastructure), compare short-term vs long-term impacts.",
          keyPoints: ["Always compare BOTH case-study places explicitly using real statistics rather than writing about only one."]
        }
      ],
      workedExamples: [],
      commonMistakes: ["Relying only on GDP without discussing social, health, or subjective indicators of development."],
      ameCriteria: { achieved: "Describe development differences and indicators.", merit: "Explain causes of uneven development and strategies with case-study statistics.", excellence: "Comprehensively evaluate indicator limitations, interacting factors, and long-term strategy effectiveness." },
      examTips: ["Memorise a compact comparison table of 5 key stats (GDP/cap, HDI, Life Expectancy, Literacy, Infant Mortality) for your two case studies."],
      nzqaYears: [
        {
          year: "2024",
          exam: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exams/2024/91242-exm-2024.pdf",
          excellence: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2024/91242-exp-2024-excellence.pdf",
          merit: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2024/91242-exp-2024-merit.pdf",
          achieved: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2024/91242-exp-2024-achievement.pdf"
        }
      ]
    },
    {
      code: "AS91427",
      title: "Demonstrate understanding of how a cultural process shapes geographic environment(s)",
      level: "L3",
      subject: "geography",
      assessmentType: "External",
      credits: 4,
      assessmentYear: "Current",
      status: "current",
      topics: ["Cultural Processes (e.g. Tourism Development)", "Spatial & Temporal Variations", "Impacts on People & Environments"],
      overview: "NCEA Level 3 Geography external analysing how a major cultural process (commonly Tourism Development in Rotorua, Queenstown, or Bali) operates and reshapes geographic environments over space and time.",
      whatAssessmentInvolves: "External essay and diagram exam (4 credits) requiring deep spatial/temporal analysis and integrated geographic concepts.",
      objectives: ["Analyse how sub-processes of a cultural process produce spatial patterns, temporal phases, and environmental/social impacts."],
      requiredKnowledge: ["Level 2 Geography concepts & detailed Level 3 cultural process case study"],
      formulas: [],
      terminology: [{ term: "Butler's Tourism Area Life Cycle", def: "Model tracking a destination through exploration, involvement, development, consolidation, stagnation, and rejuvenation/decline." }],
      learnSections: [
        {
          id: "l3-geo-cult",
          title: "Integrating Spatial Patterns and Temporal Change",
          summary: "Moving from description to geographic analysis at Level 3.",
          content: "Show clearly how spatial zoning (such as concentrated tourist corridors vs residential fringes) evolves over distinct historical periods, and evaluate how different stakeholders experience economic benefits alongside environmental or housing pressures.",
          keyPoints: ["Use spatial terminology: linear, clustered, peripheral, concentric, concentration, dispersal."]
        }
      ],
      workedExamples: [],
      commonMistakes: ["Listing tourist attractions instead of analysing the cultural PROCESSES driving development."],
      ameCriteria: { achieved: "Describe the cultural process and its impacts.", merit: "Explain spatial/temporal variations with detailed case-study data.", excellence: "Comprehensively analyse interacting processes, stakeholder perspectives, and sustainability implications." },
      examTips: ["Label maps with spatial pattern words (clustered, linear, peripheral) directly on the diagram."],
      nzqaYears: []
    },
    {
      code: "93401",
      title: "New Zealand Scholarship Geography",
      level: "Scholarship",
      subject: "geography",
      assessmentType: "External",
      credits: 0,
      assessmentYear: "Current",
      status: "current",
      topics: ["Geographic Synthesis", "Critical Evaluation of Spatial Evidence", "Original Annotated Visuals"],
      overview: "New Zealand Scholarship Geography evaluates sophisticated geographic synthesis across an unseen resource context, requiring critical judgement and original annotated diagrams.",
      whatAssessmentInvolves: "3-hour external exam based on an unfamiliar Aotearoa/global geographic issue with maps, tables, perspectives, and policy options.",
      objectives: ["Synthesise resource data, geographic concepts, and original visuals into an authoritative critical evaluation."],
      requiredKnowledge: ["Mastery of geographic concepts, spatial analysis, and perspectives"],
      formulas: [],
      terminology: [{ term: "Geographic Perspective", def: "Worldviews (Māori, economic, environmental, social, scientific) that shape how groups value and manage places." }],
      learnSections: [
        {
          id: "schol-geo",
          title: "Using Original Synthesis Diagrams",
          summary: "Why Scholarship markers value bespoke visual models.",
          content: "Creating a crisp, original flow diagram, spatial sketch, or stakeholder matrix that synthesises multiple booklet resources demonstrates true geographic thinking beyond prose alone.",
          keyPoints: ["Weave Māori and diverse community perspectives thoughtfully alongside spatial and economic data."]
        }
      ],
      workedExamples: [],
      commonMistakes: ["Repeating resource facts without synthesising across scales (local, regional, national, global)."],
      ameCriteria: { achieved: "Graded N, Scholarship, or Outstanding.", merit: "Integrated spatial synthesis across scales.", excellence: "Authoritative critical judgement with insightful original visuals." },
      examTips: ["Explicitly analyse across multiple scales: local, regional, national, and global."],
      nzqaYears: []
    },

    // =========================================================================
    // ECONOMICS (L1, L2, L3, Scholarship)
    // =========================================================================
    {
      code: "AS92030",
      title: "Demonstrate understanding of how entities with interdependent financial relationships are affected by an event",
      level: "L1",
      subject: "economics",
      assessmentType: "External",
      credits: 5,
      assessmentYear: "2024 to Current",
      status: "current",
      topics: ["Circular Flow & Interdependence", "Households, Firms, Banks & Government", "Flow-On Effects of Economic Events"],
      overview: "Current NCEA Level 1 Commerce external examining how households, businesses, financial institutions, and government are financially interdependent and how an external shock flows through the economy.",
      whatAssessmentInvolves: "External assessment tracing direct and flow-on financial impacts across connected economic entities.",
      objectives: ["Explain real and money flows between interdependent entities and trace multi-stage impacts of a shock."],
      requiredKnowledge: ["Basic circular flow model (households, firms, government, financial sector, overseas)"],
      formulas: [],
      terminology: [{ term: "Interdependence", def: "Mutual reliance between economic groups where a financial change in one sector causes flow-on effects in others." }],
      learnSections: [
        {
          id: "l1-econ-inter",
          title: "Tracing Flow-On Chains Step by Step",
          summary: "Never jump straight from Event to Final Outcome without showing the link.",
          content: "Use explicit causal chains: Event → Direct impact on Sector A → Change in spending/income/borrowing → Flow-on impact on Sector B → Secondary feedback effect on Sector A.",
          keyPoints: ["Distinguish real flows (goods, services, labour) from money flows (wages, revenue, taxes, loans)."]
        }
      ],
      workedExamples: [],
      commonMistakes: ["Skipping intermediate links in a flow-on explanation."],
      ameCriteria: { achieved: "Describe interdependence and direct effects of an event.", merit: "Explain flow-on effects between interdependent entities clearly.", excellence: "Evaluate wider short- and long-term consequences across multiple connected entities." },
      examTips: ["Sketch a mini circular-flow arrow chain in your margin before writing your paragraph."],
      nzqaYears: []
    },
    {
      code: "AS91222",
      title: "Analyse inflation using economic concepts and models",
      level: "L2",
      subject: "economics",
      assessmentType: "External",
      credits: 4,
      assessmentYear: "Current",
      status: "current",
      topics: ["CPI & Measuring Inflation", "Demand-Pull vs Cost-Push (AD/AS Model)", "Quantity Theory of Money", "Impacts on Groups & RBNZ OCR Policy"],
      overview: "NCEA Level 2 Economics external analysing causes of inflation using the AD/AS model and Quantity Theory of Money, impacts across groups (savers, borrowers, exporters, fixed-income earners), and Reserve Bank monetary policy.",
      whatAssessmentInvolves: "External written exam (4 credits) requiring precisely labelled AD/AS diagrams, CPI calculations, and comparative evaluations of inflation causes and impacts.",
      objectives: [
        "Calculate inflation rates from CPI index numbers and distinguish inflation, disinflation, and deflation.",
        "Model demand-pull (AD right) and cost-push (AS left) inflation cleanly on AD/AS graphs.",
        "Compare impacts on savers vs borrowers, exporters vs importers, and evaluate RBNZ OCR responses."
      ],
      requiredKnowledge: ["Percentage change calculations", "Supply and demand graph shifts"],
      formulas: [
        { name: "CPI Inflation Rate", expr: "Inflation (%) = ((CPI₂ - CPI₁) / CPI₁) × 100", note: "Percentage change in general price level" },
        { name: "Quantity Theory of Money", expr: "M V = P Q", note: "If V and Q are constant, rising money supply M directly increases price level P" },
        { name: "Aggregate Demand", expr: "AD = C + I + G + (X - M)", note: "Consumption, Investment, Government spending, Net Exports" }
      ],
      terminology: [
        { term: "Disinflation vs Deflation", def: "Disinflation is a SLOWER positive rate of inflation (prices still rise, just more slowly). Deflation is a negative inflation rate (general price level falls)." },
        { term: "Official Cash Rate (OCR)", def: "The Reserve Bank of New Zealand's primary interest-rate policy tool used to keep CPI inflation within the 1% to 3% target band." }
      ],
      diagramType: "ad-as-model",
      learnSections: [
        {
          id: "l2-infl-adas",
          title: "Demand-Pull vs Cost-Push Inflation on the AD/AS Model",
          summary: "Graph accuracy and flow-on explanations that win Excellence.",
          content: "Demand-pull inflation occurs when a component of AD = C + I + G + (X - M) increases, shifting AD right from AD to AD₁: general price level rises (PL → PL₁) AND real output rises (Y → Y₁). Cost-push inflation occurs when firms' production costs rise (wages, fuel, imported inputs, GST), shifting AS left from AS to AS₁: price level rises (PL → PL₁) while real output FALLS (Y → Y₁), causing stagflation risk.",
          keyPoints: [
            "ALWAYS label axes 'Price Level (PL)' and 'Real GDP (Y)': never 'Price' and 'Quantity' on a macro AD/AS graph!",
            "Always show dashed dotted lines and arrows from PL → PL₁ and Y → Y₁."
          ]
        },
        {
          id: "l2-infl-ocr",
          title: "How the Reserve Bank Uses the OCR",
          summary: "Tracing the exact monetary transmission chain.",
          content: "When inflation exceeds the 1% to 3% target band, the RBNZ raises the OCR → commercial banks raise mortgage and deposit interest rates → households save more and borrow/spend less (C falls) while firms delay borrowing for capital goods (I falls) → AD shifts left → inflationary pressure eases. Higher NZ interest rates also attract foreign capital, appreciating the NZD, which lowers X and raises M (further reducing AD) and makes imported inputs cheaper (shifting AS right).",
          keyPoints: ["Always distinguish between 'price level' (macro) and 'price of one good' (micro)."]
        }
      ],
      workedExamples: [
        {
          title: "Calculating CPI Inflation and Identifying Disinflation",
          difficulty: "Merit",
          problem: "CPI is 1100 in Year 1, 1166 in Year 2, and 1201 in Year 3. Calculate both annual inflation rates and explain what happened between Year 2 and Year 3.",
          steps: [
            { step: "Year 1 to Year 2: ((1166 - 1100) / 1100) × 100 = 6.0%.", why: "Standard percentage change formula." },
            { step: "Year 2 to Year 3: ((1201 - 1166) / 1166) × 100 = 3.0%.", why: "Uses Year 2 as the new base." },
            { step: "Interpret correctly: This is DISINFLATION (not deflation), because the general price level still rose by 3.0%, just at a slower rate than 6.0%.", why: "NZQA examiners repeatedly test the difference between disinflation and deflation." }
          ],
          commonError: "Calling a drop from 6% to 3% 'deflation' and claiming prices fell."
        }
      ],
      commonMistakes: [
        "Labelling AD/AS axes 'P' and 'Q' instead of 'Price Level (PL)' and 'Real GDP / Output (Y)'.",
        "Confusing disinflation (falling inflation rate) with deflation (falling price level)."
      ],
      ameCriteria: {
        achieved: "Calculate CPI rates, draw basic AD/AS shifts, and describe impacts on groups.",
        merit: "Explain detailed economic flow-on chains linking AD/AS models to inflation and group impacts.",
        excellence: "Compare and evaluate multiple causes (demand-pull vs cost-push) or weigh conflicting impacts across groups and policies."
      },
      examTips: ["Reference your graph labels (PL to PL₁, Y to Y₁, AD to AD₁) directly inside your written sentences."],
      nzqaYears: [
        {
          year: "2025",
          exam: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exams/2025/91222-exm-2025.pdf",
          excellence: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2025/91222-exp-2025-excellence.pdf",
          merit: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2025/91222-exp-2025-merit.pdf",
          achieved: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2025/91222-exp-2025-achievement.pdf"
        }
      ]
    },
    {
      code: "AS91223",
      title: "Analyse international trade using economic concepts and models",
      level: "L2",
      subject: "economics",
      assessmentType: "External",
      credits: 4,
      assessmentYear: "Current",
      status: "current",
      topics: ["Two-Country & Price-Taker Trade Models", "Exchange Rates (FOREX Market)", "Tariffs & Free Trade Agreements", "Current Account & Balance of Trade"],
      overview: "NCEA Level 2 Economics external analysing why New Zealand trades, modelling exports and imports with price-taker diagrams, explaining NZD exchange rate movements, and evaluating trade policies.",
      whatAssessmentInvolves: "External written exam (4 credits) using price-taker supply/demand diagrams, FOREX ($NZ) graphs, and flow-on analyses for NZ exporters, importers, consumers, and producers.",
      objectives: [
        "Model NZ as a price taker for exports (Pw > Pe) and imports (Pw < Pe) and show effects of world price changes or tariffs.",
        "Model NZD appreciation and depreciation on a foreign exchange market diagram and link to export receipts and import payments."
      ],
      requiredKnowledge: ["Supply and demand equilibrium", "Basic NZ trade context (dairy, tourism, manufactured imports)"],
      formulas: [
        { name: "Balance on Goods", expr: "Balance on Goods = Export Receipts (X) - Import Payments (M)", note: "Surplus if X > M, Deficit if M > X" },
        { name: "Terms of Trade Index", expr: "ToT = (Export Price Index / Import Price Index) × 1000", note: "Measures purchasing power of exports in terms of imports" }
      ],
      terminology: [
        { term: "Appreciation of $NZ", def: "An increase in the value of the New Zealand dollar relative to foreign currencies under a floating exchange rate; makes NZ exports more expensive overseas and imports cheaper in NZ." }
      ],
      learnSections: [
        {
          id: "l2-trade-forex",
          title: "Exchange Rates and the Price-Taker Model",
          summary: "Avoiding reversed shifts on FOREX and trade graphs.",
          content: "In the market for $NZ, foreigners who want to buy NZ exports, visit NZ, or invest in NZ banks create DEMAND for $NZ. New Zealanders buying foreign imports, travelling overseas, or investing abroad create SUPPLY of $NZ. An appreciation shifts world price Pw DOWN in NZD terms on price-taker graphs, hurting NZ exporters' NZD revenue while benefiting NZ consumers buying cheaper imports.",
          keyPoints: ["Always check whether the question is about a NZ EXPORT market (Pw above NZ equilibrium) or IMPORT market (Pw below NZ equilibrium)."]
        }
      ],
      workedExamples: [],
      commonMistakes: ["Shifting Supply of $NZ instead of Demand for $NZ when overseas buyers increase demand for NZ dairy exports."],
      ameCriteria: { achieved: "Draw trade and FOREX graphs and identify winners/losers.", merit: "Explain detailed flow-on effects linking graph shifts to NZD receipts, volumes, and groups.", excellence: "Compare trade shocks or exchange-rate impacts comprehensively across exporters, importers, consumers, and the Current Account." },
      examTips: ["Label FOREX vertical axis 'Exchange Rate (e.g. $US / $NZ)' and horizontal axis 'Quantity of $NZ'."],
      nzqaYears: [
        {
          year: "2025",
          exam: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exams/2025/91223-exm-2025.pdf",
          excellence: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2025/91223-exp-2025-excellence.pdf",
          merit: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2025/91223-exp-2025-merit.pdf",
          achieved: "https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exemplars/2025/91223-exp-2025-achievement.pdf"
        }
      ]
    },
    {
      code: "AS91399",
      title: "Demonstrate understanding of the efficiency of market equilibrium",
      level: "L3",
      subject: "economics",
      assessmentType: "External",
      credits: 4,
      assessmentYear: "Current",
      status: "current",
      topics: ["Consumer & Producer Surplus", "Allocative Efficiency & Deadweight Loss", "Price Controls, Taxes & Subsidies", "Elasticity (PED, PES, YED, XED)"],
      overview: "NCEA Level 3 Economics external analysing allocative efficiency using consumer surplus, producer surplus, deadweight loss, elasticity, and government market interventions.",
      whatAssessmentInvolves: "External written exam (4 credits) requiring precision shading of CS, PS, DWL, and government tax/subsidy boxes alongside elasticity-driven incidence analysis.",
      objectives: [
        "Calculate consumer surplus, producer surplus, and deadweight loss using triangle area (½ × b × h).",
        "Analyse how PED and PES determine tax incidence and the size of deadweight loss."
      ],
      requiredKnowledge: ["Supply and demand equilibrium", "Triangle/rectangle area calculations"],
      formulas: [
        { name: "Triangle Surplus / DWL", expr: "Area = ½ × base × height", note: "Used for CS, PS, and DWL triangles" },
        { name: "Midpoint PED", expr: "PED = [(Q₂ - Q₁)/(Q₂ + Q₁)] / [(P₂ - P₁)/(P₂ + P₁)]", note: "|PED| < 1 inelastic; |PED| > 1 elastic" }
      ],
      terminology: [
        { term: "Allocative Efficiency", def: "Achieved when total surplus (CS + PS) is maximised and marginal social benefit equals marginal social cost (DWL = 0)." },
        { term: "Deadweight Loss (DWL)", def: "Permanent loss of net welfare (CS + PS) to society caused by under-production or over-production relative to allocative equilibrium." }
      ],
      learnSections: [
        {
          id: "l3-econ-eff",
          title: "Surplus Geometry and Elasticity Incidence",
          summary: "Linking exact shaded areas directly to economic welfare arguments.",
          content: "Whenever a per-unit tax or subsidy is imposed, the more INELASTIC side of the market bears the larger share of a tax (or receives the larger benefit of a subsidy). When demand is highly inelastic (like petrol or tobacco), a tax raises large government revenue while causing a relatively small reduction in quantity and smaller DWL.",
          keyPoints: ["Always shade and label CS, PS, Govt Revenue/Cost, and DWL cleanly on your graph and reference every label in your text."]
        }
      ],
      workedExamples: [],
      commonMistakes: ["Confusing a transfer from consumers to government (tax revenue, which stays in society) with deadweight loss (pure lost welfare)."],
      ameCriteria: { achieved: "Calculate surplus areas and describe efficiency changes.", merit: "Explain surplus transfers and DWL accurately using graph references.", excellence: "Compare interventions or evaluate how elasticity alters tax incidence, revenue, and deadweight loss." },
      examTips: ["Label every vertex on your supply/demand graph (A, B, C...) or exact dollar values so your calculations are effortless to follow."],
      nzqaYears: []
    },
    {
      code: "93402",
      title: "New Zealand Scholarship Economics",
      level: "Scholarship",
      subject: "economics",
      assessmentType: "External",
      credits: 0,
      assessmentYear: "Current",
      status: "current",
      topics: ["Microeconomic Market Failure & Policy Evaluation", "Macroeconomic Policy Trade-Offs", "Current NZ Economic Context"],
      overview: "New Zealand Scholarship Economics examines high-level policy evaluation integrating microeconomic efficiency, equity, externalities, and macroeconomic stabilisation in real Aotearoa New Zealand contexts.",
      whatAssessmentInvolves: "3-hour external examination with 3 extended economic policy essays supported by advanced diagrams.",
      objectives: ["Evaluate policy trade-offs (efficiency vs equity, inflation vs unemployment, short-run vs long-run) using integrated micro and macro models."],
      requiredKnowledge: ["Full Level 3 Economics (AS91399, AS91400, AS91403)"],
      formulas: [],
      terminology: [{ term: "Policy Trade-Off", def: "Situations where achieving one economic objective (e.g. lowering inflation) incurs an opportunity cost on another (e.g. higher short-term unemployment)." }],
      learnSections: [
        {
          id: "schol-econ",
          title: "Evaluating Trade-Offs and Real-World Limitations",
          summary: "Moving from textbook diagrams to genuine economic judgement.",
          content: "Scholarship Economics rewards nuanced evaluation: after presenting an accurate model (e.g. Pigouvian carbon tax or contractionary monetary policy), interrogate its real-world limitations: time lags, regressive equity effects, information failure, or international competitiveness: and weigh complementary policies.",
          keyPoints: ["Always support essays with crisp, fully labelled models integrated into your prose."]
        }
      ],
      workedExamples: [],
      commonMistakes: ["Presenting only one side of a policy without weighing equity, efficiency, and long-run trade-offs."],
      ameCriteria: { achieved: "Graded N, Scholarship, or Outstanding.", merit: "Strong integration of models and policy evaluation.", excellence: "Insightful, balanced macroeconomic and microeconomic synthesis grounded in NZ reality." },
      examTips: ["Always weigh Efficiency, Equity, Short-Run vs Long-Run, and Unintended Consequences."],
      nzqaYears: []
    }
  ];

  // Preserved & expanded NCEA Glossary from nceaexp
  const NCEA_GLOSSARY = [
    { term: "Achievement Standard (AS)", cat: "core", def: "Curriculum-based standard graded Not Achieved, Achieved, Merit, or Excellence. Counts toward NCEA, endorsements, and University Entrance." },
    { term: "CAA (Common Assessment Activity)", cat: "assessment", def: "Online external tests sat at school (typically Term 2 and Term 3) to assess the 20-credit Literacy and Numeracy Co-requisite." },
    { term: "Certificate Endorsement", cat: "pathway", def: "Recognition on an NCEA Level 1, 2, or 3 certificate for 50+ Excellence credits (Excellence) or 50+ Merit and Excellence credits combined (Merit). Can be earned over multiple years." },
    { term: "Co-Requisite (Literacy and Numeracy)", cat: "core", def: "Mandatory one-off 20-credit requirement (5 Reading, 5 Writing, 10 Numeracy) sitting outside your 60 subject credits, needed for any NCEA certificate." },
    { term: "Course Endorsement", cat: "pathway", def: "Subject-level honour for 14+ credits in one course in a single year (Achieved, Merit, or Excellence), with at least 3 internal and 3 external credits at that grade (unless exempt)." },
    { term: "Credit", cat: "core", def: "A measure of learning volume (roughly 10 hours per credit). Passing a standard at A, M, or E permanently awards all of its credits." },
    { term: "Cut Score", cat: "assessment", def: "The annual score boundary (usually out of 24 across three 0 to 8 questions) set by NZQA to separate NA, A, M, and E on an external exam." },
    { term: "Derived Grade", cat: "assessment", def: "An external exam grade awarded from verified school mock exam evidence if illness, injury, or bereavement prevents you sitting a November exam." },
    { term: "External Assessment", cat: "assessment", def: "Assessments marked independently by NZQA markers, including November exams, digital assessments, and submitted Art or Technology portfolios." },
    { term: "FAO (Further Assessment Opportunity)", cat: "assessment", def: "A brand-new second assessment task for an internal standard after further teaching (max 1 per standard per year if offered). Can earn up to Excellence." },
    { term: "Internal Assessment", cat: "assessment", def: "Coursework assessed at school during the year (essays, experiments, speeches, practicals) and marked by teachers under NZQA moderation." },
    { term: "Moderation", cat: "assessment", def: "NZQA's national quality check where independent moderators verify samples of school-marked internal assessments to keep standards consistent across NZ." },
    { term: "NSN (National Student Number)", cat: "core", def: "Your unique 9-digit New Zealand education ID used for the NZQA Learner Portal, exams, and your Record of Achievement." },
    { term: "NZQA", cat: "core", def: "New Zealand Qualifications Authority, the organisation that runs NCEA, external exams, moderation, UE, and NZ Scholarship." },
    { term: "Rank Score", cat: "pathway", def: "Score out of 320 used by NZ universities for competitive entry: best 80 Level 3 credits across up to 5 UE-approved subjects (max 24 credits per subject; E=4, M=3, A=2)." },
    { term: "Record of Achievement (ROA)", cat: "core", def: "Your official NZQA academic transcript showing all passed standards, credits, endorsements, and qualifications." },
    { term: "Reconsideration vs Review", cat: "assessment", def: "A Review (free) checks clerical and addition errors on an exam paper; a Reconsideration (small fee) gets a senior marker to completely re-mark your paper." },
    { term: "Resubmission", cat: "assessment", def: "A single opportunity on an internal assessment to fix a small error when on the NA/Achieved boundary. Highest possible grade is Achieved." },
    { term: "SAC (Special Assessment Conditions)", cat: "assessment", def: "Approved assessment support (extra time, reader/writer, computer, separate room) for students with diagnosed learning, sensory, or medical barriers." },
    { term: "Te Reo Matatini and Pāngarau", cat: "core", def: "Māori-medium literacy (32413, 32415) and numeracy (32412) standards that meet the 20-credit NCEA Co-requisite." },
    { term: "Unit Standard (US)", cat: "core", def: "Practical or vocational standard usually graded Achieved or Not Achieved only. Counts toward your 60 NCEA credits." },
    { term: "University Entrance (UE)", cat: "pathway", def: "Minimum requirement for NZ university degree entry: NCEA Level 3, 14 Level 3 credits in 3 approved subjects, UE Literacy (5R + 5W at L2+), and UE Numeracy (10 cr L1+)." },
    { term: "Vocational Pathways", cat: "pathway", def: "Six industry-aligned Level 2 awards earned by gaining 60 recommended Level 2 credits (including at least 20 sector-related credits)." }
  ];

  // Build unified index combining CORE_STANDARDS + every official standard from WSCW_COURSES
  function normalizeCode(rawCode) {
    const str = String(rawCode || "").trim();
    const m = str.match(/\b(AS|US)?\s*([0-9]{5})\b/i);
    if (!m) return null;
    const prefix = m[1] ? m[1].toUpperCase() : (str.toLowerCase().includes("us") ? "US" : "AS");
    return prefix + m[2];
  }

  function guessSubjectFromCourse(course) {
    if (EXTRA_META && EXTRA_META.matchWscwCourseToSubjectId) {
      return EXTRA_META.matchWscwCourseToSubjectId(course);
    }
    return "social-studies";
  }

  function buildFullCurriculum() {
    const byCode = {};
    const list = [];

    const combinedCore = EXTRA_META && EXTRA_META.extraStandards
      ? CORE_STANDARDS.concat(EXTRA_META.extraStandards)
      : CORE_STANDARDS;

    combinedCore.forEach((std) => {
      const enriched = Object.assign(
        {
          isCoreGuide: true,
          wscwCourses: [],
          nzqaUrl: nzqaStandardSearchUrl(std.code, std.level)
        },
        std
      );
      byCode[std.code] = enriched;
      list.push(enriched);
    });

    if (window.WSCW_COURSES) {
      const yearToLevel = { y11: "L1", y12: "L2", y13: "L3" };
      ["y11", "y12", "y13"].forEach((yr) => {
        (window.WSCW_COURSES[yr] || []).forEach((course) => {
          (course.standards || []).forEach((s) => {
            const norm = normalizeCode(s.code);
            if (!norm) return;
            const courseRef = {
              id: course.id,
              title: course.title,
              year: yr,
              faculty: course.faculty,
              ueR: !!s.ueR,
              ueW: !!s.ueW
            };
            if (byCode[norm]) {
              if (!byCode[norm].wscwCourses.some((c) => c.id === course.id)) {
                byCode[norm].wscwCourses.push(courseRef);
              }
              if (s.ueR) byCode[norm].ueRead = true;
              if (s.ueW) byCode[norm].ueWrite = true;
              return;
            }
            // Infer actual NCEA level (Springs Y11 courses often carry L2 standards)
            let inferredLevel = yearToLevel[yr];
            if (yr === "y11" && course.pathway && course.pathway.includes("2-Year Level 2")) {
              inferredLevel = "L2";
            }
            const subj = guessSubjectFromCourse(course);
            const cleanTitle = s.name || ("Standard " + norm);
            const entry = {
              code: norm,
              title: cleanTitle,
              level: inferredLevel,
              subject: subj,
              faculty: course.faculty,
              assessmentType: s.mode && s.mode.toLowerCase().includes("ext") ? "External" : "Internal",
              credits: Number(s.credits) || 0,
              assessmentYear: "Current (WSCW Course Book)",
              status: "current",
              isCoreGuide: false,
              ueRead: !!s.ueR,
              ueWrite: !!s.ueW,
              wscwCourses: [courseRef],
              topics: [course.faculty, course.title.replace(/^Level [123]\s+|^Year 11\s+/i, "")],
              overview:
                "Official NZQA standard offered in " +
                course.title +
                " (" +
                course.faculty +
                ") at Western Springs College / Ngā Puna o Waiōrea. Worth " +
                s.credits +
                " " +
                (s.mode || "Internal") +
                " credits.",
              whatAssessmentInvolves:
                (s.mode === "External"
                  ? "Externally assessed by NZQA (November examination, digital exam, or submitted portfolio)."
                  : "Internally assessed at school during the year and quality-assured through NZQA moderation."),
              objectives: [
                "Demonstrate the core knowledge and practical or analytical skills specified in " + norm + ".",
                "Meet NZQA Achievement, Merit, and Excellence evidence criteria for this standard."
              ],
              requiredKnowledge: ["Course foundations from " + course.title],
              formulas: [],
              terminology: [],
              learnSections: [
                {
                  id: norm.toLowerCase() + "-overview",
                  title: "Understanding What " + norm + " Assesses",
                  summary: "Breaking down the official standard title and evidence requirements.",
                  content:
                    "Standard " +
                    norm +
                    " (" +
                    cleanTitle +
                    ") carries " +
                    s.credits +
                    " credits and is assessed via " +
                    (s.mode || "Internal") +
                    " assessment. Use the official NZQA Assessment Search link below to read the full achievement criteria, conditions of assessment, and annotated student exemplars before starting your assessment or revision.",
                  keyPoints: [
                    "Check the exact verbs in the standard title (Describe = Achieved, Explain = Merit, Evaluate / Analyse = Excellence).",
                    "Review NZQA exemplars and your WSCW course outline for specific task conditions."
                  ]
                }
              ],
              workedExamples: [],
              commonMistakes: [
                "Not checking the official NZQA standard criteria and conditions of assessment before submitting.",
                "Stopping at description (Achieved) without adding reasoning (Merit) or critical evaluation (Excellence)."
              ],
              ameCriteria: {
                achieved: "Demonstrate sound core understanding meeting all Achievement criteria for " + norm + ".",
                merit: "Demonstrate in-depth understanding with clear reasoning and supporting evidence.",
                excellence: "Demonstrate comprehensive, perceptive mastery across all aspects of the standard."
              },
              examTips: [
                "Use the official NZQA Assessment Search link below to download verified past papers, assessment schedules, and student exemplars for " + norm + "."
              ],
              nzqaYears: [],
              nzqaUrl: nzqaStandardSearchUrl(norm, inferredLevel)
            };
            byCode[norm] = entry;
            list.push(entry);
          });
        });
      });
    }

    return { list, byCode };
  }

  const built = buildFullCurriculum();

  window.STUDYHUB_CURRICULUM = {
    subjects: SUBJECTS,
    subjectsById: SUBJECTS.reduce((acc, s) => {
      acc[s.id] = s;
      return acc;
    }, {}),
    standards: built.list,
    standardsByCode: built.byCode,
    glossary: NCEA_GLOSSARY,
    getStandard(code) {
      if (!code) return null;
      const direct = this.standardsByCode[code];
      if (direct) return direct;
      const up = String(code).trim().toUpperCase();
      if (this.standardsByCode[up]) return this.standardsByCode[up];
      if (this.standardsByCode["AS" + up]) return this.standardsByCode["AS" + up];
      if (this.standardsByCode["US" + up]) return this.standardsByCode["US" + up];
      const norm = normalizeCode(up);
      return norm ? this.standardsByCode[norm] || null : null;
    },
    getBySubject(subjectId) {
      if (subjectId === "calculus") {
        return this.standards.filter((s) => s.subject === "calculus" || ["AS91577", "AS91578", "AS91579", "AS91575", "AS91587", "93202"].includes(s.code));
      }
      if (subjectId === "statistics") {
        return this.standards.filter((s) => s.subject === "statistics" || ["AS91267", "AS91944", "AS91585", "AS91586", "AS91580", "AS91582", "AS91583"].includes(s.code));
      }
      if (subjectId === "commerce") {
        return this.standards.filter((s) => s.subject === "commerce" || ["AS92030", "AS92028", "AS92029", "AS92031"].includes(s.code));
      }
      return this.standards.filter((s) => s.subject === subjectId);
    },
    nzqaSearchUrl
  };
})();
