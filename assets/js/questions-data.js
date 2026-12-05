// Student-only questions bundle (contains NO answers or solutions)
window.QUESTIONS_DATA = {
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
          }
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
          ]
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
          }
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
          ]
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
          ]
        },
        {
          "id": "C1-6",
          "number": 6,
          "type": "frq",
          "topic": "7A-3",
          "difficulty": "medium",
          "prompt": "A bakery packs $108$ chocolate cookies and $144$ matcha cookies into identical gift boxes so that every box has the exact same number of chocolate cookies and the exact same number of matcha cookies, with no cookies left over. What is the <strong>minimum</strong> total number of cookies in one gift box?"
        },
        {
          "id": "C1-7",
          "number": 7,
          "type": "frq",
          "topic": "7B-1",
          "difficulty": "medium",
          "prompt": "If the system of equations $\\begin{cases} 3x + (k - 1)y = 12 \\\\ 6x + 8y = 2k + 14 \\end{cases}$ has <strong>infinitely many solutions</strong>, what is the value of $k$?"
        },
        {
          "id": "C1-8",
          "number": 8,
          "type": "frq",
          "topic": "7B-6",
          "difficulty": "medium",
          "prompt": "An L-shaped wooden deck is formed by removing a $4\\text{ m} \\times 3\\text{ m}$ rectangular corner from a larger $10\\text{ m} \\times 8\\text{ m}$ rectangle, as shown. (a) Find the perimeter of the deck in meters. (b) If a gallon of sealant covers $17\\text{ m}^2$, how many gallons are needed to cover the entire deck surface?",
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
          }
        },
        {
          "id": "C1-9",
          "number": 9,
          "type": "frq",
          "topic": "8A-2",
          "difficulty": "medium",
          "prompt": "In right triangle $ABC$ with $\\angle B = 90^\\circ$, point $D$ lies on side $BC$ such that $AB = 12$, $AD = 13$, and $AC = 20$. Find the length of segment $DC$.",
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
          }
        },
        {
          "id": "C1-10",
          "number": 10,
          "type": "frq",
          "topic": "8A-4",
          "difficulty": "medium",
          "prompt": "The quadratic equation $2x^2 - kx + 15 = 0$ has two rational solutions, and one of the solutions is $x = \\dfrac{5}{2}$. Find the value of $k$ and the other solution."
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
        },
        {
          "id": "C2-6",
          "number": 6,
          "type": "frq",
          "topic": "8A-5",
          "difficulty": "medium",
          "prompt": "The histogram shows the score distribution for $40$ students on a science test. (a) What is the <strong>relative frequency</strong> (in percent) of students who scored at least $80$? (b) Which score interval contains the <strong>median</strong> score?",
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
          }
        },
        {
          "id": "C2-7",
          "number": 7,
          "type": "frq",
          "topic": "7B-2",
          "difficulty": "medium",
          "prompt": "Line $\\ell_1$ has equation $2x + 3y = 12$ and intersects the $x$-axis at $A$ and the $y$-axis at $B$. Line $\\ell_2$ passes through the origin $O(0,0)$ and divides $\\triangle AOB$ into two triangles of equal area. Find the equation of line $\\ell_2$ in slope-intercept form $y = mx + b$.",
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
          }
        },
        {
          "id": "C2-8",
          "number": 8,
          "type": "frq",
          "topic": "8A-1",
          "difficulty": "medium",
          "prompt": "When the polynomial $P(x) = 2x^3 - 5x^2 + ax + 9$ is divided by $x - 3$, the quotient is $2x^2 + bx + 4$ and the remainder is $21$. Find the values of $a$ and $b$."
        },
        {
          "id": "C2-9",
          "number": 9,
          "type": "frq",
          "topic": "8A-2",
          "difficulty": "medium",
          "prompt": "Simplify the expression $\\dfrac{6}{\\sqrt{5} - \\sqrt{2}} - \\sqrt{20} + \\sqrt{18}$ into the form $p\\sqrt{5} + q\\sqrt{2}$, and state the value of $p + q$."
        },
        {
          "id": "C2-10",
          "number": 10,
          "type": "frq",
          "topic": "8A-4",
          "difficulty": "medium",
          "prompt": "A rectangular garden measures $14\\text{ m}$ by $10\\text{ m}$. A uniform gravel path of width $w$ meters is built completely around the outside of the garden, increasing the total area (garden plus path) to $252\\text{ m}^2$. Find the width $w$ of the path."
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
        },
        {
          "id": "C3-6",
          "number": 6,
          "type": "frq",
          "topic": "7A-3",
          "difficulty": "medium",
          "prompt": "What is the smallest positive integer $N$ greater than $10$ that leaves a remainder of $3$ when divided by $12$, a remainder of $3$ when divided by $15$, and a remainder of $3$ when divided by $20$?"
        },
        {
          "id": "C3-7",
          "number": 7,
          "type": "frq",
          "topic": "7B-1",
          "difficulty": "medium",
          "prompt": "A café sells small coffees for $\\$3.50$ and large coffees for $\\$5.00$. On Monday morning, the café sold $46$ coffees in total and collected $\\$200.00$. How many more large coffees than small coffees were sold?"
        },
        {
          "id": "C3-8",
          "number": 8,
          "type": "frq",
          "topic": "7B-6",
          "difficulty": "medium",
          "prompt": "In isosceles trapezoid $ABCD$ shown below, $AB \\parallel DC$, $AB = 10$, $DC = 22$, and each non-parallel side $AD = BC = 10$. Find the area of trapezoid $ABCD$.",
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
          }
        },
        {
          "id": "C3-9",
          "number": 9,
          "type": "frq",
          "topic": "8A-2",
          "difficulty": "medium",
          "prompt": "A $10$-foot ladder leans against a vertical wall with its base $6$ feet from the wall. If the top of the ladder slips down $2$ feet along the wall, how many feet further out does the base of the ladder slide?"
        },
        {
          "id": "C3-10",
          "number": 10,
          "type": "frq",
          "topic": "8A-4",
          "difficulty": "medium",
          "prompt": "For what value(s) of $c$ does the quadratic equation $x^2 - 6x + (2c - 1) = 0$ have <strong>exactly one</strong> real solution?"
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
        },
        {
          "id": "C4-6",
          "number": 6,
          "type": "frq",
          "topic": "8A-5",
          "difficulty": "medium",
          "prompt": "The cumulative relative frequency chart below summarizes the heights (in cm) of $50$ Grade 8 students. Find (a) the number of students whose heights are at least $160\\text{ cm}$ and less than $170\\text{ cm}$, and (b) the percentage of students who are shorter than $160\\text{ cm}$.",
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
          }
        },
        {
          "id": "C4-7",
          "number": 7,
          "type": "frq",
          "topic": "7B-1",
          "difficulty": "medium",
          "prompt": "Consider the system $\\begin{cases} 5x + 3y = 39 \\\\ 2x - 3y = 3 \\end{cases}$. Find the value of $x^2 - y^2$."
        },
        {
          "id": "C4-8",
          "number": 8,
          "type": "frq",
          "topic": "8A-1",
          "difficulty": "medium",
          "prompt": "If $x + \\dfrac{1}{x} = 5$, find the exact values of (a) $x^2 + \\dfrac{1}{x^2}$ and (b) $\\left(x - \\dfrac{1}{x}\\right)^2$."
        },
        {
          "id": "C4-9",
          "number": 9,
          "type": "frq",
          "topic": "8A-2",
          "difficulty": "medium",
          "prompt": "In the $xy$-plane, triangle $PQR$ has vertices $P(-1, 2)$, $Q(5, 2)$, and $R(2, 6)$. Find the perimeter of $\\triangle PQR$.",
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
          }
        },
        {
          "id": "C4-10",
          "number": 10,
          "type": "frq",
          "topic": "8A-4",
          "difficulty": "medium",
          "prompt": "Two consecutive positive odd integers have squares whose sum is $202$. Set up a quadratic equation and find both integers."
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
        },
        {
          "id": "C5-6",
          "number": 6,
          "type": "frq",
          "topic": "7A-3",
          "difficulty": "medium",
          "prompt": "Two metro lines depart from Central Station at $6:00\\text{ a.m.}$ Express trains depart every $18$ minutes, and local trains depart every $24$ minutes. At what time after $6:00\\text{ a.m.}$ will they depart together for the <strong>third</strong> time (not counting $6:00\\text{ a.m.}$ itself)?"
        },
        {
          "id": "C5-7",
          "number": 7,
          "type": "frq",
          "topic": "7B-1",
          "difficulty": "medium",
          "prompt": "Given the system $\\begin{cases} 4x + 7y = 41 \\\\ 7x + 4y = 25 \\end{cases}$, find the exact values of $x + y$ and $x - y$."
        },
        {
          "id": "C5-8",
          "number": 8,
          "type": "frq",
          "topic": "7B-6",
          "difficulty": "medium",
          "prompt": "In $\\triangle ABC$, $AB = AC$ (isosceles), and the exterior angle at $C$ measures $128^\\circ$. Point $D$ lies on $BC$ such that $AD$ bisects $\\angle BAC$. Find the measures of (a) $\\angle BAC$ and (b) $\\angle ADC$.",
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
          }
        },
        {
          "id": "C5-9",
          "number": 9,
          "type": "frq",
          "topic": "8A-2",
          "difficulty": "medium",
          "prompt": "A rectangular storage box has length $12\\text{ cm}$, width $9\\text{ cm}$, and height $8\\text{ cm}$. What is the length of the longest thin rigid rod that can fit completely inside the box (from one bottom corner to the opposite top corner)?"
        },
        {
          "id": "C5-10",
          "number": 10,
          "type": "frq",
          "topic": "8A-4",
          "difficulty": "medium",
          "prompt": "Solve the equation $(2x - 3)^2 - 16 = 0$, and find the sum of its solutions."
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
        },
        {
          "id": "C6-6",
          "number": 6,
          "type": "frq",
          "topic": "8A-5",
          "difficulty": "medium",
          "prompt": "A clinic recorded the waiting times (in minutes) for $80$ patients: $0\\text{–}10\\text{ min}$ ($16$ patients), $10\\text{–}20\\text{ min}$ ($28$ patients), $20\\text{–}30\\text{ min}$ ($24$ patients), and $30\\text{–}40\\text{ min}$ ($12$ patients). Find (a) the <strong>cumulative frequency</strong> for waiting times under $30$ minutes, and (b) the <strong>relative frequency</strong> (in percent) of the $10\\text{–}20\\text{ min}$ group.",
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
          }
        },
        {
          "id": "C6-7",
          "number": 7,
          "type": "frq",
          "topic": "7B-2",
          "difficulty": "medium",
          "prompt": "In the $xy$-plane, line $\\ell$ has equation $y = mx + 6$ with $m < 0$. The triangle bounded by line $\\ell$, the positive $x$-axis, and the positive $y$-axis has an area of $12$ square units. Find the value of $m$."
        },
        {
          "id": "C6-8",
          "number": 8,
          "type": "frq",
          "topic": "8A-1",
          "difficulty": "medium",
          "prompt": "Use special product formulas (without brute-force multiplication) to evaluate $2026^2 - 2025 \\times 2027$ and $(99.5)^2$."
        },
        {
          "id": "C6-9",
          "number": 9,
          "type": "frq",
          "topic": "8A-2",
          "difficulty": "medium",
          "prompt": "Given that $\\sqrt{3} \\approx 1.732$ and $\\sqrt{30} \\approx 5.477$, find the approximate value of $\\sqrt{1200} - \\sqrt{0.03}$ rounded to three decimal places."
        },
        {
          "id": "C6-10",
          "number": 10,
          "type": "frq",
          "topic": "8A-3",
          "difficulty": "medium",
          "prompt": "If $x^2 + kx - 24$ factors as $(x + a)(x + b)$ where $a$ and $b$ are integers, list ALL possible positive values of $k$."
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
        },
        {
          "id": "C7-6",
          "number": 6,
          "type": "frq",
          "topic": "7A-3",
          "difficulty": "medium",
          "prompt": "How many positive factors does $360$ have, and how many of those positive factors are <strong>even</strong>?"
        },
        {
          "id": "C7-7",
          "number": 7,
          "type": "frq",
          "topic": "7B-1",
          "difficulty": "medium",
          "prompt": "Two lines $2x + ay = 10$ and $bx - 3y = -1$ intersect at the point $(2, 2)$. Find the values of $a$ and $b$."
        },
        {
          "id": "C7-8",
          "number": 8,
          "type": "frq",
          "topic": "7B-6",
          "difficulty": "medium",
          "prompt": "A regular hexagon has side length $6$. (a) What is the measure of each interior angle of a regular hexagon? (b) By dividing it into $6$ congruent equilateral triangles, find its exact area (you may use $\\sqrt{3}$)."
        },
        {
          "id": "C7-9",
          "number": 9,
          "type": "frq",
          "topic": "8A-2",
          "difficulty": "medium",
          "prompt": "In rectangle $ABCD$, $AB = 6$ and $BC = 11$. Point $E$ is on side $BC$ with $BE = 3$, and point $F$ is on side $CD$ with $CF = 4$. Is $\\triangle AEF$ a right triangle? Justify your answer using side lengths.",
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
          }
        },
        {
          "id": "C7-10",
          "number": 10,
          "type": "frq",
          "topic": "8A-4",
          "difficulty": "medium",
          "prompt": "Solve $x^2 - 8x + 11 = 0$ by <strong>completing the square</strong>. Write your answer in exact simplified radical form $p \\pm \\sqrt{q}$."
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
        },
        {
          "id": "C8-6",
          "number": 6,
          "type": "frq",
          "topic": "8A-5",
          "difficulty": "medium",
          "prompt": "The table below summarizes the daily screen time (in minutes) of $25$ students: $0\\text{–}30$ ($3$ students), $30\\text{–}60$ ($7$ students), $60\\text{–}90$ ($9$ students), $90\\text{–}120$ ($6$ students). Using class midpoints ($15, 45, 75, 105$), estimate the <strong>mean</strong> daily screen time, and find the <strong>relative frequency</strong> of students with at least $60$ minutes."
        },
        {
          "id": "C8-7",
          "number": 7,
          "type": "frq",
          "topic": "7B-4",
          "difficulty": "medium",
          "prompt": "A tutor earns $\\$45$ per session on weekdays and $\\$60$ per session on weekends. In a week, she wants to run at most $14$ sessions in total and earn at least $\\$720$. What is the <strong>minimum</strong> number of weekend sessions she must run?"
        },
        {
          "id": "C8-8",
          "number": 8,
          "type": "frq",
          "topic": "7B-6",
          "difficulty": "medium",
          "prompt": "On a coordinate grid, square $ABCD$ has vertices $A(1, 2)$, $B(5, 2)$, $C(5, 6)$, and $D(1, 6)$. (a) Find the coordinates of the image of vertex $C$ when reflected across the $y$-axis. (b) Find the coordinates of the image of vertex $B$ when reflected across the horizontal line $y = 4$."
        },
        {
          "id": "C8-9",
          "number": 9,
          "type": "frq",
          "topic": "8A-2",
          "difficulty": "medium",
          "prompt": "Find the perimeter of a rhombus whose diagonals have lengths $12\\text{ cm}$ and $16\\text{ cm}$.",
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
          }
        },
        {
          "id": "C8-10",
          "number": 10,
          "type": "frq",
          "topic": "8A-4",
          "difficulty": "medium",
          "prompt": "Let $r_1$ and $r_2$ be the two solutions of $x^2 - 7x + 5 = 0$. Without solving for $r_1$ and $r_2$ individually, find the value of $r_1^2 + r_2^2$."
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
        },
        {
          "id": "C9-6",
          "number": 6,
          "type": "frq",
          "topic": "7A-3",
          "difficulty": "medium",
          "prompt": "Two positive integers $A$ and $B$ have $\\gcd(A, B) = 18$ and $\\text{lcm}(A, B) = 540$. If $A = 90$, find $B$."
        },
        {
          "id": "C9-7",
          "number": 7,
          "type": "frq",
          "topic": "7B-1",
          "difficulty": "medium",
          "prompt": "In a two-digit positive integer, the sum of its digits is $11$. When the digits are reversed, the new two-digit number is $27$ greater than the original number. Find the original two-digit number."
        },
        {
          "id": "C9-8",
          "number": 8,
          "type": "frq",
          "topic": "7B-6",
          "difficulty": "medium",
          "prompt": "A solid structure is built by stacking identical unit cubes on a $2 \\times 2$ square base. Its <strong>top view</strong> is a full $2 \\times 2$ square, its <strong>front view</strong> is a full $2 \\times 2$ square (both left and right columns reach height $2$), and its <strong>right-side view</strong> is also a full $2 \\times 2$ square (both front and back rows reach height $2$). What are the <strong>minimum</strong> and <strong>maximum</strong> total numbers of unit cubes that could form this structure?"
        },
        {
          "id": "C9-9",
          "number": 9,
          "type": "frq",
          "topic": "8A-2",
          "difficulty": "medium",
          "prompt": "What is the integer part (floor) of $\\sqrt{150} + \\sqrt{40}$? Show how you bound each square root."
        },
        {
          "id": "C9-10",
          "number": 10,
          "type": "frq",
          "topic": "8A-4",
          "difficulty": "medium",
          "prompt": "A rectangular piece of cardboard is $6\\text{ cm}$ longer than it is wide. Squares of side $2\\text{ cm}$ are cut from all four corners, and the sides are folded up to form an open rectangular box with volume $110\\text{ cm}^3$. Find the original dimensions of the cardboard."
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
        },
        {
          "id": "C10-6",
          "number": 6,
          "type": "frq",
          "topic": "8A-5",
          "difficulty": "medium",
          "prompt": "A survey of $200$ commuters recorded daily commute times in a cumulative frequency table:<br>• Under $15\\text{ min}$: $28$<br>• Under $30\\text{ min}$: $94$<br>• Under $45\\text{ min}$: $162$<br>• Under $60\\text{ min}$: $200$<br>Find (a) the number of commuters with commute times in $[30, 45)$ minutes, and (b) the <strong>relative frequency</strong> (in percent) of commuters whose commute is at least $45$ minutes."
        },
        {
          "id": "C10-7",
          "number": 7,
          "type": "frq",
          "topic": "7A-5",
          "difficulty": "medium",
          "prompt": "A two-day marathon relay covers $42\\text{ km}$. On Day 1, Team A ran $4\\text{ km}$ more than half the distance they ran on Day 2. How many kilometers did Team A run on Day 1?"
        },
        {
          "id": "C10-8",
          "number": 8,
          "type": "frq",
          "topic": "7B-2",
          "difficulty": "medium",
          "prompt": "In the $xy$-plane, line $\\ell_1: y = 2x - 2$ and line $\\ell_2: y = -x + 7$ intersect at point $P$. Both lines also intersect the $x$-axis at points $A$ and $B$, respectively. Find the area of $\\triangle PAB$.",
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
          }
        },
        {
          "id": "C10-9",
          "number": 9,
          "type": "frq",
          "topic": "8A-2",
          "difficulty": "medium",
          "prompt": "In the coordinate plane, a circle is centered at $(2, -1)$ and passes through $(10, 5)$. What is the exact area of this circle (in terms of $\\pi$)?"
        },
        {
          "id": "C10-10",
          "number": 10,
          "type": "frq",
          "topic": "8A-4",
          "difficulty": "medium",
          "prompt": "Find all values of $k$ for which the quadratic equation $kx^2 - 6x + 3 = 0$ ($k \\ne 0$) has <strong>no real solutions</strong>."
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
        },
        {
          "id": "G8-1-6",
          "number": 6,
          "type": "frq",
          "topic": "8A-1",
          "difficulty": "medium",
          "prompt": "Let polynomial $A = 2x^2 - 3x + 5$ and $B = x^2 + 4x - 2$. Find a polynomial $C$ such that $A - 2C = B$, and evaluate $C$ when $x = -2$."
        },
        {
          "id": "G8-1-7",
          "number": 7,
          "type": "frq",
          "topic": "8A-2",
          "difficulty": "medium",
          "prompt": "In right triangle $ABC$ with $\\angle C = 90^\\circ$, $AC = 15$ and $BC = 20$. Point $H$ is the foot of the altitude from $C$ to hypotenuse $AB$. Find the length of altitude $CH$ and segment $AH$.",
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
          }
        },
        {
          "id": "G8-1-8",
          "number": 8,
          "type": "frq",
          "topic": "8A-3",
          "difficulty": "medium",
          "prompt": "Factor completely: $(x^2 - 5x)^2 - 2(x^2 - 5x) - 24$."
        },
        {
          "id": "G8-1-9",
          "number": 9,
          "type": "frq",
          "topic": "8A-5",
          "difficulty": "medium",
          "prompt": "The table below records the scores of $50$ students in a math contest, with two missing entries $p$ and $q$.<br>• $40\\text{–}55$: frequency $4$, relative frequency $8\\%$<br>• $55\\text{–}70$: frequency $p$, relative frequency $24\\%$<br>• $70\\text{–}85$: frequency $22$, relative frequency $q\\%$<br>• $85\\text{–}100$: frequency $12$, relative frequency $24\\%$<br>Find $p$, $q$, and the cumulative frequency of students scoring under $85$."
        },
        {
          "id": "G8-1-10",
          "number": 10,
          "type": "frq",
          "topic": "8A-2",
          "difficulty": "challenge",
          "prompt": "Rectangle $ABCD$ has $AB = 6$ and $BC = 8$. Corner $B$ is folded over so that it lands directly on corner $D$, forming a straight crease $EF$ with $E$ on side $BC$ and $F$ on side $AD$. Find (a) the exact length $BE$ and (b) the exact length of the crease $EF$.",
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
          }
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
        },
        {
          "id": "G8-2-6",
          "number": 6,
          "type": "frq",
          "topic": "8A-1",
          "difficulty": "medium",
          "prompt": "If $a - b = 4$ and $ab = 12$, find the exact values of (a) $a^2 + b^2$ and (b) $(a + b)^2$."
        },
        {
          "id": "G8-2-7",
          "number": 7,
          "type": "frq",
          "topic": "8A-2",
          "difficulty": "medium",
          "prompt": "An equilateral triangle has perimeter $36\\text{ cm}$. Find its exact height and exact area (in terms of $\\sqrt{3}$)."
        },
        {
          "id": "G8-2-8",
          "number": 8,
          "type": "frq",
          "topic": "8A-3",
          "difficulty": "medium",
          "prompt": "Factor completely: $3x^3 - 3x^2 - 36x$ and $a^2(x - y) + b^2(y - x)$."
        },
        {
          "id": "G8-2-9",
          "number": 9,
          "type": "frq",
          "topic": "8A-4",
          "difficulty": "medium",
          "prompt": "A movie theater charges $\\$12$ per ticket and averages $200$ customers per screening. Market research predicts that for every $\\$1$ increase in ticket price, $10$ fewer customers will attend. What ticket price(s) would yield a total revenue of $\\$2{,}560$ per screening?"
        },
        {
          "id": "G8-2-10",
          "number": 10,
          "type": "frq",
          "topic": "8A-4",
          "difficulty": "challenge",
          "prompt": "Find all integer values of $k$ such that the quadratic equation $x^2 - kx + (k + 3) = 0$ has <strong>two positive integer solutions</strong> (which may be equal or distinct)."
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
        },
        {
          "id": "G8-3-6",
          "number": 6,
          "type": "frq",
          "topic": "8A-1",
          "difficulty": "medium",
          "prompt": "Evaluate $\\dfrac{1999^2 - 1}{1998}$ without a calculator, showing the algebraic identity you used."
        },
        {
          "id": "G8-3-7",
          "number": 7,
          "type": "frq",
          "topic": "8A-2",
          "difficulty": "medium",
          "prompt": "Simplify $\\sqrt{48} - \\dfrac{6}{\\sqrt{3}} + \\sqrt{(2 - \\sqrt{3})^2}$ into exact simplified form."
        },
        {
          "id": "G8-3-8",
          "number": 8,
          "type": "frq",
          "topic": "8A-3",
          "difficulty": "medium",
          "prompt": "Factor completely: $12x^2 - 7x - 10$ and $x^2 - 2xy + y^2 - 4x + 4y + 4$."
        },
        {
          "id": "G8-3-9",
          "number": 9,
          "type": "frq",
          "topic": "8A-4",
          "difficulty": "medium",
          "prompt": "Solve the equation $\\dfrac{x}{x - 2} + \\dfrac{2}{x + 1} = \\dfrac{6}{x^2 - x - 2}$, and explain why one candidate solution must be rejected."
        },
        {
          "id": "G8-3-10",
          "number": 10,
          "type": "frq",
          "topic": "8A-3",
          "difficulty": "challenge",
          "prompt": "Factor the expression $x^4 + 4$ into two quadratic polynomials with integer coefficients (Sophie Germain's Identity). Then use your factorization to find the prime factorization of $10{,}004$."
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
        },
        {
          "id": "G8-4-6",
          "number": 6,
          "type": "frq",
          "topic": "8A-1",
          "difficulty": "medium",
          "prompt": "Suppose $P(x) = x^2 - 4x + 7$ and $Q(x) = 2x + 3$. Find the polynomial $P(Q(x))$ in standard form $ax^2 + bx + c$ (substituting $2x + 3$ for $x$ in $P$), and find the sum $a + b + c$."
        },
        {
          "id": "G8-4-7",
          "number": 7,
          "type": "frq",
          "topic": "8A-2",
          "difficulty": "medium",
          "prompt": "Two hikers start at the same camp. Hiker A walks $9\\text{ km}$ due east and then $4\\text{ km}$ due north. Hiker B walks $3\\text{ km}$ due west and then $1\\text{ km}$ due south. What is the straight-line distance between the two hikers?"
        },
        {
          "id": "G8-4-8",
          "number": 8,
          "type": "frq",
          "topic": "8A-3",
          "difficulty": "medium",
          "prompt": "Factor completely: $8x^2 + 18x - 5$ and $x^3 + 3x^2 - 4x - 12$."
        },
        {
          "id": "G8-4-9",
          "number": 9,
          "type": "frq",
          "topic": "8A-4",
          "difficulty": "medium",
          "prompt": "A drone is launched vertically upward from a platform $15\\text{ m}$ above the ground. Its height $h$ (in meters) after $t$ seconds is given by $h = -5t^2 + 20t + 15$. (a) After how many seconds does the drone reach a height of $30\\text{ m}$? (b) After how many seconds does it hit the ground ($h = 0$)?"
        },
        {
          "id": "G8-4-10",
          "number": 10,
          "type": "frq",
          "topic": "8A-5",
          "difficulty": "challenge",
          "prompt": "A company tested $200$ batteries and recorded their lifetimes in a cumulative relative frequency graph: Under $20\\text{ h}$ ($10\\%$); Under $30\\text{ h}$ ($35\\%$); Under $40\\text{ h}$ ($75\\%$); Under $50\\text{ h}$ ($95\\%$); Under $60\\text{ h}$ ($100\\%$). (a) How many batteries lasted in $[30, 40)$ hours? (b) Using interval midpoints ($15, 25, 35, 45, 55$), compute the estimated <strong>mean</strong> battery lifetime.",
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
          }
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
        },
        {
          "id": "G8-5-6",
          "number": 6,
          "type": "frq",
          "topic": "8A-1",
          "difficulty": "medium",
          "prompt": "Find the quotient and remainder when $6x^3 + 7x^2 - 9x + 5$ is divided by $2x + 3$."
        },
        {
          "id": "G8-5-7",
          "number": 7,
          "type": "frq",
          "topic": "8A-2",
          "difficulty": "medium",
          "prompt": "A rectangular storage box has interior dimensions $6\\text{ cm} \\times 8\\text{ cm} \\times 24\\text{ cm}$. Find (a) the diagonal of the $6\\text{ cm} \\times 8\\text{ cm}$ base, and (b) the longest straight line segment that fits inside the box."
        },
        {
          "id": "G8-5-8",
          "number": 8,
          "type": "frq",
          "topic": "8A-3",
          "difficulty": "medium",
          "prompt": "Factor completely: $9(2x - 1)^2 - 16(x + 2)^2$."
        },
        {
          "id": "G8-5-9",
          "number": 9,
          "type": "frq",
          "topic": "8A-4",
          "difficulty": "medium",
          "prompt": "Two pipes together can fill a water tank in $6$ hours. Working alone, the smaller pipe takes $5$ hours longer than the larger pipe to fill the tank. How many hours does the larger pipe take alone?"
        },
        {
          "id": "G8-5-10",
          "number": 10,
          "type": "frq",
          "topic": "8A-1",
          "difficulty": "challenge",
          "prompt": "Suppose $x$ is a positive real number satisfying $x^2 - 5x + 1 = 0$. Without solving for $x$ using the quadratic formula, find the exact values of:<br>(a) $x + \\dfrac{1}{x}$<br>(b) $x^2 + \\dfrac{1}{x^2}$<br>(c) $x^4 + \\dfrac{1}{x^4}$"
        }
      ]
    }
  ]
};
