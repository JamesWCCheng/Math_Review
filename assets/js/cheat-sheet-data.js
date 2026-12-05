window.CHEAT_SHEET_DATA = [
  // ===== 7A =====
  {
    id: "7A-1",
    grade: "7A",
    gradeLabel: "7上 · Grade 7 Fall",
    enTitle: "Integers, Number Line, Absolute Value & Order of Operations",
    zhTitle: "負數與數線、絕對值、整數四則運算",
    summary: "Distance on the number line, absolute value properties, and strict order of operations (PEMDAS).",
    formulas: [
      "Distance between $a$ and $b$ on a number line: $|a - b|$ (always $\\ge 0$).",
      "Midpoint between $a$ and $b$: $\\dfrac{a + b}{2}$.",
      "Absolute value definition: $|x| = x$ if $x \\ge 0$, and $|x| = -x$ if $x < 0$.",
      "Sign rules: $(-)\\times(-) = (+)$, $(-)\\times(+) = (-)$. Order: Parentheses $\\to$ Exponents $\\to$ Multiply/Divide (L to R) $\\to$ Add/Subtract (L to R)."
    ],
    terms: "absolute value 絕對值 · opposite number 相反數 · midpoint 中點 · integer 整數",
    trap: "Watch parentheses with negatives! $-3^2 = -(3^2) = -9$, whereas $(-3)^2 = 9$. Also, $|x - 4| = 7$ has TWO solutions: $x = 11$ or $x = -3$.",
    example: "Find the midpoint of $A(-7)$ and $B(15)$: $\\dfrac{-7+15}{2} = 4$, and distance $= |15 - (-7)| = 22$."
  },
  {
    id: "7A-2",
    grade: "7A",
    gradeLabel: "7上 · Grade 7 Fall",
    enTitle: "Exponent Laws & Scientific Notation",
    zhTitle: "指數記法與科學記號",
    summary: "Manipulating powers with same base/exponent and writing very large or small numbers in SAT scientific notation.",
    formulas: [
      "Product & Quotient: $a^m \\cdot a^n = a^{m+n}$, $\\quad \\dfrac{a^m}{a^n} = a^{m-n}$ ($a \\ne 0$).",
      "Power of a power / product: $(a^m)^n = a^{mn}$, $\\quad (ab)^n = a^n b^n$.",
      "Zero & Negative exponents: $a^0 = 1$ ($a \\ne 0$), $\\quad a^{-n} = \\dfrac{1}{a^n}$.",
      "Scientific notation: $a \\times 10^n$ where $1 \\le |a| < 10$ and $n \\in \\mathbb{Z}$."
    ],
    terms: "base 底數 · exponent 指數 · scientific notation 科學記號 · order of magnitude 數量級",
    trap: "After multiplying or dividing in scientific notation, ALWAYS re-normalize $a$ so $1 \\le a < 10$! Example: $24 \\times 10^5 = 2.4 \\times 10^6$, and $0.35 \\times 10^{-4} = 3.5 \\times 10^{-5}$.",
    example: "$(4 \\times 10^5)(3 \\times 10^{-8}) = 12 \\times 10^{-3} = 1.2 \\times 10^{-2}$."
  },
  {
    id: "7A-3",
    grade: "7A",
    gradeLabel: "7上 · Grade 7 Fall",
    enTitle: "Factors, Multiples, Prime Factorization, GCD & LCM",
    zhTitle: "因數與倍數、質因數分解、最大公因數與最小公倍數",
    summary: "Using prime factorizations to find GCD/LCM, count factors, and solve remainder/cycle word problems.",
    formulas: [
      "If $A = p_1^{a_1} p_2^{a_2} \\cdots$ and $B = p_1^{b_1} p_2^{b_2} \\cdots$:",
      "$\\gcd(A, B) = p_1^{\\min(a_1, b_1)} p_2^{\\min(a_2, b_2)} \\cdots$ (take common primes, smallest powers).",
      "$\\text{lcm}(A, B) = p_1^{\\max(a_1, b_1)} p_2^{\\max(a_2, b_2)} \\cdots$ (take all primes, largest powers).",
      "Key identity for two positive integers: $\\gcd(A, B) \\times \\text{lcm}(A, B) = A \\times B$.",
      "Number of positive factors of $p_1^{a_1} p_2^{a_2} \\cdots$: $(a_1 + 1)(a_2 + 1)\\cdots$"
    ],
    terms: "prime factor 質因數 · relatively prime 互質 · GCD / GCF 最大公因數 · LCM 最小公倍數 · remainder 餘數",
    trap: "Word problem signal: cutting/grouping items equally into largest pieces $\\to$ GCD. Synchronizing repeating cycles/schedules $\\to$ LCM. If a number leaves remainder $r$ when divided by $a$ and $b$, add $r$ to $\\text{lcm}(a, b)$!",
    example: "Smallest positive integer leaving remainder $2$ when divided by $6$ and $8$: $\\text{lcm}(6, 8) + 2 = 24 + 2 = 26$."
  },
  {
    id: "7A-4",
    grade: "7A",
    gradeLabel: "7上 · Grade 7 Fall",
    enTitle: "Fraction Operations & Rational Expressions",
    zhTitle: "分數四則運算與數值化簡",
    summary: "Exact arithmetic with negative fractions, complex fractions, and factoring out common terms mentally.",
    formulas: [
      "Addition/Subtraction: $\\dfrac{a}{b} \\pm \\dfrac{c}{d} = \\dfrac{ad \\pm bc}{bd}$ (use $\\text{lcm}(b,d)$).",
      "Division = multiply by reciprocal: $\\dfrac{a}{b} \\div \\dfrac{c}{d} = \\dfrac{a}{b} \\cdot \\dfrac{d}{c}$.",
      "Distributive shortcut: $a \\cdot b + a \\cdot c = a(b + c)$ works for fractions too!",
      "Telescoping identity: $\\dfrac{1}{n(n+1)} = \\dfrac{1}{n} - \\dfrac{1}{n+1}$."
    ],
    terms: "numerator 分子 · denominator 分母 · reciprocal 倒數 · rational number 有理數",
    trap: "Never distribute division over a sum in the denominator: $\\dfrac{12}{3+4} \\ne \\dfrac{12}{3} + \\dfrac{12}{4}$! Also remember $-2\\dfrac{3}{4} = -2 - \\dfrac{3}{4} = -\\dfrac{11}{4}$ (NOT $-2 + \\dfrac{3}{4}$).",
    example: "$\\dfrac{7}{12}\\cdot\\left(-\\dfrac{8}{5}\\right) + \\dfrac{7}{12}\\cdot\\left(-\\dfrac{7}{5}\\right) = \\dfrac{7}{12}\\left(-\\dfrac{15}{5}\\right) = \\dfrac{7}{12}(-3) = -\\dfrac{7}{4}$."
  },
  {
    id: "7A-5",
    grade: "7A",
    gradeLabel: "7上 · Grade 7 Fall",
    enTitle: "Algebraic Simplification & Linear Equations in One Variable",
    zhTitle: "代數式化簡、解一元一次方程式與應用問題",
    summary: "Translating SAT word problems (rates, mixtures, percents, ages) into linear equations and analyzing special solution cases.",
    formulas: [
      "Standard form: $ax + b = 0$.",
      "Unique solution: $a \\ne 0 \\implies x = -\\dfrac{b}{a}$.",
      "Infinitely many solutions (identity): $0x = 0$ (both slope & constant match).",
      "No solution (contradiction): $0x = c$ where $c \\ne 0$.",
      "Percent change: $\\text{New} = \\text{Original} \\times (1 \\pm r)$."
    ],
    terms: "coefficient 係數 · constant term 常數項 · like terms 同類項 · no solution 無解 · identity 恆等式",
    trap: "On SAT: 'A 20% discount followed by a 20% increase' does NOT return to the original price: $1.00 \\times 0.80 \\times 1.20 = 0.96$ (4% net decrease)!",
    example: "If $3(2x - 1) = 6x + k$ has infinitely many solutions, expand to $6x - 3 = 6x + k \\implies k = -3$."
  },

  // ===== 7B =====
  {
    id: "7B-1",
    grade: "7B",
    gradeLabel: "7下 · Grade 7 Spring",
    enTitle: "Systems of Linear Equations in Two Variables",
    zhTitle: "二元一次聯立方程式",
    summary: "Solving $2\\times 2$ systems via substitution/elimination, finding combinations like $x+y$ directly, and checking 0/1/∞ solutions.",
    formulas: [
      "System: $\\begin{cases} a_1 x + b_1 y = c_1 \\\\ a_2 x + b_2 y = c_2 \\end{cases}$",
      "Exactly 1 solution (intersecting lines): $\\dfrac{a_1}{a_2} \\ne \\dfrac{b_1}{b_2}$.",
      "No solution (parallel lines): $\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} \\ne \\dfrac{c_1}{c_2}$.",
      "Infinitely many solutions (same line): $\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} = \\dfrac{c_1}{c_2}$."
    ],
    terms: "system of equations 聯立方程式 · substitution 代入消去法 · elimination 加減消去法 · intersecting / parallel 相交/平行",
    trap: "SAT Shortcut: When asked for $x + y$ or $3x - 2y$, try adding or subtracting the two equations directly BEFORE solving for $x$ and $y$ individually!",
    example: "Given $4x + 7y = 23$ and $3x + 2y = 12$: subtract to get $x + 5y = 11$, or add to get $7x + 9y = 35$."
  },
  {
    id: "7B-2",
    grade: "7B",
    gradeLabel: "7下 · Grade 7 Spring",
    enTitle: "Cartesian Coordinate Plane & Graphs of Linear Equations",
    zhTitle: "直角坐標與二元一次方程式的圖形",
    summary: "Slope, intercepts, quadrants, parallel/perpendicular lines, and real-world interpretation of $m$ and $b$.",
    formulas: [
      "Slope-intercept form: $y = mx + b$, where $m = \\text{slope (rate of change)}$ and $b = y\\text{-intercept (initial value)}$.",
      "Slope between $(x_1, y_1)$ and $(x_2, y_2)$: $m = \\dfrac{y_2 - y_1}{x_2 - x_1}$.",
      "From $ax + by = c$ ($b \\ne 0$): slope $m = -\\dfrac{a}{b}$, $x$-intercept $= \\left(\\dfrac{c}{a}, 0\\right)$, $y$-intercept $= \\left(0, \\dfrac{c}{b}\\right)$.",
      "Horizontal line: $y = k$ (slope $0$). Vertical line: $x = k$ (undefined slope).",
      "Parallel lines: $m_1 = m_2$. Perpendicular lines: $m_1 \\cdot m_2 = -1$."
    ],
    terms: "quadrant 象限 · slope 斜率 · x-intercept / y-intercept 截距 · origin 原點",
    trap: "Know your quadrants: Q1 $(+,+)$, Q2 $(-,+)$, Q3 $(-,-)$, Q4 $(+,-)$. Points on an axis belong to NO quadrant. Also watch units on SAT axes when computing slope!",
    example: "Line passing through $(2, 5)$ and $(6, -3)$ has $m = \\dfrac{-3-5}{6-2} = -2$, so $y - 5 = -2(x - 2) \\implies y = -2x + 9$."
  },
  {
    id: "7B-3",
    grade: "7B",
    gradeLabel: "7下 · Grade 7 Spring",
    enTitle: "Ratios, Proportions, Direct & Inverse Variation",
    zhTitle: "比與比例式（連比、正比與反比）",
    summary: "Equivalent ratios, chaining 3-part ratios $a:b:c$, and distinguishing $y=kx$ from $xy=k$.",
    formulas: [
      "Proportion property: $a:b = c:d \\iff ad = bc$ (product of means = product of extremes).",
      "Parametric trick: If $a:b:c = 2:3:5$, let $a=2k, b=3k, c=5k$ ($k \\ne 0$).",
      "Direct variation (正比): $y = kx$ ($\\dfrac{y}{x} = k$ constant, graph passes through $(0,0)$).",
      "Inverse variation (反比): $xy = k$ ($y = \\dfrac{k}{x}$, doubling $x$ halves $y$)."
    ],
    terms: "ratio 比 · proportion 比例式 · direct variation 正比 · inverse variation 反比 · constant of proportionality 比例常數",
    trap: "In $y = 2x + 5$, $y$ is linear in $x$, NOT directly proportional to $x$ because it doesn't pass through $(0,0)$! For inverse variation, if $x$ increases by $25\\%$ ($\\times \\frac{5}{4}$), $y$ becomes $\\frac{4}{5}$ of original (a $20\\%$ decrease).",
    example: "If $x:y = 3:4$ and $y:z = 6:5$, unify $y$ to $\\text{lcm}(4,6)=12$: $x:y:z = 9:12:10$."
  },
  {
    id: "7B-4",
    grade: "7B",
    gradeLabel: "7下 · Grade 7 Spring",
    enTitle: "Linear Inequalities in One Variable",
    zhTitle: "一元一次不等式與數線圖示",
    summary: "Solving inequalities, interval bounds, integer-solution counting, and modeling constraints ('at least', 'at most').",
    formulas: [
      "Flip the inequality sign whenever multiplying or dividing both sides by a NEGATIVE number.",
      "Compound inequality: $a < bx + c \\le d$ means BOTH $a < bx + c$ AND $bx + c \\le d$.",
      "Number line: open circle ($\\circ$) for $<, >$; filled circle ($\\bullet$) for $\\le, \\ge$.",
      "SAT wording: 'at least' $\\ge$ · 'at most / no more than' $\\le$ · 'fewer than' $<$ · 'more than' $>$."
    ],
    terms: "inequality 不等式 · at least 至少 · at most 至多 · integer solution 整數解",
    trap: "If $2 \\le x \\le 5$ and $-3 \\le y \\le 4$, the minimum of $x - y$ is $(\\min x) - (\\max y) = 2 - 4 = -2$, NOT $2 - (-3)$! Always pair $\\max x$ with $\\min y$ for maximum $x - y$.",
    example: "Solve $-3x + 5 \\le 17 \\implies -3x \\le 12 \\implies x \\ge -4$ (sign flips!)."
  },
  {
    id: "7B-5",
    grade: "7B",
    gradeLabel: "7下 · Grade 7 Spring",
    enTitle: "Statistics & Measures of Center (Grade 7)",
    zhTitle: "統計圖表與平均數、中位數、眾數",
    summary: "Mean, median, mode, weighted averages, and how adding/removing outliers affects each measure.",
    formulas: [
      "Mean (平均數): $\\bar{x} = \\dfrac{\\text{Sum of all values}}{n} \\implies \\text{Sum} = n \\cdot \\bar{x}$.",
      "Median (中位數): Sort data first! If $n$ is odd, position $\\frac{n+1}{2}$; if $n$ is even, average of positions $\\frac{n}{2}$ and $\\frac{n}{2}+1$.",
      "Mode (眾數): Most frequent value(s).",
      "Range (全距): $\\max - \\min$."
    ],
    terms: "mean 平均數 · median 中位數 · mode 眾數 · range 全距 · outlier 離群值",
    trap: "Outliers pull the MEAN strongly, while the MEDIAN is resistant! Always sort frequency tables or dot plots before locating the median.",
    example: "A class of $20$ students averages $75$, and $5$ more students average $90$. Combined mean $= \\dfrac{20(75)+5(90)}{25} = \\dfrac{1950}{25} = 78$."
  },
  {
    id: "7B-6",
    grade: "7B",
    gradeLabel: "7下 · Grade 7 Spring",
    enTitle: "Everyday Geometry, Symmetry, Angles & 3D Views",
    zhTitle: "生活中的幾何（線對稱、平面面積周長與三視圖）",
    summary: "Line symmetry, perpendicular bisectors, polygon area/perimeter decomposition, and front/top/side projections of 3D solids.",
    formulas: [
      "Line symmetry: Symmetry axis is the perpendicular bisector of segment $AA'$ connecting any point $A$ to its reflection $A'$.",
      "Triangle area: $\\dfrac{1}{2}bh$; Trapezoid area: $\\dfrac{(b_1 + b_2)h}{2}$; Circle: $A = \\pi r^2$, $C = 2\\pi r$.",
      "Triangle sum of interior angles $= 180^\\circ$; quadrilateral $= 360^\\circ$; regular $n$-gon interior sum $= (n-2)\\cdot 180^\\circ$.",
      "Prism/Cylinder volume $= (\\text{Base Area}) \\times \\text{Height}$."
    ],
    terms: "line of symmetry 對稱軸 · perpendicular bisector 垂直平分線 · perimeter 周長 · cross-section / view 視圖",
    trap: "In composite shapes (or cut-out corners), inner edges still count toward perimeter! When a corner is pushed outward/inward orthogonally, total perimeter often stays unchanged while area changes.",
    example: "Reflecting $(3, -5)$ across the $y$-axis gives $(-3, -5)$; reflecting across the $x$-axis gives $(3, 5)$."
  },

  // ===== 8A =====
  {
    id: "8A-1",
    grade: "8A",
    gradeLabel: "8上 · Grade 8 Fall",
    enTitle: "Special Products & Polynomial Operations",
    zhTitle: "乘法公式與多項式的四則運算",
    summary: "Algebraic identities for quick expansion/evaluation and polynomial division with remainder.",
    formulas: [
      "Sum/Difference of squares: $(a + b)(a - b) = a^2 - b^2$.",
      "Perfect squares: $(a \\pm b)^2 = a^2 \\pm 2ab + b^2$.",
      "Useful rearrangements: $a^2 + b^2 = (a + b)^2 - 2ab = (a - b)^2 + 2ab$.",
      "Polynomial division identity: $P(x) = D(x) \\cdot Q(x) + R(x)$, where $\\deg(R) < \\deg(D)$ (or $R=0$).",
      "Polynomials cannot have $x$ in the denominator, inside $\\sqrt{\\phantom{x}}$, or in an absolute value."
    ],
    terms: "polynomial 多項式 · degree 次數 · leading coefficient 首項係數 · quotient 商式 · remainder 餘式",
    trap: "$(a + b)^2 \\ne a^2 + b^2$! Don't forget the middle term $2ab$. When subtracting a polynomial, distribute the minus sign to EVERY term inside the parentheses.",
    example: "If $x + y = 9$ and $xy = 14$, then $x^2 + y^2 = 9^2 - 2(14) = 53$ and $(x - y)^2 = 53 - 28 = 25$."
  },
  {
    id: "8A-2",
    grade: "8A",
    gradeLabel: "8上 · Grade 8 Fall",
    enTitle: "Square Roots, Radicals & Pythagorean Theorem",
    zhTitle: "平方根與近似值、根式運算、畢氏定理",
    summary: "Principal square roots, simplifying/rationalizing radicals, right triangles, 3D diagonals, and distance on the coordinate plane.",
    formulas: [
      "Principal root: $\\sqrt{a^2} = |a|$ (always $\\ge 0$). Every positive $k$ has TWO square roots: $\\pm\\sqrt{k}$.",
      "Radical rules ($a,b \\ge 0$): $\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$, $\\quad \\sqrt{\\dfrac{a}{b}} = \\dfrac{\\sqrt{a}}{\\sqrt{b}}$ ($b>0$).",
      "Rationalizing conjugate: $\\dfrac{1}{\\sqrt{a} + \\sqrt{b}} = \\dfrac{\\sqrt{a} - \\sqrt{b}}{a - b}$.",
      "Pythagorean theorem: $a^2 + b^2 = c^2$ (hypotenuse $c$). Common triples: $(3,4,5)$, $(5,12,13)$, $(8,15,17)$, $(7,24,25)$.",
      "Distance between $(x_1, y_1)$ and $(x_2, y_2)$: $d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$."
    ],
    terms: "square root 平方根 · principal root 正平方根 · rationalize 有理化 · hypotenuse 斜邊 · leg 股",
    trap: "Warning: $\\sqrt{a + b} \\ne \\sqrt{a} + \\sqrt{b}$! Also check whether a given side in a triangle problem is a LEG or the HYPOTENUSE ($c$ must be the longest side).",
    example: "Distance between $(-2, 3)$ and $(4, -5)$: $\\sqrt{(4-(-2))^2 + (-5-3)^2} = \\sqrt{6^2 + (-8)^2} = 10$."
  },
  {
    id: "8A-3",
    grade: "8A",
    gradeLabel: "8上 · Grade 8 Fall",
    enTitle: "Factoring Polynomials",
    zhTitle: "因式分解（提公因式、乘法公式、十字交乘法）",
    summary: "Factoring completely via GCF, grouping, difference of squares, perfect square trinomials, and cross-multiplication.",
    formulas: [
      "Step 1 — Always factor out the GCF first! (Watch for sign flips: $b - a = -(a - b)$.)",
      "Step 2 — Two terms: $a^2 - b^2 = (a + b)(a - b)$.",
      "Step 3 — Three terms: $a^2 \\pm 2ab + b^2 = (a \\pm b)^2$, or $x^2 + (p+q)x + pq = (x+p)(x+q)$.",
      "Step 4 — Cross-multiplication for $ax^2 + bx + c = (mx + p)(nx + q)$ where $mn=a$, $pq=c$, $mq+np=b$.",
      "Step 5 — Four terms: Factor by grouping (2+2 or 3+1)."
    ],
    terms: "factorization 因式分解 · common factor 公因式 · grouping 分組分解 · cross-multiplication 十字交乘法",
    trap: "Do not stop too early! Example: $x^4 - 16 = (x^2 + 4)(x^2 - 4) = (x^2 + 4)(x + 2)(x - 2)$. Factoring is only complete when every factor has integer coefficients and cannot factor further.",
    example: "Factor $6x^2 - 11x - 10$: $(2x - 5)(3x + 2)$ because $2(2) + 3(-5) = -11$."
  },
  {
    id: "8A-4",
    grade: "8A",
    gradeLabel: "8上 · Grade 8 Fall",
    enTitle: "Quadratic Equations, Formula & Discriminant",
    zhTitle: "一元二次方程式（因式分解法、配方法、公式解、判別式與應用）",
    summary: "Solving $ax^2 + bx + c = 0$, counting real roots with $b^2 - 4ac$, Vieta's sum/product of roots, and quadratic word problems.",
    formulas: [
      "Zero-product property: $AB = 0 \\iff A = 0 \\text{ or } B = 0$.",
      "Completing the square: $x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$.",
      "Quadratic formula ($a \\ne 0$): $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$.",
      "Discriminant $\\Delta = b^2 - 4ac$: $\\Delta > 0$ (2 distinct real roots), $\\Delta = 0$ (1 repeated real root), $\\Delta < 0$ (no real roots).",
      "Sum & Product of roots (SAT favorite!): $r_1 + r_2 = -\\dfrac{b}{a}$, $\\quad r_1 r_2 = \\dfrac{c}{a}$."
    ],
    terms: "quadratic equation 一元二次方程式 · completing the square 配方法 · discriminant 判別式 · root / solution 根/解",
    trap: "NEVER divide both sides of an equation like $x^2 = 5x$ by $x$ — you will lose the solution $x = 0$! Always move everything to one side: $x^2 - 5x = 0 \\implies x(x-5)=0$. Also reject negative lengths/times in word problems.",
    example: "For $2x^2 - 12x + 7 = 0$, the sum of solutions is $-\\dfrac{-12}{2} = 6$ (no need to use the quadratic formula!)."
  },
  {
    id: "8A-5",
    grade: "8A",
    gradeLabel: "8上 · Grade 8 Fall",
    enTitle: "Statistical Data Processing (Grouped & Cumulative Data)",
    zhTitle: "統計資料處理（次數分配、相對次數、累積次數與直方/折線圖）",
    summary: "Interpreting frequency distributions, relative frequency (%), cumulative frequency, and identifying which class interval holds the median.",
    formulas: [
      "Relative Frequency ($\\text{RF}$) $= \\dfrac{\\text{Class Frequency}}{\\text{Total } N} \\times 100\\%$. Sum of all $\\text{RF} = 100\\%$.",
      "Cumulative Frequency ($\\text{CF}$) at class $k$ = sum of frequencies from the first class up through class $k$.",
      "Cumulative Relative Frequency reaches $100\\%$ at the last class.",
      "Median class: First class whose cumulative frequency reaches $\\ge \\dfrac{N}{2}$ (or cumulative RF $\\ge 50\\%$)."
    ],
    terms: "class interval 組距 · frequency 次數 · relative frequency 相對次數 · cumulative frequency 累積次數 · histogram 直方圖",
    trap: "On a cumulative frequency ogive (累積次數折線圖), the height at $x = 70$ shows how many data points are $< 70$ (or $\\le 70$), NOT the frequency of one single interval! Subtract adjacent points to find an individual interval's count.",
    example: "If $32\\%$ of students scored $< 70$ and $68\\%$ scored $< 80$, then $68\\% - 32\\% = 36\\%$ scored in $[70, 80)$."
  }
];
