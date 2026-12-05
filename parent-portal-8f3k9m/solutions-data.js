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
          "trap": "Don't stop after finding the midpoint $q = -4$, and make sure $p < r$ puts $p$ to the left of $q$.",
          "promptZh": "在數線上，點 $P$、$Q$、$R$ 分別代表數字 $p$、$q$、$r$。已知 $Q$ 是線段 $PR$ 的中點，$|p - q| = 7$ 且 $p < r$。若 $p + r = -8$，則 $p$ 的值為何？",
          "answerTextZh": "$-11$",
          "solutionZh": "<p>因為 $Q$ 是 $P$ 與 $R$ 的中點，所以 $q = \\dfrac{p + r}{2} = \\dfrac{-8}{2} = -4$。</p><p>由 $|p - q| = 7$ 且 $p < r$ 可知 $P$ 在 $Q$ 的左邊 $7$ 個單位處，因此 $p = -4 - 7 = -11$（且 $r = -4 + 7 = 3$）。</p><p>驗算：$p + r = -11 + 3 = -8$。</p>",
          "trapZh": "求出中點 $q = -4$ 後不要直接當作答案，且要留意條件 $p < r$ 代表 $p$ 在中點 $q$ 的左側。"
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
          "trap": "A $+25\\%$ markup followed by a $-20\\%$ discount equals $1.25 \\times 0.80 = 1.00$ of the original price, NOT $+5\\%$.",
          "promptZh": "某電子產品商店將平板電腦的批發價加價 $25\\%$ 作為定價。週末促銷時，商店依定價打 $8$ 折（折扣 $20\\%$），且會員結帳可再折抵 $\\$18$。若會員稅前實付 $\\$382$，請問平板電腦原本的批發價是多少？",
          "answerTextZh": "$\\$400$",
          "solutionZh": "<p>設原本批發價為 $w$。加價 $25\\%$ 後，定價為 $1.25w$。</p><p>再折扣 $20\\%$（打 $8$ 折）後，售價為 $0.80(1.25w) = 1.00w = w$。</p><p>扣除會員折價券 $\\$18$：$w - 18 = 382 \\implies w = 400$。</p>",
          "trapZh": "先漲 $25\\%$ 再降 $20\\%$ 並不是多 $5\\%$，而是 $1.25 \\times 0.80 = 1.00$，剛好回到原價！"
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
          "trap": "Do not confuse the $y$-intercept $(0, 7)$ with the $x$-intercept $(7, 0)$.",
          "promptZh": "在直角坐標平面上，直線 $\\ell$ 通過 $(-2, 5)$ 與 $(4, -1)$。若直線 $m$ 平行於直線 $\\ell$ 且通過 $(3, 4)$，則直線 $m$ 與 $x$ 軸的交點坐標為何？",
          "answerTextZh": "$(7, 0)$",
          "solutionZh": "<p>直線 $\\ell$ 的斜率為 $m_\\ell = \\dfrac{-1 - 5}{4 - (-2)} = \\dfrac{-6}{6} = -1$。</p><p>因為 $m \\parallel \\ell$，所以直線 $m$ 的斜率也是 $-1$。代入點 $(3, 4)$ 得 $y - 4 = -1(x - 3) \\implies y = -x + 7$。</p><p>令 $y = 0$ 求 $x$ 軸交點：$0 = -x + 7 \\implies x = 7$，故交點為 $(7, 0)$。</p>",
          "trapZh": "不要把 $y$ 軸截距 $(0, 7)$ 與 $x$ 軸截距 $(7, 0)$ 搞混。"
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
          "trap": "Rounding $10.83$ up to $11$ exceeds the budget ($18(11) + 65 = 263 > 260$).",
          "promptZh": "機器人社團的總預算最多為 $\\$260$，要用來購買每個 $\\$18$ 的感測器套件並支付一筆固定運費 $\\$25$。若社團還必須保留至少 $\\$40$ 作為電池備用金，最多可以訂購幾組感測器套件？",
          "answerTextZh": "$10$",
          "solutionZh": "<p>設購買 $n$ 組套件。總花費加上保留金 $\\$40$ 不得超過 $\\$260$：</p><p>$18n + 25 + 40 \\le 260 \\implies 18n \\le 195 \\implies n \\le 10.833\\dots$</p><p>因為 $n$ 必須是整數，最多可訂購 $10$ 組。</p>",
          "trapZh": "將 $10.83$ 無條件進位成 $11$ 會超出預算（$18(11) + 65 = 263 > 260$）。"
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
          "trap": "You do not need to find $x$ and $y$ separately! Use $(x+y)^2 + (x-y)^2 = 2(x^2 + y^2)$.",
          "promptZh": "已知 $x - y = 5$ 且 $x^2 + y^2 = 53$，則 $(x + y)^2$ 的值為何？",
          "answerTextZh": "$81$",
          "solutionZh": "<p>由 $(x - y)^2 = x^2 - 2xy + y^2$ 可得 $25 = 53 - 2xy \\implies 2xy = 28$。</p><p>再代入 $(x + y)^2 = x^2 + 2xy + y^2 = 53 + 28 = 81$。</p>",
          "trapZh": "不需要分別解出 $x$ 與 $y$！利用 $(x+y)^2 + (x-y)^2 = 2(x^2 + y^2)$ 也能直接得到答案。"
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
          "trap": "Make sure you answer what the question asks: cookies per box ($7$), not number of boxes ($36$).",
          "promptZh": "一家烘焙坊將 $108$ 塊巧克力餅乾與 $144$ 塊抹茶餅乾裝入完全相同的禮盒中，使每個禮盒內的巧克力餅乾數量相同、抹茶餅乾數量也相同，且剛好分完沒有剩下。請問一個禮盒內<strong>最少</strong>共有幾塊餅乾？",
          "answerTextZh": "$7$ 塊",
          "solutionZh": "<p>要使每盒餅乾數量最少，必須讓禮盒數最多，即求 $\\gcd(108, 144)$。</p><p>$108 = 2^2 \\cdot 3^3$，$144 = 2^4 \\cdot 3^2$，所以 $\\gcd(108, 144) = 2^2 \\cdot 3^2 = 36$ 盒。</p><p>每盒有 $\\dfrac{108}{36} = 3$ 塊巧克力餅乾與 $\\dfrac{144}{36} = 4$ 塊抹茶餅乾，合計最少 $3 + 4 = 7$ 塊餅乾。</p>",
          "trapZh": "題目問的是每盒「最少共有幾塊餅乾」（$7$），不是最多可以分成幾盒（$36$）。"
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
          "trap": "Always verify the constant ratio too! If the constants don't match the same ratio, the lines are parallel (no solution) instead of identical.",
          "promptZh": "若二元一次聯立方程式 $\\begin{cases} 3x + (k - 1)y = 12 \\\\ 6x + 8y = 2k + 14 \\end{cases}$ 有<strong>無限多組解</strong>，則 $k$ 的值為何？",
          "answerTextZh": "$5$",
          "solutionZh": "<p>無限多組解代表兩條直線重合，因此係數與常數項的比例完全相等：</p><p>$\\dfrac{3}{6} = \\dfrac{k - 1}{8} = \\dfrac{12}{2k + 14}$。</p><p>由 $\\dfrac{1}{2} = \\dfrac{k - 1}{8}$ 得 $k - 1 = 4 \\implies k = 5$。</p><p>檢驗常數比例：$\\dfrac{12}{2(5) + 14} = \\dfrac{12}{24} = \\dfrac{1}{2}$，符合條件。</p>",
          "trapZh": "務必一併檢查常數項比例！若常數比例不同，兩直線平行會變成「無解」而非無限多組解。"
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
          "trap": "A pushed-in rectangular corner reduces area, NOT perimeter—remember to include the two inner edges when summing sides.",
          "promptZh": "如圖所示，一個 L 型木質露台是由一個 $10\\text{ m} \\times 8\\text{ m}$ 的長方形角落裁去一個 $4\\text{ m} \\times 3\\text{ m}$ 的小長方形而成。(a) 求此露台的周長（公尺）。(b) 若一加侖護木漆可塗刷 $17\\text{ m}^2$，塗滿整個露台表面需要幾加侖？",
          "answerTextZh": "(a) $36\\text{ m}$；(b) $4$ 加侖",
          "solutionZh": "<p>(a) 將內縮的兩段邊長（$4\\text{ m}$ 與 $3\\text{ m}$）向外平移，剛好補回原本 $10\\text{ m} \\times 8\\text{ m}$ 的完整長方形邊界，因此周長為 $2(10 + 8) = 36\\text{ m}$。</p><p>(b) 面積 $= (10 \\times 8) - (4 \\times 3) = 80 - 12 = 68\\text{ m}^2$。需要護木漆 $\\dfrac{68}{17} = 4$ 加侖。</p>",
          "trapZh": "角落內縮會減少面積，但不會減少周長；加總邊長時別漏掉內縮的兩段。"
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
          "trap": "Do not apply the Pythagorean theorem directly to $\\triangle ADC$ because $\\angle ADC$ is NOT a right angle!",
          "promptZh": "在直角三角形 $ABC$ 中，$\\angle B = 90^\\circ$，點 $D$ 在邊 $BC$ 上，已知 $AB = 12$、$AD = 13$、$AC = 20$。求線段 $DC$ 的長度。",
          "answerTextZh": "$11$",
          "solutionZh": "<p>在直角 $\\triangle ABD$ 中：$BD = \\sqrt{AD^2 - AB^2} = \\sqrt{13^2 - 12^2} = \\sqrt{25} = 5$。</p><p>在直角 $\\triangle ABC$ 中：$BC = \\sqrt{AC^2 - AB^2} = \\sqrt{20^2 - 12^2} = \\sqrt{256} = 16$。</p><p>因為 $D$ 在 $BC$ 上，所以 $DC = BC - BD = 16 - 5 = 11$。</p>",
          "trapZh": "不能直接對 $\\triangle ADC$ 使用畢氏定理，因為 $\\angle ADC$ 不是直角！"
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
          "trap": "Watch the sign in $-kx$: sum of roots is $+k/2$, not $-k/2$.",
          "promptZh": "一元二次方程式 $2x^2 - kx + 15 = 0$ 有兩個有理數解，其中一個解為 $x = \\dfrac{5}{2}$。求 $k$ 的值與另一個解。",
          "answerTextZh": "$k = 11$；另一解為 $x = 3$",
          "solutionZh": "<p>將 $x = \\dfrac{5}{2}$ 代入方程式：</p><p>$2\\left(\\dfrac{25}{4}\\right) - k\\left(\\dfrac{5}{2}\\right) + 15 = 0 \\implies \\dfrac{55}{2} = \\dfrac{5}{2}k \\implies k = 11$。</p><p>原式為 $2x^2 - 11x + 15 = (2x - 5)(x - 3) = 0$，故另一個解為 $x = 3$。</p>",
          "trapZh": "留意 $-kx$ 的負號：兩根之和是 $+k/2$，不是 $-k/2$。"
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
          "trap": "Don't forget to normalize $45 \\times 10^7$ to $4.5 \\times 10^8$ and multiply by $5$ days!",
          "promptZh": "某資料中心每天處理 $3.6 \\times 10^{11}$ 次請求。若每次請求使用 $2.5 \\times 10^{-4}$ MB 的暫存記憶體，請問 $5$ 天共使用多少 MB 的暫存記憶體？（以科學記號表示）",
          "answerTextZh": "$4.5 \\times 10^{8}$",
          "solutionZh": "<p>總使用量 $= 5 \\times (3.6 \\times 10^{11}) \\times (2.5 \\times 10^{-4}) = 45 \\times 10^7 = 4.5 \\times 10^8$ MB。</p>",
          "trapZh": "記得將 $45 \\times 10^7$ 化為標準科學記號 $4.5 \\times 10^8$，且別忘了乘以 $5$ 天！"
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
          "trap": "Use the common denominator $40$ instead of subtracting numerators and denominators separately.",
          "promptZh": "一個水箱原本裝了 $\\dfrac{3}{8}$ 滿的水。抽掉 $14$ 公升後，水箱剩下 $\\dfrac{1}{5}$ 滿。請問水箱的總容量是多少公升？",
          "answerTextZh": "$80$",
          "solutionZh": "<p>抽掉的 $14$ 公升佔總容量 $C$ 的 $\\dfrac{3}{8} - \\dfrac{1}{5} = \\dfrac{7}{40}$。</p><p>$\\dfrac{7}{40}C = 14 \\implies C = 14 \\times \\dfrac{40}{7} = 80$ 公升。</p>",
          "trapZh": "先通分為分母 $40$ 再相減，切勿分子減分子、分母減分母。"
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
          "trap": "A $+25\\%$ increase in one variable produces a $-20\\%$ decrease (not $-25\\%$) in an inversely proportional variable.",
          "promptZh": "在固定預算下，印刷機可運作的時數 $h$ 與每小時成本 $c$ 成反比。若每小時成本上漲 $25\\%$，則最大運作時數 $h$ 會減少百分之多少？",
          "answerTextZh": "$20\\%$",
          "solutionZh": "<p>反比關係代表 $h \\cdot c = k$。當 $c_{\\text{新}} = \\dfrac{5}{4}c$ 時，$h_{\\text{新}} = \\dfrac{4}{5}h = 0.80h$，即減少了 $20\\%$。</p>",
          "trapZh": "反比的百分比變化不對稱：一個量增加 $25\\%$，另一個量是減少 $20\\%$，不是減少 $25\\%$。"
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
          "trap": "You cannot simply average $82$ and $x$ because the group sizes ($18$ and $6$) are unequal.",
          "promptZh": "A 班 $18$ 位學生小考的平均分數為 $82$ 分。當 B 班 $6$ 位學生加入一起計算後，全部 $24$ 位學生的總平均變成 $84$ 分。請問 B 班這 $6$ 位學生的平均分數是多少？",
          "answerTextZh": "$90$",
          "solutionZh": "<p>A 班總分 $= 18 \\times 82 = 1476$；全體 $24$ 人總分 $= 24 \\times 84 = 2016$。</p><p>B 班總分 $= 2016 - 1476 = 540$，故 B 班平均 $= \\dfrac{540}{6} = 90$ 分。</p>",
          "trapZh": "兩班人數不同（$18$ 人與 $6$ 人），不能直接把兩個平均分數相加除以 $2$。"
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
          "trap": "Check the sign of the middle term: $(3x - 4)(x + 5)$ yields $+11x$, not $-11x$.",
          "promptZh": "下列哪一個多項式是 $3x^2 - 11x - 20$ 的因式？",
          "answerTextZh": "$3x + 4$",
          "solutionZh": "<p>利用十字交乘法分解：$3x^2 - 11x - 20 = (3x + 4)(x - 5)$（驗算：$3(-5) + 4(1) = -11$）。</p>",
          "trapZh": "留意中間項符號：$(3x - 4)(x + 5)$ 展開後是 $+11x$，不是 $-11x$。"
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
          "trap": "Accumulate frequencies from the bottom up until reaching $N/2 = 20$ rather than picking the tallest bar.",
          "promptZh": "下方的直方圖顯示 $40$ 位學生的自然科測驗成績分佈。(a) 成績在 $80$ 分（含）以上的學生<strong>相對次數</strong>（百分比）為何？(b) <strong>中位數</strong>落在哪一個分數組距？",
          "answerTextZh": "(a) $45\\%$；(b) $70\\text{–}80$",
          "solutionZh": "<p>加總各組人數：$4 + 8 + 10 + 12 + 6 = 40$ 人。</p><p>(a) $80$ 分以上包含 $80\\text{–}90$ 與 $90\\text{–}100$ 兩組，共 $12 + 6 = 18$ 人。相對次數 $= \\dfrac{18}{40} \\times 100\\% = 45\\%$。</p><p>(b) 總人數 $N = 40$，中位數為第 $20$ 與第 $21$ 筆資料的平均。由低到高累積次數：$50\\text{–}60$（$4$）、$60\\text{–}70$（$12$）、$70\\text{–}80$（$22$），因此第 $20$ 與第 $21$ 位都在 $70\\text{–}80$ 這一組。</p>",
          "trapZh": "不要直接選長條最高的那一組當作中位數，務必由小到大計算累積次數直到超過 $N/2 = 20$。"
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
          "trap": "A median from vertex $O$ to the midpoint of $AB$ creates two triangles with equal bases and the same height.",
          "promptZh": "直線 $\\ell_1$ 的方程式為 $2x + 3y = 12$，分別交 $x$ 軸於 $A$ 點、交 $y$ 軸於 $B$ 點。若直線 $\\ell_2$ 通過原點 $O(0,0)$ 且將 $\\triangle AOB$ 平分為兩個面積相等的三角形，求直線 $\\ell_2$ 的斜截式方程式 $y = mx + b$。",
          "answerTextZh": "$y = \\dfrac{2}{3}x$",
          "solutionZh": "<p>求 $2x + 3y = 12$ 的兩軸截距點：$A = (6, 0)$、$B = (0, 4)$。</p><p>過頂點 $O$ 的直線要平分 $\\triangle AOB$ 面積，必須通過對邊 $AB$ 的中點 $M$：$M = (3, 2)$。</p><p>通過 $(0,0)$ 與 $(3,2)$ 的直線方程式為 $y = \\dfrac{2}{3}x$。</p>",
          "trapZh": "過頂點 $O$ 的中線連到對邊中點 $M$，會形成底邊相等、高相同的兩個等面積三角形。"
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
          "trap": "Remember to include the remainder $+21$ when checking the constant term.",
          "promptZh": "多項式 $P(x) = 2x^3 - 5x^2 + ax + 9$ 除以 $x - 3$ 時，商式為 $2x^2 + bx + 4$，餘式為 $21$。求 $a$ 與 $b$ 的值。",
          "answerTextZh": "$a = 1, \\; b = 1$",
          "solutionZh": "<p>由除法原理 $P(x) = (x - 3)(2x^2 + bx + 4) + 21$：</p><p>展開右式 $= 2x^3 + (b - 6)x^2 + (4 - 3b)x + 9$。</p><p>比較係數：$b - 6 = -5 \\implies b = 1$，且 $a = 4 - 3(1) = 1$。</p>",
          "trapZh": "驗算常數項時別忘了把餘式 $+21$ 加進去。"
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
          "trap": "Remember $(\\sqrt{5} - \\sqrt{2})(\\sqrt{5} + \\sqrt{2}) = 5 - 2 = 3$, not $5 + 2$.",
          "promptZh": "將 $\\dfrac{6}{\\sqrt{5} - \\sqrt{2}} - \\sqrt{20} + \\sqrt{18}$ 化簡為 $p\\sqrt{5} + q\\sqrt{2}$ 的形式，並求 $p + q$ 的值。",
          "answerTextZh": "$5\\sqrt{2}$（故 $p = 0, q = 5$，$p + q = 5$）",
          "solutionZh": "<p>第一項有理化：$\\dfrac{6(\\sqrt{5} + \\sqrt{2})}{5 - 2} = 2\\sqrt{5} + 2\\sqrt{2}$。</p><p>化簡根式：$\\sqrt{20} = 2\\sqrt{5}$、$\\sqrt{18} = 3\\sqrt{2}$。</p><p>合併同類方根：$(2\\sqrt{5} + 2\\sqrt{2}) - 2\\sqrt{5} + 3\\sqrt{2} = 5\\sqrt{2}$，故 $p + q = 0 + 5 = 5$。</p>",
          "trapZh": "留意 $(\\sqrt{5} - \\sqrt{2})(\\sqrt{5} + \\sqrt{2}) = 5 - 2 = 3$，不是 $5 + 2$。"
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
          "trap": "A uniform border adds $2w$ (twice the path width) to both the length and the width.",
          "promptZh": "一座長方形花園長 $14\\text{ m}$、寬 $10\\text{ m}$。在花園外圍鋪設一條寬度均為 $w$ 公尺的碎石步道後，總面積（花園加步道）變為 $252\\text{ m}^2$。求步道寬度 $w$。",
          "answerTextZh": "$2\\text{ m}$",
          "solutionZh": "<p>外圍大長方形的長為 $(14 + 2w)$、寬為 $(10 + 2w)$：</p><p>$(14 + 2w)(10 + 2w) = 252 \\implies 4w^2 + 48w - 112 = 0 \\implies w^2 + 12w - 28 = 0$。</p><p>$(w + 14)(w - 2) = 0$。因為 $w > 0$，所以 $w = 2\\text{ m}$。</p>",
          "trapZh": "外圍一圈的步道會在長與寬的兩側各加上 $w$，所以長寬各增加 $2w$，不是 $1w$。"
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
          "trap": "Testing concrete values like $a = -5$ and $b = 2$ quickly eliminates the negative choices.",
          "promptZh": "設 $a$ 與 $b$ 為非零實數，滿足 $a < 0 < b$ 且 $|a| > |b|$。下列哪一個式子<strong>一定</strong>是正數？",
          "answerTextZh": "$b - a$",
          "solutionZh": "<p>因為 $b > 0$ 且 $a < 0$，所以 $b - a$ 是正數減負數，結果必為正數。</p><p>反之，$a + b < 0$（因 $|a| > |b|$）、$ab < 0$、$a - b < 0$。</p>",
          "trapZh": "代入具體數字如 $a = -5$、$b = 2$ 可以最快排除錯誤選項。"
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
          "trap": "The average round-trip speed is NOT $50\\text{ km/h}$ because more time is spent driving at the slower speed.",
          "promptZh": "Maya 從 P 城開車到 Q 城的平均時速為 $60\\text{ km/h}$，原路折返時的平均時速為 $40\\text{ km/h}$。若整趟來回總行車時間為 $5$ 小時，請問 P 城到 Q 城的單程距離是多少公里？",
          "answerTextZh": "$120$",
          "solutionZh": "<p>設單程距離為 $d$ 公里，則 $\\dfrac{d}{60} + \\dfrac{d}{40} = 5$。</p><p>同乘 $120$：$2d + 3d = 600 \\implies 5d = 600 \\implies d = 120\\text{ km}$。</p>",
          "trapZh": "來回平均速率不是 $\\frac{60+40}{2} = 50\\text{ km/h}$，因為較慢的那一趟花了比較多時間。"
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
          "trap": "Perpendicular slopes multiply to $-1$: the negative reciprocal of $\\frac{1}{2}$ is $-2$, not $-\\frac{1}{2}$.",
          "promptZh": "在直角坐標平面上，一直線通過 $(1, -2)$ 且垂直於直線 $2x - 4y = 12$。請問這條垂直線的 $y$ 軸截距點為何？",
          "answerTextZh": "$(0, 0)$",
          "solutionZh": "<p>將 $2x - 4y = 12$ 改寫為 $y = \\dfrac{1}{2}x - 3$，斜率為 $\\dfrac{1}{2}$。</p><p>垂直線斜率為負倒數 $m = -2$。代入 $(1, -2)$ 得 $y + 2 = -2(x - 1) \\implies y = -2x$，故 $y$ 截距為 $(0, 0)$。</p>",
          "trapZh": "兩垂直線斜率相乘為 $-1$：$\\frac{1}{2}$ 的負倒數是 $-2$，不是 $-\\frac{1}{2}$。"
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
          "trap": "To minimize $2x - y$, pair the smallest $2x$ with the LARGEST $y$.",
          "promptZh": "已知 $-3 \\le x \\le 2$ 且 $1 \\le y \\le 5$，則 $2x - y$ 的最大值與最小值相差多少？",
          "answerTextZh": "$14$",
          "solutionZh": "<p>由 $-6 \\le 2x \\le 4$ 與 $1 \\le y \\le 5$：$\\max(2x - y) = 4 - 1 = 3$，$\\min(2x - y) = -6 - 5 = -11$。</p><p>兩者相差 $3 - (-11) = 14$。</p>",
          "trapZh": "求 $2x - y$ 的最小值時，要拿最小的 $2x$ 減去「最大」的 $y$。"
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
          "trap": "Only compute the three pairs whose degrees sum to $2$, and watch negative signs.",
          "promptZh": "將 $(2x^2 - 3x + 4)(x^2 + 2x - 5)$ 展開後，$x^2$ 項的係數為何？",
          "answerTextZh": "$-12$",
          "solutionZh": "<p>只需挑選乘積為 $x^2$ 的三組項相加：$(2x^2)(-5) + (-3x)(2x) + (4)(x^2) = -10x^2 - 6x^2 + 4x^2 = -12x^2$。</p>",
          "trapZh": "不需全部 $9$ 項展開，只算次方和為 $2$ 的組合並注意正負號即可。"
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
          "trap": "Note why the problem states $N > 10$: otherwise $N = 3$ itself leaves remainder $3$!",
          "promptZh": "大於 $10$ 的正整數 $N$ 除以 $12$ 餘 $3$、除以 $15$ 餘 $3$、除以 $20$ 也餘 $3$，請問符合條件的最小 $N$ 為何？",
          "answerTextZh": "$63$",
          "solutionZh": "<p>$N - 3$ 同時為 $12$、$15$、$20$ 的公倍數。因為 $\\text{lcm}(12, 15, 20) = 60$ 且 $N > 10$，所以 $N - 3 = 60 \\implies N = 63$。</p>",
          "trapZh": "注意題目限制 $N > 10$，否則 $N = 3$ 也會滿足餘數皆為 $3$。"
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
          "trap": "Always answer the final question ($L - s = 6$), not just $L = 26$.",
          "promptZh": "某咖啡廳小杯咖啡每杯 $\\$3.50$，大杯咖啡每杯 $\\$5.00$。週一早上共賣出 $46$ 杯咖啡，總收入為 $\\$200.00$。請問大杯咖啡比小杯咖啡多賣了幾杯？",
          "answerTextZh": "$6$",
          "solutionZh": "<p>設小杯 $s$ 杯、大杯 $L$ 杯：$s + L = 46$ 且 $3.5s + 5L = 200$。</p><p>代入 $s = 46 - L$：$3.5(46 - L) + 5L = 200 \\implies 161 + 1.5L = 200 \\implies 1.5L = 39 \\implies L = 26$。</p><p>則 $s = 46 - 26 = 20$，大杯比小杯多 $26 - 20 = 6$ 杯。</p>",
          "trapZh": "記得回答題目問的差值 $L - s = 6$，不要只寫出 $L = 26$。"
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
          "trap": "Do not use the slant side $10$ as the height! Drop altitudes first to form right triangles.",
          "promptZh": "如圖所示，等腰梯形 $ABCD$ 中，$AB \\parallel DC$、$AB = 10$、$DC = 22$，且兩腰 $AD = BC = 10$。求梯形 $ABCD$ 的面積。",
          "answerTextZh": "$128$",
          "solutionZh": "<p>從 $A$、$B$ 作垂直線段交 $DC$ 於 $E$、$F$。由對稱性得 $DE = FC = \\dfrac{22 - 10}{2} = 6$。</p><p>在直角 $\\triangle ADE$ 中，高 $h = AE = \\sqrt{10^2 - 6^2} = 8$。</p><p>面積 $= \\dfrac{(10 + 22) \\times 8}{2} = 16 \\times 8 = 128$。</p>",
          "trapZh": "斜邊 $10$ 不是梯形的高，必須先作高形成直角三角形求出 $h = 8$。"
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
          "trap": "The base does NOT automatically slide out by the exact same distance in general—here $6$ and $8$ swap legs of the $6\\text{-}8\\text{-}10$ triangle!",
          "promptZh": "一支長 $10$ 英尺的梯子斜靠在垂直牆面上，梯腳距離牆壁 $6$ 英尺。若梯頂沿牆壁向下滑落 $2$ 英尺，請問梯腳會向外滑動幾英尺？",
          "answerTextZh": "$2$ 英尺",
          "solutionZh": "<p>原本梯頂高度 $h_1 = \\sqrt{10^2 - 6^2} = 8$ 英尺。</p><p>下滑 $2$ 英尺後，新高度 $h_2 = 8 - 2 = 6$ 英尺。</p><p>新梯腳距離 $d_2 = \\sqrt{10^2 - 6^2} = 8$ 英尺，故梯腳向外滑動 $8 - 6 = 2$ 英尺。</p>",
          "trapZh": "一般情況下梯腳滑出距離不會等於梯頂下滑距離；這題剛好是 $6\\text{-}8\\text{-}10$ 直角三角形的兩股互換。"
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
          "trap": "Remember the constant term of the quadratic is the entire expression $(2c - 1)$, so distribute $-4$ carefully.",
          "promptZh": "若一元二次方程式 $x^2 - 6x + (2c - 1) = 0$ <strong>恰有一個</strong>實數解（重根），則 $c$ 的值為何？",
          "answerTextZh": "$c = 5$",
          "solutionZh": "<p>恰有一實數解時，判別式 $\\Delta = b^2 - 4ac = 0$。</p><p>$(-6)^2 - 4(1)(2c - 1) = 0 \\implies 36 - 8c + 4 = 0 \\implies 40 = 8c \\implies c = 5$。</p><p>驗算：$x^2 - 6x + 9 = (x - 3)^2 = 0$。</p>",
          "trapZh": "常數項是整個括號 $(2c - 1)$，展開 $-4(2c - 1)$ 時要小心負負得正。"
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
          "trap": "Do not forget to square the coefficient $2$ in $(2 \\times 10^{-3})^2$, and subtract negative exponents carefully: $2 - (-2) = 4$.",
          "promptZh": "下列哪一個選項等於 $\\dfrac{(2 \\times 10^{-3})^2 \\cdot (3 \\times 10^8)}{6 \\times 10^{-2}}$？",
          "answerTextZh": "$2 \\times 10^4$",
          "solutionZh": "<p>先計算平方：$(2 \\times 10^{-3})^2 = 4 \\times 10^{-6}$。</p><p>分子：$(4 \\times 10^{-6})(3 \\times 10^8) = 12 \\times 10^2$。</p><p>除以 $6 \\times 10^{-2}$：$\\dfrac{12}{6} \\times 10^{2 - (-2)} = 2 \\times 10^4$。</p>",
          "trapZh": "$(2 \\times 10^{-3})^2$ 的係數 $2$ 也要平方變成 $4$，且負指數相減 $2 - (-2) = 4$。"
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
          "trap": "Recognize the telescoping pattern instead of trying to add 19 fractions by brute force.",
          "promptZh": "計算 $\\dfrac{1}{1 \\cdot 2} + \\dfrac{1}{2 \\cdot 3} + \\dfrac{1}{3 \\cdot 4} + \\dots + \\dfrac{1}{19 \\cdot 20}$ 的值。",
          "answerTextZh": "$\\dfrac{19}{20}$",
          "solutionZh": "<p>利用分項對消公式 $\\dfrac{1}{n(n+1)} = \\dfrac{1}{n} - \\dfrac{1}{n+1}$：</p><p>$\\left(1 - \\dfrac{1}{2}\\right) + \\left(\\dfrac{1}{2} - \\dfrac{1}{3}\\right) + \\dots + \\left(\\dfrac{1}{19} - \\dfrac{1}{20}\\right) = 1 - \\dfrac{1}{20} = \\dfrac{19}{20}$。</p>",
          "trapZh": "辨識出分項對消（telescoping）規律，不需硬通分相加。"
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
          "trap": "Do not combine $2:3$ and $4:5$ as $2:3:5$; you must equalize the shared term B first.",
          "promptZh": "在實驗室中，將溶液 A、B、C 混合，使 A 與 B 的比為 $2:3$，B 與 C 的比為 $4:5$。若混合液總體積為 $350\\text{ mL}$，請問其中含有多少毫升的溶液 B？",
          "answerTextZh": "$120$",
          "solutionZh": "<p>利用 $\\text{lcm}(3, 4) = 12$ 求連比：$A:B = 8:12$、$B:C = 12:15$，故 $A:B:C = 8:12:15$。</p><p>總份數 $= 8 + 12 + 15 = 35$，因此溶液 B 佔 $\\dfrac{12}{35} \\times 350 = 120\\text{ mL}$。</p>",
          "trapZh": "不能直接將 $2:3$ 與 $4:5$ 寫成 $2:3:5$，必須先將共同項 B 通分對齊。"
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
          "trap": "Verify that your answer does not create a second mode (like $17$ or $21$) and preserves the median.",
          "promptZh": "已知 $7$ 個數 $14, 9, 17, 11, 21, 14, x$ 具有唯一的眾數 $14$，且中位數也是 $14$。若這組數的平均數為 $15$，則 $x$ 的值為何？",
          "answerTextZh": "$19$",
          "solutionZh": "<p>$7$ 個數的平均數為 $15$，總和為 $7 \\times 15 = 105$。</p><p>已知六個數的和為 $14 + 9 + 17 + 11 + 21 + 14 = 86$，故 $x = 105 - 86 = 19$。</p><p>檢驗排序：$9, 11, 14, 14, 17, 19, 21$，眾數唯一為 $14$ 且中位數為 $14$。</p>",
          "trapZh": "最後要檢查填入 $x$ 後是否會出現第二個眾數，或改變中位數位置。"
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
          "trap": "Recognize $x^2 - 2xy + y^2$ as $(x - y)^2$ rather than solving for $x$ and $y$ separately.",
          "promptZh": "已知 $x^2 - y^2 = 36$ 且 $x + y = 9$，求 $x^2 - 2xy + y^2$ 的值。",
          "answerTextZh": "$16$",
          "solutionZh": "<p>因式分解 $x^2 - y^2 = (x + y)(x - y) = 36$。</p><p>因為 $x + y = 9$，所以 $9(x - y) = 36 \\implies x - y = 4$。</p><p>而 $x^2 - 2xy + y^2 = (x - y)^2 = 4^2 = 16$。</p>",
          "trapZh": "直接看出 $x^2 - 2xy + y^2 = (x - y)^2$，不需要個別解出 $x$ 和 $y$。"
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
          "trap": "Never add cumulative percentages! Subtract adjacent cumulative values to get a single interval's percentage.",
          "promptZh": "下方的累積相對次數折線圖記錄了 $50$ 位八年級學生的身高（公分）。求 (a) 身高在 $160\\text{ cm}$（含）以上且未滿 $170\\text{ cm}$ 的學生人數；(b) 身高低於 $160\\text{ cm}$ 的學生所佔百分比。",
          "answerTextZh": "(a) $19$ 位學生；(b) $46\\%$",
          "solutionZh": "<p>(a) $[160, 170)$ 區間的相對次數為 $84\\% - 46\\% = 38\\%$，人數 $= 0.38 \\times 50 = 19$ 人。</p><p>(b) 「低於 $160\\text{ cm}$」直接由圖上 $<160$ 的累積相對次數讀出：$46\\%$。</p>",
          "trapZh": "切勿把累積百分比直接相加！相鄰兩點相減才是單一組距的百分比。"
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
          "trap": "Watch signs when substituting $x = 6$ back into either equation.",
          "promptZh": "已知聯立方程式 $\\begin{cases} 5x + 3y = 39 \\\\ 2x - 3y = 3 \\end{cases}$，求 $x^2 - y^2$ 的值。",
          "answerTextZh": "$27$",
          "solutionZh": "<p>兩式相加消去 $y$：$7x = 42 \\implies x = 6$。</p><p>將 $x = 6$ 代入 $5(6) + 3y = 39 \\implies 3y = 9 \\implies y = 3$。</p><p>故 $x^2 - y^2 = 6^2 - 3^2 = 36 - 9 = 27$。</p>",
          "trapZh": "代回求 $y$ 時注意移項正負號。"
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
          "trap": "Remember the middle term of $\\left(x \\pm \\frac{1}{x}\\right)^2$ is $\\pm 2 \\cdot x \\cdot \\frac{1}{x} = \\pm 2$!",
          "promptZh": "已知 $x + \\dfrac{1}{x} = 5$，求 (a) $x^2 + \\dfrac{1}{x^2}$ 與 (b) $\\left(x - \\dfrac{1}{x}\\right)^2$ 的精確值。",
          "answerTextZh": "(a) $23$；(b) $21$",
          "solutionZh": "<p>(a) 將 $x + \\dfrac{1}{x} = 5$ 兩邊平方：$x^2 + 2 + \\dfrac{1}{x^2} = 25 \\implies x^2 + \\dfrac{1}{x^2} = 23$。</p><p>(b) 展開 $\\left(x - \\dfrac{1}{x}\\right)^2 = x^2 - 2 + \\dfrac{1}{x^2} = 23 - 2 = 21$。</p>",
          "trapZh": "別忘了 $\\left(x \\pm \\frac{1}{x}\\right)^2$ 展開時中間項為 $\\pm 2 \\cdot x \\cdot \\frac{1}{x} = \\pm 2$！"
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
          "trap": "Use the distance formula $\\sqrt{\\Delta x^2 + \\Delta y^2}$ for slanted sides rather than counting diagonal grid squares.",
          "promptZh": "在直角坐標平面上，三角形 $PQR$ 的三個頂點分別為 $P(-1, 2)$、$Q(5, 2)$、$R(2, 6)$。求 $\\triangle PQR$ 的周長。",
          "answerTextZh": "$16$",
          "solutionZh": "<p>$PQ$ 為水平線段，長度 $PQ = 5 - (-1) = 6$。</p><p>$PR = \\sqrt{(2 - (-1))^2 + (6 - 2)^2} = \\sqrt{3^2 + 4^2} = 5$。</p><p>$QR = \\sqrt{(5 - 2)^2 + (2 - 6)^2} = \\sqrt{3^2 + (-4)^2} = 5$。</p><p>周長 $= 6 + 5 + 5 = 16$。</p>",
          "trapZh": "斜邊必須用兩點距離公式 $\\sqrt{\\Delta x^2 + \\Delta y^2}$ 計算，不能用格子數直接估算。"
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
          "trap": "Consecutive ODD integers differ by $2$ ($n$ and $n+2$), not $1$!",
          "promptZh": "兩個連續正奇數的平方和為 $202$。請列出一元二次方程式並求出這兩個正奇數。",
          "answerTextZh": "$9$ 與 $11$",
          "solutionZh": "<p>設較小的正奇數為 $n$，則下一個奇數為 $n + 2$。</p><p>$n^2 + (n + 2)^2 = 202 \\implies 2n^2 + 4n + 4 = 202 \\implies n^2 + 2n - 99 = 0$。</p><p>因式分解：$(n + 11)(n - 9) = 0$。因為 $n > 0$，故 $n = 9$，兩數為 $9$ 與 $11$。</p>",
          "trapZh": "連續「奇數」之間相差 $2$（$n$ 與 $n+2$），不是相差 $1$！"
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
          "trap": "Each absolute value equation produces TWO values. Maximize $x - y$ by taking the largest $x$ and the most negative $y$.",
          "promptZh": "已知 $|2x - 5| = 9$ 且 $|y + 3| = 4$，請問 $x - y$ 的最大可能值為何？",
          "answerTextZh": "$14$",
          "solutionZh": "<p>由 $|2x - 5| = 9$ 得 $x = 7$ 或 $x = -2$，故 $\\max x = 7$。</p><p>由 $|y + 3| = 4$ 得 $y = 1$ 或 $y = -7$，故 $\\min y = -7$。</p><p>$x - y$ 最大值 $= (\\max x) - (\\min y) = 7 - (-7) = 14$。</p>",
          "trapZh": "每個絕對值方程式都有兩個解；要讓 $x - y$ 最大，必須選最大的 $x$ 減去最小的 $y$。"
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
          "trap": "Do not treat $\\$27 \\div 4$ as the movie price—subtract the two bills first to isolate the marginal cost per movie.",
          "promptZh": "某影音串流方案收取固定的每月基本費，加上每部租借電影的固定單價。Elena 在三月租了 $4$ 部電影共付 $\\$27$，在四月租了 $9$ 部電影共付 $\\$44.50$。若朋友 Liam 單月預算為 $\\$55$，他最多可以租借幾部電影？",
          "answerTextZh": "$12$",
          "solutionZh": "<p>每部電影單價 $= \\dfrac{44.50 - 27}{9 - 4} = \\dfrac{17.50}{5} = \\$3.50$。</p><p>每月基本費 $= 27 - 4(3.50) = \\$13$。</p><p>對 Liam 而言：$13 + 3.50m \\le 55 \\implies 3.50m \\le 42 \\implies m \\le 12$。</p>",
          "trapZh": "不能直接用 $\\$27 \\div 4$ 當作單價，因為總費用內含固定基本費；應先將兩次帳單相減求出每部邊際價格。"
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
          "trap": "Plot the two intercepts $(6,0)$ and $(0,-9)$ to see immediately which quadrant is missed.",
          "promptZh": "在直角坐標平面上，直線 $k$ 的方程式為 $3x - 2y = 18$。請問直線 $k$ <strong>不會</strong>通過哪一個象限？",
          "answerTextZh": "第二象限（Quadrant II）",
          "solutionZh": "<p>改寫為 $y = \\dfrac{3}{2}x - 9$：斜率為正（$+\\frac{3}{2}$），$y$ 截距為負（$-9$）。</p><p>兩軸交點為 $(6, 0)$ 與 $(0, -9)$，故直線經過第三、四、一象限，不通過第二象限（$x < 0, y > 0$）。</p>",
          "trapZh": "先找出兩軸交點 $(6,0)$ 與 $(0,-9)$ 並略畫草圖，就能立刻判斷不通過哪個象限。"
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
          "trap": "Flip BOTH inequality signs when dividing by $-2$, and note strict $<$ excludes $9$.",
          "promptZh": "共有多少個整數 $x$ 滿足複合不等式 $-5 < \\dfrac{3 - 2x}{3} \\le 3$？",
          "answerTextZh": "$12$",
          "solutionZh": "<p>三邊同乘 $3$：$-15 < 3 - 2x \\le 9$。同減 $3$：$-18 < -2x \\le 6$。</p><p>同除以 $-2$（兩個不等號都要轉向！）：$9 > x \\ge -3$，即 $-3 \\le x < 9$。</p><p>從 $-3$ 到 $8$ 的整數共有 $8 - (-3) + 1 = 12$ 個。</p>",
          "trapZh": "同除以負數 $-2$ 時兩側不等號都必須變號，且 $< 9$ 不包含 $9$。"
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
          "trap": "When subtracting $(x - 4)^2 = x^2 - 8x + 16$, distribute the negative sign to ALL three terms.",
          "promptZh": "一塊正方形磁磚的邊長為 $(3x + 2)$ 公分，從正中央挖去一個邊長為 $(x - 4)$ 公分（$x > 4$）的小正方形。下列哪個代數式代表剩餘部分的面積（平方公分）？",
          "answerTextZh": "$8x^2 + 20x - 12$",
          "solutionZh": "<p>剩餘面積 $= (3x + 2)^2 - (x - 4)^2 = (9x^2 + 12x + 4) - (x^2 - 8x + 16) = 8x^2 + 20x - 12$。</p>",
          "trapZh": "減去 $(x - 4)^2 = x^2 - 8x + 16$ 時，負號要分配到括號內的每一項。"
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
          "trap": "Note whether the initial $6:00\\text{ a.m.}$ departure is excluded.",
          "promptZh": "兩條捷運線皆於早上 $6:00$ 從中央車站發車。快車每 $18$ 分鐘發車一次，普通車每 $24$ 分鐘發車一次。請問在早上 $6:00$ 之後（不含 $6:00$ 本身），兩車<strong>第三次</strong>同時發車是幾點幾分？",
          "answerTextZh": "早上 $9:36$（$9:36\\text{ a.m.}$）",
          "solutionZh": "<p>兩車同時發車的週期為 $\\text{lcm}(18, 24) = 72$ 分鐘（$1$ 小時 $12$ 分）。</p><p>$6:00$ 之後的第三次同時發車為 $3 \\times 72 = 216$ 分鐘 $= 3$ 小時 $36$ 分之後，即早上 $9:36$。</p>",
          "trapZh": "留意題目說明「不含 $6:00$ 本身」，因此第三次是在 $3 \\times 72 = 216$ 分鐘後。"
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
          "trap": "Adding and subtracting symmetric equations directly gives $x + y$ and $x - y$ in two lines.",
          "promptZh": "已知聯立方程式 $\\begin{cases} 4x + 7y = 41 \\\\ 7x + 4y = 25 \\end{cases}$，求 $x + y$ 與 $x - y$ 的精確值。",
          "answerTextZh": "$x + y = 6, \\; x - y = -\\dfrac{16}{3}$",
          "solutionZh": "<p>兩式相加：$11x + 11y = 66 \\implies x + y = 6$。</p><p>第二式減第一式：$3x - 3y = -16 \\implies x - y = -\\dfrac{16}{3}$。</p>",
          "trapZh": "對稱型聯立方程式直接兩式相加與相減，兩步就能求出 $x + y$ 與 $x - y$。"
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
          "trap": "The exterior angle $128^\\circ$ is supplementary to $\\angle ACB$, not equal to $\\angle ACB$.",
          "promptZh": "在等腰三角形 $ABC$ 中，$AB = AC$，且頂點 $C$ 的外角為 $128^\\circ$。點 $D$ 在 $BC$ 上且 $AD$ 平分 $\\angle BAC$。求 (a) $\\angle BAC$ 與 (b) $\\angle ADC$ 的度數。",
          "answerTextZh": "(a) $76^\\circ$；(b) $90^\\circ$",
          "solutionZh": "<p>(a) 內角 $\\angle ACB = 180^\\circ - 128^\\circ = 52^\\circ$。因為 $AB = AC$，所以 $\\angle B = 52^\\circ$，故 $\\angle BAC = 180^\\circ - 2(52^\\circ) = 76^\\circ$。</p><p>(b) 在等腰三角形中，頂角平分線同時也是底邊的高，因此 $\\angle ADC = 90^\\circ$。</p>",
          "trapZh": "外角 $128^\\circ$ 與內角 $\\angle ACB$ 互補（相加 $180^\\circ$），並非等於 $\\angle ACB$。"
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
          "trap": "A 3D space diagonal uses all three dimensions: $\\sqrt{L^2 + W^2 + H^2}$, not just $\\sqrt{L^2 + W^2}$.",
          "promptZh": "一個長方體收納盒的長、寬、高分別為 $12\\text{ cm}$、$9\\text{ cm}$、$8\\text{ cm}$。請問能完全放進盒子內的細直硬棒最大長度是多少公分（從底部一角連到對角頂端）？",
          "answerTextZh": "$17\\text{ cm}$",
          "solutionZh": "<p>先求底面長方形的對角線：$d_{\\text{底}} = \\sqrt{12^2 + 9^2} = \\sqrt{225} = 15\\text{ cm}$。</p><p>再與高 $8\\text{ cm}$ 構成直角三角形求立體對角線：$d_{\\text{空間}} = \\sqrt{15^2 + 8^2} = \\sqrt{289} = 17\\text{ cm}$。</p>",
          "trapZh": "長方體的空間對角線要用到全部三個維度 $\\sqrt{L^2 + W^2 + H^2}$，不是只算底面 $\\sqrt{L^2 + W^2}$。"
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
          "trap": "Don't forget the negative root $-4$ when taking the square root of $16$!",
          "promptZh": "解方程式 $(2x - 3)^2 - 16 = 0$，並求所有解的和。",
          "answerTextZh": "解為 $x = \\dfrac{7}{2}$ 與 $x = -\\dfrac{1}{2}$；解的和 $= 3$",
          "solutionZh": "<p>$(2x - 3)^2 = 16 \\implies 2x - 3 = \\pm 4$。</p><p>情況 1：$2x - 3 = 4 \\implies x = \\dfrac{7}{2}$。情況 2：$2x - 3 = -4 \\implies x = -\\dfrac{1}{2}$。</p><p>兩解之和 $= \\dfrac{7}{2} + \\left(-\\dfrac{1}{2}\\right) = 3$。</p>",
          "trapZh": "開根號時別漏掉負根 $-4$！"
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
          "trap": "Convert numbers like $16$ and $27$ to the smallest shared base ($4$ or $2$, and $3$) before equating exponents.",
          "promptZh": "已知 $4^x = 16^{x - 3}$ 且 $3^{y + 2} = 27^2$，則 $x + y$ 的值為何？",
          "answerTextZh": "$10$",
          "solutionZh": "<p>將兩邊化為相同底數：</p><p>$4^x = (4^2)^{x - 3} = 4^{2x - 6} \\implies x = 2x - 6 \\implies x = 6$。</p><p>$3^{y + 2} = (3^3)^2 = 3^6 \\implies y + 2 = 6 \\implies y = 4$。</p><p>故 $x + y = 6 + 4 = 10$。</p>",
          "trapZh": "先把 $16$ 與 $27$ 換成共同底數（$4$ 與 $3$），再比較指數。"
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
          "trap": "Watch the double negative $-\\frac{3}{4} \\cdot (-\\frac{22}{9}) = +\\frac{11}{6}$!",
          "promptZh": "計算 $\\left(-\\dfrac{5}{6}\\right) \\div \\left(-\\dfrac{15}{8}\\right) - \\dfrac{3}{4} \\cdot \\left(\\dfrac{2}{9} - \\dfrac{8}{3}\\right)$。",
          "answerTextZh": "$\\dfrac{41}{18}$",
          "solutionZh": "<p>第一項：$\\left(-\\dfrac{5}{6}\\right) \\cdot \\left(-\\dfrac{8}{15}\\right) = \\dfrac{4}{9}$。</p><p>第二項：$-\\dfrac{3}{4} \\cdot \\left(\\dfrac{2 - 24}{9}\\right) = -\\dfrac{3}{4} \\cdot \\left(-\\dfrac{22}{9}\\right) = +\\dfrac{11}{6}$。</p><p>相加：$\\dfrac{4}{9} + \\dfrac{11}{6} = \\dfrac{8 + 33}{18} = \\dfrac{41}{18}$。</p>",
          "trapZh": "注意負負得正：$-\\frac{3}{4} \\cdot (-\\frac{22}{9}) = +\\frac{11}{6}$！"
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
          "trap": "Never multiply blueprint area ($96\\text{ cm}^2$) by $250$; area scales by $250^2 = 62{,}500$!",
          "promptZh": "在比例尺為 $1 : 250$ 的設計圖上，一個長方形廣場的尺寸為 $12\\text{ cm} \\times 8\\text{ cm}$。請問該廣場的<strong>實際面積</strong>是多少平方公尺？",
          "answerTextZh": "$600\\text{ m}^2$",
          "solutionZh": "<p>將圖上長寬換算成實際公尺數（$1\\text{ m} = 100\\text{ cm}$）：</p><p>實際長 $= 12 \\times 250\\text{ cm} = 3000\\text{ cm} = 30\\text{ m}$。</p><p>實際寬 $= 8 \\times 250\\text{ cm} = 2000\\text{ cm} = 20\\text{ m}$。</p><p>實際面積 $= 30 \\times 20 = 600\\text{ m}^2$。</p>",
          "trapZh": "不要拿圖上面積（$96\\text{ cm}^2$）直接乘 $250$；面積倍率是長度倍率的平方 $250^2 = 62{,}500$！"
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
          "trap": "Removing a high outlier always pulls the mean down, whereas the median only moves if the middle position crosses between distinct values.",
          "promptZh": "老師記錄了 $15$ 位學生暑假閱讀的書籍數量：$5$ 人讀了 $2$ 本、$4$ 人讀了 $3$ 本、$3$ 人讀了 $5$ 本、$2$ 人讀了 $6$ 本、$1$ 人讀了 $14$ 本。若將離群值（$14$ 本）移除，下列哪一個敘述正確？",
          "answerTextZh": "平均數變小，中位數不變",
          "solutionZh": "<p>原本 $15$ 筆資料排序：第 1–5 為 $2$，第 6–9 為 $3$，第 10–12 為 $5$，第 13–14 為 $6$，第 15 為 $14$。</p><p>原本中位數為第 $8$ 筆 $= 3$。移除 $14$ 後剩 $14$ 筆，新中位數為第 $7$ 與第 $8$ 筆的平均 $= \\dfrac{3 + 3}{2} = 3$（不變）。</p><p>因為 $14$ 遠高於原本平均數（$4.2$），移除後平均數會變小（降為 $3.5$）。</p>",
          "trapZh": "移除過高的離群值必定拉低平均數，而中位數只有在中位位置跨到不同數值時才會改變。"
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
          "trap": "Choice D is only partially factored; always factor out the GCF and continue until every factor is prime.",
          "promptZh": "將多項式 $2x^3 - 8x^2 - 10x$ 完全因式分解。",
          "answerTextZh": "$2x(x - 5)(x + 1)$",
          "solutionZh": "<p>先提出公因式 $2x$：$2x(x^2 - 4x - 5)$。</p><p>再對二次三項式因式分解：$x^2 - 4x - 5 = (x - 5)(x + 1)$。</p><p>完全因式分解為 $2x(x - 5)(x + 1)$。</p>",
          "trapZh": "只提出公因式 $2$ 並不算分解完成，必須分解到每個因式都無法再拆為止。"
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
          "trap": "Cumulative frequency sums all intervals up to the cutoff ($30$ min), not just the single $20\\text{–}30$ interval.",
          "promptZh": "某診所統計 $80$ 位病患的候診時間（分鐘）：$0\\text{–}10$ 分（$16$ 人）、$10\\text{–}20$ 分（$28$ 人）、$20\\text{–}30$ 分（$24$ 人）、$30\\text{–}40$ 分（$12$ 人）。求 (a) 候診時間未滿 $30$ 分鐘的<strong>累積次數</strong>；(b) $10\\text{–}20$ 分鐘這一組的<strong>相對次數</strong>（百分比）。",
          "answerTextZh": "(a) $68$ 人；(b) $35\\%$",
          "solutionZh": "<p>(a) 未滿 $30$ 分鐘包含 $0\\text{–}10$、$10\\text{–}20$ 與 $20\\text{–}30$ 三組：$16 + 28 + 24 = 68$ 人。</p><p>(b) $10\\text{–}20$ 分鐘組的相對次數 $= \\dfrac{28}{80} \\times 100\\% = 35\\%$。</p>",
          "trapZh": "累積次數是將該門檻以前的所有組別人數加總，而非只看 $20\\text{–}30$ 單一組。"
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
          "trap": "Because $m < 0$, the line slopes downward from $(0, 6)$ to $(4, 0)$ in Quadrant I.",
          "promptZh": "在直角坐標平面上，直線 $\\ell$ 的方程式為 $y = mx + 6$，其中 $m < 0$。已知直線 $\\ell$ 與正 $x$ 軸、正 $y$ 軸所圍成的三角形面積為 $12$ 平方單位，求 $m$ 的值。",
          "answerTextZh": "$m = -\\dfrac{3}{2}$",
          "solutionZh": "<p>$y$ 軸截距為 $(0, 6)$，所以直角三角形的鉛直股長為 $6$。</p><p>設 $x$ 軸截距為 $(a, 0)$（$a > 0$）。面積 $= \\dfrac{1}{2}(a)(6) = 12 \\implies 3a = 12 \\implies a = 4$。</p><p>直線 $\\ell$ 通過 $(0, 6)$ 與 $(4, 0)$，因此斜率 $m = \\dfrac{0 - 6}{4 - 0} = -\\dfrac{3}{2}$。</p>",
          "trapZh": "因為 $m < 0$，直線由 $(0, 6)$ 往右下通過 $(4, 0)$ 並經過第一象限。"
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
          "trap": "Notice $(a - 1)(a + 1) = a^2 - 1$, and distribute the minus sign so $-(-1) = +1$!",
          "promptZh": "利用乘法公式（請勿直接硬乘）計算 $2026^2 - 2025 \\times 2027$ 與 $(99.5)^2$。",
          "answerTextZh": "$1$ 與 $9900.25$",
          "solutionZh": "<p>第一式：$2026^2 - (2026 - 1)(2026 + 1) = 2026^2 - (2026^2 - 1) = 1$。</p><p>第二式：$(100 - 0.5)^2 = 100^2 - 2(100)(0.5) + (0.5)^2 = 10000 - 100 + 0.25 = 9900.25$。</p>",
          "trapZh": "注意 $(a - 1)(a + 1) = a^2 - 1$，去括號時 $-(-1) = +1$！"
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
          "trap": "Factors pulled outside a square root must be perfect squares ($100$, $400$): $\\sqrt{0.03} = \\sqrt{3/100}$, NOT $\\sqrt{30}/100$.",
          "promptZh": "已知 $\\sqrt{3} \\approx 1.732$ 且 $\\sqrt{30} \\approx 5.477$，求 $\\sqrt{1200} - \\sqrt{0.03}$ 的近似值，並四捨五入至小數點後第三位。",
          "answerTextZh": "$34.467$",
          "solutionZh": "<p>將兩根式改寫為 $\\sqrt{3}$ 或 $\\sqrt{30}$ 的形式：</p><p>$\\sqrt{1200} = \\sqrt{400 \\times 3} = 20\\sqrt{3} \\approx 20(1.732) = 34.640$。</p><p>$\\sqrt{0.03} = \\sqrt{\\dfrac{3}{100}} = \\dfrac{\\sqrt{3}}{10} \\approx \\dfrac{1.732}{10} = 0.1732$。</p><p>相減得 $34.640 - 0.1732 = 34.4668 \\approx 34.467$。</p>",
          "trapZh": "提出根號外的因數必須是完全平方數（$100$、$400$），因此 $\\sqrt{0.03} = \\sqrt{3/100}$，不是 $\\sqrt{30}/100$。"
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
          "trap": "Check ALL factor pairs of $24$: $(1,24), (2,12), (3,8), (4,6)$, and remember $a$ and $b$ have opposite signs.",
          "promptZh": "若 $x^2 + kx - 24$ 可因式分解為 $(x + a)(x + b)$，其中 $a$ 與 $b$ 皆為整數，請列出所有可能的<strong>正數</strong> $k$ 值。",
          "answerTextZh": "$2, \\; 5, \\; 10, \\; 23$",
          "solutionZh": "<p>尋找整數對 $(a, b)$ 滿足 $a \\cdot b = -24$ 且 $k = a + b > 0$。</p><p>因為 $k > 0$，絕對值較大的因數必須為正：</p><p>$(6, -4) \\to k = 2$；$(8, -3) \\to k = 5$；$(12, -2) \\to k = 10$；$(24, -1) \\to k = 23$。</p>",
          "trapZh": "務必檢查 $24$ 的所有正因數對：$(1,24), (2,12), (3,8), (4,6)$，且兩數異號。"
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
          "trap": "$-2^4 = -16$ (exponent applies before the minus sign), whereas $(-2)^4 = +16$.",
          "promptZh": "計算 $-2^4 - (-3)^3 + |5 - 12| \\cdot (-2)$。",
          "answerTextZh": "$-3$",
          "solutionZh": "<p>逐項計算：$-2^4 = -(16) = -16$、$(-3)^3 = -27$、$|5 - 12| \\cdot (-2) = 7 \\cdot (-2) = -14$。</p><p>合併：$-16 - (-27) + (-14) = -16 + 27 - 14 = -3$。</p>",
          "trapZh": "$-2^4 = -16$（次方先算才加負號），與 $(-2)^4 = +16$ 不同。"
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
          "trap": "If $a = 2$ AND $b = -8$, both sides are identical ($6x - 8 = 6x - 8$), giving infinitely many solutions instead of no solution!",
          "promptZh": "若一元一次方程式 $4(x - 2) + ax = 6x + b$ 對 $x$ 而言<strong>無解</strong>，則常數 $a$ 與 $b$ 必須滿足下列哪一項條件？",
          "answerTextZh": "$a = 2$ 且 $b \\ne -8$",
          "solutionZh": "<p>展開左式：$(4 + a)x - 8 = 6x + b$。</p><p>方程式無解代表兩邊 $x$ 的係數相等（$4 + a = 6 \\implies a = 2$），且常數項不相等（$b \\ne -8$）。</p>",
          "trapZh": "若 $a = 2$ 且同時 $b = -8$，兩邊完全相同（$6x - 8 = 6x - 8$），會變成無限多組解而非無解！"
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
          "trap": "Collinear points always share the exact same slope between any pair of points.",
          "promptZh": "在直角坐標平面上，三點 $A(-3, 2)$、$B(1, 5)$、$C(5, k)$ 共線（落在同一條直線上）。求 $k$ 的值。",
          "answerTextZh": "$8$",
          "solutionZh": "<p>線段 $AB$ 的斜率 $= \\dfrac{5 - 2}{1 - (-3)} = \\dfrac{3}{4}$。</p><p>因為三點共線，$BC$ 斜率相同：$\\dfrac{k - 5}{5 - 1} = \\dfrac{3}{4} \\implies \\dfrac{k - 5}{4} = \\dfrac{3}{4} \\implies k = 8$。</p>",
          "trapZh": "共線的點任取兩點算出來的斜率都相等。"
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
          "trap": "Don't forget to include the worker's own weight ($72\\text{ kg}$) in the total load.",
          "promptZh": "一部電梯的最大載重限制為 $1{,}000\\text{ kg}$。一名體重 $72\\text{ kg}$ 的送貨員正將每箱 $28\\text{ kg}$ 的相同紙箱搬進電梯中。下列哪一個不等式代表他與紙箱一起搭乘時可載運的箱數 $b$？",
          "answerTextZh": "$28b + 72 \\le 1000$",
          "solutionZh": "<p>總重量為 $28b + 72$，必須不超過上限 $1{,}000\\text{ kg}$，故為 $28b + 72 \\le 1000$。</p>",
          "trapZh": "別忘了把送貨員自己的體重 $72\\text{ kg}$ 計入總載重。"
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
          "trap": "Align missing terms ($0x$ in $x^2 + 0x + 1$) carefully when subtracting during polynomial long division.",
          "promptZh": "多項式 $2x^3 - 3x^2 + 5x - 7$ 除以 $x^2 + 1$ 的餘式為何？",
          "answerTextZh": "$3x - 4$",
          "solutionZh": "<p>使用多項式長除法：</p><p>$2x(x^2 + 1) = 2x^3 + 2x$，相減得 $-3x^2 + 3x - 7$。</p><p>接著 $-3(x^2 + 1) = -3x^2 - 3$，相減得 $(-3x^2 + 3x - 7) - (-3x^2 - 3) = 3x - 4$。</p>",
          "trapZh": "長除法時記得將缺項補零（$x^2 + 0x + 1$）對齊，避免減錯位。"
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
          "trap": "Remember to add $1$ to each exponent (to allow exponent $0$) when counting factors!",
          "promptZh": "$360$ 共有幾個正因數？其中又有幾個是<strong>偶數</strong>？",
          "answerTextZh": "共 $24$ 個正因數；其中 $18$ 個為偶數",
          "solutionZh": "<p>質因數分解：$360 = 2^3 \\cdot 3^2 \\cdot 5^1$。</p><p>正因數總數 $= (3 + 1)(2 + 1)(1 + 1) = 4 \\times 3 \\times 2 = 24$ 個。</p><p>奇因數只能由 $3^2 \\cdot 5^1$ 組成，共 $(2 + 1)(1 + 1) = 6$ 個，因此偶因數共有 $24 - 6 = 18$ 個。</p>",
          "trapZh": "計算正因數個數時，每個質因數的次方都要 $+1$（代表可以取 $0$ 次方）。"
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
          "trap": "An intersection point satisfies BOTH equations simultaneously—plug it right in!",
          "promptZh": "兩條直線 $2x + ay = 10$ 與 $bx - 3y = -1$ 相交於點 $(2, 2)$。求 $a$ 與 $b$ 的值。",
          "answerTextZh": "$a = 3, \\; b = \\dfrac{5}{2}$",
          "solutionZh": "<p>交點 $(2, 2)$ 同時滿足兩條直線方程式，直接代入 $x = 2, y = 2$：</p><p>$2(2) + a(2) = 10 \\implies 2a = 6 \\implies a = 3$。</p><p>$b(2) - 3(2) = -1 \\implies 2b = 5 \\implies b = \\dfrac{5}{2}$。</p>",
          "trapZh": "交點坐標一定同時滿足兩個聯立方程式，直接代入即可！"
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
          "trap": "Split an equilateral triangle with an altitude to get a $30^\\circ\\text{-}60^\\circ\\text{-}90^\\circ$ right triangle with legs $3$ and $3\\sqrt{3}$.",
          "promptZh": "一個正六邊形的邊長為 $6$。(a) 正六邊形的每個內角是幾度？(b) 將它分割成 $6$ 個全等的正三角形，求此正六邊形的精確面積（可用 $\\sqrt{3}$ 表示）。",
          "answerTextZh": "(a) $120^\\circ$；(b) $54\\sqrt{3}$",
          "solutionZh": "<p>(a) 每個內角 $= \\dfrac{(6 - 2) \\times 180^\\circ}{6} = 120^\\circ$。</p><p>(b) 每個邊長為 $6$ 的正三角形，高為 $h = \\sqrt{6^2 - 3^2} = 3\\sqrt{3}$，面積為 $\\dfrac{1}{2}(6)(3\\sqrt{3}) = 9\\sqrt{3}$。</p><p>正六邊形總面積 $= 6 \\times 9\\sqrt{3} = 54\\sqrt{3}$。</p>",
          "trapZh": "作正三角形的高會形成 $30^\\circ\\text{-}60^\\circ\\text{-}90^\\circ$ 直角三角形，兩股為 $3$ 與 $3\\sqrt{3}$。"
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
          "trap": "Use the Converse of the Pythagorean Theorem ($a^2 + b^2 = c^2$) rather than assuming the angle looks like $90^\\circ$.",
          "promptZh": "在長方形 $ABCD$ 中，$AB = 6$、$BC = 11$。點 $E$ 在邊 $BC$ 上且 $BE = 3$，點 $F$ 在邊 $CD$ 上且 $CF = 4$。請問 $\\triangle AEF$ 是否為直角三角形？請利用邊長說明理由。",
          "answerTextZh": "是，$\\triangle AEF$ 為直角三角形且 $\\angle AEF = 90^\\circ$（$AE^2 + EF^2 = 45 + 80 = 125 = AF^2$）",
          "solutionZh": "<p>利用三個角落的直角三角形求出三邊平方：</p><p>$AE^2 = AB^2 + BE^2 = 6^2 + 3^2 = 36 + 9 = 45$。</p><p>$EF^2 = EC^2 + CF^2 = (11 - 3)^2 + 4^2 = 8^2 + 4^2 = 64 + 16 = 80$。</p><p>$AF^2 = AD^2 + DF^2 = 11^2 + (6 - 4)^2 = 121 + 4 = 125$。</p><p>因為 $AE^2 + EF^2 = 45 + 80 = 125 = AF^2$，由畢氏定理的逆定理可知 $\\triangle AEF$ 是直角三角形且 $\\angle AEF = 90^\\circ$。</p>",
          "trapZh": "必須用畢氏逆定理驗證 $a^2 + b^2 = c^2$，不能只靠圖形目測。"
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
          "trap": "Remember to add $16$ to BOTH sides of the equation when completing the square.",
          "promptZh": "請使用<strong>配方法</strong>解一元二次方程式 $x^2 - 8x + 11 = 0$，並將答案寫成最簡根式 $p \\pm \\sqrt{q}$。",
          "answerTextZh": "$4 \\pm \\sqrt{5}$",
          "solutionZh": "<p>移項得 $x^2 - 8x = -11$。</p><p>兩邊同加 $\\left(\\dfrac{-8}{2}\\right)^2 = 16$：$x^2 - 8x + 16 = -11 + 16 \\implies (x - 4)^2 = 5$。</p><p>兩邊開平方：$x - 4 = \\pm\\sqrt{5} \\implies x = 4 \\pm \\sqrt{5}$。</p>",
          "trapZh": "配方時等號兩邊都要同時加上 $16$！"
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
          "trap": "Divide the exponent by the cycle length $4$ and use the remainder ($2$), not the whole exponent.",
          "promptZh": "求 $3^{2026} + 7^{2026}$ 的個位數字為何？",
          "answerTextZh": "$8$",
          "solutionZh": "<p>$3$ 的次方個位數以 $4$ 為週期循環：$3^1\\to 3,\\; 3^2\\to 9,\\; 3^3\\to 7,\\; 3^4\\to 1$。</p><p>因為 $2026 = 4(506) + 2$，所以 $3^{2026}$ 個位數為 $9$。</p><p>$7$ 的次方同樣以 $4$ 為週期：$7^1\\to 7,\\; 7^2\\to 9,\\; 7^3\\to 3,\\; 7^4\\to 1$，故 $7^{2026}$ 個位數也是 $9$。</p><p>相加 $9 + 9 = 18$，個位數字為 $8$。</p>",
          "trapZh": "將指數除以週期 $4$ 取餘數（餘 $2$），不要直接拿整個指數來算。"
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
          "trap": "Do not average $6$ and $9$ hours! Add their RATES ($1/6 + 1/9$) and multiply by remaining fraction $2/3$.",
          "promptZh": "A 水管單獨注滿一座泳池需 $6$ 小時，B 水管單獨注滿需 $9$ 小時。若 A 水管先單獨注水 $2$ 小時，之後再打開 B 水管讓兩管同時注水直到滿池，請問兩管同時注水還需要幾小時？",
          "answerTextZh": "$2.4$",
          "solutionZh": "<p>前 $2$ 小時 A 水管完成了 $\\dfrac{2}{6} = \\dfrac{1}{3}$，剩下 $\\dfrac{2}{3}$ 池待注滿。</p><p>兩管合開速率 $= \\dfrac{1}{6} + \\dfrac{1}{9} = \\dfrac{5}{18}$ 池/小時。</p><p>剩餘時間 $= \\dfrac{2/3}{5/18} = \\dfrac{2}{3} \\times \\dfrac{18}{5} = \\dfrac{12}{5} = 2.4$ 小時。</p>",
          "trapZh": "不能把 $6$ 與 $9$ 小時直接平均！必須將兩管的「工作效率」相加（$1/6 + 1/9$）。"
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
          "trap": "Adding pure salt does NOT change the mass of water ($170\\text{ g}$), only the salt and total mass!",
          "promptZh": "某食鹽水溶液中鹽與水的質量比為 $3:17$。現有 $200\\text{ g}$ 此食鹽水，需再加入多少公克的純鹽，才能使鹽與水的新比例變為 $1:4$？",
          "answerTextZh": "$12.5$",
          "solutionZh": "<p>在 $200\\text{ g}$、比例 $3:17$（共 $20$ 份）的溶液中，鹽有 $\\dfrac{3}{20}(200) = 30\\text{ g}$，水有 $170\\text{ g}$。</p><p>加入 $s$ 克純鹽後，水的質量仍為 $170\\text{ g}$：$\\dfrac{30 + s}{170} = \\dfrac{1}{4}$。</p><p>$4(30 + s) = 170 \\implies 120 + 4s = 170 \\implies 4s = 50 \\implies s = 12.5\\text{ g}$。</p>",
          "trapZh": "加入純鹽只會增加鹽和總重量，水的重量（$170\\text{ g}$）保持不變！"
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
          "trap": "Remember the integers must be DISTINCT and POSITIVE, so the smallest allowed values are $1, 2$ and $d = 13$ (not $0, 0, 12$).",
          "promptZh": "一組 $5$ 個<strong>相異正整數</strong>的中位數為 $12$，平均數為 $14$。請問這組數中最大整數的最大可能值為何？",
          "answerTextZh": "$42$",
          "solutionZh": "<p>$5$ 個數的總和 $= 5 \\times 14 = 70$。</p><p>設排序為 $a < b < 12 < d < e$。要讓最大的 $e$ 盡可能大，其餘四個相異正整數必須盡可能小：$a = 1, b = 2, c = 12, d = 13$。</p><p>因此 $e = 70 - (1 + 2 + 12 + 13) = 70 - 28 = 42$。</p>",
          "trapZh": "留意「相異」且「正整數」兩個限制，因此最小值只能取 $1, 2$，且 $d$ 最小只能取 $13$。"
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
          "trap": "Choice A is NOT completely factored—always continue factoring differences of squares like $x^2 - 4$ and $x^2 - 9$.",
          "promptZh": "將 $x^4 - 13x^2 + 36$ 完全因式分解。",
          "answerTextZh": "$(x - 2)(x + 2)(x - 3)(x + 3)$",
          "solutionZh": "<p>將 $x^2$ 視為一個整體：$x^4 - 13x^2 + 36 = (x^2 - 4)(x^2 - 9)$。</p><p>再利用平方差公式繼續分解：$(x - 2)(x + 2)(x - 3)(x + 3)$。</p>",
          "trapZh": "$(x^2 - 4)(x^2 - 9)$ 尚未分解完全，必須再拆出平方差。"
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
          "trap": "Weight each class midpoint by its frequency—do NOT just average the four midpoints $(15+45+75+105)/4$.",
          "promptZh": "下表記錄了 $25$ 位學生每日使用螢幕的時間（分鐘）：$0\\text{–}30$（$3$ 人）、$30\\text{–}60$（$7$ 人）、$60\\text{–}90$（$9$ 人）、$90\\text{–}120$（$6$ 人）。請以組中點（$15, 45, 75, 105$）估算每日螢幕時間的<strong>平均數</strong>，並求使用時間達 $60$ 分鐘（含）以上者的<strong>相對次數</strong>。",
          "answerTextZh": "估計平均數 $= 66.6$ 分鐘；$\\ge 60$ 分鐘之相對次數 $= 60\\%$",
          "solutionZh": "<p>總人數 $= 3 + 7 + 9 + 6 = 25$ 人。</p><p>加權總和 $= 3(15) + 7(45) + 9(75) + 6(105) = 45 + 315 + 675 + 630 = 1665$。</p><p>估計平均數 $= \\dfrac{1665}{25} = 66.6$ 分鐘。</p><p>$\\ge 60$ 分鐘人數 $= 9 + 6 = 15$ 人，相對次數 $= \\dfrac{15}{25} \\times 100\\% = 60\\%$。</p>",
          "trapZh": "估算分組平均數時，每個組中點必須乘以該組人數加權，不能只將四個組中點直接平均。"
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
          "trap": "To minimize the higher-paying sessions, fill all remaining slots up to the $14$-session cap with lower-paying sessions.",
          "promptZh": "一位家教老師平日每堂課收費 $\\$45$，週末每堂課收費 $\\$60$。她一週最多排課 $14$ 堂，且希望一週總收入至少達到 $\\$720$。請問她一週<strong>最少</strong>需要排幾堂週末課程？",
          "answerTextZh": "$6$ 堂週末課程",
          "solutionZh": "<p>設週末排 $w$ 堂、平日排 $d$ 堂。要讓較高薪的 $w$ 最少，就先把總堂數排滿 $14$ 堂，即 $d = 14 - w$。</p><p>收入不等式：$60w + 45(14 - w) \\ge 720 \\implies 15w + 630 \\ge 720 \\implies 15w \\ge 90 \\implies w \\ge 6$。</p><p>驗算：$6$ 堂週末（$\\$360$）$+ 8$ 堂平日（$\\$360$）$= \\$720$。</p>",
          "trapZh": "要壓低高薪時段的堂數，必須把剩餘時段盡可能用低薪時段填滿至上限 $14$ 堂。"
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
          "trap": "Reflecting across a line $y = k$ keeps the $x$-coordinate unchanged and preserves vertical distance to $y = k$.",
          "promptZh": "在坐標平面上，正方形 $ABCD$ 的頂點為 $A(1, 2)$、$B(5, 2)$、$C(5, 6)$、$D(1, 6)$。(a) 求頂點 $C$ 對稱於 $y$ 軸的像點坐標。(b) 求頂點 $B$ 對稱於水平線 $y = 4$ 的像點坐標。",
          "answerTextZh": "(a) $(-5, 6)$；(b) $(5, 6)$",
          "solutionZh": "<p>(a) 對稱於 $y$ 軸時，$x$ 坐標變號、$y$ 不變：$C(5, 6) \\to (-5, 6)$。</p><p>(b) 水平線 $y = 4$ 在 $B(5, 2)$ 上方 $2$ 單位處，對稱過去在 $y = 4 + 2 = 6$，故 $B' = (5, 6)$。</p>",
          "trapZh": "對稱於水平線 $y = k$ 時，$x$ 坐標保持不變，僅垂直距離對稱翻轉。"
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
          "trap": "Always halve the diagonals ($6$ and $8$) before applying the Pythagorean theorem!",
          "promptZh": "已知一個菱形的兩條對角線長度分別為 $12\\text{ cm}$ 與 $16\\text{ cm}$，求此菱形的周長。",
          "answerTextZh": "$40\\text{ cm}$",
          "solutionZh": "<p>菱形的兩條對角線互相垂直平分。</p><p>四個全等直角三角形的兩股長分別為 $\\dfrac{12}{2} = 6\\text{ cm}$ 與 $\\dfrac{16}{2} = 8\\text{ cm}$。</p><p>菱形邊長 $= \\sqrt{6^2 + 8^2} = 10\\text{ cm}$，周長 $= 4 \\times 10 = 40\\text{ cm}$。</p>",
          "trapZh": "使用畢氏定理前，務必先把對角線長度各除以 $2$（變成 $6$ 與 $8$）！"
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
          "trap": "Trying to plug $\\frac{7 \\pm \\sqrt{29}}{2}$ into squares invites arithmetic errors; Vieta's identity solves it in 2 steps!",
          "promptZh": "設 $r_1$ 與 $r_2$ 為方程式 $x^2 - 7x + 5 = 0$ 的兩個解。請不個別解出 $r_1$ 與 $r_2$，直接求 $r_1^2 + r_2^2$ 的值。",
          "answerTextZh": "$39$",
          "solutionZh": "<p>由根與係數關係（韋達定理）：$r_1 + r_2 = 7$ 且 $r_1 r_2 = 5$。</p><p>利用乘法公式：$r_1^2 + r_2^2 = (r_1 + r_2)^2 - 2r_1 r_2 = 7^2 - 2(5) = 49 - 10 = 39$。</p>",
          "trapZh": "直接代入公式解 $\\frac{7 \\pm \\sqrt{29}}{2}$ 平方容易算錯，利用根與係數關係兩步就能完成！"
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
          "trap": "Do not divide $24$ by $3$ ($1:3$ has $1+3=4$ total parts, not $3$!).",
          "promptZh": "在數線上，點 $A$ 在 $-9$、點 $B$ 在 $15$。點 $C$ 在線段 $AB$ 上且滿足長度比 $AC : CB = 1 : 3$。請問點 $C$ 所代表的坐標為何？",
          "answerTextZh": "$-3$",
          "solutionZh": "<p>線段總長 $AB = 15 - (-9) = 24$。</p><p>因為 $AC : CB = 1 : 3$，所以 $AC$ 佔全長的 $\\dfrac{1}{1+3} = \\dfrac{1}{4}$，即 $AC = 6$。</p><p>從 $A(-9)$ 向右移動 $6$ 單位得 $C = -9 + 6 = -3$。</p>",
          "trapZh": "比例 $1:3$ 代表全長共分為 $1 + 3 = 4$ 份，不要誤除以 $3$。"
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
          "trap": "Distribute the minus sign across $(x + m)$ after multiplying by $6$: $-3(x + m) = -3x - 3m$, NOT $-3x + 3m$.",
          "promptZh": "當 $m$ 為何值時，方程式 $\\dfrac{2x - 1}{3} - \\dfrac{x + m}{2} = \\dfrac{x - 17}{6}$ 對<strong>所有</strong>實數 $x$ 皆成立（恆等式）？",
          "answerTextZh": "$5$",
          "solutionZh": "<p>兩邊同乘 $6$：$2(2x - 1) - 3(x + m) = x - 17$。</p><p>化簡左式：$4x - 2 - 3x - 3m = x - (2 + 3m)$。</p><p>要成為恆等式，常數項必須相等：$-(2 + 3m) = -17 \\implies 2 + 3m = 17 \\implies m = 5$。</p>",
          "trapZh": "同乘 $6$ 後去括號時，$-3(x + m) = -3x - 3m$，注意第二項也是負號。"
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
          "trap": "Check slope carefully: $\\Delta y / \\Delta x = 4/6 = 2/3$, not $3/2$.",
          "promptZh": "在直角坐標平面上，直線 $\\ell$ 通過 $(0, -4)$ 與 $(6, 0)$。下列哪一點也落在直線 $\\ell$ 上？",
          "answerTextZh": "$(9, 2)$",
          "solutionZh": "<p>斜率 $= \\dfrac{0 - (-4)}{6 - 0} = \\dfrac{4}{6} = \\dfrac{2}{3}$，方程式為 $y = \\dfrac{2}{3}x - 4$。</p><p>代入 $(9, 2)$：$y = \\dfrac{2}{3}(9) - 4 = 6 - 4 = 2$，符合。</p>",
          "trapZh": "計算斜率時留意 $\\Delta y / \\Delta x = 4/6 = 2/3$，不要上下顛倒成 $3/2$。"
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
          "trap": "Watch 'strictly less than': at $n = 13$, card total is $58.80 > 58.50$. Only at $n = 14$ ($62.40 < 63.00$) is the card cheaper.",
          "promptZh": "某文具店筆記本每本原價 $\\$4.50$。若花 $\\$12$ 購買年費會員卡，每本筆記本可享 $20\\%$ 折扣（打 $8$ 折）。請問顧客一年至少要買幾本筆記本，辦卡的總花費才會<strong>嚴格小於</strong>不辦卡的花費？",
          "answerTextZh": "$14$",
          "solutionZh": "<p>會員折後單價 $= 0.80 \\times 4.50 = \\$3.60$。</p><p>列不等式：$12 + 3.60n < 4.50n \\implies 12 < 0.90n \\implies n > \\dfrac{12}{0.9} = 13.\\overline{3}$。</p><p>大於 $13.\\overline{3}$ 的最小整數為 $14$。</p>",
          "trapZh": "注意「嚴格小於」：買 $13$ 本時辦卡為 $58.80 > 58.50$，買到第 $14$ 本（$62.40 < 63.00$）才划算。"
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
          "trap": "Remember $a^3 + b^3 \\ne (a + b)^3$: in fact $(a+b)^3 = a^3 + b^3 + 3ab(a+b)$, giving $216 - 3(7)(6) = 90$ as well.",
          "promptZh": "已知 $a + b = 6$ 且 $ab = 7$，求 $a^3 + b^3$ 的值。（提示：可利用立方和公式 $(a+b)(a^2 - ab + b^2)$。）",
          "answerTextZh": "$90$",
          "solutionZh": "<p>先求 $a^2 + b^2 = (a + b)^2 - 2ab = 6^2 - 2(7) = 36 - 14 = 22$。</p><p>代入 $a^3 + b^3 = (a + b)(a^2 - ab + b^2) = 6(22 - 7) = 6(15) = 90$。</p>",
          "trapZh": "$a^3 + b^3 \\ne (a + b)^3$；也可以用 $(a+b)^3 - 3ab(a+b) = 216 - 3(7)(6) = 90$。"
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
          "trap": "Using $AB = \\gcd(A,B) \\cdot \\text{lcm}(A,B)$ avoids trial and error, and always check that $\\gcd(90, 108) = 18$ actually holds.",
          "promptZh": "已知兩正整數 $A$ 與 $B$ 滿足 $\\gcd(A, B) = 18$ 且 $\\text{lcm}(A, B) = 540$。若 $A = 90$，求 $B$。",
          "answerTextZh": "$108$",
          "solutionZh": "<p>利用性質 $A \\times B = \\gcd(A, B) \\times \\text{lcm}(A, B)$：</p><p>$90 \\times B = 18 \\times 540 \\implies B = \\dfrac{18 \\times 540}{90} = 18 \\times 6 = 108$。</p><p>驗算：$\\gcd(90, 108) = 18$ 且 $\\text{lcm}(90, 108) = 540$。</p>",
          "trapZh": "算出 $B$ 後記得再確認 $\\gcd(90, 108)$ 確實等於 $18$。"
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
          "trap": "A two-digit number with digits $t, u$ equals $10t + u$, NOT $tu$!",
          "promptZh": "一個二位正整數的兩位數字和為 $11$。將十位數字與個位數字對調後，所得的新二位數比原數大 $27$。求原二位數。",
          "answerTextZh": "$47$",
          "solutionZh": "<p>設十位數字為 $t$、個位數字為 $u$。原數 $= 10t + u$，對調後新數 $= 10u + t$。</p><p>$\\begin{cases} t + u = 11 \\\\ (10u + t) - (10t + u) = 27 \\end{cases}$</p><p>第二式化簡得 $9u - 9t = 27 \\implies u - t = 3$。兩式相加得 $2u = 14 \\implies u = 7, t = 4$，故原數為 $47$。</p>",
          "trapZh": "以數字 $t, u$ 組成的二位數數值是 $10t + u$，不是 $tu$！"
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
          "trap": "Placing the two height-$2$ stacks on a diagonal covers BOTH rows and BOTH columns simultaneously!",
          "promptZh": "一個立體積木模型由相同的小正方體堆疊在 $2 \\times 2$ 的正方形底座上。已知其<strong>上視圖</strong>為完整的 $2 \\times 2$ 正方形、<strong>前視圖</strong>為完整的 $2 \\times 2$ 正方形（左右兩欄高度皆達 $2$ 層），且<strong>右視圖</strong>也是完整的 $2 \\times 2$ 正方形（前後兩列高度皆達 $2$ 層）。請問構成此立體模型的小正方體<strong>最少</strong>與<strong>最多</strong>各需要幾個？",
          "answerTextZh": "最少 $6$ 個；最多 $8$ 個",
          "solutionZh": "<p>上視圖為完整的 $2\\times 2$ 正方形，代表底座 $4$ 格都至少有 $1$ 個積木，且最大高度不超過 $2$。</p><p>最多個數：將 $4$ 格全部疊到 $2$ 層，共 $2 + 2 + 2 + 2 = 8$ 個。</p><p>最少個數：讓每一列與每一欄都至少有一格高度為 $2$，只要把兩個高度 $2$ 放在對角線位置，另外兩格放高度 $1$，合計 $2 + 1 + 1 + 2 = 6$ 個。</p>",
          "trapZh": "將兩個 $2$ 層堆疊放在對角線位置，就能同時滿足每一列與每一欄都有 $2$ 層高！"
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
          "trap": "Adding $\\lfloor \\sqrt{150}\\rfloor = 12$ and $\\lfloor \\sqrt{40}\\rfloor = 6$ happens to give $18$, but in general fractional parts can carry over $1$—always check one decimal place!",
          "promptZh": "求 $\\sqrt{150} + \\sqrt{40}$ 的整數部分，並說明你如何夾擠估計兩個根式的範圍。",
          "answerTextZh": "$18$",
          "solutionZh": "<p>精確估計到小數第一位以防小數部分進位：</p><p>$12.2^2 = 148.84 < 150 < 12.3^2 = 151.29 \\implies 12.2 < \\sqrt{150} < 12.3$。</p><p>$6.3^2 = 39.69 < 40 < 6.4^2 = 40.96 \\implies 6.3 < \\sqrt{40} < 6.4$。</p><p>兩式相加：$18.5 < \\sqrt{150} + \\sqrt{40} < 18.7$，故整數部分為 $18$。</p>",
          "trapZh": "兩根式相加時，小數部分相加可能會進位超過 $1$，因此最好至少估到小數點後一位！"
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
          "trap": "Cutting $2\\text{ cm}$ squares from BOTH ends reduces each side by $4\\text{ cm}$, not $2\\text{ cm}$!",
          "promptZh": "一張長方形紙板的長比寬多 $6\\text{ cm}$。從四個角落各剪去一個邊長 $2\\text{ cm}$ 的小正方形後，將四邊向上摺起做成一個無蓋長方體盒子，其容積為 $110\\text{ cm}^3$。求原長方形紙板的長與寬。",
          "answerTextZh": "長 $15\\text{ cm}$、寬 $9\\text{ cm}$",
          "solutionZh": "<p>設原寬為 $w\\text{ cm}$，則原長為 $(w + 6)\\text{ cm}$。</p><p>四角各剪去 $2\\text{ cm}$ 後，盒底長寬為 $(w - 4)$ 與 $(w + 2)$，高為 $2$：</p><p>$2(w - 4)(w + 2) = 110 \\implies (w - 4)(w + 2) = 55 \\implies w^2 - 2w - 63 = 0$。</p><p>$(w - 9)(w + 7) = 0$。因 $w > 4$，故 $w = 9\\text{ cm}$，原長 $= 9 + 6 = 15\\text{ cm}$。</p>",
          "trapZh": "兩端各剪去 $2\\text{ cm}$ 會讓長與寬各減少 $4\\text{ cm}$，不是 $2\\text{ cm}$！"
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
          "trap": "Convert both quantities to the same base unit (meters) before dividing, and normalize $0.6 \\times 10^4$ to $6 \\times 10^3$.",
          "promptZh": "已知 $1$ 奈米 $= 10^{-9}$ 公尺，$1$ 毫米 $= 10^{-3}$ 公尺。請問 $4.2$ 毫米是 $7.0 \\times 10^2$ 奈米的多少倍？",
          "answerTextZh": "$6 \\times 10^3$",
          "solutionZh": "<p>先統一換算為公尺：$4.2\\text{ mm} = 4.2 \\times 10^{-3}\\text{ m}$，$7.0 \\times 10^2\\text{ nm} = 7.0 \\times 10^{-7}\\text{ m}$。</p><p>倍數 $= \\dfrac{4.2 \\times 10^{-3}}{7.0 \\times 10^{-7}} = 0.6 \\times 10^4 = 6 \\times 10^3$。</p>",
          "trapZh": "先統一成相同單位（公尺）再相除，並將 $0.6 \\times 10^4$ 化為標準科學記號 $6 \\times 10^3$。"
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
          "trap": "Factor out $\\frac{11}{13}$ first using the distributive property instead of multiplying three separate terms.",
          "promptZh": "計算 $\\dfrac{11}{13} \\times \\left(-\\dfrac{5}{4}\\right) + \\dfrac{11}{13} \\times \\left(-\\dfrac{21}{4}\\right) - \\dfrac{11}{13} \\times \\dfrac{1}{2}$。",
          "answerTextZh": "$-\\dfrac{77}{13}$",
          "solutionZh": "<p>利用分配律提出公因數 $\\dfrac{11}{13}$：</p><p>$\\dfrac{11}{13}\\left(-\\dfrac{5}{4} - \\dfrac{21}{4} - \\dfrac{2}{4}\\right) = \\dfrac{11}{13}\\left(-\\dfrac{28}{4}\\right) = \\dfrac{11}{13}(-7) = -\\dfrac{77}{13}$。</p>",
          "trapZh": "先提出公因數 $\\frac{11}{13}$ 再合併括號內的分數，能大幅減少計算量。"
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
          "trap": "Notice $z$ is inversely proportional to $x$ as well ($xz = 15$): as $x$ grows from $3$ to $5$, $z$ shrinks from $5$ to $3$.",
          "promptZh": "已知 $y$ 與 $x$ 成正比，且 $z$ 與 $y$ 成反比。當 $x = 3$ 時，$y = 12$ 且 $z = 5$。請問當 $x = 5$ 時，$z$ 的值為何？",
          "answerTextZh": "$3$",
          "solutionZh": "<p>由正比 $y = k_1 x$：$12 = k_1(3) \\implies k_1 = 4$，故 $x = 5$ 時 $y = 4(5) = 20$。</p><p>由反比 $yz = k_2$：$12 \\times 5 = 60 = k_2$，故 $y = 20$ 時 $z = \\dfrac{60}{20} = 3$。</p>",
          "trapZh": "其實 $z$ 與 $x$ 也成反比（$xz = 15$）：當 $x$ 從 $3$ 變成 $5$，$z$ 就從 $5$ 變成 $3$。"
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
          "trap": "Do not confuse median with mean! Check where the 6th score sits in sorted order.",
          "promptZh": "Noah 在五次測驗中的成績分別為 $78, 84, 84, 90, 94$。請問他第六次測驗必須考幾分，才能使這六次成績的<strong>中位數</strong>為 $86$？",
          "answerTextZh": "$88$",
          "solutionZh": "<p>前五次排序為 $78, 84, 84, 90, 94$。加入第六次成績 $s$ 後，中位數為第 3 與第 4 筆成績的平均。</p><p>若 $s \\le 84$，第 3、4 筆皆為 $84$（中位數 $84$）；若 $s \\ge 90$，第 3、4 筆為 $84, 90$（中位數 $87$）。</p><p>因此 $s$ 必介於 $84$ 與 $90$ 之間，使第 3、4 筆為 $84$ 與 $s$：$\\dfrac{84 + s}{2} = 86 \\implies s = 88$。</p>",
          "trapZh": "不要把中位數跟平均數搞混！先判斷第 6 筆分數在排序後的位置。"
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
          "trap": "Use $1 + 3$ grouping and factor out the negative sign from $-y^2 - 6y - 9 = -(y + 3)^2$.",
          "promptZh": "將 $x^2 - y^2 - 6y - 9$ 完全因式分解。",
          "answerTextZh": "$(x - y - 3)(x + y + 3)$",
          "solutionZh": "<p>將後三項分組：$x^2 - (y^2 + 6y + 9) = x^2 - (y + 3)^2$。</p><p>使用平方差公式：$(x - (y + 3))(x + (y + 3)) = (x - y - 3)(x + y + 3)$。</p>",
          "trapZh": "採用 $1 + 3$ 分組法，並記得從 $-y^2 - 6y - 9$ 中提出負號得到 $-(y + 3)^2$。"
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
          "trap": "Remember the table gives CUMULATIVE counts ('Under X'), so subtract adjacent entries to find individual class counts.",
          "promptZh": "一份針對 $200$ 名通勤者的調查以累積次數表記錄每日通勤時間：<br>• 未滿 $15$ 分鐘：$28$ 人<br>• 未滿 $30$ 分鐘：$94$ 人<br>• 未滿 $45$ 分鐘：$162$ 人<br>• 未滿 $60$ 分鐘：$200$ 人<br>求 (a) 通勤時間在 $[30, 45)$ 分鐘的人數；(b) 通勤時間達 $45$ 分鐘（含）以上的<strong>相對次數</strong>（百分比）。",
          "answerTextZh": "(a) $68$ 人；(b) $19\\%$",
          "solutionZh": "<p>(a) $[30, 45)$ 人數 $= 162 - 94 = 68$ 人。</p><p>(b) $\\ge 45$ 分鐘人數 $= 200 - 162 = 38$ 人。相對次數 $= \\dfrac{38}{200} \\times 100\\% = 19\\%$。</p>",
          "trapZh": "表格給的是「未滿 X 分鐘」的累積人數，必須相減才能得到單一區間的人數。"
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
          "trap": "Check that you answer for Day 1 ($50/3$), not Day 2 ($76/3$).",
          "promptZh": "一場兩日馬拉松接力賽總長 $42\\text{ km}$。A 隊第一天跑的距離比第二天跑的距離的一半還多 $4\\text{ km}$。請問 A 隊第一天跑了幾公里？",
          "answerTextZh": "$16\\dfrac{2}{3}\\text{ km}$（或 $\\dfrac{50}{3}\\text{ km}$）",
          "solutionZh": "<p>設第二天距離為 $d$，則第一天距離為 $\\dfrac{1}{2}d + 4$。</p><p>$d + \\left(\\dfrac{1}{2}d + 4\\right) = 42 \\implies \\dfrac{3}{2}d = 38 \\implies d = \\dfrac{76}{3}\\text{ km}$。</p><p>第一天距離 $= 42 - \\dfrac{76}{3} = \\dfrac{50}{3} = 16\\dfrac{2}{3}\\text{ km}$。</p>",
          "trapZh": "確認最後回答的是「第一天」距離（$50/3$），而不是第二天（$76/3$）。"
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
          "trap": "Make sure you use the $x$-intercepts ($y = 0$), not the $y$-intercepts ($x = 0$), when the base lies on the $x$-axis!",
          "promptZh": "在直角坐標平面上，直線 $\\ell_1: y = 2x - 2$ 與直線 $\\ell_2: y = -x + 7$ 相交於點 $P$，且兩條直線分別交 $x$ 軸於 $A$、$B$ 兩點。求 $\\triangle PAB$ 的面積。",
          "answerTextZh": "$12$",
          "solutionZh": "<p>解聯立求交點 $P$：$2x - 2 = -x + 7 \\implies 3x = 9 \\implies x = 3$，$y = 4$，故 $P = (3, 4)$。</p><p>求 $x$ 軸交點：$\\ell_1$ 令 $y = 0 \\implies A = (1, 0)$；$\\ell_2$ 令 $y = 0 \\implies B = (7, 0)$。</p><p>底邊 $AB = 7 - 1 = 6$，高 $= y_P = 4$，面積 $= \\dfrac{1}{2}(6)(4) = 12$。</p>",
          "trapZh": "底邊在 $x$ 軸上時，要令 $y = 0$ 求 $x$ 軸交點，不要誤代 $x = 0$！"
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
          "trap": "Watch the sign in $5 - (-1) = 6$, and remember area is $\\pi r^2$, not $2\\pi r$.",
          "promptZh": "在坐標平面上，一個圓的圓心位於 $(2, -1)$ 且通過點 $(10, 5)$。求此圓的精確面積（以 $\\pi$ 表示）。",
          "answerTextZh": "$100\\pi$",
          "solutionZh": "<p>半徑 $r$ 即圓心 $(2, -1)$ 到 $(10, 5)$ 的距離：</p><p>$r = \\sqrt{(10 - 2)^2 + (5 - (-1))^2} = \\sqrt{8^2 + 6^2} = \\sqrt{100} = 10$。</p><p>圓面積 $= \\pi r^2 = \\pi(10^2) = 100\\pi$。</p>",
          "trapZh": "計算 $5 - (-1) = 6$ 時留意負號，且圓面積是 $\\pi r^2$ 而非 $2\\pi r$。"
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
          "trap": "Keep the inequality direction straight: $36 - 12k < 0$ means $12k > 36$, so $k > 3$ (not $k < 3$).",
          "promptZh": "若一元二次方程式 $kx^2 - 6x + 3 = 0$（$k \\ne 0$）<strong>沒有實數解</strong>，求 $k$ 的範圍。",
          "answerTextZh": "$k > 3$",
          "solutionZh": "<p>無實數解時，判別式 $\\Delta = b^2 - 4ac < 0$。</p><p>$(-6)^2 - 4(k)(3) < 0 \\implies 36 - 12k < 0 \\implies 36 < 12k \\implies k > 3$。</p>",
          "trapZh": "移項解不等式時留意方向：$36 - 12k < 0$ 代表 $12k > 36$，即 $k > 3$（不是 $k < 3$）。"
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
          "trap": "Read the constraint $a < 0$ carefully—ignoring it leads to $a = +5, b = +20$.",
          "promptZh": "若 $(2x + a)^2 = 4x^2 + bx + 25$ 對所有實數 $x$ 皆成立且 $a < 0$，則 $a + b$ 的值為何？",
          "answerTextZh": "$-25$",
          "solutionZh": "<p>展開 $(2x + a)^2 = 4x^2 + 4ax + a^2$。因為 $a^2 = 25$ 且 $a < 0$，故 $a = -5$。</p><p>接著 $b = 4a = 4(-5) = -20$，所以 $a + b = -5 + (-20) = -25$。</p>",
          "trapZh": "務必留意題目條件 $a < 0$，忽略它會誤取 $a = +5, b = +20$。"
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
          "trap": "Isolating the radical before squaring eliminates all $\\sqrt{5}$ terms in one step!",
          "promptZh": "已知 $x = \\sqrt{5} - 2$，則 $x^2 + 4x + 9$ 的值為何？",
          "answerTextZh": "$10$",
          "solutionZh": "<p>將 $x = \\sqrt{5} - 2$ 移項使根號單獨留在等號一側：$x + 2 = \\sqrt{5}$。</p><p>兩邊平方：$(x + 2)^2 = 5 \\implies x^2 + 4x + 4 = 5$。</p><p>兩邊同加 $5$：$x^2 + 4x + 9 = 5 + 5 = 10$。</p>",
          "trapZh": "先把常數移項再平方，能一步消去所有 $\\sqrt{5}$ 項！"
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
          "trap": "Look for $3+1$ grouping whenever three terms form a perfect square trinomial.",
          "promptZh": "將 $4x^2 - 12xy + 9y^2 - 16$ 完全因式分解。",
          "answerTextZh": "$(2x - 3y - 4)(2x - 3y + 4)$",
          "solutionZh": "<p>前三項組成完全平方式：$(2x - 3y)^2 - 4^2$。</p><p>利用平方差公式分解：$(2x - 3y - 4)(2x - 3y + 4)$。</p>",
          "trapZh": "看到三項構成完全平方時，採用 $3 + 1$ 分組法。"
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
          "trap": "Always check the discriminant $\\Delta = b^2 - 4ac$ of EVERY quadratic branch when asked for REAL solutions!",
          "promptZh": "方程式 $(x^2 - 3x)^2 - (x^2 - 3x) - 12 = 0$ 的所有<strong>實數解</strong>之乘積為何？",
          "answerTextZh": "$-4$",
          "solutionZh": "<p>令 $u = x^2 - 3x$，原式化為 $u^2 - u - 12 = 0 \\implies (u - 4)(u + 3) = 0$，故 $u = 4$ 或 $u = -3$。</p><p>情況 1（$u = 4$）：$x^2 - 3x - 4 = 0 \\implies (x - 4)(x + 1) = 0$，得實數解 $x = 4, -1$。</p><p>情況 2（$u = -3$）：$x^2 - 3x + 3 = 0$ 的判別式 $\\Delta = (-3)^2 - 4(1)(3) = -3 < 0$，沒有實數解！</p><p>所有實數解的乘積 $= 4 \\times (-1) = -4$。</p>",
          "trapZh": "題目問「實數解」時，每個二次方程式分支都必須用判別式 $\\Delta = b^2 - 4ac$ 確認是否有實根！"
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
          "trap": "Subtract the two cumulative percentages before multiplying by $120$.",
          "promptZh": "一項針對 $120$ 位學生通勤時間的調查中，通勤時間未滿 $20$ 分鐘的累積相對次數為 $35\\%$，未滿 $30$ 分鐘為 $70\\%$。請問通勤時間在 $20$ 分鐘（含）以上且未滿 $30$ 分鐘的學生有幾位？",
          "answerTextZh": "$42$",
          "solutionZh": "<p>$[20, 30)$ 區間的相對次數為 $70\\% - 35\\% = 35\\%$。</p><p>學生人數 $= 0.35 \\times 120 = 42$ 人。</p>",
          "trapZh": "先把兩個累積百分比相減，再乘以總人數 $120$。"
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
          "trap": "Distribute the minus sign to all terms of $B$, then remember to divide by $2$!",
          "promptZh": "設多項式 $A = 2x^2 - 3x + 5$、$B = x^2 + 4x - 2$。若多項式 $C$ 滿足 $A - 2C = B$，求多項式 $C$，並計算當 $x = -2$ 時 $C$ 的值。",
          "answerTextZh": "$C = \\dfrac{1}{2}x^2 - \\dfrac{7}{2}x + \\dfrac{7}{2}$；當 $x = -2$ 時，$C = \\dfrac{25}{2} = 12.5$",
          "solutionZh": "<p>由 $A - 2C = B$ 得 $2C = A - B = (2x^2 - 3x + 5) - (x^2 + 4x - 2) = x^2 - 7x + 7$。</p><p>故 $C = \\dfrac{1}{2}x^2 - \\dfrac{7}{2}x + \\dfrac{7}{2}$。</p><p>代入 $x = -2$：$2C = (-2)^2 - 7(-2) + 7 = 4 + 14 + 7 = 25 \\implies C = \\dfrac{25}{2} = 12.5$。</p>",
          "trapZh": "減去 $B$ 時負號要分配到每一項，最後別忘了除以 $2$！"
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
          "trap": "Use the area identity $\\text{leg}_1 \\times \\text{leg}_2 = \\text{hypotenuse} \\times \\text{altitude}$ to find $CH$ immediately!",
          "promptZh": "在直角三角形 $ABC$ 中，$\\angle C = 90^\\circ$、$AC = 15$、$BC = 20$。點 $H$ 為斜邊 $AB$ 上的高的垂足（$CH \\perp AB$）。求高 $CH$ 與線段 $AH$ 的長度。",
          "answerTextZh": "$CH = 12, \\; AH = 9$",
          "solutionZh": "<p>斜邊 $AB = \\sqrt{15^2 + 20^2} = \\sqrt{625} = 25$。</p><p>利用等面積法：$\\dfrac{1}{2}(AC)(BC) = \\dfrac{1}{2}(AB)(CH) \\implies 15 \\times 20 = 25 \\times CH \\implies CH = 12$。</p><p>在直角 $\\triangle AHC$ 中：$AH = \\sqrt{AC^2 - CH^2} = \\sqrt{15^2 - 12^2} = 9$。</p>",
          "trapZh": "利用直角三角形「兩股乘積 $=$ 斜邊 $\\times$ 斜邊上的高」能立刻求出 $CH$！"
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
          "trap": "Don't stop after factoring in $u$; always check whether BOTH resulting quadratics factor further!",
          "promptZh": "將 $(x^2 - 5x)^2 - 2(x^2 - 5x) - 24$ 完全因式分解。",
          "answerTextZh": "$(x - 6)(x + 1)(x - 4)(x - 1)$",
          "solutionZh": "<p>令 $u = x^2 - 5x$：$u^2 - 2u - 24 = (u - 6)(u + 4)$。</p><p>代回原變數：$(x^2 - 5x - 6)(x^2 - 5x + 4) = (x - 6)(x + 1)(x - 4)(x - 1)$。</p>",
          "trapZh": "以 $u$ 分解完後還沒結束，務必檢查代回後的兩個二次式是否還能繼續因式分解！"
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
          "trap": "Double-check that frequencies sum to $N = 50$ and relative frequencies sum to $100\\%$.",
          "promptZh": "下表記錄 $50$ 位學生參加數學競賽的成績分佈，其中兩格 $p$ 與 $q$ 遺漏：<br>• $40\\text{–}55$：次數 $4$，相對次數 $8\\%$<br>• $55\\text{–}70$：次數 $p$，相對次數 $24\\%$<br>• $70\\text{–}85$：次數 $22$，相對次數 $q\\%$<br>• $85\\text{–}100$：次數 $12$，相對次數 $24\\%$<br>求 $p$、$q$ 與未滿 $85$ 分的累積次數。",
          "answerTextZh": "$p = 12, \\; q = 44$，未滿 $85$ 分累積次數 $= 38$",
          "solutionZh": "<p>$p = 0.24 \\times 50 = 12$（驗算總人數：$4 + 12 + 22 + 12 = 50$）。</p><p>$q = \\dfrac{22}{50} \\times 100 = 44$（驗算總百分比：$8 + 24 + 44 + 24 = 100\\%$）。</p><p>未滿 $85$ 分的累積次數 $= 4 + 12 + 22 = 38$。</p>",
          "trapZh": "最後記得檢驗次數總和為 $N = 50$、相對次數總和為 $100\\%$。"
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
          "trap": "In paper-folding problems, folded segments stay congruent ($DE = BE$ and $DF = BF$), and dropping an altitude from $F$ to $BC$ turns the crease into a right-triangle hypotenuse!",
          "promptZh": "【挑戰題】長方形 $ABCD$ 中，$AB = 6$、$BC = 8$。將頂點 $B$ 摺疊使其恰好落在頂點 $D$ 上，形成一條摺痕 $EF$，其中 $E$ 在邊 $BC$ 上、$F$ 在邊 $AD$ 上。求 (a) 線段 $BE$ 的精確長度；(b) 摺痕 $EF$ 的精確長度。",
          "answerTextZh": "(a) $BE = \\dfrac{25}{4} = 6.25$；(b) $EF = \\dfrac{15}{2} = 7.5$",
          "solutionZh": "<p>(a) 將 $B$ 摺到 $D$ 時，摺痕 $EF$ 是線段 $BD$ 的垂直平分線，因此 $DE = BE$。</p><p>設 $BE = x$，則 $EC = 8 - x$。在直角 $\\triangle DCE$ 中：$6^2 + (8 - x)^2 = x^2 \\implies 36 + 64 - 16x + x^2 = x^2 \\implies 16x = 100 \\implies x = \\dfrac{25}{4} = 6.25$。</p><p>(b) 由對稱性可知 $AF = EC = 8 - \\dfrac{25}{4} = \\dfrac{7}{4}$。從 $F$ 作垂直線段交 $BC$ 於 $G$，則 $BG = \\dfrac{7}{4}$、$GE = \\dfrac{25}{4} - \\dfrac{7}{4} = \\dfrac{9}{2}$，且 $FG = 6$。</p><p>在直角 $\\triangle FGE$ 中使用畢氏定理：$EF = \\sqrt{\\left(\\dfrac{9}{2}\\right)^2 + 6^2} = \\sqrt{\\dfrac{81}{4} + \\dfrac{144}{4}} = \\sqrt{\\dfrac{225}{4}} = \\dfrac{15}{2} = 7.5$。</p>",
          "trapZh": "摺疊問題的核心是「摺過去的線段等長」（$DE = BE$），再從 $F$ 作垂線到 $BC$ 就能把摺痕變成直角三角形的斜邊！"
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
          "trap": "Watch signs when subtracting $-4x^2 - (-2x^2) = -2x^2$ in long division.",
          "promptZh": "多項式 $x^3 - 4x^2 + 7x - 5$ 除以 $x - 2$ 的餘式為何？",
          "answerTextZh": "$1$",
          "solutionZh": "<p>利用多項式除法可得 $x^3 - 4x^2 + 7x - 5 = (x - 2)(x^2 - 2x + 3) + 1$，餘式為 $1$。</p><p>（或以 $x = 2$ 代入驗算：$2^3 - 4(2)^2 + 7(2) - 5 = 8 - 16 + 14 - 5 = 1$。）</p>",
          "trapZh": "長除法相減時留意負號：$-4x^2 - (-2x^2) = -2x^2$。"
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
          "trap": "Always simplify radicals BEFORE approximating—estimating $\\sqrt{75}$ and $\\sqrt{12}$ separately loses accuracy.",
          "promptZh": "下列哪一個數最接近 $\\sqrt{75} - \\sqrt{12}$？",
          "answerTextZh": "$5.2$",
          "solutionZh": "<p>先化簡並合併同類方根：$\\sqrt{75} - \\sqrt{12} = 5\\sqrt{3} - 2\\sqrt{3} = 3\\sqrt{3} = \\sqrt{27}$。</p><p>因為 $5.19^2 \\approx 26.9 < 27 < 27.04 = 5.2^2$，所以 $\\sqrt{27} \\approx 5.2$。</p>",
          "trapZh": "估算前先化簡合併成單一根式 $\\sqrt{27}$，分開估算容易累積誤差。"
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
          "trap": "Don't forget the minus sign on $k = -1$!",
          "promptZh": "若 $6x^2 + kx - 12 = (2x - 3)(3x + m)$ 對所有實數 $x$ 皆成立，求 $k + m$ 的值。",
          "answerTextZh": "$3$",
          "solutionZh": "<p>比較常數項：$(-3)(m) = -12 \\implies m = 4$。</p><p>展開 $(2x - 3)(3x + 4) = 6x^2 + 8x - 9x - 12 = 6x^2 - x - 12$，故 $k = -1$。</p><p>因此 $k + m = -1 + 4 = 3$。</p>",
          "trapZh": "別漏掉 $k = -1$ 的負號！"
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
          "trap": "Remember the sum of roots equals $-p$ (with a minus sign), NOT $+p$!",
          "promptZh": "已知一元二次方程式 $x^2 + px + q = 0$ 的兩根為 $x = 3 + \\sqrt{5}$ 與 $x = 3 - \\sqrt{5}$，求 $p + q$ 的值。",
          "answerTextZh": "$-2$",
          "solutionZh": "<p>利用根與係數關係：兩根之和 $= -p = (3 + \\sqrt{5}) + (3 - \\sqrt{5}) = 6 \\implies p = -6$。</p><p>兩根之積 $= q = (3 + \\sqrt{5})(3 - \\sqrt{5}) = 9 - 5 = 4$。</p><p>故 $p + q = -6 + 4 = -2$。</p>",
          "trapZh": "兩根之和等於 $-p$（有負號），不是 $+p$！"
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
          "trap": "Relative frequencies across all intervals must always sum to $100\\%$.",
          "promptZh": "在一份 $60$ 筆小考成績的分組次數分配中，前四個組距的相對次數分別為 $10\\%$、$20\\%$、$35\\%$、$25\\%$。請問第五個（最高分）組距共有幾筆成績？",
          "answerTextZh": "$6$",
          "solutionZh": "<p>所有組距的相對次數總和為 $100\\%$，因此第五組為 $100\\% - (10\\% + 20\\% + 35\\% + 25\\%) = 10\\%$。</p><p>筆數 $= 0.10 \\times 60 = 6$ 筆。</p>",
          "trapZh": "所有組距的相對次數加總必定等於 $100\\%$。"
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
          "trap": "Remember $+2ab$ when going from $(a - b)^2$ to $a^2 + b^2$, and $+4ab$ when going from $(a - b)^2$ to $(a + b)^2$.",
          "promptZh": "已知 $a - b = 4$ 且 $ab = 12$，求 (a) $a^2 + b^2$ 與 (b) $(a + b)^2$ 的精確值。",
          "answerTextZh": "(a) $40$；(b) $64$",
          "solutionZh": "<p>(a) $a^2 + b^2 = (a - b)^2 + 2ab = 4^2 + 2(12) = 16 + 24 = 40$。</p><p>(b) $(a + b)^2 = a^2 + 2ab + b^2 = 40 + 24 = 64$。</p>",
          "trapZh": "由 $(a - b)^2$ 推 $a^2 + b^2$ 要加 $2ab$，推 $(a + b)^2$ 則要加 $4ab$。"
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
          "trap": "Do not use the side length $12$ as the height.",
          "promptZh": "一個正三角形的周長為 $36\\text{ cm}$，求其精確的高與面積（以 $\\sqrt{3}$ 表示）。",
          "answerTextZh": "高 $= 6\\sqrt{3}\\text{ cm}$；面積 $= 36\\sqrt{3}\\text{ cm}^2$",
          "solutionZh": "<p>邊長 $s = \\dfrac{36}{3} = 12\\text{ cm}$。</p><p>底邊上的高會平分底邊成兩段 $6\\text{ cm}$：$h = \\sqrt{12^2 - 6^2} = \\sqrt{108} = 6\\sqrt{3}\\text{ cm}$。</p><p>面積 $= \\dfrac{1}{2}(12)(6\\sqrt{3}) = 36\\sqrt{3}\\text{ cm}^2$。</p>",
          "trapZh": "不要誤把邊長 $12$ 當作正三角形的高。"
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
          "trap": "Always look for hidden opposite binomials like $(y - x) = -(x - y)$ and factor $a^2 - b^2$ completely!",
          "promptZh": "將下列兩式完全因式分解：$3x^3 - 3x^2 - 36x$ 與 $a^2(x - y) + b^2(y - x)$。",
          "answerTextZh": "$3x(x - 4)(x + 3)$ 與 $(x - y)(a - b)(a + b)$",
          "solutionZh": "<p>第一式：先提公因式 $3x$，得 $3x(x^2 - x - 12) = 3x(x - 4)(x + 3)$。</p><p>第二式：將 $(y - x)$ 改寫為 $-(x - y)$：$a^2(x - y) - b^2(x - y) = (x - y)(a^2 - b^2) = (x - y)(a - b)(a + b)$。</p>",
          "trapZh": "留意相反項 $(y - x) = -(x - y)$，且 $a^2 - b^2$ 要繼續用平方差拆解！"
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
          "trap": "Answer with the ticket PRICE ($\\$16$), not the price increase $x = 4$!",
          "promptZh": "某電影院每張票價 $\\$12$ 時，平均每場有 $200$ 名觀眾。市場調查顯示，票價每調漲 $\\$1$，每場就會減少 $10$ 名觀眾。請問票價訂為多少元時，每場總票房收入會達到 $\\$2{,}560$？",
          "answerTextZh": "$\\$16$",
          "solutionZh": "<p>設票價調漲 $x$ 個 $\\$1$。新票價 $= 12 + x$，觀眾數 $= 200 - 10x$。</p><p>$(12 + x)(200 - 10x) = 2560 \\implies 2400 + 80x - 10x^2 = 2560$。</p><p>整理：$10x^2 - 80x + 160 = 0 \\implies x^2 - 8x + 16 = 0 \\implies (x - 4)^2 = 0 \\implies x = 4$。</p><p>因此票價為 $12 + 4 = \\$16$（此時觀眾 $160$ 人，$16 \\times 160 = 2560$）。</p>",
          "trapZh": "題目問的是「票價」（$\\$16$），不是調漲金額 $x = 4$！"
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
          "trap": "Eliminating $k$ via Vieta's formulas and factoring $(r_1 - 1)(r_2 - 1) = 4$ finds every integer solution systematically without guessing!",
          "promptZh": "【挑戰題】求出所有整數 $k$ 的值，使得一元二次方程式 $x^2 - kx + (k + 3) = 0$ 具有<strong>兩個正整數解</strong>（兩根可相等或相異）。",
          "answerTextZh": "$k = 6$ 與 $k = 7$",
          "solutionZh": "<p>設兩個正整數解為 $r_1, r_2 \\ge 1$。由根與係數關係：$r_1 + r_2 = k$ 且 $r_1 r_2 = k + 3$。</p><p>消去 $k$：$r_1 r_2 = r_1 + r_2 + 3 \\implies r_1 r_2 - r_1 - r_2 + 1 = 4 \\implies (r_1 - 1)(r_2 - 1) = 4$。</p><p>因為 $r_1 - 1 \\ge 0$ 與 $r_2 - 1 \\ge 0$ 為整數且乘積為 $4$，不計順序的配對只有 $(1, 4)$ 與 $(2, 2)$。</p><p>• $(1, 4) \\implies (r_1, r_2) = (2, 5) \\implies k = 2 + 5 = 7$（方程式 $x^2 - 7x + 10 = 0$）。</p><p>• $(2, 2) \\implies (r_1, r_2) = (3, 3) \\implies k = 3 + 3 = 6$（方程式 $x^2 - 6x + 9 = 0$）。</p>",
          "trapZh": "利用韋達定理消去 $k$ 並湊成強迫因式分解 $(r_1 - 1)(r_2 - 1) = 4$，就能不漏解地找出全部答案！"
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
          "trap": "Factoring $x^2 - x - 2 = (x-2)(x+1)$ and substituting $x = -1$ directly gives $a + b$ in one line!",
          "promptZh": "當多項式 $3x^3 + ax^2 - 5x + b$ 除以 $x^2 - x - 2$ 時，餘式為 $2x + 3$。求 $a + b$ 的值。",
          "answerTextZh": "$-1$",
          "solutionZh": "<p>寫成除法原理：$3x^3 + ax^2 - 5x + b = (x^2 - x - 2)(3x + c) + (2x + 3)$。</p><p>因為 $x^2 - x - 2 = (x - 2)(x + 1)$，代入 $x = -1$ 可消去除式項：$3(-1)^3 + a(-1)^2 - 5(-1) + b = 2(-1) + 3 \\implies -3 + a + 5 + b = 1 \\implies a + b = -1$。</p><p>（長除法亦可驗證 $c = 1$、$a = -2$、$b = 1$，故 $a + b = -1$。）</p>",
          "trapZh": "將除式分解為 $(x-2)(x+1)$ 後代入 $x = -1$，一步就能直接算出 $a + b$！"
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
          "trap": "Rationalize first to reveal $a + b = 2\\sqrt{3}$ and $ab = 1$, then use $(a+b)^2 - 2ab$.",
          "promptZh": "已知 $a = \\dfrac{1}{\\sqrt{3} - \\sqrt{2}}$ 且 $b = \\dfrac{1}{\\sqrt{3} + \\sqrt{2}}$，求 $a^2 + b^2$ 的值。",
          "answerTextZh": "$10$",
          "solutionZh": "<p>先有理化分母：$a = \\sqrt{3} + \\sqrt{2}$、$b = \\sqrt{3} - \\sqrt{2}$。</p><p>觀察得 $a + b = 2\\sqrt{3}$ 且 $ab = 3 - 2 = 1$。</p><p>故 $a^2 + b^2 = (a + b)^2 - 2ab = (2\\sqrt{3})^2 - 2(1) = 12 - 2 = 10$。</p>",
          "trapZh": "先有理化看出 $a + b = 2\\sqrt{3}$ 與 $ab = 1$，再用乘法公式 $(a+b)^2 - 2ab$。"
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
          "trap": "Group the first two and last two terms, factor out $-9$ (watching signs), and factor $x^2 - 9$ completely.",
          "promptZh": "下列哪一個多項式是 $x^3 - x^2 - 9x + 9$ 的因式？",
          "answerTextZh": "$x - 3$",
          "solutionZh": "<p>使用 $2 + 2$ 分組分解：$x^2(x - 1) - 9(x - 1) = (x - 1)(x^2 - 9) = (x - 1)(x - 3)(x + 3)$。</p><p>因此 $(x - 3)$ 是它的因式。</p>",
          "trapZh": "前兩項與後兩項分組時注意 $-9(x - 1)$ 的符號，且 $x^2 - 9$ 要繼續分解。"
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
          "trap": "Don't forget to square the coefficient $2$ in $(2k)^2 = 4k^2$, and keep both solutions for $k$!",
          "promptZh": "當 $k$ 為何值時，一元二次方程式 $x^2 + 2kx + (k + 6) = 0$ 有<strong>兩個相等的實數解</strong>（重根）？",
          "answerTextZh": "$k = -2$ 或 $k = 3$",
          "solutionZh": "<p>重根條件為判別式 $\\Delta = b^2 - 4ac = 0$：</p><p>$(2k)^2 - 4(1)(k + 6) = 0 \\implies 4k^2 - 4k - 24 = 0 \\implies k^2 - k - 6 = 0$。</p><p>$(k - 3)(k + 2) = 0 \\implies k = 3$ 或 $k = -2$。</p>",
          "trapZh": "展開 $(2k)^2 = 4k^2$ 時別忘了把係數 $2$ 平方，且兩個 $k$ 值都符合！"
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
          "trap": "Both $16$ and $28$ are cumulative counts ('fewer than'), so subtract them to get the single interval $[10, 15)$.",
          "promptZh": "統計 $40$ 位學生每週讀書時數的資料中，未滿 $10$ 小時的有 $16$ 人，未滿 $15$ 小時的有 $28$ 人。請問讀書時數在 $10$ 小時（含）以上且未滿 $15$ 小時者的<strong>相對次數</strong>為何？",
          "answerTextZh": "$30\\%$",
          "solutionZh": "<p>$[10, 15)$ 區間人數 $= 28 - 16 = 12$ 人。</p><p>相對次數 $= \\dfrac{12}{40} \\times 100\\% = 30\\%$。</p>",
          "trapZh": "$16$ 與 $28$ 都是「未滿」的累積人數，相減才是 $[10, 15)$ 單一組的人數。"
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
          "trap": "Spot $1 = 1^2$ so $1999^2 - 1$ factors cleanly as $(1999-1)(1999+1)$.",
          "promptZh": "不使用計算機，計算 $\\dfrac{1999^2 - 1}{1998}$ 的值，並寫出所使用的乘法公式。",
          "answerTextZh": "$2000$",
          "solutionZh": "<p>利用平方差公式 $a^2 - b^2 = (a - b)(a + b)$：$1999^2 - 1^2 = (1999 - 1)(1999 + 1) = 1998 \\times 2000$。</p><p>除以 $1998$：$\\dfrac{1998 \\times 2000}{1998} = 2000$。</p>",
          "trapZh": "把 $1$ 看成 $1^2$，就能直接用平方差公式約分。"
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
          "trap": "Always apply $\\sqrt{u^2} = |u|$ and verify the sign of $2 - \\sqrt{3}$ before dropping absolute value bars.",
          "promptZh": "化簡 $\\sqrt{48} - \\dfrac{6}{\\sqrt{3}} + \\sqrt{(2 - \\sqrt{3})^2}$ 為最簡根式。",
          "answerTextZh": "$2 + \\sqrt{3}$",
          "solutionZh": "<p>$\\sqrt{48} = 4\\sqrt{3}$，且 $\\dfrac{6}{\\sqrt{3}} = \\dfrac{6\\sqrt{3}}{3} = 2\\sqrt{3}$。</p><p>重點：$\\sqrt{(2 - \\sqrt{3})^2} = |2 - \\sqrt{3}| = 2 - \\sqrt{3}$（因為 $2 = \\sqrt{4} > \\sqrt{3}$）。</p><p>合併：$4\\sqrt{3} - 2\\sqrt{3} + 2 - \\sqrt{3} = 2 + \\sqrt{3}$。</p>",
          "trapZh": "永遠記得 $\\sqrt{u^2} = |u|$，先判斷 $2 - \\sqrt{3}$ 的正負再去掉絕對值。"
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
          "trap": "Substitute $u = x - y$ to turn a 6-term expression into a clean 3-term perfect square!",
          "promptZh": "將下列兩式完全因式分解：$12x^2 - 7x - 10$ 與 $x^2 - 2xy + y^2 - 4x + 4y + 4$。",
          "answerTextZh": "$(3x + 2)(4x - 5)$ 與 $(x - y - 2)^2$",
          "solutionZh": "<p>第一式：十字交乘法 $12x^2 - 7x - 10 = (3x + 2)(4x - 5)$（$3(-5) + 4(2) = -7$）。</p><p>第二式：令 $u = x - y$，原式化為 $(x - y)^2 - 4(x - y) + 4 = u^2 - 4u + 4 = (u - 2)^2 = (x - y - 2)^2$。</p>",
          "trapZh": "把 $(x - y)$ 整體代換為 $u$，六項式立刻變成簡單的完全平方式！"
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
          "trap": "ALWAYS plug solutions back into the original denominators to catch extraneous roots!",
          "promptZh": "解分式方程式 $\\dfrac{x}{x - 2} + \\dfrac{2}{x + 1} = \\dfrac{6}{x^2 - x - 2}$，並說明為何其中一個候選解必須捨去（增根）。",
          "answerTextZh": "$x = -5$（$x = 2$ 為增根，必須捨去）",
          "solutionZh": "<p>注意 $x^2 - x - 2 = (x - 2)(x + 1)$，因此分母不得為零：$x \\ne 2$ 且 $x \\ne -1$。</p><p>兩邊同乘 $(x - 2)(x + 1)$：$x(x + 1) + 2(x - 2) = 6 \\implies x^2 + 3x - 4 = 6 \\implies x^2 + 3x - 10 = 0$。</p><p>因式分解：$(x + 5)(x - 2) = 0 \\implies x = -5$ 或 $x = 2$。</p><p>因為 $x = 2$ 會使原式分母 $x - 2 = 0$（無意義），為增根須捨去。唯一正解為 $x = -5$。</p>",
          "trapZh": "解分式方程式後，務必將解代回原分母檢查是否為零（排除增根）！"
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
          "trap": "When $a^4 + b^4$ has no obvious factors, add and subtract $2a^2 b^2$ to build a difference of squares!",
          "promptZh": "【挑戰題】將 $x^4 + 4$ 因式分解為兩個整係數二次多項式的乘積（Sophie Germain 恆等式），並利用此分解求出 $10{,}004$ 的質因數分解。",
          "answerTextZh": "$x^4 + 4 = (x^2 - 2x + 2)(x^2 + 2x + 2)$；$10{,}004 = 2^2 \\times 41 \\times 61$",
          "solutionZh": "<p>補項配成完全平方（加並減去 $4x^2$）：$x^4 + 4 = (x^4 + 4x^2 + 4) - 4x^2 = (x^2 + 2)^2 - (2x)^2$。</p><p>利用平方差公式分解：$(x^2 - 2x + 2)(x^2 + 2x + 2)$。</p><p>令 $x = 10$（因為 $10^4 + 4 = 10{,}004$）：$10{,}004 = (100 - 20 + 2)(100 + 20 + 2) = 82 \\times 122 = (2 \\cdot 41)(2 \\cdot 61) = 2^2 \\times 41 \\times 61$。</p>",
          "trapZh": "遇到 $a^4 + b^4$ 沒有明顯因式時，嘗試同時加上並減去 $2a^2 b^2$ 構造平方差！"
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
          "trap": "Watch the double negative: $+4 - (-25) = +29$!",
          "promptZh": "將 $(3x - 2)^2 - (x + 5)(x - 5)$ 展開化簡後，常數項為何？",
          "answerTextZh": "$29$",
          "solutionZh": "<p>展開：$(9x^2 - 12x + 4) - (x^2 - 25) = 8x^2 - 12x + 29$，常數項為 $29$。</p>",
          "trapZh": "小心負負得正：$+4 - (-25) = +29$！"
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
          "trap": "The shortest distance from a point to a line segment is the perpendicular altitude, found quickly via equal triangle areas.",
          "promptZh": "在直角坐標平面上，點 $A(-3, 1)$、點 $B(5, 7)$、點 $C(5, 1)$。請問點 $C$ 到線段 $AB$ 的最短距離為何？",
          "answerTextZh": "$4.8$",
          "solutionZh": "<p>$AC$ 為水平線段（長 $8$），$BC$ 為鉛直線段（長 $6$），故 $\\triangle ABC$ 為 $6\\text{-}8\\text{-}10$ 直角三角形，斜邊 $AB = 10$。</p><p>點 $C$ 到 $AB$ 的最短距離即斜邊上的高 $h$：$\\dfrac{1}{2}(6)(8) = \\dfrac{1}{2}(10)h \\implies h = 4.8$。</p>",
          "trapZh": "點到線段的最短距離就是垂直高，利用直角三角形的等面積法就能秒殺。"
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
          "trap": "Factor $x^4 - 1$ completely as a chain of differences of squares.",
          "promptZh": "下列哪一個多項式<strong>不是</strong> $x^4 - 1$ 的因式？",
          "answerTextZh": "$x^2 + x + 1$",
          "solutionZh": "<p>$x^4 - 1 = (x^2 - 1)(x^2 + 1) = (x - 1)(x + 1)(x^2 + 1)$，故 $x^2 + x + 1$ 不是其因式。</p>",
          "trapZh": "利用平方差連續分解 $x^4 - 1$ 至最簡因式。"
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
          "trap": "A uniform border adds $2w$ to both length and width.",
          "promptZh": "一張 $12\\text{ cm} \\times 8\\text{ cm}$ 的長方形相片鑲在寬度均勻為 $w\\text{ cm}$ 的相框內。若相框邊框本身的面積等於相片本身的面積，則 $w$ 的值為何？",
          "answerTextZh": "$2$",
          "solutionZh": "<p>相片面積 $= 12 \\times 8 = 96\\text{ cm}^2$。總面積（相片＋邊框）$= 2 \\times 96 = 192\\text{ cm}^2$。</p><p>$(12 + 2w)(8 + 2w) = 192 \\implies 4w^2 + 40w + 96 = 192 \\implies w^2 + 10w - 24 = 0$。</p><p>$(w + 12)(w - 2) = 0 \\implies w = 2\\text{ cm}$。</p>",
          "trapZh": "外框邊寬會在長與寬的兩側各增加 $w$，所以長與寬各增加 $2w$。"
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
          "trap": "Subtract adjacent cumulative frequencies—do not assume the last interval ($80$) is the largest!",
          "promptZh": "一份累積次數紀錄表顯示 $80$ 位參賽者的成績：未滿 $50$ 分 $10$ 人、未滿 $65$ 分 $28$ 人、未滿 $80$ 分 $62$ 人、未滿 $95$ 分 $80$ 人。請問哪一個分數區間的人數<strong>最多</strong>？",
          "answerTextZh": "$65\\text{–}80$",
          "solutionZh": "<p>各區間次數：$[35,50)$：$10$；$[50,65)$：$28 - 10 = 18$；$[65,80)$：$62 - 28 = 34$；$[80,95)$：$80 - 62 = 18$。</p><p>人數最多的是 $65\\text{–}80$ 區間（$34$ 人）。</p>",
          "trapZh": "必須將相鄰累積次數相減才能得到各區間人數，不可直接比較累積人數最大值！"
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
          "trap": "Watch the middle term of $(2x + 3)^2 = 4x^2 + 12x + 9$.",
          "promptZh": "已知 $P(x) = x^2 - 4x + 7$ 且 $Q(x) = 2x + 3$。將 $2x + 3$ 代入 $P$ 中的 $x$ 求複合多項式 $P(Q(x))$ 的標準式 $ax^2 + bx + c$，並求係數和 $a + b + c$。",
          "answerTextZh": "$P(Q(x)) = 4x^2 + 4x + 4$；$a + b + c = 12$",
          "solutionZh": "<p>$P(2x + 3) = (2x + 3)^2 - 4(2x + 3) + 7 = (4x^2 + 12x + 9) - (8x + 12) + 7 = 4x^2 + 4x + 4$。</p><p>係數和 $a + b + c = 4 + 4 + 4 = 12$。</p><p>（速解法：$a + b + c = P(Q(1)) = P(5) = 25 - 20 + 7 = 12$。）</p>",
          "trapZh": "展開 $(2x + 3)^2 = 4x^2 + 12x + 9$ 時別漏掉中間項 $12x$。"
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
          "trap": "Use signed coordinates for East/West and North/South so opposite directions add ($9 - (-3) = 12$).",
          "promptZh": "兩名登山客從同一營地出發。A 先向東走 $9\\text{ km}$，再向北走 $4\\text{ km}$；B 先向西走 $3\\text{ km}$，再向南走 $1\\text{ km}$。請問兩人目前的直線距離是多少公里？",
          "answerTextZh": "$13\\text{ km}$",
          "solutionZh": "<p>設營地為原點 $(0, 0)$：A 在 $(9, 4)$，B 在 $(-3, -1)$。</p><p>東西方向相差 $\\Delta x = 9 - (-3) = 12\\text{ km}$；南北方向相差 $\\Delta y = 4 - (-1) = 5\\text{ km}$。</p><p>直線距離 $= \\sqrt{12^2 + 5^2} = 13\\text{ km}$。</p>",
          "trapZh": "用正負坐標表示東/西與北/南，相反方向的位移才會正確相加（$9 - (-3) = 12$）。"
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
          "trap": "Factor $x^2 - 4$ into $(x - 2)(x + 2)$ to finish completely.",
          "promptZh": "將下列兩式完全因式分解：$8x^2 + 18x - 5$ 與 $x^3 + 3x^2 - 4x - 12$。",
          "answerTextZh": "$(2x + 5)(4x - 1)$ 與 $(x + 3)(x - 2)(x + 2)$",
          "solutionZh": "<p>第一式：十字交乘法 $8x^2 + 18x - 5 = (2x + 5)(4x - 1)$（$2(-1) + 4(5) = 18$）。</p><p>第二式：分組 $(x^3 + 3x^2) - (4x + 12) = x^2(x + 3) - 4(x + 3) = (x + 3)(x^2 - 4) = (x + 3)(x - 2)(x + 2)$。</p>",
          "trapZh": "分解出 $(x^2 - 4)$ 後還要再拆成 $(x - 2)(x + 2)$。"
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
          "trap": "Part (a) has TWO valid positive times (once going up, once coming down), while part (b) rejects $2 - \\sqrt{7} < 0$.",
          "promptZh": "一架無人機從離地 $15\\text{ m}$ 的平台垂直向上發射，經過 $t$ 秒後的高度 $h$（公尺）為 $h = -5t^2 + 20t + 15$。(a) 發射後幾秒時無人機的高度為 $30\\text{ m}$？(b) 發射後幾秒時無人機落地（$h = 0$）？",
          "answerTextZh": "(a) $t = 1\\text{ s}$ 與 $t = 3\\text{ s}$；(b) $t = 2 + \\sqrt{7}\\text{ s}$",
          "solutionZh": "<p>(a) 令 $-5t^2 + 20t + 15 = 30 \\implies t^2 - 4t + 3 = 0 \\implies (t - 1)(t - 3) = 0$，故 $t = 1$ 秒（上升時）與 $t = 3$ 秒（下降時）。</p><p>(b) 令 $-5t^2 + 20t + 15 = 0 \\implies t^2 - 4t - 3 = 0 \\implies t = 2 \\pm \\sqrt{7}$。因時間 $t > 0$，故 $t = 2 + \\sqrt{7}$ 秒。</p>",
          "trapZh": "(a) 小題有兩個正時間解（一上一下）；(b) 小題則須捨去負根 $2 - \\sqrt{7} < 0$。"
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
          "trap": "Convert cumulative relative frequencies into individual interval weights first, then compute the weighted average of midpoints.",
          "promptZh": "【挑戰題】某公司測試了 $200$ 顆電池並將壽命整理成累積相對次數折線圖：未滿 $20\\text{ h}$（$10\\%$）、未滿 $30\\text{ h}$（$35\\%$）、未滿 $40\\text{ h}$（$75\\%$）、未滿 $50\\text{ h}$（$95\\%$）、未滿 $60\\text{ h}$（$100\\%$）。(a) 壽命落在 $[30, 40)$ 小時的電池有幾顆？(b) 以各組組中點（$15, 25, 35, 45, 55$）估算電池壽命的<strong>平均數</strong>。",
          "answerTextZh": "(a) $80$ 顆電池；(b) $33.5$ 小時",
          "solutionZh": "<p>(a) $[30, 40)$ 的相對次數 $= 75\\% - 35\\% = 40\\%$，數量 $= 0.40 \\times 200 = 80$ 顆。</p><p>(b) 各組個別相對次數：$[10,20)$ 為 $10\\%$、$[20,30)$ 為 $25\\%$、$[30,40)$ 為 $40\\%$、$[40,50)$ 為 $20\\%$、$[50,60)$ 為 $5\\%$。</p><p>估計平均數 $= 0.10(15) + 0.25(25) + 0.40(35) + 0.20(45) + 0.05(55) = 1.5 + 6.25 + 14.0 + 9.0 + 2.75 = 33.5$ 小時。</p>",
          "trapZh": "先把累積相對次數還原成各組單獨的相對次數，再對組中點計算加權平均！"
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
          "trap": "Remember $(x+y)^2 - (x-y)^2 = 4xy$, NOT $2xy$!",
          "promptZh": "已知 $(x + y)^2 = 45$ 且 $(x - y)^2 = 13$，求 $xy$ 的值。",
          "answerTextZh": "$8$",
          "solutionZh": "<p>兩式相減：$(x + y)^2 - (x - y)^2 = 4xy$。</p><p>$45 - 13 = 4xy \\implies 32 = 4xy \\implies xy = 8$。</p>",
          "trapZh": "留意 $(x+y)^2 - (x-y)^2 = 4xy$，係數是 $4$ 不是 $2$！"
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
          "trap": "Combine radicals like $\\sqrt{8} + \\sqrt{32} = 6\\sqrt{2} = \\sqrt{72}$ to compare cleanly against $7 = \\sqrt{49}$ and $8 = \\sqrt{64}$.",
          "promptZh": "下列哪一個數介於 $7$ 與 $8$ 之間？",
          "answerTextZh": "$\\sqrt{12} + \\sqrt{18}$",
          "solutionZh": "<p>逐一檢驗：</p><p>• $\\sqrt{12} + \\sqrt{18} = 2\\sqrt{3} + 3\\sqrt{2} \\approx 3.464 + 4.243 = 7.707$（介於 $7$ 與 $8$ 之間）。</p><p>• $\\sqrt{20} + \\sqrt{24} > 4 + 4 = 8$。</p><p>• $\\sqrt{8} + \\sqrt{32} = 6\\sqrt{2} = \\sqrt{72} > 8$。</p><p>• $\\sqrt{98} - \\sqrt{18} = 7\\sqrt{2} - 3\\sqrt{2} = 4\\sqrt{2} = \\sqrt{32} < 6$。</p>",
          "trapZh": "先合併同類方根（如 $\\sqrt{8} + \\sqrt{32} = 6\\sqrt{2} = \\sqrt{72}$），再與 $7 = \\sqrt{49}$、$8 = \\sqrt{64}$ 比較最準確。"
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
          "trap": "Watch the negative sign when subtracting $b = -2$: $7 - (-2) = 9$, not $5$.",
          "promptZh": "已知 $x^2 + ax + 12$ 與 $x^2 + bx - 15$ 有共同的一次因式 $(x + 3)$，求 $a - b$ 的值。",
          "answerTextZh": "$9$",
          "solutionZh": "<p>因為 $(x + 3)$ 整除 $x^2 + ax + 12$，另一因式必為 $(x + 4)$（$3 \\times 4 = 12$），故 $a = 3 + 4 = 7$。</p><p>因為 $(x + 3)$ 整除 $x^2 + bx - 15$，另一因式必為 $(x - 5)$（$3 \\times (-5) = -15$），故 $b = 3 + (-5) = -2$。</p><p>因此 $a - b = 7 - (-2) = 9$。</p>",
          "trapZh": "計算 $a - b$ 時留意 $b = -2$ 的負號：$7 - (-2) = 9$，不是 $5$。"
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
          "trap": "Dividing by $(3x - 1)$ loses the root $x = \\frac{1}{3}$!",
          "promptZh": "方程式 $(3x - 1)(x + 4) = 2(3x - 1)$ 的所有解之和為何？",
          "answerTextZh": "$-\\dfrac{5}{3}$",
          "solutionZh": "<p>切勿兩邊同除以 $(3x - 1)$！將所有項移到同側再提公因式：</p><p>$(3x - 1)(x + 4) - 2(3x - 1) = 0 \\implies (3x - 1)(x + 2) = 0$。</p><p>兩解為 $x = \\dfrac{1}{3}$ 與 $x = -2$，和為 $\\dfrac{1}{3} + (-2) = -\\dfrac{5}{3}$。</p>",
          "trapZh": "兩邊直接除以 $(3x - 1)$ 會漏掉 $x = \\frac{1}{3}$ 這個解！"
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
          "trap": "Subtract the two cumulative counts ($108 - 63$) before dividing by $N = 150$.",
          "promptZh": "一份 $150$ 筆測驗成績的資料中，中位數落在 $70\\text{–}80$ 分組距。已知低於 $70$ 分的有 $63$ 人、低於 $80$ 分的有 $108$ 人，請問 $70\\text{–}80$ 分這一組的<strong>相對次數</strong>為何？",
          "answerTextZh": "$30\\%$",
          "solutionZh": "<p>$[70, 80)$ 組人數 $= 108 - 63 = 45$ 人。</p><p>相對次數 $= \\dfrac{45}{150} \\times 100\\% = 30\\%$。</p>",
          "trapZh": "先把兩個累積次數相減（$108 - 63$），再除以總人數 $150$。"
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
          "trap": "Watch signs on each subtraction step: $+5 - (-9) = +14$.",
          "promptZh": "求 $6x^3 + 7x^2 - 9x + 5$ 除以 $2x + 3$ 的商式與餘式。",
          "answerTextZh": "商式：$3x^2 - x - 3$；餘式：$14$",
          "solutionZh": "<p>使用多項式長除法：</p><p>$3x^2(2x + 3) = 6x^3 + 9x^2 \\to$ 相減得 $-2x^2 - 9x + 5$。</p><p>$-x(2x + 3) = -2x^2 - 3x \\to$ 相減得 $-6x + 5$。</p><p>$-3(2x + 3) = -6x - 9 \\to$ 相減得餘式 $5 - (-9) = 14$。</p>",
          "trapZh": "每一步相減都要留意正負號：$+5 - (-9) = +14$。"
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
          "trap": "Notice the two Pythagorean triples chained together: $(6, 8, 10)$ and $(10, 24, 26)$!",
          "promptZh": "一個長方體收納盒內部尺寸為 $6\\text{ cm} \\times 8\\text{ cm} \\times 24\\text{ cm}$。求 (a) $6\\text{ cm} \\times 8\\text{ cm}$ 底面的對角線長度；(b) 盒內所能容納最長直線線段的長度。",
          "answerTextZh": "(a) $10\\text{ cm}$；(b) $26\\text{ cm}$",
          "solutionZh": "<p>(a) 底面對角線 $= \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10\\text{ cm}$。</p><p>(b) 空間對角線 $= \\sqrt{10^2 + 24^2} = \\sqrt{100 + 576} = \\sqrt{676} = 26\\text{ cm}$。</p>",
          "trapZh": "此題串聯了兩組經典畢氏數：$(6, 8, 10)$ 與 $(10, 24, 26)$！"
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
          "trap": "Don't forget to factor out the common factor $5$ from $(10x + 5)$ at the very end!",
          "promptZh": "將 $9(2x - 1)^2 - 16(x + 2)^2$ 完全因式分解。",
          "answerTextZh": "$5(2x + 1)(2x - 11)$",
          "solutionZh": "<p>視為平方差 $A^2 - B^2$，其中 $A = 3(2x - 1) = 6x - 3$、$B = 4(x + 2) = 4x + 8$：</p><p>$(A + B)(A - B) = ((6x - 3) + (4x + 8))((6x - 3) - (4x + 8)) = (10x + 5)(2x - 11)$。</p><p>再從 $(10x + 5)$ 提出公因數 $5$：$5(2x + 1)(2x - 11)$。</p>",
          "trapZh": "最後別忘了從 $(10x + 5)$ 中再提出公因數 $5$！"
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
          "trap": "Add work RATES ($1/t + 1/(t+5) = 1/6$), not times ($t + (t+5) = 6$)!",
          "promptZh": "兩支水管同時注水可在 $6$ 小時內注滿一座水池。若單獨注水，小水管比大水管多花 $5$ 小時才能注滿。請問大水管單獨注滿水池需要幾小時？",
          "answerTextZh": "$10$ 小時",
          "solutionZh": "<p>設大水管單獨需 $t$ 小時（$t > 0$），則小水管需 $(t + 5)$ 小時。</p><p>合併注水速率：$\\dfrac{1}{t} + \\dfrac{1}{t + 5} = \\dfrac{1}{6}$。</p><p>同乘 $6t(t + 5)$：$6(t + 5) + 6t = t(t + 5) \\implies t^2 - 7t - 30 = 0 \\implies (t - 10)(t + 3) = 0$。</p><p>因 $t > 0$，故大水管單獨需 $10$ 小時（小水管需 $15$ 小時）。</p>",
          "trapZh": "工程問題要相加的是「工作效率」（$1/t + 1/(t+5) = 1/6$），而不是時間相加！"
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
          "trap": "Dividing the quadratic by $x$ reveals $x + 1/x = 5$, and squaring repeatedly climbs from degree $1 \\to 2 \\to 4$ in seconds!",
          "promptZh": "【挑戰題】設 $x$ 為正實數且滿足 $x^2 - 5x + 1 = 0$。請不使用一元二次方程式公式解，直接求下列精確值：<br>(a) $x + \\dfrac{1}{x}$<br>(b) $x^2 + \\dfrac{1}{x^2}$<br>(c) $x^4 + \\dfrac{1}{x^4}$",
          "answerTextZh": "(a) $5$；(b) $23$；(c) $527$",
          "solutionZh": "<p>(a) 因 $x > 0$（$x \\ne 0$），將 $x^2 - 5x + 1 = 0$ 兩邊同除以 $x$：$x - 5 + \\dfrac{1}{x} = 0 \\implies x + \\dfrac{1}{x} = 5$。</p><p>(b) 將 (a) 兩邊平方：$\\left(x + \\dfrac{1}{x}\\right)^2 = x^2 + 2 + \\dfrac{1}{x^2} = 25 \\implies x^2 + \\dfrac{1}{x^2} = 23$。</p><p>(c) 將 (b) 兩邊平方：$\\left(x^2 + \\dfrac{1}{x^2}\\right)^2 = x^4 + 2 + \\dfrac{1}{x^4} = 23^2 = 529 \\implies x^4 + \\dfrac{1}{x^4} = 527$。</p>",
          "trapZh": "將二次式同除以 $x$ 立即得到 $x + 1/x = 5$，再連續平方就能從 $1$ 次方一路推到 $2$ 次與 $4$ 次方！"
        }
      ]
    }
  ]
};
