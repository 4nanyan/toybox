// ACCA MA part B2: Analytical techniques in budgeting and forecasting. Original content (see acca/tools/FORMAT.md).
(window.ACCA_MA_DATA = window.ACCA_MA_DATA || {}).b2 = {
  "lessons": {
    "b2a": {
      "cap": "Linear functions",
      "tldr": "A straight line is y = a + bx: a is where it meets the y axis (fixed cost), b its slope (variable cost per unit).",
      "icon": "chart",
      "points": [
        {
          "h": "The equation",
          "t": "Every straight line can be written **y = a + bx**. **x** is the **independent** variable (activity, such as units or hours) and **y** the **dependent** variable (total cost or revenue)."
        },
        {
          "h": "a: the intercept",
          "t": "**a** is the value of y when x is nil: where the line crosses the **y axis**. For a total cost line it is the **fixed cost** for the period."
        },
        {
          "h": "b: the gradient",
          "t": "**b** is how much y changes when x rises by one: the **slope**. For a cost line it is the **variable cost per unit**. A positive b slopes up, a negative b slopes down, b = 0 is flat."
        },
        {
          "h": "Finding b from two points",
          "t": "Take any two points on the line: **b = change in y ÷ change in x**. Then put one point back into y = a + bx to find **a**."
        },
        {
          "h": "Cost behaviour as lines",
          "t": "Fixed cost: y = a (b = 0). Variable cost: y = bx (a = 0, starts at the origin). Semi-variable: y = a + bx. Sales revenue at a set price p: **y = px**."
        },
        {
          "h": "Using the line",
          "t": "Put the activity into the equation to get a budget or a forecast. Average cost per unit = **a ÷ x + b**, so it falls as output rises, while b stays the same."
        },
        {
          "h": "What linear assumes",
          "t": "One constant **b** over the whole range: no bulk discounts, overtime premiums or steps in fixed cost. Outside the range where that holds, a straight line is only an approximation."
        }
      ],
      "visual": {
        "kind": "curve",
        "title": "Three cost lines",
        "x": "Activity (x)",
        "y": "Total cost (y)",
        "lines": [
          {
            "label": "Fixed: y = a",
            "shape": "fixed"
          },
          {
            "label": "Variable: y = bx",
            "shape": "variable"
          },
          {
            "label": "Semi-variable: y = a + bx",
            "shape": "semi"
          }
        ],
        "note": "a is where a line meets the y axis; b is how steeply it rises."
      },
      "terms": [
        {
          "t": "Linear function",
          "d": "A relationship whose graph is a straight line, written y = a + bx."
        },
        {
          "t": "Independent variable (x)",
          "d": "The variable whose value is chosen or known, such as output; it goes on the horizontal axis."
        },
        {
          "t": "Dependent variable (y)",
          "d": "The variable whose value depends on x, such as total cost; it goes on the vertical axis."
        },
        {
          "t": "Intercept (a)",
          "d": "The value of y when x is nil: where the line crosses the y axis."
        },
        {
          "t": "Gradient (b)",
          "d": "The change in y for each one-unit rise in x: the slope of the line."
        }
      ],
      "example": {
        "scenario": "Tallis Ltd's total production cost is $14,000 at 2,000 units and $20,000 at 3,500 units, and it behaves as a straight line. Find the equation and the cost of 3,000 units.",
        "steps": [
          "b = change in cost ÷ change in units = (20,000 − 14,000) ÷ (3,500 − 2,000) = 6,000 ÷ 1,500 = $4 a unit.",
          "a = 14,000 − 4 × 2,000 = 14,000 − 8,000 = $6,000.",
          "Equation: y = 6,000 + 4x.",
          "At 3,000 units: y = 6,000 + 4 × 3,000 = $18,000."
        ],
        "answer": "y = 6,000 + 4x, so 3,000 units cost $18,000 (fixed $6,000 plus variable $12,000)."
      },
      "traps": [
        {
          "wrong": "a is where the line meets the x axis.",
          "right": "a is the value of y when x is nil: where the line crosses the y (vertical) axis."
        },
        {
          "wrong": "Total cost ÷ units gives b.",
          "right": "That is the average cost per unit; b is the change in cost ÷ the change in units."
        },
        {
          "wrong": "Doubling x doubles y.",
          "right": "Only when a = 0. With a fixed part, y rises by less than double."
        }
      ],
      "check": {
        "q": "A cost is described by y = 3,000 + 7x, where x is units made. What is the variable cost per unit?",
        "options": [
          "$3,000",
          "$7",
          "$3,007"
        ],
        "answer": 1,
        "why": "In y = a + bx, b (here 7) is the gradient: the variable cost per unit. 3,000 is a, the fixed cost."
      }
    },
    "b2b": {
      "cap": "High-low method",
      "tldr": "Take the highest and lowest activity: the change in cost ÷ the change in activity is the variable rate; the rest is fixed.",
      "icon": "arrows",
      "points": [
        {
          "h": "Pick by activity",
          "t": "Choose the periods with the **highest and lowest activity** (units or hours), **not** the highest and lowest cost. The two costs may not be the highest and lowest costs."
        },
        {
          "h": "Variable cost per unit",
          "t": "**b = (cost at high − cost at low) ÷ (activity at high − activity at low).** Fixed costs are the same at both levels, so the whole difference in cost is variable."
        },
        {
          "h": "Fixed cost",
          "t": "Put b into either level: **fixed cost = total cost − b × activity**. Both levels give the same answer, which is a quick check."
        },
        {
          "h": "Forecast",
          "t": "Total cost = fixed cost + b × the activity planned. Most reliable for activity **within** the range of the data."
        },
        {
          "h": "Stepped fixed costs",
          "t": "If fixed costs rise by a step between the two levels, **take the step off the high cost** first, so both levels carry the same fixed cost. Then work as usual and add the step back for forecasts above it."
        },
        {
          "h": "A change in variable cost",
          "t": "If the variable rate changes between the levels (a bulk discount, say), write each level as **F + rate × units** with the right rate, and solve the two equations together."
        },
        {
          "h": "Strengths",
          "t": "**Quick, simple and cheap**: anyone can apply it with a calculator, and it needs only two figures."
        },
        {
          "h": "Weaknesses",
          "t": "It uses **only two observations**, which may be **untypical** (an outlier); it **assumes a straight line** between them; it gives no measure of reliability; and past costs may not hold in future."
        }
      ],
      "visual": {
        "kind": "chart",
        "type": "scatter",
        "title": "High-low uses only the two end points",
        "x": "Units (000)",
        "y": "Total cost ($000)",
        "series": [
          {
            "label": "Monthly costs",
            "points": [
              [
                3,
                20
              ],
              [
                4,
                23
              ],
              [
                4.8,
                25.2
              ],
              [
                5.8,
                31.4
              ],
              [
                6.5,
                30.5
              ]
            ]
          },
          {
            "label": "High-low line",
            "points": [
              [
                3,
                20
              ],
              [
                6.5,
                30.5
              ]
            ]
          }
        ],
        "note": "The line joins the lowest and highest activity (3,000 and 6,500 units), not the highest cost."
      },
      "terms": [
        {
          "t": "High-low method",
          "d": "A way to split a semi-variable cost using only the periods of highest and lowest activity."
        },
        {
          "t": "Semi-variable cost",
          "d": "A cost with a fixed part and a variable part, such as electricity with a standing charge."
        },
        {
          "t": "Stepped fixed cost",
          "d": "A fixed cost that stays flat over a range of activity, then jumps to a new level."
        },
        {
          "t": "Outlier",
          "d": "An observation far from the general pattern, often caused by something unusual in that period."
        }
      ],
      "example": {
        "scenario": "Pemberton Ltd's costs are $50,000 at 10,000 units and $78,000 at 18,000 units. Above 15,000 units, an extra supervisor adds $8,000 of fixed cost. Find the variable cost per unit and the cost of 16,000 units.",
        "steps": [
          "Remove the step from the high level: 78,000 − 8,000 = $70,000.",
          "b = (70,000 − 50,000) ÷ (18,000 − 10,000) = 20,000 ÷ 8,000 = $2.50 a unit.",
          "Fixed cost up to 15,000 units = 50,000 − 2.50 × 10,000 = $25,000; above 15,000 units = 25,000 + 8,000 = $33,000.",
          "Cost of 16,000 units = 33,000 + 2.50 × 16,000 = $73,000."
        ],
        "answer": "Variable cost $2.50 a unit; 16,000 units cost $73,000. Ignoring the step would have given $3.50 a unit."
      },
      "traps": [
        {
          "wrong": "Use the months with the highest and lowest cost.",
          "right": "Choose by activity; cost is what you are trying to explain."
        },
        {
          "wrong": "The difference in cost includes the step.",
          "right": "Take a stepped fixed cost off the high level first, or it is counted as variable."
        },
        {
          "wrong": "Two points are enough to trust the answer.",
          "right": "Either point may be untypical; high-low ignores every other observation."
        }
      ],
      "check": {
        "q": "In the high-low method, how are the two observations chosen?",
        "options": [
          "Highest and lowest total cost",
          "Highest and lowest activity",
          "First and last period"
        ],
        "answer": 1,
        "why": "Activity is the independent variable, so the method uses the periods of highest and lowest activity, whatever their costs."
      }
    },
    "b2c": {
      "cap": "Correlation",
      "tldr": "A scatter diagram shows how two variables move together; r measures how close to a straight line, r² how much of y x explains.",
      "icon": "search",
      "points": [
        {
          "h": "Scatter diagram",
          "t": "Plot each pair of observations as a point: the **independent** variable (x, such as output) across, the **dependent** variable (y, such as cost) up. The pattern shows whether a relationship exists."
        },
        {
          "h": "Line of best fit by eye",
          "t": "Draw a straight line through the middle of the points, with about as many above as below, passing through the **mean point (x̄, ȳ)**. Quick, but **subjective**: two people draw different lines."
        },
        {
          "h": "Correlation",
          "t": "**Positive**: y rises as x rises. **Negative**: y falls as x rises. **Perfect**: all points on a line. **None**: no pattern. Strong correlation is points close to a line."
        },
        {
          "h": "The coefficient r",
          "t": "**r = (nΣxy − ΣxΣy) ÷ √[(nΣx² − (Σx)²)(nΣy² − (Σy)²)]**, from the formulae sheet. It lies between **−1 and +1**: near ±1 is strong, near 0 is weak or none."
        },
        {
          "h": "Coefficient of determination",
          "t": "**r²** is the share of the variation in y that is **explained** by the variation in x. r = 0.9 gives r² = 0.81: 81% explained, 19% due to other factors."
        },
        {
          "h": "Correlation is not cause",
          "t": "A high r shows the two variables move together in a **linear** way. It does not prove x causes y: both may follow a third factor, or the link may be chance in a small sample."
        },
        {
          "h": "Sign and strength",
          "t": "The sign of r shows the **direction**; its size shows the **strength**. r = −0.95 is stronger than r = +0.6. r² is never negative, so it hides the direction."
        }
      ],
      "visual": {
        "kind": "chart",
        "type": "scatter",
        "title": "Strong positive correlation",
        "x": "Advertising ($000)",
        "y": "Sales ($000)",
        "series": [
          {
            "label": "Months",
            "points": [
              [
                3,
                17
              ],
              [
                5,
                16
              ],
              [
                6,
                25
              ],
              [
                8,
                21
              ],
              [
                10,
                34
              ],
              [
                12,
                33
              ]
            ]
          }
        ],
        "note": "The points rise from left to right, not perfectly: r is about 0.88."
      },
      "terms": [
        {
          "t": "Scatter diagram",
          "d": "A graph of paired observations, one point per pair, to show whether two variables are related."
        },
        {
          "t": "Correlation",
          "d": "The degree to which two variables change together in a linear way."
        },
        {
          "t": "Correlation coefficient (r)",
          "d": "A measure of the strength and direction of linear correlation, from −1 to +1."
        },
        {
          "t": "Coefficient of determination (r²)",
          "d": "The proportion of the variation in y explained by the variation in x."
        },
        {
          "t": "Spurious correlation",
          "d": "Correlation with no direct cause between the two variables, from chance or a third factor."
        }
      ],
      "example": {
        "scenario": "Ardley Ltd has four months of data: advertising x ($000) 1, 2, 3, 4 and sales y ($000) 10, 13, 13, 18. Find r and r².",
        "steps": [
          "Sums: n = 4, Σx = 10, Σy = 54, Σxy = 147, Σx² = 30, Σy² = 762.",
          "nΣxy − ΣxΣy = 4 × 147 − 10 × 54 = 588 − 540 = 48.",
          "nΣx² − (Σx)² = 120 − 100 = 20; nΣy² − (Σy)² = 3,048 − 2,916 = 132.",
          "r = 48 ÷ √(20 × 132) = 48 ÷ √2,640 = 48 ÷ 51.38 = 0.93.",
          "r² = 0.934² = 0.87."
        ],
        "answer": "r = 0.93: strong positive correlation. About 87% of the change in sales is explained by advertising."
      },
      "traps": [
        {
          "wrong": "r = 0.9 means 90% of y is explained.",
          "right": "The explained share is r² = 0.81, or 81%."
        },
        {
          "wrong": "A high r proves that x causes y.",
          "right": "It shows only that they move together; a third factor or chance may be behind it."
        },
        {
          "wrong": "r = −0.9 is weak because it is negative.",
          "right": "The sign is the direction; −0.9 is a strong negative correlation."
        }
      ],
      "check": {
        "q": "As a firm's prices rise, the units it sells tend to fall, with the points close to a straight line. Which value of r fits best?",
        "options": [
          "+0.92",
          "−0.92",
          "−0.15"
        ],
        "answer": 1,
        "why": "y falls as x rises, so the correlation is negative, and points close to a line make it strong: near −1."
      }
    },
    "b2d": {
      "cap": "Regression",
      "tldr": "Least squares regression finds the a and b of the line that best fits all the data; use it to forecast, best within the data's range.",
      "icon": "growth",
      "points": [
        {
          "h": "What it does",
          "t": "**Linear regression** (least squares) finds the straight line y = a + bx that **minimises the sum of the squared vertical distances** of the points from it. Unlike high-low, it uses **every** observation."
        },
        {
          "h": "b first",
          "t": "**b = (nΣxy − ΣxΣy) ÷ (nΣx² − (Σx)²)**, from the formulae sheet. Its numerator is the same as r's."
        },
        {
          "h": "Then a",
          "t": "**a = Σy ÷ n − b × Σx ÷ n**, so the line passes through the mean point (x̄, ȳ). Use the unrounded b when working out a."
        },
        {
          "h": "Forecasting",
          "t": "Put the planned x into **y = a + bx**. For costs, a estimates the fixed cost and b the variable cost per unit. For sales against time, x is the period number (1, 2, 3 ...)."
        },
        {
          "h": "Interpolation and extrapolation",
          "t": "A forecast for an x **inside** the range of the data (**interpolation**) is more reliable than one **outside** it (**extrapolation**), where the line may no longer hold."
        },
        {
          "h": "How far to trust it",
          "t": "More reliable when **r is close to ±1**, there are **many observations**, and conditions do not change. r² says how much of y the line explains."
        },
        {
          "h": "Limits",
          "t": "It **assumes a linear** relationship and that the **past pattern continues**; it ignores factors other than x (inflation, new technology, competitors); and a few data points or an outlier can distort it."
        }
      ],
      "visual": {
        "kind": "chart",
        "type": "scatter",
        "title": "Regression line through all the points",
        "x": "Output (000 units)",
        "y": "Cost ($000)",
        "series": [
          {
            "label": "Months",
            "points": [
              [
                4,
                31
              ],
              [
                6,
                42
              ],
              [
                7,
                41
              ],
              [
                9,
                51
              ],
              [
                10,
                48
              ]
            ]
          },
          {
            "label": "y = 21 + 3x",
            "points": [
              [
                4,
                33
              ],
              [
                10,
                51
              ]
            ]
          }
        ],
        "note": "The fitted line uses every month; high-low would use only the 4 and 10 points."
      },
      "terms": [
        {
          "t": "Least squares regression",
          "d": "A method that fits the line minimising the sum of the squared vertical deviations of the points."
        },
        {
          "t": "Interpolation",
          "d": "Forecasting for a value of x within the range of the data used."
        },
        {
          "t": "Extrapolation",
          "d": "Forecasting for a value of x outside the range of the data used; less reliable."
        },
        {
          "t": "Mean point",
          "d": "The point (x̄, ȳ); the regression line always passes through it."
        }
      ],
      "example": {
        "scenario": "Corbin Ltd's monthly output x (000 units) and cost y ($000): n = 5, Σx = 36, Σy = 213, Σxy = 1,602, Σx² = 282. Find the line and forecast the cost of 8,000 units.",
        "steps": [
          "nΣxy − ΣxΣy = 5 × 1,602 − 36 × 213 = 8,010 − 7,668 = 342.",
          "nΣx² − (Σx)² = 5 × 282 − 36² = 1,410 − 1,296 = 114.",
          "b = 342 ÷ 114 = 3.",
          "a = 213 ÷ 5 − 3 × 36 ÷ 5 = 42.6 − 21.6 = 21.",
          "Line: y = 21 + 3x. At x = 8: y = 21 + 24 = 45, so $45,000."
        ],
        "answer": "y = 21 + 3x ($000): fixed cost about $21,000 a month, variable cost $3 a unit; 8,000 units cost about $45,000."
      },
      "traps": [
        {
          "wrong": "a = Σy − bΣx.",
          "right": "Divide both sums by n: a = Σy ÷ n − b × Σx ÷ n."
        },
        {
          "wrong": "The denominator of b is nΣx² − Σx².",
          "right": "It is nΣx² minus (Σx)², the square of the total."
        },
        {
          "wrong": "The line fits, so any forecast is safe.",
          "right": "Forecasts outside the data's range (extrapolation) are much less reliable."
        }
      ],
      "check": {
        "q": "A regression of cost on output gives y = 5,000 + 2x. What does 5,000 estimate?",
        "options": [
          "The variable cost per unit",
          "The fixed cost for the period",
          "The cost at average output"
        ],
        "answer": 1,
        "why": "a is the cost when output is nil, so it estimates the fixed cost per period; b (2) is the variable cost per unit."
      }
    },
    "b2e": {
      "cap": "Adjusting for prices",
      "tldr": "Restate figures to one price level with an index (× new index ÷ old index) before comparing them, splitting costs or forecasting.",
      "icon": "money",
      "points": [
        {
          "h": "Why adjust",
          "t": "Costs and revenues from different periods are in **different prices**. Compare them, or split them with high-low or regression, only after putting them on **one price level**."
        },
        {
          "h": "To a later price level",
          "t": "**Figure × (index of the later period ÷ index of its own period).** A cost of $50,000 when the index was 100 is $55,000 at an index of 110."
        },
        {
          "h": "Back to an earlier level",
          "t": "**Figure × (index of the earlier period ÷ index of its own period).** This removes inflation to show **real** change, also called deflating."
        },
        {
          "h": "Real and money terms",
          "t": "**Money** (nominal) terms are the amounts actually paid or received. **Real** terms are those amounts restated to one period's prices. Real growth = money growth with inflation taken out."
        },
        {
          "h": "High-low and regression",
          "t": "Restate every cost to the **same index** first. Otherwise part of the rise from inflation is wrongly treated as variable cost. Then reflate the fixed and variable costs to the forecast period's prices."
        },
        {
          "h": "Forecasting with a rate",
          "t": "Inflation of r% a year for n years multiplies a cost by **(1 + r)ⁿ**, not by 1 + n × r: each year's rise is on the already higher figure."
        },
        {
          "h": "Which index",
          "t": "Use the index for the item itself (a **specific** price index, such as for steel or wages) where one exists; a **general** index (consumer prices) only shows the average change."
        }
      ],
      "visual": {
        "kind": "flow",
        "title": "Splitting costs from years with inflation",
        "steps": [
          {
            "h": "Restate",
            "t": "Every cost to one year's prices with the index"
          },
          {
            "h": "Split",
            "t": "High-low or regression on the restated costs"
          },
          {
            "h": "Reflate",
            "t": "Fixed and variable costs to the forecast year's prices"
          },
          {
            "h": "Forecast",
            "t": "Fixed + variable rate × planned activity"
          }
        ]
      },
      "terms": [
        {
          "t": "Price index",
          "d": "A number showing prices in a period relative to a base period set at 100."
        },
        {
          "t": "Money terms",
          "d": "Amounts as actually paid or received, including the effect of inflation."
        },
        {
          "t": "Real terms",
          "d": "Amounts restated to one period's prices, so the effect of inflation is removed."
        },
        {
          "t": "Specific price index",
          "d": "An index of the prices of one item or group, such as building materials or wages."
        }
      ],
      "example": {
        "scenario": "Hartwell Ltd made 10,000 units for $80,000 in 2024 (index 100) and 14,000 units for $105,000 in 2025 (index 105). The index for 2026 is forecast at 110. Forecast the cost of 15,000 units in 2026.",
        "steps": [
          "Restate 2024 to 2025 prices: 80,000 × 105 ÷ 100 = $84,000.",
          "b = (105,000 − 84,000) ÷ (14,000 − 10,000) = 21,000 ÷ 4,000 = $5.25 a unit at 2025 prices.",
          "Fixed cost = 105,000 − 5.25 × 14,000 = $31,500 at 2025 prices.",
          "Reflate to 2026: b = 5.25 × 110 ÷ 105 = $5.50; fixed = 31,500 × 110 ÷ 105 = $33,000.",
          "Cost of 15,000 units = 33,000 + 5.50 × 15,000 = $115,500."
        ],
        "answer": "$115,500. Without restating, b would be $6.25 and inflation would have been counted as variable cost."
      },
      "traps": [
        {
          "wrong": "Index up from 90 to 117, so prices rose 27%.",
          "right": "Points are not per cent: 117 ÷ 90 = 1.30, a 30% rise."
        },
        {
          "wrong": "Two years at 4% is 8%.",
          "right": "Compound it: 1.04² = 1.0816, an 8.16% rise."
        },
        {
          "wrong": "Divide by the new index to bring a cost up to date.",
          "right": "Multiply by the new index and divide by the old one."
        }
      ],
      "check": {
        "q": "A cost was $20,000 when a price index stood at 100. The index is now 115. What is the cost at today's prices?",
        "options": [
          "$17,391",
          "$20,115",
          "$23,000"
        ],
        "answer": 2,
        "why": "Restate to today's prices by multiplying by the new index over the old: 20,000 × 115 ÷ 100 = $23,000."
      }
    },
    "b2f": {
      "cap": "Time series parts",
      "tldr": "A time series splits into trend, seasonal, cyclical and random parts; it forecasts by assuming the past pattern carries on.",
      "icon": "chart",
      "points": [
        {
          "h": "What a time series is",
          "t": "A set of values of one variable recorded at **equal intervals** over time: sales each quarter, calls each day, output each month. It is usually drawn as a line graph with time along the bottom."
        },
        {
          "h": "Trend",
          "t": "The **underlying long-term movement** once the short-term ups and downs are removed: steady growth, decline or no change. It is found by moving averages, by regression or by eye."
        },
        {
          "h": "Seasonal variation",
          "t": "A **regular pattern that repeats within a fixed period**, usually a year: more ice cream in summer, more heating oil in winter. Weekly or daily patterns count too, such as busy weekends."
        },
        {
          "h": "Cyclical variation",
          "t": "A **longer wave**, over several years, linked to the economy or the industry's own cycle: booms and recessions. It is hard to measure, as a series rarely covers many cycles."
        },
        {
          "h": "Random variation",
          "t": "What is left once trend, seasonal and cyclical parts are removed: **one-off, unpredictable** events such as a strike, a flood or a fire. It cannot be forecast and is assumed to average out."
        },
        {
          "h": "Two models",
          "t": "**Additive**: Y = T + S + R, seasonal variation a fixed amount above or below trend. **Multiplicative**: Y = T × S × R, seasonal variation a proportion of trend, so the swings grow as the trend grows."
        },
        {
          "h": "Strengths",
          "t": "Uses data the business already holds, is cheap and simple, and shows the trend and the seasonal pattern clearly, which helps plan production, staff and cash."
        },
        {
          "h": "Limits",
          "t": "It **assumes the past pattern continues**; it says nothing about **why** values changed; the further ahead, the less reliable; seasonal patterns can shift; random events and new conditions (a rival, a law) are not foreseen."
        }
      ],
      "visual": {
        "kind": "chart",
        "type": "line",
        "title": "Quarterly sales and their trend",
        "x": "Quarter",
        "y": "Sales (units)",
        "series": [
          {
            "label": "Actual",
            "points": [
              [
                1,
                82
              ],
              [
                2,
                104
              ],
              [
                3,
                126
              ],
              [
                4,
                88
              ],
              [
                5,
                94
              ],
              [
                6,
                116
              ],
              [
                7,
                138
              ],
              [
                8,
                100
              ],
              [
                9,
                106
              ],
              [
                10,
                128
              ],
              [
                11,
                150
              ],
              [
                12,
                112
              ]
            ]
          },
          {
            "label": "Trend",
            "points": [
              [
                1,
                96
              ],
              [
                12,
                129
              ]
            ]
          }
        ],
        "note": "The trend rises 3 units a quarter; each third quarter sits well above it and each first and fourth quarter below it: a seasonal pattern."
      },
      "terms": [
        {
          "t": "Time series",
          "d": "Values of a variable recorded at equal intervals of time."
        },
        {
          "t": "Trend",
          "d": "The underlying long-term direction of a time series."
        },
        {
          "t": "Seasonal variation",
          "d": "A short-term pattern that repeats regularly within a year, week or day."
        },
        {
          "t": "Cyclical variation",
          "d": "A wave lasting several years, linked to economic or industry cycles."
        },
        {
          "t": "Random (residual) variation",
          "d": "Irregular, one-off movement that cannot be predicted."
        },
        {
          "t": "Additive model",
          "d": "Actual value = trend + seasonal variation + random variation."
        },
        {
          "t": "Multiplicative model",
          "d": "Actual value = trend × seasonal index × random factor."
        }
      ],
      "example": {
        "scenario": "Tamsin runs a garden centre. Sales in the summer quarter were $96,000; the trend for that quarter is $80,000 and the additive seasonal variation for summer is +$14,000.",
        "steps": [
          "Additive model: Y = T + S + R.",
          "Trend plus seasonal variation = 80,000 + 14,000 = $94,000.",
          "Random variation = 96,000 − 94,000 = +$2,000.",
          "Read: summer is normally $14,000 above trend; this year a further $2,000 came from something one-off."
        ],
        "answer": "Of the $16,000 above trend, $14,000 is the usual summer effect and $2,000 is random."
      },
      "traps": [
        {
          "wrong": "Any rise in sales shows a rising trend.",
          "right": "A December rise may be purely seasonal; compare like with like or remove the seasonal part first."
        },
        {
          "wrong": "Seasonal means the four seasons of the year.",
          "right": "Any regular short pattern counts, including days of the week or hours of the day."
        },
        {
          "wrong": "Cyclical and seasonal are the same thing.",
          "right": "Seasonal repeats within a year (or shorter); cyclical waves last several years."
        },
        {
          "wrong": "Time series explains the causes of change.",
          "right": "It only describes the pattern; it does not say why it happened."
        }
      ],
      "check": {
        "q": "A taxi firm is always busiest on Friday and Saturday nights. Which part of a time series is this?",
        "options": [
          "Trend",
          "Seasonal variation",
          "Cyclical variation"
        ],
        "answer": 1,
        "why": "A pattern that repeats regularly within a short fixed period, here each week, is a seasonal variation."
      }
    },
    "b2g": {
      "cap": "Trend and seasonals",
      "tldr": "Moving averages give the trend; actual minus trend (or actual over trend) gives the seasonal variation; forecast trend then adjust it.",
      "icon": "growth",
      "points": [
        {
          "h": "Moving averages",
          "t": "Average a run of values the **length of one seasonal cycle** (3 for a three-period pattern, 4 for quarters, 7 for days of the week), then move along one period. Each average is a trend value."
        },
        {
          "h": "Odd period",
          "t": "With an odd number of periods, such as 3, the average sits **against the middle period**: the average of years 1-3 is the trend for year 2."
        },
        {
          "h": "Even period: centre it",
          "t": "A 4-quarter average falls **between** two quarters. Average two neighbouring 4-quarter averages to get a **centred** trend value against a real quarter."
        },
        {
          "h": "Seasonal variation",
          "t": "**Additive**: actual − trend. **Multiplicative**: actual ÷ trend (an index such as 1.08). Average the figures for each season over the years to smooth out random effects."
        },
        {
          "h": "Adjust the seasonals",
          "t": "Additive variations should **add up to zero** over a cycle; multiplicative indices should **add up to the number of seasons** (4 for quarters). Share any difference equally."
        },
        {
          "h": "Forecast the trend",
          "t": "Extend the trend: use the **average change per period** (last trend − first trend, divided by the number of gaps between them) or a regression line such as T = a + bt."
        },
        {
          "h": "Then add the season",
          "t": "**Additive**: forecast = trend + seasonal variation. **Multiplicative**: forecast = trend × seasonal index. Count the periods carefully to the one being forecast."
        },
        {
          "h": "Deseasonalise",
          "t": "To show the underlying level, remove the seasonal effect: **actual − variation** (additive) or **actual ÷ index** (multiplicative)."
        }
      ],
      "visual": {
        "kind": "flow",
        "title": "From data to forecast",
        "steps": [
          {
            "h": "Moving averages",
            "t": "Over one seasonal cycle, centred if the period is even"
          },
          {
            "h": "Seasonal variations",
            "t": "Actual minus trend, or actual divided by trend"
          },
          {
            "h": "Average and adjust",
            "t": "Sum to zero (additive) or to the number of seasons"
          },
          {
            "h": "Extend the trend",
            "t": "Average change per period, or a regression line"
          },
          {
            "h": "Forecast",
            "t": "Trend plus variation, or trend times index"
          }
        ]
      },
      "terms": [
        {
          "t": "Moving average",
          "d": "The average of a fixed number of consecutive values, recalculated as the run moves on one period."
        },
        {
          "t": "Centred moving average",
          "d": "The average of two neighbouring even-period moving averages, placed against a real period."
        },
        {
          "t": "Seasonal index",
          "d": "In the multiplicative model, actual divided by trend for a season, such as 0.85 or 1.20."
        },
        {
          "t": "Deseasonalised (seasonally adjusted) data",
          "d": "Actual figures with the normal seasonal effect taken out."
        },
        {
          "t": "Extrapolation",
          "d": "Extending a trend beyond the data it was found from."
        }
      ],
      "example": {
        "scenario": "Brannock Ltd's quarterly sales (units): Q1 300, Q2 380, Q3 420, Q4 340, then Q1 316. Forecast the trend and sales for later quarters.",
        "steps": [
          "First 4-quarter total: 300 + 380 + 420 + 340 = 1,440; average 360 (between Q2 and Q3).",
          "Next total: 380 + 420 + 340 + 316 = 1,456; average 364 (between Q3 and Q4).",
          "Centred trend for Q3 = (360 + 364) ÷ 2 = 362.",
          "Additive seasonal variation for Q3 = 420 − 362 = +58; multiplicative = 420 ÷ 362 = 1.16.",
          "Suppose the trend rises 4 units a quarter: the trend for Q3 a year later = 362 + 4 × 4 = 378.",
          "Additive forecast = 378 + 58 = 436 units; multiplicative forecast = 378 × 1.16 = 438 units."
        ],
        "answer": "Trend 362 for Q3; next year's Q3 forecast about 436 units (additive) or 438 units (multiplicative)."
      },
      "traps": [
        {
          "wrong": "A 4-quarter average belongs to the fourth quarter.",
          "right": "It sits between the second and third quarters of its run; centre it."
        },
        {
          "wrong": "Use a 3-period average for quarterly data.",
          "right": "The period must match the seasonal cycle: 4 for quarters."
        },
        {
          "wrong": "Divide the trend change by the number of trend values.",
          "right": "Divide by the number of gaps between the first and last value: one fewer."
        },
        {
          "wrong": "Add a multiplicative index to the trend.",
          "right": "Multiply the trend by the index; add only additive variations."
        }
      ],
      "check": {
        "q": "Trend for a quarter 500 units, additive seasonal variation −30. What is the forecast?",
        "options": [
          "470 units",
          "500 units",
          "530 units"
        ],
        "answer": 0,
        "why": "Additive model: forecast = trend + seasonal variation = 500 + (−30) = 470 units."
      }
    },
    "b2h": {
      "cap": "Index numbers",
      "tldr": "An index compares a value with a base period set at 100; Laspeyre weights by base quantities, Paasche by current quantities.",
      "icon": "layers",
      "points": [
        {
          "h": "What an index shows",
          "t": "How a price, quantity or value has changed against a **base period**, set at 100. An index of 118 means 18% above the base, not 18% above last year."
        },
        {
          "h": "Simple index",
          "t": "One item: **price index = P1 ÷ P0 × 100**; **quantity index = Q1 ÷ Q0 × 100**, where 0 is the base period and 1 the current period."
        },
        {
          "h": "Points and percentages",
          "t": "A rise from 150 to 165 is 15 **points** but a **10%** rise (15 ÷ 150). Change between two years is measured against the earlier year's index."
        },
        {
          "h": "Chain base and rebasing",
          "t": "A **chain base** index compares each period with the one before. To **rebase**, divide each index by the new base year's index and multiply by 100."
        },
        {
          "h": "Weighted (composite) index",
          "t": "Several items combined, each weighted by importance: either a **weighted average of price relatives**, or total cost of a basket of quantities at current prices over base prices."
        },
        {
          "h": "Laspeyre",
          "t": "Uses **base-period quantities** as weights. Price index = **ΣP1Q0 ÷ ΣP0Q0 × 100**. Quantity index = ΣQ1P0 ÷ ΣQ0P0 × 100."
        },
        {
          "h": "Paasche",
          "t": "Uses **current-period quantities** as weights. Price index = **ΣP1Q1 ÷ ΣP0Q1 × 100**. Quantity index = ΣQ1P1 ÷ ΣQ0P1 × 100."
        },
        {
          "h": "Weighing them up",
          "t": "Laspeyre: weights found once and years compare directly, but weights go out of date and it tends to **overstate** price rises. Paasche: up-to-date weights, but needs **new quantities every period** and tends to **understate**."
        }
      ],
      "visual": {
        "kind": "compare",
        "title": "Laspeyre and Paasche price indices",
        "cols": [
          "Laspeyre",
          "Paasche"
        ],
        "rows": [
          {
            "h": "Weights",
            "cells": [
              "Base-period quantities",
              "Current-period quantities"
            ]
          },
          {
            "h": "Formula",
            "cells": [
              "ΣP1Q0 ÷ ΣP0Q0 × 100",
              "ΣP1Q1 ÷ ΣP0Q1 × 100"
            ]
          },
          {
            "h": "Data needed",
            "cells": [
              "Quantities once, prices each period",
              "Prices and quantities each period"
            ]
          },
          {
            "h": "Bias",
            "cells": [
              "Tends to overstate price rises",
              "Tends to understate price rises"
            ]
          },
          {
            "h": "Comparing years",
            "cells": [
              "Any year with any other",
              "Only with the base: weights change"
            ]
          }
        ]
      },
      "terms": [
        {
          "t": "Base period",
          "d": "The period whose value is set at 100 and against which others are compared."
        },
        {
          "t": "Price relative",
          "d": "A single item's current price divided by its base price, times 100."
        },
        {
          "t": "Chain base index",
          "d": "An index that compares each period with the period just before it."
        },
        {
          "t": "Laspeyre index",
          "d": "A weighted index that uses base-period quantities as its weights."
        },
        {
          "t": "Paasche index",
          "d": "A weighted index that uses current-period quantities as its weights."
        },
        {
          "t": "Rebasing",
          "d": "Changing an index series to a new base year by dividing by that year's index."
        }
      ],
      "example": {
        "scenario": "A canteen buys two items. Base year: bread $2 for 500 loaves, cheese $10 for 100 kg. Current year: bread $2.20 for 450 loaves, cheese $12 for 120 kg.",
        "steps": [
          "ΣP0Q0 = 2 × 500 + 10 × 100 = 1,000 + 1,000 = 2,000.",
          "ΣP1Q0 = 2.20 × 500 + 12 × 100 = 1,100 + 1,200 = 2,300.",
          "Laspeyre price index = 2,300 ÷ 2,000 × 100 = 115.",
          "ΣP1Q1 = 2.20 × 450 + 12 × 120 = 990 + 1,440 = 2,430; ΣP0Q1 = 2 × 450 + 10 × 120 = 900 + 1,200 = 2,100.",
          "Paasche price index = 2,430 ÷ 2,100 × 100 = 115.71."
        ],
        "answer": "Prices rose about 15% (Laspeyre, 115) or 15.7% (Paasche, 115.71): the weights differ, so the answers differ."
      },
      "traps": [
        {
          "wrong": "An index going from 120 to 132 is a 12% rise.",
          "right": "It is 12 points: 12 ÷ 120 = a 10% rise."
        },
        {
          "wrong": "Laspeyre uses current quantities.",
          "right": "Laspeyre uses base quantities; Paasche uses current ones."
        },
        {
          "wrong": "A price index divides the current-year total by itself.",
          "right": "Price index: same quantities on top and bottom, only the prices change."
        },
        {
          "wrong": "Paasche indices for 2024 and 2025 compare directly.",
          "right": "Each Paasche year has its own weights, so two such years cannot be compared directly; each compares only with the base."
        }
      ],
      "check": {
        "q": "A part cost $25 in the base year and $30 now. What is its simple price index?",
        "options": [
          "83",
          "105",
          "120"
        ],
        "answer": 2,
        "why": "Simple price index = current price ÷ base price × 100 = 30 ÷ 25 × 100 = 120."
      }
    },
    "b2i": {
      "cap": "Product life cycle",
      "tldr": "Products pass through introduction, growth, maturity and decline; sales, costs and profits change by stage, so forecasts must too.",
      "icon": "cycle",
      "points": [
        {
          "h": "Development",
          "t": "Before launch the product earns nothing but **costs money**: research, design, testing and set-up. Many products never reach the market."
        },
        {
          "h": "Introduction",
          "t": "Sales are **low** and grow slowly; few competitors; **heavy promotion** and high unit costs, so the product usually makes a **loss**."
        },
        {
          "h": "Growth",
          "t": "Sales **rise fast** as the product is accepted; **rivals enter**; unit costs fall with volume and the product moves into **profit**."
        },
        {
          "h": "Maturity",
          "t": "Sales **level off** at their highest; the market is saturated; **price competition** is fierce and the aim is to defend share. Usually the longest stage."
        },
        {
          "h": "Decline",
          "t": "Sales and profits **fall** as tastes change or newer products take over. The firm may cut costs, reposition the product or withdraw it."
        },
        {
          "h": "Why it matters for forecasts",
          "t": "A trend found in one stage **does not carry on** into the next: extending growth-stage sales into maturity **overstates** the forecast. Prices, costs and marketing also change with each stage."
        },
        {
          "h": "Limits of the model",
          "t": "Stages differ in length from product to product and are hard to spot until they have passed; firms can **extend** a life by new uses, markets or features."
        }
      ],
      "visual": {
        "kind": "chart",
        "type": "line",
        "title": "Sales and profit over a product's life",
        "x": "Year since launch",
        "y": "$000",
        "series": [
          {
            "label": "Sales",
            "points": [
              [
                0,
                0
              ],
              [
                1,
                20
              ],
              [
                2,
                60
              ],
              [
                3,
                140
              ],
              [
                4,
                230
              ],
              [
                5,
                280
              ],
              [
                6,
                300
              ],
              [
                7,
                295
              ],
              [
                8,
                260
              ],
              [
                9,
                190
              ],
              [
                10,
                120
              ]
            ]
          },
          {
            "label": "Profit",
            "points": [
              [
                0,
                -60
              ],
              [
                1,
                -40
              ],
              [
                2,
                -10
              ],
              [
                3,
                30
              ],
              [
                4,
                60
              ],
              [
                5,
                65
              ],
              [
                6,
                55
              ],
              [
                7,
                45
              ],
              [
                8,
                30
              ],
              [
                9,
                10
              ],
              [
                10,
                -5
              ]
            ]
          }
        ],
        "note": "Introduction (years 0-2) makes losses; growth (3-5) brings rapid sales and profit; maturity (6-7) levels off; decline follows."
      },
      "terms": [
        {
          "t": "Product life cycle",
          "d": "The stages a product's sales and profits pass through from launch to withdrawal."
        },
        {
          "t": "Introduction",
          "d": "The launch stage: low sales, high costs and usually losses."
        },
        {
          "t": "Growth",
          "d": "The stage of rapidly rising sales, new competitors and first profits."
        },
        {
          "t": "Maturity",
          "d": "The stage of level, peak sales and strong price competition."
        },
        {
          "t": "Decline",
          "d": "The stage of falling sales as demand moves elsewhere."
        }
      ],
      "example": {
        "scenario": "Kestrel Audio's wireless speaker sold 10,000, 18,000 and 26,000 units in its first three years of growth. Reports now say the market is close to saturation.",
        "steps": [
          "The past trend is +8,000 units a year, so extending it gives 34,000 units for year 4.",
          "A saturated market is the sign of maturity: sales level off rather than keep climbing.",
          "Prices are likely to fall as rivals compete on price, so revenue may grow even less than volume.",
          "A better forecast holds volume near 26,000-28,000 units and lowers the expected price."
        ],
        "answer": "The straight-line trend overstates year 4; the life-cycle stage says sales are levelling off."
      },
      "traps": [
        {
          "wrong": "A growth-stage trend can be extended for years.",
          "right": "Growth gives way to maturity; the trend line will overstate later sales."
        },
        {
          "wrong": "Every product spends the same time in each stage.",
          "right": "Stage lengths vary widely: a fashion item may last months, a staple decades."
        },
        {
          "wrong": "A new product should make profit from launch.",
          "right": "Losses are normal in introduction: low volume, high unit costs and heavy promotion."
        },
        {
          "wrong": "Decline always means withdraw at once.",
          "right": "A product may still earn a profit in decline, or be relaunched."
        }
      ],
      "check": {
        "q": "In which stage of the product life cycle are sales highest and roughly level?",
        "options": [
          "Growth",
          "Maturity",
          "Decline"
        ],
        "answer": 1,
        "why": "In maturity the market is saturated: sales stop growing and stay near their peak."
      }
    }
  },
  "questions": [
    {
      "id": "b2a-01",
      "o": "b2a",
      "type": "mc",
      "marks": 2,
      "diff": 1,
      "stem": "Hollin Ltd describes its total maintenance cost as y = a + bx, where x is the machine hours worked in a month. What does b represent?",
      "options": [
        "The fixed cost for the month",
        "The variable cost per machine hour",
        "The total cost for the month",
        "The machine hours worked"
      ],
      "answer": 1,
      "wrong": {
        "0": "The fixed cost is a, the value of y when x is nil.",
        "2": "The total cost is y.",
        "3": "The machine hours worked are x."
      },
      "why": "In y = a + bx, b is the gradient: the change in y for each extra unit of x. For a cost line that is the variable cost per machine hour.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2a-02",
      "o": "b2a",
      "type": "num",
      "marks": 2,
      "diff": 1,
      "stem": "Selby Ltd's packing cost each month is described by y = 4,500 + 3.2x, where y is the total cost in $ and x is the number of parcels. What is the total packing cost in a month when 2,750 parcels are sent, to the nearest $?",
      "answer": {
        "value": 13300,
        "dp": 0,
        "unit": "$"
      },
      "steps": [
        "Variable part = 3.2 × 2,750 = $8,800.",
        "Total = 4,500 + 8,800 = $13,300."
      ],
      "why": "Put x = 2,750 into the equation: the fixed part a ($4,500) plus b ($3.20) for every parcel.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2a-03",
      "o": "b2a",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "A straight line of total cost against units passes through 1,000 units at $9,000 and 3,000 units at $15,000. What is its equation?",
      "options": [
        "y = 3,000 + 6x",
        "y = 9,000 + 3x",
        "y = 6,000 + 3x",
        "y = 6,000 + 5x"
      ],
      "answer": 2,
      "wrong": {
        "0": "This swaps a and b.",
        "1": "$9,000 is the total cost at 1,000 units, not the cost at nil units.",
        "3": "b of 5 is 15,000 ÷ 3,000, the average cost per unit, not the slope."
      },
      "why": "b = (15,000 − 9,000) ÷ (3,000 − 1,000) = 3. a = 9,000 − 3 × 1,000 = 6,000. So y = 6,000 + 3x.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2a-04",
      "o": "b2a",
      "type": "match",
      "marks": 2,
      "diff": 2,
      "stem": "Imogen is revising straight-line graphs of the form y = a + bx. Is each statement true or false?",
      "rows": [
        "If b is nil, the graph is a horizontal line.",
        "A line with a negative b slopes down from left to right.",
        "a is the point where the line crosses the x axis.",
        "A variable cost with no fixed part has a = 0."
      ],
      "cols": [
        "True",
        "False"
      ],
      "answer": [
        0,
        0,
        1,
        0
      ],
      "why": "With b = 0, y stays at a, a flat line. A negative b means y falls as x rises. a is where the line crosses the y axis, not the x axis. A purely variable cost starts at the origin, so a = 0.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2a-05",
      "o": "b2a",
      "type": "mc",
      "marks": 2,
      "diff": 1,
      "stem": "Ravel Ltd sells one product at $25 a unit, with no discounts. Which equation gives its sales revenue y for x units sold?",
      "options": [
        "y = 25 + x",
        "y = x ÷ 25",
        "y = 25 + 25x",
        "y = 25x"
      ],
      "answer": 3,
      "wrong": {
        "0": "This adds the price once, instead of charging it on every unit.",
        "1": "This divides by the price; revenue is price times units.",
        "2": "This adds a fixed $25 that is earned even with no sales."
      },
      "why": "Revenue is price × units, with nothing earned at nil sales, so a = 0 and b = 25: y = 25x.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2a-06",
      "o": "b2a",
      "type": "num",
      "marks": 2,
      "diff": 1,
      "stem": "Kalinda leases a van for $2,400 a month plus $0.35 for every km driven. In June the van travels 6,200 km. What is the total cost of the van for June, to the nearest $?",
      "answer": {
        "value": 4570,
        "dp": 0,
        "unit": "$"
      },
      "steps": [
        "Cost = a + bx with a = 2,400 and b = 0.35.",
        "Variable part = 0.35 × 6,200 = $2,170.",
        "Total = 2,400 + 2,170 = $4,570."
      ],
      "why": "A fixed fee plus a rate per km is a linear function: y = 2,400 + 0.35x.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2a-07",
      "o": "b2a",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "The graph shows Moreton Ltd's total overhead cost against the units it makes. Which equation describes the line?",
      "chart": {
        "kind": "line",
        "title": "Total overhead cost",
        "x": "Units",
        "y": "Total cost ($)",
        "series": [
          {
            "label": "Overheads",
            "points": [
              [
                0,
                5000
              ],
              [
                2000,
                9000
              ],
              [
                4000,
                13000
              ]
            ]
          }
        ]
      },
      "options": [
        "y = 5,000 + 2x",
        "y = 5,000 + 3.25x",
        "y = 13,000 + 2x",
        "y = 2,000 + 5x"
      ],
      "answer": 0,
      "wrong": {
        "1": "3.25 is 13,000 ÷ 4,000, the average cost per unit, not the slope.",
        "2": "$13,000 is the total cost at 4,000 units; a is the cost at nil units.",
        "3": "This swaps a and b and mistakes the scale."
      },
      "why": "The line meets the cost axis at $5,000 (a) and rises $8,000 over 4,000 units, so b = 2: y = 5,000 + 2x.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2a-08",
      "o": "b2a",
      "type": "mr",
      "marks": 2,
      "diff": 2,
      "stem": "Which TWO statements about the line y = 800 − 20x are correct?",
      "options": [
        "Its gradient is negative.",
        "y rises by 20 for each unit rise in x.",
        "y is 800 when x is nil.",
        "It crosses the y axis at −20.",
        "y is nil when x is 20."
      ],
      "answer": [
        0,
        2
      ],
      "wrong": {
        "1": "b is −20, so y falls by 20 for each unit rise in x.",
        "3": "It crosses the y axis at a, which is 800.",
        "4": "y is nil when 20x = 800, that is when x is 40."
      },
      "why": "Written as y = a + bx, a = 800 and b = −20: the line starts at 800 on the y axis and slopes downwards.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2a-09",
      "o": "b2a",
      "type": "mc",
      "marks": 2,
      "diff": 1,
      "stem": "In the equation y = a + bx, x is called the ________ variable. Which word correctly completes this sentence?",
      "options": [
        "dependent",
        "independent",
        "fixed",
        "constant"
      ],
      "answer": 1,
      "wrong": {
        "0": "y is the dependent variable: its value depends on x.",
        "2": "Fixed describes a cost behaviour (a), not the variable x.",
        "3": "a and b are the constants; x varies."
      },
      "why": "x is the independent variable, whose value is chosen or known (such as output); y depends on it.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2a-10",
      "o": "b2a",
      "type": "num",
      "marks": 2,
      "diff": 2,
      "stem": "Fenwick Ltd's delivery cost is a straight-line function of the number of drops. It was $7,250 for 500 drops and $9,850 for 900 drops. What is the fixed part of the cost, to the nearest $?",
      "answer": {
        "value": 4000,
        "dp": 0,
        "unit": "$"
      },
      "steps": [
        "b = (9,850 − 7,250) ÷ (900 − 500) = 2,600 ÷ 400 = $6.50 a drop.",
        "a = 7,250 − 6.50 × 500 = 7,250 − 3,250 = $4,000."
      ],
      "why": "The gradient is the change in cost over the change in drops; the fixed part is the total cost less b times the drops at either point.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2a-11",
      "o": "b2a",
      "type": "num",
      "marks": 2,
      "diff": 2,
      "stem": "Garside Ltd's monthly production cost is y = 12,000 + 4x, where x is units made. What is the average production cost per unit when 2,500 units are made, in $ to two decimal places?",
      "answer": {
        "value": 8.8,
        "dp": 2,
        "unit": "$"
      },
      "steps": [
        "Total cost = 12,000 + 4 × 2,500 = $22,000.",
        "Average cost per unit = 22,000 ÷ 2,500 = $8.80.",
        "Or: 12,000 ÷ 2,500 + 4 = 4.80 + 4.00 = $8.80."
      ],
      "why": "Average cost per unit is the fixed cost spread over the units (a ÷ x) plus the variable cost per unit (b).",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2a-12",
      "o": "b2a",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "Which of the following costs is NOT well described by a single straight line y = a + bx?",
      "options": [
        "A phone contract of a monthly fee plus a rate per minute",
        "A material bought at the same price per kg however much is bought",
        "A material whose price per kg falls on every kg once 1,000 kg are bought",
        "Factory rent fixed for the whole year"
      ],
      "answer": 2,
      "wrong": {
        "0": "A fee plus a constant rate is y = a + bx.",
        "1": "A constant price per kg is y = bx, a straight line from the origin.",
        "3": "A fixed cost is y = a, a horizontal straight line."
      },
      "why": "A linear function has one constant gradient. A price that changes above 1,000 kg changes b, so one straight line cannot describe the cost.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2a-13",
      "o": "b2a",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "Tomasz plots one of his firm's costs against output. The line crosses the cost axis at $3,000 and rises by $5 for every extra unit. Which of these statements is correct? 1: The cost has a fixed part of $3,000. 2: Doubling output doubles the total cost.",
      "options": [
        "1 only",
        "2 only",
        "Both 1 and 2",
        "Neither 1 nor 2"
      ],
      "answer": 0,
      "wrong": {
        "1": "Statement 1 is true: a, where the line meets the cost axis, is the fixed part.",
        "2": "Statement 2 is false: the $3,000 fixed part does not double.",
        "3": "Statement 1 is true: the intercept of $3,000 is fixed."
      },
      "why": "The cost is y = 3,000 + 5x. The intercept is the fixed part. Only the variable part doubles with output, so the total rises by less than double.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2a-14",
      "o": "b2a",
      "type": "num",
      "marks": 2,
      "diff": 3,
      "stem": "Ulverston Ltd sells a product at $30 a unit. Its total cost is y = 18,000 + 12x, where x is units. At how many units are total revenue and total cost equal, to the nearest unit?",
      "answer": {
        "value": 1000,
        "dp": 0,
        "unit": "units"
      },
      "steps": [
        "Revenue = 30x; cost = 18,000 + 12x.",
        "Set them equal: 30x = 18,000 + 12x.",
        "18x = 18,000, so x = 1,000 units."
      ],
      "why": "Two linear functions meet where their y values are equal; solve the two equations together for x.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2a-15",
      "o": "b2a",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "The graph shows the total cost lines of two machines, A and B, that Wexcombe Ltd could lease. Compared with machine B, machine A has:",
      "chart": {
        "kind": "line",
        "title": "Total cost of two machines",
        "x": "Units",
        "y": "Total cost ($)",
        "series": [
          {
            "label": "Machine A",
            "points": [
              [
                0,
                2000
              ],
              [
                5000,
                12000
              ]
            ]
          },
          {
            "label": "Machine B",
            "points": [
              [
                0,
                6000
              ],
              [
                5000,
                11000
              ]
            ]
          }
        ]
      },
      "options": [
        "higher fixed cost and higher variable cost per unit",
        "lower fixed cost and lower variable cost per unit",
        "higher fixed cost and lower variable cost per unit",
        "lower fixed cost and higher variable cost per unit"
      ],
      "answer": 3,
      "wrong": {
        "0": "A's line starts lower on the cost axis ($2,000 against $6,000), so its fixed cost is lower.",
        "1": "A's line is steeper ($2 a unit against $1), so its variable cost is higher.",
        "2": "This describes B compared with A."
      },
      "why": "Fixed cost is the intercept: A $2,000, B $6,000. Variable cost is the slope: A (12,000 − 2,000) ÷ 5,000 = $2, B (11,000 − 6,000) ÷ 5,000 = $1.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2b-01",
      "o": "b2b",
      "type": "num",
      "marks": 2,
      "diff": 1,
      "stem": "Ashby Ltd recorded its output and total production cost for five months. Using the high-low method, what is the variable cost per unit, in $ to two decimal places?",
      "table": {
        "caption": "Ashby Ltd: output and cost",
        "head": [
          "Month",
          "Units",
          "Total cost ($)"
        ],
        "rows": [
          [
            "January",
            4000,
            23000
          ],
          [
            "February",
            6500,
            30500
          ],
          [
            "March",
            5800,
            31400
          ],
          [
            "April",
            3000,
            20000
          ],
          [
            "May",
            4800,
            25200
          ]
        ]
      },
      "answer": {
        "value": 3,
        "dp": 2,
        "unit": "$"
      },
      "steps": [
        "Highest activity: February, 6,500 units, $30,500. Lowest: April, 3,000 units, $20,000.",
        "Change in cost = 30,500 − 20,000 = $10,500; change in units = 3,500.",
        "Variable cost per unit = 10,500 ÷ 3,500 = $3.00."
      ],
      "why": "High-low takes the periods of highest and lowest activity, not cost (March has the highest cost but not the highest output).",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2b-02",
      "o": "b2b",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "Using the same data for Ashby Ltd and the high-low method, what is the fixed cost per month?",
      "table": {
        "caption": "Ashby Ltd: output and cost",
        "head": [
          "Month",
          "Units",
          "Total cost ($)"
        ],
        "rows": [
          [
            "January",
            4000,
            23000
          ],
          [
            "February",
            6500,
            30500
          ],
          [
            "March",
            5800,
            31400
          ],
          [
            "April",
            3000,
            20000
          ],
          [
            "May",
            4800,
            25200
          ]
        ]
      },
      "options": [
        "$7,786",
        "$11,000",
        "$19,500",
        "$20,000"
      ],
      "answer": 1,
      "wrong": {
        "0": "This uses the months of highest and lowest cost (March and April) instead of activity.",
        "2": "$19,500 is the variable cost at 6,500 units, not the fixed cost.",
        "3": "$20,000 is the whole cost at the lowest output; part of it is variable."
      },
      "why": "b = 10,500 ÷ 3,500 = $3. Fixed cost = 30,500 − 3 × 6,500 = $11,000 (check: 20,000 − 3 × 3,000 = $11,000).",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2b-03",
      "o": "b2b",
      "type": "num",
      "marks": 2,
      "diff": 2,
      "stem": "Kelso Ltd's power cost was $5,640 in a month of 1,200 machine hours, $6,500 at 1,500 hours, $7,400 at 1,800 hours and $8,250 at 2,100 hours. Using the high-low method, what is the expected power cost for a month of 1,600 machine hours, to the nearest $?",
      "answer": {
        "value": 6800,
        "dp": 0,
        "unit": "$"
      },
      "steps": [
        "High: 2,100 hours, $8,250. Low: 1,200 hours, $5,640.",
        "b = (8,250 − 5,640) ÷ (2,100 − 1,200) = 2,610 ÷ 900 = $2.90 an hour.",
        "Fixed = 5,640 − 2.90 × 1,200 = 5,640 − 3,480 = $2,160.",
        "Cost at 1,600 hours = 2,160 + 2.90 × 1,600 = 2,160 + 4,640 = $6,800."
      ],
      "why": "High-low gives the variable rate from the two extreme activity levels and the fixed cost from either; the forecast is fixed plus rate × hours.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2b-04",
      "o": "b2b",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "Pemberton Ltd's total costs were $50,000 at 10,000 units and $78,000 at 18,000 units. Fixed costs rise by $8,000 when output goes above 15,000 units. Using the high-low method, what is the variable cost per unit?",
      "options": [
        "$4.33",
        "$4.50",
        "$3.50",
        "$2.50"
      ],
      "answer": 3,
      "wrong": {
        "0": "This is 78,000 ÷ 18,000, the average total cost per unit at the high level.",
        "1": "This adds the $8,000 step to the difference instead of removing it.",
        "2": "This ignores the step, so $8,000 of fixed cost is treated as variable."
      },
      "why": "Remove the step from the high level: 78,000 − 8,000 = $70,000. b = (70,000 − 50,000) ÷ (18,000 − 10,000) = $2.50.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2b-05",
      "o": "b2b",
      "type": "num",
      "marks": 2,
      "diff": 3,
      "stem": "Dunstan Ltd's overheads were $31,000 in a month of 2,000 labour hours and $55,000 in a month of 5,000 hours. Fixed overheads rise by $6,000 when more than 4,000 hours are worked. Using the high-low method, what are the expected overheads for a month of 4,500 hours, to the nearest $?",
      "answer": {
        "value": 52000,
        "dp": 0,
        "unit": "$"
      },
      "steps": [
        "Remove the step from the high level: 55,000 − 6,000 = $49,000.",
        "b = (49,000 − 31,000) ÷ (5,000 − 2,000) = 18,000 ÷ 3,000 = $6 an hour.",
        "Fixed up to 4,000 hours = 31,000 − 6 × 2,000 = $19,000; above 4,000 hours = 19,000 + 6,000 = $25,000.",
        "At 4,500 hours: 25,000 + 6 × 4,500 = 25,000 + 27,000 = $52,000."
      ],
      "why": "Take the stepped fixed cost off before finding b, then add it back for activity above the step.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2b-06",
      "o": "b2b",
      "type": "num",
      "marks": 2,
      "diff": 3,
      "stem": "Rowan Ltd's total costs were $140,000 at 20,000 units and $175,000 at 30,000 units. When output exceeds 25,000 units, the variable cost per unit is 10% lower on every unit made. Fixed costs do not change. What is the variable cost per unit at output up to 25,000 units, in $ to two decimal places?",
      "answer": {
        "value": 5,
        "dp": 2,
        "unit": "$"
      },
      "steps": [
        "Let F be the fixed cost and v the variable cost per unit up to 25,000 units.",
        "Low level: F + 20,000v = 140,000.",
        "High level, at 0.9v: F + 30,000 × 0.9v = F + 27,000v = 175,000.",
        "Subtract: 7,000v = 35,000, so v = $5.00."
      ],
      "why": "With a different rate at each level, write both levels as fixed cost plus the right rate × units, and solve the two equations together.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2b-07",
      "o": "b2b",
      "type": "mc",
      "marks": 2,
      "diff": 3,
      "stem": "Using the same data for Rowan Ltd ($140,000 at 20,000 units, $175,000 at 30,000 units, and a 10% lower variable cost on every unit once output exceeds 25,000), what is the fixed cost?",
      "options": [
        "$70,000",
        "$25,000",
        "$40,000",
        "$50,000"
      ],
      "answer": 2,
      "wrong": {
        "0": "This ignores the change in rate: b = 35,000 ÷ 10,000 = $3.50, so 140,000 − 70,000.",
        "1": "This takes the full $5 rate at the high level: 175,000 − 150,000.",
        "3": "This applies the lower $4.50 rate at the low level: 140,000 − 90,000."
      },
      "why": "v = $5 up to 25,000 units (7,000v = 35,000). Fixed = 140,000 − 5 × 20,000 = $40,000; check: 175,000 − 4.50 × 30,000 = $40,000.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2b-08",
      "o": "b2b",
      "type": "mr",
      "marks": 2,
      "diff": 1,
      "stem": "Which TWO are weaknesses of the high-low method?",
      "options": [
        "It uses only two of the observations.",
        "It needs a computer to calculate.",
        "The highest and lowest levels may be untypical.",
        "It cannot give a fixed cost.",
        "It needs many observations to work."
      ],
      "answer": [
        0,
        2
      ],
      "wrong": {
        "1": "It needs only a calculator; its simplicity is a strength.",
        "3": "It gives a fixed cost: total cost less the variable cost at either level.",
        "4": "It needs only two observations: those of the highest and lowest activity."
      },
      "why": "High-low ignores every observation but two, and those two extremes are the most likely to be affected by something unusual.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2b-09",
      "o": "b2b",
      "type": "mc",
      "marks": 2,
      "diff": 1,
      "stem": "In the high-low method, the two observations used are those with the highest and lowest ________. Which word(s) correctly complete this sentence?",
      "options": [
        "total cost",
        "variable cost",
        "level of activity",
        "profit"
      ],
      "answer": 2,
      "wrong": {
        "0": "Cost is the dependent variable being explained; the extreme costs may not match the extreme activity.",
        "1": "Variable cost is what the method is trying to find.",
        "3": "Profit plays no part in splitting a cost."
      },
      "why": "Activity (units, hours) is the independent variable, so the method takes its highest and lowest values.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2b-10",
      "o": "b2b",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "Bethan uses the high-low method on these quarterly figures for Cardew Ltd's cleaning cost. Which two quarters should she use?",
      "table": {
        "caption": "Cardew Ltd: cleaning cost",
        "head": [
          "Quarter",
          "Floor area cleaned (m²)",
          "Cost ($)"
        ],
        "rows": [
          [
            "Q1",
            8200,
            15100
          ],
          [
            "Q2",
            9600,
            16400
          ],
          [
            "Q3",
            7400,
            16900
          ],
          [
            "Q4",
            6900,
            14000
          ]
        ]
      },
      "options": [
        "Q2 and Q4",
        "Q1 and Q4",
        "Q2 and Q3",
        "Q3 and Q4"
      ],
      "answer": 0,
      "wrong": {
        "1": "Q1 is not the highest activity; Q2 has the largest floor area.",
        "2": "Q3 has neither the highest nor the lowest floor area.",
        "3": "These are the quarters of highest and lowest cost, not activity."
      },
      "why": "Activity here is the floor area cleaned. The highest is Q2 (9,600 m²) and the lowest Q4 (6,900 m²).",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2b-11",
      "o": "b2b",
      "type": "match",
      "marks": 2,
      "diff": 1,
      "stem": "Is each statement about the high-low method true or false?",
      "rows": [
        "It assumes the cost is linear between the two points.",
        "It uses all the data available.",
        "It is quick and easy to apply.",
        "It gives a measure of how reliable the estimate is."
      ],
      "cols": [
        "True",
        "False"
      ],
      "answer": [
        0,
        1,
        0,
        1
      ],
      "why": "The method draws a straight line through two points: simple and quick, but it ignores the other data and gives no measure, such as r, of how good the fit is.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2b-12",
      "o": "b2b",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "Which of these statements about the high-low method is correct? 1: It can be used to estimate the fixed and variable parts of a semi-variable cost. 2: A strike in the month of lowest output could distort the estimate.",
      "options": [
        "1 only",
        "2 only",
        "Both 1 and 2",
        "Neither 1 nor 2"
      ],
      "answer": 2,
      "wrong": {
        "0": "Statement 2 is also true: an untypical extreme month distorts the result.",
        "1": "Statement 1 is also true: splitting a semi-variable cost is what the method is for.",
        "3": "Both statements are true."
      },
      "why": "High-low splits a semi-variable cost into fixed and variable parts, but it relies on the two extremes; an unusual event in either distorts the line.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2b-13",
      "o": "b2b",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "Ifeoma uses the high-low method on cost data. An extra fixed rent of $5,000 is paid only at activity levels above 8,000 units, and her highest level is 9,500 units while her lowest is 4,000. What should she do?",
      "options": [
        "Ignore the rent, as the method already allows for fixed costs",
        "Use the highest and lowest costs instead",
        "Take $5,000 off the cost at 9,500 units before finding the variable cost",
        "Add $5,000 ÷ 9,500 to the variable cost per unit"
      ],
      "answer": 2,
      "wrong": {
        "0": "The rent is in the high cost only, so it would be counted as variable cost.",
        "1": "The method chooses by activity, and the rent would still sit in one cost only.",
        "3": "The rent is a fixed step, not a cost per unit."
      },
      "why": "Both levels must carry the same fixed cost for the difference in cost to be wholly variable, so the step is removed from the high level first.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2b-14",
      "o": "b2b",
      "type": "num",
      "marks": 2,
      "diff": 3,
      "stem": "Using the same data for Rowan Ltd ($140,000 at 20,000 units, $175,000 at 30,000 units; above 25,000 units the variable cost per unit is 10% lower on every unit), what is the expected total cost of 28,000 units, to the nearest $?",
      "answer": {
        "value": 166000,
        "dp": 0,
        "unit": "$"
      },
      "steps": [
        "v up to 25,000 units: 7,000v = 35,000, so v = $5.00.",
        "Fixed = 140,000 − 5 × 20,000 = $40,000.",
        "Above 25,000 units the rate is 5 × 0.9 = $4.50 on every unit.",
        "Cost of 28,000 units = 40,000 + 4.50 × 28,000 = 40,000 + 126,000 = $166,000."
      ],
      "why": "At 28,000 units the lower rate applies to every unit, so the forecast is the fixed cost plus $4.50 × 28,000.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2b-15",
      "o": "b2b",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "Using the high-low method on Ashby Ltd's data, what is the expected total cost of a month of 5,500 units?",
      "table": {
        "caption": "Ashby Ltd: output and cost",
        "head": [
          "Month",
          "Units",
          "Total cost ($)"
        ],
        "rows": [
          [
            "January",
            4000,
            23000
          ],
          [
            "February",
            6500,
            30500
          ],
          [
            "March",
            5800,
            31400
          ],
          [
            "April",
            3000,
            20000
          ],
          [
            "May",
            4800,
            25200
          ]
        ]
      },
      "options": [
        "$16,500",
        "$27,500",
        "$30,179",
        "$36,500"
      ],
      "answer": 1,
      "wrong": {
        "0": "This is the variable cost only; the fixed cost is left out.",
        "2": "This uses the months of highest and lowest cost (March and April): b = $4.07, fixed $7,786.",
        "3": "This takes April's whole cost of $20,000 as the fixed cost."
      },
      "why": "High-low on February and April: b = 10,500 ÷ 3,500 = $3; fixed = 30,500 − 19,500 = $11,000. Cost = 11,000 + 3 × 5,500 = $27,500.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2c-01",
      "o": "b2c",
      "type": "mc",
      "marks": 2,
      "diff": 1,
      "stem": "The scatter diagram shows Lisle Ltd's monthly output and its total delivery cost. How is the correlation best described?",
      "chart": {
        "kind": "scatter",
        "title": "Delivery cost against output",
        "x": "Output (000 units)",
        "y": "Delivery cost ($000)",
        "series": [
          {
            "label": "Months",
            "points": [
              [
                2,
                11
              ],
              [
                3,
                13
              ],
              [
                4,
                14
              ],
              [
                5,
                17
              ],
              [
                6,
                18
              ],
              [
                7,
                21
              ],
              [
                8,
                22
              ],
              [
                9,
                25
              ]
            ]
          }
        ]
      },
      "options": [
        "Strong negative",
        "Weak positive",
        "Strong positive",
        "No correlation"
      ],
      "answer": 2,
      "wrong": {
        "0": "Cost rises as output rises, so the correlation is positive, not negative.",
        "1": "The points lie close to a straight line, so the correlation is strong.",
        "3": "There is a clear upward pattern."
      },
      "why": "The points rise from left to right and sit close to a straight line: strong positive correlation, r near +1.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2c-02",
      "o": "b2c",
      "type": "mc",
      "marks": 2,
      "diff": 1,
      "stem": "The scatter diagram shows the selling price Nairn Ltd set for a product in eight months and the units sold. Which value of the correlation coefficient fits the diagram best?",
      "chart": {
        "kind": "scatter",
        "title": "Units sold against price",
        "x": "Price ($)",
        "y": "Units sold (000)",
        "series": [
          {
            "label": "Months",
            "points": [
              [
                10,
                48
              ],
              [
                11,
                44
              ],
              [
                12,
                45
              ],
              [
                13,
                38
              ],
              [
                14,
                36
              ],
              [
                15,
                37
              ],
              [
                16,
                30
              ],
              [
                17,
                27
              ]
            ]
          }
        ]
      },
      "options": [
        "+0.95",
        "−0.95",
        "−0.10",
        "+0.10"
      ],
      "answer": 1,
      "wrong": {
        "0": "Units sold fall as price rises, so r is negative.",
        "2": "The points lie close to a line, so the correlation is strong, not near nil.",
        "3": "The correlation is negative and strong."
      },
      "why": "Units sold fall steadily as price rises, with the points close to a straight line: strong negative correlation, r close to −1.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2c-03",
      "o": "b2c",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "Ottley Ltd finds a correlation coefficient of −0.92 between the age of its delivery vans and the number of days each is available for use. What does this show?",
      "options": [
        "Older vans tend to be available on fewer days",
        "Older vans tend to be available on more days",
        "Age has almost no link with availability",
        "92% of the change in availability is caused by age"
      ],
      "answer": 0,
      "wrong": {
        "1": "That would be positive correlation; r is negative.",
        "2": "−0.92 is close to −1, a strong relationship.",
        "3": "The share explained is r² (about 85%), and correlation does not prove cause."
      },
      "why": "A negative r means one variable falls as the other rises; −0.92 is close to −1, so the link is strong.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2c-04",
      "o": "b2c",
      "type": "num",
      "marks": 2,
      "diff": 1,
      "stem": "The correlation coefficient between Penrose Ltd's machine hours and its maintenance cost is 0.87. What percentage of the variation in maintenance cost is explained by the variation in machine hours, to the nearest whole per cent?",
      "answer": {
        "value": 76,
        "dp": 0,
        "unit": "%"
      },
      "steps": [
        "Coefficient of determination = r² = 0.87² = 0.7569.",
        "As a percentage: 75.69%, or 76% to the nearest whole per cent."
      ],
      "why": "The coefficient of determination, r², is the proportion of the variation in y explained by the variation in x.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2c-05",
      "o": "b2c",
      "type": "num",
      "marks": 2,
      "diff": 3,
      "stem": "Ardley Ltd recorded its advertising and its sales for four months. What is the correlation coefficient, r, to two decimal places?",
      "table": {
        "caption": "Ardley Ltd",
        "head": [
          "Month",
          "Advertising ($000), x",
          "Sales ($000), y"
        ],
        "rows": [
          [
            "1",
            1,
            10
          ],
          [
            "2",
            2,
            13
          ],
          [
            "3",
            3,
            13
          ],
          [
            "4",
            4,
            18
          ]
        ]
      },
      "answer": {
        "value": 0.93,
        "dp": 2,
        "unit": ""
      },
      "steps": [
        "n = 4, Σx = 10, Σy = 54, Σxy = 10 + 26 + 39 + 72 = 147, Σx² = 30, Σy² = 100 + 169 + 169 + 324 = 762.",
        "nΣxy − ΣxΣy = 588 − 540 = 48.",
        "nΣx² − (Σx)² = 120 − 100 = 20; nΣy² − (Σy)² = 3,048 − 2,916 = 132.",
        "r = 48 ÷ √(20 × 132) = 48 ÷ 51.38 = 0.934, so 0.93."
      ],
      "why": "r = (nΣxy − ΣxΣy) ÷ √[(nΣx² − (Σx)²)(nΣy² − (Σy)²)], from the formulae sheet.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2c-06",
      "o": "b2c",
      "type": "mc",
      "marks": 2,
      "diff": 3,
      "stem": "Brackley Ltd has summarised six months of advertising (x, $000) and sales (y, $000). What is the correlation coefficient, r?",
      "table": {
        "caption": "Brackley Ltd: six months",
        "head": [
          "n",
          "Σx",
          "Σy",
          "Σxy",
          "Σx²",
          "Σy²"
        ],
        "rows": [
          [
            6,
            44,
            146,
            1185,
            378,
            3856
          ]
        ]
      },
      "options": [
        "0.78",
        "0.88",
        "2.07",
        "−0.88"
      ],
      "answer": 1,
      "wrong": {
        "0": "0.78 is r², the coefficient of determination, not r.",
        "2": "2.07 is the regression gradient b (686 ÷ 332), not r.",
        "3": "The numerator is +686, so r is positive; the sign has been reversed."
      },
      "why": "nΣxy − ΣxΣy = 7,110 − 6,424 = 686; nΣx² − (Σx)² = 2,268 − 1,936 = 332; nΣy² − (Σy)² = 23,136 − 21,316 = 1,820. r = 686 ÷ √(332 × 1,820) = 686 ÷ 777.3 = 0.88.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2c-07",
      "o": "b2c",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "A coefficient of determination of 0.64 is found between the hours a call centre is open and its phone costs. What does it mean?",
      "options": [
        "64% of the observations lie on the line of best fit",
        "Phone costs rise by $0.64 for each extra hour open",
        "64% of the variation in phone costs is explained by the variation in hours open",
        "The correlation coefficient is 0.32"
      ],
      "answer": 2,
      "wrong": {
        "0": "r² measures variation explained, not how many points sit on the line.",
        "1": "The rise per hour is the gradient b, not r².",
        "3": "r is the square root of 0.64, which is 0.8, not half of it."
      },
      "why": "r² is the proportion of the variation in the dependent variable that is explained by the variation in the independent variable; the other 36% comes from other factors.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2c-08",
      "o": "b2c",
      "type": "mr",
      "marks": 2,
      "diff": 2,
      "stem": "Which TWO statements about the correlation coefficient, r, are correct?",
      "options": [
        "It always lies between −1 and +1.",
        "A high r proves that x causes y.",
        "r = −0.9 shows a weaker relationship than r = +0.5.",
        "r close to nil means there is little linear relationship.",
        "r² can be negative when r is negative."
      ],
      "answer": [
        0,
        3
      ],
      "wrong": {
        "1": "Correlation shows that the variables move together, not that one causes the other.",
        "2": "Strength is the size of r ignoring its sign; 0.9 is stronger than 0.5.",
        "4": "Squaring a negative number gives a positive one, so r² is never negative."
      },
      "why": "r ranges from −1 (perfect negative) to +1 (perfect positive); values near nil show little or no linear relationship.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2c-09",
      "o": "b2c",
      "type": "match",
      "marks": 2,
      "diff": 1,
      "stem": "Match each correlation coefficient to its description.",
      "rows": [
        "r = +1",
        "r = −0.94",
        "r = +0.08"
      ],
      "cols": [
        "Perfect positive",
        "Strong negative",
        "Little or no correlation"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "why": "+1 puts every point on a rising line; −0.94 is close to −1, strongly negative; +0.08 is close to nil, so there is almost no linear relationship.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2c-10",
      "o": "b2c",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "A line of best fit drawn by eye on a scatter diagram should pass through ________. Which words correctly complete this sentence?",
      "options": [
        "the origin",
        "the mean of x and the mean of y",
        "the highest and lowest points",
        "the first and last observations"
      ],
      "answer": 1,
      "wrong": {
        "0": "A line of best fit need not pass through the origin; it crosses the y axis wherever the data place it.",
        "2": "Joining the extremes is the high-low method, not a line of best fit.",
        "3": "The order in which the data were recorded is irrelevant to the fit."
      },
      "why": "A good fitting line passes through the mean point (x̄, ȳ), with about as many points above as below it.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2c-11",
      "o": "b2c",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "Over a summer, Morwenna finds r = 0.91 between a town's ice cream sales and its hospital visits for sunburn. Which statement is correct? 1: There is a strong linear association between the two. 2: The figures show that ice cream sales cause sunburn.",
      "options": [
        "1 only",
        "2 only",
        "Both 1 and 2",
        "Neither 1 nor 2"
      ],
      "answer": 0,
      "wrong": {
        "1": "Statement 1 is true and statement 2 false.",
        "2": "Statement 2 is false: correlation does not prove cause.",
        "3": "Statement 1 is true: 0.91 is close to +1."
      },
      "why": "r = 0.91 is a strong positive correlation, but both figures follow a third factor, sunny weather: a spurious link, not cause and effect.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2c-12",
      "o": "b2c",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "Quarry Ltd's cost rises with output. The coefficient of determination between them is 0.49. What is the correlation coefficient?",
      "options": [
        "0.24",
        "0.49",
        "−0.70",
        "0.70"
      ],
      "answer": 3,
      "wrong": {
        "0": "0.24 is 0.49 squared; r is the square root of r².",
        "1": "0.49 is r², not r.",
        "2": "Cost rises with output, so the correlation is positive."
      },
      "why": "r = √0.49 = 0.70, and the sign is positive because cost rises as output rises.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2c-13",
      "o": "b2c",
      "type": "mc",
      "marks": 2,
      "diff": 1,
      "stem": "Signe draws a scatter diagram of total energy cost against units made. Where should units made be plotted?",
      "options": [
        "On the horizontal (x) axis, as the independent variable",
        "On the vertical (y) axis, as the dependent variable",
        "On the horizontal (x) axis, as the dependent variable",
        "On the vertical (y) axis, as the independent variable"
      ],
      "answer": 0,
      "wrong": {
        "1": "Energy cost depends on output, so cost goes on the y axis, not output.",
        "2": "Units made are the independent variable, not the dependent one.",
        "3": "The independent variable goes across, on the x axis."
      },
      "why": "Output drives the cost, so it is the independent variable (x), plotted across; energy cost depends on it and goes up the y axis.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2c-14",
      "o": "b2c",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "Which of the following is NOT a limitation of a scatter diagram with a line of best fit drawn by eye?",
      "options": [
        "Two people may draw different lines",
        "It gives no exact equation for the line",
        "It shows outliers at a glance",
        "Judging the fit is subjective"
      ],
      "answer": 2,
      "wrong": {
        "0": "This is a limitation: placing the line is a matter of judgement.",
        "1": "This is a limitation: any a and b read off the graph are only estimates.",
        "3": "This is a limitation: there is no measure of how good the fit is."
      },
      "why": "Seeing every point, including unusual ones, is a strength of a scatter diagram. Its weaknesses come from fitting the line by eye.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2c-15",
      "o": "b2c",
      "type": "num",
      "marks": 2,
      "diff": 3,
      "stem": "Using the same data for Brackley Ltd (n = 6, Σx = 44, Σy = 146, Σxy = 1,185, Σx² = 378, Σy² = 3,856), what is the coefficient of determination as a percentage, to the nearest whole per cent?",
      "answer": {
        "value": 78,
        "dp": 0,
        "unit": "%"
      },
      "steps": [
        "nΣxy − ΣxΣy = 6 × 1,185 − 44 × 146 = 7,110 − 6,424 = 686.",
        "nΣx² − (Σx)² = 2,268 − 1,936 = 332; nΣy² − (Σy)² = 23,136 − 21,316 = 1,820.",
        "r = 686 ÷ √(332 × 1,820) = 686 ÷ 777.3 = 0.8825.",
        "r² = 0.8825² = 0.7788, so 78%."
      ],
      "why": "The coefficient of determination is r²: here about 78% of the variation in sales is explained by advertising.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2d-01",
      "o": "b2d",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "Corbin Ltd has summarised five months of output (x, 000 units) and total cost (y, $000). Using least squares regression, what is b?",
      "table": {
        "caption": "Corbin Ltd: five months",
        "head": [
          "n",
          "Σx",
          "Σy",
          "Σxy",
          "Σx²",
          "Σy²"
        ],
        "rows": [
          [
            5,
            36,
            213,
            1602,
            282,
            9311
          ]
        ]
      },
      "options": [
        "0.29",
        "3.00",
        "5.92",
        "21.00"
      ],
      "answer": 1,
      "wrong": {
        "0": "This divides by nΣy² − (Σy)² (1,186) instead of nΣx² − (Σx)².",
        "2": "This is Σy ÷ Σx, an average, not the gradient.",
        "3": "21 is a, the intercept, not b."
      },
      "why": "b = (nΣxy − ΣxΣy) ÷ (nΣx² − (Σx)²) = (8,010 − 7,668) ÷ (1,410 − 1,296) = 342 ÷ 114 = 3.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2d-02",
      "o": "b2d",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "For Corbin Ltd, n = 5, Σx = 36 and Σy = 213, and the regression gradient b is 3. What is a?",
      "options": [
        "−65.4",
        "64.2",
        "21.0",
        "105.0"
      ],
      "answer": 2,
      "wrong": {
        "0": "This takes b × Σx without dividing it by n: 42.6 − 108.",
        "1": "This adds b × Σx ÷ n instead of taking it away.",
        "3": "This leaves out the division by n: 213 − 108."
      },
      "why": "a = Σy ÷ n − b × Σx ÷ n = 213 ÷ 5 − 3 × 36 ÷ 5 = 42.6 − 21.6 = 21.0.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2d-03",
      "o": "b2d",
      "type": "num",
      "marks": 2,
      "diff": 3,
      "stem": "Draycott Ltd's monthly output (x, 000 units) and cost (y, $000) give n = 5, Σx = 36, Σy = 215, Σxy = 1,605 and Σx² = 282. Using least squares regression, what is the forecast cost of 8,500 units, to the nearest $?",
      "answer": {
        "value": 46250,
        "dp": 0,
        "unit": "$"
      },
      "steps": [
        "b = (5 × 1,605 − 36 × 215) ÷ (5 × 282 − 36²) = (8,025 − 7,740) ÷ (1,410 − 1,296) = 285 ÷ 114 = 2.5.",
        "a = 215 ÷ 5 − 2.5 × 36 ÷ 5 = 43 − 18 = 25.",
        "At x = 8.5: y = 25 + 2.5 × 8.5 = 25 + 21.25 = 46.25 ($000).",
        "Forecast = $46,250."
      ],
      "why": "Find b, then a, from the formulae sheet; then put x (in thousands of units, as in the data) into y = a + bx and convert from $000.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2d-04",
      "o": "b2d",
      "type": "num",
      "marks": 2,
      "diff": 2,
      "stem": "Fowey Ltd's sales ($000) for the last five quarters, numbered t = 1 to 5, were 30, 34, 41, 43 and 52. The least squares regression line is y = 24.1 + 5.3t. What is the forecast sales for quarter 7, in $000 to one decimal place?",
      "answer": {
        "value": 61.2,
        "dp": 1,
        "unit": "$000"
      },
      "steps": [
        "Quarter 7 is t = 7.",
        "y = 24.1 + 5.3 × 7 = 24.1 + 37.1 = 61.2 ($000)."
      ],
      "why": "With time as x, the period number of the forecast quarter goes into the trend line y = a + bt.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2d-05",
      "o": "b2d",
      "type": "num",
      "marks": 2,
      "diff": 3,
      "stem": "Fowey Ltd fits a least squares trend line to its sales for the last five quarters, with the quarter number t as x. What is the gradient b, to two decimal places?",
      "table": {
        "caption": "Fowey Ltd: quarterly sales",
        "head": [
          "Quarter, t",
          "Sales ($000), y"
        ],
        "rows": [
          [
            "1",
            30
          ],
          [
            "2",
            34
          ],
          [
            "3",
            41
          ],
          [
            "4",
            43
          ],
          [
            "5",
            52
          ]
        ]
      },
      "answer": {
        "value": 5.3,
        "dp": 2,
        "unit": ""
      },
      "steps": [
        "n = 5, Σt = 15, Σy = 200, Σty = 30 + 68 + 123 + 172 + 260 = 653, Σt² = 55.",
        "nΣty − ΣtΣy = 3,265 − 3,000 = 265.",
        "nΣt² − (Σt)² = 275 − 225 = 50.",
        "b = 265 ÷ 50 = 5.30."
      ],
      "why": "b = (nΣxy − ΣxΣy) ÷ (nΣx² − (Σx)²), with the quarter number t as x.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2d-06",
      "o": "b2d",
      "type": "mc",
      "marks": 2,
      "diff": 1,
      "stem": "When regression is used to split a cost into fixed and variable parts, what does a estimate?",
      "options": [
        "The fixed cost per period",
        "The variable cost per unit",
        "The total cost at average activity",
        "The correlation between cost and activity"
      ],
      "answer": 0,
      "wrong": {
        "1": "The variable cost per unit is b, the gradient.",
        "2": "That is ȳ, the mean cost.",
        "3": "Correlation is measured by r."
      },
      "why": "a is the value of y when x is nil: the cost incurred with no activity, an estimate of the fixed cost per period.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2d-07",
      "o": "b2d",
      "type": "match",
      "marks": 2,
      "diff": 2,
      "stem": "Wenlock Ltd's regression of cost on output used months with output between 20,000 and 60,000 units. Is each forecast an interpolation or an extrapolation?",
      "rows": [
        "Cost at 35,000 units",
        "Cost at 75,000 units",
        "Cost at 12,000 units",
        "Cost at 58,000 units"
      ],
      "cols": [
        "Interpolation",
        "Extrapolation"
      ],
      "answer": [
        0,
        1,
        1,
        0
      ],
      "why": "A forecast inside the range of the data (20,000 to 60,000 units) is interpolation; one outside it is extrapolation, and less reliable.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2d-08",
      "o": "b2d",
      "type": "mr",
      "marks": 2,
      "diff": 2,
      "stem": "Which TWO are limitations of forecasting with least squares regression?",
      "options": [
        "It uses only two of the observations.",
        "It assumes the relationship is linear.",
        "It assumes past patterns will continue.",
        "It gives no way of judging the fit.",
        "It cannot be used with time as x."
      ],
      "answer": [
        1,
        2
      ],
      "wrong": {
        "0": "That is a limitation of high-low; regression uses every observation.",
        "3": "r and r² can be worked out from the same sums to judge the fit.",
        "4": "Time is often used as x to find a trend in sales."
      },
      "why": "Regression fits a straight line to past data, so a curved relationship or a change in conditions makes its forecasts unreliable.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2d-09",
      "o": "b2d",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "Least squares regression finds the line that minimises the sum of the ________ of the vertical distances between the points and the line. Which word correctly completes this sentence?",
      "options": [
        "absolute values",
        "square roots",
        "squares",
        "cubes"
      ],
      "answer": 2,
      "wrong": {
        "0": "Minimising absolute distances is a different method, not least squares.",
        "1": "The method squares the distances; it does not take their roots.",
        "3": "The method squares the distances; cubes would let negative distances cancel."
      },
      "why": "The least squares line makes the total of the squared vertical deviations as small as possible; squaring stops positive and negative errors cancelling.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2d-10",
      "o": "b2d",
      "type": "mc",
      "marks": 2,
      "diff": 3,
      "stem": "Hexham Ltd's regression gives a monthly cost of y = 7,400 + 2.65x, where x is machine hours in the month. It plans 3,200 machine hours in each of the next three months. What is the forecast total cost for the three months?",
      "options": [
        "$15,880",
        "$25,440",
        "$32,840",
        "$47,640"
      ],
      "answer": 3,
      "wrong": {
        "0": "This is the cost of one month only.",
        "1": "This leaves out the fixed cost: 3 × 8,480.",
        "2": "This counts the monthly fixed cost once instead of three times."
      },
      "why": "One month: 7,400 + 2.65 × 3,200 = 7,400 + 8,480 = $15,880. Three months: 3 × 15,880 = $47,640.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2d-11",
      "o": "b2d",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "Which of these statements is correct? 1: A regression forecast is more reliable when r is close to +1 or −1. 2: A regression forecast is more reliable when it is based on more observations.",
      "options": [
        "1 only",
        "2 only",
        "Both 1 and 2",
        "Neither 1 nor 2"
      ],
      "answer": 2,
      "wrong": {
        "0": "Statement 2 is also true: a larger sample is less affected by chance.",
        "1": "Statement 1 is also true: r near ±1 means the points lie close to the line.",
        "3": "Both statements are true."
      },
      "why": "A strong correlation shows the line fits the data closely, and more observations reduce the effect of chance and of single untypical periods.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2d-12",
      "o": "b2d",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "Priya found y = 1,200 + 8x by regression on weekly data in which output x ranged from 300 to 700 units. She now forecasts the cost of a week of 2,000 units. What is the main problem with her forecast?",
      "options": [
        "It is an interpolation, so it ignores fixed costs",
        "It is an extrapolation, so the line may not hold",
        "The forecast must be found by high-low instead",
        "Regression cannot be used for weekly data"
      ],
      "answer": 1,
      "wrong": {
        "0": "2,000 units is outside the data's range, so it is extrapolation, and the fixed cost is in a.",
        "2": "High-low would face the same problem, with less data.",
        "3": "Regression works on data for any period length."
      },
      "why": "2,000 units is far outside 300 to 700 units. Costs may behave differently there (new steps in fixed cost, overtime), so extrapolation is unreliable.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2d-13",
      "o": "b2d",
      "type": "mc",
      "marks": 2,
      "diff": 1,
      "stem": "Lundy Ltd's sales revenue y ($000) is related to its advertising spend x ($000) by y = 250 + 6x. What sales does this predict for advertising of $15,000?",
      "options": [
        "$256,000",
        "$90,000",
        "$340,000",
        "$3,840,000"
      ],
      "answer": 2,
      "wrong": {
        "0": "This adds b to a without multiplying it by x.",
        "1": "This is the 6 × 15 part only, leaving out a.",
        "3": "This multiplies a and b together by x: (250 + 6) × 15 = 3,840."
      },
      "why": "Advertising of $15,000 is x = 15 (in $000). y = 250 + 6 × 15 = 340, so sales of $340,000.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2d-14",
      "o": "b2d",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "Which of the following statements comparing least squares regression with the high-low method is FALSE?",
      "options": [
        "Regression uses every observation",
        "Regression needs no assumption that the relationship is linear",
        "High-low is quicker to apply",
        "Regression allows the fit to be judged with r"
      ],
      "answer": 1,
      "wrong": {
        "0": "True: every point affects the least squares line.",
        "2": "True: high-low needs only two figures and a subtraction.",
        "3": "True: the same sums give r and r²."
      },
      "why": "Linear regression fits a straight line, so it assumes a linear relationship, just as high-low does.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2d-15",
      "o": "b2d",
      "type": "mc",
      "marks": 2,
      "diff": 3,
      "stem": "Varga Ltd's regression of monthly cost ($) on units gives y = 18,000 + 6x, with r = 0.96, from 24 months of output between 5,000 and 9,000 units. A new machine installed next month will halve the labour time per unit. Why might a forecast for 7,000 units next month be unreliable?",
      "options": [
        "Because 7,000 units is outside the range of the data",
        "Because r is too low for any use",
        "Because the past relationship between cost and output will change",
        "Because 24 months are too few to find a and b"
      ],
      "answer": 2,
      "wrong": {
        "0": "7,000 units is inside the 5,000 to 9,000 range: interpolation.",
        "1": "r = 0.96 is a strong correlation.",
        "3": "24 observations are ample for a regression."
      },
      "why": "Regression assumes the past pattern continues. New machinery changes the variable cost per unit (and perhaps the fixed cost), so the old line no longer describes costs.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2e-01",
      "o": "b2e",
      "type": "num",
      "marks": 2,
      "diff": 1,
      "stem": "Hythe Ltd's repair costs were $48,000 in 2023, when a cost index stood at 120. The index now stands at 138. What are the 2023 costs restated at today's prices, to the nearest $?",
      "answer": {
        "value": 55200,
        "dp": 0,
        "unit": "$"
      },
      "steps": [
        "Restated cost = 48,000 × 138 ÷ 120.",
        "= 48,000 × 1.15 = $55,200."
      ],
      "why": "To bring a past figure to a later price level, multiply by the later index and divide by the index of its own period.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2e-02",
      "o": "b2e",
      "type": "mc",
      "marks": 2,
      "diff": 3,
      "stem": "Mabel Ltd's sales were $500,000 in 2024, when a price index stood at 125, and $580,000 in 2026, when it stood at 140. What was the growth in sales in real terms from 2024 to 2026?",
      "options": [
        "16.0%",
        "12.0%",
        "4.0%",
        "3.6%"
      ],
      "answer": 3,
      "wrong": {
        "0": "This is the growth in money terms, with inflation still in it.",
        "1": "This is the rise in the price index (140 ÷ 125), not in sales.",
        "2": "This subtracts inflation from money growth; the adjustment is by division, not subtraction."
      },
      "why": "2026 sales at 2024 prices = 580,000 × 125 ÷ 140 = $517,857. Real growth = 517,857 ÷ 500,000 − 1 = 3.6%.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2e-03",
      "o": "b2e",
      "type": "num",
      "marks": 2,
      "diff": 3,
      "stem": "Hartwell Ltd made 10,000 units for a total cost of $80,000 in 2024 (cost index 100) and 14,000 units for $105,000 in 2025 (index 105). Using the high-low method on costs at 2025 prices, what is the variable cost per unit at 2025 prices, in $ to two decimal places?",
      "answer": {
        "value": 5.25,
        "dp": 2,
        "unit": "$"
      },
      "steps": [
        "Restate 2024 cost to 2025 prices: 80,000 × 105 ÷ 100 = $84,000.",
        "Change in cost = 105,000 − 84,000 = $21,000; change in units = 4,000.",
        "b = 21,000 ÷ 4,000 = $5.25."
      ],
      "why": "Costs must be at one price level before high-low, or part of the inflation is wrongly treated as variable cost ($6.25 without adjusting).",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2e-04",
      "o": "b2e",
      "type": "mc",
      "marks": 2,
      "diff": 3,
      "stem": "Using the same Hartwell Ltd data (10,000 units for $80,000 in 2024 at index 100; 14,000 units for $105,000 in 2025 at index 105), what is the fixed cost at 2025 prices?",
      "options": [
        "$17,500",
        "$31,500",
        "$30,000",
        "$73,500"
      ],
      "answer": 1,
      "wrong": {
        "0": "This skips the inflation adjustment: b = $6.25 and 105,000 − 87,500.",
        "2": "This is the fixed cost at 2024 prices (restating 2025 down to index 100).",
        "3": "$73,500 is the variable cost of 14,000 units, not the fixed cost."
      },
      "why": "At 2025 prices b = $5.25 (21,000 ÷ 4,000). Fixed = 105,000 − 5.25 × 14,000 = $31,500; check: 84,000 − 52,500 = $31,500.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2e-05",
      "o": "b2e",
      "type": "num",
      "marks": 2,
      "diff": 3,
      "stem": "Hartwell Ltd's costs at 2025 prices (index 105) are fixed $31,500 a year and variable $5.25 a unit. The index for 2026 is forecast at 110. What is the forecast total cost of 15,000 units in 2026, to the nearest $?",
      "answer": {
        "value": 115500,
        "dp": 0,
        "unit": "$"
      },
      "steps": [
        "Variable cost at 2026 prices = 5.25 × 110 ÷ 105 = $5.50.",
        "Fixed cost at 2026 prices = 31,500 × 110 ÷ 105 = $33,000.",
        "Total = 33,000 + 5.50 × 15,000 = 33,000 + 82,500 = $115,500."
      ],
      "why": "After splitting the cost at one price level, both parts are reflated to the forecast year's prices before the forecast is made.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2e-06",
      "o": "b2e",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "Jonas is using the high-low method on five years of a company's costs. Why should he restate the costs to one price level first?",
      "options": [
        "Inflation in later years would otherwise be counted as variable cost",
        "High-low only works on costs measured in real terms",
        "Restating removes any stepped fixed costs",
        "Restated costs are always lower, which is prudent"
      ],
      "answer": 0,
      "wrong": {
        "1": "High-low works on any figures; the issue is mixing price levels.",
        "2": "Inflation adjustment does nothing about steps in fixed cost.",
        "3": "Restating past costs to today's prices raises them; prudence is not the reason."
      },
      "why": "The high year's costs include more inflation, so the difference in cost is not all due to activity; restating removes that distortion.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2e-07",
      "o": "b2e",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "Saltash Ltd buys a material at $12.00 a kg today. Its price is expected to rise by 4% a year. What is the expected price in two years' time?",
      "options": [
        "$12.48",
        "$12.96",
        "$12.98",
        "$13.50"
      ],
      "answer": 2,
      "wrong": {
        "0": "This allows for only one year of inflation.",
        "1": "This adds 8% simply instead of compounding 4% twice.",
        "3": "This compounds for three years instead of two."
      },
      "why": "Inflation compounds: 12.00 × 1.04² = 12.00 × 1.0816 = $12.98.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2e-08",
      "o": "b2e",
      "type": "mc",
      "marks": 2,
      "diff": 1,
      "stem": "Figures restated to one period's prices, so that the effect of inflation is removed, are said to be in ________ terms. Which word correctly completes this sentence?",
      "options": [
        "money",
        "nominal",
        "real",
        "cash"
      ],
      "answer": 2,
      "wrong": {
        "0": "Money terms are the amounts actually paid, with inflation included.",
        "1": "Nominal is another name for money terms.",
        "3": "Cash terms are amounts as paid, including inflation."
      },
      "why": "Real terms remove the effect of price changes, so figures from different periods can be compared on one price level.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2e-09",
      "o": "b2e",
      "type": "num",
      "marks": 2,
      "diff": 1,
      "stem": "Average weekly wages at Brora Ltd are $650 in 2026. A wage index (base year 2020 = 100) stands at 130 in 2026. What is the 2026 wage in 2020 prices, to the nearest $?",
      "answer": {
        "value": 500,
        "dp": 0,
        "unit": "$"
      },
      "steps": [
        "Wage in 2020 prices = 650 × 100 ÷ 130.",
        "= $500."
      ],
      "why": "To take a figure back to an earlier price level, multiply by the earlier period's index and divide by its own period's index.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2e-10",
      "o": "b2e",
      "type": "num",
      "marks": 2,
      "diff": 2,
      "stem": "Lerwick Ltd's office rent is $40,000 for 2026. Rent is expected to rise by 3% a year. What is the expected rent for 2028, to the nearest $?",
      "answer": {
        "value": 42436,
        "dp": 0,
        "unit": "$"
      },
      "steps": [
        "2028 is two years after 2026.",
        "Rent = 40,000 × 1.03² = 40,000 × 1.0609 = $42,436."
      ],
      "why": "Each year's rise applies to the already higher rent, so the rate is compounded: × (1 + r)ⁿ.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2e-11",
      "o": "b2e",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "Oban Ltd's costs were $36,000 in 2022, when a cost index (2015 = 100) stood at 90. The index now stands at 117. What are the 2022 costs at today's prices?",
      "options": [
        "$27,692",
        "$42,120",
        "$45,720",
        "$46,800"
      ],
      "answer": 3,
      "wrong": {
        "0": "This turns the index ratio upside down (× 90 ÷ 117).",
        "1": "This divides by the base of 100 instead of the 2022 index of 90.",
        "2": "This treats the 27-point rise as 27%; points are not per cent."
      },
      "why": "36,000 × 117 ÷ 90 = 36,000 × 1.30 = $46,800.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2e-12",
      "o": "b2e",
      "type": "mr",
      "marks": 2,
      "diff": 2,
      "stem": "Grete adjusts a budget for expected inflation. Which TWO are difficulties she faces?",
      "options": [
        "Different costs rise at different rates.",
        "Past figures cannot be restated with an index.",
        "Future inflation rates are only estimates.",
        "An index can only be used for sales, not costs.",
        "Real terms figures cannot be compared."
      ],
      "answer": [
        0,
        2
      ],
      "wrong": {
        "1": "Past figures are restated with an index as a matter of routine.",
        "3": "Price indices exist for costs too, such as wage and material indices.",
        "4": "Comparison is the purpose of real terms figures."
      },
      "why": "One general rate may not suit every cost (wages, energy and materials move differently), and any forecast of inflation may turn out wrong.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2e-13",
      "o": "b2e",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "Which of these statements is correct? 1: A cost that rose from $100 to $108 while the price index rose from 100 to 110 has fallen in real terms. 2: To restate a past cost in today's prices, divide it by today's index and multiply by the index of the earlier year.",
      "options": [
        "1 only",
        "2 only",
        "Both 1 and 2",
        "Neither 1 nor 2"
      ],
      "answer": 0,
      "wrong": {
        "1": "Statement 2 has the ratio upside down, and statement 1 is true.",
        "2": "Statement 2 is false: multiply by today's index and divide by the earlier one.",
        "3": "Statement 1 is true: 108 × 100 ÷ 110 = $98.18, below $100."
      },
      "why": "In first-year prices the cost is now $98.18, a real fall. Restating to today's prices multiplies by today's index over the earlier index.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2e-14",
      "o": "b2e",
      "type": "num",
      "marks": 2,
      "diff": 2,
      "stem": "Kirkby Ltd's sales revenue was $2,400,000 in 2025. For 2026 it expects sales volume to rise by 8% and selling prices to rise by 5%. What is the forecast sales revenue for 2026, to the nearest $?",
      "answer": {
        "value": 2721600,
        "dp": 0,
        "unit": "$"
      },
      "steps": [
        "Revenue = 2,400,000 × 1.08 (volume) × 1.05 (price).",
        "= 2,400,000 × 1.134 = $2,721,600."
      ],
      "why": "Volume and price changes multiply together; adding 8% and 5% to get 13% would understate the revenue.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2e-15",
      "o": "b2e",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "Annika must forecast next year's cost of steel for Thurso Ltd, which spends about $2 million a year on it. Which index is the best guide?",
      "options": [
        "A general consumer price index",
        "An index of average earnings",
        "An index of share prices",
        "A price index for steel"
      ],
      "answer": 3,
      "wrong": {
        "0": "A general index shows the average change in household prices, not steel's.",
        "1": "Earnings show the price of labour, not of steel.",
        "2": "Share prices measure company values, not input costs."
      },
      "why": "A specific price index for the item itself tracks its own price changes, which can differ widely from the general rate of inflation.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2f-01",
      "o": "b2f",
      "type": "mc",
      "marks": 2,
      "diff": 1,
      "stem": "Fenwick Ices sells far more ice cream in July and August than in any other months, and the pattern repeats every year. Which part of a time series does this describe?",
      "options": [
        "Trend",
        "Cyclical variation",
        "Seasonal variation",
        "Random variation"
      ],
      "answer": 2,
      "wrong": {
        "0": "The trend is the long-term direction, not a pattern that repeats within each year.",
        "1": "Cyclical waves last several years, linked to the economy.",
        "3": "The summer peak is regular and predictable, so it is not random."
      },
      "why": "A regular pattern that repeats within a year is seasonal variation.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2f-02",
      "o": "b2f",
      "type": "mc",
      "marks": 2,
      "diff": 1,
      "stem": "Orchard Builders' sales rose for about five years during an economic boom, fell for three years in the recession that followed, and are now rising again. Which part of a time series is this?",
      "options": [
        "Cyclical variation",
        "Seasonal variation",
        "Random variation",
        "Residual trend"
      ],
      "answer": 0,
      "wrong": {
        "1": "Seasonal patterns repeat within a year, not over eight years.",
        "2": "A boom and recession over years is a wave, not a one-off event.",
        "3": "There is no such component; the trend is the long-term movement under the waves."
      },
      "why": "A wave over several years that follows the economy's boom and recession is cyclical variation.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2f-03",
      "o": "b2f",
      "type": "mc",
      "marks": 2,
      "diff": 1,
      "stem": "Output at Halden Mills fell sharply in March because a fire closed the main shed for two weeks. In a time series of monthly output, which part would the fall appear in?",
      "options": [
        "Trend",
        "Seasonal variation",
        "Cyclical variation",
        "Random variation"
      ],
      "answer": 3,
      "wrong": {
        "0": "A two-week closure does not change the long-term direction of output.",
        "1": "A fire is not a pattern that repeats every year.",
        "2": "Cyclical variation is a wave over several years, not a one-off event."
      },
      "why": "A one-off, unpredictable event such as a fire is random (residual) variation.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2f-04",
      "o": "b2f",
      "type": "match",
      "marks": 2,
      "diff": 2,
      "stem": "Match each movement in sales to the part of a time series it belongs to.",
      "rows": [
        "Sales grow steadily over ten years as the town grows",
        "Heating oil sales rise every winter",
        "Car sales slump for three years in a recession",
        "Sales are lost in the week a flood shuts the shop"
      ],
      "cols": [
        "Trend",
        "Seasonal",
        "Cyclical",
        "Random"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "why": "Long-term growth is trend; a yearly winter rise is seasonal; a multi-year slump tied to the economy is cyclical; a one-off flood is random.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2f-05",
      "o": "b2f",
      "type": "mc",
      "marks": 2,
      "diff": 1,
      "stem": "Gilroy Ltd analyses its sales with the additive time series model. Which equation does it use (Y actual, T trend, S seasonal, R random)?",
      "options": [
        "Y = T × S × R",
        "Y = T + S + R",
        "Y = T + S × R",
        "Y = T − S − R"
      ],
      "answer": 1,
      "wrong": {
        "0": "This is the multiplicative model.",
        "2": "The model does not mix adding and multiplying in this way.",
        "3": "Seasonal and random parts are added; a negative variation is itself a minus number."
      },
      "why": "The additive model treats actual values as trend plus a seasonal amount plus a random amount.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2f-06",
      "o": "b2f",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "Tilsley Toys' sales swing above and below the trend each quarter, and the swings have grown larger every year as the trend has risen. Which model suits this data better?",
      "options": [
        "The additive model, as the swings are fixed amounts",
        "The multiplicative model, as the swings are a proportion of trend",
        "The additive model, as the trend is rising",
        "Neither model, as the swings change size"
      ],
      "answer": 1,
      "wrong": {
        "0": "The swings are not fixed: they grow with the trend.",
        "2": "A rising trend alone does not decide the model; the size of the swings does.",
        "3": "The multiplicative model is designed for swings that change in proportion to trend."
      },
      "why": "When seasonal swings grow in proportion to the trend, the multiplicative model (seasonal variation as an index of trend) fits better than fixed additive amounts.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2f-07",
      "o": "b2f",
      "type": "mr",
      "marks": 2,
      "diff": 2,
      "stem": "Which TWO of the following are limitations of forecasting with time series analysis?",
      "options": [
        "It assumes the past pattern will continue into the future",
        "It cannot be used with seasonal data",
        "Forecasts become less reliable the further ahead they go",
        "It needs no past data at all",
        "It always ignores the trend"
      ],
      "answer": [
        0,
        2
      ],
      "wrong": {
        "1": "Measuring seasonal variation is one of its main uses.",
        "3": "It is built entirely on past data.",
        "4": "Finding the trend is central to time series analysis."
      },
      "why": "Time series extrapolates the past: if conditions change the pattern breaks, and the error grows the further the trend is extended.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2f-08",
      "o": "b2f",
      "type": "mc",
      "marks": 2,
      "diff": 1,
      "stem": "Which of the following is NOT one of the components of a time series?",
      "options": [
        "Cyclical variation",
        "Random variation",
        "Correlation",
        "Trend"
      ],
      "answer": 2,
      "wrong": {
        "0": "Cyclical variation is a component: a wave over several years.",
        "1": "Random variation is a component: what is left over.",
        "3": "The trend is a component: the long-term direction."
      },
      "why": "A time series is made up of trend, seasonal, cyclical and random parts. Correlation measures how two variables move together; it is not a part of a series.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2f-09",
      "o": "b2f",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "The chart shows Penrose Garden Supplies' quarterly sales for three years (quarter 1 is the first quarter of year 1). Which statement best describes the series?",
      "chart": {
        "kind": "line",
        "title": "Quarterly sales",
        "x": "Quarter",
        "y": "Sales ($000)",
        "series": [
          {
            "label": "Sales",
            "points": [
              [
                1,
                100
              ],
              [
                2,
                110
              ],
              [
                3,
                105
              ],
              [
                4,
                140
              ],
              [
                5,
                112
              ],
              [
                6,
                122
              ],
              [
                7,
                117
              ],
              [
                8,
                152
              ],
              [
                9,
                124
              ],
              [
                10,
                134
              ],
              [
                11,
                129
              ],
              [
                12,
                164
              ]
            ]
          }
        ]
      },
      "options": [
        "A falling trend with a peak each first quarter",
        "A flat trend with no seasonal pattern",
        "A rising trend with a peak each fourth quarter",
        "A rising trend with a peak each second quarter"
      ],
      "answer": 2,
      "wrong": {
        "0": "Each year's figures are higher than the year before, and quarter 1 is a low point.",
        "1": "Sales grow year on year and jump every fourth quarter.",
        "3": "The second quarter is above the first, but the clear peak is the fourth (quarters 4, 8 and 12)."
      },
      "why": "Each quarter is 12 higher than the same quarter a year earlier (a rising trend), and quarters 4, 8 and 12 stand well above the rest (a seasonal peak).",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2f-10",
      "o": "b2f",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "Consider these statements about time series. 1: Cyclical variations repeat over periods longer than a year. 2: A pattern that repeats every week can be treated as a seasonal variation. Which is correct?",
      "options": [
        "1 only",
        "2 only",
        "Both 1 and 2",
        "Neither 1 nor 2"
      ],
      "answer": 2,
      "wrong": {
        "0": "Statement 2 is also true: seasonal means any regular short-term pattern.",
        "1": "Statement 1 is also true: cycles run over several years.",
        "3": "Both statements describe the components correctly."
      },
      "why": "Cyclical waves span several years; seasonal variation is any regular pattern within a fixed short period, so weekly or daily patterns qualify.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2f-11",
      "o": "b2f",
      "type": "match",
      "marks": 2,
      "diff": 2,
      "stem": "Are these statements about time series analysis true or false?",
      "rows": [
        "It explains why sales changed",
        "The trend shows the underlying long-term movement",
        "Random variations can be forecast from past data",
        "Its forecasts are more reliable for the near future than for years ahead"
      ],
      "cols": [
        "True",
        "False"
      ],
      "answer": [
        1,
        0,
        1,
        0
      ],
      "why": "Time series describes a pattern but not its causes. Random events are by nature unpredictable. Extrapolating a short way is safer than a long way.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2f-12",
      "o": "b2f",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "Mira manages a cinema. She has forecast next year's ticket sales by extending the trend and seasonal pattern of the last five years. A large multiplex opens two miles away next month. What is the main weakness of her forecast?",
      "options": [
        "Five years is too much data for a trend",
        "Cinemas have no seasonal pattern to measure",
        "A trend can only be found by regression",
        "The past pattern may not continue"
      ],
      "answer": 3,
      "wrong": {
        "0": "More years of data usually make the trend and seasonal pattern more reliable.",
        "1": "Cinema attendance often varies with holidays and seasons.",
        "2": "Moving averages also find a trend."
      },
      "why": "Time series assumes conditions stay as they were. A new competitor changes conditions, so the past pattern is a poor guide.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2f-13",
      "o": "b2f",
      "type": "mr",
      "marks": 2,
      "diff": 1,
      "stem": "Which TWO methods can be used to find the trend in a time series?",
      "options": [
        "Moving averages",
        "The Paasche price index",
        "Least squares linear regression",
        "The product life cycle",
        "The coefficient of variation"
      ],
      "answer": [
        0,
        2
      ],
      "wrong": {
        "1": "A Paasche index measures price change with current weights, not a trend.",
        "3": "The product life cycle describes stages of a product, not a method for finding a trend.",
        "4": "The coefficient of variation measures relative spread, not a trend."
      },
      "why": "Moving averages smooth out seasonal swings; regression fits a straight trend line through the data against time.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2f-14",
      "o": "b2f",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "The ________ is the underlying long-term movement in a time series, once short-term ups and downs have been removed. Which word(s) correctly complete this sentence?",
      "options": [
        "seasonal variation",
        "residual",
        "cyclical variation",
        "trend"
      ],
      "answer": 3,
      "wrong": {
        "0": "Seasonal variation is a short-term pattern within a year.",
        "1": "The residual is the random part left over.",
        "2": "Cyclical variation is a wave over several years, not the underlying direction."
      },
      "why": "The trend is the long-term direction of a series, with seasonal and random movements stripped out.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2f-15",
      "o": "b2f",
      "type": "mc",
      "marks": 2,
      "diff": 3,
      "stem": "Dunmore Ltd uses the multiplicative model. Which statement about its seasonal variations is correct?",
      "options": [
        "Each is an amount in units added to the trend",
        "Each is a proportion of the trend, such as 1.15",
        "Over a year they should add up to zero",
        "They are the same as the random factor"
      ],
      "answer": 1,
      "wrong": {
        "0": "Fixed amounts added to the trend belong to the additive model.",
        "2": "Additive variations add to zero; quarterly indices add to 4.",
        "3": "Seasonal and random are separate factors: Y = T × S × R."
      },
      "why": "In the multiplicative model each seasonal variation is an index, the season's value as a proportion of trend, so 1.15 means 15% above trend.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2g-01",
      "o": "b2g",
      "type": "num",
      "marks": 2,
      "diff": 1,
      "stem": "Use Arnott Ltd's annual sales in the table. What is the trend for year 3, using a 3-year moving average, to the nearest unit?",
      "table": {
        "caption": "Arnott Ltd, sales",
        "head": [
          "Year",
          "Units"
        ],
        "rows": [
          [
            "1",
            120
          ],
          [
            "2",
            135
          ],
          [
            "3",
            141
          ],
          [
            "4",
            150
          ],
          [
            "5",
            162
          ]
        ]
      },
      "answer": {
        "value": 142,
        "dp": 0,
        "unit": "units"
      },
      "steps": [
        "A 3-year moving average sits against its middle year, so the trend for year 3 uses years 2, 3 and 4.",
        "Total = 135 + 141 + 150 = 426.",
        "Trend for year 3 = 426 ÷ 3 = 142 units."
      ],
      "why": "An odd-period moving average is centred on the middle period of its run: years 2-4 give the trend for year 3.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2g-02",
      "o": "b2g",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "Use Selby Foods' quarterly sales in the table. What is the centred 4-quarter moving average trend for quarter 3 of year 1?",
      "table": {
        "caption": "Selby Foods, sales (units)",
        "head": [
          "Quarter",
          "Units"
        ],
        "rows": [
          [
            "Y1 Q1",
            200
          ],
          [
            "Y1 Q2",
            260
          ],
          [
            "Y1 Q3",
            310
          ],
          [
            "Y1 Q4",
            230
          ],
          [
            "Y2 Q1",
            216
          ],
          [
            "Y2 Q2",
            276
          ]
        ]
      },
      "options": [
        "250",
        "252",
        "254",
        "266.67"
      ],
      "answer": 1,
      "wrong": {
        "0": "This is the first 4-quarter average (Q1-Q4), which falls between Q2 and Q3: it has not been centred.",
        "2": "This is the second 4-quarter average (Q2 to Y2 Q1), which falls between Q3 and Q4.",
        "3": "This is a 3-quarter average of Q2-Q4; quarterly data needs a 4-quarter average."
      },
      "why": "4-quarter averages: 1,000 ÷ 4 = 250 and 1,016 ÷ 4 = 254. They sit either side of Q3, so the centred trend is (250 + 254) ÷ 2 = 252.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2g-03",
      "o": "b2g",
      "type": "num",
      "marks": 2,
      "diff": 1,
      "stem": "Varley Ltd uses the multiplicative model. In quarter 3, actual sales were 4,935 units and the trend was 4,700 units. What is the seasonal variation (index) for that quarter, to two decimal places?",
      "answer": {
        "value": 1.05,
        "dp": 2,
        "unit": ""
      },
      "steps": [
        "Multiplicative model: seasonal variation = actual ÷ trend.",
        "4,935 ÷ 4,700 = 1.05."
      ],
      "why": "In the multiplicative model the seasonal variation is the actual value as a proportion of trend: 1.05 means 5% above trend.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2g-04",
      "o": "b2g",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "Hartwell Ltd's trend is T = 500 + 12t, where t is the quarter number and quarter 1 of year 1 is t = 1. Quarter 21 is a first quarter, whose additive seasonal variation is −40 units. What is the forecast for quarter 21?",
      "options": [
        "700 units",
        "712 units",
        "752 units",
        "792 units"
      ],
      "answer": 1,
      "wrong": {
        "0": "This uses t = 20, the quarter before the one being forecast.",
        "2": "This is the trend alone: the seasonal variation has been left out.",
        "3": "This adds 40 instead of taking it off: the variation is negative."
      },
      "why": "Trend = 500 + 12 × 21 = 752; additive forecast = 752 + (−40) = 712 units.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2g-05",
      "o": "b2g",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "Corran plc's trend is T = 800 + 15t, where t is the quarter number. Quarter 24 is a fourth quarter, whose multiplicative seasonal index is 1.12. What is the forecast for quarter 24, to the nearest unit?",
      "options": [
        "1,036 units",
        "1,160 units",
        "1,299 units",
        "1,316 units"
      ],
      "answer": 2,
      "wrong": {
        "0": "This divides the trend by the index, which deseasonalises instead of adding the season.",
        "1": "This is the trend alone, with no seasonal index applied.",
        "3": "This uses t = 25, the quarter after the one being forecast."
      },
      "why": "Trend = 800 + 15 × 24 = 1,160; multiplicative forecast = 1,160 × 1.12 = 1,299.2, so 1,299 units.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2g-06",
      "o": "b2g",
      "type": "num",
      "marks": 2,
      "diff": 2,
      "stem": "Bexley Ltd uses the additive model. The average seasonal variations for its four quarters, before adjustment, are in the table. What is the adjusted seasonal variation for quarter 3, in units?",
      "table": {
        "caption": "Bexley Ltd, average seasonal variations (units)",
        "head": [
          "Quarter",
          "Variation"
        ],
        "rows": [
          [
            "Q1",
            -52
          ],
          [
            "Q2",
            18
          ],
          [
            "Q3",
            61
          ],
          [
            "Q4",
            -15
          ]
        ]
      },
      "answer": {
        "value": 58,
        "dp": 0,
        "unit": "units"
      },
      "steps": [
        "Additive variations must add up to zero: −52 + 18 + 61 − 15 = +12.",
        "Share the excess equally: 12 ÷ 4 = 3 to take off each quarter.",
        "Adjusted quarter 3 = 61 − 3 = +58 units."
      ],
      "why": "Over a full cycle additive seasonal variations cancel out, so any total above zero is shared equally and taken off each season.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2g-07",
      "o": "b2g",
      "type": "num",
      "marks": 2,
      "diff": 2,
      "stem": "Larch Ltd uses the multiplicative model. Its average seasonal indices before adjustment are in the table. They are adjusted to total 4, with any difference shared equally between the quarters. What is the adjusted index for quarter 2, to two decimal places?",
      "table": {
        "caption": "Larch Ltd, average seasonal indices",
        "head": [
          "Quarter",
          "Index"
        ],
        "rows": [
          [
            "Q1",
            "0.92"
          ],
          [
            "Q2",
            "1.10"
          ],
          [
            "Q3",
            "1.12"
          ],
          [
            "Q4",
            "0.90"
          ]
        ]
      },
      "answer": {
        "value": 1.09,
        "dp": 2,
        "unit": ""
      },
      "steps": [
        "Quarterly indices should add up to 4.00: 0.92 + 1.10 + 1.12 + 0.90 = 4.04.",
        "Excess = 0.04, shared equally: 0.04 ÷ 4 = 0.01 off each quarter.",
        "Adjusted quarter 2 = 1.10 − 0.01 = 1.09."
      ],
      "why": "Multiplicative indices average 1, so four quarterly indices must total 4. The excess of 0.04 is shared equally: 0.01 comes off each quarter.",
      "rev": ['solve', 'fact']
    },
    {
      "id": "b2g-08",
      "o": "b2g",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "Quarter 4 sales at Ormond Ltd were 3,060 units. The multiplicative seasonal index for quarter 4 is 0.90. What are the deseasonalised (seasonally adjusted) sales for the quarter?",
      "options": [
        "2,754 units",
        "3,060 units",
        "3,366 units",
        "3,400 units"
      ],
      "answer": 3,
      "wrong": {
        "0": "This multiplies by the index, which adds the seasonal effect again instead of removing it.",
        "1": "This is the actual figure, with no adjustment.",
        "2": "This adds 10% to the actual, but removing a 0.90 index means dividing by 0.90."
      },
      "why": "Deseasonalised value = actual ÷ seasonal index = 3,060 ÷ 0.90 = 3,400 units: the level sales would show with no seasonal effect.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2g-09",
      "o": "b2g",
      "type": "num",
      "marks": 2,
      "diff": 2,
      "stem": "Petra forecasts sales for Dunham Ltd. The centred moving average trend for the four quarters of year 3 is in the table and rises by the same amount each quarter. The additive seasonal variation for quarter 2 is +25 units. What is the forecast for quarter 2 of year 4, in units?",
      "table": {
        "caption": "Dunham Ltd, trend in year 3 (units)",
        "head": [
          "Quarter",
          "Trend"
        ],
        "rows": [
          [
            "Q1",
            410
          ],
          [
            "Q2",
            416
          ],
          [
            "Q3",
            422
          ],
          [
            "Q4",
            428
          ]
        ]
      },
      "answer": {
        "value": 465,
        "dp": 0,
        "unit": "units"
      },
      "steps": [
        "The trend rises by 6 units a quarter.",
        "Year 4 quarter 2 is two quarters after year 3 quarter 4: trend = 428 + 2 × 6 = 440.",
        "Forecast = 440 + 25 = 465 units."
      ],
      "why": "Extend the trend by its change per quarter to the quarter being forecast, then add that quarter's additive seasonal variation.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2g-10",
      "o": "b2g",
      "type": "num",
      "marks": 2,
      "diff": 3,
      "stem": "Kilbride Ltd's first centred trend value is 1,240 units for quarter 3 of year 1 and its last is 1,366 units for quarter 2 of year 3. What is the average increase in the trend per quarter, in units?",
      "answer": {
        "value": 18,
        "dp": 0,
        "unit": "units"
      },
      "steps": [
        "From Y1 Q3 to Y3 Q2 there are 7 quarterly steps (Y1 Q4, Y2 Q1-Q4, Y3 Q1, Y3 Q2).",
        "Increase = 1,366 − 1,240 = 126 units.",
        "Average per quarter = 126 ÷ 7 = 18 units."
      ],
      "why": "Divide the change by the number of gaps between the first and last trend values (7), not the number of values (8).",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2g-11",
      "o": "b2g",
      "type": "mc",
      "marks": 2,
      "diff": 1,
      "stem": "Why does a retailer publish seasonally adjusted (deseasonalised) sales figures?",
      "options": [
        "To see the underlying movement without the usual seasonal swing",
        "To forecast random one-off events such as strikes and floods in advance",
        "To count the seasonal effect twice so that forecasts are prudent",
        "To take out the trend and leave only the seasonal swings"
      ],
      "answer": 0,
      "wrong": {
        "1": "Random events cannot be forecast, and seasonal adjustment does not try to.",
        "2": "Adjustment takes the seasonal effect out; it does not add it.",
        "3": "It removes the seasonal part, leaving trend and random parts."
      },
      "why": "Removing the normal seasonal swing shows whether a change, such as higher December sales, is real growth or just the usual season.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2g-12",
      "o": "b2g",
      "type": "mc",
      "marks": 2,
      "diff": 1,
      "stem": "Rook Gyms records attendance every day, seven days a week, and the pattern repeats each week. Which period of moving average should it use to find the trend?",
      "options": [
        "4 days",
        "5 days",
        "7 days",
        "12 days"
      ],
      "answer": 2,
      "wrong": {
        "0": "4 suits quarterly data; it does not cover a full weekly cycle.",
        "1": "5 covers only the weekdays, so the weekend effect is not averaged out.",
        "3": "12 does not match the length of the weekly cycle."
      },
      "why": "The moving average must span exactly one seasonal cycle so the seasonal ups and downs cancel out: here 7 days.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2g-13",
      "o": "b2g",
      "type": "mr",
      "marks": 2,
      "diff": 2,
      "stem": "Which TWO statements about a 4-quarter moving average are correct?",
      "options": [
        "Each average falls between two quarters, so it needs centring",
        "It removes the trend, leaving only the seasonal variation",
        "It gives a trend value for every quarter, including the first and last",
        "Centring takes the average of two neighbouring 4-quarter averages",
        "It suits data whose pattern repeats every five periods"
      ],
      "answer": [
        0,
        3
      ],
      "wrong": {
        "1": "It does the opposite: it averages out the seasonal variation, leaving the trend.",
        "2": "No trend value can be found for the first two and last two quarters.",
        "4": "A five-period pattern needs a 5-period average."
      },
      "why": "The mid-point of four quarters lies between the second and third, so two neighbouring averages are averaged to place the trend against a real quarter.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2g-14",
      "o": "b2g",
      "type": "num",
      "marks": 2,
      "diff": 2,
      "stem": "Under the additive model, Malvern Ltd's actual sales for a quarter were 870 units, the trend was 820 units and the seasonal variation for the quarter is +38 units. What is the random (residual) variation, in units?",
      "answer": {
        "value": 12,
        "dp": 0,
        "unit": "units"
      },
      "steps": [
        "Additive model: Y = T + S + R, so R = Y − T − S.",
        "R = 870 − 820 − 38 = 12 units."
      ],
      "why": "The residual is what is left of the actual once trend and seasonal variation are taken away.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2g-15",
      "o": "b2g",
      "type": "match",
      "marks": 2,
      "diff": 2,
      "stem": "Are these statements about seasonal variations true or false?",
      "rows": [
        "Additive variations for the four quarters should add up to zero",
        "Multiplicative indices for the four quarters should add up to 1",
        "In the multiplicative model the seasonal effect grows as the trend grows",
        "A 3-period moving average suits quarterly data"
      ],
      "cols": [
        "True",
        "False"
      ],
      "answer": [
        0,
        1,
        0,
        1
      ],
      "why": "Additive variations cancel out over a cycle; multiplicative indices average 1, so four total 4. An index scales with the trend. Quarterly data needs a 4-period average.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2h-01",
      "o": "b2h",
      "type": "num",
      "marks": 2,
      "diff": 1,
      "stem": "A litre of cleaning fluid cost Brook Hotels $40 in the base year and costs $46 now. What is the simple price index, to the nearest whole number?",
      "answer": {
        "value": 115,
        "dp": 0,
        "unit": ""
      },
      "steps": [
        "Simple price index = current price ÷ base price × 100.",
        "46 ÷ 40 × 100 = 115."
      ],
      "why": "A simple index compares one item's current value with its base value, the base being 100: prices are 15% above the base.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2h-02",
      "o": "b2h",
      "type": "num",
      "marks": 2,
      "diff": 1,
      "stem": "Corley Ltd sold 2,500 units in the base year and 2,200 units this year. What is this year's quantity index, to the nearest whole number?",
      "answer": {
        "value": 88,
        "dp": 0,
        "unit": ""
      },
      "steps": [
        "Quantity index = current quantity ÷ base quantity × 100.",
        "2,200 ÷ 2,500 × 100 = 88."
      ],
      "why": "An index below 100 shows a fall: quantity is 12% below the base year.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2h-03",
      "o": "b2h",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "The price of a component was $50 in year 1, $55 in year 2 and $60.50 in year 3. What is the chain base index for year 3?",
      "options": [
        "10",
        "91",
        "110",
        "121"
      ],
      "answer": 2,
      "wrong": {
        "0": "This is the percentage increase, not the index.",
        "1": "This divides year 2 by year 3, the wrong way up.",
        "3": "This is a fixed base index with year 1 as base, not a chain base index."
      },
      "why": "A chain base index compares each year with the one before: 60.50 ÷ 55 × 100 = 110.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2h-04",
      "o": "b2h",
      "type": "num",
      "marks": 2,
      "diff": 2,
      "stem": "A cost index has 2020 = 100. It stood at 125 in 2023 and at 140 in 2025. What is the 2025 index if the series is rebased to 2023 = 100, to the nearest whole number?",
      "answer": {
        "value": 112,
        "dp": 0,
        "unit": ""
      },
      "steps": [
        "Rebase by dividing by the new base year's index and multiplying by 100.",
        "140 ÷ 125 × 100 = 112."
      ],
      "why": "Rebasing scales the whole series so the new base year reads 100: costs in 2025 were 12% above 2023.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2h-05",
      "o": "b2h",
      "type": "num",
      "marks": 2,
      "diff": 2,
      "stem": "Use the prices and quantities of Wexford Cafe's two main supplies in the table. What is the Laspeyre price index for the current year, to two decimal places?",
      "table": {
        "caption": "Wexford Cafe, supplies",
        "head": [
          "Item",
          "Base price ($)",
          "Base quantity",
          "Current price ($)",
          "Current quantity"
        ],
        "rows": [
          [
            "Coffee (kg)",
            4,
            100,
            5,
            90
          ],
          [
            "Milk (crate)",
            10,
            50,
            11,
            70
          ]
        ]
      },
      "answer": {
        "value": 116.67,
        "dp": 2,
        "unit": ""
      },
      "steps": [
        "Laspeyre price index = ΣP1Q0 ÷ ΣP0Q0 × 100.",
        "ΣP1Q0 = 5 × 100 + 11 × 50 = 500 + 550 = 1,050.",
        "ΣP0Q0 = 4 × 100 + 10 × 50 = 400 + 500 = 900.",
        "Index = 1,050 ÷ 900 × 100 = 116.67."
      ],
      "why": "Laspeyre weights prices by base-period quantities, so the current quantities are not used.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2h-06",
      "o": "b2h",
      "type": "mc",
      "marks": 2,
      "diff": 3,
      "stem": "Use the prices and quantities of Garth Ltd's two materials in the table. What is the Paasche price index for the current year?",
      "table": {
        "caption": "Garth Ltd, materials",
        "head": [
          "Material",
          "Base price ($)",
          "Base quantity",
          "Current price ($)",
          "Current quantity"
        ],
        "rows": [
          [
            "X",
            2,
            300,
            2.5,
            280
          ],
          [
            "Y",
            8,
            100,
            9,
            120
          ]
        ]
      },
      "options": [
        "85.39",
        "117.11",
        "117.86",
        "127.14"
      ],
      "answer": 1,
      "wrong": {
        "0": "This divides ΣP0Q1 by ΣP1Q1, the wrong way up.",
        "2": "This is the Laspeyre index, weighted by base quantities.",
        "3": "This divides current value (ΣP1Q1) by base value (ΣP0Q0), a value index in which quantities change too."
      },
      "why": "Paasche = ΣP1Q1 ÷ ΣP0Q1 × 100 = (700 + 1,080) ÷ (560 + 960) × 100 = 1,780 ÷ 1,520 × 100 = 117.11.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2h-07",
      "o": "b2h",
      "type": "num",
      "marks": 2,
      "diff": 3,
      "stem": "Use the prices and quantities of Mendel Ltd's two products in the table. What is the Laspeyre quantity index for the current year, to two decimal places?",
      "table": {
        "caption": "Mendel Ltd, products",
        "head": [
          "Product",
          "Base price ($)",
          "Base quantity",
          "Current price ($)",
          "Current quantity"
        ],
        "rows": [
          [
            "M",
            5,
            200,
            6,
            220
          ],
          [
            "N",
            20,
            40,
            22,
            45
          ]
        ]
      },
      "answer": {
        "value": 111.11,
        "dp": 2,
        "unit": ""
      },
      "steps": [
        "Laspeyre quantity index = ΣQ1P0 ÷ ΣQ0P0 × 100.",
        "ΣQ1P0 = 220 × 5 + 45 × 20 = 1,100 + 900 = 2,000.",
        "ΣQ0P0 = 200 × 5 + 40 × 20 = 1,000 + 800 = 1,800.",
        "Index = 2,000 ÷ 1,800 × 100 = 111.11."
      ],
      "why": "A Laspeyre quantity index weights the quantities by base-period prices, so the current prices are not used.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2h-08",
      "o": "b2h",
      "type": "mc",
      "marks": 2,
      "diff": 1,
      "stem": "Which statement about weighted price indices is correct?",
      "options": [
        "A Laspeyre index uses current-period quantities as weights",
        "A Paasche index uses base-period quantities as weights",
        "A Paasche index uses no weights at all",
        "A Laspeyre index uses base-period quantities as weights"
      ],
      "answer": 3,
      "wrong": {
        "0": "Current-period quantities are the weights of a Paasche index.",
        "1": "Base-period quantities are the weights of a Laspeyre index.",
        "2": "Paasche is a weighted index, using current quantities."
      },
      "why": "Laspeyre fixes its weights at base-period quantities; Paasche updates them to current-period quantities.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2h-09",
      "o": "b2h",
      "type": "mr",
      "marks": 2,
      "diff": 2,
      "stem": "Which TWO are drawbacks of a Paasche price index compared with a Laspeyre price index?",
      "options": [
        "New quantity data is needed every period",
        "It tends to overstate price rises",
        "Its weights go out of date",
        "Its indices for different years are not comparable"
      ],
      "answer": [
        0,
        3
      ],
      "wrong": {
        "1": "Overstating is Laspeyre's bias, as buyers switch away from goods whose prices rise.",
        "2": "Laspeyre's base-period weights go out of date; Paasche's are current."
      },
      "why": "Paasche weights change every period: new quantities must be collected each time, and two Paasche years use different baskets, so each compares validly only with the base.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2h-10",
      "o": "b2h",
      "type": "match",
      "marks": 2,
      "diff": 2,
      "stem": "Match each feature to the price index it describes.",
      "rows": [
        "Weights fixed at base-period quantities",
        "Weights updated to current-period quantities",
        "Tends to overstate inflation as buyers switch to cheaper goods",
        "Needs new quantity data every period"
      ],
      "cols": [
        "Laspeyre",
        "Paasche"
      ],
      "answer": [
        0,
        1,
        0,
        1
      ],
      "why": "Laspeyre's base weights ignore buyers switching to cheaper goods, so it overstates; Paasche's current weights need fresh quantities each period.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2h-11",
      "o": "b2h",
      "type": "num",
      "marks": 2,
      "diff": 2,
      "stem": "Tarrant Ltd builds a weighted price index from two inputs. Their price relatives (base = 100) and weights are in the table. What is the weighted price index, to the nearest whole number?",
      "table": {
        "caption": "Tarrant Ltd, inputs",
        "head": [
          "Input",
          "Price relative",
          "Weight"
        ],
        "rows": [
          [
            "Steel",
            110,
            3
          ],
          [
            "Paint",
            125,
            2
          ]
        ]
      },
      "answer": {
        "value": 116,
        "dp": 0,
        "unit": ""
      },
      "steps": [
        "Weighted index = Σ(relative × weight) ÷ Σweights.",
        "(110 × 3 + 125 × 2) ÷ (3 + 2) = (330 + 250) ÷ 5 = 580 ÷ 5 = 116."
      ],
      "why": "A weighted average of price relatives gives each input's price change a share that matches its importance.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2h-12",
      "o": "b2h",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "Consider these statements. 1: A chain base index shows the change from the period just before. 2: A price index of 120 means prices are 20% higher than in the base period. Which is correct?",
      "options": [
        "1 only",
        "2 only",
        "Both 1 and 2",
        "Neither 1 nor 2"
      ],
      "answer": 2,
      "wrong": {
        "0": "Statement 2 is also true: the base is 100, so 120 is 20% above it.",
        "1": "Statement 1 is also true: each period is compared with the one before.",
        "3": "Both statements are correct descriptions of index numbers."
      },
      "why": "A chain base index uses the previous period as its base each time; any index above 100 shows the percentage above its base.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2h-13",
      "o": "b2h",
      "type": "mc",
      "marks": 2,
      "diff": 1,
      "stem": "In an index number series, the period whose value is set at 100 is called the ________. Which word(s) correctly complete this sentence?",
      "options": [
        "base period",
        "current period",
        "weighting period",
        "chain period"
      ],
      "answer": 0,
      "wrong": {
        "1": "The current period is the one being compared with the base.",
        "2": "Weights may come from either period; the term does not name the 100 point.",
        "3": "There is no chain period; a chain base index uses the previous period as base."
      },
      "why": "Every index compares a period with a base period, whose value is set at 100.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2h-14",
      "o": "b2h",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "A material price index rose from 150 last year to 165 this year. By what percentage did the material price rise over the year?",
      "options": [
        "9.09%",
        "10%",
        "15%",
        "65%"
      ],
      "answer": 1,
      "wrong": {
        "0": "This divides the rise by this year's index (15 ÷ 165) instead of last year's.",
        "2": "15 is the rise in points, not a percentage.",
        "3": "This is the rise since the base year (165 − 100), not over the last year."
      },
      "why": "Percentage change = (165 − 150) ÷ 150 × 100 = 10%. A change in points must be divided by the earlier index.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2h-15",
      "o": "b2h",
      "type": "num",
      "marks": 2,
      "diff": 3,
      "stem": "Use the prices and quantities of Halsey Ltd's two components in the table. What is the Paasche price index for the current year, to two decimal places?",
      "table": {
        "caption": "Halsey Ltd, components",
        "head": [
          "Component",
          "Base price ($)",
          "Base quantity",
          "Current price ($)",
          "Current quantity"
        ],
        "rows": [
          [
            "R",
            12,
            50,
            15,
            40
          ],
          [
            "S",
            6,
            80,
            6.9,
            100
          ]
        ]
      },
      "answer": {
        "value": 119.44,
        "dp": 2,
        "unit": ""
      },
      "steps": [
        "Paasche price index = ΣP1Q1 ÷ ΣP0Q1 × 100.",
        "ΣP1Q1 = 15 × 40 + 6.9 × 100 = 600 + 690 = 1,290.",
        "ΣP0Q1 = 12 × 40 + 6 × 100 = 480 + 600 = 1,080.",
        "Index = 1,290 ÷ 1,080 × 100 = 119.44."
      ],
      "why": "Paasche weights both current and base prices by current-period quantities, so the base quantities are not used.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2i-01",
      "o": "b2i",
      "type": "mc",
      "marks": 2,
      "diff": 1,
      "stem": "Sales of Nimbus Bikes' electric scooter are rising quickly, several rivals have launched similar models, and the scooter has just started to make a profit. Which stage of the product life cycle is it in?",
      "options": [
        "Introduction",
        "Growth",
        "Maturity",
        "Decline"
      ],
      "answer": 1,
      "wrong": {
        "0": "Introduction has slow sales, few rivals and usually losses.",
        "2": "In maturity sales level off rather than rise quickly.",
        "3": "In decline sales fall."
      },
      "why": "Rapidly rising sales, new competitors arriving and the first profits are the signs of the growth stage.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2i-02",
      "o": "b2i",
      "type": "mc",
      "marks": 2,
      "diff": 1,
      "stem": "Sales of Larkin Foods' breakfast cereal have been roughly level for six years, nearly every household buys some brand of it, and rivals compete mainly on price. Which stage of the product life cycle is it in?",
      "options": [
        "Maturity",
        "Growth",
        "Introduction",
        "Decline"
      ],
      "answer": 0,
      "wrong": {
        "1": "Growth has rapidly rising sales, not level ones.",
        "2": "Introduction has low sales and few competitors.",
        "3": "Decline has falling sales, not steady ones."
      },
      "why": "Level, peak sales in a saturated market with price competition mark the maturity stage.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2i-03",
      "o": "b2i",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "The chart shows quarterly sales of a mobile phone model made by Pendle Devices. Which stage of the product life cycle was the model in during quarters 10 to 12?",
      "chart": {
        "kind": "line",
        "title": "Sales of the model",
        "x": "Quarter since launch",
        "y": "Units (000)",
        "series": [
          {
            "label": "Sales",
            "points": [
              [
                1,
                5
              ],
              [
                2,
                8
              ],
              [
                3,
                15
              ],
              [
                4,
                30
              ],
              [
                5,
                55
              ],
              [
                6,
                80
              ],
              [
                7,
                95
              ],
              [
                8,
                100
              ],
              [
                9,
                98
              ],
              [
                10,
                85
              ],
              [
                11,
                66
              ],
              [
                12,
                45
              ]
            ]
          }
        ]
      },
      "options": [
        "Introduction",
        "Growth",
        "Maturity",
        "Decline"
      ],
      "answer": 3,
      "wrong": {
        "0": "Introduction is quarters 1-3, with low, slowly rising sales.",
        "1": "Growth is quarters 4-7, when sales climb steeply.",
        "2": "Maturity is around quarters 8-9, when sales level off at their peak."
      },
      "why": "Sales fall steadily from 85,000 to 45,000 units over quarters 10-12, which is the decline stage.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2i-04",
      "o": "b2i",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "Why does a product usually make a loss in the introduction stage of its life cycle?",
      "options": [
        "Many rivals force prices down",
        "Sales volumes are low while promotion and unit costs are high",
        "Development costs are charged only in the decline stage",
        "Customers have stopped buying it"
      ],
      "answer": 1,
      "wrong": {
        "0": "Fierce price competition belongs to maturity; at launch there are few rivals.",
        "2": "Development costs arise before and at launch, not in decline.",
        "3": "Falling demand is the decline stage."
      },
      "why": "At launch few units are sold, so fixed costs are spread thinly, and heavy promotion is needed to make the product known.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2i-05",
      "o": "b2i",
      "type": "mr",
      "marks": 2,
      "diff": 2,
      "stem": "Which TWO reasons explain why the product life cycle matters when forecasting a product's sales and costs?",
      "options": [
        "A trend found in the growth stage will not continue into maturity",
        "It tells exactly how many months each stage will last",
        "Prices, unit costs and marketing spend change from stage to stage",
        "It shows that sales always grow in a straight line",
        "It removes the need for seasonal adjustment"
      ],
      "answer": [
        0,
        2
      ],
      "wrong": {
        "1": "Stage lengths vary and are hard to predict; the model gives no timings.",
        "3": "The cycle shows sales rising, levelling and falling: not a straight line.",
        "4": "Seasonal patterns still need measuring within each stage."
      },
      "why": "Forecasts that extend past trends or costs ignore the turning points the life cycle predicts, so the stage must be judged first.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2i-06",
      "o": "b2i",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "Joel fits a linear trend to three years of fast-rising sales of a fitness tracker and extends it to forecast next year. Market reports say nearly everyone who wants a tracker now has one. What is the likely effect on his forecast?",
      "options": [
        "It will be too low",
        "It will be too high",
        "It will be accurate, as the trend continues",
        "It will be unaffected, as regression allows for the stage"
      ],
      "answer": 1,
      "wrong": {
        "0": "Sales are about to level off, so they will fall short of the rising line, not exceed it.",
        "2": "The trend comes from the growth stage, which is ending.",
        "3": "A regression line only extends past data; it knows nothing of the life cycle."
      },
      "why": "A saturated market means maturity: sales level off, so extending the growth-stage trend overstates them.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2i-07",
      "o": "b2i",
      "type": "match",
      "marks": 2,
      "diff": 2,
      "stem": "Match each description to its stage of the product life cycle.",
      "rows": [
        "Few rivals, heavy marketing spend, low sales",
        "Sales rising fast, rivals entering, first profits",
        "Sales level, prices cut to defend market share",
        "Sales falling as buyers move to newer products"
      ],
      "cols": [
        "Introduction",
        "Growth",
        "Maturity",
        "Decline"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "why": "Each stage has its own pattern of sales, competition and profit: launch, rapid growth, saturation, then falling demand.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2i-08",
      "o": "b2i",
      "type": "mc",
      "marks": 2,
      "diff": 1,
      "stem": "Sales volume is usually at its highest in the ________ stage of the product life cycle. Which word correctly completes this sentence?",
      "options": [
        "introduction",
        "growth",
        "maturity",
        "decline"
      ],
      "answer": 2,
      "wrong": {
        "0": "Introduction has the lowest sales.",
        "1": "Sales rise fastest in growth but have not yet reached their peak.",
        "3": "In decline sales fall from their peak."
      },
      "why": "Sales climb through growth, level off at their peak in maturity, then fall in decline.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2i-09",
      "o": "b2i",
      "type": "match",
      "marks": 2,
      "diff": 2,
      "stem": "Are these statements about the product life cycle true or false?",
      "rows": [
        "Every product spends the same length of time in each stage",
        "A product's life can be extended by finding new uses or markets",
        "Development costs are incurred before any sales revenue",
        "A product in decline must always be withdrawn at once"
      ],
      "cols": [
        "True",
        "False"
      ],
      "answer": [
        1,
        0,
        0,
        1
      ],
      "why": "Stage lengths vary widely; relaunches and new markets can extend a life; research and design come before launch; a declining product may still be worth keeping for a while.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2i-10",
      "o": "b2i",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "Which of the following is LEAST likely in the introduction stage of a product's life?",
      "options": [
        "High unit costs",
        "Heavy advertising",
        "Many competitors",
        "Losses"
      ],
      "answer": 2,
      "wrong": {
        "0": "Low volumes make unit costs high at launch: this is likely.",
        "1": "Promotion is needed to make the product known: this is likely.",
        "3": "Low sales and high costs usually mean a loss: this is likely."
      },
      "why": "At launch the product is new, so few rivals offer anything similar; competitors arrive in the growth stage.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2i-11",
      "o": "b2i",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "Consider these statements. 1: Forecasts for a product in decline should assume its past rate of growth continues. 2: The length of each life-cycle stage varies from product to product. Which is correct?",
      "options": [
        "1 only",
        "2 only",
        "Both 1 and 2",
        "Neither 1 nor 2"
      ],
      "answer": 1,
      "wrong": {
        "0": "Statement 1 is false: in decline sales fall, so past growth will not continue.",
        "2": "Statement 1 is false, so both cannot be correct.",
        "3": "Statement 2 is true: stage lengths differ widely."
      },
      "why": "A declining product's sales are falling, so growth-based forecasts mislead; stage lengths depend on the product and market.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2i-12",
      "o": "b2i",
      "type": "mc",
      "marks": 2,
      "diff": 2,
      "stem": "Ashdown Ltd launched a new drink two months ago. Which approach is most suitable for forecasting its sales for the next year?",
      "options": [
        "Market research and managers' judgement",
        "Time series analysis of five years' sales",
        "Regression on ten years of past sales",
        "A 12-quarter moving average"
      ],
      "answer": 0,
      "wrong": {
        "1": "There are not five years of sales for a two-month-old product.",
        "2": "There is no ten-year history to regress on.",
        "3": "Twelve quarters of data do not exist yet."
      },
      "why": "A newly introduced product has almost no history, so forecasts must rest on research, test markets and judgement, not on past figures.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2i-13",
      "o": "b2i",
      "type": "mc",
      "marks": 2,
      "diff": 1,
      "stem": "When is most of the spending on research, design and testing of a new product incurred?",
      "options": [
        "During development, before launch",
        "In the maturity stage",
        "In the decline stage",
        "Spread evenly over the whole life"
      ],
      "answer": 0,
      "wrong": {
        "1": "By maturity the product has long been designed; spending is on defending share.",
        "2": "Decline brings cost-cutting, not new design work.",
        "3": "Design and testing happen mostly before launch, not evenly."
      },
      "why": "A product must be researched, designed and tested before it can be sold, so these costs come before any revenue.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2i-14",
      "o": "b2i",
      "type": "mr",
      "marks": 2,
      "diff": 1,
      "stem": "Which TWO are features of the maturity stage of the product life cycle?",
      "options": [
        "Sales grow faster than at any other stage",
        "Sales level off near their peak",
        "There are few or no competitors",
        "Competition on price is fierce",
        "The product is withdrawn from sale"
      ],
      "answer": [
        1,
        3
      ],
      "wrong": {
        "0": "The fastest growth is in the growth stage.",
        "2": "Few competitors is a feature of introduction.",
        "4": "Withdrawal happens at the end of decline."
      },
      "why": "In maturity the market is saturated: sales stop growing, and firms fight for share, often by cutting prices.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      "id": "b2i-15",
      "o": "b2i",
      "type": "mc",
      "marks": 2,
      "diff": 3,
      "stem": "Product life cycles in consumer electronics have become much shorter. What does this mean for forecasting the sales of such products?",
      "options": [
        "Long runs of past data become more useful",
        "Seasonal variations no longer need measuring",
        "Past trends become a weaker guide, as stages change quickly",
        "Forecasts can ignore the stage the product is in"
      ],
      "answer": 2,
      "wrong": {
        "0": "Short lives mean little history, and what exists soon goes out of date.",
        "1": "Seasonal patterns, such as holiday sales, still matter.",
        "3": "With quick changes of stage, knowing the stage matters more, not less."
      },
      "why": "When products move through their stages quickly, a trend from a few quarters ago may already be out of date, so forecasts need frequent revision.",
      "rev": [
        "solve",
        "fact"
      ]
    },
    {
      id: "b2h-16", o: "b2h", type: "mc", marks: 2, diff: 3,
      stem: "Varley Ltd buys two materials. Last year (the base year) it bought 100 kg of Alpha at $5 a kg and 80 kg of Beta at $10 a kg. This year Alpha costs $6 a kg and Beta $11 a kg. Using base-year quantities as weights, what is this year's price index for the two materials, to one decimal place?",
      options: ["113.8","115.0","113.3","87.8"],
      answer: 0,
      wrong: {"1":"This is the simple average of the two price relatives (120 and 110), with no weights.","2":"This adds the prices per kg ($17 / $15) and ignores the quantities.","3":"This divides base-year cost by this year's cost: the ratio upside down."},
      why: "Laspeyres index = sum of (base quantity x current price) / sum of (base quantity x base price) x 100 = (600 + 880) / (500 + 800) x 100 = 113.8.",
      rev: ['solve', 'fact']
    }
  ]
};
