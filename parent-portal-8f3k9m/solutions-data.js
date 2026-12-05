// Parent Answer Key & Detailed Solutions
window.SOLUTIONS_DATA = {
  "cumulative": [
    {
      "setNumber": 1,
      "subtitle": "Cycle 1A · Algebra, Coordinate Lines & Right Triangles",
      "focusNote": "Covers 10 units across 7上, 7下, and 8上. Pair with Set 2 to cover all 16 curriculum units.",
      "questions": [
        {
          "id": "C1-1",
          "number": 1,
          "type": "mc",
          "topic": "7A-1",
          "difficulty": "medium",
          "prompt": "On a number line, points $P$, $Q$, and $R$ represent numbers $p$, $q$, and $r$, respectively. Point $Q$ is the midpoint of segment $PR$, $|p - q| = 7$, and $p < r$. If $p + r = -8$, what is the value of $p$?",
          "options": [
            "$-11$",
            "$-4$",
            "$-1$",
            "$3$"
          ],
          "diagram": {
            "type": "number_line",
            "min": -12,
            "max": 6,
            "step": 2,
            "markers": [
              {
                "x": -11,
                "label": "P",
                "color": "#2563eb"
              },
              {
                "x": -4,
                "label": "Q",
                "color": "#059669"
              },
              {
                "x": 3,
                "label": "R",
                "color": "#2563eb"
              }
            ]
          },
          "answerLetter": "A",
          "answerText": "$-11$",
          "solution": "<p>Since $Q$ is the midpoint of $P$ and $R$, $q = \\dfrac{p + r}{2} = \\dfrac{-8}{2} = -4$.</p><p>We are given $|p - q| = 7$ and $p < r$, so $P$ lies $7$ units to the left of $Q$. Therefore, $p = -4 - 7 = -11$ (and $r = -4 + 7 = 3$).</p><p>Check: $p + r = -11 + 3 = -8$.</p>",
          "trap": "Don't stop after finding the midpoint $q = -4$, and make sure $p < r$ puts $p$ to the left of $q$."
        },
        {
          "id": "C1-2",
          "number": 2,
          "type": "mc",
          "topic": "7A-5",
          "difficulty": "medium",
          "prompt": "An electronics store marks up the wholesale price of a tablet by $25\\%$ to set its sticker price. During a weekend sale, the store offers a $20\\%$ discount off the sticker price, and a member saves an additional $\\$18$ at checkout. If the member pays $\\$382$ before tax, what was the original wholesale price?",
          "options": [
            "$\\$360$",
            "$\\$380$",
            "$\\$400$",
            "$\\$420$"
          ],
          "diagram": null,
          "answerLetter": "C",
          "answerText": "$\\$400$",
          "solution": "<p>Let $w$ be the wholesale price. After a $25\\%$ markup, the sticker price is $1.25w$.</p><p>After a $20\\%$ discount, the sale price is $0.80(1.25w) = 1.00w = w$.</p><p>Subtracting the $\\$18$ coupon gives $w - 18 = 382 \\implies w = 400$.</p>",
          "trap": "A $+25\\%$ markup followed by a $-20\\%$ discount equals $1.25 \\times 0.80 = 1.00$ of the original price, NOT $+5\\%$."
        },
        {
          "id": "C1-3",
          "number": 3,
          "type": "mc",
          "topic": "7B-2",
          "difficulty": "medium",
          "prompt": "In the $xy$-plane shown, line $\\ell$ passes through $(-2, 5)$ and $(4, -1)$. Line $m$ is parallel to line $\\ell$ and passes through $(3, 4)$. At what point does line $m$ intersect the $x$-axis?",
          "options": [
            "$(7, 0)$",
            "$(5, 0)$",
            "$(1, 0)$",
            "$(-1, 0)$"
          ],
          "diagram": {
            "type": "coordinate_grid",
            "xMin": -3,
            "xMax": 8,
            "yMin": -3,
            "yMax": 7,
            "xStep": 2,
            "yStep": 2,
            "lines": [
              {
                "x1": -3,
                "y1": 6,
                "x2": 6,
                "y2": -3,
                "color": "#2563eb",
                "label": "l",
                "lx": -1.5,
                "ly": 5.2
              }
            ],
            "points": [
              {
                "x": -2,
                "y": 5,
                "label": "(-2,5)"
              },
              {
                "x": 4,
                "y": -1,
                "label": "(4,-1)"
              }
            ]
          },
          "answerLetter": "A",
          "answerText": "$(7, 0)$",
          "solution": "<p>Slope of line $\\ell$: $m_\\ell = \\dfrac{-1 - 5}{4 - (-2)} = \\dfrac{-6}{6} = -1$.</p><p>Since $m \\parallel \\ell$, line $m$ also has slope $-1$. Passing through $(3, 4)$ gives $y - 4 = -1(x - 3) \\implies y = -x + 7$.</p><p>Set $y = 0$: $0 = -x + 7 \\implies x = 7$, so the $x$-intercept is $(7, 0)$.</p>",
          "trap": "Do not confuse the $y$-intercept $(0, 7)$ with the $x$-intercept $(7, 0)$."
        },
        {
          "id": "C1-4",
          "number": 4,
          "type": "mc",
          "topic": "7B-4",
          "difficulty": "medium",
          "prompt": "A robotics club has a total budget of at most $\\$260$ to buy sensor kits at $\\$18$ each plus a flat $\\$25$ shipping fee. If the club must also keep at least $\\$40$ in reserve for batteries, what is the maximum number of sensor kits they can order?",
          "options": [
            "$10$",
            "$11$",
            "$12$",
            "$13$"
          ],
          "diagram": null,
          "answerLetter": "A",
          "answerText": "$10$",
          "solution": "<p>Let $n$ be the number of kits. Total spending plus the $\\$40$ reserve must be at most $\\$260$:</p><p>$18n + 25 + 40 \\le 260 \\implies 18n \\le 195 \\implies n \\le 10.833\\dots$</p><p>Since $n$ is an integer, the maximum number of kits is $10$.</p>",
          "trap": "Rounding $10.83$ up to $11$ exceeds the budget ($18(11) + 65 = 263 > 260$)."
        },
        {
          "id": "C1-5",
          "number": 5,
          "type": "mc",
          "topic": "8A-1",
          "difficulty": "medium",
          "prompt": "If $x - y = 5$ and $x^2 + y^2 = 53$, what is the value of $(x + y)^2$?",
          "options": [
            "$28$",
            "$39$",
            "$67$",
            "$81$"
          ],
          "diagram": null,
          "answerLetter": "D",
          "answerText": "$81$",
          "solution": "<p>From $(x - y)^2 = x^2 - 2xy + y^2$, we have $25 = 53 - 2xy \\implies 2xy = 28$.</p><p>Then $(x + y)^2 = x^2 + 2xy + y^2 = 53 + 28 = 81$.</p>",
          "trap": "You do not need to find $x$ and $y$ separately! Use $(x+y)^2 + (x-y)^2 = 2(x^2 + y^2)$."
        },
        {
          "id": "C1-6",
          "number": 6,
          "type": "frq",
          "topic": "7A-3",
          "difficulty": "medium",
          "prompt": "A bakery packs $108$ chocolate cookies and $144$ matcha cookies into identical gift boxes so that every box has the exact same number of chocolate cookies and the exact same number of matcha cookies, with no cookies left over. What is the <strong>minimum</strong> total number of cookies in one gift box?",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$7$",
          "solution": "<p>To minimize the number of cookies per box, we maximize the number of boxes: $\\gcd(108, 144)$.</p><p>$108 = 2^2 \\cdot 3^3$ and $144 = 2^4 \\cdot 3^2$, so $\\gcd(108, 144) = 2^2 \\cdot 3^2 = 36$ boxes.</p><p>Each box holds $\\dfrac{108}{36} = 3$ chocolate cookies and $\\dfrac{144}{36} = 4$ matcha cookies, giving $3 + 4 = 7$ cookies total.</p>",
          "trap": "Make sure you answer what the question asks: cookies per box ($7$), not number of boxes ($36$)."
        },
        {
          "id": "C1-7",
          "number": 7,
          "type": "frq",
          "topic": "7B-1",
          "difficulty": "medium",
          "prompt": "If the system of equations $\\begin{cases} 3x + (k - 1)y = 12 \\\\ 6x + 8y = 2k + 14 \\end{cases}$ has <strong>infinitely many solutions</strong>, what is the value of $k$?",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$5$",
          "solution": "<p>For infinitely many solutions, both equations must represent the same line, so the ratios of coefficients and constants are equal:</p><p>$\\dfrac{3}{6} = \\dfrac{k - 1}{8} = \\dfrac{12}{2k + 14}$.</p><p>From $\\dfrac{1}{2} = \\dfrac{k - 1}{8}$, we get $k - 1 = 4 \\implies k = 5$.</p><p>Verify the constant ratio: $\\dfrac{12}{2(5) + 14} = \\dfrac{12}{24} = \\dfrac{1}{2}$, which matches.</p>",
          "trap": "Always verify the constant ratio too! If the constants don't match the same ratio, the lines are parallel (no solution) instead of identical."
        },
        {
          "id": "C1-8",
          "number": 8,
          "type": "frq",
          "topic": "7B-6",
          "difficulty": "medium",
          "prompt": "An L-shaped wooden deck is formed by removing a $4\\text{ m} \\times 3\\text{ m}$ rectangular corner from a larger $10\\text{ m} \\times 8\\text{ m}$ rectangle, as shown. (a) Find the perimeter of the deck in meters. (b) If a gallon of sealant covers $17\\text{ m}^2$, how many gallons are needed to cover the entire deck surface?",
          "options": null,
          "diagram": {
            "type": "geometry",
            "width": 320,
            "height": 210,
            "polygons": [
              {
                "points": [
                  [
                    50,
                    30
                  ],
                  [
                    250,
                    30
                  ],
                  [
                    250,
                    110
                  ],
                  [
                    170,
                    110
                  ],
                  [
                    170,
                    170
                  ],
                  [
                    50,
                    170
                  ]
                ],
                "fill": "rgba(37,99,235,0.10)"
              }
            ],
            "lines": [
              {
                "x1": 250,
                "y1": 110,
                "x2": 250,
                "y2": 170,
                "dashed": true,
                "color": "#94a3b8"
              },
              {
                "x1": 170,
                "y1": 170,
                "x2": 250,
                "y2": 170,
                "dashed": true,
                "color": "#94a3b8"
              }
            ],
            "labels": [
              {
                "x": 150,
                "y": 22,
                "text": "10 m"
              },
              {
                "x": 30,
                "y": 102,
                "text": "8 m"
              },
              {
                "x": 210,
                "y": 185,
                "text": "4 m (cut)",
                "color": "#64748b",
                "size": 11
              },
              {
                "x": 274,
                "y": 143,
                "text": "3 m",
                "color": "#64748b",
                "size": 11
              }
            ]
          },
          "answerLetter": null,
          "answerText": "(a) $36\\text{ m}$; (b) $4$ gallons",
          "solution": "<p>(a) Pushing the two inward cut segments ($4\\text{ m}$ and $3\\text{ m}$) outward restores the full $10\\text{ m} \\times 8\\text{ m}$ rectangle's boundary. Thus the perimeter is $2(10 + 8) = 36\\text{ m}$.</p><p>(b) Area $= (10 \\times 8) - (4 \\times 3) = 80 - 12 = 68\\text{ m}^2$. Gallons needed $= \\dfrac{68}{17} = 4$.</p>",
          "trap": "A pushed-in rectangular corner reduces area, NOT perimeter—remember to include the two inner edges when summing sides."
        },
        {
          "id": "C1-9",
          "number": 9,
          "type": "frq",
          "topic": "8A-2",
          "difficulty": "medium",
          "prompt": "In right triangle $ABC$ with $\\angle B = 90^\\circ$, point $D$ lies on side $BC$ such that $AB = 12$, $AD = 13$, and $AC = 20$. Find the length of segment $DC$.",
          "options": null,
          "diagram": {
            "type": "geometry",
            "width": 320,
            "height": 200,
            "polygons": [
              {
                "points": [
                  [
                    60,
                    40
                  ],
                  [
                    60,
                    165
                  ],
                  [
                    260,
                    165
                  ]
                ],
                "fill": "rgba(37,99,235,0.08)"
              }
            ],
            "lines": [
              {
                "x1": 60,
                "y1": 40,
                "x2": 122,
                "y2": 165,
                "color": "#2563eb"
              }
            ],
            "rightAngles": [
              {
                "vx": 60,
                "vy": 165,
                "ax": 60,
                "ay": 40,
                "bx": 260,
                "by": 165
              }
            ],
            "labels": [
              {
                "x": 48,
                "y": 38,
                "text": "A"
              },
              {
                "x": 48,
                "y": 175,
                "text": "B"
              },
              {
                "x": 122,
                "y": 182,
                "text": "D"
              },
              {
                "x": 268,
                "y": 175,
                "text": "C"
              },
              {
                "x": 42,
                "y": 105,
                "text": "12"
              },
              {
                "x": 105,
                "y": 98,
                "text": "13",
                "color": "#2563eb"
              },
              {
                "x": 172,
                "y": 92,
                "text": "20"
              }
            ]
          },
          "answerLetter": null,
          "answerText": "$11$",
          "solution": "<p>In right $\\triangle ABD$: $BD = \\sqrt{AD^2 - AB^2} = \\sqrt{13^2 - 12^2} = \\sqrt{25} = 5$.</p><p>In right $\\triangle ABC$: $BC = \\sqrt{AC^2 - AB^2} = \\sqrt{20^2 - 12^2} = \\sqrt{256} = 16$.</p><p>Since $D$ lies on $BC$, $DC = BC - BD = 16 - 5 = 11$.</p>",
          "trap": "Do not apply the Pythagorean theorem directly to $\\triangle ADC$ because $\\angle ADC$ is NOT a right angle!"
        },
        {
          "id": "C1-10",
          "number": 10,
          "type": "frq",
          "topic": "8A-4",
          "difficulty": "medium",
          "prompt": "The quadratic equation $2x^2 - kx + 15 = 0$ has two rational solutions, and one of the solutions is $x = \\dfrac{5}{2}$. Find the value of $k$ and the other solution.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$k = 11$; other solution is $x = 3$",
          "solution": "<p>Substitute $x = \\dfrac{5}{2}$ into the equation:</p><p>$2\\left(\\dfrac{25}{4}\\right) - k\\left(\\dfrac{5}{2}\\right) + 15 = 0 \\implies \\dfrac{55}{2} = \\dfrac{5}{2}k \\implies k = 11$.</p><p>Then $2x^2 - 11x + 15 = (2x - 5)(x - 3) = 0$, so the other solution is $x = 3$.</p>",
          "trap": "Watch the sign in $-kx$: sum of roots is $+k/2$, not $-k/2$."
        }
      ]
    },
    {
      "setNumber": 2,
      "subtitle": "Cycle 1B · Exponents, Proportions, Factoring & Grouped Data",
      "focusNote": "Completes all 16 units of Cycle 1 together with Set 1.",
      "questions": [
        {
          "id": "C2-1",
          "number": 1,
          "type": "mc",
          "topic": "7A-2",
          "difficulty": "medium",
          "prompt": "A data center processes $3.6 \\times 10^{11}$ requests per day. If each request uses $2.5 \\times 10^{-4}$ megabytes of temporary memory, how many megabytes of temporary memory are used in $5$ days, expressed in scientific notation?",
          "options": [
            "$4.5 \\times 10^{7}$",
            "$4.5 \\times 10^{8}$",
            "$9.0 \\times 10^{7}$",
            "$4.5 \\times 10^{9}$"
          ],
          "diagram": null,
          "answerLetter": "B",
          "answerText": "$4.5 \\times 10^{8}$",
          "solution": "<p>Total megabytes $= 5 \\times (3.6 \\times 10^{11}) \\times (2.5 \\times 10^{-4}) = 45 \\times 10^7 = 4.5 \\times 10^8$.</p>",
          "trap": "Don't forget to normalize $45 \\times 10^7$ to $4.5 \\times 10^8$ and multiply by $5$ days!"
        },
        {
          "id": "C2-2",
          "number": 2,
          "type": "mc",
          "topic": "7A-4",
          "difficulty": "medium",
          "prompt": "A water tank is $\\dfrac{3}{8}$ full. After $14$ liters of water are drained, the tank is $\\dfrac{1}{5}$ full. What is the total capacity of the tank, in liters?",
          "options": [
            "$64$",
            "$72$",
            "$80$",
            "$96$"
          ],
          "diagram": null,
          "answerLetter": "C",
          "answerText": "$80$",
          "solution": "<p>The $14$ liters drained equal $\\dfrac{3}{8} - \\dfrac{1}{5} = \\dfrac{7}{40}$ of the tank's capacity $C$.</p><p>$\\dfrac{7}{40}C = 14 \\implies C = 14 \\times \\dfrac{40}{7} = 80$ liters.</p>",
          "trap": "Use the common denominator $40$ instead of subtracting numerators and denominators separately."
        },
        {
          "id": "C2-3",
          "number": 3,
          "type": "mc",
          "topic": "7B-3",
          "difficulty": "medium",
          "prompt": "For a fixed budget, the number of hours $h$ a printing press can run is inversely proportional to its hourly cost $c$. If the hourly cost increases by $25\\%$, by what percent does the maximum running time $h$ decrease?",
          "options": [
            "$15\\%$",
            "$20\\%$",
            "$25\\%$",
            "$33.3\\%$"
          ],
          "diagram": null,
          "answerLetter": "B",
          "answerText": "$20\\%$",
          "solution": "<p>Inverse variation means $h \\cdot c = k$. If $c_{\\text{new}} = \\dfrac{5}{4}c$, then $h_{\\text{new}} = \\dfrac{4}{5}h = 0.80h$, a $20\\%$ decrease.</p>",
          "trap": "A $+25\\%$ increase in one variable produces a $-20\\%$ decrease (not $-25\\%$) in an inversely proportional variable."
        },
        {
          "id": "C2-4",
          "number": 4,
          "type": "mc",
          "topic": "7B-5",
          "difficulty": "medium",
          "prompt": "The mean score of $18$ students in Section A on a quiz is $82$. When $6$ students from Section B are combined with Section A, the overall mean score of all $24$ students becomes $84$. What is the mean score of the $6$ students in Section B?",
          "options": [
            "$86$",
            "$88$",
            "$90$",
            "$92$"
          ],
          "diagram": null,
          "answerLetter": "C",
          "answerText": "$90$",
          "solution": "<p>Total points for Section A $= 18 \\times 82 = 1476$; total for $24$ students $= 24 \\times 84 = 2016$.</p><p>Section B total $= 2016 - 1476 = 540$, so Section B mean $= \\dfrac{540}{6} = 90$.</p>",
          "trap": "You cannot simply average $82$ and $x$ because the group sizes ($18$ and $6$) are unequal."
        },
        {
          "id": "C2-5",
          "number": 5,
          "type": "mc",
          "topic": "8A-3",
          "difficulty": "medium",
          "prompt": "Which of the following is a factor of $3x^2 - 11x - 20$?",
          "options": [
            "$3x - 4$",
            "$x + 5$",
            "$3x + 4$",
            "$x + 4$"
          ],
          "diagram": null,
          "answerLetter": "C",
          "answerText": "$3x + 4$",
          "solution": "<p>By cross-multiplication, $3x^2 - 11x - 20 = (3x + 4)(x - 5)$ since $3(-5) + 4(1) = -11$.</p>",
          "trap": "Check the sign of the middle term: $(3x - 4)(x + 5)$ yields $+11x$, not $-11x$."
        },
        {
          "id": "C2-6",
          "number": 6,
          "type": "frq",
          "topic": "8A-5",
          "difficulty": "medium",
          "prompt": "The histogram shows the score distribution for $40$ students on a science test. (a) What is the <strong>relative frequency</strong> (in percent) of students who scored at least $80$? (b) Which score interval contains the <strong>median</strong> score?",
          "options": null,
          "diagram": {
            "type": "bar_chart",
            "histogram": true,
            "title": "Science Test Scores (N = 40)",
            "yMax": 15,
            "yStep": 3,
            "xLabel": "Score Interval",
            "bars": [
              {
                "label": "50-60",
                "value": 4
              },
              {
                "label": "60-70",
                "value": 8
              },
              {
                "label": "70-80",
                "value": 10
              },
              {
                "label": "80-90",
                "value": 12
              },
              {
                "label": "90-100",
                "value": 6
              }
            ]
          },
          "answerLetter": null,
          "answerText": "(a) $45\\%$; (b) $70\\text{–}80$",
          "solution": "<p>Sum the frequencies: $4 + 8 + 10 + 12 + 6 = 40$ students.</p><p>(a) Students scoring $\\ge 80$: $12 + 6 = 18$ students. Relative frequency $= \\dfrac{18}{40} \\times 100\\% = 45\\%$.</p><p>(b) For $N = 40$, the median lies between the $20\\text{th}$ and $21\\text{st}$ ordered scores. Cumulative counts: $50\\text{–}60$ ($4$), $60\\text{–}70$ ($12$), $70\\text{–}80$ ($22$). Both lie in $70\\text{–}80$.</p>",
          "trap": "Accumulate frequencies from the bottom up until reaching $N/2 = 20$ rather than picking the tallest bar."
        },
        {
          "id": "C2-7",
          "number": 7,
          "type": "frq",
          "topic": "7B-2",
          "difficulty": "medium",
          "prompt": "Line $\\ell_1$ has equation $2x + 3y = 12$ and intersects the $x$-axis at $A$ and the $y$-axis at $B$. Line $\\ell_2$ passes through the origin $O(0,0)$ and divides $\\triangle AOB$ into two triangles of equal area. Find the equation of line $\\ell_2$ in slope-intercept form $y = mx + b$.",
          "options": null,
          "diagram": {
            "type": "coordinate_grid",
            "xMin": -1,
            "xMax": 7,
            "yMin": -1,
            "yMax": 5,
            "xStep": 1,
            "yStep": 1,
            "polygons": [
              {
                "points": [
                  [
                    0,
                    0
                  ],
                  [
                    6,
                    0
                  ],
                  [
                    0,
                    4
                  ]
                ],
                "fill": "rgba(37,99,235,0.10)",
                "stroke": "#2563eb"
              }
            ],
            "lines": [
              {
                "x1": -0.5,
                "y1": -0.33,
                "x2": 5.5,
                "y2": 3.67,
                "color": "#dc2626",
                "dashed": true,
                "label": "l2",
                "lx": 4.5,
                "ly": 3.2
              }
            ],
            "points": [
              {
                "x": 6,
                "y": 0,
                "label": "A(6,0)",
                "dx": -14,
                "dy": -8
              },
              {
                "x": 0,
                "y": 4,
                "label": "B(0,4)",
                "dx": 8,
                "dy": 4
              }
            ]
          },
          "answerLetter": null,
          "answerText": "$y = \\dfrac{2}{3}x$",
          "solution": "<p>Intercepts of $2x + 3y = 12$: $A = (6, 0)$ and $B = (0, 4)$.</p><p>To split $\\triangle AOB$ into two equal-area triangles, $\\ell_2$ from $O$ must pass through the midpoint $M$ of $AB$: $M = (3, 2)$.</p><p>The line through $(0,0)$ and $(3,2)$ is $y = \\dfrac{2}{3}x$.</p>",
          "trap": "A median from vertex $O$ to the midpoint of $AB$ creates two triangles with equal bases and the same height."
        },
        {
          "id": "C2-8",
          "number": 8,
          "type": "frq",
          "topic": "8A-1",
          "difficulty": "medium",
          "prompt": "When the polynomial $P(x) = 2x^3 - 5x^2 + ax + 9$ is divided by $x - 3$, the quotient is $2x^2 + bx + 4$ and the remainder is $21$. Find the values of $a$ and $b$.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$a = 1, \\; b = 1$",
          "solution": "<p>Using $P(x) = (x - 3)(2x^2 + bx + 4) + 21$:</p><p>$(x - 3)(2x^2 + bx + 4) + 21 = 2x^3 + (b - 6)x^2 + (4 - 3b)x + 9$.</p><p>Matching coefficients: $b - 6 = -5 \\implies b = 1$, and $a = 4 - 3(1) = 1$.</p>",
          "trap": "Remember to include the remainder $+21$ when checking the constant term."
        },
        {
          "id": "C2-9",
          "number": 9,
          "type": "frq",
          "topic": "8A-2",
          "difficulty": "medium",
          "prompt": "Simplify the expression $\\dfrac{6}{\\sqrt{5} - \\sqrt{2}} - \\sqrt{20} + \\sqrt{18}$ into the form $p\\sqrt{5} + q\\sqrt{2}$, and state the value of $p + q$.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$5\\sqrt{2}$ (so $p = 0, q = 5$, $p + q = 5$)",
          "solution": "<p>Rationalize the first term: $\\dfrac{6(\\sqrt{5} + \\sqrt{2})}{5 - 2} = 2\\sqrt{5} + 2\\sqrt{2}$.</p><p>Simplify: $\\sqrt{20} = 2\\sqrt{5}$ and $\\sqrt{18} = 3\\sqrt{2}$.</p><p>Combine: $(2\\sqrt{5} + 2\\sqrt{2}) - 2\\sqrt{5} + 3\\sqrt{2} = 5\\sqrt{2}$, so $p + q = 0 + 5 = 5$.</p>",
          "trap": "Remember $(\\sqrt{5} - \\sqrt{2})(\\sqrt{5} + \\sqrt{2}) = 5 - 2 = 3$, not $5 + 2$."
        },
        {
          "id": "C2-10",
          "number": 10,
          "type": "frq",
          "topic": "8A-4",
          "difficulty": "medium",
          "prompt": "A rectangular garden measures $14\\text{ m}$ by $10\\text{ m}$. A uniform gravel path of width $w$ meters is built completely around the outside of the garden, increasing the total area (garden plus path) to $252\\text{ m}^2$. Find the width $w$ of the path.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$2\\text{ m}$",
          "solution": "<p>The outer rectangle measures $(14 + 2w)$ by $(10 + 2w)$:</p><p>$(14 + 2w)(10 + 2w) = 252 \\implies 4w^2 + 48w - 112 = 0 \\implies w^2 + 12w - 28 = 0$.</p><p>$(w + 14)(w - 2) = 0$. Since $w > 0$, $w = 2\\text{ m}$.</p>",
          "trap": "A uniform border adds $2w$ (twice the path width) to both the length and the width."
        }
      ]
    },
    {
      "setNumber": 3,
      "subtitle": "Cycle 2A · Number Sense, Rates, Systems & Quadratics",
      "focusNote": "Covers 10 units across 7上, 7下, and 8上. Pair with Set 4 to complete Cycle 2.",
      "questions": [
        {
          "id": "C3-1",
          "number": 1,
          "type": "mc",
          "topic": "7A-1",
          "difficulty": "medium",
          "prompt": "Let $a$ and $b$ be nonzero numbers such that $a < 0 < b$ and $|a| > |b|$. Which of the following expressions MUST be positive?",
          "options": [
            "$a + b$",
            "$b - a$",
            "$a \\cdot b$",
            "$a - b$"
          ],
          "diagram": null,
          "answerLetter": "B",
          "answerText": "$b - a$",
          "solution": "<p>Since $b > 0$ and $a < 0$, $b - a$ is positive minus negative, which is always positive.</p><p>By contrast, $a + b < 0$ (since $|a| > |b|$), $ab < 0$, and $a - b < 0$.</p>",
          "trap": "Testing concrete values like $a = -5$ and $b = 2$ quickly eliminates the negative choices."
        },
        {
          "id": "C3-2",
          "number": 2,
          "type": "mc",
          "topic": "7A-5",
          "difficulty": "medium",
          "prompt": "Maya drove from City P to City Q at an average speed of $60\\text{ km/h}$ and returned along the same route at $40\\text{ km/h}$. If the entire round trip took $5$ hours of driving time, what is the one-way distance between City P and City Q, in kilometers?",
          "options": [
            "$100$",
            "$120$",
            "$125$",
            "$150$"
          ],
          "diagram": null,
          "answerLetter": "B",
          "answerText": "$120$",
          "solution": "<p>Let $d$ be the one-way distance. Then $\\dfrac{d}{60} + \\dfrac{d}{40} = 5$.</p><p>Multiply by $120$: $2d + 3d = 600 \\implies 5d = 600 \\implies d = 120\\text{ km}$.</p>",
          "trap": "The average round-trip speed is NOT $50\\text{ km/h}$ because more time is spent driving at the slower speed."
        },
        {
          "id": "C3-3",
          "number": 3,
          "type": "mc",
          "topic": "7B-2",
          "difficulty": "medium",
          "prompt": "In the $xy$-plane, a line passes through $(1, -2)$ and is perpendicular to the line $2x - 4y = 12$. What is the $y$-intercept of this perpendicular line?",
          "options": [
            "$(0, -2)$",
            "$(0, 0)$",
            "$(0, 2)$",
            "$(0, 4)$"
          ],
          "diagram": null,
          "answerLetter": "B",
          "answerText": "$(0, 0)$",
          "solution": "<p>Rewrite $2x - 4y = 12$ as $y = \\dfrac{1}{2}x - 3$, so its slope is $\\dfrac{1}{2}$.</p><p>A perpendicular line has slope $m = -2$. Through $(1, -2)$: $y + 2 = -2(x - 1) \\implies y = -2x$, giving $y$-intercept $(0, 0)$.</p>",
          "trap": "Perpendicular slopes multiply to $-1$: the negative reciprocal of $\\frac{1}{2}$ is $-2$, not $-\\frac{1}{2}$."
        },
        {
          "id": "C3-4",
          "number": 4,
          "type": "mc",
          "topic": "7B-4",
          "difficulty": "medium",
          "prompt": "If $-3 \\le x \\le 2$ and $1 \\le y \\le 5$, what is the difference between the maximum possible value and the minimum possible value of $2x - y$?",
          "options": [
            "$8$",
            "$10$",
            "$14$",
            "$18$"
          ],
          "diagram": null,
          "answerLetter": "C",
          "answerText": "$14$",
          "solution": "<p>Since $-6 \\le 2x \\le 4$ and $1 \\le y \\le 5$: $\\max(2x - y) = 4 - 1 = 3$ and $\\min(2x - y) = -6 - 5 = -11$.</p><p>Difference $= 3 - (-11) = 14$.</p>",
          "trap": "To minimize $2x - y$, pair the smallest $2x$ with the LARGEST $y$."
        },
        {
          "id": "C3-5",
          "number": 5,
          "type": "mc",
          "topic": "8A-1",
          "difficulty": "medium",
          "prompt": "What is the coefficient of $x^2$ in the expansion of $(2x^2 - 3x + 4)(x^2 + 2x - 5)$?",
          "options": [
            "$-12$",
            "$-6$",
            "$0$",
            "$10$"
          ],
          "diagram": null,
          "answerLetter": "A",
          "answerText": "$-12$",
          "solution": "<p>Collect only terms that multiply to $x^2$: $(2x^2)(-5) + (-3x)(2x) + (4)(x^2) = -10x^2 - 6x^2 + 4x^2 = -12x^2$.</p>",
          "trap": "Only compute the three pairs whose degrees sum to $2$, and watch negative signs."
        },
        {
          "id": "C3-6",
          "number": 6,
          "type": "frq",
          "topic": "7A-3",
          "difficulty": "medium",
          "prompt": "What is the smallest positive integer $N$ greater than $10$ that leaves a remainder of $3$ when divided by $12$, a remainder of $3$ when divided by $15$, and a remainder of $3$ when divided by $20$?",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$63$",
          "solution": "<p>$N - 3$ is a common multiple of $12$, $15$, and $20$. Since $\\text{lcm}(12, 15, 20) = 60$ and $N > 10$, we get $N - 3 = 60 \\implies N = 63$.</p>",
          "trap": "Note why the problem states $N > 10$: otherwise $N = 3$ itself leaves remainder $3$!"
        },
        {
          "id": "C3-7",
          "number": 7,
          "type": "frq",
          "topic": "7B-1",
          "difficulty": "medium",
          "prompt": "A café sells small coffees for $\\$3.50$ and large coffees for $\\$5.00$. On Monday morning, the café sold $46$ coffees in total and collected $\\$200.00$. How many more large coffees than small coffees were sold?",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$6$",
          "solution": "<p>Let $s$ be small coffees and $L$ be large coffees: $s + L = 46$ and $3.5s + 5L = 200$.</p><p>Substitute $s = 46 - L$: $3.5(46 - L) + 5L = 200 \\implies 161 + 1.5L = 200 \\implies 1.5L = 39 \\implies L = 26$.</p><p>Then $s = 46 - 26 = 20$, so $L - s = 26 - 20 = 6$ more large coffees.</p>",
          "trap": "Always answer the final question ($L - s = 6$), not just $L = 26$."
        },
        {
          "id": "C3-8",
          "number": 8,
          "type": "frq",
          "topic": "7B-6",
          "difficulty": "medium",
          "prompt": "In isosceles trapezoid $ABCD$ shown below, $AB \\parallel DC$, $AB = 10$, $DC = 22$, and each non-parallel side $AD = BC = 10$. Find the area of trapezoid $ABCD$.",
          "options": null,
          "diagram": {
            "type": "geometry",
            "width": 330,
            "height": 190,
            "polygons": [
              {
                "points": [
                  [
                    95,
                    45
                  ],
                  [
                    235,
                    45
                  ],
                  [
                    285,
                    150
                  ],
                  [
                    45,
                    150
                  ]
                ],
                "fill": "rgba(37,99,235,0.08)"
              }
            ],
            "lines": [
              {
                "x1": 95,
                "y1": 45,
                "x2": 95,
                "y2": 150,
                "dashed": true,
                "color": "#2563eb"
              },
              {
                "x1": 235,
                "y1": 45,
                "x2": 235,
                "y2": 150,
                "dashed": true,
                "color": "#2563eb"
              }
            ],
            "rightAngles": [
              {
                "vx": 95,
                "vy": 150,
                "ax": 95,
                "ay": 45,
                "bx": 235,
                "by": 150
              }
            ],
            "labels": [
              {
                "x": 86,
                "y": 38,
                "text": "A"
              },
              {
                "x": 244,
                "y": 38,
                "text": "B"
              },
              {
                "x": 295,
                "y": 155,
                "text": "C"
              },
              {
                "x": 35,
                "y": 155,
                "text": "D"
              },
              {
                "x": 165,
                "y": 38,
                "text": "10"
              },
              {
                "x": 165,
                "y": 170,
                "text": "22"
              },
              {
                "x": 58,
                "y": 96,
                "text": "10"
              },
              {
                "x": 272,
                "y": 96,
                "text": "10"
              }
            ]
          },
          "answerLetter": null,
          "answerText": "$128$",
          "solution": "<p>Drop perpendiculars from $A$ and $B$ to $DC$ at $E$ and $F$. By symmetry, $DE = FC = \\dfrac{22 - 10}{2} = 6$.</p><p>In right $\\triangle ADE$, height $h = AE = \\sqrt{10^2 - 6^2} = 8$.</p><p>Area $= \\dfrac{(10 + 22) \\times 8}{2} = 16 \\times 8 = 128$.</p>",
          "trap": "Do not use the slant side $10$ as the height! Drop altitudes first to form right triangles."
        },
        {
          "id": "C3-9",
          "number": 9,
          "type": "frq",
          "topic": "8A-2",
          "difficulty": "medium",
          "prompt": "A $10$-foot ladder leans against a vertical wall with its base $6$ feet from the wall. If the top of the ladder slips down $2$ feet along the wall, how many feet further out does the base of the ladder slide?",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$2\\text{ feet}$",
          "solution": "<p>Initially, the ladder's top height is $h_1 = \\sqrt{10^2 - 6^2} = 8$ feet.</p><p>After slipping down $2$ feet, the new height is $h_2 = 8 - 2 = 6$ feet.</p><p>The new base distance is $d_2 = \\sqrt{10^2 - 6^2} = 8$ feet, so the base slides $8 - 6 = 2$ feet further out.</p>",
          "trap": "The base does NOT automatically slide out by the exact same distance in general—here $6$ and $8$ swap legs of the $6\\text{-}8\\text{-}10$ triangle!"
        },
        {
          "id": "C3-10",
          "number": 10,
          "type": "frq",
          "topic": "8A-4",
          "difficulty": "medium",
          "prompt": "For what value(s) of $c$ does the quadratic equation $x^2 - 6x + (2c - 1) = 0$ have <strong>exactly one</strong> real solution?",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$c = 5$",
          "solution": "<p>A quadratic equation has exactly one real solution when its discriminant $\\Delta = b^2 - 4ac = 0$.</p><p>$(-6)^2 - 4(1)(2c - 1) = 0 \\implies 36 - 8c + 4 = 0 \\implies 40 = 8c \\implies c = 5$.</p><p>Check: $x^2 - 6x + 9 = (x - 3)^2 = 0$.</p>",
          "trap": "Remember the constant term of the quadratic is the entire expression $(2c - 1)$, so distribute $-4$ carefully."
        }
      ]
    },
    {
      "setNumber": 4,
      "subtitle": "Cycle 2B · Scientific Notation, Fractions, Ratios & Data",
      "focusNote": "Completes all 16 units of Cycle 2 together with Set 3.",
      "questions": [
        {
          "id": "C4-1",
          "number": 1,
          "type": "mc",
          "topic": "7A-2",
          "difficulty": "medium",
          "prompt": "Which of the following is equal to $\\dfrac{(2 \\times 10^{-3})^2 \\cdot (3 \\times 10^8)}{6 \\times 10^{-2}}$?",
          "options": [
            "$2 \\times 10^3$",
            "$2 \\times 10^4$",
            "$4 \\times 10^3$",
            "$1.2 \\times 10^4$"
          ],
          "diagram": null,
          "answerLetter": "B",
          "answerText": "$2 \\times 10^4$",
          "solution": "<p>Square the first factor carefully: $(2 \\times 10^{-3})^2 = 4 \\times 10^{-6}$.</p><p>Numerator: $(4 \\times 10^{-6})(3 \\times 10^8) = 12 \\times 10^2$.</p><p>Divide by $6 \\times 10^{-2}$: $\\dfrac{12}{6} \\times 10^{2 - (-2)} = 2 \\times 10^4$.</p>",
          "trap": "Do not forget to square the coefficient $2$ in $(2 \\times 10^{-3})^2$, and subtract negative exponents carefully: $2 - (-2) = 4$."
        },
        {
          "id": "C4-2",
          "number": 2,
          "type": "mc",
          "topic": "7A-4",
          "difficulty": "medium",
          "prompt": "Evaluate $\\dfrac{1}{1 \\cdot 2} + \\dfrac{1}{2 \\cdot 3} + \\dfrac{1}{3 \\cdot 4} + \\dots + \\dfrac{1}{19 \\cdot 20}$.",
          "options": [
            "$\\dfrac{18}{19}$",
            "$\\dfrac{19}{20}$",
            "$\\dfrac{20}{21}$",
            "$1$"
          ],
          "diagram": null,
          "answerLetter": "B",
          "answerText": "$\\dfrac{19}{20}$",
          "solution": "<p>Use the telescoping identity $\\dfrac{1}{n(n+1)} = \\dfrac{1}{n} - \\dfrac{1}{n+1}$:</p><p>$\\left(1 - \\dfrac{1}{2}\\right) + \\left(\\dfrac{1}{2} - \\dfrac{1}{3}\\right) + \\dots + \\left(\\dfrac{1}{19} - \\dfrac{1}{20}\\right) = 1 - \\dfrac{1}{20} = \\dfrac{19}{20}$.</p>",
          "trap": "Recognize the telescoping pattern instead of trying to add 19 fractions by brute force."
        },
        {
          "id": "C4-3",
          "number": 3,
          "type": "mc",
          "topic": "7B-3",
          "difficulty": "medium",
          "prompt": "In a science lab, Solutions A, B, and C are mixed so that the ratio of A to B is $2:3$ and the ratio of B to C is $4:5$. If the final mixture contains $350\\text{ mL}$ in total, how many milliliters of Solution B are in the mixture?",
          "options": [
            "$80$",
            "$120$",
            "$150$",
            "$160$"
          ],
          "diagram": null,
          "answerLetter": "B",
          "answerText": "$120$",
          "solution": "<p>Unify B using $\\text{lcm}(3, 4) = 12$: $A:B = 8:12$ and $B:C = 12:15$, so $A:B:C = 8:12:15$.</p><p>Total parts $= 8 + 12 + 15 = 35$. Thus Solution B is $\\dfrac{12}{35} \\times 350 = 120\\text{ mL}$.</p>",
          "trap": "Do not combine $2:3$ and $4:5$ as $2:3:5$; you must equalize the shared term B first."
        },
        {
          "id": "C4-4",
          "number": 4,
          "type": "mc",
          "topic": "7B-5",
          "difficulty": "medium",
          "prompt": "The seven numbers $14, 9, 17, 11, 21, 14, x$ have a unique mode of $14$ and a median of $14$. If their mean is $15$, what is the value of $x$?",
          "options": [
            "$14$",
            "$17$",
            "$19$",
            "$21$"
          ],
          "diagram": null,
          "answerLetter": "C",
          "answerText": "$19$",
          "solution": "<p>Mean $= 15$ for $7$ numbers means their sum is $7 \\times 15 = 105$.</p><p>Sum of the six known numbers $= 14 + 9 + 17 + 11 + 21 + 14 = 86$, so $x = 105 - 86 = 19$.</p><p>Check sorted list: $9, 11, 14, 14, 17, 19, 21$ — unique mode is $14$ and median is $14$.</p>",
          "trap": "Verify that your answer does not create a second mode (like $17$ or $21$) and preserves the median."
        },
        {
          "id": "C4-5",
          "number": 5,
          "type": "mc",
          "topic": "8A-3",
          "difficulty": "medium",
          "prompt": "If $x^2 - y^2 = 36$ and $x + y = 9$, what is the value of $x^2 - 2xy + y^2$?",
          "options": [
            "$4$",
            "$9$",
            "$16$",
            "$25$"
          ],
          "diagram": null,
          "answerLetter": "C",
          "answerText": "$16$",
          "solution": "<p>Factor $x^2 - y^2 = (x + y)(x - y) = 36$.</p><p>Since $x + y = 9$, we get $9(x - y) = 36 \\implies x - y = 4$.</p><p>Notice $x^2 - 2xy + y^2 = (x - y)^2 = 4^2 = 16$.</p>",
          "trap": "Recognize $x^2 - 2xy + y^2$ as $(x - y)^2$ rather than solving for $x$ and $y$ separately."
        },
        {
          "id": "C4-6",
          "number": 6,
          "type": "frq",
          "topic": "8A-5",
          "difficulty": "medium",
          "prompt": "The cumulative relative frequency chart below summarizes the heights (in cm) of $50$ Grade 8 students. Find (a) the number of students whose heights are at least $160\\text{ cm}$ and less than $170\\text{ cm}$, and (b) the percentage of students who are shorter than $160\\text{ cm}$.",
          "options": null,
          "diagram": {
            "type": "line_chart",
            "title": "Cumulative Relative Frequency of Heights (N = 50)",
            "yMax": 100,
            "yStep": 20,
            "unit": "%",
            "xLabel": "Height Upper Bound (cm)",
            "points": [
              {
                "label": "<140",
                "value": 0
              },
              {
                "label": "<150",
                "value": 12
              },
              {
                "label": "<160",
                "value": 46
              },
              {
                "label": "<170",
                "value": 84
              },
              {
                "label": "<180",
                "value": 100
              }
            ]
          },
          "answerLetter": null,
          "answerText": "(a) $19$ students; (b) $46\\%$",
          "solution": "<p>(a) Percentage in $[160, 170) = 84\\% - 46\\% = 38\\%$. Count $= 0.38 \\times 50 = 19$ students.</p><p>(b) 'Shorter than $160\\text{ cm}$' is read directly from the cumulative relative frequency at $160\\text{ cm}$: $46\\%$.</p>",
          "trap": "Never add cumulative percentages! Subtract adjacent cumulative values to get a single interval's percentage."
        },
        {
          "id": "C4-7",
          "number": 7,
          "type": "frq",
          "topic": "7B-1",
          "difficulty": "medium",
          "prompt": "Consider the system $\\begin{cases} 5x + 3y = 39 \\\\ 2x - 3y = 3 \\end{cases}$. Find the value of $x^2 - y^2$.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$27$",
          "solution": "<p>Add the two equations to eliminate $y$: $7x = 42 \\implies x = 6$.</p><p>Substitute $x = 6$ into $5(6) + 3y = 39 \\implies 3y = 9 \\implies y = 3$.</p><p>Therefore, $x^2 - y^2 = 6^2 - 3^2 = 36 - 9 = 27$.</p>",
          "trap": "Watch signs when substituting $x = 6$ back into either equation."
        },
        {
          "id": "C4-8",
          "number": 8,
          "type": "frq",
          "topic": "8A-1",
          "difficulty": "medium",
          "prompt": "If $x + \\dfrac{1}{x} = 5$, find the exact values of (a) $x^2 + \\dfrac{1}{x^2}$ and (b) $\\left(x - \\dfrac{1}{x}\\right)^2$.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "(a) $23$; (b) $21$",
          "solution": "<p>(a) Square both sides of $x + \\dfrac{1}{x} = 5$: $x^2 + 2 + \\dfrac{1}{x^2} = 25 \\implies x^2 + \\dfrac{1}{x^2} = 23$.</p><p>(b) Expand $\\left(x - \\dfrac{1}{x}\\right)^2 = x^2 - 2 + \\dfrac{1}{x^2} = 23 - 2 = 21$.</p>",
          "trap": "Remember the middle term of $\\left(x \\pm \\frac{1}{x}\\right)^2$ is $\\pm 2 \\cdot x \\cdot \\frac{1}{x} = \\pm 2$!"
        },
        {
          "id": "C4-9",
          "number": 9,
          "type": "frq",
          "topic": "8A-2",
          "difficulty": "medium",
          "prompt": "In the $xy$-plane, triangle $PQR$ has vertices $P(-1, 2)$, $Q(5, 2)$, and $R(2, 6)$. Find the perimeter of $\\triangle PQR$.",
          "options": null,
          "diagram": {
            "type": "coordinate_grid",
            "xMin": -2,
            "xMax": 7,
            "yMin": 0,
            "yMax": 7,
            "xStep": 1,
            "yStep": 1,
            "polygons": [
              {
                "points": [
                  [
                    -1,
                    2
                  ],
                  [
                    5,
                    2
                  ],
                  [
                    2,
                    6
                  ]
                ],
                "fill": "rgba(37,99,235,0.12)",
                "stroke": "#2563eb"
              }
            ],
            "points": [
              {
                "x": -1,
                "y": 2,
                "label": "P(-1,2)",
                "dx": -18,
                "dy": 14
              },
              {
                "x": 5,
                "y": 2,
                "label": "Q(5,2)",
                "dx": 4,
                "dy": 14
              },
              {
                "x": 2,
                "y": 6,
                "label": "R(2,6)",
                "dx": 6,
                "dy": -6
              }
            ]
          },
          "answerLetter": null,
          "answerText": "$16$",
          "solution": "<p>Side $PQ$ is horizontal from $(-1, 2)$ to $(5, 2)$, so $PQ = 5 - (-1) = 6$.</p><p>$PR = \\sqrt{(2 - (-1))^2 + (6 - 2)^2} = \\sqrt{3^2 + 4^2} = 5$.</p><p>$QR = \\sqrt{(5 - 2)^2 + (2 - 6)^2} = \\sqrt{3^2 + (-4)^2} = 5$.</p><p>Perimeter $= 6 + 5 + 5 = 16$.</p>",
          "trap": "Use the distance formula $\\sqrt{\\Delta x^2 + \\Delta y^2}$ for slanted sides rather than counting diagonal grid squares."
        },
        {
          "id": "C4-10",
          "number": 10,
          "type": "frq",
          "topic": "8A-4",
          "difficulty": "medium",
          "prompt": "Two consecutive positive odd integers have squares whose sum is $202$. Set up a quadratic equation and find both integers.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$9$ and $11$",
          "solution": "<p>Let the smaller odd integer be $n$ and the next be $n + 2$.</p><p>$n^2 + (n + 2)^2 = 202 \\implies 2n^2 + 4n + 4 = 202 \\implies n^2 + 2n - 99 = 0$.</p><p>Factor: $(n + 11)(n - 9) = 0$. Since $n > 0$, $n = 9$, and the two integers are $9$ and $11$.</p>",
          "trap": "Consecutive ODD integers differ by $2$ ($n$ and $n+2$), not $1$!"
        }
      ]
    },
    {
      "setNumber": 5,
      "subtitle": "Cycle 3A · Modeling, Linear Graphs, Geometry & Quadratics",
      "focusNote": "Covers 10 units across 7上, 7下, and 8上. Pair with Set 6 to complete Cycle 3.",
      "questions": [
        {
          "id": "C5-1",
          "number": 1,
          "type": "mc",
          "topic": "7A-1",
          "difficulty": "medium",
          "prompt": "If $|2x - 5| = 9$ and $|y + 3| = 4$, what is the greatest possible value of $x - y$?",
          "options": [
            "$6$",
            "$8$",
            "$12$",
            "$14$"
          ],
          "diagram": null,
          "answerLetter": "D",
          "answerText": "$14$",
          "solution": "<p>From $|2x - 5| = 9$: $x = 7$ or $x = -2$, so $\\max x = 7$.</p><p>From $|y + 3| = 4$: $y = 1$ or $y = -7$, so $\\min y = -7$.</p><p>Greatest $x - y = 7 - (-7) = 14$.</p>",
          "trap": "Each absolute value equation produces TWO values. Maximize $x - y$ by taking the largest $x$ and the most negative $y$."
        },
        {
          "id": "C5-2",
          "number": 2,
          "type": "mc",
          "topic": "7A-5",
          "difficulty": "medium",
          "prompt": "A streaming plan charges a fixed monthly base fee plus a constant fee for each rented movie. In March, Elena rented $4$ movies and paid $\\$27$. In April, she rented $9$ movies and paid $\\$44.50$. If her friend Liam has a budget of $\\$55$ for one month, what is the maximum number of movies Liam can rent?",
          "options": [
            "$10$",
            "$11$",
            "$12$",
            "$13$"
          ],
          "diagram": null,
          "answerLetter": "C",
          "answerText": "$12$",
          "solution": "<p>Per-movie fee $= \\dfrac{44.50 - 27}{9 - 4} = \\dfrac{17.50}{5} = \\$3.50$.</p><p>Base fee $= 27 - 4(3.50) = \\$13$.</p><p>For Liam: $13 + 3.50m \\le 55 \\implies 3.50m \\le 42 \\implies m \\le 12$.</p>",
          "trap": "Do not treat $\\$27 \\div 4$ as the movie price—subtract the two bills first to isolate the marginal cost per movie."
        },
        {
          "id": "C5-3",
          "number": 3,
          "type": "mc",
          "topic": "7B-2",
          "difficulty": "medium",
          "prompt": "In the $xy$-plane, line $k$ has equation $3x - 2y = 18$. Which of the following quadrants does line $k$ <strong>NOT</strong> pass through?",
          "options": [
            "Quadrant I",
            "Quadrant II",
            "Quadrant III",
            "Quadrant IV"
          ],
          "diagram": null,
          "answerLetter": "B",
          "answerText": "Quadrant II",
          "solution": "<p>Rewrite as $y = \\dfrac{3}{2}x - 9$: positive slope ($+\\frac{3}{2}$) and negative $y$-intercept ($-9$).</p><p>The intercepts are $(6, 0)$ and $(0, -9)$, so the line passes through Quadrants III, IV, and I, completely missing Quadrant II ($x < 0, y > 0$).</p>",
          "trap": "Plot the two intercepts $(6,0)$ and $(0,-9)$ to see immediately which quadrant is missed."
        },
        {
          "id": "C5-4",
          "number": 4,
          "type": "mc",
          "topic": "7B-4",
          "difficulty": "medium",
          "prompt": "How many integer values of $x$ satisfy the compound inequality $-5 < \\dfrac{3 - 2x}{3} \\le 3$?",
          "options": [
            "$10$",
            "$11$",
            "$12$",
            "$13$"
          ],
          "diagram": null,
          "answerLetter": "C",
          "answerText": "$12$",
          "solution": "<p>Multiply by $3$: $-15 < 3 - 2x \\le 9$. Subtract $3$: $-18 < -2x \\le 6$.</p><p>Divide by $-2$ (flip both signs!): $9 > x \\ge -3$, i.e., $-3 \\le x < 9$.</p><p>Integers from $-3$ to $8$: $8 - (-3) + 1 = 12$ integers.</p>",
          "trap": "Flip BOTH inequality signs when dividing by $-2$, and note strict $<$ excludes $9$."
        },
        {
          "id": "C5-5",
          "number": 5,
          "type": "mc",
          "topic": "8A-1",
          "difficulty": "medium",
          "prompt": "A square tile has side length $(3x + 2)$ cm. A smaller square of side length $(x - 4)$ cm (where $x > 4$) is cut from its center. Which expression represents the remaining area, in $\\text{cm}^2$?",
          "options": [
            "$8x^2 + 20x - 12$",
            "$8x^2 + 4x + 20$",
            "$8x^2 + 20x + 20$",
            "$10x^2 + 4x - 12$"
          ],
          "diagram": null,
          "answerLetter": "A",
          "answerText": "$8x^2 + 20x - 12$",
          "solution": "<p>Remaining area $= (3x + 2)^2 - (x - 4)^2 = (9x^2 + 12x + 4) - (x^2 - 8x + 16) = 8x^2 + 20x - 12$.</p>",
          "trap": "When subtracting $(x - 4)^2 = x^2 - 8x + 16$, distribute the negative sign to ALL three terms."
        },
        {
          "id": "C5-6",
          "number": 6,
          "type": "frq",
          "topic": "7A-3",
          "difficulty": "medium",
          "prompt": "Two metro lines depart from Central Station at $6:00\\text{ a.m.}$ Express trains depart every $18$ minutes, and local trains depart every $24$ minutes. At what time after $6:00\\text{ a.m.}$ will they depart together for the <strong>third</strong> time (not counting $6:00\\text{ a.m.}$ itself)?",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$9:36\\text{ a.m.}$",
          "solution": "<p>They depart together every $\\text{lcm}(18, 24) = 72$ minutes ($1$ hour $12$ minutes).</p><p>3rd time after $6:00\\text{ a.m.}$: $3 \\times 72 = 216$ minutes $= 3$ hours $36$ minutes later $\\implies 9:36\\text{ a.m.}$.</p>",
          "trap": "Note whether the initial $6:00\\text{ a.m.}$ departure is excluded."
        },
        {
          "id": "C5-7",
          "number": 7,
          "type": "frq",
          "topic": "7B-1",
          "difficulty": "medium",
          "prompt": "Given the system $\\begin{cases} 4x + 7y = 41 \\\\ 7x + 4y = 25 \\end{cases}$, find the exact values of $x + y$ and $x - y$.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$x + y = 6, \\; x - y = -\\dfrac{16}{3}$",
          "solution": "<p>Add the two equations: $11x + 11y = 66 \\implies x + y = 6$.</p><p>Subtract the first from the second: $3x - 3y = -16 \\implies x - y = -\\dfrac{16}{3}$.</p>",
          "trap": "Adding and subtracting symmetric equations directly gives $x + y$ and $x - y$ in two lines."
        },
        {
          "id": "C5-8",
          "number": 8,
          "type": "frq",
          "topic": "7B-6",
          "difficulty": "medium",
          "prompt": "In $\\triangle ABC$, $AB = AC$ (isosceles), and the exterior angle at $C$ measures $128^\\circ$. Point $D$ lies on $BC$ such that $AD$ bisects $\\angle BAC$. Find the measures of (a) $\\angle BAC$ and (b) $\\angle ADC$.",
          "options": null,
          "diagram": {
            "type": "geometry",
            "width": 320,
            "height": 200,
            "polygons": [
              {
                "points": [
                  [
                    150,
                    35
                  ],
                  [
                    70,
                    160
                  ],
                  [
                    230,
                    160
                  ]
                ],
                "fill": "rgba(37,99,235,0.08)"
              }
            ],
            "lines": [
              {
                "x1": 230,
                "y1": 160,
                "x2": 295,
                "y2": 160
              },
              {
                "x1": 150,
                "y1": 35,
                "x2": 150,
                "y2": 160,
                "dashed": true,
                "color": "#2563eb"
              }
            ],
            "labels": [
              {
                "x": 150,
                "y": 24,
                "text": "A"
              },
              {
                "x": 58,
                "y": 166,
                "text": "B"
              },
              {
                "x": 150,
                "y": 178,
                "text": "D"
              },
              {
                "x": 232,
                "y": 178,
                "text": "C"
              },
              {
                "x": 266,
                "y": 148,
                "text": "128°",
                "color": "#dc2626"
              }
            ]
          },
          "answerLetter": null,
          "answerText": "(a) $76^\\circ$; (b) $90^\\circ$",
          "solution": "<p>(a) Interior $\\angle ACB = 180^\\circ - 128^\\circ = 52^\\circ$. Since $AB = AC$, $\\angle B = 52^\\circ$, so $\\angle BAC = 180^\\circ - 2(52^\\circ) = 76^\\circ$.</p><p>(b) In an isosceles triangle, the vertex angle bisector $AD$ is perpendicular to base $BC$, so $\\angle ADC = 90^\\circ$.</p>",
          "trap": "The exterior angle $128^\\circ$ is supplementary to $\\angle ACB$, not equal to $\\angle ACB$."
        },
        {
          "id": "C5-9",
          "number": 9,
          "type": "frq",
          "topic": "8A-2",
          "difficulty": "medium",
          "prompt": "A rectangular storage box has length $12\\text{ cm}$, width $9\\text{ cm}$, and height $8\\text{ cm}$. What is the length of the longest thin rigid rod that can fit completely inside the box (from one bottom corner to the opposite top corner)?",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$17\\text{ cm}$",
          "solution": "<p>Base diagonal: $d_{\\text{base}} = \\sqrt{12^2 + 9^2} = \\sqrt{225} = 15\\text{ cm}$.</p><p>3D space diagonal: $d_{\\text{space}} = \\sqrt{15^2 + 8^2} = \\sqrt{289} = 17\\text{ cm}$.</p>",
          "trap": "A 3D space diagonal uses all three dimensions: $\\sqrt{L^2 + W^2 + H^2}$, not just $\\sqrt{L^2 + W^2}$."
        },
        {
          "id": "C5-10",
          "number": 10,
          "type": "frq",
          "topic": "8A-4",
          "difficulty": "medium",
          "prompt": "Solve the equation $(2x - 3)^2 - 16 = 0$, and find the sum of its solutions.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "Solutions: $x = \\dfrac{7}{2}$ and $x = -\\dfrac{1}{2}$; Sum $= 3$",
          "solution": "<p>$(2x - 3)^2 = 16 \\implies 2x - 3 = \\pm 4$.</p><p>Case 1: $2x - 3 = 4 \\implies x = \\dfrac{7}{2}$. Case 2: $2x - 3 = -4 \\implies x = -\\dfrac{1}{2}$.</p><p>Sum $= \\dfrac{7}{2} + \\left(-\\dfrac{1}{2}\\right) = 3$.</p>",
          "trap": "Don't forget the negative root $-4$ when taking the square root of $16$!"
        }
      ]
    },
    {
      "setNumber": 6,
      "subtitle": "Cycle 3B · Exponents, Proportions, Factoring & Data",
      "focusNote": "Completes all 16 units of Cycle 3 together with Set 5.",
      "questions": [
        {
          "id": "C6-1",
          "number": 1,
          "type": "mc",
          "topic": "7A-2",
          "difficulty": "medium",
          "prompt": "If $4^x = 16^{x - 3}$ and $3^{y + 2} = 27^2$, what is the value of $x + y$?",
          "options": [
            "$8$",
            "$10$",
            "$12$",
            "$14$"
          ],
          "diagram": null,
          "answerLetter": "B",
          "answerText": "$10$",
          "solution": "<p>Write both sides with common bases:</p><p>$4^x = (4^2)^{x - 3} = 4^{2x - 6} \\implies x = 2x - 6 \\implies x = 6$.</p><p>$3^{y + 2} = (3^3)^2 = 3^6 \\implies y + 2 = 6 \\implies y = 4$.</p><p>Thus $x + y = 6 + 4 = 10$.</p>",
          "trap": "Convert numbers like $16$ and $27$ to the smallest shared base ($4$ or $2$, and $3$) before equating exponents."
        },
        {
          "id": "C6-2",
          "number": 2,
          "type": "mc",
          "topic": "7A-4",
          "difficulty": "medium",
          "prompt": "Evaluate $\\left(-\\dfrac{5}{6}\\right) \\div \\left(-\\dfrac{15}{8}\\right) - \\dfrac{3}{4} \\cdot \\left(\\dfrac{2}{9} - \\dfrac{8}{3}\\right)$.",
          "options": [
            "$-\\dfrac{11}{9}$",
            "$\\dfrac{25}{18}$",
            "$\\dfrac{41}{18}$",
            "$\\dfrac{22}{9}$"
          ],
          "diagram": null,
          "answerLetter": "C",
          "answerText": "$\\dfrac{41}{18}$",
          "solution": "<p>First term: $\\left(-\\dfrac{5}{6}\\right) \\cdot \\left(-\\dfrac{8}{15}\\right) = \\dfrac{4}{9}$.</p><p>Second term: $-\\dfrac{3}{4} \\cdot \\left(\\dfrac{2 - 24}{9}\\right) = -\\dfrac{3}{4} \\cdot \\left(-\\dfrac{22}{9}\\right) = +\\dfrac{11}{6}$.</p><p>Sum: $\\dfrac{4}{9} + \\dfrac{11}{6} = \\dfrac{8 + 33}{18} = \\dfrac{41}{18}$.</p>",
          "trap": "Watch the double negative $-\\frac{3}{4} \\cdot (-\\frac{22}{9}) = +\\frac{11}{6}$!"
        },
        {
          "id": "C6-3",
          "number": 3,
          "type": "mc",
          "topic": "7B-3",
          "difficulty": "medium",
          "prompt": "On a blueprint with a scale of $1 : 250$, a rectangular plaza measures $12\\text{ cm}$ by $8\\text{ cm}$. What is the <strong>actual area</strong> of the plaza, in square meters?",
          "options": [
            "$240\\text{ m}^2$",
            "$600\\text{ m}^2$",
            "$2{,}400\\text{ m}^2$",
            "$6{,}000\\text{ m}^2$"
          ],
          "diagram": null,
          "answerLetter": "B",
          "answerText": "$600\\text{ m}^2$",
          "solution": "<p>Convert each blueprint length to actual meters ($1\\text{ m} = 100\\text{ cm}$):</p><p>Actual length $= 12 \\times 250\\text{ cm} = 3000\\text{ cm} = 30\\text{ m}$.</p><p>Actual width $= 8 \\times 250\\text{ cm} = 2000\\text{ cm} = 20\\text{ m}$.</p><p>Actual area $= 30 \\times 20 = 600\\text{ m}^2$.</p>",
          "trap": "Never multiply blueprint area ($96\\text{ cm}^2$) by $250$; area scales by $250^2 = 62{,}500$!"
        },
        {
          "id": "C6-4",
          "number": 4,
          "type": "mc",
          "topic": "7B-5",
          "difficulty": "medium",
          "prompt": "A teacher records the number of books read by $15$ students over the summer: five students read $2$ books, four students read $3$ books, three students read $5$ books, two students read $6$ books, and one student read $14$ books. If the outlier ($14$ books) is removed, which statement is true?",
          "options": [
            "Both the mean and the median decrease.",
            "The mean decreases, and the median stays the same.",
            "The mean stays the same, and the median decreases.",
            "Both the mean and the median stay the same."
          ],
          "diagram": null,
          "answerLetter": "B",
          "answerText": "The mean decreases, and the median stays the same.",
          "solution": "<p>Original frequencies (15 values): five $2$s (pos 1–5), four $3$s (pos 6–9), three $5$s (pos 10–12), two $6$s (pos 13–14), one $14$ (pos 15).</p><p>Original median = 8th value = $3$. Removing $14$ leaves $14$ values; new median = average of 7th and 8th values $= \\dfrac{3 + 3}{2} = 3$ (unchanged).</p><p>Since $14$ is well above the original mean ($\\frac{63}{15} = 4.2$), removing it decreases the mean (to $\\frac{49}{14} = 3.5$).</p>",
          "trap": "Removing a high outlier always pulls the mean down, whereas the median only moves if the middle position crosses between distinct values."
        },
        {
          "id": "C6-5",
          "number": 5,
          "type": "mc",
          "topic": "8A-3",
          "difficulty": "medium",
          "prompt": "Factor completely: $2x^3 - 8x^2 - 10x$.",
          "options": [
            "$2x(x - 5)(x + 1)$",
            "$2x(x + 5)(x - 1)$",
            "$x(2x - 5)(x + 2)$",
            "$2(x^2 - 4x - 5)$"
          ],
          "diagram": null,
          "answerLetter": "A",
          "answerText": "$2x(x - 5)(x + 1)$",
          "solution": "<p>First factor out the GCF $2x$: $2x(x^2 - 4x - 5)$.</p><p>Then factor the trinomial: $x^2 - 4x - 5 = (x - 5)(x + 1)$.</p><p>Complete factorization: $2x(x - 5)(x + 1)$.</p>",
          "trap": "Choice D is only partially factored; always factor out the GCF and continue until every factor is prime."
        },
        {
          "id": "C6-6",
          "number": 6,
          "type": "frq",
          "topic": "8A-5",
          "difficulty": "medium",
          "prompt": "A clinic recorded the waiting times (in minutes) for $80$ patients: $0\\text{–}10\\text{ min}$ ($16$ patients), $10\\text{–}20\\text{ min}$ ($28$ patients), $20\\text{–}30\\text{ min}$ ($24$ patients), and $30\\text{–}40\\text{ min}$ ($12$ patients). Find (a) the <strong>cumulative frequency</strong> for waiting times under $30$ minutes, and (b) the <strong>relative frequency</strong> (in percent) of the $10\\text{–}20\\text{ min}$ group.",
          "options": null,
          "diagram": {
            "type": "bar_chart",
            "histogram": true,
            "title": "Clinic Waiting Times (N = 80)",
            "yMax": 32,
            "yStep": 8,
            "xLabel": "Minutes",
            "bars": [
              {
                "label": "0-10",
                "value": 16
              },
              {
                "label": "10-20",
                "value": 28
              },
              {
                "label": "20-30",
                "value": 24
              },
              {
                "label": "30-40",
                "value": 12
              }
            ]
          },
          "answerLetter": null,
          "answerText": "(a) $68$ patients; (b) $35\\%$",
          "solution": "<p>(a) Waiting times under $30$ min include $0\\text{–}10$, $10\\text{–}20$, and $20\\text{–}30$: $16 + 28 + 24 = 68$ patients.</p><p>(b) Relative frequency of $10\\text{–}20$ min $= \\dfrac{28}{80} \\times 100\\% = 35\\%$.</p>",
          "trap": "Cumulative frequency sums all intervals up to the cutoff ($30$ min), not just the single $20\\text{–}30$ interval."
        },
        {
          "id": "C6-7",
          "number": 7,
          "type": "frq",
          "topic": "7B-2",
          "difficulty": "medium",
          "prompt": "In the $xy$-plane, line $\\ell$ has equation $y = mx + 6$ with $m < 0$. The triangle bounded by line $\\ell$, the positive $x$-axis, and the positive $y$-axis has an area of $12$ square units. Find the value of $m$.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$m = -\\dfrac{3}{2}$",
          "solution": "<p>The $y$-intercept is $(0, 6)$, so the vertical leg of the right triangle has length $6$.</p><p>Let $(a, 0)$ with $a > 0$ be the $x$-intercept. Area $= \\dfrac{1}{2}(a)(6) = 12 \\implies 3a = 12 \\implies a = 4$.</p><p>So line $\\ell$ passes through $(0, 6)$ and $(4, 0)$, giving slope $m = \\dfrac{0 - 6}{4 - 0} = -\\dfrac{3}{2}$.</p>",
          "trap": "Because $m < 0$, the line slopes downward from $(0, 6)$ to $(4, 0)$ in Quadrant I."
        },
        {
          "id": "C6-8",
          "number": 8,
          "type": "frq",
          "topic": "8A-1",
          "difficulty": "medium",
          "prompt": "Use special product formulas (without brute-force multiplication) to evaluate $2026^2 - 2025 \\times 2027$ and $(99.5)^2$.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$1$ and $9900.25$",
          "solution": "<p>First expression: $2026^2 - (2026 - 1)(2026 + 1) = 2026^2 - (2026^2 - 1) = 1$.</p><p>Second expression: $(100 - 0.5)^2 = 100^2 - 2(100)(0.5) + (0.5)^2 = 10000 - 100 + 0.25 = 9900.25$.</p>",
          "trap": "Notice $(a - 1)(a + 1) = a^2 - 1$, and distribute the minus sign so $-(-1) = +1$!"
        },
        {
          "id": "C6-9",
          "number": 9,
          "type": "frq",
          "topic": "8A-2",
          "difficulty": "medium",
          "prompt": "Given that $\\sqrt{3} \\approx 1.732$ and $\\sqrt{30} \\approx 5.477$, find the approximate value of $\\sqrt{1200} - \\sqrt{0.03}$ rounded to three decimal places.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$34.467$",
          "solution": "<p>Rewrite each radical in terms of $\\sqrt{3}$ or $\\sqrt{30}$:</p><p>$\\sqrt{1200} = \\sqrt{400 \\times 3} = 20\\sqrt{3} \\approx 20(1.732) = 34.640$.</p><p>$\\sqrt{0.03} = \\sqrt{\\dfrac{3}{100}} = \\dfrac{\\sqrt{3}}{10} \\approx \\dfrac{1.732}{10} = 0.1732$.</p><p>Subtract: $34.640 - 0.1732 = 34.4668 \\approx 34.467$.</p>",
          "trap": "Factors pulled outside a square root must be perfect squares ($100$, $400$): $\\sqrt{0.03} = \\sqrt{3/100}$, NOT $\\sqrt{30}/100$."
        },
        {
          "id": "C6-10",
          "number": 10,
          "type": "frq",
          "topic": "8A-3",
          "difficulty": "medium",
          "prompt": "If $x^2 + kx - 24$ factors as $(x + a)(x + b)$ where $a$ and $b$ are integers, list ALL possible positive values of $k$.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$2, \\; 5, \\; 10, \\; 23$",
          "solution": "<p>We need integer pairs $(a, b)$ with $a \\cdot b = -24$ and $k = a + b > 0$.</p><p>Since $k > 0$, the factor with the larger absolute value must be positive:</p><p>$(6, -4) \\to k = 2$; $(8, -3) \\to k = 5$; $(12, -2) \\to k = 10$; $(24, -1) \\to k = 23$.</p>",
          "trap": "Check ALL factor pairs of $24$: $(1,24), (2,12), (3,8), (4,6)$, and remember $a$ and $b$ have opposite signs."
        }
      ]
    },
    {
      "setNumber": 7,
      "subtitle": "Cycle 4A · Expressions, Linear Systems, Geometry & Quadratics",
      "focusNote": "Covers 10 units across 7上, 7下, and 8上. Pair with Set 8 to complete Cycle 4.",
      "questions": [
        {
          "id": "C7-1",
          "number": 1,
          "type": "mc",
          "topic": "7A-1",
          "difficulty": "medium",
          "prompt": "Evaluate $-2^4 - (-3)^3 + |5 - 12| \\cdot (-2)$.",
          "options": [
            "$-4$",
            "$-3$",
            "$19$",
            "$29$"
          ],
          "diagram": null,
          "answerLetter": "B",
          "answerText": "$-3$",
          "solution": "<p>Evaluate term by term: $-2^4 = -(16) = -16$, $(-3)^3 = -27$, and $|5 - 12| \\cdot (-2) = 7 \\cdot (-2) = -14$.</p><p>Combine: $-16 - (-27) + (-14) = -16 + 27 - 14 = -3$.</p>",
          "trap": "$-2^4 = -16$ (exponent applies before the minus sign), whereas $(-2)^4 = +16$."
        },
        {
          "id": "C7-2",
          "number": 2,
          "type": "mc",
          "topic": "7A-5",
          "difficulty": "medium",
          "prompt": "If the equation $4(x - 2) + ax = 6x + b$ has <strong>no solution</strong> for $x$, which of the following MUST be true about constants $a$ and $b$?",
          "options": [
            "$a = 2$ and $b = -8$",
            "$a = 2$ and $b \\ne -8$",
            "$a \\ne 2$ and $b = -8$",
            "$a = 6$ and $b \\ne -8$"
          ],
          "diagram": null,
          "answerLetter": "B",
          "answerText": "$a = 2$ and $b \\ne -8$",
          "solution": "<p>Expand the left side: $(4 + a)x - 8 = 6x + b$.</p><p>For no solution, the $x$-coefficients must match ($4 + a = 6 \\implies a = 2$) while the constants must differ ($b \\ne -8$).</p>",
          "trap": "If $a = 2$ AND $b = -8$, both sides are identical ($6x - 8 = 6x - 8$), giving infinitely many solutions instead of no solution!"
        },
        {
          "id": "C7-3",
          "number": 3,
          "type": "mc",
          "topic": "7B-2",
          "difficulty": "medium",
          "prompt": "In the $xy$-plane, points $A(-3, 2)$, $B(1, 5)$, and $C(5, k)$ are collinear (lie on the same straight line). What is the value of $k$?",
          "options": [
            "$7$",
            "$8$",
            "$9$",
            "$10$"
          ],
          "diagram": null,
          "answerLetter": "B",
          "answerText": "$8$",
          "solution": "<p>Slope of $AB = \\dfrac{5 - 2}{1 - (-3)} = \\dfrac{3}{4}$.</p><p>Since $B$ and $C$ lie on the same line, $\\dfrac{k - 5}{5 - 1} = \\dfrac{3}{4} \\implies \\dfrac{k - 5}{4} = \\dfrac{3}{4} \\implies k = 8$.</p>",
          "trap": "Collinear points always share the exact same slope between any pair of points."
        },
        {
          "id": "C7-4",
          "number": 4,
          "type": "mc",
          "topic": "7B-4",
          "difficulty": "medium",
          "prompt": "An elevator has a weight limit of $1{,}000\\text{ kg}$. A delivery worker weighing $72\\text{ kg}$ is loading identical boxes that weigh $28\\text{ kg}$ each. Which inequality represents the number of boxes $b$ the worker can load onto the elevator together with himself?",
          "options": [
            "$28b + 72 \\ge 1000$",
            "$28b + 72 \\le 1000$",
            "$72b + 28 \\le 1000$",
            "$28b \\le 1000$"
          ],
          "diagram": null,
          "answerLetter": "B",
          "answerText": "$28b + 72 \\le 1000$",
          "solution": "<p>Total weight $= 28b + 72$, which must be at most ('weight limit') $1{,}000\\text{ kg}$: $28b + 72 \\le 1000$.</p>",
          "trap": "Don't forget to include the worker's own weight ($72\\text{ kg}$) in the total load."
        },
        {
          "id": "C7-5",
          "number": 5,
          "type": "mc",
          "topic": "8A-1",
          "difficulty": "medium",
          "prompt": "When $2x^3 - 3x^2 + 5x - 7$ is divided by $x^2 + 1$, what is the remainder?",
          "options": [
            "$3x - 4$",
            "$3x - 10$",
            "$7x - 4$",
            "$5x - 7$"
          ],
          "diagram": null,
          "answerLetter": "A",
          "answerText": "$3x - 4$",
          "solution": "<p>Perform polynomial long division:</p><p>$2x(x^2 + 1) = 2x^3 + 2x$. Subtract from $2x^3 - 3x^2 + 5x - 7$ to get $-3x^2 + 3x - 7$.</p><p>Next, $-3(x^2 + 1) = -3x^2 - 3$. Subtract to get $(-3x^2 + 3x - 7) - (-3x^2 - 3) = 3x - 4$.</p>",
          "trap": "Align missing terms ($0x$ in $x^2 + 0x + 1$) carefully when subtracting during polynomial long division."
        },
        {
          "id": "C7-6",
          "number": 6,
          "type": "frq",
          "topic": "7A-3",
          "difficulty": "medium",
          "prompt": "How many positive factors does $360$ have, and how many of those positive factors are <strong>even</strong>?",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$24$ total positive factors; $18$ even factors",
          "solution": "<p>Prime factorization: $360 = 2^3 \\cdot 3^2 \\cdot 5^1$.</p><p>Total positive factors $= (3 + 1)(2 + 1)(1 + 1) = 4 \\times 3 \\times 2 = 24$.</p><p>Odd factors use only $3^2 \\cdot 5^1$: $(2 + 1)(1 + 1) = 6$. Thus even factors $= 24 - 6 = 18$ (or $3 \\times 3 \\times 2 = 18$ since the power of $2$ must be $1, 2,$ or $3$).</p>",
          "trap": "Remember to add $1$ to each exponent (to allow exponent $0$) when counting factors!"
        },
        {
          "id": "C7-7",
          "number": 7,
          "type": "frq",
          "topic": "7B-1",
          "difficulty": "medium",
          "prompt": "Two lines $2x + ay = 10$ and $bx - 3y = -1$ intersect at the point $(2, 2)$. Find the values of $a$ and $b$.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$a = 3, \\; b = \\dfrac{5}{2}$",
          "solution": "<p>Since $(2, 2)$ lies on both lines, substitute $x = 2, y = 2$ into each equation:</p><p>$2(2) + a(2) = 10 \\implies 2a = 6 \\implies a = 3$.</p><p>$b(2) - 3(2) = -1 \\implies 2b = 5 \\implies b = \\dfrac{5}{2}$.</p>",
          "trap": "An intersection point satisfies BOTH equations simultaneously—plug it right in!"
        },
        {
          "id": "C7-8",
          "number": 8,
          "type": "frq",
          "topic": "7B-6",
          "difficulty": "medium",
          "prompt": "A regular hexagon has side length $6$. (a) What is the measure of each interior angle of a regular hexagon? (b) By dividing it into $6$ congruent equilateral triangles, find its exact area (you may use $\\sqrt{3}$).",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "(a) $120^\\circ$; (b) $54\\sqrt{3}$",
          "solution": "<p>(a) Interior angle $= \\dfrac{(6 - 2) \\times 180^\\circ}{6} = \\dfrac{720^\\circ}{6} = 120^\\circ$.</p><p>(b) Each equilateral triangle of side $6$ has height $h = \\sqrt{6^2 - 3^2} = \\sqrt{27} = 3\\sqrt{3}$ and area $\\dfrac{1}{2}(6)(3\\sqrt{3}) = 9\\sqrt{3}$.</p><p>Total hexagon area $= 6 \\times 9\\sqrt{3} = 54\\sqrt{3}$.</p>",
          "trap": "Split an equilateral triangle with an altitude to get a $30^\\circ\\text{-}60^\\circ\\text{-}90^\\circ$ right triangle with legs $3$ and $3\\sqrt{3}$."
        },
        {
          "id": "C7-9",
          "number": 9,
          "type": "frq",
          "topic": "8A-2",
          "difficulty": "medium",
          "prompt": "In rectangle $ABCD$, $AB = 6$ and $BC = 11$. Point $E$ is on side $BC$ with $BE = 3$, and point $F$ is on side $CD$ with $CF = 4$. Is $\\triangle AEF$ a right triangle? Justify your answer using side lengths.",
          "options": null,
          "diagram": {
            "type": "geometry",
            "width": 320,
            "height": 200,
            "polygons": [
              {
                "points": [
                  [
                    50,
                    35
                  ],
                  [
                    270,
                    35
                  ],
                  [
                    270,
                    165
                  ],
                  [
                    50,
                    165
                  ]
                ],
                "fill": "none",
                "stroke": "#64748b",
                "width": 1.5
              },
              {
                "points": [
                  [
                    50,
                    35
                  ],
                  [
                    110,
                    165
                  ],
                  [
                    270,
                    85
                  ]
                ],
                "fill": "rgba(37,99,235,0.12)",
                "stroke": "#2563eb",
                "width": 2
              }
            ],
            "labels": [
              {
                "x": 38,
                "y": 32,
                "text": "A"
              },
              {
                "x": 38,
                "y": 175,
                "text": "B"
              },
              {
                "x": 280,
                "y": 175,
                "text": "C"
              },
              {
                "x": 280,
                "y": 32,
                "text": "D"
              },
              {
                "x": 110,
                "y": 182,
                "text": "E"
              },
              {
                "x": 282,
                "y": 88,
                "text": "F"
              },
              {
                "x": 34,
                "y": 100,
                "text": "6"
              },
              {
                "x": 80,
                "y": 180,
                "text": "3"
              },
              {
                "x": 282,
                "y": 128,
                "text": "4"
              }
            ]
          },
          "answerLetter": null,
          "answerText": "Yes, $\\triangle AEF$ is a right triangle with $\\angle AEF = 90^\\circ$ ($AE^2 + EF^2 = 45 + 80 = 125 = AF^2$).",
          "solution": "<p>Compute the squared side lengths from the three corner right triangles:</p><p>$AE^2 = AB^2 + BE^2 = 6^2 + 3^2 = 36 + 9 = 45$.</p><p>$EF^2 = EC^2 + CF^2 = (11 - 3)^2 + 4^2 = 8^2 + 4^2 = 64 + 16 = 80$.</p><p>$AF^2 = AD^2 + DF^2 = 11^2 + (6 - 4)^2 = 121 + 4 = 125$.</p><p>Since $AE^2 + EF^2 = 45 + 80 = 125 = AF^2$, by the Converse of the Pythagorean Theorem, $\\triangle AEF$ is a right triangle with $\\angle AEF = 90^\\circ$.</p>",
          "trap": "Use the Converse of the Pythagorean Theorem ($a^2 + b^2 = c^2$) rather than assuming the angle looks like $90^\\circ$."
        },
        {
          "id": "C7-10",
          "number": 10,
          "type": "frq",
          "topic": "8A-4",
          "difficulty": "medium",
          "prompt": "Solve $x^2 - 8x + 11 = 0$ by <strong>completing the square</strong>. Write your answer in exact simplified radical form $p \\pm \\sqrt{q}$.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$4 \\pm \\sqrt{5}$",
          "solution": "<p>Move the constant term: $x^2 - 8x = -11$.</p><p>Add $\\left(\\dfrac{-8}{2}\\right)^2 = 16$ to both sides: $x^2 - 8x + 16 = -11 + 16 \\implies (x - 4)^2 = 5$.</p><p>Take square roots: $x - 4 = \\pm\\sqrt{5} \\implies x = 4 \\pm \\sqrt{5}$.</p>",
          "trap": "Remember to add $16$ to BOTH sides of the equation when completing the square."
        }
      ]
    },
    {
      "setNumber": 8,
      "subtitle": "Cycle 4B · Powers, Fractions, Proportions, Factoring & Data",
      "focusNote": "Completes all 16 units of Cycle 4 together with Set 7.",
      "questions": [
        {
          "id": "C8-1",
          "number": 1,
          "type": "mc",
          "topic": "7A-2",
          "difficulty": "medium",
          "prompt": "What is the units (ones) digit of $3^{2026} + 7^{2026}$?",
          "options": [
            "$0$",
            "$4$",
            "$6$",
            "$8$"
          ],
          "diagram": null,
          "answerLetter": "D",
          "answerText": "$8$",
          "solution": "<p>Powers of $3$ cycle in units digits with period $4$: $3^1\\to 3,\\; 3^2\\to 9,\\; 3^3\\to 7,\\; 3^4\\to 1$.</p><p>Since $2026 = 4(506) + 2$, $3^{2026}$ ends in $9$.</p><p>Powers of $7$ also cycle with period $4$: $7^1\\to 7,\\; 7^2\\to 9,\\; 7^3\\to 3,\\; 7^4\\to 1$. So $7^{2026}$ ends in $9$.</p><p>Sum of units digits: $9 + 9 = 18 \\implies$ units digit is $8$.</p>",
          "trap": "Divide the exponent by the cycle length $4$ and use the remainder ($2$), not the whole exponent."
        },
        {
          "id": "C8-2",
          "number": 2,
          "type": "mc",
          "topic": "7A-4",
          "difficulty": "medium",
          "prompt": "Pipe A alone can fill a pool in $6$ hours, and Pipe B alone can fill the same pool in $9$ hours. If Pipe A runs alone for $2$ hours and then both pipes run together until the pool is full, how many <strong>additional</strong> hours do both pipes run together?",
          "options": [
            "$2.0$",
            "$2.4$",
            "$2.8$",
            "$3.6$"
          ],
          "diagram": null,
          "answerLetter": "B",
          "answerText": "$2.4$",
          "solution": "<p>In $2$ hours, Pipe A completes $\\dfrac{2}{6} = \\dfrac{1}{3}$ of the pool, leaving $\\dfrac{2}{3}$ remaining.</p><p>Combined rate of A and B $= \\dfrac{1}{6} + \\dfrac{1}{9} = \\dfrac{5}{18}$ pool/hour.</p><p>Additional time $= \\dfrac{2/3}{5/18} = \\dfrac{2}{3} \\times \\dfrac{18}{5} = \\dfrac{12}{5} = 2.4$ hours.</p>",
          "trap": "Do not average $6$ and $9$ hours! Add their RATES ($1/6 + 1/9$) and multiply by remaining fraction $2/3$."
        },
        {
          "id": "C8-3",
          "number": 3,
          "type": "mc",
          "topic": "7B-3",
          "difficulty": "medium",
          "prompt": "A chemistry mixture contains salt and water in a $3:17$ ratio by mass. How many grams of pure salt must be added to $200\\text{ g}$ of this mixture so that the new ratio of salt to water is $1:4$?",
          "options": [
            "$8.5$",
            "$10$",
            "$12.5$",
            "$15$"
          ],
          "diagram": null,
          "answerLetter": "C",
          "answerText": "$12.5$",
          "solution": "<p>In $200\\text{ g}$ of the $3:17$ mixture ($20$ parts), salt $= \\dfrac{3}{20}(200) = 30\\text{ g}$ and water $= 170\\text{ g}$.</p><p>Adding $s$ grams of pure salt leaves water unchanged at $170\\text{ g}$: $\\dfrac{30 + s}{170} = \\dfrac{1}{4}$.</p><p>$4(30 + s) = 170 \\implies 120 + 4s = 170 \\implies 4s = 50 \\implies s = 12.5\\text{ g}$.</p>",
          "trap": "Adding pure salt does NOT change the mass of water ($170\\text{ g}$), only the salt and total mass!"
        },
        {
          "id": "C8-4",
          "number": 4,
          "type": "mc",
          "topic": "7B-5",
          "difficulty": "medium",
          "prompt": "A set of $5$ distinct positive integers has a median of $12$ and a mean of $14$. What is the <strong>maximum</strong> possible value of the largest integer in the set?",
          "options": [
            "$32$",
            "$38$",
            "$42$",
            "$45$"
          ],
          "diagram": null,
          "answerLetter": "C",
          "answerText": "$42$",
          "solution": "<p>Sum of the $5$ integers $= 5 \\times 14 = 70$.</p><p>To maximize the largest integer $e$ in $a < b < 12 < d < e$, minimize the other four distinct positive integers: $a = 1$, $b = 2$, $c = 12$, $d = 13$.</p><p>Then $e = 70 - (1 + 2 + 12 + 13) = 70 - 28 = 42$.</p>",
          "trap": "Remember the integers must be DISTINCT and POSITIVE, so the smallest allowed values are $1, 2$ and $d = 13$ (not $0, 0, 12$)."
        },
        {
          "id": "C8-5",
          "number": 5,
          "type": "mc",
          "topic": "8A-3",
          "difficulty": "medium",
          "prompt": "Factor completely: $x^4 - 13x^2 + 36$.",
          "options": [
            "$(x^2 - 4)(x^2 - 9)$",
            "$(x - 2)(x + 2)(x - 3)(x + 3)$",
            "$(x - 2)^2(x - 3)^2$",
            "$(x^2 - 6)^2$"
          ],
          "diagram": null,
          "answerLetter": "B",
          "answerText": "$(x - 2)(x + 2)(x - 3)(x + 3)$",
          "solution": "<p>Treat $x^2$ as a single variable: $x^4 - 13x^2 + 36 = (x^2 - 4)(x^2 - 9)$.</p><p>Factor each difference of squares completely: $(x - 2)(x + 2)(x - 3)(x + 3)$.</p>",
          "trap": "Choice A is NOT completely factored—always continue factoring differences of squares like $x^2 - 4$ and $x^2 - 9$."
        },
        {
          "id": "C8-6",
          "number": 6,
          "type": "frq",
          "topic": "8A-5",
          "difficulty": "medium",
          "prompt": "The table below summarizes the daily screen time (in minutes) of $25$ students: $0\\text{–}30$ ($3$ students), $30\\text{–}60$ ($7$ students), $60\\text{–}90$ ($9$ students), $90\\text{–}120$ ($6$ students). Using class midpoints ($15, 45, 75, 105$), estimate the <strong>mean</strong> daily screen time, and find the <strong>relative frequency</strong> of students with at least $60$ minutes.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "Estimated mean $= 66.6\\text{ min}$; Relative frequency $(\\ge 60) = 60\\%$",
          "solution": "<p>Total students $= 3 + 7 + 9 + 6 = 25$.</p><p>Estimated sum $= 3(15) + 7(45) + 9(75) + 6(105) = 45 + 315 + 675 + 630 = 1665$.</p><p>Estimated mean $= \\dfrac{1665}{25} = 66.6$ minutes.</p><p>Students $\\ge 60$ min $= 9 + 6 = 15$, so relative frequency $= \\dfrac{15}{25} \\times 100\\% = 60\\%$.</p>",
          "trap": "Weight each class midpoint by its frequency—do NOT just average the four midpoints $(15+45+75+105)/4$."
        },
        {
          "id": "C8-7",
          "number": 7,
          "type": "frq",
          "topic": "7B-4",
          "difficulty": "medium",
          "prompt": "A tutor earns $\\$45$ per session on weekdays and $\\$60$ per session on weekends. In a week, she wants to run at most $14$ sessions in total and earn at least $\\$720$. What is the <strong>minimum</strong> number of weekend sessions she must run?",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$6$ weekend sessions",
          "solution": "<p>Let $w$ be weekend sessions and $d$ be weekday sessions. To minimize $w$, maximize total sessions at $14$: $d = 14 - w$.</p><p>Earnings: $60w + 45(14 - w) \\ge 720 \\implies 60w + 630 - 45w \\ge 720 \\implies 15w \\ge 90 \\implies w \\ge 6$.</p><p>Check: $6$ weekend ($\\$360$) $+ 8$ weekday ($\\$360$) $= \\$720$.</p>",
          "trap": "To minimize the higher-paying sessions, fill all remaining slots up to the $14$-session cap with lower-paying sessions."
        },
        {
          "id": "C8-8",
          "number": 8,
          "type": "frq",
          "topic": "7B-6",
          "difficulty": "medium",
          "prompt": "On a coordinate grid, square $ABCD$ has vertices $A(1, 2)$, $B(5, 2)$, $C(5, 6)$, and $D(1, 6)$. (a) Find the coordinates of the image of vertex $C$ when reflected across the $y$-axis. (b) Find the coordinates of the image of vertex $B$ when reflected across the horizontal line $y = 4$.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "(a) $(-5, 6)$; (b) $(5, 6)$",
          "solution": "<p>(a) Reflecting $(x, y)$ across the $y$-axis negates $x$: $C(5, 6) \\to (-5, 6)$.</p><p>(b) Line $y = 4$ is $2$ units above $B(5, 2)$. Reflecting $2$ units across $y = 4$ puts $B'$ at $y = 4 + 2 = 6$, so $B' = (5, 6)$.</p>",
          "trap": "Reflecting across a line $y = k$ keeps the $x$-coordinate unchanged and preserves vertical distance to $y = k$."
        },
        {
          "id": "C8-9",
          "number": 9,
          "type": "frq",
          "topic": "8A-2",
          "difficulty": "medium",
          "prompt": "Find the perimeter of a rhombus whose diagonals have lengths $12\\text{ cm}$ and $16\\text{ cm}$.",
          "options": null,
          "diagram": {
            "type": "geometry",
            "width": 300,
            "height": 200,
            "polygons": [
              {
                "points": [
                  [
                    150,
                    30
                  ],
                  [
                    250,
                    100
                  ],
                  [
                    150,
                    170
                  ],
                  [
                    50,
                    100
                  ]
                ],
                "fill": "rgba(37,99,235,0.08)"
              }
            ],
            "lines": [
              {
                "x1": 150,
                "y1": 30,
                "x2": 150,
                "y2": 170,
                "dashed": true,
                "color": "#2563eb"
              },
              {
                "x1": 50,
                "y1": 100,
                "x2": 250,
                "y2": 100,
                "dashed": true,
                "color": "#2563eb"
              }
            ],
            "rightAngles": [
              {
                "vx": 150,
                "vy": 100,
                "ax": 150,
                "ay": 30,
                "bx": 250,
                "by": 100
              }
            ],
            "labels": [
              {
                "x": 150,
                "y": 20,
                "text": "A"
              },
              {
                "x": 262,
                "y": 104,
                "text": "B"
              },
              {
                "x": 150,
                "y": 188,
                "text": "C"
              },
              {
                "x": 38,
                "y": 104,
                "text": "D"
              },
              {
                "x": 195,
                "y": 93,
                "text": "d1 = 16",
                "size": 11,
                "color": "#2563eb"
              },
              {
                "x": 122,
                "y": 68,
                "text": "d2 = 12",
                "size": 11,
                "color": "#2563eb"
              }
            ]
          },
          "answerLetter": null,
          "answerText": "$40\\text{ cm}$",
          "solution": "<p>The diagonals of a rhombus bisect each other at right angles ($90^\\circ$).</p><p>Each of the four congruent right triangles has legs $\\dfrac{12}{2} = 6\\text{ cm}$ and $\\dfrac{16}{2} = 8\\text{ cm}$.</p><p>Side length $= \\sqrt{6^2 + 8^2} = 10\\text{ cm}$, so perimeter $= 4 \\times 10 = 40\\text{ cm}$.</p>",
          "trap": "Always halve the diagonals ($6$ and $8$) before applying the Pythagorean theorem!"
        },
        {
          "id": "C8-10",
          "number": 10,
          "type": "frq",
          "topic": "8A-4",
          "difficulty": "medium",
          "prompt": "Let $r_1$ and $r_2$ be the two solutions of $x^2 - 7x + 5 = 0$. Without solving for $r_1$ and $r_2$ individually, find the value of $r_1^2 + r_2^2$.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$39$",
          "solution": "<p>By Vieta's formulas: $r_1 + r_2 = 7$ and $r_1 r_2 = 5$.</p><p>Use $r_1^2 + r_2^2 = (r_1 + r_2)^2 - 2r_1 r_2 = 7^2 - 2(5) = 49 - 10 = 39$.</p>",
          "trap": "Trying to plug $\\frac{7 \\pm \\sqrt{29}}{2}$ into squares invites arithmetic errors; Vieta's identity solves it in 2 steps!"
        }
      ]
    },
    {
      "setNumber": 9,
      "subtitle": "Cycle 5A · SAT Synthesis: Equations, Graphs, Geometry & Roots",
      "focusNote": "Covers 10 units across 7上, 7下, and 8上. Pair with Set 10 to complete Cycle 5.",
      "questions": [
        {
          "id": "C9-1",
          "number": 1,
          "type": "mc",
          "topic": "7A-1",
          "difficulty": "medium",
          "prompt": "On a number line, $A$ is at $-9$ and $B$ is at $15$. Point $C$ lies on segment $AB$ such that the ratio of lengths $AC : CB = 1 : 3$. What coordinate represents point $C$?",
          "options": [
            "$-3$",
            "$0$",
            "$3$",
            "$6$"
          ],
          "diagram": null,
          "answerLetter": "A",
          "answerText": "$-3$",
          "solution": "<p>Total distance $AB = 15 - (-9) = 24$.</p><p>Since $AC : CB = 1 : 3$, $AC$ is $\\dfrac{1}{1+3} = \\dfrac{1}{4}$ of $24$, so $AC = 6$.</p><p>Moving $6$ units right from $A(-9)$ gives $C = -9 + 6 = -3$.</p>",
          "trap": "Do not divide $24$ by $3$ ($1:3$ has $1+3=4$ total parts, not $3$!)."
        },
        {
          "id": "C9-2",
          "number": 2,
          "type": "mc",
          "topic": "7A-5",
          "difficulty": "medium",
          "prompt": "For what value of $m$ does the equation $\\dfrac{2x - 1}{3} - \\dfrac{x + m}{2} = \\dfrac{x - 17}{6}$ hold true for <strong>all</strong> real numbers $x$?",
          "options": [
            "$2$",
            "$3$",
            "$5$",
            "$7$"
          ],
          "diagram": null,
          "answerLetter": "C",
          "answerText": "$5$",
          "solution": "<p>Multiply every term by $6$: $2(2x - 1) - 3(x + m) = x - 17$.</p><p>Simplify left side: $4x - 2 - 3x - 3m = x - (2 + 3m)$.</p><p>For an identity (all real $x$), match constants: $-(2 + 3m) = -17 \\implies 2 + 3m = 17 \\implies 3m = 15 \\implies m = 5$.</p>",
          "trap": "Distribute the minus sign across $(x + m)$ after multiplying by $6$: $-3(x + m) = -3x - 3m$, NOT $-3x + 3m$."
        },
        {
          "id": "C9-3",
          "number": 3,
          "type": "mc",
          "topic": "7B-2",
          "difficulty": "medium",
          "prompt": "In the $xy$-plane, line $\\ell$ passes through $(0, -4)$ and $(6, 0)$. Which point also lies on line $\\ell$?",
          "options": [
            "$(9, 2)$",
            "$(12, 3)$",
            "$(-3, -5)$",
            "$(3, -1)$"
          ],
          "diagram": null,
          "answerLetter": "A",
          "answerText": "$(9, 2)$",
          "solution": "<p>Slope $= \\dfrac{0 - (-4)}{6 - 0} = \\dfrac{4}{6} = \\dfrac{2}{3}$, so $y = \\dfrac{2}{3}x - 4$.</p><p>Test $(9, 2)$: $y = \\dfrac{2}{3}(9) - 4 = 6 - 4 = 2$. Matches!</p>",
          "trap": "Check slope carefully: $\\Delta y / \\Delta x = 4/6 = 2/3$, not $3/2$."
        },
        {
          "id": "C9-4",
          "number": 4,
          "type": "mc",
          "topic": "7B-4",
          "difficulty": "medium",
          "prompt": "A bookstore sells notebooks at $\\$4.50$ each. With a loyalty card that costs $\\$12$ per year, members receive a $20\\%$ discount on every notebook. What is the minimum number of notebooks a customer must buy in a year so that the total cost with the loyalty card is strictly less than buying without the card?",
          "options": [
            "$12$",
            "$13$",
            "$14$",
            "$15$"
          ],
          "diagram": null,
          "answerLetter": "C",
          "answerText": "$14$",
          "solution": "<p>Discounted price per notebook $= 0.80 \\times 4.50 = \\$3.60$.</p><p>We need $12 + 3.60n < 4.50n \\implies 12 < 0.90n \\implies n > \\dfrac{12}{0.9} = 13.\\overline{3}$.</p><p>The smallest integer greater than $13.\\overline{3}$ is $14$.</p>",
          "trap": "Watch 'strictly less than': at $n = 13$, card total is $58.80 > 58.50$. Only at $n = 14$ ($62.40 < 63.00$) is the card cheaper."
        },
        {
          "id": "C9-5",
          "number": 5,
          "type": "mc",
          "topic": "8A-1",
          "difficulty": "medium",
          "prompt": "If $a + b = 6$ and $ab = 7$, what is the value of $a^3 + b^3$? (Hint: factor $a^3 + b^3$ or multiply $(a+b)(a^2 - ab + b^2)$.)",
          "options": [
            "$90$",
            "$108$",
            "$126$",
            "$144$"
          ],
          "diagram": null,
          "answerLetter": "A",
          "answerText": "$90$",
          "solution": "<p>First find $a^2 + b^2 = (a + b)^2 - 2ab = 6^2 - 2(7) = 36 - 14 = 22$.</p><p>Notice $(a + b)(a^2 - ab + b^2) = a^3 + b^3 = 6(22 - 7) = 6(15) = 90$.</p>",
          "trap": "Remember $a^3 + b^3 \\ne (a + b)^3$: in fact $(a+b)^3 = a^3 + b^3 + 3ab(a+b)$, giving $216 - 3(7)(6) = 90$ as well."
        },
        {
          "id": "C9-6",
          "number": 6,
          "type": "frq",
          "topic": "7A-3",
          "difficulty": "medium",
          "prompt": "Two positive integers $A$ and $B$ have $\\gcd(A, B) = 18$ and $\\text{lcm}(A, B) = 540$. If $A = 90$, find $B$.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$108$",
          "solution": "<p>Use the identity $A \\times B = \\gcd(A, B) \\times \\text{lcm}(A, B)$:</p><p>$90 \\times B = 18 \\times 540 \\implies B = \\dfrac{18 \\times 540}{90} = 18 \\times 6 = 108$.</p><p>Check: $\\gcd(90, 108) = 18$ and $\\text{lcm}(90, 108) = 540$.</p>",
          "trap": "Using $AB = \\gcd(A,B) \\cdot \\text{lcm}(A,B)$ avoids trial and error, and always check that $\\gcd(90, 108) = 18$ actually holds."
        },
        {
          "id": "C9-7",
          "number": 7,
          "type": "frq",
          "topic": "7B-1",
          "difficulty": "medium",
          "prompt": "In a two-digit positive integer, the sum of its digits is $11$. When the digits are reversed, the new two-digit number is $27$ greater than the original number. Find the original two-digit number.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$47$",
          "solution": "<p>Let the tens digit be $t$ and units digit be $u$. Original number $= 10t + u$; reversed $= 10u + t$.</p><p>$\\begin{cases} t + u = 11 \\\\ (10u + t) - (10t + u) = 27 \\end{cases}$</p><p>Second equation simplifies to $9u - 9t = 27 \\implies u - t = 3$.</p><p>Add $t + u = 11$ and $u - t = 3$: $2u = 14 \\implies u = 7, \\; t = 4$, so the original number is $47$.</p>",
          "trap": "A two-digit number with digits $t, u$ equals $10t + u$, NOT $tu$!"
        },
        {
          "id": "C9-8",
          "number": 8,
          "type": "frq",
          "topic": "7B-6",
          "difficulty": "medium",
          "prompt": "A solid structure is built by stacking identical unit cubes on a $2 \\times 2$ square base. Its <strong>top view</strong> is a full $2 \\times 2$ square, its <strong>front view</strong> is a full $2 \\times 2$ square (both left and right columns reach height $2$), and its <strong>right-side view</strong> is also a full $2 \\times 2$ square (both front and back rows reach height $2$). What are the <strong>minimum</strong> and <strong>maximum</strong> total numbers of unit cubes that could form this structure?",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "Minimum $= 6$ cubes; Maximum $= 8$ cubes",
          "solution": "<p>Top view is a full $2\\times 2$ square, so every one of the $4$ base columns has height $1$ or $2$.</p><p>For maximum cubes, set all $4$ stacks to height $2$: $2 + 2 + 2 + 2 = 8$ cubes.</p><p>For minimum cubes, each row and each column needs at least one stack of height $2$: place two stacks of height $2$ on opposite corners (diagonal) and height $1$ on the other two corners, giving $2 + 1 + 1 + 2 = 6$ cubes.</p>",
          "trap": "Placing the two height-$2$ stacks on a diagonal covers BOTH rows and BOTH columns simultaneously!"
        },
        {
          "id": "C9-9",
          "number": 9,
          "type": "frq",
          "topic": "8A-2",
          "difficulty": "medium",
          "prompt": "What is the integer part (floor) of $\\sqrt{150} + \\sqrt{40}$? Show how you bound each square root.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$18$",
          "solution": "<p>Note: Be careful not to just add integer parts separately without checking the decimal parts!</p><p>Actually compute bounds tighter than $1$: $12.2^2 = 148.84 < 150 < 12.3^2 = 151.29$, so $12.2 < \\sqrt{150} < 12.3$.</p><p>And $6.3^2 = 39.69 < 40 < 6.4^2 = 40.96$, so $6.3 < \\sqrt{40} < 6.4$.</p><p>Adding: $18.5 < \\sqrt{150} + \\sqrt{40} < 18.7$, so the integer part is $18$.</p>",
          "trap": "Adding $\\lfloor \\sqrt{150}\\rfloor = 12$ and $\\lfloor \\sqrt{40}\\rfloor = 6$ happens to give $18$, but in general fractional parts can carry over $1$—always check one decimal place!"
        },
        {
          "id": "C9-10",
          "number": 10,
          "type": "frq",
          "topic": "8A-4",
          "difficulty": "medium",
          "prompt": "A rectangular piece of cardboard is $6\\text{ cm}$ longer than it is wide. Squares of side $2\\text{ cm}$ are cut from all four corners, and the sides are folded up to form an open rectangular box with volume $110\\text{ cm}^3$. Find the original dimensions of the cardboard.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$15\\text{ cm}$ by $9\\text{ cm}$",
          "solution": "<p>Let original width be $w\\text{ cm}$, so original length is $(w + 6)\\text{ cm}$.</p><p>After cutting $2\\text{ cm}$ from each corner, the box has base $(w - 4)$ by $(w + 2)$ and height $2$:</p><p>$2(w - 4)(w + 2) = 110 \\implies (w - 4)(w + 2) = 55 \\implies w^2 - 2w - 63 = 0$.</p><p>$(w - 9)(w + 7) = 0$. Since $w > 4$, $w = 9\\text{ cm}$ and original length $= 9 + 6 = 15\\text{ cm}$.</p>",
          "trap": "Cutting $2\\text{ cm}$ squares from BOTH ends reduces each side by $4\\text{ cm}$, not $2\\text{ cm}$!"
        }
      ]
    },
    {
      "setNumber": 10,
      "subtitle": "Cycle 5B · Final Cumulative Synthesis (All 16 Units)",
      "focusNote": "Completes all 16 units of Cycle 5 together with Set 9.",
      "questions": [
        {
          "id": "C10-1",
          "number": 1,
          "type": "mc",
          "topic": "7A-2",
          "difficulty": "medium",
          "prompt": "One nanometer is $10^{-9}$ meters, and one millimeter is $10^{-3}$ meters. How many times larger is $4.2$ millimeters than $7.0 \\times 10^2$ nanometers?",
          "options": [
            "$6 \\times 10^2$",
            "$6 \\times 10^3$",
            "$6 \\times 10^4$",
            "$3 \\times 10^3$"
          ],
          "diagram": null,
          "answerLetter": "B",
          "answerText": "$6 \\times 10^3$",
          "solution": "<p>Convert both to meters: $4.2\\text{ mm} = 4.2 \\times 10^{-3}\\text{ m}$ and $7.0 \\times 10^2\\text{ nm} = 7.0 \\times 10^2 \\times 10^{-9} = 7.0 \\times 10^{-7}\\text{ m}$.</p><p>Ratio $= \\dfrac{4.2 \\times 10^{-3}}{7.0 \\times 10^{-7}} = 0.6 \\times 10^4 = 6 \\times 10^3$.</p>",
          "trap": "Convert both quantities to the same base unit (meters) before dividing, and normalize $0.6 \\times 10^4$ to $6 \\times 10^3$."
        },
        {
          "id": "C10-2",
          "number": 2,
          "type": "mc",
          "topic": "7A-4",
          "difficulty": "medium",
          "prompt": "Evaluate $\\dfrac{11}{13} \\times \\left(-\\dfrac{5}{4}\\right) + \\dfrac{11}{13} \\times \\left(-\\dfrac{21}{4}\\right) - \\dfrac{11}{13} \\times \\dfrac{1}{2}$.",
          "options": [
            "$-\\dfrac{11}{2}$",
            "$-\\dfrac{11}{13}$",
            "$-\\dfrac{77}{13}$",
            "$-\\dfrac{143}{26}$"
          ],
          "diagram": null,
          "answerLetter": "C",
          "answerText": "$-\\dfrac{77}{13}$",
          "solution": "<p>Factor out the common fraction $\\dfrac{11}{13}$:</p><p>$\\dfrac{11}{13}\\left(-\\dfrac{5}{4} - \\dfrac{21}{4} - \\dfrac{2}{4}\\right) = \\dfrac{11}{13}\\left(-\\dfrac{28}{4}\\right) = \\dfrac{11}{13}(-7) = -\\dfrac{77}{13}$.</p>",
          "trap": "Factor out $\\frac{11}{13}$ first using the distributive property instead of multiplying three separate terms."
        },
        {
          "id": "C10-3",
          "number": 3,
          "type": "mc",
          "topic": "7B-3",
          "difficulty": "medium",
          "prompt": "Given that $y$ is directly proportional to $x$, and $z$ is inversely proportional to $y$. When $x = 3$, $y = 12$ and $z = 5$. What is the value of $z$ when $x = 5$?",
          "options": [
            "$3$",
            "$4$",
            "$\\dfrac{25}{3}$",
            "$20$"
          ],
          "diagram": null,
          "answerLetter": "A",
          "answerText": "$3$",
          "solution": "<p>Since $y = k_1 x$: $12 = k_1(3) \\implies k_1 = 4$, so when $x = 5$, $y = 4(5) = 20$.</p><p>Since $yz = k_2$: $12 \\times 5 = 60 = k_2$, so when $y = 20$, $z = \\dfrac{60}{20} = 3$.</p>",
          "trap": "Notice $z$ is inversely proportional to $x$ as well ($xz = 15$): as $x$ grows from $3$ to $5$, $z$ shrinks from $5$ to $3$."
        },
        {
          "id": "C10-4",
          "number": 4,
          "type": "mc",
          "topic": "7B-5",
          "difficulty": "medium",
          "prompt": "On five tests, Noah's scores are $78, 84, 84, 90,$ and $94$. What score must Noah earn on his sixth test so that the <strong>median</strong> of all six scores is $86$?",
          "options": [
            "$84$",
            "$86$",
            "$88$",
            "$90$"
          ],
          "diagram": null,
          "answerLetter": "C",
          "answerText": "$88$",
          "solution": "<p>The five sorted scores are $78, 84, 84, 90, 94$. With a 6th score $s$, the median is the average of the 3rd and 4th scores.</p><p>If $s \\le 84$, 3rd and 4th are $84$ and $84$ (median $84$). If $s \\ge 90$, 3rd and 4th are $84$ and $90$ (median $87$).</p><p>Thus $s$ must be between $84$ and $90$, making the 3rd and 4th values $84$ and $s$: $\\dfrac{84 + s}{2} = 86 \\implies s = 88$.</p>",
          "trap": "Do not confuse median with mean! Check where the 6th score sits in sorted order."
        },
        {
          "id": "C10-5",
          "number": 5,
          "type": "mc",
          "topic": "8A-3",
          "difficulty": "medium",
          "prompt": "Factor completely: $x^2 - y^2 - 6y - 9$.",
          "options": [
            "$(x - y - 3)(x + y + 3)$",
            "$(x - y + 3)(x + y - 3)$",
            "$(x - y - 3)^2$",
            "$(x + y - 3)(x + y + 3)$"
          ],
          "diagram": null,
          "answerLetter": "A",
          "answerText": "$(x - y - 3)(x + y + 3)$",
          "solution": "<p>Group the last three terms: $x^2 - (y^2 + 6y + 9) = x^2 - (y + 3)^2$.</p><p>Apply difference of squares: $(x - (y + 3))(x + (y + 3)) = (x - y - 3)(x + y + 3)$.</p>",
          "trap": "Use $1 + 3$ grouping and factor out the negative sign from $-y^2 - 6y - 9 = -(y + 3)^2$."
        },
        {
          "id": "C10-6",
          "number": 6,
          "type": "frq",
          "topic": "8A-5",
          "difficulty": "medium",
          "prompt": "A survey of $200$ commuters recorded daily commute times in a cumulative frequency table:<br>• Under $15\\text{ min}$: $28$<br>• Under $30\\text{ min}$: $94$<br>• Under $45\\text{ min}$: $162$<br>• Under $60\\text{ min}$: $200$<br>Find (a) the number of commuters with commute times in $[30, 45)$ minutes, and (b) the <strong>relative frequency</strong> (in percent) of commuters whose commute is at least $45$ minutes.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "(a) $68$ commuters; (b) $19\\%$",
          "solution": "<p>(a) Count in $[30, 45) = 162 - 94 = 68$ commuters.</p><p>(b) Count with commute $\\ge 45\\text{ min} = 200 - 162 = 38$ commuters. Relative frequency $= \\dfrac{38}{200} \\times 100\\% = 19\\%$.</p>",
          "trap": "Remember the table gives CUMULATIVE counts ('Under X'), so subtract adjacent entries to find individual class counts."
        },
        {
          "id": "C10-7",
          "number": 7,
          "type": "frq",
          "topic": "7A-5",
          "difficulty": "medium",
          "prompt": "A two-day marathon relay covers $42\\text{ km}$. On Day 1, Team A ran $4\\text{ km}$ more than half the distance they ran on Day 2. How many kilometers did Team A run on Day 1?",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$16\\dfrac{2}{3}\\text{ km}$ (or $\\dfrac{50}{3}\\text{ km}$)",
          "solution": "<p>Let $d$ be the Day 2 distance. Then Day 1 distance is $\\dfrac{1}{2}d + 4$.</p><p>$d + \\left(\\dfrac{1}{2}d + 4\\right) = 42 \\implies \\dfrac{3}{2}d = 38 \\implies d = \\dfrac{76}{3}\\text{ km}$.</p><p>Day 1 distance $= 42 - \\dfrac{76}{3} = \\dfrac{50}{3} = 16\\dfrac{2}{3}\\text{ km}$.</p>",
          "trap": "Check that you answer for Day 1 ($50/3$), not Day 2 ($76/3$)."
        },
        {
          "id": "C10-8",
          "number": 8,
          "type": "frq",
          "topic": "7B-2",
          "difficulty": "medium",
          "prompt": "In the $xy$-plane, line $\\ell_1: y = 2x - 2$ and line $\\ell_2: y = -x + 7$ intersect at point $P$. Both lines also intersect the $x$-axis at points $A$ and $B$, respectively. Find the area of $\\triangle PAB$.",
          "options": null,
          "diagram": {
            "type": "coordinate_grid",
            "xMin": -1,
            "xMax": 8,
            "yMin": -3,
            "yMax": 6,
            "xStep": 1,
            "yStep": 1,
            "polygons": [
              {
                "points": [
                  [
                    1,
                    0
                  ],
                  [
                    7,
                    0
                  ],
                  [
                    3,
                    4
                  ]
                ],
                "fill": "rgba(37,99,235,0.14)",
                "stroke": "#2563eb"
              }
            ],
            "lines": [
              {
                "x1": 0,
                "y1": -2,
                "x2": 4,
                "y2": 6,
                "color": "#2563eb",
                "label": "l1",
                "lx": 3.8,
                "ly": 5.3
              },
              {
                "x1": 1.5,
                "y1": 5.5,
                "x2": 7.5,
                "y2": -0.5,
                "color": "#059669",
                "label": "l2",
                "lx": 6.4,
                "ly": 1.2
              }
            ],
            "points": [
              {
                "x": 1,
                "y": 0,
                "label": "A",
                "dx": -10,
                "dy": 14
              },
              {
                "x": 7,
                "y": 0,
                "label": "B",
                "dx": 5,
                "dy": 14
              },
              {
                "x": 3,
                "y": 4,
                "label": "P(3,4)",
                "dx": 6,
                "dy": -6
              }
            ]
          },
          "answerLetter": null,
          "answerText": "$12$",
          "solution": "<p>Find $P$ by setting $2x - 2 = -x + 7 \\implies 3x = 9 \\implies x = 3$, and $y = 2(3) - 2 = 4$, so $P = (3, 4)$.</p><p>Find $x$-intercepts: for $\\ell_1$, $0 = 2x - 2 \\implies A = (1, 0)$; for $\\ell_2$, $0 = -x + 7 \\implies B = (7, 0)$.</p><p>Base $AB = 7 - 1 = 6$, height $= y_P = 4$, so Area $= \\dfrac{1}{2}(6)(4) = 12$.</p>",
          "trap": "Make sure you use the $x$-intercepts ($y = 0$), not the $y$-intercepts ($x = 0$), when the base lies on the $x$-axis!"
        },
        {
          "id": "C10-9",
          "number": 9,
          "type": "frq",
          "topic": "8A-2",
          "difficulty": "medium",
          "prompt": "In the coordinate plane, a circle is centered at $(2, -1)$ and passes through $(10, 5)$. What is the exact area of this circle (in terms of $\\pi$)?",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$100\\pi$",
          "solution": "<p>The radius $r$ is the distance from center $(2, -1)$ to $(10, 5)$:</p><p>$r = \\sqrt{(10 - 2)^2 + (5 - (-1))^2} = \\sqrt{8^2 + 6^2} = \\sqrt{100} = 10$.</p><p>Area $= \\pi r^2 = \\pi(10^2) = 100\\pi$.</p>",
          "trap": "Watch the sign in $5 - (-1) = 6$, and remember area is $\\pi r^2$, not $2\\pi r$."
        },
        {
          "id": "C10-10",
          "number": 10,
          "type": "frq",
          "topic": "8A-4",
          "difficulty": "medium",
          "prompt": "Find all values of $k$ for which the quadratic equation $kx^2 - 6x + 3 = 0$ ($k \\ne 0$) has <strong>no real solutions</strong>.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$k > 3$",
          "solution": "<p>A quadratic has no real solutions when its discriminant $\\Delta = b^2 - 4ac < 0$.</p><p>$(-6)^2 - 4(k)(3) < 0 \\implies 36 - 12k < 0 \\implies 36 < 12k \\implies k > 3$.</p>",
          "trap": "Keep the inequality direction straight: $36 - 12k < 0$ means $12k > 36$, so $k > 3$ (not $k < 3$)."
        }
      ]
    }
  ],
  "grade8a": [
    {
      "setNumber": 1,
      "subtitle": "Grade 8A Mastery 1 · Identities, Radicals & Quadratics",
      "focusNote": "Covers all five 8上 units. Question 10 is a starred SAT Challenge problem.",
      "questions": [
        {
          "id": "G8-1-1",
          "number": 1,
          "type": "mc",
          "topic": "8A-1",
          "difficulty": "medium",
          "prompt": "If $(2x + a)^2 = 4x^2 + bx + 25$ is an identity for all real $x$ and $a < 0$, what is the value of $a + b$?",
          "options": [
            "$-25$",
            "$-15$",
            "$15$",
            "$25$"
          ],
          "diagram": null,
          "answerLetter": "A",
          "answerText": "$-25$",
          "solution": "<p>Expand $(2x + a)^2 = 4x^2 + 4ax + a^2$. Since $a^2 = 25$ and $a < 0$, we get $a = -5$.</p><p>Then $b = 4a = 4(-5) = -20$, so $a + b = -5 + (-20) = -25$.</p>",
          "trap": "Read the constraint $a < 0$ carefully—ignoring it leads to $a = +5, b = +20$."
        },
        {
          "id": "G8-1-2",
          "number": 2,
          "type": "mc",
          "topic": "8A-2",
          "difficulty": "medium",
          "prompt": "If $x = \\sqrt{5} - 2$, what is the value of $x^2 + 4x + 9$?",
          "options": [
            "$5$",
            "$10$",
            "$14$",
            "$4\\sqrt{5}$"
          ],
          "diagram": null,
          "answerLetter": "B",
          "answerText": "$10$",
          "solution": "<p>Rearrange $x = \\sqrt{5} - 2$ to isolate the radical: $x + 2 = \\sqrt{5}$.</p><p>Square both sides: $(x + 2)^2 = 5 \\implies x^2 + 4x + 4 = 5$.</p><p>Add $5$ to both sides: $x^2 + 4x + 9 = 5 + 5 = 10$.</p>",
          "trap": "Isolating the radical before squaring eliminates all $\\sqrt{5}$ terms in one step!"
        },
        {
          "id": "G8-1-3",
          "number": 3,
          "type": "mc",
          "topic": "8A-3",
          "difficulty": "medium",
          "prompt": "Which of the following is the complete factorization of $4x^2 - 12xy + 9y^2 - 16$?",
          "options": [
            "$(2x - 3y - 4)(2x - 3y + 4)$",
            "$(2x + 3y - 4)(2x - 3y + 4)$",
            "$(2x - 3y - 4)^2$",
            "$(4x - 3y - 4)(x - 3y + 4)$"
          ],
          "diagram": null,
          "answerLetter": "A",
          "answerText": "$(2x - 3y - 4)(2x - 3y + 4)$",
          "solution": "<p>Group the first three terms as a perfect square trinomial: $(2x - 3y)^2 - 4^2$.</p><p>Apply difference of squares: $(2x - 3y - 4)(2x - 3y + 4)$.</p>",
          "trap": "Look for $3+1$ grouping whenever three terms form a perfect square trinomial."
        },
        {
          "id": "G8-1-4",
          "number": 4,
          "type": "mc",
          "topic": "8A-4",
          "difficulty": "medium",
          "prompt": "What is the product of all <strong>real</strong> solutions to the equation $(x^2 - 3x)^2 - (x^2 - 3x) - 12 = 0$?",
          "options": [
            "$-12$",
            "$-4$",
            "$3$",
            "$12$"
          ],
          "diagram": null,
          "answerLetter": "B",
          "answerText": "$-4$",
          "solution": "<p>Let $u = x^2 - 3x$. Then $u^2 - u - 12 = 0 \\implies (u - 4)(u + 3) = 0$, so $u = 4$ or $u = -3$.</p><p>Case 1 ($u = 4$): $x^2 - 3x - 4 = 0 \\implies (x - 4)(x + 1) = 0$, giving real solutions $x = 4, -1$.</p><p>Case 2 ($u = -3$): $x^2 - 3x + 3 = 0$ has discriminant $\\Delta = (-3)^2 - 4(1)(3) = -3 < 0$, so NO real solutions!</p><p>Product of all real solutions $= 4 \\times (-1) = -4$.</p>",
          "trap": "Always check the discriminant $\\Delta = b^2 - 4ac$ of EVERY quadratic branch when asked for REAL solutions!"
        },
        {
          "id": "G8-1-5",
          "number": 5,
          "type": "mc",
          "topic": "8A-5",
          "difficulty": "medium",
          "prompt": "In a survey of $120$ students' commute times, the cumulative relative frequency for commutes under $20$ minutes is $35\\%$, and for commutes under $30$ minutes is $70\\%$. How many students have commute times of at least $20$ minutes and less than $30$ minutes?",
          "options": [
            "$35$",
            "$42$",
            "$48$",
            "$84$"
          ],
          "diagram": null,
          "answerLetter": "B",
          "answerText": "$42$",
          "solution": "<p>Percentage in $[20, 30) = 70\\% - 35\\% = 35\\%$.</p><p>Number of students $= 0.35 \\times 120 = 42$.</p>",
          "trap": "Subtract the two cumulative percentages before multiplying by $120$."
        },
        {
          "id": "G8-1-6",
          "number": 6,
          "type": "frq",
          "topic": "8A-1",
          "difficulty": "medium",
          "prompt": "Let polynomial $A = 2x^2 - 3x + 5$ and $B = x^2 + 4x - 2$. Find a polynomial $C$ such that $A - 2C = B$, and evaluate $C$ when $x = -2$.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$C = \\dfrac{1}{2}x^2 - \\dfrac{7}{2}x + \\dfrac{7}{2}$; at $x = -2$, $C = \\dfrac{25}{2} = 12.5$",
          "solution": "<p>From $A - 2C = B$, we get $2C = A - B = (2x^2 - 3x + 5) - (x^2 + 4x - 2) = x^2 - 7x + 7$.</p><p>Thus $C = \\dfrac{1}{2}x^2 - \\dfrac{7}{2}x + \\dfrac{7}{2}$.</p><p>At $x = -2$: $2C = (-2)^2 - 7(-2) + 7 = 4 + 14 + 7 = 25 \\implies C = \\dfrac{25}{2} = 12.5$.</p>",
          "trap": "Distribute the minus sign to all terms of $B$, then remember to divide by $2$!"
        },
        {
          "id": "G8-1-7",
          "number": 7,
          "type": "frq",
          "topic": "8A-2",
          "difficulty": "medium",
          "prompt": "In right triangle $ABC$ with $\\angle C = 90^\\circ$, $AC = 15$ and $BC = 20$. Point $H$ is the foot of the altitude from $C$ to hypotenuse $AB$. Find the length of altitude $CH$ and segment $AH$.",
          "options": null,
          "diagram": {
            "type": "geometry",
            "width": 320,
            "height": 190,
            "polygons": [
              {
                "points": [
                  [
                    45,
                    150
                  ],
                  [
                    275,
                    150
                  ],
                  [
                    128,
                    45
                  ]
                ],
                "fill": "rgba(37,99,235,0.08)"
              }
            ],
            "lines": [
              {
                "x1": 128,
                "y1": 45,
                "x2": 128,
                "y2": 150,
                "dashed": true,
                "color": "#2563eb"
              }
            ],
            "rightAngles": [
              {
                "vx": 128,
                "vy": 150,
                "ax": 128,
                "ay": 45,
                "bx": 275,
                "by": 150
              },
              {
                "vx": 128,
                "vy": 45,
                "ax": 45,
                "ay": 150,
                "bx": 275,
                "by": 150
              }
            ],
            "labels": [
              {
                "x": 35,
                "y": 155,
                "text": "A"
              },
              {
                "x": 285,
                "y": 155,
                "text": "B"
              },
              {
                "x": 128,
                "y": 34,
                "text": "C"
              },
              {
                "x": 128,
                "y": 168,
                "text": "H"
              },
              {
                "x": 76,
                "y": 90,
                "text": "15"
              },
              {
                "x": 212,
                "y": 90,
                "text": "20"
              }
            ]
          },
          "answerLetter": null,
          "answerText": "$CH = 12, \\; AH = 9$",
          "solution": "<p>Hypotenuse $AB = \\sqrt{15^2 + 20^2} = \\sqrt{625} = 25$.</p><p>Use equal area expressions: $\\dfrac{1}{2}(AC)(BC) = \\dfrac{1}{2}(AB)(CH) \\implies 15 \\times 20 = 25 \\times CH \\implies CH = 12$.</p><p>In right $\\triangle AHC$: $AH = \\sqrt{AC^2 - CH^2} = \\sqrt{15^2 - 12^2} = 9$.</p>",
          "trap": "Use the area identity $\\text{leg}_1 \\times \\text{leg}_2 = \\text{hypotenuse} \\times \\text{altitude}$ to find $CH$ immediately!"
        },
        {
          "id": "G8-1-8",
          "number": 8,
          "type": "frq",
          "topic": "8A-3",
          "difficulty": "medium",
          "prompt": "Factor completely: $(x^2 - 5x)^2 - 2(x^2 - 5x) - 24$.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$(x - 6)(x + 1)(x - 4)(x - 1)$",
          "solution": "<p>Let $u = x^2 - 5x$: $u^2 - 2u - 24 = (u - 6)(u + 4)$.</p><p>Substitute back: $(x^2 - 5x - 6)(x^2 - 5x + 4) = (x - 6)(x + 1)(x - 4)(x - 1)$.</p>",
          "trap": "Don't stop after factoring in $u$; always check whether BOTH resulting quadratics factor further!"
        },
        {
          "id": "G8-1-9",
          "number": 9,
          "type": "frq",
          "topic": "8A-5",
          "difficulty": "medium",
          "prompt": "The table below records the scores of $50$ students in a math contest, with two missing entries $p$ and $q$.<br>• $40\\text{–}55$: frequency $4$, relative frequency $8\\%$<br>• $55\\text{–}70$: frequency $p$, relative frequency $24\\%$<br>• $70\\text{–}85$: frequency $22$, relative frequency $q\\%$<br>• $85\\text{–}100$: frequency $12$, relative frequency $24\\%$<br>Find $p$, $q$, and the cumulative frequency of students scoring under $85$.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$p = 12, \\; q = 44, \\; \\text{cumulative } (<85) = 38$",
          "solution": "<p>$p = 0.24 \\times 50 = 12$ (check total: $4 + 12 + 22 + 12 = 50$).</p><p>$q = \\dfrac{22}{50} \\times 100 = 44$ (check: $8 + 24 + 44 + 24 = 100\\%$).</p><p>Cumulative frequency under $85 = 4 + 12 + 22 = 38$.</p>",
          "trap": "Double-check that frequencies sum to $N = 50$ and relative frequencies sum to $100\\%$."
        },
        {
          "id": "G8-1-10",
          "number": 10,
          "type": "frq",
          "topic": "8A-2",
          "difficulty": "challenge",
          "prompt": "Rectangle $ABCD$ has $AB = 6$ and $BC = 8$. Corner $B$ is folded over so that it lands directly on corner $D$, forming a straight crease $EF$ with $E$ on side $BC$ and $F$ on side $AD$. Find (a) the exact length $BE$ and (b) the exact length of the crease $EF$.",
          "options": null,
          "diagram": {
            "type": "geometry",
            "width": 330,
            "height": 200,
            "polygons": [
              {
                "points": [
                  [
                    45,
                    35
                  ],
                  [
                    285,
                    35
                  ],
                  [
                    285,
                    175
                  ],
                  [
                    45,
                    175
                  ]
                ],
                "fill": "rgba(37,99,235,0.05)"
              }
            ],
            "lines": [
              {
                "x1": 98,
                "y1": 35,
                "x2": 232,
                "y2": 175,
                "color": "#dc2626",
                "width": 2.4
              },
              {
                "x1": 285,
                "y1": 35,
                "x2": 232,
                "y2": 175,
                "dashed": true,
                "color": "#2563eb"
              }
            ],
            "labels": [
              {
                "x": 34,
                "y": 32,
                "text": "A"
              },
              {
                "x": 34,
                "y": 184,
                "text": "B"
              },
              {
                "x": 295,
                "y": 184,
                "text": "C"
              },
              {
                "x": 295,
                "y": 32,
                "text": "D"
              },
              {
                "x": 98,
                "y": 24,
                "text": "F"
              },
              {
                "x": 232,
                "y": 191,
                "text": "E"
              },
              {
                "x": 28,
                "y": 108,
                "text": "6"
              },
              {
                "x": 165,
                "y": 192,
                "text": "8"
              }
            ]
          },
          "answerLetter": null,
          "answerText": "(a) $BE = \\dfrac{25}{4} = 6.25$; (b) $EF = \\dfrac{15}{2} = 7.5$",
          "solution": "<p>(a) Folding $B$ onto $D$ makes crease $EF$ the perpendicular bisector of $BD$, so $DE = BE$.</p><p>Let $BE = x$. Then $EC = 8 - x$ and in right $\\triangle DCE$: $6^2 + (8 - x)^2 = x^2 \\implies 36 + 64 - 16x + x^2 = x^2 \\implies 16x = 100 \\implies x = \\dfrac{25}{4} = 6.25$.</p><p>(b) By symmetry, $AF = EC = 8 - \\dfrac{25}{4} = \\dfrac{7}{4}$. Drop a perpendicular from $F$ to $BC$ at $G$; then $BG = \\dfrac{7}{4}$, $GE = \\dfrac{25}{4} - \\dfrac{7}{4} = \\dfrac{18}{4} = \\dfrac{9}{2}$, and $FG = 6$.</p><p>By the Pythagorean theorem in $\\triangle FGE$: $EF = \\sqrt{\\left(\\dfrac{9}{2}\\right)^2 + 6^2} = \\sqrt{\\dfrac{81}{4} + \\dfrac{144}{4}} = \\sqrt{\\dfrac{225}{4}} = \\dfrac{15}{2} = 7.5$.</p>",
          "trap": "In paper-folding problems, folded segments stay congruent ($DE = BE$ and $DF = BF$), and dropping an altitude from $F$ to $BC$ turns the crease into a right-triangle hypotenuse!"
        }
      ]
    },
    {
      "setNumber": 2,
      "subtitle": "Grade 8A Mastery 2 · Polynomials, Pythagorean & Vieta",
      "focusNote": "Covers all five 8上 units. Question 10 is a starred SAT Challenge problem.",
      "questions": [
        {
          "id": "G8-2-1",
          "number": 1,
          "type": "mc",
          "topic": "8A-1",
          "difficulty": "medium",
          "prompt": "What is the remainder when $x^3 - 4x^2 + 7x - 5$ is divided by $x - 2$?",
          "options": [
            "$-3$",
            "$1$",
            "$3$",
            "$9$"
          ],
          "diagram": null,
          "answerLetter": "B",
          "answerText": "$1$",
          "solution": "<p>Perform polynomial division: $x^3 - 4x^2 + 7x - 5 = (x - 2)(x^2 - 2x + 3) + 1$.</p><p>(Or check at $x = 2$: $2^3 - 4(2)^2 + 7(2) - 5 = 8 - 16 + 14 - 5 = 1$.)</p>",
          "trap": "Watch signs when subtracting $-4x^2 - (-2x^2) = -2x^2$ in long division."
        },
        {
          "id": "G8-2-2",
          "number": 2,
          "type": "mc",
          "topic": "8A-2",
          "difficulty": "medium",
          "prompt": "Which of the following is closest to $\\sqrt{75} - \\sqrt{12}$?",
          "options": [
            "$5.2$",
            "$6.2$",
            "$7.0$",
            "$8.7$"
          ],
          "diagram": null,
          "answerLetter": "A",
          "answerText": "$5.2$",
          "solution": "<p>First combine like radicals: $\\sqrt{75} - \\sqrt{12} = 5\\sqrt{3} - 2\\sqrt{3} = 3\\sqrt{3} = \\sqrt{27}$.</p><p>Since $5.19^2 \\approx 26.9 < 27 < 27.04 = 5.2^2$, $\\sqrt{27} \\approx 5.2$.</p>",
          "trap": "Always simplify radicals BEFORE approximating—estimating $\\sqrt{75}$ and $\\sqrt{12}$ separately loses accuracy."
        },
        {
          "id": "G8-2-3",
          "number": 3,
          "type": "mc",
          "topic": "8A-3",
          "difficulty": "medium",
          "prompt": "If $6x^2 + kx - 12 = (2x - 3)(3x + m)$ for all $x$, what is the value of $k + m$?",
          "options": [
            "$-1$",
            "$3$",
            "$4$",
            "$7$"
          ],
          "diagram": null,
          "answerLetter": "B",
          "answerText": "$3$",
          "solution": "<p>Match the constant term: $(-3)(m) = -12 \\implies m = 4$.</p><p>Expand $(2x - 3)(3x + 4) = 6x^2 + 8x - 9x - 12 = 6x^2 - x - 12$, so $k = -1$.</p><p>Thus $k + m = -1 + 4 = 3$.</p>",
          "trap": "Don't forget the minus sign on $k = -1$!"
        },
        {
          "id": "G8-2-4",
          "number": 4,
          "type": "mc",
          "topic": "8A-4",
          "difficulty": "medium",
          "prompt": "A quadratic equation $x^2 + px + q = 0$ has solutions $x = 3 + \\sqrt{5}$ and $x = 3 - \\sqrt{5}$. What is the value of $p + q$?",
          "options": [
            "$-10$",
            "$-2$",
            "$2$",
            "$10$"
          ],
          "diagram": null,
          "answerLetter": "B",
          "answerText": "$-2$",
          "solution": "<p>By Vieta's formulas: sum of roots $= -p = (3 + \\sqrt{5}) + (3 - \\sqrt{5}) = 6 \\implies p = -6$.</p><p>Product of roots $= q = (3 + \\sqrt{5})(3 - \\sqrt{5}) = 9 - 5 = 4$.</p><p>Thus $p + q = -6 + 4 = -2$.</p>",
          "trap": "Remember the sum of roots equals $-p$ (with a minus sign), NOT $+p$!"
        },
        {
          "id": "G8-2-5",
          "number": 5,
          "type": "mc",
          "topic": "8A-5",
          "difficulty": "medium",
          "prompt": "In a grouped frequency distribution of $60$ quiz scores, the relative frequencies of the first four intervals are $10\\%$, $20\\%$, $35\\%$, and $25\\%$. How many scores lie in the fifth (highest) interval?",
          "options": [
            "$4$",
            "$6$",
            "$8$",
            "$10$"
          ],
          "diagram": null,
          "answerLetter": "B",
          "answerText": "$6$",
          "solution": "<p>Total relative frequency $= 100\\%$, so the fifth interval has $100\\% - (10\\% + 20\\% + 35\\% + 25\\%) = 10\\%$.</p><p>Count $= 0.10 \\times 60 = 6$ scores.</p>",
          "trap": "Relative frequencies across all intervals must always sum to $100\\%$."
        },
        {
          "id": "G8-2-6",
          "number": 6,
          "type": "frq",
          "topic": "8A-1",
          "difficulty": "medium",
          "prompt": "If $a - b = 4$ and $ab = 12$, find the exact values of (a) $a^2 + b^2$ and (b) $(a + b)^2$.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "(a) $40$; (b) $64$",
          "solution": "<p>(a) $a^2 + b^2 = (a - b)^2 + 2ab = 4^2 + 2(12) = 16 + 24 = 40$.</p><p>(b) $(a + b)^2 = a^2 + 2ab + b^2 = 40 + 24 = 64$.</p>",
          "trap": "Remember $+2ab$ when going from $(a - b)^2$ to $a^2 + b^2$, and $+4ab$ when going from $(a - b)^2$ to $(a + b)^2$."
        },
        {
          "id": "G8-2-7",
          "number": 7,
          "type": "frq",
          "topic": "8A-2",
          "difficulty": "medium",
          "prompt": "An equilateral triangle has perimeter $36\\text{ cm}$. Find its exact height and exact area (in terms of $\\sqrt{3}$).",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "Height $= 6\\sqrt{3}\\text{ cm}$; Area $= 36\\sqrt{3}\\text{ cm}^2$",
          "solution": "<p>Side length $s = \\dfrac{36}{3} = 12\\text{ cm}$.</p><p>An altitude bisects the base into two $6\\text{ cm}$ halves: $h = \\sqrt{12^2 - 6^2} = \\sqrt{108} = 6\\sqrt{3}\\text{ cm}$.</p><p>Area $= \\dfrac{1}{2}(12)(6\\sqrt{3}) = 36\\sqrt{3}\\text{ cm}^2$.</p>",
          "trap": "Do not use the side length $12$ as the height."
        },
        {
          "id": "G8-2-8",
          "number": 8,
          "type": "frq",
          "topic": "8A-3",
          "difficulty": "medium",
          "prompt": "Factor completely: $3x^3 - 3x^2 - 36x$ and $a^2(x - y) + b^2(y - x)$.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$3x(x - 4)(x + 3)$ and $(x - y)(a - b)(a + b)$",
          "solution": "<p>First: factor out $3x$: $3x(x^2 - x - 12) = 3x(x - 4)(x + 3)$.</p><p>Second: rewrite $(y - x) = -(x - y)$: $a^2(x - y) - b^2(x - y) = (x - y)(a^2 - b^2) = (x - y)(a - b)(a + b)$.</p>",
          "trap": "Always look for hidden opposite binomials like $(y - x) = -(x - y)$ and factor $a^2 - b^2$ completely!"
        },
        {
          "id": "G8-2-9",
          "number": 9,
          "type": "frq",
          "topic": "8A-4",
          "difficulty": "medium",
          "prompt": "A movie theater charges $\\$12$ per ticket and averages $200$ customers per screening. Market research predicts that for every $\\$1$ increase in ticket price, $10$ fewer customers will attend. What ticket price(s) would yield a total revenue of $\\$2{,}560$ per screening?",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$\\$16$",
          "solution": "<p>Let $x$ be the number of $\\$1$ price increases. Price $= 12 + x$, attendance $= 200 - 10x$.</p><p>$(12 + x)(200 - 10x) = 2560 \\implies 2400 + 80x - 10x^2 = 2560$.</p><p>Rearrange: $10x^2 - 80x + 160 = 0 \\implies x^2 - 8x + 16 = 0 \\implies (x - 4)^2 = 0 \\implies x = 4$.</p><p>Ticket price $= 12 + 4 = \\$16$ (with $160$ customers: $16 \\times 160 = 2560$).</p>",
          "trap": "Answer with the ticket PRICE ($\\$16$), not the price increase $x = 4$!"
        },
        {
          "id": "G8-2-10",
          "number": 10,
          "type": "frq",
          "topic": "8A-4",
          "difficulty": "challenge",
          "prompt": "Find all integer values of $k$ such that the quadratic equation $x^2 - kx + (k + 3) = 0$ has <strong>two positive integer solutions</strong> (which may be equal or distinct).",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$k = 6$ and $k = 7$",
          "solution": "<p>Let the two positive integer solutions be $r_1, r_2 \\ge 1$. By Vieta's formulas: $r_1 + r_2 = k$ and $r_1 r_2 = k + 3$.</p><p>Eliminate $k$: $r_1 r_2 = r_1 + r_2 + 3 \\implies r_1 r_2 - r_1 - r_2 + 1 = 4 \\implies (r_1 - 1)(r_2 - 1) = 4$.</p><p>Since $r_1 - 1 \\ge 0$ and $r_2 - 1 \\ge 0$ are integers dividing $4$, the unordered pairs $(r_1 - 1, r_2 - 1)$ are $(1, 4)$ and $(2, 2)$.</p><p>• $(1, 4) \\implies (r_1, r_2) = (2, 5) \\implies k = 2 + 5 = 7$ (equation $x^2 - 7x + 10 = 0$).</p><p>• $(2, 2) \\implies (r_1, r_2) = (3, 3) \\implies k = 3 + 3 = 6$ (equation $x^2 - 6x + 9 = 0$).</p>",
          "trap": "Eliminating $k$ via Vieta's formulas and factoring $(r_1 - 1)(r_2 - 1) = 4$ finds every integer solution systematically without guessing!"
        }
      ]
    },
    {
      "setNumber": 3,
      "subtitle": "Grade 8A Mastery 3 · Structure, Radicals & Factoring",
      "focusNote": "Covers all five 8上 units. Question 10 is a starred SAT Challenge problem.",
      "questions": [
        {
          "id": "G8-3-1",
          "number": 1,
          "type": "mc",
          "topic": "8A-1",
          "difficulty": "medium",
          "prompt": "When $3x^3 + ax^2 - 5x + b$ is divided by $x^2 - x - 2$, the remainder is $2x + 3$. What is the value of $a + b$?",
          "options": [
            "$-5$",
            "$-3$",
            "$-1$",
            "$5$"
          ],
          "diagram": null,
          "answerLetter": "C",
          "answerText": "$-1$",
          "solution": "<p>Write $3x^3 + ax^2 - 5x + b = (x^2 - x - 2)(3x + c) + (2x + 3)$.</p><p>Notice $x^2 - x - 2 = (x - 2)(x + 1)$. Plugging in $x = -1$ immediately kills the divisor term: $3(-1)^3 + a(-1)^2 - 5(-1) + b = 2(-1) + 3 \\implies -3 + a + 5 + b = 1 \\implies a + b = -1$.</p><p>(Long division confirms $c = 1$, $a = -2$, $b = 1$, so $a + b = -1$.)</p>",
          "trap": "Factoring $x^2 - x - 2 = (x-2)(x+1)$ and substituting $x = -1$ directly gives $a + b$ in one line!"
        },
        {
          "id": "G8-3-2",
          "number": 2,
          "type": "mc",
          "topic": "8A-2",
          "difficulty": "medium",
          "prompt": "If $a = \\dfrac{1}{\\sqrt{3} - \\sqrt{2}}$ and $b = \\dfrac{1}{\\sqrt{3} + \\sqrt{2}}$, what is the value of $a^2 + b^2$?",
          "options": [
            "$8$",
            "$10$",
            "$12$",
            "$14$"
          ],
          "diagram": null,
          "answerLetter": "B",
          "answerText": "$10$",
          "solution": "<p>Rationalize both: $a = \\sqrt{3} + \\sqrt{2}$ and $b = \\sqrt{3} - \\sqrt{2}$.</p><p>Notice $a + b = 2\\sqrt{3}$ and $ab = 3 - 2 = 1$.</p><p>Thus $a^2 + b^2 = (a + b)^2 - 2ab = (2\\sqrt{3})^2 - 2(1) = 12 - 2 = 10$.</p>",
          "trap": "Rationalize first to reveal $a + b = 2\\sqrt{3}$ and $ab = 1$, then use $(a+b)^2 - 2ab$."
        },
        {
          "id": "G8-3-3",
          "number": 3,
          "type": "mc",
          "topic": "8A-3",
          "difficulty": "medium",
          "prompt": "Which expression is a factor of $x^3 - x^2 - 9x + 9$?",
          "options": [
            "$x + 1$",
            "$x - 3$",
            "$x + 9$",
            "$x - 9$"
          ],
          "diagram": null,
          "answerLetter": "B",
          "answerText": "$x - 3$",
          "solution": "<p>Factor by $2 + 2$ grouping: $x^2(x - 1) - 9(x - 1) = (x - 1)(x^2 - 9) = (x - 1)(x - 3)(x + 3)$.</p><p>Thus $(x - 3)$ is a factor.</p>",
          "trap": "Group the first two and last two terms, factor out $-9$ (watching signs), and factor $x^2 - 9$ completely."
        },
        {
          "id": "G8-3-4",
          "number": 4,
          "type": "mc",
          "topic": "8A-4",
          "difficulty": "medium",
          "prompt": "For what value(s) of $k$ does the equation $x^2 + 2kx + (k + 6) = 0$ have <strong>two equal real solutions</strong>?",
          "options": [
            "$k = 3$ only",
            "$k = -2$ only",
            "$k = -2$ or $k = 3$",
            "$k = -3$ or $k = 2$"
          ],
          "diagram": null,
          "answerLetter": "C",
          "answerText": "$k = -2$ or $k = 3$",
          "solution": "<p>Two equal real solutions occur when $\\Delta = b^2 - 4ac = 0$:</p><p>$(2k)^2 - 4(1)(k + 6) = 0 \\implies 4k^2 - 4k - 24 = 0 \\implies k^2 - k - 6 = 0$.</p><p>$(k - 3)(k + 2) = 0 \\implies k = 3$ or $k = -2$.</p>",
          "trap": "Don't forget to square the coefficient $2$ in $(2k)^2 = 4k^2$, and keep both solutions for $k$!"
        },
        {
          "id": "G8-3-5",
          "number": 5,
          "type": "mc",
          "topic": "8A-5",
          "difficulty": "medium",
          "prompt": "The histogram shows the weekly study hours of $40$ students. If $16$ students study fewer than $10$ hours per week, and $28$ students study fewer than $15$ hours per week, what is the <strong>relative frequency</strong> of students who study at least $10$ and fewer than $15$ hours?",
          "options": [
            "$25\\%$",
            "$30\\%$",
            "$40\\%$",
            "$70\\%$"
          ],
          "diagram": null,
          "answerLetter": "B",
          "answerText": "$30\\%$",
          "solution": "<p>Count in $[10, 15) = 28 - 16 = 12$ students.</p><p>Relative frequency $= \\dfrac{12}{40} \\times 100\\% = 30\\%$.</p>",
          "trap": "Both $16$ and $28$ are cumulative counts ('fewer than'), so subtract them to get the single interval $[10, 15)$."
        },
        {
          "id": "G8-3-6",
          "number": 6,
          "type": "frq",
          "topic": "8A-1",
          "difficulty": "medium",
          "prompt": "Evaluate $\\dfrac{1999^2 - 1}{1998}$ without a calculator, showing the algebraic identity you used.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$2000$",
          "solution": "<p>Use $a^2 - b^2 = (a - b)(a + b)$: $1999^2 - 1^2 = (1999 - 1)(1999 + 1) = 1998 \\times 2000$.</p><p>Divide by $1998$: $\\dfrac{1998 \\times 2000}{1998} = 2000$.</p>",
          "trap": "Spot $1 = 1^2$ so $1999^2 - 1$ factors cleanly as $(1999-1)(1999+1)$."
        },
        {
          "id": "G8-3-7",
          "number": 7,
          "type": "frq",
          "topic": "8A-2",
          "difficulty": "medium",
          "prompt": "Simplify $\\sqrt{48} - \\dfrac{6}{\\sqrt{3}} + \\sqrt{(2 - \\sqrt{3})^2}$ into exact simplified form.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$2 + \\sqrt{3}$",
          "solution": "<p>$\\sqrt{48} = 4\\sqrt{3}$ and $\\dfrac{6}{\\sqrt{3}} = \\dfrac{6\\sqrt{3}}{3} = 2\\sqrt{3}$.</p><p>Crucially, $\\sqrt{(2 - \\sqrt{3})^2} = |2 - \\sqrt{3}| = 2 - \\sqrt{3}$ (since $2 = \\sqrt{4} > \\sqrt{3}$).</p><p>Combine: $4\\sqrt{3} - 2\\sqrt{3} + 2 - \\sqrt{3} = 2 + \\sqrt{3}$.</p>",
          "trap": "Always apply $\\sqrt{u^2} = |u|$ and verify the sign of $2 - \\sqrt{3}$ before dropping absolute value bars."
        },
        {
          "id": "G8-3-8",
          "number": 8,
          "type": "frq",
          "topic": "8A-3",
          "difficulty": "medium",
          "prompt": "Factor completely: $12x^2 - 7x - 10$ and $x^2 - 2xy + y^2 - 4x + 4y + 4$.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$(3x + 2)(4x - 5)$ and $(x - y - 2)^2$",
          "solution": "<p>First: cross-multiply $12x^2 - 7x - 10 = (3x + 2)(4x - 5)$ (since $3(-5) + 4(2) = -7$).</p><p>Second: let $u = x - y$: $(x - y)^2 - 4(x - y) + 4 = u^2 - 4u + 4 = (u - 2)^2 = (x - y - 2)^2$.</p>",
          "trap": "Substitute $u = x - y$ to turn a 6-term expression into a clean 3-term perfect square!"
        },
        {
          "id": "G8-3-9",
          "number": 9,
          "type": "frq",
          "topic": "8A-4",
          "difficulty": "medium",
          "prompt": "Solve the equation $\\dfrac{x}{x - 2} + \\dfrac{2}{x + 1} = \\dfrac{6}{x^2 - x - 2}$, and explain why one candidate solution must be rejected.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$x = -5$ ($x = 2$ is extraneous)",
          "solution": "<p>Note $x^2 - x - 2 = (x - 2)(x + 1)$, so $x \\ne 2$ and $x \\ne -1$.</p><p>Multiply through by $(x - 2)(x + 1)$: $x(x + 1) + 2(x - 2) = 6 \\implies x^2 + 3x - 10 = 0$.</p><p>Factor: $(x + 5)(x - 2) = 0 \\implies x = -5$ or $x = 2$.</p><p>Since $x = 2$ makes $x - 2 = 0$ in the denominator, it is extraneous. The only valid solution is $x = -5$.</p>",
          "trap": "ALWAYS plug solutions back into the original denominators to catch extraneous roots!"
        },
        {
          "id": "G8-3-10",
          "number": 10,
          "type": "frq",
          "topic": "8A-3",
          "difficulty": "challenge",
          "prompt": "Factor the expression $x^4 + 4$ into two quadratic polynomials with integer coefficients (Sophie Germain's Identity). Then use your factorization to find the prime factorization of $10{,}004$.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$x^4 + 4 = (x^2 - 2x + 2)(x^2 + 2x + 2)$; $10{,}004 = 2^2 \\times 41 \\times 61$",
          "solution": "<p>Add and subtract $4x^2$: $x^4 + 4 = (x^4 + 4x^2 + 4) - 4x^2 = (x^2 + 2)^2 - (2x)^2$.</p><p>Factor as difference of squares: $(x^2 - 2x + 2)(x^2 + 2x + 2)$.</p><p>Set $x = 10$ since $10^4 + 4 = 10{,}004$: $10{,}004 = (100 - 20 + 2)(100 + 20 + 2) = 82 \\times 122 = (2 \\cdot 41)(2 \\cdot 61) = 2^2 \\times 41 \\times 61$.</p>",
          "trap": "When $a^4 + b^4$ has no obvious factors, add and subtract $2a^2 b^2$ to build a difference of squares!"
        }
      ]
    },
    {
      "setNumber": 4,
      "subtitle": "Grade 8A Mastery 4 · Word Problems, Coordinates & Data",
      "focusNote": "Covers all five 8上 units. Question 10 is a starred SAT Challenge problem.",
      "questions": [
        {
          "id": "G8-4-1",
          "number": 1,
          "type": "mc",
          "topic": "8A-1",
          "difficulty": "medium",
          "prompt": "What is the constant term when $(3x - 2)^2 - (x + 5)(x - 5)$ is expanded and simplified?",
          "options": [
            "$-29$",
            "$-21$",
            "$21$",
            "$29$"
          ],
          "diagram": null,
          "answerLetter": "D",
          "answerText": "$29$",
          "solution": "<p>Expand: $(9x^2 - 12x + 4) - (x^2 - 25) = 8x^2 - 12x + 29$. Constant term is $29$.</p>",
          "trap": "Watch the double negative: $+4 - (-25) = +29$!"
        },
        {
          "id": "G8-4-2",
          "number": 2,
          "type": "mc",
          "topic": "8A-2",
          "difficulty": "medium",
          "prompt": "On the $xy$-plane, point $A$ is at $(-3, 1)$, point $B$ is at $(5, 7)$, and point $C$ is at $(5, 1)$. What is the shortest distance from point $C$ to line segment $AB$?",
          "options": [
            "$4.2$",
            "$4.8$",
            "$5.0$",
            "$6.0$"
          ],
          "diagram": null,
          "answerLetter": "B",
          "answerText": "$4.8$",
          "solution": "<p>$AC = 8$ (horizontal) and $BC = 6$ (vertical), so $\\triangle ABC$ is a $6\\text{-}8\\text{-}10$ right triangle with hypotenuse $AB = 10$.</p><p>Shortest distance from $C$ to $AB$ is altitude $h$: $\\dfrac{1}{2}(6)(8) = \\dfrac{1}{2}(10)h \\implies h = 4.8$.</p>",
          "trap": "The shortest distance from a point to a line segment is the perpendicular altitude, found quickly via equal triangle areas."
        },
        {
          "id": "G8-4-3",
          "number": 3,
          "type": "mc",
          "topic": "8A-3",
          "difficulty": "medium",
          "prompt": "Which of the following is NOT a factor of $x^4 - 1$?",
          "options": [
            "$x - 1$",
            "$x + 1$",
            "$x^2 + 1$",
            "$x^2 + x + 1$"
          ],
          "diagram": null,
          "answerLetter": "D",
          "answerText": "$x^2 + x + 1$",
          "solution": "<p>$x^4 - 1 = (x^2 - 1)(x^2 + 1) = (x - 1)(x + 1)(x^2 + 1)$. Thus $x^2 + x + 1$ is not a factor.</p>",
          "trap": "Factor $x^4 - 1$ completely as a chain of differences of squares."
        },
        {
          "id": "G8-4-4",
          "number": 4,
          "type": "mc",
          "topic": "8A-4",
          "difficulty": "medium",
          "prompt": "A rectangular photo measuring $12\\text{ cm}$ by $8\\text{ cm}$ is placed inside a frame of uniform width $w\\text{ cm}$. If the area of the frame border alone equals the area of the photo itself, what is the value of $w$?",
          "options": [
            "$2$",
            "$3$",
            "$4$",
            "$6$"
          ],
          "diagram": null,
          "answerLetter": "A",
          "answerText": "$2$",
          "solution": "<p>Photo area $= 12 \\times 8 = 96\\text{ cm}^2$. Total area (photo + border) $= 2 \\times 96 = 192\\text{ cm}^2$.</p><p>$(12 + 2w)(8 + 2w) = 192 \\implies 4w^2 + 40w + 96 = 192 \\implies w^2 + 10w - 24 = 0$.</p><p>$(w + 12)(w - 2) = 0 \\implies w = 2\\text{ cm}$.</p>",
          "trap": "A uniform border adds $2w$ to both length and width."
        },
        {
          "id": "G8-4-5",
          "number": 5,
          "type": "mc",
          "topic": "8A-5",
          "difficulty": "medium",
          "prompt": "A cumulative frequency chart shows the scores of $80$ participants: Under $50$: $10$; Under $65$: $28$; Under $80$: $62$; Under $95$: $80$. Which interval has the <strong>highest</strong> frequency?",
          "options": [
            "$35\\text{–}50$",
            "$50\\text{–}65$",
            "$65\\text{–}80$",
            "$80\\text{–}95$"
          ],
          "diagram": null,
          "answerLetter": "C",
          "answerText": "$65\\text{–}80$",
          "solution": "<p>Interval frequencies: $[35,50)$: $10$; $[50,65)$: $28 - 10 = 18$; $[65,80)$: $62 - 28 = 34$; $[80,95)$: $80 - 62 = 18$.</p><p>The highest frequency is $34$ in $65\\text{–}80$.</p>",
          "trap": "Subtract adjacent cumulative frequencies—do not assume the last interval ($80$) is the largest!"
        },
        {
          "id": "G8-4-6",
          "number": 6,
          "type": "frq",
          "topic": "8A-1",
          "difficulty": "medium",
          "prompt": "Suppose $P(x) = x^2 - 4x + 7$ and $Q(x) = 2x + 3$. Find the polynomial $P(Q(x))$ in standard form $ax^2 + bx + c$ (substituting $2x + 3$ for $x$ in $P$), and find the sum $a + b + c$.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$P(Q(x)) = 4x^2 + 4x + 4$; $a + b + c = 12$",
          "solution": "<p>$P(2x + 3) = (2x + 3)^2 - 4(2x + 3) + 7 = (4x^2 + 12x + 9) - (8x + 12) + 7 = 4x^2 + 4x + 4$.</p><p>Sum of coefficients $a + b + c = 4 + 4 + 4 = 12$.</p><p>(Shortcut: $a + b + c = P(Q(1)) = P(5) = 25 - 20 + 7 = 12$.)</p>",
          "trap": "Watch the middle term of $(2x + 3)^2 = 4x^2 + 12x + 9$."
        },
        {
          "id": "G8-4-7",
          "number": 7,
          "type": "frq",
          "topic": "8A-2",
          "difficulty": "medium",
          "prompt": "Two hikers start at the same camp. Hiker A walks $9\\text{ km}$ due east and then $4\\text{ km}$ due north. Hiker B walks $3\\text{ km}$ due west and then $1\\text{ km}$ due south. What is the straight-line distance between the two hikers?",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$13\\text{ km}$",
          "solution": "<p>Place camp at $(0, 0)$: Hiker A is at $(9, 4)$ and Hiker B is at $(-3, -1)$.</p><p>$\\Delta x = 9 - (-3) = 12\\text{ km}$; $\\Delta y = 4 - (-1) = 5\\text{ km}$.</p><p>Distance $= \\sqrt{12^2 + 5^2} = 13\\text{ km}$.</p>",
          "trap": "Use signed coordinates for East/West and North/South so opposite directions add ($9 - (-3) = 12$)."
        },
        {
          "id": "G8-4-8",
          "number": 8,
          "type": "frq",
          "topic": "8A-3",
          "difficulty": "medium",
          "prompt": "Factor completely: $8x^2 + 18x - 5$ and $x^3 + 3x^2 - 4x - 12$.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$(2x + 5)(4x - 1)$ and $(x + 3)(x - 2)(x + 2)$",
          "solution": "<p>First: cross-multiply $8x^2 + 18x - 5 = (2x + 5)(4x - 1)$ ($2(-1) + 4(5) = 18$).</p><p>Second: group $(x^3 + 3x^2) - (4x + 12) = x^2(x + 3) - 4(x + 3) = (x + 3)(x^2 - 4) = (x + 3)(x - 2)(x + 2)$.</p>",
          "trap": "Factor $x^2 - 4$ into $(x - 2)(x + 2)$ to finish completely."
        },
        {
          "id": "G8-4-9",
          "number": 9,
          "type": "frq",
          "topic": "8A-4",
          "difficulty": "medium",
          "prompt": "A drone is launched vertically upward from a platform $15\\text{ m}$ above the ground. Its height $h$ (in meters) after $t$ seconds is given by $h = -5t^2 + 20t + 15$. (a) After how many seconds does the drone reach a height of $30\\text{ m}$? (b) After how many seconds does it hit the ground ($h = 0$)?",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "(a) $t = 1\\text{ s}$ and $t = 3\\text{ s}$; (b) $t = 2 + \\sqrt{7}\\text{ s}$",
          "solution": "<p>(a) Set $-5t^2 + 20t + 15 = 30 \\implies t^2 - 4t + 3 = 0 \\implies (t - 1)(t - 3) = 0$, so $t = 1\\text{ s}$ (rising) and $t = 3\\text{ s}$ (falling).</p><p>(b) Set $-5t^2 + 20t + 15 = 0 \\implies t^2 - 4t - 3 = 0 \\implies t = 2 \\pm \\sqrt{7}$. Since $t > 0$, $t = 2 + \\sqrt{7}\\text{ s}$.</p>",
          "trap": "Part (a) has TWO valid positive times (once going up, once coming down), while part (b) rejects $2 - \\sqrt{7} < 0$."
        },
        {
          "id": "G8-4-10",
          "number": 10,
          "type": "frq",
          "topic": "8A-5",
          "difficulty": "challenge",
          "prompt": "A company tested $200$ batteries and recorded their lifetimes in a cumulative relative frequency graph: Under $20\\text{ h}$ ($10\\%$); Under $30\\text{ h}$ ($35\\%$); Under $40\\text{ h}$ ($75\\%$); Under $50\\text{ h}$ ($95\\%$); Under $60\\text{ h}$ ($100\\%$). (a) How many batteries lasted in $[30, 40)$ hours? (b) Using interval midpoints ($15, 25, 35, 45, 55$), compute the estimated <strong>mean</strong> battery lifetime.",
          "options": null,
          "diagram": {
            "type": "line_chart",
            "title": "Battery Lifetimes Cumulative RF (N = 200)",
            "yMax": 100,
            "yStep": 20,
            "unit": "%",
            "xLabel": "Hours",
            "points": [
              {
                "label": "<10",
                "value": 0
              },
              {
                "label": "<20",
                "value": 10
              },
              {
                "label": "<30",
                "value": 35
              },
              {
                "label": "<40",
                "value": 75
              },
              {
                "label": "<50",
                "value": 95
              },
              {
                "label": "<60",
                "value": 100
              }
            ]
          },
          "answerLetter": null,
          "answerText": "(a) $80$ batteries; (b) $33.5$ hours",
          "solution": "<p>(a) $[30, 40)$ relative frequency $= 75\\% - 35\\% = 40\\%$, so $0.40 \\times 200 = 80$ batteries.</p><p>(b) Individual relative frequencies: $[10,20)$: $10\\%$, $[20,30)$: $25\\%$, $[30,40)$: $40\\%$, $[40,50)$: $20\\%$, $[50,60)$: $5\\%$.</p><p>Estimated mean $= 0.10(15) + 0.25(25) + 0.40(35) + 0.20(45) + 0.05(55) = 1.5 + 6.25 + 14.0 + 9.0 + 2.75 = 33.5$ hours.</p>",
          "trap": "Convert cumulative relative frequencies into individual interval weights first, then compute the weighted average of midpoints."
        }
      ]
    },
    {
      "setNumber": 5,
      "subtitle": "Grade 8A Mastery 5 · Comprehensive Final Review",
      "focusNote": "Covers all five 8上 units. Question 10 is a starred SAT Challenge problem.",
      "questions": [
        {
          "id": "G8-5-1",
          "number": 1,
          "type": "mc",
          "topic": "8A-1",
          "difficulty": "medium",
          "prompt": "If $(x + y)^2 = 45$ and $(x - y)^2 = 13$, what is the value of $xy$?",
          "options": [
            "$8$",
            "$16$",
            "$29$",
            "$32$"
          ],
          "diagram": null,
          "answerLetter": "A",
          "answerText": "$8$",
          "solution": "<p>Subtract the two identities: $(x + y)^2 - (x - y)^2 = 4xy$.</p><p>$45 - 13 = 4xy \\implies 32 = 4xy \\implies xy = 8$.</p>",
          "trap": "Remember $(x+y)^2 - (x-y)^2 = 4xy$, NOT $2xy$!"
        },
        {
          "id": "G8-5-2",
          "number": 2,
          "type": "mc",
          "topic": "8A-2",
          "difficulty": "medium",
          "prompt": "Which of the following numbers is between $7$ and $8$?",
          "options": [
            "$\\sqrt{12} + \\sqrt{18}$",
            "$\\sqrt{20} + \\sqrt{24}$",
            "$\\sqrt{8} + \\sqrt{32}$",
            "$\\sqrt{98} - \\sqrt{18}$"
          ],
          "diagram": null,
          "answerLetter": "A",
          "answerText": "$\\sqrt{12} + \\sqrt{18}$",
          "solution": "<p>Check each value:</p><p>• $\\sqrt{12} + \\sqrt{18} = 2\\sqrt{3} + 3\\sqrt{2} \\approx 3.464 + 4.243 = 7.707$ (between $7$ and $8$).</p><p>• $\\sqrt{20} + \\sqrt{24} > 4 + 4 = 8$.</p><p>• $\\sqrt{8} + \\sqrt{32} = 6\\sqrt{2} = \\sqrt{72} > 8$.</p><p>• $\\sqrt{98} - \\sqrt{18} = 7\\sqrt{2} - 3\\sqrt{2} = 4\\sqrt{2} = \\sqrt{32} < 6$.</p>",
          "trap": "Combine radicals like $\\sqrt{8} + \\sqrt{32} = 6\\sqrt{2} = \\sqrt{72}$ to compare cleanly against $7 = \\sqrt{49}$ and $8 = \\sqrt{64}$."
        },
        {
          "id": "G8-5-3",
          "number": 3,
          "type": "mc",
          "topic": "8A-3",
          "difficulty": "medium",
          "prompt": "If $x^2 + ax + 12$ and $x^2 + bx - 15$ share a common factor $(x + 3)$, what is the value of $a - b$?",
          "options": [
            "$2$",
            "$5$",
            "$7$",
            "$9$"
          ],
          "diagram": null,
          "answerLetter": "D",
          "answerText": "$9$",
          "solution": "<p>Since $(x + 3)$ divides $x^2 + ax + 12$, the other factor is $(x + 4)$ because $3 \\times 4 = 12$, so $a = 3 + 4 = 7$.</p><p>Since $(x + 3)$ divides $x^2 + bx - 15$, the other factor is $(x - 5)$ because $3 \\times (-5) = -15$, so $b = 3 + (-5) = -2$.</p><p>Therefore, $a - b = 7 - (-2) = 9$.</p>",
          "trap": "Watch the negative sign when subtracting $b = -2$: $7 - (-2) = 9$, not $5$."
        },
        {
          "id": "G8-5-4",
          "number": 4,
          "type": "mc",
          "topic": "8A-4",
          "difficulty": "medium",
          "prompt": "What is the sum of all solutions to $(3x - 1)(x + 4) = 2(3x - 1)$?",
          "options": [
            "$-\\dfrac{5}{3}$",
            "$-\\dfrac{4}{3}$",
            "$\\dfrac{1}{3}$",
            "$\\dfrac{5}{3}$"
          ],
          "diagram": null,
          "answerLetter": "A",
          "answerText": "$-\\dfrac{5}{3}$",
          "solution": "<p>Do NOT divide both sides by $(3x - 1)$! Move everything to one side and factor:</p><p>$(3x - 1)(x + 4) - 2(3x - 1) = 0 \\implies (3x - 1)(x + 4 - 2) = 0 \\implies (3x - 1)(x + 2) = 0$.</p><p>Solutions are $x = \\dfrac{1}{3}$ and $x = -2$. Sum $= \\dfrac{1}{3} + (-2) = -\\dfrac{5}{3}$.</p>",
          "trap": "Dividing by $(3x - 1)$ loses the root $x = \\frac{1}{3}$!"
        },
        {
          "id": "G8-5-5",
          "number": 5,
          "type": "mc",
          "topic": "8A-5",
          "difficulty": "medium",
          "prompt": "For a dataset of $150$ test scores, the $50\\text{th}$ percentile (median) lies in the $70\\text{–}80$ interval. If $63$ students scored below $70$ and $108$ students scored below $80$, what is the <strong>relative frequency</strong> of the $70\\text{–}80$ interval?",
          "options": [
            "$25\\%$",
            "$30\\%$",
            "$35\\%$",
            "$45\\%$"
          ],
          "diagram": null,
          "answerLetter": "B",
          "answerText": "$30\\%$",
          "solution": "<p>Number of scores in $[70, 80) = 108 - 63 = 45$.</p><p>Relative frequency $= \\dfrac{45}{150} \\times 100\\% = 30\\%$.</p>",
          "trap": "Subtract the two cumulative counts ($108 - 63$) before dividing by $N = 150$."
        },
        {
          "id": "G8-5-6",
          "number": 6,
          "type": "frq",
          "topic": "8A-1",
          "difficulty": "medium",
          "prompt": "Find the quotient and remainder when $6x^3 + 7x^2 - 9x + 5$ is divided by $2x + 3$.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "Quotient: $3x^2 - x - 3$; Remainder: $14$",
          "solution": "<p>Perform polynomial long division:</p><p>$3x^2(2x + 3) = 6x^3 + 9x^2 \\to$ subtract to get $-2x^2 - 9x + 5$.</p><p>$-x(2x + 3) = -2x^2 - 3x \\to$ subtract to get $-6x + 5$.</p><p>$-3(2x + 3) = -6x - 9 \\to$ subtract to get remainder $5 - (-9) = 14$.</p>",
          "trap": "Watch signs on each subtraction step: $+5 - (-9) = +14$."
        },
        {
          "id": "G8-5-7",
          "number": 7,
          "type": "frq",
          "topic": "8A-2",
          "difficulty": "medium",
          "prompt": "A rectangular storage box has interior dimensions $6\\text{ cm} \\times 8\\text{ cm} \\times 24\\text{ cm}$. Find (a) the diagonal of the $6\\text{ cm} \\times 8\\text{ cm}$ base, and (b) the longest straight line segment that fits inside the box.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "(a) $10\\text{ cm}$; (b) $26\\text{ cm}$",
          "solution": "<p>(a) Base diagonal $= \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10\\text{ cm}$.</p><p>(b) 3D space diagonal $= \\sqrt{10^2 + 24^2} = \\sqrt{100 + 576} = \\sqrt{676} = 26\\text{ cm}$.</p>",
          "trap": "Notice the two Pythagorean triples chained together: $(6, 8, 10)$ and $(10, 24, 26)$!"
        },
        {
          "id": "G8-5-8",
          "number": 8,
          "type": "frq",
          "topic": "8A-3",
          "difficulty": "medium",
          "prompt": "Factor completely: $9(2x - 1)^2 - 16(x + 2)^2$.",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$(10x + 5)(2x - 11) = 5(2x + 1)(2x - 11)$",
          "solution": "<p>Recognize a difference of squares $A^2 - B^2$ with $A = 3(2x - 1) = 6x - 3$ and $B = 4(x + 2) = 4x + 8$:</p><p>$(A + B)(A - B) = ((6x - 3) + (4x + 8))((6x - 3) - (4x + 8)) = (10x + 5)(2x - 11)$.</p><p>Factor out the GCF $5$ from $(10x + 5)$: $5(2x + 1)(2x - 11)$.</p>",
          "trap": "Don't forget to factor out the common factor $5$ from $(10x + 5)$ at the very end!"
        },
        {
          "id": "G8-5-9",
          "number": 9,
          "type": "frq",
          "topic": "8A-4",
          "difficulty": "medium",
          "prompt": "Two pipes together can fill a water tank in $6$ hours. Working alone, the smaller pipe takes $5$ hours longer than the larger pipe to fill the tank. How many hours does the larger pipe take alone?",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "$10$ hours",
          "solution": "<p>Let $t$ be the hours for the larger pipe alone ($t > 0$); the smaller pipe takes $(t + 5)$ hours.</p><p>Combined rate: $\\dfrac{1}{t} + \\dfrac{1}{t + 5} = \\dfrac{1}{6}$.</p><p>Multiply by $6t(t + 5)$: $6(t + 5) + 6t = t(t + 5) \\implies 12t + 30 = t^2 + 5t \\implies t^2 - 7t - 30 = 0$.</p><p>$(t - 10)(t + 3) = 0$. Since $t > 0$, the larger pipe takes $10$ hours alone (and the smaller takes $15$ hours).</p>",
          "trap": "Add work RATES ($1/t + 1/(t+5) = 1/6$), not times ($t + (t+5) = 6$)!"
        },
        {
          "id": "G8-5-10",
          "number": 10,
          "type": "frq",
          "topic": "8A-1",
          "difficulty": "challenge",
          "prompt": "Suppose $x$ is a positive real number satisfying $x^2 - 5x + 1 = 0$. Without solving for $x$ using the quadratic formula, find the exact values of:<br>(a) $x + \\dfrac{1}{x}$<br>(b) $x^2 + \\dfrac{1}{x^2}$<br>(c) $x^4 + \\dfrac{1}{x^4}$",
          "options": null,
          "diagram": null,
          "answerLetter": null,
          "answerText": "(a) $5$; (b) $23$; (c) $527$",
          "solution": "<p>(a) Since $x > 0$ ($x \\ne 0$), divide $x^2 - 5x + 1 = 0$ by $x$: $x - 5 + \\dfrac{1}{x} = 0 \\implies x + \\dfrac{1}{x} = 5$.</p><p>(b) Square part (a): $\\left(x + \\dfrac{1}{x}\\right)^2 = x^2 + 2 + \\dfrac{1}{x^2} = 25 \\implies x^2 + \\dfrac{1}{x^2} = 23$.</p><p>(c) Square part (b): $\\left(x^2 + \\dfrac{1}{x^2}\\right)^2 = x^4 + 2 + \\dfrac{1}{x^4} = 23^2 = 529 \\implies x^4 + \\dfrac{1}{x^4} = 527$.</p>",
          "trap": "Dividing the quadratic by $x$ reveals $x + 1/x = 5$, and squaring repeatedly climbs from degree $1 \\to 2 \\to 4$ in seconds!"
        }
      ]
    }
  ]
};
