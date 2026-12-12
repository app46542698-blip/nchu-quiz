/* Sedra/Smith Microelectronic Circuits 8th Ed. — Chapter 6 Study Data (137 Problems + 12 Examples) */
window.ELECTRONICS_CH6_DATA = {
  "meta": {
    "title": "電子學 Ch.6 期末複習｜Transistor Amplifiers",
    "textbook": "Sedra / Smith Microelectronic Circuits 8th Ed.",
    "prototype": false,
    "defaultId": "p6.1"
  },
  "sections": [
    {
      "id": "6.1",
      "code": "6.1",
      "title": "Basic Principles",
      "zhTitle": "基本放大原理",
      "range": [
        1,
        22
      ]
    },
    {
      "id": "6.2",
      "code": "6.2",
      "title": "Small-Signal Operation and Models",
      "zhTitle": "小訊號操作與等效模型",
      "range": [
        23,
        57
      ]
    },
    {
      "id": "6.3",
      "code": "6.3",
      "title": "Basic Configurations",
      "zhTitle": "基本放大組態（CS/CE, CG/CB, Follower）",
      "range": [
        58,
        90
      ]
    },
    {
      "id": "6.4",
      "code": "6.4",
      "title": "Biasing",
      "zhTitle": "偏壓電路設計與穩定度",
      "range": [
        91,
        115
      ]
    },
    {
      "id": "6.5",
      "code": "6.5",
      "title": "Discrete-Circuit Amplifiers",
      "zhTitle": "離散元件放大器與頻寬概念",
      "range": [
        116,
        137
      ]
    }
  ],
  "problems": [
    {
      "id": "p6.1",
      "kind": "problem",
      "number": "6.1",
      "section": "6.1",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "NMOS 放大器",
        "電壓轉換特性 VTC",
        "飽和區邊界"
      ],
      "keywords": "6.1 NMOS amplifier Fig 6.2 VTC active region saturation coordinates A B V_DD 5 V V_t 0.5 V k_n 10 mA/V^2 R_D 20 kΩ 電壓轉換特性 飽和區 端點座標",
      "enProblem": "For the MOS amplifier of Fig. 6.2(a) with <span class='math'><i>V</i><sub>DD</sub> = 5 V</span>, <span class='math'><i>V</i><sub>t</sub> = 0.5 V</span>, <span class='math'><i>k</i><sub>n</sub> = 10 mA/V<sup>2</sup></span>, and <span class='math'><i>R</i><sub>D</sub> = 20 kΩ</span>, determine the coordinates of the active-region segment (AB) of the VTC [Fig. 6.2(b)].",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_2.webp",
          "caption": "參考課本原圖 Figure 6.2"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_1_prob.webp",
          "caption": "課本原題 Problem 6.1"
        },
        {
          "src": "./assets/electronics-ch6/p6_1_prob_2.webp",
          "caption": "課本原題 Problem 6.1（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_1_prob.webp",
          "caption": "課本原題 Problem 6.1"
        },
        {
          "src": "./assets/electronics-ch6/p6_1_prob_2.webp",
          "caption": "課本原題 Problem 6.1（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_2.webp",
          "caption": "參考課本原圖 Figure 6.2"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_1_sol.webp",
          "caption": "官方解答手冊 6.1"
        }
      ],
      "zhTranslation": "針對圖 6.2(a) 的 MOS 放大器，已知 <span class=\"math\"><i>V</i><sub>DD</sub> = 5 V</span>、<span class=\"math\"><i>V</i><sub>t</sub> = 0.5 V</span>、<span class=\"math\"><i>k</i><sub>n</sub> = 10 mA/V<sup>2</sup></span> 且 <span class=\"math\"><i>R</i><sub>D</sub> = 20 kΩ</span>，試求其電壓轉換特性（VTC）中主動／飽和區線段（AB）的兩端點座標［見圖 6.2(b)］。",
      "zhHint": "端點 A 位於截止區與飽和區交界（<i>v</i><sub>GS</sub> = <i>V</i><sub>t</sub>, <i>i</i><sub>D</sub> = 0）；端點 B 位於飽和區與三極體區交界（<i>v</i><sub>DS</sub> = <i>v</i><sub>GS</sub> − <i>V</i><sub>t</sub> = <i>V</i><sub>OV</sub>），直接代入課本 Eq. (6.6) 即可求得。",
      "zhGuide": {
        "concept": "NMOS 共源極放大器的 VTC 中，線段 AB 為可作為線性放大器使用的飽和區（Active/Saturation region）。A 點為導通臨界點，B 點則滿足夾止邊界條件 <i>v</i><sub>DS</sub>|<sub>B</sub> = <i>v</i><sub>GS</sub>|<sub>B</sub> − <i>V</i><sub>t</sub>。",
        "steps": [
          {
            "title": "步驟 1：求端點 A（截止／飽和交界）座標",
            "html": "當輸入電壓剛好到達臨界電壓 <span class=\"math\"><i>v</i><sub>GS</sub> = <i>V</i><sub>t</sub></span> 時，電晶體開始導通但汲極電流仍為零（<span class=\"math\"><i>i</i><sub>D</sub> = 0</span>），因此電阻 <span class=\"math\"><i>R</i><sub>D</sub></span> 上無壓降：<span class=\"math-block\"><i>v</i><sub>GS</sub>|<sub>A</sub> = <i>V</i><sub>t</sub> = <b>0.5 V</b>&emsp;，&emsp;<i>v</i><sub>DS</sub>|<sub>A</sub> = <i>V</i><sub>DD</sub> = <b>5 V</b></span>故 A 點座標為 <span class=\"math\">(0.5 V, 5 V)</span>。"
          },
          {
            "title": "步驟 2：利用課本 Eq. (6.6) 求端點 B（飽和／三極體交界）座標",
            "html": "在 B 點，MOSFET 處於飽和區與三極體區交界，滿足 <span class=\"math\"><i>V</i><sub>DS</sub>|<sub>B</sub> = <i>V</i><sub>GS</sub>|<sub>B</sub> − <i>V</i><sub>t</sub> = <i>V</i><sub>OV</sub>|<sub>B</sub></span>，配合迴路方程式 <span class=\"math\"><i>V</i><sub>DS</sub>|<sub>B</sub> = <i>V</i><sub>DD</sub> − <span class=\"frac\"><span>1</span><span>2</span></span><i>k</i><sub>n</sub><i>R</i><sub>D</sub>(<i>V</i><sub>OV</sub>|<sub>B</sub>)<sup>2</sup></span> 解二次方程式（即課本 Eq. (6.6)）：<span class=\"math-block\"><i>V</i><sub>GS</sub>|<sub>B</sub> = <i>V</i><sub>t</sub> + <span class=\"frac\"><span>√(2<i>k</i><sub>n</sub><i>R</i><sub>D</sub><i>V</i><sub>DD</sub> + 1) − 1</span><span><i>k</i><sub>n</sub><i>R</i><sub>D</sub></span></span> = 0.5 + <span class=\"frac\"><span>√(2 × 10 × 20 × 5 + 1) − 1</span><span>10 × 20</span></span> = 0.5 + 0.22 = <b>0.72 V</b></span>其中 <span class=\"math\"><i>k</i><sub>n</sub><i>R</i><sub>D</sub> = (10 mA/V<sup>2</sup>)(20 kΩ) = 200 V<sup>−1</sup></span>，<span class=\"math\">(√2001 − 1)/200 ≈ 0.22 V</span>。<br>接著求得 B 點縱座標：<span class=\"math-block\"><i>V</i><sub>DS</sub>|<sub>B</sub> = <i>V</i><sub>GS</sub>|<sub>B</sub> − <i>V</i><sub>t</sub> = <i>V</i><sub>OV</sub>|<sub>B</sub> = <b>0.22 V</b></span>故 B 點座標為 <span class=\"math\">(0.72 V, 0.22 V)</span>。"
          }
        ],
        "pitfalls": [
          "<b>單位一致性：</b> <i>k</i><sub>n</sub> 用 <code>mA/V²</code>、<i>R</i><sub>D</sub> 用 <code>kΩ</code> 時，乘積 <i>k</i><sub>n</sub><i>R</i><sub>D</sub> 剛好以 <code>V⁻¹</code> 為單位（mA × kΩ = V），不需再換算 10<sup>−3</sup> 與 10<sup>3</sup>。",
          "<b>注意 B 點定義：</b> B 點不是 <i>v</i><sub>DS</sub> = 0，而是 <i>v</i><sub>DS</sub> = <i>v</i><sub>GS</sub> − <i>V</i><sub>t</sub>（即 <i>V</i><sub>DS</sub>|<sub>B</sub> = <i>V</i><sub>OV</sub>|<sub>B</sub>）。"
        ],
        "finalAnswer": "A: (0.5 V, 5 V)；B: (0.72 V, 0.22 V)"
      }
    },
    {
      "id": "p6.2",
      "kind": "problem",
      "number": "6.2",
      "section": "6.1",
      "ready": true,
      "essential": true,
      "design": true,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "MOSFET 偏壓設計",
        "小訊號電壓增益",
        "輸出負向擺幅"
      ],
      "keywords": "6.2 MOS amplifier bias point Q Fig 6.3 V_OV 0.2 V V_DS 1 V R_D point B small-signal voltage gain negative signal swing peak input signal 偏壓 增益 擺幅",
      "enProblem": "It is required to bias the MOS amplifier of Fig. 6.3 at point Q for which <span class='math'><i>V</i><sub>OV</sub> = 0.2 V</span> and <span class='math'><i>V</i><sub>DS</sub> = 1 V</span>. Find the required value of <span class='math'><i>R</i><sub>D</sub></span> when <span class='math'><i>V</i><sub>DD</sub> = 5 V</span>, <span class='math'><i>V</i><sub>t</sub> = 0.5 V</span>, and <span class='math'><i>k</i><sub>n</sub> = 10 mA/V<sup>2</sup></span>. Also specify the coordinates of the VTC end point B. What is the small-signal voltage gain of this amplifier? Assuming linear operation, what is the maximum allowable negative signal swing at the output? What is the corresponding peak input signal?",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_3.webp",
          "caption": "參考課本原圖 Figure 6.3"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_2_prob.webp",
          "caption": "課本原題 Problem 6.2"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_2_prob.webp",
          "caption": "課本原題 Problem 6.2"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_3.webp",
          "caption": "參考課本原圖 Figure 6.3"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_2_sol.webp",
          "caption": "官方解答手冊 6.2"
        }
      ],
      "zhTranslation": "要求將圖 6.3 的 MOS 放大器偏壓於工作點 Q，使其過驅動電壓 <span class=\"math\"><i>V</i><sub>OV</sub> = 0.2 V</span> 且 <span class=\"math\"><i>V</i><sub>DS</sub> = 1 V</span>。已知 <span class=\"math\"><i>V</i><sub>DD</sub> = 5 V</span>、<span class=\"math\"><i>V</i><sub>t</sub> = 0.5 V</span> 及 <span class=\"math\"><i>k</i><sub>n</sub> = 10 mA/V<sup>2</sup></span>，試求所需的 <span class=\"math\"><i>R</i><sub>D</sub></span> 值？並指出 VTC 端點 B 的座標。此放大器的小訊號電壓增益為何？假設為線性操作，輸出端允許的最大負向訊號擺幅為何？對應的輸入訊號峰值為何？",
      "zhHint": "先用飽和區電流公式由 <i>V</i><sub>OV</sub> 求出直流偏壓電流 <i>I</i><sub>DQ</sub>，進而求得 <i>R</i><sub>D</sub>；再用 Eq. (6.6)–(6.8) 找端點 B 與增益 <i>A</i><sub>v</sub> = −<i>k</i><sub>n</sub><i>R</i><sub>D</sub><i>V</i><sub>OV</sub>；最大負向輸出擺幅即為偏壓點 <i>V</i><sub>DSQ</sub> 到飽和邊界 <i>V</i><sub>DS</sub>|<sub>B</sub> 的距離。",
      "zhGuide": {
        "concept": "在飽和區工作點 Q，直流電流 <i>I</i><sub>DQ</sub> 僅由 <i>V</i><sub>OV</sub> 決定，配合歐姆定律可得 <i>R</i><sub>D</sub>；輸出負向訊號的極限受限於電晶體不能進入三極體區（即瞬間 <i>v</i><sub>DS</sub> 不得低於 <i>V</i><sub>DS</sub>|<sub>B</sub>）。",
        "steps": [
          {
            "title": "步驟 1：求偏壓電流 <i>I</i><sub>DQ</sub> 與汲極電阻 <i>R</i><sub>D</sub>",
            "html": "於工作點 Q（<span class=\"math\"><i>V</i><sub>OV</sub> = 0.2 V</span>、<span class=\"math\"><i>V</i><sub>DS</sub> = 1 V</span>），電晶體操作於飽和區：<span class=\"math-block\"><i>I</i><sub>DQ</sub> = <span class=\"frac\"><span>1</span><span>2</span></span><i>k</i><sub>n</sub><i>V</i><sub>OV</sub><sup>2</sup> = <span class=\"frac\"><span>1</span><span>2</span></span> × 10 × (0.2)<sup>2</sup> = <b>0.2 mA</b></span><span class=\"math-block\"><i>R</i><sub>D</sub> = <span class=\"frac\"><span><i>V</i><sub>DD</sub> − <i>V</i><sub>DS</sub></span><span><i>I</i><sub>DQ</sub></span></span> = <span class=\"frac\"><span>5 − 1</span><span>0.2</span></span> = <b>20 kΩ</b></span>"
          },
          {
            "title": "步驟 2：求 VTC 端點 B 座標",
            "html": "套用課本 Eq. (6.6) 與 (6.7)（參數與習題 6.1 相同）：<span class=\"math-block\"><i>V</i><sub>GS</sub>|<sub>B</sub> = <i>V</i><sub>t</sub> + <span class=\"frac\"><span>√(2<i>k</i><sub>n</sub><i>R</i><sub>D</sub><i>V</i><sub>DD</sub> + 1) − 1</span><span><i>k</i><sub>n</sub><i>R</i><sub>D</sub></span></span> = 0.5 + <span class=\"frac\"><span>√(2 × 10 × 20 × 5 + 1) − 1</span><span>10 × 20</span></span> = 0.5 + 0.22 = <b>0.72 V</b></span><span class=\"math-block\"><i>V</i><sub>DS</sub>|<sub>B</sub> = <span class=\"frac\"><span>√(2<i>k</i><sub>n</sub><i>R</i><sub>D</sub><i>V</i><sub>DD</sub> + 1) − 1</span><span><i>k</i><sub>n</sub><i>R</i><sub>D</sub></span></span> = <b>0.22 V</b></span>故端點 B 座標為 <span class=\"math\">(0.72 V, 0.22 V)</span>。"
          },
          {
            "title": "步驟 3：計算小訊號電壓增益 <i>A</i><sub>v</sub>",
            "html": "由課本 Eq. (6.8)（<span class=\"math\"><i>g</i><sub>m</sub> = <i>k</i><sub>n</sub><i>V</i><sub>OV</sub></span>）：<span class=\"math-block\"><i>A</i><sub>v</sub> = −<i>k</i><sub>n</sub><i>R</i><sub>D</sub><i>V</i><sub>OV</sub> = −10 × 20 × 0.2 = <b>−40 V/V</b></span>"
          },
          {
            "title": "步驟 4：求最大負向輸出擺幅與對應輸入峰值",
            "html": "為保持電晶體在飽和區，輸出端最低瞬間電壓不可低於 <span class=\"math\"><i>V</i><sub>DS</sub>|<sub>B</sub> = 0.22 V</span>，因此最大允許負向輸出擺幅為：<span class=\"math-block\"><i>V</i><sub>DSQ</sub> − <i>V</i><sub>DS</sub>|<sub>B</sub> = 1 − 0.22 = <b>0.78 V</b></span>假設放大器在 Q 點附近線性操作，對應的輸入訊號峰值為：<span class=\"math-block\"><i>v̂</i><sub>gs</sub> = <span class=\"frac\"><span>0.78 V</span><span>|<i>A</i><sub>v</sub>|</span></span> = <span class=\"frac\"><span>0.78</span><span>40</span></span> = <b>19.5 mV</b></span>"
          }
        ],
        "pitfalls": [
          "<b>別誤將輸出最低點當成 0 V 或 <i>V</i><sub>OVQ</sub> = 0.2 V：</b> 輸出往下擺動時，輸入 <i>v</i><sub>GS</sub> 同時往上升高，因此飽和邊界會發生在 <i>V</i><sub>DS</sub>|<sub>B</sub> = 0.22 V（高於靜態的 <i>V</i><sub>OVQ</sub> = 0.2 V）。",
          "<b>檢查線性近似條件：</b> 輸入峰值 19.5 mV 遠小於 2<i>V</i><sub>OV</sub> = 0.4 V，滿足小訊號線性近似。"
        ],
        "finalAnswer": "R_D = 20 kΩ；B: (0.72 V, 0.22 V)；A_v = −40 V/V；最大負向擺幅 = 0.78 V；v̂_gs = 19.5 mV"
      }
    },
    {
      "id": "p6.3",
      "kind": "problem",
      "number": "6.3",
      "section": "6.1",
      "ready": true,
      "essential": true,
      "design": true,
      "difficulty": 1,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "MOSFET 放大器設計",
        "最大增益與擺幅權衡",
        "元件尺寸 W/L 設計"
      ],
      "keywords": "6.3 design MOS amplifier Fig 6.4 maximum gain output voltage swing 0.2 V V_DD 2 V V_OV 0.2 V V_DS I_D 100 uA R_D k_n' 400 uA/V^2 W/L 放大器設計 擺幅 寬長比",
      "enProblem": "Design the MOS amplifier of Fig. 6.4(a) to obtain maximum gain while allowing for an output voltage swing of at least ±0.2 V. Let <span class='math'><i>V</i><sub>DD</sub> = 2 V</span>, and use an overdrive voltage of approximately 0.2 V.<div class='en-subparts'><div><b>(a)</b> Specify <span class='math'><i>V</i><sub>DS</sub></span> at the bias point.</div><div><b>(b)</b> What is the gain achieved? What is the signal amplitude <span class='math'><i>v̂</i><sub>gs</sub></span> that results in the 0.2-V signal amplitude at the output?</div><div><b>(c)</b> If the dc bias current in the drain is to be 100 μA, what value of <span class='math'><i>R</i><sub>D</sub></span> is needed?</div><div><b>(d)</b> If <span class='math'><i>k</i>′<sub>n</sub> = 400 μA/V<sup>2</sup></span>, what <span class='math'><i>W</i>/<i>L</i></span> ratio is required for the MOSFET?</div></div>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_6.webp",
          "caption": "原題電路圖 Figure P6.6"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_4.webp",
          "caption": "參考課本原圖 Figure 6.4"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_6.webp",
          "caption": "參考課本原圖 Figure 6.6"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_3_prob.webp",
          "caption": "課本原題 Problem 6.3"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_3_prob.webp",
          "caption": "課本原題 Problem 6.3"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_6.webp",
          "caption": "原題電路圖 Figure P6.6"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_4.webp",
          "caption": "參考課本原圖 Figure 6.4"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_6.webp",
          "caption": "參考課本原圖 Figure 6.6"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_3_sol.webp",
          "caption": "官方解答手冊 6.3"
        },
        {
          "src": "./assets/electronics-ch6/p6_3_sol_2.webp",
          "caption": "官方解答手冊 6.3（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_3_sol_3.webp",
          "caption": "官方解答手冊 6.3（續 3）"
        }
      ],
      "zhTranslation": "試設計圖 6.4(a) 的 MOS 放大器，使其在允許至少 <span class=\"math\">±0.2 V</span> 輸出電壓擺幅的條件下獲得最大電壓增益。設 <span class=\"math\"><i>V</i><sub>DD</sub> = 2 V</span>，並使用約 <span class=\"math\">0.2 V</span> 的過驅動電壓。<br>(a) 指定偏壓點處的 <span class=\"math\"><i>V</i><sub>DS</sub></span>。<br>(b) 所得電壓增益為何？產生 <span class=\"math\">0.2 V</span> 輸出訊號振幅所需的輸入訊號振幅 <span class=\"math\"><i>v̂</i><sub>gs</sub></span> 為何？<br>(c) 若汲極直流偏壓電流設計為 <span class=\"math\">100 μA</span>，需要多大的 <span class=\"math\"><i>R</i><sub>D</sub></span>？<br>(d) 若 <span class=\"math\"><i>k</i><sub>n</sub>' = 400 μA/V<sup>2</sup></span>，此 MOSFET 所需的寬長比 <span class=\"math\"><i>W</i>/<i>L</i></span> 為何？",
      "zhHint": "負向輸出擺幅會逼近飽和邊界 B，因此最大化增益的最佳偏壓點為 <i>V</i><sub>DS</sub>|<sub>Q</sub> = <i>V</i><sub>DS</sub>|<sub>B</sub> + 0.2 V；再透過線性斜率關係 <i>V</i><sub>DS</sub>|<sub>B</sub> = <i>V</i><sub>OV</sub> + <i>v̂</i><sub>gs</sub> 與 Eq. (6.8) 聯立解出 <i>k</i><sub>n</sub><i>R</i><sub>D</sub>。",
      "zhGuide": {
        "concept": "對固定 <i>V</i><sub>DD</sub> 與 <i>V</i><sub>OV</sub> 的共源極放大器，偏壓點 <i>V</i><sub>DS</sub>|<sub>Q</sub> 越低，增益越大，但負向擺幅越小。因此要在保有 0.2 V 負向擺幅下最大化增益，必須將 Q 點設在距離飽和邊界 B 剛好高出 0.2 V 之處。",
        "steps": [
          {
            "title": "步驟 1：(a) 聯立求解 <i>k</i><sub>n</sub><i>R</i><sub>D</sub> 與偏壓點 <i>V</i><sub>DS</sub>|<sub>Q</sub>",
            "html": "為保留 <span class=\"math\">−0.2 V</span> 的輸出擺幅且獲得最大增益，將 Q 點置於：<span class=\"math-block\"><i>V</i><sub>DS</sub>|<sub>Q</sub> = <i>V</i><sub>DS</sub>|<sub>B</sub> + 0.2 V &emsp;&emsp;(1)</span>由飽和邊界公式 Eq. (6.8) 可知：<span class=\"math-block\"><i>V</i><sub>DS</sub>|<sub>B</sub> = <span class=\"frac\"><span>√(2<i>k</i><sub>n</sub><i>R</i><sub>D</sub><i>V</i><sub>DD</sub> + 1) − 1</span><span><i>k</i><sub>n</sub><i>R</i><sub>D</sub></span></span> &emsp;&emsp;(2)</span>另一方面，從 VTC 的線性近似幾何關係可得 <span class=\"math\"><i>V</i><sub>DS</sub>|<sub>B</sub> = <i>V</i><sub>OV</sub> + <i>v̂</i><sub>gs</sub></span>，其中 <span class=\"math\"><i>V</i><sub>OV</sub> = 0.2 V</span> 且：<span class=\"math-block\"><i>v̂</i><sub>gs</sub> = <span class=\"frac\"><span>0.2 V</span><span>|<i>A</i><sub>v</sub>|</span></span> = <span class=\"frac\"><span>0.2</span><span><i>k</i><sub>n</sub><i>R</i><sub>D</sub><i>V</i><sub>OV</sub></span></span> = <span class=\"frac\"><span>0.2</span><span><i>k</i><sub>n</sub><i>R</i><sub>D</sub> × 0.2</span></span> = <span class=\"frac\"><span>1</span><span><i>k</i><sub>n</sub><i>R</i><sub>D</sub></span></span></span>因此：<span class=\"math-block\"><i>V</i><sub>DS</sub>|<sub>B</sub> = 0.2 + <span class=\"frac\"><span>1</span><span><i>k</i><sub>n</sub><i>R</i><sub>D</sub></span></span> &emsp;&emsp;(3)</span>聯立 (2) 與 (3) 並代入 <span class=\"math\"><i>V</i><sub>DD</sub> = 2 V</span>，整理為 <span class=\"math\"><i>k</i><sub>n</sub><i>R</i><sub>D</sub></span> 的一元二次方程式（即 <span class=\"math\">(<i>k</i><sub>n</sub><i>R</i><sub>D</sub>)<sup>2</sup> − 80(<i>k</i><sub>n</sub><i>R</i><sub>D</sub>) + 75 = 0</span>），解得合理大正根：<span class=\"math-block\"><i>k</i><sub>n</sub><i>R</i><sub>D</sub> = <b>79.05</b></span>代回 (3) 與 (1) 式得：<span class=\"math-block\"><i>V</i><sub>DS</sub>|<sub>B</sub> = 0.2 + <span class=\"frac\"><span>1</span><span>79.05</span></span> = 0.2127 V &emsp;⇒&emsp; <i>V</i><sub>DS</sub>|<sub>Q</sub> = 0.2127 + 0.2 = <b>0.4127 V</b></span>（此時正向裕度 <span class=\"math\">2 − 0.4127 = 1.587 V &gt; 0.2 V</span>，自然滿足正向 0.2 V 擺幅。）"
          },
          {
            "title": "步驟 2：(b) 計算增益 <i>A</i><sub>v</sub> 與輸入振幅 <i>v̂</i><sub>gs</sub>",
            "html": "<span class=\"math-block\"><i>A</i><sub>v</sub> = −<i>k</i><sub>n</sub><i>R</i><sub>D</sub><i>V</i><sub>OV</sub> = −79.05 × 0.2 = <b>−15.81 V/V</b></span><span class=\"math-block\"><i>v̂</i><sub>gs</sub> = <span class=\"frac\"><span>0.2</span><span>|<i>A</i><sub>v</sub>|</span></span> = <span class=\"frac\"><span>0.2</span><span>15.81</span></span> = <b>12.7 mV</b></span>"
          },
          {
            "title": "步驟 3：(c) 由直流電流 <i>I</i><sub>D</sub> = 100 μA 求 <i>R</i><sub>D</sub>",
            "html": "已知 <span class=\"math\"><i>I</i><sub>D</sub> = 100 μA = 0.1 mA</span>：<span class=\"math-block\"><i>R</i><sub>D</sub> = <span class=\"frac\"><span><i>V</i><sub>DD</sub> − <i>V</i><sub>DS</sub>|<sub>Q</sub></span><span><i>I</i><sub>D</sub></span></span> = <span class=\"frac\"><span>2 − 0.4127</span><span>0.1</span></span> = <b>15.87 kΩ</b></span>"
          },
          {
            "title": "步驟 4：(d) 求 <i>k</i><sub>n</sub> 與寬長比 <i>W</i>/<i>L</i>",
            "html": "由 <span class=\"math\"><i>k</i><sub>n</sub><i>R</i><sub>D</sub> = 79.05</span> 求得 <span class=\"math\"><i>k</i><sub>n</sub></span>，再除以 <span class=\"math\"><i>k</i><sub>n</sub>' = 400 μA/V<sup>2</sup> = 0.4 mA/V<sup>2</sup></span>：<span class=\"math-block\"><i>k</i><sub>n</sub> = <span class=\"frac\"><span>79.05</span><span>15.87</span></span> = 4.98 mA/V<sup>2</sup> &emsp;⇒&emsp; <span class=\"frac\"><span><i>W</i></span><span><i>L</i></span></span> = <span class=\"frac\"><span>4.98</span><span>0.4</span></span> = <b>12.45</b></span>"
          }
        ],
        "pitfalls": [
          "<b>為何只考慮負向擺幅限制？</b> 因為靜態工作點 <i>V</i><sub>DS</sub>|<sub>Q</sub> = 0.4127 V 離電源 <i>V</i><sub>DD</sub> = 2 V 還有 1.587 V 空間，正向擺幅遠大於 0.2 V，瓶頸一定在負向擺幅（進入三極體區）。",
          "<b>二次方程式有兩個正根：</b> 另一個小根 <i>k</i><sub>n</sub><i>R</i><sub>D</sub> ≈ 0.95 會使 <i>V</i><sub>DS</sub>|<sub>B</sub> = 1.25 V、增益極小，題目要求最大增益，故取較大根 79.05。"
        ],
        "finalAnswer": "(a) V_DS = 0.4127 V；(b) A_v = −15.81 V/V, v̂_gs = 12.7 mV；(c) R_D = 15.87 kΩ；(d) W/L = 12.45"
      }
    },
    {
      "id": "p6.4",
      "kind": "problem",
      "number": "6.4",
      "section": "6.1",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "共射極 CE",
        "小訊號電壓增益",
        "輸出擺幅與飽和極限"
      ],
      "keywords": "6.4 BJT amplifier Fig 6.6 V_CC 5 V V_CE 1 V voltage gain negative swing saturation input signal 集射極 增益 飽和區 擺幅",
      "enProblem": "A BJT amplifier circuit such as that in Fig. 6.6 is operated with <span class='math'><i>V</i><sub>CC</sub> = +5 V</span> and is biased at <span class='math'><i>V</i><sub>CE</sub> = +1 V</span>. Find the voltage gain, the maximum allowed output negative swing without the transistor entering saturation, and the corresponding maximum input signal permitted.",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_6.webp",
          "caption": "參考課本原圖 Figure 6.6"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_4_prob.webp",
          "caption": "課本原題 Problem 6.4"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_4_prob.webp",
          "caption": "課本原題 Problem 6.4"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_6.webp",
          "caption": "參考課本原圖 Figure 6.6"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_4_sol.webp",
          "caption": "官方解答手冊 6.4"
        }
      ],
      "zhTranslation": "一如圖 6.6 所示的 BJT 放大器電路，操作於 <span class=\"math\"><i>V</i><sub>CC</sub> = +5 V</span>，並偏壓於 <span class=\"math\"><i>V</i><sub>CE</sub> = +1 V</span>。試求此放大器的電壓增益、電晶體不致進入飽和區時所允許的最大輸出負向擺幅，以及對應允許的最大輸入訊號振幅。",
      "zhHint": "在基本 CE 電路（Fig. 6.6）中，電壓增益可寫成 <i>A</i><sub>v</sub> = −(<i>V</i><sub>CC</sub> − <i>V</i><sub>CE</sub>)/<i>V</i><sub>T</sub>（與 <i>I</i><sub>C</sub> 無關）；BJT 進入飽和區的門檻約為 <i>v</i><sub>CE</sub> ≤ 0.3 V。",
      "zhGuide": {
        "concept": "當射極接地且集極只接電阻 <i>R</i><sub>C</sub> 時，壓降 <i>I</i><sub>C</sub><i>R</i><sub>C</sub> = <i>V</i><sub>CC</sub> − <i>V</i><sub>CE</sub>，因此小訊號增益直接正比於電阻上的直流壓降，並反比於熱電壓 <i>V</i><sub>T</sub> = 25 mV。",
        "steps": [
          {
            "title": "步驟 1：計算小訊號電壓增益 <i>A</i><sub>v</sub>",
            "html": "參考圖 6.6，代課本 Eq. (6.22)（室溫 <span class=\"math\"><i>V</i><sub>T</sub> = 25 mV = 0.025 V</span>）：<span class=\"math-block\"><i>A</i><sub>v</sub> = −<span class=\"frac\"><span><i>V</i><sub>CC</sub> − <i>V</i><sub>CE</sub></span><span><i>V</i><sub>T</sub></span></span> = −<span class=\"frac\"><span>5 − 1</span><span>0.025</span></span> = <b>−160 V/V</b></span>"
          },
          {
            "title": "步驟 2：求最大允許輸出負向擺幅",
            "html": "當 <span class=\"math\"><i>v</i><sub>CE</sub> ≤ 0.3 V</span> 時 BJT 進入飽和區，因此從偏壓點 <span class=\"math\"><i>V</i><sub>CE</sub> = 1 V</span> 往下最多可擺動：<span class=\"math-block\">Δ<i>v</i><sub>o,max(−)</sub> = 1 − 0.3 = <b>0.7 V</b></span>"
          },
          {
            "title": "步驟 3：求對應的最大允許輸入訊號峰值 <i>v̂</i><sub>be</sub>",
            "html": "假設在工作點附近為線性操作：<span class=\"math-block\"><i>v̂</i><sub>be</sub> = <span class=\"frac\"><span>0.7 V</span><span>|<i>A</i><sub>v</sub>|</span></span> = <span class=\"frac\"><span>0.7</span><span>160</span></span> = <b>4.4 mV</b></span>（精確值為 <span class=\"math\">4.375 mV</span>，四捨五入取 <span class=\"math\">4.4 mV</span>。）"
          }
        ],
        "pitfalls": [
          "<b>記憶 BJT 飽和邊界：</b> 課本在 Fig. 6.2(d) 與 Sec. 6.1 統一將 BJT 進入飽和區邊界取為 <i>v</i><sub>CE</sub> = 0.3 V（而非 0.2 V 或 0 V）。",
          "<b>增益符號不可漏：</b> CE 放大器為反相放大，電壓增益為負值（−160 V/V）。"
        ],
        "finalAnswer": "A_v = −160 V/V；最大負向輸出擺幅 = 0.7 V；v̂_be = 4.4 mV"
      }
    },
    {
      "id": "p6.5",
      "kind": "problem",
      "number": "6.5",
      "section": "6.1",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "低壓 BJT 放大器",
        "增益與偏壓權衡",
        "電源電壓影響"
      ],
      "keywords": "6.5 low-voltage BJT amplifier V_CC 1.0 1.5 2.0 3.0 V saturate 0.3 V largest voltage gain V_CC/2 negative swing 0.4 V 低壓放大器 最大增益",
      "enProblem": "A designer considers a number of low-voltage BJT amplifier designs utilizing power supplies with voltage <span class='math'><i>V</i><sub>CC</sub></span> of 1.0, 1.5, 2.0, or 3.0 V. For transistors that saturate at <span class='math'><i>V</i><sub>CE</sub> = 0.3 V</span>, what is the largest possible voltage gain achievable with each of these supply voltages? If in each case biasing is adjusted so that <span class='math'><i>V</i><sub>CE</sub> = <i>V</i><sub>CC</sub>/2</span>, what gains are achieved? If a negative-going output signal swing of 0.4 V is required, at what <span class='math'><i>V</i><sub>CE</sub></span> should the transistor be biased to obtain maximum gain? What is the gain achieved with each of the supply voltages? (Notice that all of these gains are independent of the value of <span class='math'><i>I</i><sub>C</sub></span> chosen!)",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_5_prob.webp",
          "caption": "課本原題 Problem 6.5"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_5_prob.webp",
          "caption": "課本原題 Problem 6.5"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_5_sol.webp",
          "caption": "官方解答手冊 6.5"
        },
        {
          "src": "./assets/electronics-ch6/p6_5_sol_2.webp",
          "caption": "官方解答手冊 6.5（續 2）"
        }
      ],
      "zhTranslation": "某設計者考慮多組低電壓 BJT 放大器設計，分別採用電源電壓 <span class=\"math\"><i>V</i><sub>CC</sub> = 1.0、1.5、2.0、3.0 V</span>。假設電晶體於 <span class=\"math\"><i>V</i><sub>CE</sub> = 0.3 V</span> 進入飽和區：<br>(1) 各電源電壓下所能達到的最大可能電壓增益為何？<br>(2) 若在各種情況下均將偏壓調整為 <span class=\"math\"><i>V</i><sub>CE</sub> = <i>V</i><sub>CC</sub> / 2</span>，所能達到的增益分別為何？<br>(3) 若需要 <span class=\"math\">0.4 V</span> 的負向輸出訊號擺幅，為獲得最大增益應將電晶體偏壓於多少的 <span class=\"math\"><i>V</i><sub>CE</sub></span>？此時各電源電壓下的增益分別為何？（請注意這些增益值皆與所選用的 <i>I</i><sub>C</sub> 無關！）",
      "zhHint": "利用課本 Eq. (6.22)–(6.23)：<i>A</i><sub>v</sub> = −(<i>V</i><sub>CC</sub> − <i>V</i><sub>CE</sub>)/<i>V</i><sub>T</sub>，取 <i>V</i><sub>T</sub> = 25 mV。極限增益發生於 <i>V</i><sub>CE</sub> = 0.3 V（無擺幅裕度）；若需保留 0.4 V 負向擺幅，則需偏壓在 <i>V</i><sub>CE</sub> = 0.3 + 0.4 = 0.7 V。",
      "zhGuide": {
        "concept": "在基本 CE 放大器中，電壓增益只取決於集極電阻壓降 <i>V</i><sub>CC</sub> − <i>V</i><sub>CE</sub> 與熱電壓 <i>V</i><sub>T</sub> 的比值，與集極電流 <i>I</i><sub>C</sub> 無關；這也是為什麼降低 <i>V</i><sub>CE</sub> 可提高增益，但必須為負向擺幅留出高於 0.3 V 的裕度。",
        "steps": [
          {
            "title": "步驟 1：推導三種偏壓條件的增益公式（取 <i>V</i><sub>T</sub> = 0.025 V）",
            "html": "① <b>最大可能增益（極限情況）：</b> 偏壓貼近飽和邊界 <span class=\"math\"><i>V</i><sub>CE</sub> = 0.3 V</span>（Eq. 6.23）：<span class=\"math-block\">|<i>A</i><sub>v,max</sub>| = <span class=\"frac\"><span><i>V</i><sub>CC</sub> − 0.3</span><span><i>V</i><sub>T</sub></span></span></span>② <b>中點偏壓 <span class=\"math\"><i>V</i><sub>CE</sub> = <i>V</i><sub>CC</sub> / 2</span>：</b><span class=\"math-block\">|<i>A</i><sub>v</sub>| = <span class=\"frac\"><span><i>V</i><sub>CC</sub> − <i>V</i><sub>CC</sub>/2</span><span><i>V</i><sub>T</sub></span></span> = <span class=\"frac\"><span><i>V</i><sub>CC</sub></span><span>2<i>V</i><sub>T</sub></span></span></span>③ <b>保留 0.4 V 負向輸出擺幅：</b> 為不進入飽和區（<span class=\"math\"><i>v</i><sub>CE</sub> ≥ 0.3 V</span>），需將電晶體偏壓於：<span class=\"math-block\"><i>V</i><sub>CE</sub> = 0.4 + 0.3 = <b>0.7 V</b> &emsp;⇒&emsp; |<i>A</i><sub>v</sub>| = <span class=\"frac\"><span><i>V</i><sub>CC</sub> − 0.7</span><span><i>V</i><sub>T</sub></span></span></span>"
          },
          {
            "title": "步驟 2：各電源電壓 <i>V</i><sub>CC</sub> 的計算結果總表",
            "html": "<div class=\"formula-table-wrap\"><table class=\"formula-table\"><thead><tr><th>項目 ＼ <i>V</i><sub>CC</sub></th><th>1.0 V</th><th>1.5 V</th><th>2.0 V</th><th>3.0 V</th></tr></thead><tbody><tr><td><i>V</i><sub>CC</sub> − 0.3 (V)</td><td>0.7</td><td>1.2</td><td>1.7</td><td>2.7</td></tr><tr><td><b>|<i>A</i><sub>v,max</sub>| (V/V)</b></td><td><b>28</b></td><td><b>48</b></td><td><b>68</b></td><td><b>108</b></td></tr><tr><td><i>V</i><sub>CC</sub> / 2 (V)</td><td>0.5</td><td>0.75</td><td>1.0</td><td>1.5</td></tr><tr><td><b>|<i>A</i><sub>v</sub>| @ <i>V</i><sub>CC</sub>/2 (V/V)</b></td><td><b>20</b></td><td><b>30</b></td><td><b>40</b></td><td><b>60</b></td></tr><tr><td><i>V</i><sub>CC</sub> − 0.7 (V)</td><td>0.3</td><td>0.8</td><td>1.3</td><td>2.3</td></tr><tr><td><b>|<i>A</i><sub>v</sub>| @ 0.4 V 擺幅 (V/V)</b></td><td><b>12</b></td><td><b>32</b></td><td><b>52</b></td><td><b>92</b></td></tr></tbody></table></div><small>註：因 CE 放大器為反相放大，實際電壓增益 <i>A</i><sub>v</sub> 均帶負號（例如 −28 V/V、−48 V/V 等）。</small>"
          }
        ],
        "pitfalls": [
          "<b>為何 <i>V</i><sub>CC</sub> = 1.0 V 在 0.4 V 負擺幅下反而變小很多？</b> 因為有 0.3 V 飽和壓降和 0.4 V 擺幅合計佔去 0.7 V，僅剩 0.3 V 跨在 <i>R</i><sub>C</sub> 上，只能獲得 |<i>A</i><sub>v</sub>| = 0.3 / 0.025 = 12 V/V。",
          "<b>題目提示的重要直覺：</b> 改變 <i>I</i><sub>C</sub> 只會等比例改變所需的 <i>R</i><sub>C</sub>（以維持相同的 <i>I</i><sub>C</sub><i>R</i><sub>C</sub> 壓降），但只要 <i>V</i><sub>CC</sub> 與 <i>V</i><sub>CE</sub> 固定，增益 <i>A</i><sub>v</sub> 就完全與 <i>I</i><sub>C</sub> 無關。"
        ],
        "finalAnswer": "最大 |A_v| = 28, 48, 68, 108 V/V；V_CE = V_CC/2 時 |A_v| = 20, 30, 40, 60 V/V；需 0.4 V 負擺幅時偏壓 V_CE = 0.7 V，|A_v| = 12, 32, 52, 92 V/V（A_v 皆帶負號）"
      }
    },
    {
      "id": "p6.6",
      "kind": "problem",
      "number": "6.6",
      "section": "6.1",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "共射極 CE",
        "戴維寧等效",
        "小訊號電壓增益"
      ],
      "keywords": "6.6 BJT collector current 0.2 mA voltage gain Thevenin Fig P6.6 Fig 6.6 共射極 戴維寧 增益",
      "enProblem": "The transistor in the circuit of Fig. P6.6 is biased at a dc collector current of 0.2 mA. What is the voltage gain? (Hint: Use Thévenin’s theorem to convert the circuit to the form in Fig. 6.6.)",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_6.webp",
          "caption": "原題電路圖 Figure P6.6"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_6.webp",
          "caption": "參考課本原圖 Figure 6.6"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_6_prob.webp",
          "caption": "課本原題 Problem 6.6"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_6_prob.webp",
          "caption": "課本原題 Problem 6.6"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_6.webp",
          "caption": "原題電路圖 Figure P6.6"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_6.webp",
          "caption": "參考課本原圖 Figure 6.6"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_6_sol.webp",
          "caption": "官方解答手冊 6.6"
        },
        {
          "src": "./assets/electronics-ch6/p6_6_sol_fig.webp",
          "caption": "官方解答附圖（Problem 6.6）"
        }
      ],
      "zhTranslation": "如圖 P6.6 所示電路，電晶體偏壓於直流集極電流 <span class=\"math\"><i>I</i><sub>C</sub> = 0.2 mA</span>。試求此放大器的電壓增益？（提示：利用戴維寧定理將電路轉換為課本 Fig. 6.6 的標準形式。）",
      "zhHint": "把集極端往上看過去的「+3 V 電源與兩個 10 kΩ 電阻」做戴維寧等效，化成一個等價直流電源 <i>V</i><sub>CC,eff</sub> 串聯一個等效集極電阻 <i>R</i><sub>C</sub>，即可直接套用基本 CE 放大器的增益公式。",
      "zhGuide": {
        "concept": "利用戴維寧定理（Thévenin's Theorem）將集極上的分壓負載網路化簡，轉成標準的共射極（CE）基本組態（Fig. 6.6），再代入 BJT 小訊號電壓增益公式求解。",
        "steps": [
          {
            "title": "步驟 1：求集極端的戴維寧等效電路",
            "html": "從 BJT 集極（Collector）往外看，有接至 <code>+3 V</code> 的 <code>10 kΩ</code> 電阻與接地的 <code>10 kΩ</code> 電阻形成分壓：<br><span class=\"math-block\"><i>V</i><sub>Th</sub> = (+3 V) × <span class=\"frac\"><span>10 kΩ</span><span>10 kΩ + 10 kΩ</span></span> = <b>1.5 V</b>&emsp;，&emsp;<i>R</i><sub>C,eq</sub> = <i>R</i><sub>Th</sub> = 10 kΩ ∥ 10 kΩ = <b>5 kΩ</b></span>化簡後即等效為「頂端電源 <code>+1.5 V</code> 經 <code>R<sub>C</sub> = 5 kΩ</code> 接到集極」的標準 CE 放大器。"
          },
          {
            "title": "步驟 2：計算小訊號電壓增益 <i>A</i><sub>v</sub>",
            "html": "已知直流偏壓電流 <span class=\"math\"><i>I</i><sub>C</sub> = 0.2 mA</span>，且題目未另外指定溫度時，課本預設室溫熱電壓 <span class=\"math\"><i>V</i><sub>T</sub> = 25 mV = 0.025 V</span>。<br>由 BJT 轉導 <span class=\"math\"><i>g</i><sub>m</sub> = <i>I</i><sub>C</sub> / <i>V</i><sub>T</sub> = 0.2 mA / 25 mV = 8 mA/V</span>，代入基本 CE 增益公式（無源／射極接地、忽略 <i>r</i><sub>o</sub>）：<span class=\"math-block\"><i>A</i><sub>v</sub> = −<i>g</i><sub>m</sub><i>R</i><sub>C</sub> = −<span class=\"frac\"><span><i>I</i><sub>C</sub><i>R</i><sub>C</sub></span><span><i>V</i><sub>T</sub></span></span> = −<span class=\"frac\"><span>0.2 mA × 5 kΩ</span><span>0.025 V</span></span> = <b>−40 V/V</b></span>"
          }
        ],
        "pitfalls": [
          "<b>為什麼沒用到算出的 <i>V</i><sub>Th</sub> = 1.5 V？</b> 因為題目已經直接給你 <i>I</i><sub>C</sub> = 0.2 mA！在計算小訊號增益 <i>A</i><sub>v</sub> = −<i>g</i><sub>m</sub><i>R</i><sub>C</sub> 時只與等效負載電阻 <i>R</i><sub>Th</sub> = 5 kΩ 有關；<i>V</i><sub>Th</sub> = 1.5 V 只有在你想確認 <i>V</i><sub>CE</sub> = <i>V</i><sub>Th</sub> − <i>I</i><sub>C</sub><i>R</i><sub>Th</sub> = 1.5 − 1.0 = 0.5 V（&gt; 0.3 V，確實在主動區）或求輸出擺幅時才需要。",
          "<b>別忘了負號與電阻並聯：</b> 共射極組態為反相放大，增益必須帶負號（−40 V/V）；接地的 10 kΩ 對直流與交流訊號來說都是和上端 10 kΩ 並聯。"
        ],
        "finalAnswer": "A_v = −40 V/V"
      }
    },
    {
      "id": "p6.7",
      "kind": "problem",
      "number": "6.7",
      "section": "6.1",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 1,
      "devices": [
        "BJT"
      ],
      "topics": [
        "BJT 直流與交流分析",
        "波形相位關係",
        "輸入電阻 r_π"
      ],
      "keywords": "6.7 Fig 6.6 V_CC 3 V theoretical maximum gain -60 V/V I_C 0.5 mA R_C V_BE I_S 10^-15 v_be 5 mV v_ce i_c I_B beta 100 i_b input resistance graphs 相位 波形 輸入電阻",
      "enProblem": "Consider the amplifier circuit of Fig. 6.6 when operated with a supply voltage <span class='math'><i>V</i><sub>CC</sub> = +3 V</span>.<div class='en-subparts'><div><b>(a)</b> What is the theoretical maximum voltage gain that this amplifier can provide?</div><div><b>(b)</b> What value of <span class='math'><i>V</i><sub>CE</sub></span> must this amplifier be biased at to provide a gain of −60 V/V?</div><div><b>(c)</b> If the dc collector current <span class='math'><i>I</i><sub>C</sub></span> at the bias point in (b) is to be 0.5 mA, what value of <span class='math'><i>R</i><sub>C</sub></span> should be used?</div><div><b>(d)</b> What is the value of <span class='math'><i>V</i><sub>BE</sub></span> required to provide this bias point mentioned above? Assume that the BJT has <span class='math'><i>I</i><sub>S</sub> = 10<sup>−15</sup> A</span>.</div><div><b>(e)</b> If a sine-wave signal <span class='math'><i>v</i><sub>be</sub></span> with a 5-mV peak amplitude is superimposed on <span class='math'><i>V</i><sub>BE</sub></span>, find the corresponding output voltage signal <span class='math'><i>v</i><sub>ce</sub></span> that will be superimposed on <span class='math'><i>V</i><sub>CE</sub></span> assuming linear operation around the bias point.</div><div><b>(f)</b> Characterize the signal current <span class='math'><i>i</i><sub>c</sub></span> that will be superimposed on the dc bias current <span class='math'><i>I</i><sub>C</sub></span>.</div><div><b>(g)</b> What is the value of the base current <span class='math'><i>I</i><sub>B</sub></span> at the bias point? Assume <span class='math'>β = 100</span>. Characterize the signal current <span class='math'><i>i</i><sub>b</sub></span> that will be superimposed on the base current <span class='math'><i>I</i><sub>B</sub></span>.</div><div><b>(h)</b> Dividing the amplitude of <span class='math'><i>v</i><sub>be</sub></span> by the amplitude of <span class='math'><i>i</i><sub>b</sub></span>, evaluate the incremental (or small-signal) input resistance of the amplifier.</div><div><b>(i)</b> Sketch and clearly label correlated graphs for <span class='math'><i>v</i><sub>BE</sub></span>, <span class='math'><i>v</i><sub>CE</sub></span>, <span class='math'><i>i</i><sub>C</sub></span>, and <span class='math'><i>i</i><sub>B</sub></span> versus time. Note that each graph consists of a dc or average value and a superimposed sine wave. Be careful of the phase relationships of the sine waves.</div></div>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_6.webp",
          "caption": "參考課本原圖 Figure 6.6"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_7_prob.webp",
          "caption": "課本原題 Problem 6.7"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_7_prob.webp",
          "caption": "課本原題 Problem 6.7"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_6.webp",
          "caption": "參考課本原圖 Figure 6.6"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_7_sol.webp",
          "caption": "官方解答手冊 6.7"
        },
        {
          "src": "./assets/electronics-ch6/p6_7_sol_2.webp",
          "caption": "官方解答手冊 6.7（續 2）"
        }
      ],
      "zhTranslation": "考慮圖 6.6 的放大器電路，操作於電源電壓 <span class=\"math\"><i>V</i><sub>CC</sub> = +3 V</span>：<br>(a) 此放大器理論上能提供的最大電壓增益為何？<br>(b) 為提供 <span class=\"math\">−60 V/V</span> 的電壓增益，此放大器須偏壓於多少的 <span class=\"math\"><i>V</i><sub>CE</sub></span>？<br>(c) 若 (b) 中偏壓點的直流集極電流 <span class=\"math\"><i>I</i><sub>C</sub></span> 為 <span class=\"math\">0.5 mA</span>，應使用多大的 <span class=\"math\"><i>R</i><sub>C</sub></span>？<br>(d) 提供上述偏壓點所需的 <span class=\"math\"><i>V</i><sub>BE</sub></span> 為何？假設 BJT 的飽和電流 <span class=\"math\"><i>I</i><sub>S</sub> = 10<sup>−15</sup> A</span>。<br>(e) 若於 <span class=\"math\"><i>V</i><sub>BE</sub></span> 上疊加一個峰值為 <span class=\"math\">5 mV</span> 的正弦波訊號 <span class=\"math\"><i>v</i><sub>be</sub></span>，假設工作點附近為線性操作，試求疊加在 <span class=\"math\"><i>V</i><sub>CE</sub></span> 上的對應輸出電壓訊號 <span class=\"math\"><i>v</i><sub>ce</sub></span>。<br>(f) 試寫出疊加於直流偏壓電流 <span class=\"math\"><i>I</i><sub>C</sub></span> 上的訊號電流 <span class=\"math\"><i>i</i><sub>c</sub></span> 表示式。<br>(g) 偏壓點處的直流基極電流 <span class=\"math\"><i>I</i><sub>B</sub></span> 為何？假設 <span class=\"math\"><i>β</i> = 100</span>。並寫出疊加於基極電流 <span class=\"math\"><i>I</i><sub>B</sub></span> 上的訊號電流 <span class=\"math\"><i>i</i><sub>b</sub></span> 表示式。<br>(h) 將 <span class=\"math\"><i>v</i><sub>be</sub></span> 的振幅除以 <span class=\"math\"><i>i</i><sub>b</sub></span> 的振幅，求此放大器的增量（小訊號）輸入電阻。<br>(i) 試繪出並清楚標示 <span class=\"math\"><i>v</i><sub>BE</sub></span>、<span class=\"math\"><i>v</i><sub>CE</sub></span>、<span class=\"math\"><i>i</i><sub>C</sub></span> 與 <span class=\"math\"><i>i</i><sub>B</sub></span> 對時間的對應關係圖。注意每張圖均包含直流（平均值）與疊加的正弦波，並留意各正弦波之間的相位關係。",
      "zhHint": "依序運用 <i>A</i><sub>v</sub> = −(<i>V</i><sub>CC</sub> − <i>V</i><sub>CE</sub>)/<i>V</i><sub>T</sub>、<i>I</i><sub>C</sub> = <i>I</i><sub>S</sub> exp(<i>V</i><sub>BE</sub>/<i>V</i><sub>T</sub>) 及小訊號線性疊加求解；畫波形時記得 <i>v</i><sub>be</sub>、<i>i</i><sub>c</sub>、<i>i</i><sub>b</sub> 三者同相，唯有輸出電壓 <i>v</i><sub>ce</sub> 反相 180°。",
      "zhGuide": {
        "concept": "本題完整串聯 BJT 放大器的「直流偏壓設定 → 小訊號增益與交流波形 → 輸入電阻 <i>r</i><sub>π</sub> → 總量波形相位關係」，是極經典的期中／期末全能考題。",
        "steps": [
          {
            "title": "步驟 1：(a)~(c) 直流工作點與 <i>R</i><sub>C</sub> 設計",
            "html": "(a) 由課本 Eq. (6.23)（<span class=\"math\"><i>V</i><sub>CE,sat</sub> = 0.3 V</span>、<span class=\"math\"><i>V</i><sub>T</sub> = 0.025 V</span>）：<span class=\"math-block\">|<i>A</i><sub>v,max</sub>| = <span class=\"frac\"><span><i>V</i><sub>CC</sub> − 0.3</span><span><i>V</i><sub>T</sub></span></span> = <span class=\"frac\"><span>3 − 0.3</span><span>0.025</span></span> = <b>108 V/V</b>&emsp;（即 <i>A</i><sub>v,max</sub> = −108 V/V）</span>(b) 代入 Eq. (6.22)，令 <span class=\"math\"><i>A</i><sub>v</sub> = −60 V/V</span>：<span class=\"math-block\">−60 = −<span class=\"frac\"><span>3 − <i>V</i><sub>CE</sub></span><span>0.025</span></span> &emsp;⇒&emsp; <i>V</i><sub>CE</sub> = <b>1.5 V</b></span>(c) 已知 <span class=\"math\"><i>I</i><sub>C</sub> = 0.5 mA</span>，由 <span class=\"math\"><i>I</i><sub>C</sub><i>R</i><sub>C</sub> = <i>V</i><sub>CC</sub> − <i>V</i><sub>CE</sub> = 3 − 1.5 = 1.5 V</span>：<span class=\"math-block\"><i>R</i><sub>C</sub> = <span class=\"frac\"><span>1.5 V</span><span>0.5 mA</span></span> = <b>3 kΩ</b></span>"
          },
          {
            "title": "步驟 2：(d) 求直流基射極電壓 <i>V</i><sub>BE</sub>",
            "html": "由 BJT 電流電壓指數關係 <span class=\"math\"><i>I</i><sub>C</sub> = <i>I</i><sub>S</sub> e<sup><i>V</i><sub>BE</sub>/<i>V</i><sub>T</sub></sup></span>：<span class=\"math-block\">0.5 × 10<sup>−3</sup> = 10<sup>−15</sup> e<sup><i>V</i><sub>BE</sub>/0.025</sup> &emsp;⇒&emsp; <i>V</i><sub>BE</sub> = 0.025 ln(5 × 10<sup>11</sup>) = <b>0.673 V</b></span>"
          },
          {
            "title": "步驟 3：(e)~(h) 小訊號交流量與輸入電阻",
            "html": "設輸入正弦波為 <span class=\"math\"><i>v</i><sub>be</sub> = 5 sin(<i>ωt</i>) mV</span>：<br>(e) 輸出交流電壓：<span class=\"math-block\"><i>v</i><sub>ce</sub> = <i>A</i><sub>v</sub> <i>v</i><sub>be</sub> = −60 × 5 sin(<i>ωt</i>) mV = −300 sin(<i>ωt</i>) mV = <b>−0.3 sin(<i>ωt</i>) V</b></span>(f) 集極交流電流（因 <span class=\"math\"><i>v</i><sub>CE</sub> = <i>V</i><sub>CC</sub> − <i>i</i><sub>C</sub><i>R</i><sub>C</sub></span>，故 <span class=\"math\"><i>i</i><sub>c</sub> = −<i>v</i><sub>ce</sub> / <i>R</i><sub>C</sub></span>）：<span class=\"math-block\"><i>i</i><sub>c</sub> = <span class=\"frac\"><span>−(−0.3 sin(<i>ωt</i>) V)</span><span>3 kΩ</span></span> = <b>0.1 sin(<i>ωt</i>) mA</b></span>(g) 已知 <span class=\"math\"><i>β</i> = 100</span>，直流與交流基極電流分別為：<span class=\"math-block\"><i>I</i><sub>B</sub> = <span class=\"frac\"><span><i>I</i><sub>C</sub></span><span><i>β</i></span></span> = <span class=\"frac\"><span>0.5 mA</span><span>100</span></span> = <b>0.005 mA (5 μA)</b>&emsp;，&emsp;<i>i</i><sub>b</sub> = <span class=\"frac\"><span><i>i</i><sub>c</sub></span><span><i>β</i></span></span> = <b>0.001 sin(<i>ωt</i>) mA (1 sin(<i>ωt</i>) μA)</b></span>(h) 增量（小訊號）輸入電阻：<span class=\"math-block\"><i>R</i><sub>in</sub> = <span class=\"frac\"><span><i>v̂</i><sub>be</sub></span><span><i>î</i><sub>b</sub></span></span> = <span class=\"frac\"><span>5 mV</span><span>0.001 mA</span></span> = <b>5 kΩ</b></span>（註：此即小訊號模型的 <span class=\"math\"><i>r</i><sub>π</sub> = <i>β</i> / <i>g</i><sub>m</sub> = 100 / 20 mA/V = 5 kΩ</span>。）"
          },
          {
            "title": "步驟 4：(i) 四組波形之直流基準、擺幅與相位關係",
            "html": "畫圖時請對齊時間軸，各波形數值如下（詳細圖形見上方解答圖）：<br>• <span class=\"math\"><i>v</i><sub>BE</sub>(<i>t</i>)</span>：平均值 <code>0.673 V</code>，疊加 <span class=\"math\">+5 sin(<i>ωt</i>) mV</span>（在 <code>0.668 V</code> 與 <code>0.678 V</code> 間振盪）。<br>• <span class=\"math\"><i>v</i><sub>CE</sub>(<i>t</i>)</span>：平均值 <code>1.5 V</code>，疊加 <span class=\"math\">−0.3 sin(<i>ωt</i>) V</span>（<b>反相 180°</b>，在 <code>1.2 V</code> 與 <code>1.8 V</code> 間振盪）。<br>• <span class=\"math\"><i>i</i><sub>C</sub>(<i>t</i>)</span>：平均值 <code>0.5 mA</code>，疊加 <span class=\"math\">+0.1 sin(<i>ωt</i>) mA</span>（<b>與 <i>v</i><sub>be</sub> 同相</b>，在 <code>0.4 mA</code> 與 <code>0.6 mA</code> 間振盪）。<br>• <span class=\"math\"><i>i</i><sub>B</sub>(<i>t</i>)</span>：平均值 <code>5 μA</code>，疊加 <span class=\"math\">+1 sin(<i>ωt</i>) μA</span>（<b>與 <i>v</i><sub>be</sub> 同相</b>，在 <code>4 μA</code> 與 <code>6 μA</code> 間振盪）。"
          }
        ],
        "pitfalls": [
          "<b>波形相位最常畫錯：</b> <i>v</i><sub>BE</sub> 上升時，<i>i</i><sub>B</sub> 與 <i>i</i><sub>C</sub> 皆同步上升（同相），唯有 <i>v</i><sub>CE</sub> = <i>V</i><sub>CC</sub> − <i>i</i><sub>C</sub><i>R</i><sub>C</sub> 往下降（反相 180°）。",
          "<b>別忽略 <i>v̂</i><sub>be</sub> = 5 mV 的小訊號前提：</b> 5 mV ≪ <i>V</i><sub>T</sub> = 25 mV，因此線性近似誤差很小。"
        ],
        "finalAnswer": "(a) |A_v,max| = 108 V/V；(b) V_CE = 1.5 V；(c) R_C = 3 kΩ；(d) V_BE = 0.673 V；(e) v_ce = −0.3 sin(ωt) V；(f) i_c = 0.1 sin(ωt) mA；(g) I_B = 5 μA, i_b = 1 sin(ωt) μA；(h) R_in = 5 kΩ"
      }
    },
    {
      "id": "p6.8",
      "kind": "problem",
      "number": "6.8",
      "section": "6.1",
      "ready": true,
      "essential": false,
      "design": true,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "VTC 端點 B 設計",
        "汲極電阻設計",
        "轉導參數比例縮放"
      ],
      "keywords": "6.8 MOS amplifier Fig 6.2 V_DD 5 V k_n 5 mA/V^2 point B V_DS 0.5 V R_D twice k_n 端點 B 電阻設計",
      "enProblem": "For the MOS amplifier of Fig. 6.2(a) with <span class='math'><i>V</i><sub>DD</sub> = 5 V</span> and <span class='math'><i>k</i><sub>n</sub> = 5 mA/V<sup>2</sup></span>, it is required to have the end point of the VTC, point B, at <span class='math'><i>V</i><sub>DS</sub> = 0.5 V</span>. What value of <span class='math'><i>R</i><sub>D</sub></span> is required? If the transistor is replaced with another having twice the value of the transconductance parameter <span class='math'><i>k</i><sub>n</sub></span>, what new value of <span class='math'><i>R</i><sub>D</sub></span> is needed?",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_2.webp",
          "caption": "參考課本原圖 Figure 6.2"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_8_prob.webp",
          "caption": "課本原題 Problem 6.8"
        },
        {
          "src": "./assets/electronics-ch6/p6_8_prob_2.webp",
          "caption": "課本原題 Problem 6.8（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_8_prob.webp",
          "caption": "課本原題 Problem 6.8"
        },
        {
          "src": "./assets/electronics-ch6/p6_8_prob_2.webp",
          "caption": "課本原題 Problem 6.8（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_2.webp",
          "caption": "參考課本原圖 Figure 6.2"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_8_sol.webp",
          "caption": "官方解答手冊 6.8"
        },
        {
          "src": "./assets/electronics-ch6/p6_8_sol_2.webp",
          "caption": "官方解答手冊 6.8（續 2）"
        }
      ],
      "zhTranslation": "針對圖 6.2(a) 的 MOS 放大器，已知 <span class=\"math\"><i>V</i><sub>DD</sub> = 5 V</span> 與 <span class=\"math\"><i>k</i><sub>n</sub> = 5 mA/V<sup>2</sup></span>，要求其 VTC 飽和區端點 B 位於 <span class=\"math\"><i>V</i><sub>DS</sub> = 0.5 V</span>。試求所需的 <span class=\"math\"><i>R</i><sub>D</sub></span> 值為何？若將該電晶體替換為另一個轉導參數 <span class=\"math\"><i>k</i><sub>n</sub></span> 為兩倍的電晶體，則需要新的 <span class=\"math\"><i>R</i><sub>D</sub></span> 值為何？",
      "zhHint": "在飽和／三極體邊界點 B，必定滿足 <i>V</i><sub>OV</sub>|<sub>B</sub> = <i>V</i><sub>DS</sub>|<sub>B</sub>！先用飽和區公式直接算出該點的汲極電流 <i>I</i><sub>D</sub>|<sub>B</sub>，再由歐姆定律反求 <i>R</i><sub>D</sub> 即可，不必硬背複雜根號式。",
      "zhGuide": {
        "concept": "因為題目直接給定端點 B 的輸出電壓 <i>V</i><sub>DS</sub>|<sub>B</sub>，利用「邊界點上 <i>V</i><sub>OV</sub>|<sub>B</sub> = <i>V</i><sub>DS</sub>|<sub>B</sub>」即可立刻求得 <i>I</i><sub>D</sub>|<sub>B</sub>，進而反推出所需的 <i>R</i><sub>D</sub>。",
        "steps": [
          {
            "title": "步驟 1：求端點 B 的過驅動電壓與電流 <i>I</i><sub>D</sub>|<sub>B</sub>",
            "html": "於 VTC 飽和區端點 B（飽和／三極體交界），滿足 <span class=\"math\"><i>V</i><sub>DS</sub>|<sub>B</sub> = <i>V</i><sub>GS</sub>|<sub>B</sub> − <i>V</i><sub>t</sub> = <i>V</i><sub>OV</sub>|<sub>B</sub> = 0.5 V</span>。<br>代入飽和區電流公式：<span class=\"math-block\"><i>I</i><sub>D</sub>|<sub>B</sub> = <span class=\"frac\"><span>1</span><span>2</span></span><i>k</i><sub>n</sub>(<i>V</i><sub>DS</sub>|<sub>B</sub>)<sup>2</sup> = <span class=\"frac\"><span>1</span><span>2</span></span> × 5 × (0.5)<sup>2</sup> = <b>0.625 mA</b></span>"
          },
          {
            "title": "步驟 2：求所需的 <i>R</i><sub>D</sub> 及 <i>k</i><sub>n</sub> 加倍後的新 <i>R</i><sub>D</sub>",
            "html": "由電阻壓降得所需的 <span class=\"math\"><i>R</i><sub>D</sub></span>：<span class=\"math-block\"><i>R</i><sub>D</sub> = <span class=\"frac\"><span><i>V</i><sub>DD</sub> − <i>V</i><sub>DS</sub>|<sub>B</sub></span><span><i>I</i><sub>D</sub>|<sub>B</sub></span></span> = <span class=\"frac\"><span>5 − 0.5</span><span>0.625</span></span> = <b>7.2 kΩ</b></span>若換成轉導參數 <span class=\"math\"><i>k</i><sub>n</sub></span> 為原本 2 倍（<span class=\"math\">10 mA/V<sup>2</sup></span>）的電晶體，在維持相同 <span class=\"math\"><i>V</i><sub>DS</sub>|<sub>B</sub> = 0.5 V</span> 的條件下，電流 <span class=\"math\"><i>I</i><sub>D</sub>|<sub>B</sub></span> 會變為原本的 2 倍（<span class=\"math\">1.25 mA</span>），因此 <span class=\"math\"><i>R</i><sub>D</sub></span> 必須減半：<span class=\"math-block\"><i>R</i><sub>D,new</sub> = <span class=\"frac\"><span>7.2 kΩ</span><span>2</span></span> = <b>3.6 kΩ</b></span>"
          }
        ],
        "pitfalls": [
          "<b>不需知道 <i>V</i><sub>t</sub> 也能解：</b> 雖然不知道 <i>V</i><sub>t</sub> 的數值（無法寫出 <i>V</i><sub>GS</sub>|<sub>B</sub> 的絕對值），但飽和邊界條件只取決於 <i>V</i><sub>OV</sub>|<sub>B</sub> = <i>V</i><sub>DS</sub>|<sub>B</sub>，與 <i>V</i><sub>t</sub> 無關。",
          "<b>保持 <i>k</i><sub>n</sub><i>R</i><sub>D</sub> 乘積不變：</b> 從 Eq. (6.7) 可知 <i>V</i><sub>DS</sub>|<sub>B</sub> 僅為 <i>k</i><sub>n</sub><i>R</i><sub>D</sub> 與 <i>V</i><sub>DD</sub> 的函數，因此 <i>k</i><sub>n</sub> 加倍、<i>R</i><sub>D</sub> 減半即可讓 B 點縱座標不變。"
        ],
        "finalAnswer": "R_D = 7.2 kΩ；k_n 加倍後 R_D = 3.6 kΩ"
      }
    },
    {
      "id": "p6.9",
      "kind": "problem",
      "number": "6.9",
      "section": "6.1",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "MOSFET 最大增益",
        "偏壓點反推",
        "小訊號增益公式"
      ],
      "keywords": "6.9 MOS amplifier Fig 6.4 V_DD 2 V maximum gain 14 V/V V_OV V_DS bias point Q -12 V/V 反推偏壓點",
      "enProblem": "The MOS amplifier of Fig. 6.4(a), when operated with <span class='math'><i>V</i><sub>DD</sub> = 2 V</span>, has a maximum small-signal voltage gain magnitude of 14 V/V. Find <span class='math'><i>V</i><sub>OV</sub></span> and <span class='math'><i>V</i><sub>DS</sub></span> for bias point Q at which a voltage gain of −12 V/V is obtained.",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_9.webp",
          "caption": "原題電路圖 Figure P6.9"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_4.webp",
          "caption": "參考課本原圖 Figure 6.4"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_9_prob.webp",
          "caption": "課本原題 Problem 6.9"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_9_prob.webp",
          "caption": "課本原題 Problem 6.9"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_9.webp",
          "caption": "原題電路圖 Figure P6.9"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_4.webp",
          "caption": "參考課本原圖 Figure 6.4"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_9_sol.webp",
          "caption": "官方解答手冊 6.9"
        },
        {
          "src": "./assets/electronics-ch6/p6_9_sol_2.webp",
          "caption": "官方解答手冊 6.9（續 2）"
        }
      ],
      "zhTranslation": "圖 6.4(a) 的 MOS 放大器在操作於 <span class=\"math\"><i>V</i><sub>DD</sub> = 2 V</span> 時，其最大小訊號電壓增益大小為 <span class=\"math\">14 V/V</span>。試求使放大器獲得 <span class=\"math\">−12 V/V</span> 電壓增益之偏壓點 Q 的 <span class=\"math\"><i>V</i><sub>OV</sub></span> 與 <span class=\"math\"><i>V</i><sub>DS</sub></span>。",
      "zhHint": "最大增益發生在端點 B，先用 Eq. (6.18) |<i>A</i><sub>v,max</sub>| = (<i>V</i><sub>DD</sub> − <i>V</i><sub>OV</sub>|<sub>B</sub>)/(<i>V</i><sub>OV</sub>|<sub>B</sub>/2) 解出 <i>V</i><sub>OV</sub>|<sub>B</sub>，再利用 Eq. (6.15) 求得固定的電路乘積 <i>k</i><sub>n</sub><i>R</i><sub>D</sub>，最後回到 Q 點求解。",
      "zhGuide": {
        "concept": "同一組電路（固定的 <i>k</i><sub>n</sub> 與 <i>R</i><sub>D</sub>）在不同工作點下，乘積 <i>k</i><sub>n</sub><i>R</i><sub>D</sub> 為常數；先由最大增益點 B 求出 <i>k</i><sub>n</sub><i>R</i><sub>D</sub>，即可決定任一指定增益對應的 <i>V</i><sub>OV</sub>|<sub>Q</sub> 與 <i>V</i><sub>DS</sub>|<sub>Q</sub>。",
        "steps": [
          {
            "title": "步驟 1：由最大增益求端點 B 的 <i>V</i><sub>OV</sub>|<sub>B</sub> 與乘積 <i>k</i><sub>n</sub><i>R</i><sub>D</sub>",
            "html": "最大電壓增益出現在飽和區邊界 B（課本 Eq. 6.18）：<span class=\"math-block\">|<i>A</i><sub>v,max</sub>| = <span class=\"frac\"><span><i>V</i><sub>DD</sub> − <i>V</i><sub>OV</sub>|<sub>B</sub></span><span><i>V</i><sub>OV</sub>|<sub>B</sub> / 2</span></span> &emsp;⇒&emsp; 14 = <span class=\"frac\"><span>2 − <i>V</i><sub>OV</sub>|<sub>B</sub></span><span><i>V</i><sub>OV</sub>|<sub>B</sub> / 2</span></span> &emsp;⇒&emsp; <i>V</i><sub>OV</sub>|<sub>B</sub> = <b>0.25 V</b></span>再由 Eq. (6.15) <span class=\"math\"><i>A</i><sub>v</sub>|<sub>B</sub> = −<i>k</i><sub>n</sub><i>V</i><sub>OV</sub>|<sub>B</sub><i>R</i><sub>D</sub></span>：<span class=\"math-block\">−14 = −<i>k</i><sub>n</sub><i>R</i><sub>D</sub> × 0.25 &emsp;⇒&emsp; <i>k</i><sub>n</sub><i>R</i><sub>D</sub> = <b>56 V<sup>−1</sup></b></span>"
          },
          {
            "title": "步驟 2：求工作點 Q 的 <i>V</i><sub>OV</sub>|<sub>Q</sub> 與 <i>V</i><sub>DS</sub>|<sub>Q</sub>",
            "html": "在增益 <span class=\"math\"><i>A</i><sub>v</sub> = −12 V/V</span> 的偏壓點 Q：<span class=\"math-block\">−12 = −<i>k</i><sub>n</sub><i>R</i><sub>D</sub><i>V</i><sub>OV</sub>|<sub>Q</sub> = −56 <i>V</i><sub>OV</sub>|<sub>Q</sub> &emsp;⇒&emsp; <i>V</i><sub>OV</sub>|<sub>Q</sub> = <span class=\"frac\"><span>12</span><span>56</span></span> = <b>0.214 V</b></span>再代回 Eq. (6.17) <span class=\"math\"><i>A</i><sub>v</sub> = −<span class=\"frac\"><span><i>V</i><sub>DD</sub> − <i>V</i><sub>DS</sub>|<sub>Q</sub></span><span><i>V</i><sub>OV</sub>|<sub>Q</sub> / 2</span></span></span>：<span class=\"math-block\">−12 = −<span class=\"frac\"><span>2 − <i>V</i><sub>DS</sub>|<sub>Q</sub></span><span>0.214 / 2</span></span> &emsp;⇒&emsp; <i>V</i><sub>DS</sub>|<sub>Q</sub> = 2 − 12 × 0.107 = <b>0.716 V</b></span>"
          }
        ],
        "pitfalls": [
          "<b>釐清「偏壓固定 <i>R</i><sub>D</sub>，改變 <i>V</i><sub>GS</sub>」的變化方向：</b> 因為是同一電路調整閘極偏壓 <i>V</i><sub>GS</sub>，降低 <i>V</i><sub>OV</sub>（從 0.25 V 降到 0.214 V）會使電流減少，<i>V</i><sub>DS</sub> 上升（從 0.25 V 升到 0.716 V），因此增益大小從 14 V/V 降到 12 V/V。",
          "<b>四捨五入差異：</b> 若以未進位的 12/56 代入計算會得 0.714 V；官方解答取 <i>V</i><sub>OV</sub>|<sub>Q</sub> = 0.214 V 計算得 0.716 V。"
        ],
        "finalAnswer": "V_OV = 0.214 V；V_DS = 0.716 V"
      }
    },
    {
      "id": "p6.10",
      "kind": "problem",
      "number": "6.10",
      "section": "6.1",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "VTC 飽和區端點",
        "大訊號失真與增量增益比較",
        "平方律特性"
      ],
      "keywords": "6.10 Fig 6.4 V_DD 5 V R_D 24 kΩ k_n'(W/L) 1 mA/V^2 V_t 1 V points A B Q V_OV 0.5 V I_D A_v sine wave amplitude large-signal gain square-law distortion 平方律 大訊號增益",
      "enProblem": "For the MOS amplifier of Fig. 6.4(a) for the case <span class='math'><i>V</i><sub>DD</sub> = 5 V</span>, <span class='math'><i>R</i><sub>D</sub> = 24 kΩ</span>, <span class='math'><i>k</i>′<sub>n</sub>(<i>W</i>/<i>L</i>) = 1 mA/V<sup>2</sup></span>, and <span class='math'><i>V</i><sub>t</sub> = 1 V</span>.<div class='en-subparts'><div><b>(a)</b> Find the coordinates of the two end points of the saturation-region segment of the amplifier transfer characteristic, that is, points A and B in Fig. 6.4(b).</div><div><b>(b)</b> If the amplifier is biased to operate at an overdrive voltage <span class='math'><i>V</i><sub>OV</sub></span> of 0.5 V, find the coordinates of the bias point Q on the transfer characteristic. Also, find the value of <span class='math'><i>I</i><sub>D</sub></span> and of the incremental gain <span class='math'><i>A</i><sub>v</sub></span> at this bias point.</div><div><b>(c)</b> For the situation in (b), and disregarding the distortion caused by the MOSFET’s square-law characteristic, what is the largest amplitude of a sine-wave voltage signal that can be applied at the input while the transistor remains in saturation? What is the amplitude of the output voltage signal that results? What gain value does the combination of these amplitudes imply? By what percentage is this gain value different from the incremental gain value calculated above? Why is there a difference?</div></div>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_4.webp",
          "caption": "參考課本原圖 Figure 6.4"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_10_prob.webp",
          "caption": "課本原題 Problem 6.10"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_10_prob.webp",
          "caption": "課本原題 Problem 6.10"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_4.webp",
          "caption": "參考課本原圖 Figure 6.4"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_10_sol.webp",
          "caption": "官方解答手冊 6.10"
        },
        {
          "src": "./assets/electronics-ch6/p6_10_sol_2.webp",
          "caption": "官方解答手冊 6.10（續 2）"
        }
      ],
      "zhTranslation": "考慮圖 6.4(a) 的放大器，已知 <span class=\"math\"><i>V</i><sub>DD</sub> = 5 V</span>、<span class=\"math\"><i>R</i><sub>D</sub> = 24 kΩ</span>、<span class=\"math\"><i>k</i><sub>n</sub>'(<i>W</i>/<i>L</i>) = 1 mA/V<sup>2</sup></span> 及 <span class=\"math\"><i>V</i><sub>t</sub> = 1 V</span>。<br>(a) 試求放大器轉換特性曲線中飽和區線段兩端點（即圖 6.4(b) 的 A 點與 B 點）之座標。<br>(b) 若將放大器偏壓在過驅動電壓 <span class=\"math\"><i>V</i><sub>OV</sub> = 0.5 V</span>，試求轉換特性曲線上工作點 Q 的座標、偏壓電流 <span class=\"math\"><i>I</i><sub>D</sub></span> 以及該偏壓點的小訊號增量增益 <span class=\"math\"><i>A</i><sub>v</sub></span>。<br>(c) 在 (b) 的條件下，不計 MOSFET 平方律特性造成的失真，試問在電晶體維持於飽和區的前提下，輸入端所能施加的最大正弦波訊號振幅為何？所產生的輸出電壓訊號振幅（擺幅）為何？此輸入輸出振幅比所對應的增益為何？此增益值與上述小訊號增量增益相差多少百分比？為何會有此差異？",
      "zhHint": "大訊號操作時，直接把輸入正弦波最高點 <i>V</i><sub>GS,max</sub> 與最低點 <i>V</i><sub>GS,min</sub> 代回平方律公式 <i>v</i><sub>DS</sub> = <i>V</i><sub>DD</sub> − (1/2)<i>k</i><sub>n</sub><i>R</i><sub>D</sub>(<i>v</i><sub>GS</sub> − <i>V</i><sub>t</sub>)<sup>2</sup> 求出輸出極值，再求峰對峰比值即可看出大訊號增益與小訊號切線斜率的差別。",
      "zhGuide": {
        "concept": "本題藉由計算大訊號極值與小訊號斜率，清楚對比 MOSFET 平方律轉換曲線（VTC）的「小訊號線性近似切線增益」與「大訊號端點割線增益」之間的差異。",
        "steps": [
          {
            "title": "步驟 1：(a) 求飽和區兩端點 A 與 B 的座標",
            "html": "• <b>端點 A：</b> <span class=\"math\"><i>V</i><sub>GS</sub>|<sub>A</sub> = <i>V</i><sub>t</sub> = <b>1 V</b></span>，<span class=\"math\"><i>V</i><sub>DS</sub>|<sub>A</sub> = <i>V</i><sub>DD</sub> = <b>5 V</b></span> → <span class=\"math\">(1 V, 5 V)</span>。<br>• <b>端點 B：</b> 由課本 Eqs. (6.6)–(6.8)：<span class=\"math-block\"><i>V</i><sub>OV</sub>|<sub>B</sub> = <span class=\"frac\"><span>√(2<i>k</i><sub>n</sub><i>R</i><sub>D</sub><i>V</i><sub>DD</sub> + 1) − 1</span><span><i>k</i><sub>n</sub><i>R</i><sub>D</sub></span></span> = <span class=\"frac\"><span>√(2 × 1 × 24 × 5 + 1) − 1</span><span>1 × 24</span></span> = <b>0.61 V</b></span><span class=\"math-block\"><i>V</i><sub>GS</sub>|<sub>B</sub> = <i>V</i><sub>t</sub> + <i>V</i><sub>OV</sub>|<sub>B</sub> = 1 + 0.61 = <b>1.61 V</b>&emsp;，&emsp;<i>V</i><sub>DS</sub>|<sub>B</sub> = <i>V</i><sub>OV</sub>|<sub>B</sub> = <b>0.61 V</b></span>→ <span class=\"math\">(1.61 V, 0.61 V)</span>。"
          },
          {
            "title": "步驟 2：(b) 求工作點 Q 座標、<i>I</i><sub>D</sub> 與增量增益 <i>A</i><sub>v</sub>",
            "html": "於 Q 點 <span class=\"math\"><i>V</i><sub>OV</sub> = 0.5 V</span>：<span class=\"math-block\"><i>V</i><sub>GS</sub>|<sub>Q</sub> = 1 + 0.5 = <b>1.5 V</b>&emsp;，&emsp;<i>I</i><sub>D</sub> = <span class=\"frac\"><span>1</span><span>2</span></span><i>k</i><sub>n</sub><i>V</i><sub>OV</sub><sup>2</sup> = <span class=\"frac\"><span>1</span><span>2</span></span> × 1 × 0.5<sup>2</sup> = <b>0.125 mA</b></span><span class=\"math-block\"><i>V</i><sub>DS</sub>|<sub>Q</sub> = <i>V</i><sub>DD</sub> − <i>I</i><sub>D</sub><i>R</i><sub>D</sub> = 5 − 0.125 × 24 = <b>2 V</b></span>故 Q 點座標為 <span class=\"math\">(1.5 V, 2 V)</span>，增量增益為：<span class=\"math-block\"><i>A</i><sub>v</sub> = −<i>k</i><sub>n</sub><i>V</i><sub>OV</sub><i>R</i><sub>D</sub> = −1 × 0.5 × 24 = <b>−12 V/V</b></span>"
          },
          {
            "title": "步驟 3：(c) 求大訊號最大輸入、輸出擺幅與增益誤差分析",
            "html": "由 (a) 知飽和區最大瞬間輸入為 <span class=\"math\">1.61 V</span>（端點 B），因此從 <span class=\"math\"><i>V</i><sub>GS</sub>|<sub>Q</sub> = 1.5 V</span> 算起，最大正弦波輸入振幅為：<span class=\"math-block\"><i>v̂</i><sub>gs,max</sub> = 1.61 − 1.5 = <b>0.11 V</b></span>故輸入 <span class=\"math\"><i>v</i><sub>GS</sub></span> 在 <span class=\"math\">1.39 V</span> 至 <span class=\"math\">1.61 V</span>（峰對峰 <span class=\"math\">0.22 V</span>）間擺動：<br>• 當 <span class=\"math\"><i>v</i><sub>GS</sub> = 1.39 V</span>：<span class=\"math\"><i>i</i><sub>D</sub> = <span class=\"frac\"><span>1</span><span>2</span></span>(1)(1.39 − 1)<sup>2</sup> = 0.076 mA</span>，得 <span class=\"math\"><i>v</i><sub>DS</sub> = 5 − 0.076 × 24 = <b>3.175 V</b></span>。<br>• 當 <span class=\"math\"><i>v</i><sub>GS</sub> = 1.61 V</span>：<span class=\"math\"><i>v</i><sub>DS</sub> = <b>0.61 V</b></span>。<br>輸出總峰對峰擺幅為 <span class=\"math\">3.175 − 0.61 = 2.565 V</span>（平均振幅約 <span class=\"math\">1.28 V</span>），因此大訊號等效增益為：<span class=\"math-block\"><i>A</i><sub>v,large</sub> = <span class=\"frac\"><span>0.61 − 3.175</span><span>1.61 − 1.39</span></span> = <b>−11.7 V/V</b></span>其大小比小訊號增量增益（<span class=\"math\">−12 V/V</span>）小了 <span class=\"math\"><b>2.5%</b></span>（即 <span class=\"math\">−2.5%</span> 差異）。<br><b>原因：</b> 因為 MOSFET 飽和區的轉換特性曲線是平方律拋物線，而非直線；當輸入訊號振幅較大時，連接兩端點的割線斜率會與 Q 點的切線斜率不同。"
          }
        ],
        "pitfalls": [
          "<b>輸入振幅不可用 1.5 − 1.0 = 0.5 V：</b> Q 點離 B 點僅 0.11 V，遠比離 A 點（0.5 V）近，所以正弦波最大對稱振幅受限於 B 點（0.11 V）。",
          "<b>注意上、下半週不對稱：</b> Q 點輸出為 2 V，正半週擺到 3.175 V（+1.175 V），負半週擺到 0.61 V（−1.39 V），這正是平方律造成二次諧波失真的表現。"
        ],
        "finalAnswer": "(a) A(1 V, 5 V), B(1.61 V, 0.61 V)；(b) Q(1.5 V, 2 V), I_D = 0.125 mA, A_v = −12 V/V；(c) v̂_gs,max = 0.11 V，輸出擺幅 0.61 V ~ 3.175 V（峰對峰 2.565 V，平均振幅 1.28 V），大訊號增益 −11.7 V/V，相差 −2.5%（因 VTC 為非線性平方律曲線而非直線）"
      }
    },
    {
      "id": "p6.11",
      "kind": "problem",
      "number": "6.11",
      "section": "6.1",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "實測參數反推",
        "臨界電壓 V_t",
        "寬長比 W/L"
      ],
      "keywords": "6.11 NMOS amplifier measurements R_D 20 kΩ V_RD 1.5 V V_GS 0.7 V A_v -10 V/V V_t k_n' 200 uA/V^2 W/L 實測 反推 臨界電壓",
      "enProblem": "Various measurements are made on an NMOS amplifier for which the drain resistor <span class='math'><i>R</i><sub>D</sub></span> is 20 kΩ. First, dc measurements show the voltage across the drain resistor, <span class='math'><i>V</i><sub>RD</sub></span>, to be 1.5 V and the gate-to-source bias voltage to be 0.7 V. Then, ac measurements with small signals show the voltage gain to be −10 V/V. What is the value of <span class='math'><i>V</i><sub>t</sub></span> for this transistor? If the process transconductance parameter <span class='math'><i>k</i>′<sub>n</sub></span> is 200 μA/V<sup>2</sup>, what is the MOSFET’s <span class='math'><i>W</i>/<i>L</i></span>?",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_11_prob.webp",
          "caption": "課本原題 Problem 6.11"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_11_prob.webp",
          "caption": "課本原題 Problem 6.11"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_11_sol.webp",
          "caption": "官方解答手冊 6.11"
        }
      ],
      "zhTranslation": "對某個汲極電阻 <span class=\"math\"><i>R</i><sub>D</sub> = 20 kΩ</span> 的 NMOS 放大器進行各項量測。首先，直流測量顯示汲極電阻跨壓 <span class=\"math\"><i>V</i><sub>RD</sub> = 1.5 V</span>，且閘源極偏壓 <span class=\"math\"><i>V</i><sub>GS</sub> = 0.7 V</span>；接著，交流小訊號測量顯示電壓增益為 <span class=\"math\">−10 V/V</span>。試求此電晶體的臨界電壓 <span class=\"math\"><i>V</i><sub>t</sub></span> 為何？若製程轉導參數 <span class=\"math\"><i>k</i><sub>n</sub>' = 200 μA/V<sup>2</sup></span>，此 MOSFET 的寬長比 <span class=\"math\"><i>W</i>/<i>L</i></span> 為何？",
      "zhHint": "把 <i>A</i><sub>v</sub> = −<i>k</i><sub>n</sub><i>V</i><sub>OV</sub><i>R</i><sub>D</sub> 除以 <i>V</i><sub>RD</sub> = (1/2)<i>k</i><sub>n</sub><i>V</i><sub>OV</sub><sup>2</sup><i>R</i><sub>D</sub>，未知的 <i>k</i><sub>n</sub> 與 <i>R</i><sub>D</sub> 會同時消掉，可直接解出 <i>V</i><sub>OV</sub>！",
      "zhGuide": {
        "concept": "在飽和區，小訊號增益 <i>A</i><sub>v</sub> = −2<i>I</i><sub>D</sub><i>R</i><sub>D</sub> / <i>V</i><sub>OV</sub> = −2<i>V</i><sub>RD</sub> / <i>V</i><sub>OV</sub>，此比值與 <i>k</i><sub>n</sub> 無關，是量測反推 <i>V</i><sub>OV</sub> 與 <i>V</i><sub>t</sub> 的最快途徑。",
        "steps": [
          {
            "title": "步驟 1：利用 <i>A</i><sub>v</sub> 與 <i>V</i><sub>RD</sub> 的比值求 <i>V</i><sub>OV</sub> 與 <i>V</i><sub>t</sub>",
            "html": "將小訊號增益公式與直流電阻壓降公式相除：<span class=\"math-block\"><i>A</i><sub>v</sub> = −<i>k</i><sub>n</sub><i>V</i><sub>OV</sub><i>R</i><sub>D</sub>&emsp;，&emsp;<i>V</i><sub>RD</sub> = <i>I</i><sub>D</sub><i>R</i><sub>D</sub> = <span class=\"frac\"><span>1</span><span>2</span></span><i>k</i><sub>n</sub><i>V</i><sub>OV</sub><sup>2</sup><i>R</i><sub>D</sub></span><span class=\"math-block\"><span class=\"frac\"><span><i>A</i><sub>v</sub></span><span><i>V</i><sub>RD</sub></span></span> = <span class=\"frac\"><span>−2</span><span><i>V</i><sub>OV</sub></span></span> = <span class=\"frac\"><span>−10</span><span>1.5</span></span> &emsp;⇒&emsp; <i>V</i><sub>OV</sub> = <b>0.30 V</b></span>再由 <span class=\"math\"><i>V</i><sub>GS</sub> = 0.7 V</span> 求得臨界電壓：<span class=\"math-block\"><i>V</i><sub>t</sub> = <i>V</i><sub>GS</sub> − <i>V</i><sub>OV</sub> = 0.7 − 0.30 = <b>0.40 V</b></span>"
          },
          {
            "title": "步驟 2：求 <i>k</i><sub>n</sub> 與寬長比 <i>W</i>/<i>L</i>",
            "html": "代回增益公式求出 <span class=\"math\"><i>k</i><sub>n</sub></span>，再除以 <span class=\"math\"><i>k</i><sub>n</sub>' = 200 μA/V<sup>2</sup> = 0.2 mA/V<sup>2</sup></span>：<span class=\"math-block\"><i>k</i><sub>n</sub> = <span class=\"frac\"><span><i>A</i><sub>v</sub></span><span>−<i>V</i><sub>OV</sub><i>R</i><sub>D</sub></span></span> = <span class=\"frac\"><span>−10</span><span>−0.3 × 20</span></span> = 1.67 mA/V<sup>2</sup></span><span class=\"math-block\"><i>k</i><sub>n</sub> = <i>k</i><sub>n</sub>'<span class=\"frac\"><span><i>W</i></span><span><i>L</i></span></span> = 1.67 mA/V<sup>2</sup> &emsp;⇒&emsp; <span class=\"frac\"><span><i>W</i></span><span><i>L</i></span></span> = <span class=\"frac\"><span>1.67</span><span>0.2</span></span> = <b>8.33</b></span>"
          }
        ],
        "pitfalls": [
          "<b>不必知道電源電壓 <i>V</i><sub>DD</sub>：</b> 題目給的是電阻跨壓 <i>V</i><sub>RD</sub> = <i>I</i><sub>D</sub><i>R</i><sub>D</sub> = 1.5 V，直接對應電源扣除汲極電壓 <i>V</i><sub>DD</sub> − <i>V</i><sub>DS</sub>，因此不需知道 <i>V</i><sub>DD</sub> 就能解出全題。",
          "<b>單位換算：</b> <i>k</i><sub>n</sub>' = 200 μA/V<sup>2</sup> = 0.2 mA/V<sup>2</sup>，別直接用 1.67 除以 200。"
        ],
        "finalAnswer": "V_t = 0.40 V；W/L = 8.33"
      }
    },
    {
      "id": "p6.12",
      "kind": "problem",
      "number": "6.12",
      "section": "6.1",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 1,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "增益與擺幅權衡",
        "飽和邊界條件推導",
        "偏壓表分析"
      ],
      "keywords": "6.12 incremental voltage gain Eq 6.16 V_DS V_OV negative output signal peak v_o table V_DD 5 V V_OV 0.5 V k_n'(W/L) 1 mA/V^2 I_D R_D 擺幅推導 增益權衡",
      "enProblem": "The expression for the incremental voltage gain <span class='math'><i>A</i><sub>v</sub></span> given in Eq. (6.16) can be written as <span class='math'><i>A</i><sub>v</sub> = −<span class='frac'><span>2(<i>V</i><sub>DD</sub> − <i>V</i><sub>DS</sub>)</span><span><i>V</i><sub>OV</sub></span></span></span> where <span class='math'><i>V</i><sub>DS</sub></span> is the bias voltage at the drain. This indicates that for given values of <span class='math'><i>V</i><sub>DD</sub></span> and <span class='math'><i>V</i><sub>OV</sub></span>, the gain magnitude can be increased by biasing the transistor at a lower <span class='math'><i>V</i><sub>DS</sub></span>. This, however, reduces the allowable output signal swing in the negative direction. Assuming linear operation around the bias point, show that the largest possible negative output signal peak <span class='math'><i>v̂</i><sub>o</sub></span> achievable while the transistor remains saturated is <span class='math'><i>v̂</i><sub>o</sub> = <span class='frac'><span>(<i>V</i><sub>DS</sub> − <i>V</i><sub>OV</sub>)</span><span>(1 + <span class='frac'><span>1</span><span>|<i>A</i><sub>v</sub>|</span></span>)</span></span></span> For <span class='math'><i>V</i><sub>DD</sub> = 5 V</span> and <span class='math'><i>V</i><sub>OV</sub> = 0.5 V</span>, provide a table of values for <span class='math'><i>A</i><sub>v</sub></span>, <span class='math'><i>v̂</i><sub>o</sub></span>, and the corresponding <span class='math'><i>v̂</i><sub>i</sub></span> for <span class='math'><i>V</i><sub>DS</sub> = 1 V, 1.5 V, 2 V, and 2.5 V</span>. If <span class='math'><i>k</i>′<sub>n</sub>(<i>W</i>/<i>L</i>) = 1 mA/V<sup>2</sup></span>, find <span class='math'><i>I</i><sub>D</sub></span> and <span class='math'><i>R</i><sub>D</sub></span> for the design for which <span class='math'><i>V</i><sub>DS</sub> = 1 V</span>.",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_12_prob.webp",
          "caption": "課本原題 Problem 6.12"
        },
        {
          "src": "./assets/electronics-ch6/p6_12_prob_2.webp",
          "caption": "課本原題 Problem 6.12（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_12_prob.webp",
          "caption": "課本原題 Problem 6.12"
        },
        {
          "src": "./assets/electronics-ch6/p6_12_prob_2.webp",
          "caption": "課本原題 Problem 6.12（續 2）"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_12_sol.webp",
          "caption": "官方解答手冊 6.12"
        },
        {
          "src": "./assets/electronics-ch6/p6_12_sol_2.webp",
          "caption": "官方解答手冊 6.12（續 2）"
        }
      ],
      "zhTranslation": "課本 Eq. (6.16) 給出的增量電壓增益表示式可寫為 <span class=\"math\"><i>A</i><sub>v</sub> = −2(<i>V</i><sub>DD</sub> − <i>V</i><sub>DS</sub>)/<i>V</i><sub>OV</sub></span>，其中 <span class=\"math\"><i>V</i><sub>DS</sub></span> 為汲極偏壓。這顯示在給定 <span class=\"math\"><i>V</i><sub>DD</sub></span> 與 <span class=\"math\"><i>V</i><sub>OV</sub></span> 時，將電晶體偏壓於較低的 <span class=\"math\"><i>V</i><sub>DS</sub></span> 可提高增益大小，然而這會縮減允許的負向輸出訊號擺幅。假設在偏壓點附近為線性操作，試證明電晶體仍維持於飽和區時所能達到的最大負向輸出訊號峰值 <span class=\"math\"><i>v̂</i><sub>o</sub></span> 為：<span class=\"math-block\"><i>v̂</i><sub>o</sub> = (<i>V</i><sub>DS</sub> − <i>V</i><sub>OV</sub>) / (1 + 1/|<i>A</i><sub>v</sub>|)</span>對於 <span class=\"math\"><i>V</i><sub>DD</sub> = 5 V</span> 與 <span class=\"math\"><i>V</i><sub>OV</sub> = 0.5 V</span>，試列出一張包含 <span class=\"math\"><i>V</i><sub>DS</sub> = 1 V、1.5 V、2 V、2.5 V</span> 時之 <span class=\"math\"><i>A</i><sub>v</sub></span>、<span class=\"math\"><i>v̂</i><sub>o</sub></span> 與對應輸入峰值 <span class=\"math\"><i>v̂</i><sub>i</sub></span> 的數值表。若 <span class=\"math\"><i>k</i><sub>n</sub>'(<i>W</i>/<i>L</i>) = 1 mA/V<sup>2</sup></span>，試求 <span class=\"math\"><i>V</i><sub>DS</sub> = 1 V</span> 設計所需的 <span class=\"math\"><i>I</i><sub>D</sub></span> 與 <span class=\"math\"><i>R</i><sub>D</sub></span>。",
      "zhHint": "輸出負向到達飽和邊界 B 時，輸出降為 <i>V</i><sub>DS</sub> − <i>v̂</i><sub>o</sub>，同時輸入必上升為 <i>V</i><sub>GS</sub> + <i>v̂</i><sub>o</sub>/|<i>A</i><sub>v</sub>|；將這兩個瞬間值代入飽和邊界式 <i>v</i><sub>DS</sub>|<sub>B</sub> = <i>v</i><sub>GS</sub>|<sub>B</sub> − <i>V</i><sub>t</sub> 即可得證。",
      "zhGuide": {
        "concept": "因為輸出往下擺 <i>v̂</i><sub>o</sub> 的同時，反相輸入端必須往上抬高 <i>v̂</i><sub>gs</sub> = <i>v̂</i><sub>o</sub>/|<i>A</i><sub>v</sub>|，使得飽和邊界門檻也同步上升，所以最大負向輸出峰值會比單純的 <i>V</i><sub>DS</sub> − <i>V</i><sub>OV</sub> 再打一個折扣因子 1 / (1 + 1/|<i>A</i><sub>v</sub>|)。",
        "steps": [
          {
            "title": "步驟 1：推導最大負向輸出訊號峰值 <i>v̂</i><sub>o</sub> 公式",
            "html": "設輸出達最大負向峰值 <span class=\"math\"><i>v̂</i><sub>o</sub></span> 時恰位於飽和／三極體邊界點 B，此時各端電壓瞬間值為：<span class=\"math-block\"><i>v</i><sub>GS</sub>|<sub>B</sub> = <i>V</i><sub>GS</sub> + <i>v̂</i><sub>gs</sub> = <i>V</i><sub>GS</sub> + <span class=\"frac\"><span><i>v̂</i><sub>o</sub></span><span>|<i>A</i><sub>v</sub>|</span></span>&emsp;，&emsp;<i>v</i><sub>DS</sub>|<sub>B</sub> = <i>V</i><sub>DS</sub> − <i>v̂</i><sub>o</sub></span>代入飽和邊界條件 <span class=\"math\"><i>v</i><sub>DS</sub>|<sub>B</sub> = <i>v</i><sub>GS</sub>|<sub>B</sub> − <i>V</i><sub>t</sub></span>（並利用 <span class=\"math\"><i>V</i><sub>GS</sub> − <i>V</i><sub>t</sub> = <i>V</i><sub>OV</sub></span>）：<span class=\"math-block\"><i>V</i><sub>OV</sub> + <span class=\"frac\"><span><i>v̂</i><sub>o</sub></span><span>|<i>A</i><sub>v</sub>|</span></span> = <i>V</i><sub>DS</sub> − <i>v̂</i><sub>o</sub> &emsp;⇒&emsp; <i>v̂</i><sub>o</sub><span class=\"math\">(1 + <span class=\"frac\"><span>1</span><span>|<i>A</i><sub>v</sub>|</span></span>)</span> = <i>V</i><sub>DS</sub> − <i>V</i><sub>OV</sub></span>整理即得證：<span class=\"math-block\"><i>v̂</i><sub>o</sub> = <span class=\"frac\"><span><i>V</i><sub>DS</sub> − <i>V</i><sub>OV</sub></span><span>1 + <span class=\"frac\"><span>1</span><span>|<i>A</i><sub>v</sub>|</span></span></span></span></span>"
          },
          {
            "title": "步驟 2：計算 <i>V</i><sub>DD</sub> = 5 V、<i>V</i><sub>OV</sub> = 0.5 V 下不同 <i>V</i><sub>DS</sub> 之數值表",
            "html": "代入 <span class=\"math\"><i>A</i><sub>v</sub> = −<span class=\"frac\"><span>2(5 − <i>V</i><sub>DS</sub>)</span><span>0.5</span></span> = −4(5 − <i>V</i><sub>DS</sub>)</span>、上述 <span class=\"math\"><i>v̂</i><sub>o</sub></span> 公式及 <span class=\"math\"><i>v̂</i><sub>i</sub> = <i>v̂</i><sub>o</sub> / |<i>A</i><sub>v</sub>|</span>：<div class=\"formula-table-wrap\"><table class=\"formula-table\"><thead><tr><th><i>V</i><sub>DS</sub></th><th><i>A</i><sub>v</sub> (V/V)</th><th><i>v̂</i><sub>o</sub></th><th><i>v̂</i><sub>i</sub></th></tr></thead><tbody><tr><td>1 V</td><td>−16</td><td>471 mV</td><td>29.4 mV</td></tr><tr><td>1.5 V</td><td>−14</td><td>933 mV</td><td>66.7 mV</td></tr><tr><td>2 V</td><td>−12</td><td>1385 mV</td><td>115 mV</td></tr><tr><td>2.5 V</td><td>−10</td><td>1818 mV</td><td>182 mV</td></tr></tbody></table></div>"
          },
          {
            "title": "步驟 3：求 <i>V</i><sub>DS</sub> = 1 V 設計所需的 <i>R</i><sub>D</sub> 與 <i>I</i><sub>D</sub>",
            "html": "已知 <span class=\"math\"><i>k</i><sub>n</sub> = <i>k</i><sub>n</sub>'(<i>W</i>/<i>L</i>) = 1 mA/V<sup>2</sup></span>，於 <span class=\"math\"><i>V</i><sub>DS</sub> = 1 V</span> 時 <span class=\"math\"><i>A</i><sub>v</sub> = −16 V/V</span>：<span class=\"math-block\"><i>A</i><sub>v</sub> = −<i>k</i><sub>n</sub><i>V</i><sub>OV</sub><i>R</i><sub>D</sub> &emsp;⇒&emsp; −16 = −1 × 0.5 × <i>R</i><sub>D</sub> &emsp;⇒&emsp; <i>R</i><sub>D</sub> = <b>32 kΩ</b></span><span class=\"math-block\"><i>I</i><sub>D</sub><i>R</i><sub>D</sub> = <i>V</i><sub>DD</sub> − <i>V</i><sub>DS</sub> = 5 − 1 = 4 V &emsp;⇒&emsp; <i>I</i><sub>D</sub> = <span class=\"frac\"><span>4 V</span><span>32 kΩ</span></span> = <b>0.125 mA</b></span>"
          }
        ],
        "pitfalls": [
          "<b>為何最大負擺幅不是 <i>V</i><sub>DS</sub> − <i>V</i><sub>OV</sub>？</b> 因為在單級反相放大器中，輸出下降必伴隨輸入上升，使夾止門檻 <i>v</i><sub>GS</sub> − <i>V</i><sub>t</sub> 也跟著變大；唯有當 |<i>A</i><sub>v</sub>| 很大時，分母 (1 + 1/|<i>A</i><sub>v</sub>|) 才趨近於 1。",
          "<b>從表中觀察設計權衡：</b> <i>V</i><sub>DS</sub> 從 2.5 V 降到 1 V，增益只增加 60%（10 → 16），但可用輸出擺幅卻大幅縮減為約 1/4（1818 mV → 471 mV）。"
        ],
        "finalAnswer": "V_DS = 1, 1.5, 2, 2.5 V 時：A_v = −16, −14, −12, −10 V/V；v̂_o = 471, 933, 1385, 1818 mV；v̂_i = 29.4, 66.7, 115, 182 mV；V_DS = 1 V 設計得 R_D = 32 kΩ, I_D = 0.125 mA"
      }
    },
    {
      "id": "p6.13",
      "kind": "problem",
      "number": "6.13",
      "section": "6.1",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 1,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "二極體接法主動負載",
        "線性 MOS 放大器",
        "大訊號轉換特性"
      ],
      "keywords": "6.13 Fig P6.9 NMOS Q2 diode-connected load active load linear amplifier saturation W/L 50/0.5 5/0.5 voltage gain sqrt 10 -3.16 主動負載 線性放大器",
      "enProblem": "Figure P6.9 shows an amplifier in which the load resistor <span class='math'><i>R</i><sub>D</sub></span> has been replaced with another NMOS transistor <span class='math'><i>Q</i><sub>2</sub></span> connected as a two-terminal device. Note that because <span class='math'><i>v</i><sub>DG</sub></span> of <span class='math'><i>Q</i><sub>2</sub></span> is zero it will be operating in saturation at all times, even when <span class='math'><i>v</i><sub>i</sub> = 0</span> and <span class='math'><i>i</i><sub>D2</sub> = <i>i</i><sub>D1</sub> = 0</span>. Note also that the two transistors conduct equal drain currents. Using <span class='math'><i>i</i><sub>D1</sub> = <i>i</i><sub>D2</sub></span>, show that for the range of <span class='math'><i>v</i><sub>i</sub></span> over which <span class='math'><i>Q</i><sub>1</sub></span> is operating in saturation, that is, for the output voltage given by <span class='math'><i>V</i><sub>t1</sub> ≤ <i>v</i><sub>i</sub> ≤ <i>v</i><sub>o</sub> + <i>V</i><sub>t1</sub></span>, <span class='math'><i>v</i><sub>o</sub> = <i>V</i><sub>DD</sub> − <i>V</i><sub>t</sub> + √<span class='frac'><span>(<i>W</i>/<i>L</i>)<sub>1</sub></span><span>(<i>W</i>/<i>L</i>)<sub>2</sub></span></span> <i>V</i><sub>t</sub> − √<span class='frac'><span>(<i>W</i>/<i>L</i>)<sub>1</sub></span><span>(<i>W</i>/<i>L</i>)<sub>2</sub></span></span> <i>v</i><sub>i</sub></span> where we have assumed <span class='math'><i>V</i><sub>t1</sub> = <i>V</i><sub>t2</sub> = <i>V</i><sub>t</sub></span>. Thus the circuit functions as a linear amplifier, even for large input signals. For <span class='math'>(<i>W</i>/<i>L</i>)<sub>1</sub> = (50 μm/0.5 μm)</span> and <span class='math'>(<i>W</i>/<i>L</i>)<sub>2</sub> = (5 μm/0.5 μm)</span>, find the voltage gain.",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_9.webp",
          "caption": "原題電路圖 Figure P6.9"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_13_prob.webp",
          "caption": "課本原題 Problem 6.13"
        },
        {
          "src": "./assets/electronics-ch6/p6_13_prob_2.webp",
          "caption": "課本原題 Problem 6.13（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_13_prob.webp",
          "caption": "課本原題 Problem 6.13"
        },
        {
          "src": "./assets/electronics-ch6/p6_13_prob_2.webp",
          "caption": "課本原題 Problem 6.13（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_9.webp",
          "caption": "原題電路圖 Figure P6.9"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_13_sol.webp",
          "caption": "官方解答手冊 6.13"
        },
        {
          "src": "./assets/electronics-ch6/p6_13_sol_2.webp",
          "caption": "官方解答手冊 6.13（續 2）"
        }
      ],
      "zhTranslation": "圖 P6.9 所示為一放大器，其中負載電阻 <span class=\"math\"><i>R</i><sub>D</sub></span> 被另一個接成二端元件的 NMOS 電晶體 <span class=\"math\"><i>Q</i><sub>2</sub></span> 所取代。請注意因為 <span class=\"math\"><i>Q</i><sub>2</sub></span> 的 <span class=\"math\"><i>v</i><sub>DG</sub></span> 為零，故即使在 <span class=\"math\"><i>v</i><sub>I</sub> = 0</span> 且 <span class=\"math\"><i>i</i><sub>D2</sub> = <i>i</i><sub>D1</sub> = 0</span> 時，<span class=\"math\"><i>Q</i><sub>2</sub></span> 仍始終操作於飽和區；且兩電晶體流過相等的汲極電流。利用 <span class=\"math\"><i>i</i><sub>D1</sub> = <i>i</i><sub>D2</sub></span> 證明在 <span class=\"math\"><i>Q</i><sub>1</sub></span> 操作於飽和區的輸入範圍（即 <span class=\"math\"><i>V</i><sub>t1</sub> ≤ <i>v</i><sub>I</sub> ≤ <i>v</i><sub>O</sub> + <i>V</i><sub>t1</sub></span>）內，輸出電壓可表示為：<span class=\"math-block\"><i>v</i><sub>O</sub> = <i>V</i><sub>DD</sub> − <i>V</i><sub>t</sub> + √(<span class=\"frac\"><span>(<i>W</i>/<i>L</i>)<sub>1</sub></span><span>(<i>W</i>/<i>L</i>)<sub>2</sub></span></span>)<i>V</i><sub>t</sub> − √(<span class=\"frac\"><span>(<i>W</i>/<i>L</i>)<sub>1</sub></span><span>(<i>W</i>/<i>L</i>)<sub>2</sub></span></span>)<i>v</i><sub>I</sub></span>其中假設 <span class=\"math\"><i>V</i><sub>t1</sub> = <i>V</i><sub>t2</sub> = <i>V</i><sub>t</sub></span>。因此即使面對大輸入訊號，此電路仍如同線性放大器般運作。若 <span class=\"math\">(<i>W</i>/<i>L</i>)<sub>1</sub> = (50 μm / 0.5 μm)</span> 且 <span class=\"math\">(<i>W</i>/<i>L</i>)<sub>2</sub> = (5 μm / 0.5 μm)</span>，試求其電壓增益。",
      "zhHint": "分別寫出 <i>Q</i><sub>2</sub>（<i>v</i><sub>GS2</sub> = <i>V</i><sub>DD</sub> − <i>v</i><sub>O</sub>）與 <i>Q</i><sub>1</sub>（<i>v</i><sub>GS1</sub> = <i>v</i><sub>I</sub>）的飽和區電流公式並令 <i>i</i><sub>D1</sub> = <i>i</i><sub>D2</sub>，兩邊同時開平方根即可消去平方律的非線性！",
      "zhGuide": {
        "concept": "以二極體接法（Diode-connected）的飽和區 NMOS 取代電阻負載時，因驅動管與負載管同時遵守相同的平方律電流關係，開根號後兩者轉移特性完全線性相消，增益僅由元件寬長比之平方根決定。",
        "steps": [
          {
            "title": "步驟 1：寫出 <i>Q</i><sub>2</sub> 與 <i>Q</i><sub>1</sub> 的飽和區電流並聯立",
            "html": "已知 <span class=\"math\"><i>V</i><sub>t1</sub> = <i>V</i><sub>t2</sub> = <i>V</i><sub>t</sub></span>。對 <span class=\"math\"><i>Q</i><sub>2</sub></span> 而言，其閘極與汲極皆接於 <span class=\"math\"><i>V</i><sub>DD</sub></span>、源極為 <span class=\"math\"><i>v</i><sub>O</sub></span>，故 <span class=\"math\"><i>v</i><sub>GS2</sub> = <i>V</i><sub>DD</sub> − <i>v</i><sub>O</sub></span>，始終處於飽和區：<span class=\"math-block\"><i>i</i><sub>D2</sub> = <span class=\"frac\"><span>1</span><span>2</span></span><i>k</i><sub>n</sub>'<span class=\"math\">(<span class=\"frac\"><span><i>W</i></span><span><i>L</i></span></span>)<sub>2</sub></span> [<i>V</i><sub>DD</sub> − <i>v</i><sub>O</sub> − <i>V</i><sub>t</sub>]<sup>2</sup></span>對 <span class=\"math\"><i>Q</i><sub>1</sub></span> 而言，當 <span class=\"math\"><i>V</i><sub>t</sub> ≤ <i>v</i><sub>I</sub> ≤ <i>v</i><sub>O</sub> + <i>V</i><sub>t</sub></span> 時亦操作於飽和區，且 <span class=\"math\"><i>v</i><sub>GS1</sub> = <i>v</i><sub>I</sub></span>：<span class=\"math-block\"><i>i</i><sub>D1</sub> = <span class=\"frac\"><span>1</span><span>2</span></span><i>k</i><sub>n</sub>'<span class=\"math\">(<span class=\"frac\"><span><i>W</i></span><span><i>L</i></span></span>)<sub>1</sub></span> [<i>v</i><sub>I</sub> − <i>V</i><sub>t</sub>]<sup>2</sup></span>令 <span class=\"math\"><i>i</i><sub>D1</sub> = <i>i</i><sub>D2</sub></span> 並消去 <span class=\"math\"><span class=\"frac\"><span>1</span><span>2</span></span><i>k</i><sub>n</sub>'</span>：<span class=\"math-block\"><span class=\"math\">(<span class=\"frac\"><span><i>W</i></span><span><i>L</i></span></span>)<sub>2</sub></span> [<i>V</i><sub>DD</sub> − <i>v</i><sub>O</sub> − <i>V</i><sub>t</sub>]<sup>2</sup> = <span class=\"math\">(<span class=\"frac\"><span><i>W</i></span><span><i>L</i></span></span>)<sub>1</sub></span> [<i>v</i><sub>I</sub> − <i>V</i><sub>t</sub>]<sup>2</sup></span>"
          },
          {
            "title": "步驟 2：兩邊開根號整理出線性轉換公式",
            "html": "因飽和區內兩括號皆為正值，兩邊取正平方根得：<span class=\"math-block\"><i>V</i><sub>DD</sub> − <i>v</i><sub>O</sub> − <i>V</i><sub>t</sub> = √(<span class=\"frac\"><span>(<i>W</i>/<i>L</i>)<sub>1</sub></span><span>(<i>W</i>/<i>L</i>)<sub>2</sub></span></span>) · (<i>v</i><sub>I</sub> − <i>V</i><sub>t</sub>)</span>移項整理即得證：<span class=\"math-block\"><i>v</i><sub>O</sub> = <i>V</i><sub>DD</sub> − <i>V</i><sub>t</sub> + <i>V</i><sub>t</sub>√(<span class=\"frac\"><span>(<i>W</i>/<i>L</i>)<sub>1</sub></span><span>(<i>W</i>/<i>L</i>)<sub>2</sub></span></span>) − <i>v</i><sub>I</sub>√(<span class=\"frac\"><span>(<i>W</i>/<i>L</i>)<sub>1</sub></span><span>(<i>W</i>/<i>L</i>)<sub>2</sub></span></span>)&emsp;（Q.E.D.）</span>"
          },
          {
            "title": "步驟 3：計算此主動負載放大器的電壓增益",
            "html": "由上式對 <span class=\"math\"><i>v</i><sub>I</sub></span> 微分（或直接取一次項係數）得電壓增益：<span class=\"math-block\"><i>A</i><sub>v</sub> = −√(<span class=\"frac\"><span>(<i>W</i>/<i>L</i>)<sub>1</sub></span><span>(<i>W</i>/<i>L</i>)<sub>2</sub></span></span>) = −√(<span class=\"frac\"><span>50 / 0.5</span><span>5 / 0.5</span></span>) = −√10 = <b>−3.16 V/V</b></span>"
          }
        ],
        "pitfalls": [
          "<b>為何 <i>Q</i><sub>2</sub> 源極接輸出反而不會進入三極體區？</b> 因為 <i>Q</i><sub>2</sub> 是 NMOS 且汲極、閘極相連（<i>v</i><sub>DG2</sub> = 0 &gt; −<i>V</i><sub>t2</sub>），只要有電流導通（<i>v</i><sub>GS2</sub> ≥ <i>V</i><sub>t</sub>）就必定滿足 <i>v</i><sub>DS2</sub> = <i>v</i><sub>GS2</sub> &gt; <i>v</i><sub>GS2</sub> − <i>V</i><sub>t</sub>，永遠在飽和區。",
          "<b>實作增益受限：</b> 由於增益為 −√((<i>W</i>/<i>L</i>)<sub>1</sub> / (<i>W</i>/<i>L</i>)<sub>2</sub>)，若想做到 10 倍增益，兩電晶體尺寸比要差到 100 倍，這是積體電路中這種接法增益較小（且還有本體效應）的原因。"
        ],
        "finalAnswer": "A_v = −√10 = −3.16 V/V"
      }
    },
    {
      "id": "p6.14",
      "kind": "problem",
      "number": "6.14",
      "section": "6.1",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "共射極 CE",
        "工作點與增益表",
        "正負向輸出擺幅"
      ],
      "keywords": "6.14 Fig 6.6 V_CC 5 V R_C 1 kΩ V_CE voltage gain I_C 0.5 1 2.5 4 4.5 mA positive negative swings active region table 輸出擺幅 表格",
      "enProblem": "For the amplifier circuit in Fig. 6.6 with <span class='math'><i>V</i><sub>CC</sub> = +5 V</span> and <span class='math'><i>R</i><sub>C</sub> = 1 kΩ</span>, find <span class='math'><i>V</i><sub>CE</sub></span> and the voltage gain at the following dc collector bias currents: 0.5 mA, 1 mA, 2.5 mA, 4 mA, and 4.5 mA. For each, give the maximum possible positive- and negative-output signal swings as determined by the need to keep the transistor in the active region. Present your results in a table.",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_6.webp",
          "caption": "參考課本原圖 Figure 6.6"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_14_prob.webp",
          "caption": "課本原題 Problem 6.14"
        },
        {
          "src": "./assets/electronics-ch6/p6_14_prob_2.webp",
          "caption": "課本原題 Problem 6.14（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_14_prob.webp",
          "caption": "課本原題 Problem 6.14"
        },
        {
          "src": "./assets/electronics-ch6/p6_14_prob_2.webp",
          "caption": "課本原題 Problem 6.14（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_6.webp",
          "caption": "參考課本原圖 Figure 6.6"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_14_sol.webp",
          "caption": "官方解答手冊 6.14"
        }
      ],
      "zhTranslation": "在圖 6.6 的放大器電路中，已知 <span class=\"math\"><i>V</i><sub>CC</sub> = +5 V</span> 與 <span class=\"math\"><i>R</i><sub>C</sub> = 1 kΩ</span>，試求下列直流集極偏壓電流下的 <span class=\"math\"><i>V</i><sub>CE</sub></span> 與電壓增益：<span class=\"math\">0.5 mA</span>、<span class=\"math\">1 mA</span>、<span class=\"math\">2.5 mA</span>、<span class=\"math\">4 mA</span> 及 <span class=\"math\">4.5 mA</span>。針對每一種偏壓電流，試求出為使電晶體維持在主動區時所能允許的最大正向與負向輸出訊號擺幅，並將結果整理成表格。",
      "zhHint": "正向擺幅受限於截止區（<i>v</i><sub>CE</sub> 最高只能升至 <i>V</i><sub>CC</sub> = 5 V），故 +Δ<i>v</i><sub>o</sub> = <i>V</i><sub>CC</sub> − <i>V</i><sub>CE</sub>；負向擺幅受限於飽和區（<i>v</i><sub>CE</sub> 最低只能降至 0.3 V），故 −Δ<i>v</i><sub>o</sub> = <i>V</i><sub>CE</sub> − 0.3 V。",
      "zhGuide": {
        "concept": "改變直流偏壓電流 <i>I</i><sub>C</sub> 等同於在負載線上移動 Q 點：<i>I</i><sub>C</sub> 越大，電壓增益越大，正向擺幅裕度也越大，但因 <i>V</i><sub>CE</sub> 越接近 0.3 V，負向擺幅會急速縮小。",
        "steps": [
          {
            "title": "步驟 1：寫出通式並以 <i>I</i><sub>C</sub> = 0.5 mA 示範計算",
            "html": "對固定 <span class=\"math\"><i>V</i><sub>CC</sub> = 5 V</span>、<span class=\"math\"><i>R</i><sub>C</sub> = 1 kΩ</span>、<span class=\"math\"><i>V</i><sub>T</sub> = 0.025 V</span>：<br>• <span class=\"math\"><i>V</i><sub>CE</sub> = <i>V</i><sub>CC</sub> − <i>I</i><sub>C</sub><i>R</i><sub>C</sub></span><br>• <span class=\"math\"><i>A</i><sub>v</sub> = −<span class=\"frac\"><span><i>I</i><sub>C</sub><i>R</i><sub>C</sub></span><span><i>V</i><sub>T</sub></span></span></span><br>• 最大正向擺幅（至截止區 5 V）：<span class=\"math\">max (+Δ<i>v</i><sub>O</sub>) = 5 − <i>V</i><sub>CE</sub></span><br>• 最大負向擺幅（至飽和邊界 0.3 V）：<span class=\"math\">max (−Δ<i>v</i><sub>O</sub>) = <i>V</i><sub>CE</sub> − 0.3</span><br>以 <span class=\"math\"><i>I</i><sub>C</sub> = 0.5 mA</span> 為例：<span class=\"math-block\"><i>A</i><sub>v</sub> = −<span class=\"frac\"><span>0.5</span><span>0.025</span></span> = −20 V/V&emsp;，&emsp;<i>V</i><sub>CE</sub> = 5 − 0.5 = 4.5 V</span><span class=\"math-block\">max (+Δ<i>v</i><sub>O</sub>) = 5 − 4.5 = 0.5 V&emsp;，&emsp;max (−Δ<i>v</i><sub>O</sub>) = 4.5 − 0.3 = 4.2 V</span>"
          },
          {
            "title": "步驟 2：五組偏壓電流結果整理表",
            "html": "<div class=\"formula-table-wrap\"><table class=\"formula-table\"><thead><tr><th><i>I</i><sub>C</sub> (mA)</th><th><i>V</i><sub>CE</sub> (V)</th><th><i>A</i><sub>v</sub> (V/V)</th><th>正向擺幅 +Δ<i>v</i><sub>O</sub> (V)</th><th>負向擺幅 −Δ<i>v</i><sub>O</sub> (V)</th></tr></thead><tbody><tr><td>0.5</td><td>4.5</td><td>−20</td><td>0.5</td><td>4.2</td></tr><tr><td>1.0</td><td>4.0</td><td>−40</td><td>1.0</td><td>3.7</td></tr><tr><td>2.5</td><td>2.5</td><td>−100</td><td>2.5</td><td>2.2</td></tr><tr><td>4.0</td><td>1.0</td><td>−160</td><td>4.0</td><td>0.7</td></tr><tr><td>4.5</td><td>0.5</td><td>−180</td><td>4.5</td><td>0.2</td></tr></tbody></table></div>"
          }
        ],
        "pitfalls": [
          "<b>對稱正弦波的最大不失真振幅取兩者較小值：</b> 若輸入為正負對稱正弦波，最大輸出振幅受限於 min(+Δ<i>v</i><sub>O</sub>, −Δ<i>v</i><sub>O</sub>)。例如在 <i>I</i><sub>C</sub> = 2.5 mA 時近似中點偏壓，對稱擺幅可達 2.2 V。",
          "<b>正向極限是 <i>V</i><sub>CC</sub>，負向極限是 0.3 V：</b> 負向擺幅永遠是 <i>V</i><sub>CE</sub> − 0.3 V，不可忘記扣除 0.3 V 的飽和電壓。"
        ],
        "finalAnswer": "I_C = 0.5, 1.0, 2.5, 4.0, 4.5 mA 時：V_CE = 4.5, 4.0, 2.5, 1.0, 0.5 V；A_v = −20, −40, −100, −160, −180 V/V；(+Δv_O, −Δv_O) = (0.5, 4.2), (1.0, 3.7), (2.5, 2.2), (4.0, 0.7), (4.5, 0.2) V"
      }
    },
    {
      "id": "p6.15",
      "kind": "problem",
      "number": "6.15",
      "section": "6.1",
      "ready": true,
      "essential": false,
      "design": true,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "CE 最佳偏壓設計",
        "飽和邊界與最大輸出",
        "聯立求解增益"
      ],
      "keywords": "6.15 CE amplifier Fig 6.6 V_CC 5 V V_CE v_be 5 mV maximum output sine wave magnitude gain linear operation saturation 0.3 V 最佳偏壓 最大輸出振幅",
      "enProblem": "Consider the CE amplifier circuit of Fig. 6.6 when operated with a dc supply <span class='math'><i>V</i><sub>CC</sub> = +5 V</span>. It is required to find the point at which the transistor should be biased; that is, find the value of <span class='math'><i>V</i><sub>CE</sub></span> so that the output sine-wave signal <span class='math'><i>v</i><sub>ce</sub></span> resulting from an input sine-wave signal <span class='math'><i>v</i><sub>be</sub></span> of 5-mV peak amplitude has the maximum possible amplitude. What is the amplitude of the output sine wave and the value of the gain obtained? Assume linear operation around the bias point. (Hint: To obtain the maximum possible output amplitude for a given input, you need to bias the transistor as close to the edge of saturation as possible without entering saturation at any time, that is, without <span class='math'><i>v</i><sub>CE</sub></span> decreasing below 0.3 V.)",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_6.webp",
          "caption": "參考課本原圖 Figure 6.6"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_15_prob.webp",
          "caption": "課本原題 Problem 6.15"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_15_prob.webp",
          "caption": "課本原題 Problem 6.15"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_6.webp",
          "caption": "參考課本原圖 Figure 6.6"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_15_sol.webp",
          "caption": "官方解答手冊 6.15"
        }
      ],
      "zhTranslation": "考慮圖 6.6 的 CE 放大器電路，操作於直流電源 <span class=\"math\"><i>V</i><sub>CC</sub> = +5 V</span>。今欲尋找電晶體應偏壓的位置，亦即找出一個 <span class=\"math\"><i>V</i><sub>CE</sub></span> 值，使得在峰值為 <span class=\"math\">5 mV</span> 的正弦波輸入訊號 <span class=\"math\"><i>v</i><sub>be</sub></span> 作用下，產生的輸出正弦波訊號 <span class=\"math\"><i>v</i><sub>ce</sub></span> 具有最大可能的振幅。此時輸出正弦波的峰值振幅與所得電壓增益分別為何？假設偏壓點附近為線性操作。（提示：對給定的輸入訊號，要獲得最大可能的輸出振幅，必須將電晶體盡可能偏壓在接近飽和邊界處，同時確保在任何時刻都不會進入飽和區，也就是 <span class=\"math\"><i>v</i><sub>CE</sub></span> 不得低於 <span class=\"math\">0.3 V</span>。）",
      "zhHint": "把「增益式 <i>V</i><sub>CE</sub> = <i>V</i><sub>CC</sub> − |<i>A</i><sub>v</sub>|<i>V</i><sub>T</sub>」與「臨界飽和式 <i>V</i><sub>CE</sub> = 0.3 + |<i>A</i><sub>v</sub>|<i>v̂</i><sub>be</sub>」兩式消去 <i>V</i><sub>CE</sub>，即可直接解出最大可達成的增益 |<i>A</i><sub>v</sub>|！",
      "zhGuide": {
        "concept": "因為輸出振幅 <i>v̂</i><sub>ce</sub> = |<i>A</i><sub>v</sub>|<i>v̂</i><sub>be</sub> 會隨 |<i>A</i><sub>v</sub>| 增大，且 |<i>A</i><sub>v</sub>| 越大代表 <i>V</i><sub>CE</sub> 越低，這兩條限制剛好在「負半週波谷剛好碰觸 0.3 V 飽和邊界」時交會，唯一決定出最佳偏壓點 <i>V</i><sub>CE</sub> 與最大增益。",
        "steps": [
          {
            "title": "步驟 1：建立臨界飽和條件與增益聯立方程式",
            "html": "電晶體不進入飽和區的臨界條件為負半週波谷剛好到達 <span class=\"math\">0.3 V</span>：<span class=\"math-block\"><i>V</i><sub>CE</sub> − <i>v̂</i><sub>ce</sub> = 0.3 V &emsp;⇒&emsp; <i>V</i><sub>CE</sub> − |<i>A</i><sub>v</sub>|<i>v̂</i><sub>be</sub> = 0.3 V</span>又由 CE 增益公式 <span class=\"math\">|<i>A</i><sub>v</sub>| = <span class=\"frac\"><span><i>I</i><sub>C</sub><i>R</i><sub>C</sub></span><span><i>V</i><sub>T</sub></span></span> = <span class=\"frac\"><span><i>V</i><sub>CC</sub> − <i>V</i><sub>CE</sub></span><span><i>V</i><sub>T</sub></span></span></span>，得 <span class=\"math\"><i>V</i><sub>CE</sub> = <i>V</i><sub>CC</sub> − |<i>A</i><sub>v</sub>|<i>V</i><sub>T</sub></span>。<br>代入 <span class=\"math\"><i>V</i><sub>CC</sub> = 5 V</span>、<span class=\"math\"><i>V</i><sub>T</sub> = 0.025 V</span> 與 <span class=\"math\"><i>v̂</i><sub>be</sub> = 5 mV = 0.005 V</span>：<span class=\"math-block\">(5 − |<i>A</i><sub>v</sub>| × 0.025) − |<i>A</i><sub>v</sub>| × 0.005 = 0.3</span>"
          },
          {
            "title": "步驟 2：求解電壓增益 <i>A</i><sub>v</sub>、輸出峰值 <i>v̂</i><sub>ce</sub> 與偏壓點 <i>V</i><sub>CE</sub>",
            "html": "合併同類項求解 <span class=\"math\">|<i>A</i><sub>v</sub>|</span>：<span class=\"math-block\">|<i>A</i><sub>v</sub>|(0.025 + 0.005) = 5 − 0.3 = 4.7 &emsp;⇒&emsp; |<i>A</i><sub>v</sub>| = <span class=\"frac\"><span>4.7</span><span>0.030</span></span> = 156.67</span>因 CE 組態為反相放大，故：<span class=\"math-block\"><i>A</i><sub>v</sub> = <b>−156.67 V/V</b></span>接著求出輸出正弦波峰值振幅與最佳偏壓電壓 <span class=\"math\"><i>V</i><sub>CE</sub></span>：<span class=\"math-block\"><i>v̂</i><sub>ce</sub> = |<i>A</i><sub>v</sub>|<i>v̂</i><sub>be</sub> = 156.67 × 0.005 = <b>0.783 V (783 mV)</b></span><span class=\"math-block\"><i>V</i><sub>CE</sub> = 0.3 + <i>v̂</i><sub>ce</sub> = 0.3 + 0.783 ≈ <b>1.08 V</b></span>"
          }
        ],
        "pitfalls": [
          "<b>官方解答附圖印刷小誤：</b> 官方解答手冊上方插圖誤標電源為 <code>3 V</code>，但下方算式與題目皆正確使用 <code>V<sub>CC</sub> = 5 V</code>（以 5 − 0.3 = 4.7 計算），請以題目給的 5 V 為準。",
          "<b>為何不能偏壓在更低的 <i>V</i><sub>CE</sub>（例如 0.5 V）？</b> 雖然偏壓更低增益會更大，但在 5 mV 輸入推動下，負半週會立刻衝破 0.3 V 進入飽和區產生削波失真。"
        ],
        "finalAnswer": "V_CE = 1.08 V；v̂_ce = 0.783 V (783 mV)；A_v = −156.67 V/V"
      }
    },
    {
      "id": "p6.16",
      "kind": "problem",
      "number": "6.16",
      "section": "6.1",
      "ready": true,
      "essential": false,
      "design": true,
      "difficulty": 1,
      "devices": [
        "BJT"
      ],
      "topics": [
        "BJT 放大器設計",
        "最大輸出擺幅",
        "最小電源電壓"
      ],
      "keywords": "6.16 BJT amplifier design minimum supply voltage VCC VCEsat swing saturation cutoff 最小電源電壓 輸出擺幅 飽和 截止",
      "enProblem": "<p>A BJT amplifier such as that in Fig. 6.6 is to be designed to support relatively undistorted sine-wave output signals of peak amplitudes <span class=\"math\"><i>P</i></span> volts without the BJT entering saturation or cutoff and to have the largest possible voltage gain, denoted <span class=\"math\"><i>A</i><sub>v</sub></span>, V/V. Show that the minimum supply voltage <span class=\"math\"><i>V</i><sub>CC</sub></span> needed is given by</p><p><span class=\"math\"><i>V</i><sub>CC</sub> = <i>V</i><sub>CEsat</sub> + <i>P</i> + |<i>A</i><sub>v</sub>|<i>V</i><sub>T</sub></span></p><p>Also, find <span class=\"math\"><i>V</i><sub>CC</sub></span>, specified to the nearest 0.5 V, for the following situations:</p><div class=\"en-subparts\"><div><b>(a)</b> <span class=\"math\"><i>A</i><sub>v</sub> = −20 V/V, <i>P</i> = 0.2 V</span></div><div><b>(b)</b> <span class=\"math\"><i>A</i><sub>v</sub> = −50 V/V, <i>P</i> = 0.5 V</span></div><div><b>(c)</b> <span class=\"math\"><i>A</i><sub>v</sub> = −100 V/V, <i>P</i> = 0.5 V</span></div><div><b>(d)</b> <span class=\"math\"><i>A</i><sub>v</sub> = −100 V/V, <i>P</i> = 1.0 V</span></div><div><b>(e)</b> <span class=\"math\"><i>A</i><sub>v</sub> = −200 V/V, <i>P</i> = 1.0 V</span></div><div><b>(f)</b> <span class=\"math\"><i>A</i><sub>v</sub> = −500 V/V, <i>P</i> = 1.0 V</span></div><div><b>(g)</b> <span class=\"math\"><i>A</i><sub>v</sub> = −500 V/V, <i>P</i> = 2.0 V</span></div></div>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_6.webp",
          "caption": "參考課本原圖 Figure 6.6"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_16_prob.webp",
          "caption": "課本原題 Problem 6.16"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_16_prob.webp",
          "caption": "課本原題 Problem 6.16"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_6.webp",
          "caption": "參考課本原圖 Figure 6.6"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_16_sol.webp",
          "caption": "官方解答手冊 6.16"
        },
        {
          "src": "./assets/electronics-ch6/p6_16_sol_2.webp",
          "caption": "官方解答手冊 6.16（續 2）"
        }
      ],
      "zhTranslation": "如圖 6.6 所示的 BJT 放大器，欲設計為能支援峰值振幅為 <span class=\"math\"><i>P</i></span> 伏特、相對不失真的弦波輸出訊號，且不使 BJT 進入飽和區或截止區，同時獲得盡可能大的電壓增益（記為 <span class=\"math\"><i>A<sub>v</sub></i> V/V</span>）。試證明所需的最小電源電壓 <span class=\"math\"><i>V<sub>CC</sub></i></span> 為：<br><span class=\"math-block\"><i>V<sub>CC</sub></i> = <i>V</i><sub><i>CE</i>sat</sub> + <i>P</i> + |<i>A<sub>v</sub></i>|<i>V<sub>T</sub></i></span><br>並針對下列各種情況，求出以最接近 <span class=\"math\">0.5 V</span> 表示的 <span class=\"math\"><i>V<sub>CC</sub></i></span> 值：<br>(a) <span class=\"math\"><i>A<sub>v</sub></i> = −20 V/V, <i>P</i> = 0.2 V</span><br>(b) <span class=\"math\"><i>A<sub>v</sub></i> = −50 V/V, <i>P</i> = 0.5 V</span><br>(c) <span class=\"math\"><i>A<sub>v</sub></i> = −100 V/V, <i>P</i> = 0.5 V</span><br>(d) <span class=\"math\"><i>A<sub>v</sub></i> = −100 V/V, <i>P</i> = 1.0 V</span><br>(e) <span class=\"math\"><i>A<sub>v</sub></i> = −200 V/V, <i>P</i> = 1.0 V</span><br>(f) <span class=\"math\"><i>A<sub>v</sub></i> = −500 V/V, <i>P</i> = 1.0 V</span><br>(g) <span class=\"math\"><i>A<sub>v</sub></i> = −500 V/V, <i>P</i> = 2.0 V</span>",
      "zhHint": "要獲得最大增益 <span class=\"math\">|<i>A<sub>v</sub></i>| = (<i>V<sub>CC</sub></i> − <i>V<sub>CE</sub></i>)/<i>V<sub>T</sub></i></span>，應將直流偏壓 <span class=\"math\"><i>V<sub>CE</sub></i></span> 盡可能壓低至飽和邊界加上負向擺幅 <span class=\"math\"><i>P</i></span>，並同時檢查正半週不進入截止區的條件。",
      "zhGuide": {
        "concept": "在給定輸出擺幅 <span class=\"math\"><i>P</i></span> 與增益 <span class=\"math\">|<i>A<sub>v</sub></i>|</span> 下，將集極偏壓設於不飽和的最低點 <span class=\"math\"><i>V<sub>CE</sub></i> = <i>V</i><sub><i>CE</i>sat</sub> + <i>P</i></span>，即可使所需電源電壓 <span class=\"math\"><i>V<sub>CC</sub></i></span> 最小化。",
        "steps": [
          {
            "title": "步驟 1：推導最小電源電壓 <span class=\"math\"><i>V<sub>CC</sub></i><sub>min</sub></span>",
            "html": "為避免輸出弦波在負半週（振幅 <span class=\"math\"><i>P</i></span>）進入飽和區，且在固定 <span class=\"math\"><i>V<sub>CC</sub></i></span> 下獲得最大電壓增益，必須將靜態工作點 <span class=\"math\"><i>V<sub>CE</sub></i></span> 選在盡可能低的位置：<span class=\"math-block\"><i>V<sub>CE</sub></i> = <i>V</i><sub><i>CE</i>sat</sub> + <i>P</i></span>將此式代入小訊號電壓增益公式 <span class=\"math\"><i>A<sub>v</sub></i> = −<span class=\"frac\"><span><i>V<sub>CC</sub></i> − <i>V<sub>CE</sub></i></span><span><i>V<sub>T</sub></i></span></span></span>，整理得：<span class=\"math-block\"><i>V<sub>CC</sub></i> = <i>V<sub>CE</sub></i> + |<i>A<sub>v</sub></i>|<i>V<sub>T</sub></i></span>因此所需的最小電源電壓為：<span class=\"math-block\"><i>V<sub>CC</sub></i><sub>min</sub> = <i>V</i><sub><i>CE</i>sat</sub> + <i>P</i> + |<i>A<sub>v</sub></i>|<i>V<sub>T</sub></i></span>同時必須確保電晶體在正半週峰值 <span class=\"math\">+<i>P</i></span> 時不進入截止區，即 <span class=\"math\"><i>V<sub>CC</sub></i> − <i>V<sub>CE</sub></i> ≥ <i>P</i></span>，等價於：<span class=\"math-block\">|<i>A<sub>v</sub></i>|<i>V<sub>T</sub></i> ≥ <i>P</i></span>"
          },
          {
            "title": "步驟 2：代入各小題數值計算並無條件進位至 <span class=\"math\">0.5 V</span> 倍數",
            "html": "依官方解答取 <span class=\"math\"><i>V</i><sub><i>CE</i>sat</sub> = 0.3 V</span>、<span class=\"math\"><i>V<sub>T</sub></i> = 25 mV = 0.025 V</span>，逐一檢驗 <span class=\"math\">|<i>A<sub>v</sub></i>|<i>V<sub>T</sub></i> ≥ <i>P</i></span> 並計算 <span class=\"math\"><i>V<sub>CC</sub></i><sub>min</sub></span>（為滿足最小電壓需求，<span class=\"math\"><i>V<sub>CC</sub></i></span> 取不小於 <span class=\"math\"><i>V<sub>CC</sub></i><sub>min</sub></span> 的最接近 <span class=\"math\">0.5 V</span> 倍數）：<div class=\"formula-table-wrap\"><table class=\"formula-table\"><thead><tr><th>Case</th><th><i>A<sub>v</sub></i> (V/V)</th><th><i>P</i> (V)</th><th>|<i>A<sub>v</sub></i>|<i>V<sub>T</sub></i> (V)</th><th><i>V<sub>CC</sub></i><sub>min</sub> (V)</th><th><i>V<sub>CC</sub></i> (V)</th></tr></thead><tbody><tr><td>(a)</td><td>−20</td><td>0.2</td><td>0.5</td><td>1.0</td><td>1.0</td></tr><tr><td>(b)</td><td>−50</td><td>0.5</td><td>1.25</td><td>2.05</td><td>2.5</td></tr><tr><td>(c)</td><td>−100</td><td>0.5</td><td>2.5</td><td>3.3</td><td>3.5</td></tr><tr><td>(d)</td><td>−100</td><td>1.0</td><td>2.5</td><td>3.8</td><td>4.0</td></tr><tr><td>(e)</td><td>−200</td><td>1.0</td><td>5.0</td><td>6.3</td><td>6.5</td></tr><tr><td>(f)</td><td>−500</td><td>1.0</td><td>12.5</td><td>13.8</td><td>14.0</td></tr><tr><td>(g)</td><td>−500</td><td>2.0</td><td>12.5</td><td>14.8</td><td>15.0</td></tr></tbody></table></div>"
          }
        ],
        "pitfalls": [
          "計算出 <span class=\"math\"><i>V<sub>CC</sub></i><sub>min</sub> = 2.05 V</span> 時（如 (b) 小題），若四捨五入成 <span class=\"math\">2.0 V</span> 會低於所需最小值，因此設計上須向上取至 <span class=\"math\">2.5 V</span>。",
          "別忘了檢查正半週防截止條件 <span class=\"math\">|<i>A<sub>v</sub></i>|<i>V<sub>T</sub></i> ≥ <i>P</i></span>；若此條件不成立，電晶體會在輸出正峰值附近截止。"
        ],
        "finalAnswer": "V_CCmin = V_CEsat + P + |A_v|V_T；各小題 V_CC：(a) 1.0 V，(b) 2.5 V，(c) 3.5 V，(d) 4.0 V，(e) 6.5 V，(f) 14.0 V，(g) 15.0 V"
      }
    },
    {
      "id": "p6.17",
      "kind": "problem",
      "number": "6.17",
      "section": "6.1",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "pnp BJT 放大器",
        "電壓轉移特性曲線 (VTC)",
        "工作區轉折點"
      ],
      "keywords": "6.17 pnp BJT voltage-transfer characteristic VTC cutoff active saturation 電壓轉移特性曲線 截止區 主動區 飽和區",
      "enProblem": "<p>Sketch and label the voltage-transfer characteristic of the <i>pnp</i> amplifier shown in Fig. P6.17.</p>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_17.webp",
          "caption": "原題電路圖 Figure P6.17"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_17_prob.webp",
          "caption": "課本原題 Problem 6.17"
        },
        {
          "src": "./assets/electronics-ch6/p6_17_prob_2.webp",
          "caption": "課本原題 Problem 6.17（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_17_prob.webp",
          "caption": "課本原題 Problem 6.17"
        },
        {
          "src": "./assets/electronics-ch6/p6_17_prob_2.webp",
          "caption": "課本原題 Problem 6.17（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_17.webp",
          "caption": "原題電路圖 Figure P6.17"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_17_sol.webp",
          "caption": "官方解答手冊 6.17"
        },
        {
          "src": "./assets/electronics-ch6/p6_17_sol_fig.webp",
          "caption": "官方解答附圖（Problem 6.17）"
        }
      ],
      "zhTranslation": "試繪出並標示圖 P6.17 所示 pnp 放大器的電壓轉移特性曲線（VTC）。",
      "zhHint": "對於射極接地的 pnp BJT，基極輸入 <span class=\"math\"><i>v<sub>I</sub></i></span> 必須比射極（<span class=\"math\">0 V</span>）低約 <span class=\"math\">0.5 V</span> 才會導通；集極電阻接往 <span class=\"math\">−5 V</span>。",
      "zhGuide": {
        "concept": "pnp 共射極放大器的 VTC 分為截止區、主動區與飽和區三段：隨著 <span class=\"math\"><i>v<sub>I</sub></i></span> 由 <span class=\"math\">0 V</span> 向負方向降低，<span class=\"math\"><i>v<sub>O</sub></i></span> 會從 <span class=\"math\">−5 V</span> 上升至飽和電壓 <span class=\"math\">−0.3 V</span>，呈現負斜率反相放大。",
        "steps": [
          {
            "title": "步驟 1：截止區（<span class=\"math\"><i>v<sub>I</sub></i> ≥ −0.5 V</span>）",
            "html": "射極接地（<span class=\"math\"><i>v<sub>E</sub></i> = 0 V</span>），故射基接面順偏電壓為 <span class=\"math\"><i>v<sub>EB</sub></i> = −<i>v<sub>I</sub></i></span>。當 <span class=\"math\"><i>v<sub>I</sub></i> ≥ −0.5 V</span>（即 <span class=\"math\"><i>v<sub>EB</sub></i> ≤ 0.5 V</span>）時，電晶體處於截止區，<span class=\"math\"><i>i<sub>C</sub></i> ≈ 0</span>，因此輸出電壓固定在：<span class=\"math-block\"><i>v<sub>O</sub></i> = −<i>V<sub>CC</sub></i> = −5 V</span>轉折點 A 的座標為 <span class=\"math\">(<i>v<sub>I</sub></i> = −0.5 V, <i>v<sub>O</sub></i> = −5 V)</span>。"
          },
          {
            "title": "步驟 2：主動放大區（A 點至 B 點）",
            "html": "當 <span class=\"math\"><i>v<sub>I</sub></i> &lt; −0.5 V</span> 時，pnp 電晶體導通並進入主動區，集極電流 <span class=\"math\"><i>i<sub>C</sub></i> = <i>I<sub>S</sub></i> <i>e</i><sup>−<i>v<sub>I</sub></i>/<i>V<sub>T</sub></i></sup></span> 隨 <span class=\"math\"><i>v<sub>I</sub></i></span> 變負而指數上升。輸出電壓由下式決定：<span class=\"math-block\"><i>v<sub>O</sub></i> = −<i>V<sub>CC</sub></i> + <i>i<sub>C</sub></i><i>R<sub>C</sub></i> = −5 + <i>i<sub>C</sub></i><i>R<sub>C</sub></i></span>隨著 <span class=\"math\"><i>v<sub>I</sub></i></span> 往更負移動，<span class=\"math\"><i>v<sub>O</sub></i></span> 陡峭地由 <span class=\"math\">−5 V</span> 上升，斜率為負值（<span class=\"math\">d<i>v<sub>O</sub></i>/d<i>v<sub>I</sub></i> &lt; 0</span>）。"
          },
          {
            "title": "步驟 3：飽和區（B 點左側，<span class=\"math\"><i>v<sub>O</sub></i> ≈ −0.3 V</span>）",
            "html": "當 <span class=\"math\"><i>v<sub>O</sub></i></span> 上升至 <span class=\"math\">−0.3 V</span>（即 <span class=\"math\"><i>v<sub>EC</sub></i> = <i>V</i><sub><i>EC</i>sat</sub> = 0.3 V</span>）時，對應轉折點 B。若 <span class=\"math\"><i>v<sub>I</sub></i></span> 繼續往更負方向下降，電晶體進入飽和區，<span class=\"math\"><i>v<sub>O</sub></i></span> 維持在約 <span class=\"math\">−0.3 V</span> 並緩慢趨近於 <span class=\"math\">0 V</span>（在題目附圖第二象限與第三象限左側繪出水平段與轉折點標記即可）。"
          }
        ],
        "pitfalls": [
          "pnp 電晶體須畫在 <span class=\"math\"><i>v<sub>I</sub></i> &lt; 0</span>、<span class=\"math\"><i>v<sub>O</sub></i> &lt; 0</span> 的第三象限，切勿直接套用 npn 的第一象限座標。",
          "即使 <span class=\"math\"><i>v<sub>I</sub></i></span> 變負使 <span class=\"math\"><i>v<sub>O</sub></i></span> 變正（相對 <span class=\"math\">−5 V</span> 上升），增益 <span class=\"math\">d<i>v<sub>O</sub></i>/d<i>v<sub>I</sub></i></span> 依然是負值，因為 <span class=\"math\"><i>v<sub>I</sub></i></span> 減少時 <span class=\"math\"><i>v<sub>O</sub></i></span> 增加。"
        ],
        "finalAnswer": "截止區 (v_I ≥ −0.5 V)：v_O = −5 V（轉折點 A：v_I = −0.5 V, v_O = −5 V）；主動區：v_O 隨 v_I 變負而陡峭上升至點 B（v_O = −0.3 V）；飽和區：v_O ≈ −0.3 V 並漸近趨於 0 V。"
      }
    },
    {
      "id": "p6.18",
      "kind": "problem",
      "number": "6.18",
      "section": "6.1",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 1,
      "devices": [
        "BJT"
      ],
      "topics": [
        "爾利效應 (Early Effect)",
        "小訊號電壓增益推導",
        "輸出電阻影響"
      ],
      "keywords": "6.18 Early effect small-signal voltage gain VA Av 爾利效應 小訊號電壓增益 推導",
      "enProblem": "<p>In deriving the expression for small-signal voltage gain <span class=\"math\"><i>A</i><sub>v</sub></span> in Eq. (6.21) we neglected the Early effect. Derive this expression including the Early effect by substituting</p><p><span class=\"math\"><i>i</i><sub>C</sub> = <i>I</i><sub>S</sub><i>e</i><sup><span class=\"frac\"><span><i>v</i><sub>BE</sub></span><span><i>V</i><sub>T</sub></span></span></sup>(1 + <span class=\"frac\"><span><i>v</i><sub>CE</sub></span><span><i>V</i><sub>A</sub></span></span>)</span></p><p>in Eq. (6.4) and including the factor <span class=\"math\">(1 + <span class=\"frac\"><span><i>V</i><sub>CE</sub></span><span><i>V</i><sub>A</sub></span></span>)</span> in Eq. (6.11). Show that the gain expression changes to</p><p><span class=\"math\"><i>A</i><sub>v</sub> = <span class=\"frac\"><span>−<i>I</i><sub>C</sub><i>R</i><sub>C</sub>/<i>V</i><sub>T</sub></span><span>1 + <i>I</i><sub>C</sub><i>R</i><sub>C</sub>/(<i>V</i><sub>A</sub> + <i>V</i><sub>CE</sub>)</span></span> = <span class=\"frac\"><span>−(<i>V</i><sub>CC</sub> − <i>V</i><sub>CE</sub>)/<i>V</i><sub>T</sub></span><span>1 + (<i>V</i><sub>CC</sub> − <i>V</i><sub>CE</sub>)/(<i>V</i><sub>A</sub> + <i>V</i><sub>CE</sub>)</span></span></span></p><p>For the case <span class=\"math\"><i>V</i><sub>CC</sub> = 5 V</span> and <span class=\"math\"><i>V</i><sub>CE</sub> = 3 V</span>, what is the gain without and with the Early effect taken into account? Let <span class=\"math\"><i>V</i><sub>A</sub> = 100 V</span>.</p>",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_18_prob.webp",
          "caption": "課本原題 Problem 6.18"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_18_prob.webp",
          "caption": "課本原題 Problem 6.18"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_18_sol.webp",
          "caption": "官方解答手冊 6.18"
        },
        {
          "src": "./assets/electronics-ch6/p6_18_sol_2.webp",
          "caption": "官方解答手冊 6.18（續 2）"
        }
      ],
      "zhTranslation": "在推導式 (6.21) 的小訊號電壓增益 <span class=\"math\"><i>A<sub>v</sub></i></span> 時，我們忽略了爾利效應（Early effect）。試將式 (6.4) 代入：<br><span class=\"math-block\"><i>i<sub>C</sub></i> = <i>I<sub>S</sub></i> <i>e</i><sup><i>v<sub>BE</sub></i>/<i>V<sub>T</sub></i></sup> (1 + <span class=\"frac\"><span><i>v<sub>CE</sub></i></span><span><i>V<sub>A</sub></i></span></span>)</span><br>並在式 (6.11) 中納入因子 <span class=\"math\">(1 + <i>V<sub>CE</sub></i>/<i>V<sub>A</sub></i>)</span>，以推導包含爾利效應的增益表示式。證明增益表示式變為：<br><span class=\"math-block\"><i>A<sub>v</sub></i> = <span class=\"frac\"><span>−<i>I<sub>C</sub></i><i>R<sub>C</sub></i> / <i>V<sub>T</sub></i></span><span>[1 + <span class=\"frac\"><span><i>I<sub>C</sub></i><i>R<sub>C</sub></i></span><span><i>V<sub>A</sub></i> + <i>V<sub>CE</sub></i></span></span>]</span></span> = −<span class=\"frac\"><span>(<i>V<sub>CC</sub></i> − <i>V<sub>CE</sub></i>) / <i>V<sub>T</sub></i></span><span>[1 + <span class=\"frac\"><span><i>V<sub>CC</sub></i> − <i>V<sub>CE</sub></i></span><span><i>V<sub>A</sub></i> + <i>V<sub>CE</sub></i></span></span>]</span></span></span><br>針對 <span class=\"math\"><i>V<sub>CC</sub></i> = 5 V</span> 與 <span class=\"math\"><i>V<sub>CE</sub></i> = 3 V</span> 的情況，分別求出不考慮爾利效應與考慮爾利效應時的電壓增益（設 <span class=\"math\"><i>V<sub>A</sub></i> = 100 V</span>）。",
      "zhHint": "對 <span class=\"math\"><i>v<sub>CE</sub></i> = <i>V<sub>CC</sub></i> − <i>R<sub>C</sub></i><i>i<sub>C</sub></i></span> 兩邊對 <span class=\"math\"><i>v<sub>BE</sub></i></span> 微分，記得 <span class=\"math\"><i>i<sub>C</sub></i></span> 中含有的 <span class=\"math\"><i>v<sub>CE</sub></i></span> 也是 <span class=\"math\"><i>v<sub>BE</sub></i></span> 的函數，需使用乘積法則（Product Rule）。",
      "zhGuide": {
        "concept": "考慮爾利效應後，集極電流 <span class=\"math\"><i>i<sub>C</sub></i></span> 與輸出電壓 <span class=\"math\"><i>v<sub>CE</sub></i></span> 彼此耦合（等價於並聯輸出電阻 <span class=\"math\"><i>r<sub>o</sub></i></span>），對兩者關係式做隱函數微分即可得到略為下降的電壓增益。",
        "steps": [
          {
            "title": "步驟 1：寫出靜態工作點與總量關係式",
            "html": "考慮爾利效應時，總電流與直流工作點電流分別為：<span class=\"math-block\"><i>i<sub>C</sub></i> = <i>I<sub>S</sub></i> <i>e</i><sup><i>v<sub>BE</sub></i>/<i>V<sub>T</sub></i></sup> (1 + <span class=\"frac\"><span><i>v<sub>CE</sub></i></span><span><i>V<sub>A</sub></i></span></span>) , &nbsp; <i>I<sub>C</sub></i> = <i>I<sub>S</sub></i> <i>e</i><sup><i>V<sub>BE</sub></i>/<i>V<sub>T</sub></i></sup> (1 + <span class=\"frac\"><span><i>V<sub>CE</sub></i></span><span><i>V<sub>A</sub></i></span></span>)</span>負載迴路方程式為：<span class=\"math-block\"><i>v<sub>CE</sub></i> = <i>V<sub>CC</sub></i> − <i>R<sub>C</sub></i><i>i<sub>C</sub></i> , &nbsp; <i>V<sub>CE</sub></i> = <i>V<sub>CC</sub></i> − <i>R<sub>C</sub></i><i>I<sub>C</sub></i></span>"
          },
          {
            "title": "步驟 2：對 <span class=\"math\"><i>v<sub>BE</sub></i></span> 微分並於工作點求值",
            "html": "由定義 <span class=\"math\"><i>A<sub>v</sub></i> = <span class=\"frac\"><span>d<i>v<sub>CE</sub></i></span><span>d<i>v<sub>BE</sub></i></span></span>|<sub><i>v<sub>BE</sub></i>=<i>V<sub>BE</sub></i>, <i>v<sub>CE</sub></i>=<i>V<sub>CE</sub></i></sub></span>，利用乘積法則展開：<span class=\"math-block\"><i>A<sub>v</sub></i> = −<i>R<sub>C</sub></i><i>I<sub>S</sub></i> (1 + <span class=\"frac\"><span><i>V<sub>CE</sub></i></span><span><i>V<sub>A</sub></i></span></span>) <i>e</i><sup><i>V<sub>BE</sub></i>/<i>V<sub>T</sub></i></sup> (<span class=\"frac\"><span>1</span><span><i>V<sub>T</sub></i></span></span>) − <i>R<sub>C</sub></i><i>I<sub>S</sub></i> <i>e</i><sup><i>V<sub>BE</sub></i>/<i>V<sub>T</sub></i></sup> (<span class=\"frac\"><span>d<i>v<sub>CE</sub></i></span><span>d<i>v<sub>BE</sub></i></span></span>) (<span class=\"frac\"><span>1</span><span><i>V<sub>A</sub></i></span></span>)</span>將 <span class=\"math\"><i>I<sub>C</sub></i></span> 與 <span class=\"math\"><i>I<sub>S</sub></i> <i>e</i><sup><i>V<sub>BE</sub></i>/<i>V<sub>T</sub></i></sup> = <span class=\"frac\"><span><i>I<sub>C</sub></i></span><span>1 + <i>V<sub>CE</sub></i>/<i>V<sub>A</sub></i></span></span></span> 代入上式：<span class=\"math-block\"><i>A<sub>v</sub></i> = −<span class=\"frac\"><span><i>I<sub>C</sub></i><i>R<sub>C</sub></i></span><span><i>V<sub>T</sub></i></span></span> − <span class=\"frac\"><span><i>I<sub>C</sub></i><i>R<sub>C</sub></i></span><span><i>V<sub>A</sub></i> + <i>V<sub>CE</sub></i></span></span> <i>A<sub>v</sub></i></span>將含 <span class=\"math\"><i>A<sub>v</sub></i></span> 的項移至等號左側並整理，即得：<span class=\"math-block\"><i>A<sub>v</sub></i> = <span class=\"frac\"><span>−<i>I<sub>C</sub></i><i>R<sub>C</sub></i> / <i>V<sub>T</sub></i></span><span>1 + <span class=\"frac\"><span><i>I<sub>C</sub></i><i>R<sub>C</sub></i></span><span><i>V<sub>A</sub></i> + <i>V<sub>CE</sub></i></span></span></span></span></span>再代入 <span class=\"math\"><i>I<sub>C</sub></i><i>R<sub>C</sub></i> = <i>V<sub>CC</sub></i> − <i>V<sub>CE</sub></i></span>，得證：<span class=\"math-block\"><i>A<sub>v</sub></i> = −<span class=\"frac\"><span>(<i>V<sub>CC</sub></i> − <i>V<sub>CE</sub></i>) / <i>V<sub>T</sub></i></span><span>[1 + <span class=\"frac\"><span><i>V<sub>CC</sub></i> − <i>V<sub>CE</sub></i></span><span><i>V<sub>A</sub></i> + <i>V<sub>CE</sub></i></span></span>]</span></span></span>"
          },
          {
            "title": "步驟 3：代入數值比較有無爾利效應的增益",
            "html": "已知 <span class=\"math\"><i>V<sub>CC</sub></i> = 5 V</span>、<span class=\"math\"><i>V<sub>CE</sub></i> = 3 V</span>、<span class=\"math\"><i>V<sub>A</sub></i> = 100 V</span>、<span class=\"math\"><i>V<sub>T</sub></i> = 0.025 V</span>：<br>• 不考慮爾利效應：<span class=\"math-block\"><i>A<sub>v</sub></i> = −<span class=\"frac\"><span>5 − 3</span><span>0.025</span></span> = −80 V/V</span>• 考慮爾利效應：<span class=\"math-block\"><i>A<sub>v</sub></i> = <span class=\"frac\"><span>−80</span><span>1 + <span class=\"frac\"><span>2</span><span>100 + 3</span></span></span></span> = −78.5 V/V</span>"
          }
        ],
        "pitfalls": [
          "微分時常漏掉 <span class=\"math\">(1 + <i>v<sub>CE</sub></i>/<i>V<sub>A</sub></i>)</span> 對 <span class=\"math\"><i>v<sub>BE</sub></i></span> 的連鎖律微分項 <span class=\"math\">(1/<i>V<sub>A</sub></i>)(d<i>v<sub>CE</sub></i>/d<i>v<sub>BE</sub></i>)</span>。",
          "代換 <span class=\"math\"><i>I<sub>S</sub></i> <i>e</i><sup><i>V<sub>BE</sub></i>/<i>V<sub>T</sub></i></sup></span> 時，別忘了它等於 <span class=\"math\"><i>I<sub>C</sub></i> / (1 + <i>V<sub>CE</sub></i>/<i>V<sub>A</sub></i>)</span>，這正是分母出現 <span class=\"math\"><i>V<sub>A</sub></i> + <i>V<sub>CE</sub></i></span> 的原因。"
        ],
        "finalAnswer": "不考慮爾利效應：A_v = −80 V/V；考慮爾利效應：A_v = −78.5 V/V"
      }
    },
    {
      "id": "p6.19",
      "kind": "problem",
      "number": "6.19",
      "section": "6.1",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "小訊號線性近似",
        "指數特性精確計算",
        "線性度誤差比較"
      ],
      "keywords": "6.19 BJT exponential characteristic small-signal approximation gain delta vBE delta vO 指數特性 小訊號近似 電壓增益",
      "enProblem": "<p>When the amplifier circuit of Fig. 6.6 is biased with a certain <span class=\"math\"><i>V</i><sub>BE</sub></span>, the dc voltage at the collector is found to be +1 V. For <span class=\"math\"><i>V</i><sub>CC</sub> = +3 V</span> and <span class=\"math\"><i>R</i><sub>C</sub> = 2 kΩ</span>, find <span class=\"math\"><i>I</i><sub>C</sub></span> and the small-signal voltage gain. For a change <span class=\"math\">Δ<i>v</i><sub>BE</sub> = +5 mV</span>, calculate the resulting <span class=\"math\">Δ<i>v</i><sub>o</sub></span>. Calculate it two ways: by using the transistor exponential characteristic <span class=\"math\">Δ<i>i</i><sub>C</sub></span>, and approximately, using the small-signal voltage gain. Repeat for <span class=\"math\">Δ<i>v</i><sub>BE</sub> = −5 mV</span>. Summarize your results in a table.</p>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_6.webp",
          "caption": "參考課本原圖 Figure 6.6"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_19_prob.webp",
          "caption": "課本原題 Problem 6.19"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_19_prob.webp",
          "caption": "課本原題 Problem 6.19"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_6.webp",
          "caption": "參考課本原圖 Figure 6.6"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_19_sol.webp",
          "caption": "官方解答手冊 6.19"
        },
        {
          "src": "./assets/electronics-ch6/p6_19_sol_2.webp",
          "caption": "官方解答手冊 6.19（續 2）"
        }
      ],
      "zhTranslation": "當圖 6.6 的放大器電路以某一 <span class=\"math\"><i>V<sub>BE</sub></i></span> 偏壓時，測得集極的直流電壓為 <span class=\"math\">+1 V</span>。已知 <span class=\"math\"><i>V<sub>CC</sub></i> = +3 V</span> 且 <span class=\"math\"><i>R<sub>C</sub></i> = 2 kΩ</span>，試求 <span class=\"math\"><i>I<sub>C</sub></i></span> 與小訊號電壓增益。當 <span class=\"math\">Δ<i>v<sub>BE</sub></i> = +5 mV</span> 時，試以兩種方法計算產生的 <span class=\"math\">Δ<i>v<sub>O</sub></i></span>：(1) 使用電晶體的指數特性求 <span class=\"math\">Δ<i>i<sub>C</sub></i></span>；(2) 使用小訊號電壓增益作近似計算。對 <span class=\"math\">Δ<i>v<sub>BE</sub></i> = −5 mV</span> 重複上述計算，並將結果整理成表格。",
      "zhHint": "先由直流集極電壓算出 <span class=\"math\"><i>I<sub>C</sub></i></span> 與 <span class=\"math\"><i>A<sub>v</sub></i></span>；精確法使用 <span class=\"math\"><i>i<sub>C</sub></i> = <i>I<sub>C</sub></i> <i>e</i><sup>Δ<i>v<sub>BE</sub></i>/<i>V<sub>T</sub></i></sup></span> 與 <span class=\"math\">Δ<i>v<sub>O</sub></i> = −Δ<i>i<sub>C</sub></i><i>R<sub>C</sub></i></span>。",
      "zhGuide": {
        "concept": "比較 BJT 大訊號指數特性與小訊號線性近似在 <span class=\"math\">Δ<i>v<sub>BE</sub></i> = ±5 mV</span> 下的誤差：由於指數函數呈上凹特性，正半週線性近似會低估輸出擺幅，負半週則會高估輸出擺幅。",
        "steps": [
          {
            "title": "步驟 1：求直流工作點電流 <span class=\"math\"><i>I<sub>C</sub></i></span> 與小訊號電壓增益 <span class=\"math\"><i>A<sub>v</sub></i></span>",
            "html": "由集極直流電壓 <span class=\"math\"><i>V<sub>CE</sub></i> = +1 V</span> 可得：<span class=\"math-block\"><i>I<sub>C</sub></i> = <span class=\"frac\"><span><i>V<sub>CC</sub></i> − <i>V<sub>CE</sub></i></span><span><i>R<sub>C</sub></i></span></span> = <span class=\"frac\"><span>3 − 1</span><span>2 kΩ</span></span> = 1 mA</span>小訊號電壓增益為：<span class=\"math-block\"><i>A<sub>v</sub></i> = −<span class=\"frac\"><span><i>V<sub>CC</sub></i> − <i>V<sub>CE</sub></i></span><span><i>V<sub>T</sub></i></span></span> = −<span class=\"frac\"><span>2</span><span>0.025</span></span> = −80 V/V</span>"
          },
          {
            "title": "步驟 2：計算 <span class=\"math\">Δ<i>v<sub>BE</sub></i> = +5 mV</span> 時的兩種 <span class=\"math\">Δ<i>v<sub>O</sub></i></span>",
            "html": "• 小訊號近似法：<span class=\"math-block\">Δ<i>v<sub>O</sub></i> = <i>A<sub>v</sub></i> × Δ<i>v<sub>BE</sub></i> = −80 × 5 mV = −0.4 V = −400 mV</span>• 指數特性精確法：<span class=\"math-block\"><i>i<sub>C</sub></i> = <i>I<sub>C</sub></i> <i>e</i><sup>Δ<i>v<sub>BE</sub></i>/<i>V<sub>T</sub></i></sup> = 1 × <i>e</i><sup>5/25</sup> = 1.22 mA</span><span class=\"math-block\">Δ<i>i<sub>C</sub></i> = 1.22 − 1 = +0.22 mA , &nbsp; Δ<i>v<sub>O</sub></i> = −Δ<i>i<sub>C</sub></i><i>R<sub>C</sub></i> = −0.22 × 2 = −0.44 V = −440 mV</span>"
          },
          {
            "title": "步驟 3：計算 <span class=\"math\">Δ<i>v<sub>BE</sub></i> = −5 mV</span> 時的兩種 <span class=\"math\">Δ<i>v<sub>O</sub></i></span> 與結果彙整表",
            "html": "• 小訊號近似法：<span class=\"math-block\">Δ<i>v<sub>O</sub></i> = −80 × (−5 mV) = +0.4 V = +400 mV</span>• 指數特性精確法：<span class=\"math-block\"><i>i<sub>C</sub></i> = 1 × <i>e</i><sup>−5/25</sup> = 0.82 mA</span><span class=\"math-block\">Δ<i>i<sub>C</sub></i> = 0.82 − 1 = −0.18 mA , &nbsp; Δ<i>v<sub>O</sub></i> = −(−0.18) × 2 = +0.36 V = +360 mV</span><div class=\"formula-table-wrap\"><table class=\"formula-table\"><thead><tr><th>Δ<i>v<sub>BE</sub></i></th><th>Δ<i>v<sub>O</sub></i> (exp)</th><th>Δ<i>v<sub>O</sub></i> (linear)</th></tr></thead><tbody><tr><td>+5 mV</td><td>−440 mV</td><td>−400 mV</td></tr><tr><td>−5 mV</td><td>+360 mV</td><td>+400 mV</td></tr></tbody></table></div>小訊號近似對於正的 <span class=\"math\">Δ<i>v<sub>BE</sub></i></span> 會低估 <span class=\"math\">|Δ<i>v<sub>O</sub></i>|</span> 約 <span class=\"math\">10%</span>，對於負的 <span class=\"math\">Δ<i>v<sub>BE</sub></i></span> 則會高估 <span class=\"math\">|Δ<i>v<sub>O</sub></i>|</span> 約 <span class=\"math\">10%</span>。"
          }
        ],
        "pitfalls": [
          "計算 <span class=\"math\">Δ<i>v<sub>O</sub></i></span> 時勿忘負號：<span class=\"math\">Δ<i>v<sub>O</sub></i> = −Δ<i>i<sub>C</sub></i><i>R<sub>C</sub></i></span>，電流增加時輸出電壓下降。",
          "題目要求最後整理成表格，作答時應清楚對照指數法與線性法的結果差異。"
        ],
        "finalAnswer": "I_C = 1 mA，A_v = −80 V/V；Δv_BE = +5 mV 時 Δv_O(exp) = −440 mV、Δv_O(linear) = −400 mV；Δv_BE = −5 mV 時 Δv_O(exp) = +360 mV、Δv_O(linear) = +400 mV"
      }
    },
    {
      "id": "p6.20",
      "kind": "problem",
      "number": "6.20",
      "section": "6.1",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "BJT 轉導 gm",
        "小訊號增益關係"
      ],
      "keywords": "6.20 BJT transconductance gm small-signal voltage gain IC VT 轉導 小訊號增益",
      "enProblem": "<p>The essence of transistor operation is that a change in <span class=\"math\"><i>v</i><sub>BE</sub></span>, <span class=\"math\">Δ<i>v</i><sub>BE</sub></span>, produces a change in <span class=\"math\"><i>i</i><sub>C</sub></span>, <span class=\"math\">Δ<i>i</i><sub>C</sub></span>. By keeping <span class=\"math\">Δ<i>v</i><sub>BE</sub></span> small, <span class=\"math\">Δ<i>i</i><sub>C</sub></span> is approximately linearly related to <span class=\"math\">Δ<i>v</i><sub>BE</sub></span>: <span class=\"math\">Δ<i>i</i><sub>C</sub> = <i>g</i><sub>m</sub>Δ<i>v</i><sub>BE</sub></span>, where <span class=\"math\"><i>g</i><sub>m</sub></span> is known as the transistor transconductance. By passing <span class=\"math\">Δ<i>i</i><sub>C</sub></span> through <span class=\"math\"><i>R</i><sub>C</sub></span>, an output voltage signal <span class=\"math\">Δ<i>v</i><sub>o</sub></span> is obtained. Use the expression for the small-signal voltage gain in Eq. (6.20) to derive an expression for <span class=\"math\"><i>g</i><sub>m</sub></span>. Find the value of <span class=\"math\"><i>g</i><sub>m</sub></span> for a transistor biased at <span class=\"math\"><i>I</i><sub>C</sub> = 0.5 mA</span>.</p>",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_20_prob.webp",
          "caption": "課本原題 Problem 6.20"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_20_prob.webp",
          "caption": "課本原題 Problem 6.20"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_20_sol.webp",
          "caption": "官方解答手冊 6.20"
        }
      ],
      "zhTranslation": "電晶體運作的本質在於 <span class=\"math\"><i>v<sub>BE</sub></i></span> 的變化量 <span class=\"math\">Δ<i>v<sub>BE</sub></i></span> 會產生 <span class=\"math\"><i>i<sub>C</sub></i></span> 的變化量 <span class=\"math\">Δ<i>i<sub>C</sub></i></span>。只要保持 <span class=\"math\">Δ<i>v<sub>BE</sub></i></span> 夠小，<span class=\"math\">Δ<i>i<sub>C</sub></i></span> 便近似線性正比於 <span class=\"math\">Δ<i>v<sub>BE</sub></i></span>，即 <span class=\"math\">Δ<i>i<sub>C</sub></i> = <i>g<sub>m</sub></i>Δ<i>v<sub>BE</sub></i></span>，其中 <span class=\"math\"><i>g<sub>m</sub></i></span> 稱為電晶體的轉導（transconductance）。讓 <span class=\"math\">Δ<i>i<sub>C</sub></i></span> 流經 <span class=\"math\"><i>R<sub>C</sub></i></span>，即可得到輸出電壓訊號 <span class=\"math\">Δ<i>v<sub>O</sub></i></span>。試利用式 (6.20) 的小訊號電壓增益表示式推導 <span class=\"math\"><i>g<sub>m</sub></i></span> 的表示式，並求出偏壓在 <span class=\"math\"><i>I<sub>C</sub></i> = 0.5 mA</span> 時的 <span class=\"math\"><i>g<sub>m</sub></i></span> 值。",
      "zhHint": "將式 (6.20) 的 <span class=\"math\"><i>A<sub>v</sub></i> = −(<i>I<sub>C</sub></i>/<i>V<sub>T</sub></i>)<i>R<sub>C</sub></i></span> 與定義式 <span class=\"math\"><i>A<sub>v</sub></i> ≡ Δ<i>v<sub>O</sub></i>/Δ<i>v<sub>BE</sub></i> = −<i>g<sub>m</sub></i><i>R<sub>C</sub></i></span> 比較係數即可。",
      "zhGuide": {
        "concept": "BJT 的小訊號轉導 <span class=\"math\"><i>g<sub>m</sub></i></span> 正比於靜態集極電流 <span class=\"math\"><i>I<sub>C</sub></i></span>，與熱電壓 <span class=\"math\"><i>V<sub>T</sub></i></span> 成反比。",
        "steps": [
          {
            "title": "步驟 1：推導轉導 <span class=\"math\"><i>g<sub>m</sub></i></span> 表示式",
            "html": "由課本式 (6.20)，共射極放大器的小訊號電壓增益為：<span class=\"math-block\"><i>A<sub>v</sub></i> = −(<span class=\"frac\"><span><i>I<sub>C</sub></i></span><span><i>V<sub>T</sub></i></span></span>)<i>R<sub>C</sub></i></span>另一方面，依題意將 <span class=\"math\">Δ<i>i<sub>C</sub></i> = <i>g<sub>m</sub></i>Δ<i>v<sub>BE</sub></i></span> 代入 <span class=\"math\">Δ<i>v<sub>O</sub></i> = −Δ<i>i<sub>C</sub></i><i>R<sub>C</sub></i></span>，得：<span class=\"math-block\"><i>A<sub>v</sub></i> ≡ <span class=\"frac\"><span>Δ<i>v<sub>O</sub></i></span><span>Δ<i>v<sub>BE</sub></i></span></span> = <span class=\"frac\"><span>−Δ<i>i<sub>C</sub></i><i>R<sub>C</sub></i></span><span>Δ<i>v<sub>BE</sub></i></span></span> = −<i>g<sub>m</sub></i><i>R<sub>C</sub></i></span>比較兩式即可得出：<span class=\"math-block\"><i>g<sub>m</sub></i> = <span class=\"frac\"><span><i>I<sub>C</sub></i></span><span><i>V<sub>T</sub></i></span></span></span>"
          },
          {
            "title": "步驟 2：計算 <span class=\"math\"><i>I<sub>C</sub></i> = 0.5 mA</span> 時的 <span class=\"math\"><i>g<sub>m</sub></i></span>",
            "html": "室溫下熱電壓 <span class=\"math\"><i>V<sub>T</sub></i> = 0.025 V</span>，代入得：<span class=\"math-block\"><i>g<sub>m</sub></i> = <span class=\"frac\"><span>0.5 mA</span><span>0.025 V</span></span> = 20 mA/V</span>"
          }
        ],
        "pitfalls": [
          "單位換算注意：<span class=\"math\">mA / V = mS</span>（毫西門子），計算時電流用 <span class=\"math\">mA</span> 搭配電壓 <span class=\"math\">0.025 V</span>，所得結果直接為 <span class=\"math\">mA/V</span>。"
        ],
        "finalAnswer": "g_m = I_C / V_T；當 I_C = 0.5 mA 時，g_m = 20 mA/V"
      }
    },
    {
      "id": "p6.21",
      "kind": "problem",
      "number": "6.21",
      "section": "6.1",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "BJT 圖解法分析",
        "負載線 (Load Line)",
        "直流偏壓設計"
      ],
      "keywords": "6.21 graphical analysis load line iC vCE beta swing VBB 圖解法 負載線 峰對峰值 偏壓設計",
      "enProblem": "<p>The purpose of this problem is to illustrate the application of graphical analysis to the circuit shown in Fig. P6.21. Sketch <span class=\"math\"><i>i</i><sub>C</sub>−<i>v</i><sub>CE</sub></span> characteristic curves for the BJT for <span class=\"math\"><i>i</i><sub>B</sub> = 10 μA, 20 μA, 30 μA, and 40 μA</span>. Assume the lines to be horizontal (i.e., neglect the Early effect), and let <span class=\"math\">β = 100</span>. For <span class=\"math\"><i>V</i><sub>CC</sub> = 5 V</span> and <span class=\"math\"><i>R</i><sub>C</sub> = 1 kΩ</span>, sketch the load line. What peak-to-peak collector voltage swing will result for <span class=\"math\"><i>i</i><sub>B</sub></span> varying over the range 10 μA to 40 μA? If the BJT is biased at <span class=\"math\"><i>V</i><sub>CE</sub> = <span class=\"frac\"><span>1</span><span>2</span></span><i>V</i><sub>CC</sub></span>, find the value of <span class=\"math\"><i>I</i><sub>C</sub></span> and <span class=\"math\"><i>I</i><sub>B</sub></span>. If at this current <span class=\"math\"><i>V</i><sub>BE</sub> = 0.7 V</span> and <span class=\"math\"><i>R</i><sub>B</sub> = 100 kΩ</span>, find the required value of <span class=\"math\"><i>V</i><sub>BB</sub></span>.</p>",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_21_prob.webp",
          "caption": "課本原題 Problem 6.21"
        },
        {
          "src": "./assets/electronics-ch6/p6_21_prob_2.webp",
          "caption": "課本原題 Problem 6.21（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_21_prob_3.webp",
          "caption": "課本原題 Problem 6.21（續 3）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_21_prob.webp",
          "caption": "課本原題 Problem 6.21"
        },
        {
          "src": "./assets/electronics-ch6/p6_21_prob_2.webp",
          "caption": "課本原題 Problem 6.21（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_21_prob_3.webp",
          "caption": "課本原題 Problem 6.21（續 3）"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_21_sol.webp",
          "caption": "官方解答手冊 6.21"
        }
      ],
      "zhTranslation": "本題旨在說明如何對圖 P6.21 所示電路應用圖解法分析（graphical analysis）。試繪出該 BJT 在 <span class=\"math\"><i>i<sub>B</sub></i> = 10 μA, 20 μA, 30 μA, 40 μA</span> 時的 <span class=\"math\"><i>i<sub>C</sub></i>–<i>v<sub>CE</sub></i></span> 特性曲線，假設曲線為水平線（亦即忽略爾利效應），且令 <span class=\"math\"><i>β</i> = 100</span>。對於 <span class=\"math\"><i>V<sub>CC</sub></i> = 5 V</span> 與 <span class=\"math\"><i>R<sub>C</sub></i> = 1 kΩ</span>，試繪出負載線。當 <span class=\"math\"><i>i<sub>B</sub></i></span> 在 <span class=\"math\">10 μA</span> 至 <span class=\"math\">40 μA</span> 之間變化時，會產生多大的集極電壓峰對峰值擺幅？若該 BJT 偏壓於 <span class=\"math\"><i>V<sub>CE</sub></i> = <span class=\"frac\"><span>1</span><span>2</span></span><i>V<sub>CC</sub></i></span>，試求 <span class=\"math\"><i>I<sub>C</sub></i></span> 與 <span class=\"math\"><i>I<sub>B</sub></i></span> 的值。若在此電流下 <span class=\"math\"><i>V<sub>BE</sub></i> = 0.7 V</span> 且 <span class=\"math\"><i>R<sub>B</sub></i> = 100 kΩ</span>，試求所需的 <span class=\"math\"><i>V<sub>BB</sub></i></span> 值。",
      "zhHint": "先用 <span class=\"math\"><i>i<sub>C</sub></i> = <i>βi<sub>B</sub></i></span> 畫出水平特性線，再由 <span class=\"math\"><i>i<sub>C</sub></i> = (<i>V<sub>CC</sub></i> − <i>v<sub>CE</sub></i>)/<i>R<sub>C</sub></i></span> 找出負載線兩軸截點 <span class=\"math\">(5 V, 0)</span> 與 <span class=\"math\">(0, 5 mA)</span>。",
      "zhGuide": {
        "concept": "忽略爾利效應時，BJT 特性曲線在主動區為水平線 <span class=\"math\"><i>i<sub>C</sub></i> = <i>βi<sub>B</sub></i></span>；將其與集極負載線交會，即可直接讀出各輸入電流對應的輸出電壓與直流工作點。",
        "steps": [
          {
            "title": "步驟 1：繪製 <span class=\"math\"><i>i<sub>C</sub></i>–<i>v<sub>CE</sub></i></span> 特性曲線與負載線",
            "html": "因忽略爾利效應且 <span class=\"math\"><i>β</i> = 100</span>，各基極電流對應的水平集極電流為：<span class=\"math-block\"><i>i<sub>B</sub></i> = 10, 20, 30, 40 μA ⇒ <i>i<sub>C</sub></i> = <i>βi<sub>B</sub></i> = 1, 2, 3, 4 mA</span>負載線方程式為 <span class=\"math\"><i>i<sub>C</sub></i> = <span class=\"frac\"><span>5 − <i>v<sub>CE</sub></i></span><span>1 kΩ</span></span> = 5 − <i>v<sub>CE</sub></i> (mA)</span>，連接縱軸截點 <span class=\"math\">(<i>v<sub>CE</sub></i> = 0, <i>i<sub>C</sub></i> = 5 mA)</span> 與橫軸截點 <span class=\"math\">(<i>v<sub>CE</sub></i> = 5 V, <i>i<sub>C</sub></i> = 0)</span>。"
          },
          {
            "title": "步驟 2：求 <span class=\"math\"><i>i<sub>B</sub></i> = 10 μA ~ 40 μA</span> 的集極電壓峰對峰值擺幅",
            "html": "• 當 <span class=\"math\"><i>i<sub>B</sub></i> = 10 μA</span> 時，<span class=\"math\"><i>i<sub>C</sub></i> = 1 mA</span>，在負載線上 <span class=\"math\"><i>v<sub>CE</sub></i> = 5 − 1 = 4 V</span>。<br>• 當 <span class=\"math\"><i>i<sub>B</sub></i> = 40 μA</span> 時，<span class=\"math\"><i>i<sub>C</sub></i> = 4 mA</span>，在負載線上 <span class=\"math\"><i>v<sub>CE</sub></i> = 5 − 4 = 1 V</span>。<br>因此集極電壓峰對峰值擺幅為：<span class=\"math-block\">Peak-to-peak <i>v<sub>C</sub></i> swing = 4 − 1 = 3 V</span>"
          },
          {
            "title": "步驟 3：求 <span class=\"math\"><i>V<sub>CE</sub></i> = <span class=\"frac\"><span>1</span><span>2</span></span><i>V<sub>CC</sub></i></span> 時的工作點與所需 <span class=\"math\"><i>V<sub>BB</sub></i></span>",
            "html": "當工作點 Q 設於 <span class=\"math\"><i>V<sub>CE</sub></i> = <i>V<sub>CC</sub></i>/2 = 2.5 V</span> 時：<span class=\"math-block\"><i>I<sub>C</sub></i> = <span class=\"frac\"><span>5 − 2.5</span><span>1 kΩ</span></span> = 2.5 mA , &nbsp; <i>I<sub>B</sub></i> = <span class=\"frac\"><span><i>I<sub>C</sub></i></span><span><i>β</i></span></span> = <span class=\"frac\"><span>2.5 mA</span><span>100</span></span> = 25 μA</span>由基極迴路 <span class=\"math\"><i>I<sub>B</sub></i> = <span class=\"frac\"><span><i>V<sub>BB</sub></i> − 0.7</span><span><i>R<sub>B</sub></i></span></span> = 25 μA</span>，可得：<span class=\"math-block\"><i>V<sub>BB</sub></i> = <i>I<sub>B</sub></i><i>R<sub>B</sub></i> + 0.7 = (25 μA)(100 kΩ) + 0.7 = 2.5 + 0.7 = 3.2 V</span>"
          }
        ],
        "pitfalls": [
          "峰對峰值（peak-to-peak）擺幅是最大值減最小值（<span class=\"math\">4 − 1 = 3 V</span>），而非峰值振幅（<span class=\"math\">1.5 V</span>）。",
          "計算 <span class=\"math\"><i>I<sub>B</sub></i><i>R<sub>B</sub></i></span> 時注意單位：<span class=\"math\">25 μA × 100 kΩ = 2.5 V</span>。"
        ],
        "finalAnswer": "峰對峰值 v_C 擺幅 = 3 V；V_CE = 2.5 V 時 I_C = 2.5 mA、I_B = 25 μA；V_BB = 3.2 V"
      }
    },
    {
      "id": "p6.22",
      "kind": "problem",
      "number": "6.22",
      "section": "6.1",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 2,
      "devices": [
        "BJT"
      ],
      "topics": [
        "BJT 圖解法與爾利效應",
        "負載線聯立求解",
        "非線性失真分析"
      ],
      "keywords": "6.22 BJT iC vCE Early effect load line Q point signal components 圖解法 爾利效應 負載線 訊號分量",
      "enProblem": "<p>Sketch the <span class=\"math\"><i>i</i><sub>C</sub>−<i>v</i><sub>CE</sub></span> characteristics for an <i>npn</i> transistor having <span class=\"math\">β = 100</span> and <span class=\"math\"><i>V</i><sub>A</sub> = 100 V</span>. Sketch characteristic curves for <span class=\"math\"><i>i</i><sub>B</sub> = 20 μA, 50 μA, 80 μA, and 100 μA</span>. For the purpose of this sketch, assume that <span class=\"math\"><i>i</i><sub>C</sub> = β<i>i</i><sub>B</sub></span> at <span class=\"math\"><i>v</i><sub>CE</sub> = 0</span>. Also, sketch the load line obtained for <span class=\"math\"><i>V</i><sub>CC</sub> = 10 V</span> and <span class=\"math\"><i>R</i><sub>C</sub> = 1 kΩ</span>. If the dc bias current into the base is 50 μA, write the equation for the corresponding <span class=\"math\"><i>i</i><sub>C</sub>−<i>v</i><sub>CE</sub></span> curve. Also, write the equation for the load line, and solve the two equations to obtain <span class=\"math\"><i>V</i><sub>CE</sub></span> and <span class=\"math\"><i>I</i><sub>C</sub></span>. If the input signal causes a sinusoidal signal of 30-μA peak amplitude to be superimposed on <span class=\"math\"><i>i</i><sub>B</sub></span>, find the corresponding signal components of <span class=\"math\"><i>i</i><sub>C</sub></span> and <span class=\"math\"><i>v</i><sub>CE</sub></span>.</p>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_22.webp",
          "caption": "原題電路圖 Figure P6.22"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_22_prob.webp",
          "caption": "課本原題 Problem 6.22"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_22_prob.webp",
          "caption": "課本原題 Problem 6.22"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_22.webp",
          "caption": "原題電路圖 Figure P6.22"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_22_sol.webp",
          "caption": "官方解答手冊 6.22"
        },
        {
          "src": "./assets/electronics-ch6/p6_22_sol_2.webp",
          "caption": "官方解答手冊 6.22（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_22_sol_3.webp",
          "caption": "官方解答手冊 6.22（續 3）"
        }
      ],
      "zhTranslation": "試繪出一個具 <span class=\"math\"><i>β</i> = 100</span> 與 <span class=\"math\"><i>V<sub>A</sub></i> = 100 V</span> 的 npn 電晶體之 <span class=\"math\"><i>i<sub>C</sub></i>–<i>v<sub>CE</sub></i></span> 特性曲線，分別對應 <span class=\"math\"><i>i<sub>B</sub></i> = 20 μA, 50 μA, 80 μA, 100 μA</span>。繪圖時假設在 <span class=\"math\"><i>v<sub>CE</sub></i> = 0</span> 時 <span class=\"math\"><i>i<sub>C</sub></i> = <i>βi<sub>B</sub></i></span>。另繪出 <span class=\"math\"><i>V<sub>CC</sub></i> = 10 V</span> 與 <span class=\"math\"><i>R<sub>C</sub></i> = 1 kΩ</span> 所得的負載線。若進入基極的直流偏壓電流為 <span class=\"math\">50 μA</span>，試寫出對應 <span class=\"math\"><i>i<sub>C</sub></i>–<i>v<sub>CE</sub></i></span> 曲線的方程式，亦寫出負載線方程式，並聯立求解兩式以求得 <span class=\"math\"><i>V<sub>CE</sub></i></span> 與 <span class=\"math\"><i>I<sub>C</sub></i></span>。若輸入訊號在 <span class=\"math\"><i>I<sub>B</sub></i></span> 上疊加了一個峰值振幅為 <span class=\"math\">30 μA</span> 的弦波訊號，試求 <span class=\"math\"><i>i<sub>C</sub></i></span> 與 <span class=\"math\"><i>v<sub>CE</sub></i></span> 對應的訊號分量。",
      "zhHint": "含爾利效應時特性曲線可寫為 <span class=\"math\"><i>i<sub>C</sub></i> = <i>βi<sub>B</sub></i>(1 + <i>v<sub>CE</sub></i>/<i>V<sub>A</sub></i>)</span>；將工作點與極值（<span class=\"math\"><i>i<sub>B</sub></i> = 80 μA</span> 與 <span class=\"math\">20 μA</span>）分別與負載線 <span class=\"math\"><i>i<sub>C</sub></i> = 10 − <i>v<sub>CE</sub></i></span> 聯立即可。",
      "zhGuide": {
        "concept": "考慮有限的爾利電壓 <span class=\"math\"><i>V<sub>A</sub></i></span> 後，主動區特性線不再水平，而是向左延伸匯聚於 <span class=\"math\"><i>v<sub>CE</sub></i> = −<i>V<sub>A</sub></i></span>；透過聯立求解直線交點，可精確求得靜態點 Q 與弦波正負峰值。",
        "steps": [
          {
            "title": "步驟 1：寫出 <span class=\"math\"><i>I<sub>B</sub></i> = 50 μA</span> 特性線與負載線方程式並求 Q 點",
            "html": "於 <span class=\"math\"><i>v<sub>CE</sub></i> = 0</span> 時，<span class=\"math\"><i>i<sub>C</sub></i> = <i>βi<sub>B</sub></i> = 100 × 50 μA = 5 mA</span>。故對應 <span class=\"math\"><i>i<sub>B</sub></i> = 50 μA</span> 的曲線 <span class=\"math\"><i>L</i><sub>1</sub></span> 方程式為：<span class=\"math-block\"><i>i<sub>C</sub></i> = 5(1 + <span class=\"frac\"><span><i>v<sub>CE</sub></i></span><span>100</span></span>) = 5 + 0.05<i>v<sub>CE</sub></i> &nbsp; (mA)</span>負載線方程式為：<span class=\"math-block\"><i>i<sub>C</sub></i> = <span class=\"frac\"><span><i>V<sub>CC</sub></i> − <i>v<sub>CE</sub></i></span><span><i>R<sub>C</sub></i></span></span> = 10 − <i>v<sub>CE</sub></i> &nbsp; (mA)</span>聯立求解 <span class=\"math\">10 − <i>V<sub>CE</sub></i> = 5 + 0.05<i>V<sub>CE</sub></i></span>，得靜態工作點 Q：<span class=\"math-block\"><i>V<sub>CE</sub></i> = <span class=\"frac\"><span>5</span><span>1.05</span></span> = 4.76 V , &nbsp; <i>I<sub>C</sub></i> = 10 − 4.76 = 5.24 mA</span>"
          },
          {
            "title": "步驟 2：求輸入 <span class=\"math\">±30 μA</span> 弦波疊加後之端點 M 與 N",
            "html": "基極電流在 <span class=\"math\">50 + 30 = 80 μA</span>（點 M）與 <span class=\"math\">50 − 30 = 20 μA</span>（點 N）之間擺動：<br>• 點 M（<span class=\"math\"><i>i<sub>B</sub></i> = 80 μA</span>）：解 <span class=\"math\"><i>i<sub>C</sub></i> = 8 + 0.08<i>v<sub>CE</sub></i></span> 與 <span class=\"math\"><i>i<sub>C</sub></i> = 10 − <i>v<sub>CE</sub></i></span>，得：<span class=\"math-block\"><i>v<sub>CE</sub></i>|<sub>M</sub> = 1.85 V , &nbsp; <i>i<sub>C</sub></i>|<sub>M</sub> = 8.15 mA</span>• 點 N（<span class=\"math\"><i>i<sub>B</sub></i> = 20 μA</span>）：解 <span class=\"math\"><i>i<sub>C</sub></i> = 2 + 0.02<i>v<sub>CE</sub></i></span> 與 <span class=\"math\"><i>i<sub>C</sub></i> = 10 − <i>v<sub>CE</sub></i></span>，得：<span class=\"math-block\"><i>v<sub>CE</sub></i>|<sub>N</sub> = 7.84 V , &nbsp; <i>i<sub>C</sub></i>|<sub>N</sub> = 2.16 mA</span>"
          },
          {
            "title": "步驟 3：求出 <span class=\"math\"><i>i<sub>c</sub></i></span> 與 <span class=\"math\"><i>v<sub>ce</sub></i></span> 訊號分量",
            "html": "相對於工作點 Q（<span class=\"math\"><i>I<sub>C</sub></i> = 5.24 mA, <i>V<sub>CE</sub></i> = 4.76 V</span>）：<br>• 集極電流訊號分量 <span class=\"math\"><i>i<sub>c</sub></i></span>：正半週峰值 <span class=\"math\">8.15 − 5.24 = +2.91 mA</span>，負半週峰值 <span class=\"math\">2.16 − 5.24 = −3.08 mA</span>（峰對峰值 <span class=\"math\">5.99 mA</span>）。<br>• 集射電壓訊號分量 <span class=\"math\"><i>v<sub>ce</sub></i></span>：正半週峰值 <span class=\"math\">7.84 − 4.76 = +3.08 V</span>，負半週峰值 <span class=\"math\">1.85 − 4.76 = −2.91 V</span>（峰對峰值 <span class=\"math\">5.99 V</span>）。"
          }
        ],
        "pitfalls": [
          "因各條 <span class=\"math\"><i>i<sub>C</sub></i>–<i>v<sub>CE</sub></i></span> 特性線斜率隨 <span class=\"math\"><i>i<sub>B</sub></i></span> 增加而變陡（<span class=\"math\"><i>βi<sub>B</sub></i>/<i>V<sub>A</sub></i></span> 變大），所以正負半週擺幅並不完全對稱（<span class=\"math\">2.91</span> vs <span class=\"math\">3.08</span>）。",
          "注意訊號相位的反相關係：<span class=\"math\"><i>i<sub>B</sub></i></span> 達最大 <span class=\"math\">80 μA</span> 時，<span class=\"math\"><i>i<sub>C</sub></i></span> 達最大但 <span class=\"math\"><i>v<sub>CE</sub></i></span> 達最小。"
        ],
        "finalAnswer": "特性線：i_C = 5 + 0.05 v_CE (mA)；負載線：i_C = 10 − v_CE (mA)；Q 點：V_CE = 4.76 V, I_C = 5.24 mA；訊號分量：i_c 介於 +2.91 mA 與 −3.08 mA（峰對峰 5.99 mA），v_ce 介於 +3.08 V 與 −2.91 V（峰對峰 5.99 V）"
      }
    },
    {
      "id": "p6.23",
      "kind": "problem",
      "number": "6.23",
      "section": "6.2",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "MOSFET 小訊號模型",
        "轉導與電壓增益",
        "二次諧波失真 (HD2)"
      ],
      "keywords": "6.23 MOSFET small-signal gm voltage gain vds second-harmonic distortion 轉導 電壓增益 二次諧波失真",
      "enProblem": "<p>For the amplifier in Fig. 6.10, let <span class=\"math\"><i>V</i><sub>DD</sub> = 2 V</span>, <span class=\"math\"><i>R</i><sub>D</sub> = 15 kΩ</span>, <span class=\"math\"><i>V</i><sub>t</sub> = 0.5 V</span>, <span class=\"math\"><i>k</i>′<sub>n</sub> = 0.4 mA/V<sup>2</sup></span>, <span class=\"math\"><i>W</i>/<i>L</i> = 12.5</span>, <span class=\"math\"><i>V</i><sub>GS</sub> = 0.7 V</span>, and <span class=\"math\">λ = 0</span>.</p><div class=\"en-subparts\"><div><b>(a)</b> Find the dc current <span class=\"math\"><i>I</i><sub>D</sub></span> and the dc voltage <span class=\"math\"><i>V</i><sub>DS</sub></span>.</div><div><b>(b)</b> Find <span class=\"math\"><i>g</i><sub>m</sub></span>.</div><div><b>(c)</b> Find the voltage gain.</div><div><b>(d)</b> If <span class=\"math\"><i>v</i><sub>gs</sub> = 0.015 sin ω<i>t</i></span> volts, find <span class=\"math\"><i>v</i><sub>ds</sub></span> assuming that the small-signal approximation holds. What are the minimum and maximum values of <span class=\"math\"><i>v</i><sub>DS</sub></span>?</div><div><b>(e)</b> Use Eq. (6.28) to determine the various components of <span class=\"math\"><i>i</i><sub>D</sub></span>. Using the identity <span class=\"math\">sin<sup>2</sup> ω<i>t</i> = <span class=\"frac\"><span>1</span><span>2</span></span> − <span class=\"frac\"><span>1</span><span>2</span></span> cos 2ω<i>t</i></span>, determine the second-harmonic distortion defined as the ratio of the component of <span class=\"math\"><i>i</i><sub>D</sub></span> of frequency 2ω to the component of <span class=\"math\"><i>i</i><sub>D</sub></span> of frequency ω, multiplied by 100.</div></div>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_10.webp",
          "caption": "參考課本原圖 Figure 6.10"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_23_prob.webp",
          "caption": "課本原題 Problem 6.23"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_23_prob.webp",
          "caption": "課本原題 Problem 6.23"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_10.webp",
          "caption": "參考課本原圖 Figure 6.10"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_23_sol.webp",
          "caption": "官方解答手冊 6.23"
        },
        {
          "src": "./assets/electronics-ch6/p6_23_sol_2.webp",
          "caption": "官方解答手冊 6.23（續 2）"
        }
      ],
      "zhTranslation": "對於圖 6.10 中的放大器，設 <span class=\"math\"><i>V<sub>DD</sub></i> = 2 V</span>、<span class=\"math\"><i>R<sub>D</sub></i> = 15 kΩ</span>、<span class=\"math\"><i>V<sub>t</sub></i> = 0.5 V</span>、<span class=\"math\"><i>k'<sub>n</sub></i> = 0.4 mA/V<sup>2</sup></span>、<span class=\"math\"><i>W</i>/<i>L</i> = 12.5</span>、<span class=\"math\"><i>V<sub>GS</sub></i> = 0.7 V</span> 且 <span class=\"math\"><i>λ</i> = 0</span>。<br>(a) 求直流電流 <span class=\"math\"><i>I<sub>D</sub></i></span> 與直流電壓 <span class=\"math\"><i>V<sub>DS</sub></i></span>。<br>(b) 求 <span class=\"math\"><i>g<sub>m</sub></i></span>。<br>(c) 求電壓增益。<br>(d) 若 <span class=\"math\"><i>v<sub>gs</sub></i> = 0.015 sin <i>ωt</i> V</span>，假設小訊號近似成立，試求 <span class=\"math\"><i>v<sub>ds</sub></i></span>，並求 <span class=\"math\"><i>v<sub>DS</sub></i></span> 的最小值與最大值。<br>(e) 利用式 (6.28) 決定 <span class=\"math\"><i>i<sub>D</sub></i></span> 的各個成分。利用三角恆等式 <span class=\"math\">sin<sup>2</sup> <i>ωt</i> = <span class=\"frac\"><span>1</span><span>2</span></span> − <span class=\"frac\"><span>1</span><span>2</span></span> cos 2<i>ωt</i></span>，求二次諧波失真（定義為 <span class=\"math\"><i>i<sub>D</sub></i></span> 中頻率為 <span class=\"math\">2<i>ω</i></span> 的成分振幅與頻率為 <span class=\"math\"><i>ω</i></span> 的成分振幅之比乘以 <span class=\"math\">100</span>）。",
      "zhHint": "先確認 <span class=\"math\"><i>V<sub>OV</sub></i> = <i>V<sub>GS</sub></i> − <i>V<sub>t</sub></i></span> 與飽和區條件 <span class=\"math\"><i>V<sub>DS</sub></i> ≥ <i>V<sub>OV</sub></i></span>；(e) 小題將 <span class=\"math\"><i>i<sub>D</sub></i> = <i>I<sub>D</sub></i> + <i>k<sub>n</sub></i><i>V<sub>OV</sub></i><i>v<sub>gs</sub></i> + <span class=\"frac\"><span>1</span><span>2</span></span><i>k<sub>n</sub></i><i>v<sub>gs</sub></i><sup>2</sup></span> 展開即可分離直流偏移、基頻與二倍頻項。",
      "zhGuide": {
        "concept": "本題完整演練 NMOS 共源極放大器的直流工作點、小訊號參數 <span class=\"math\"><i>g<sub>m</sub></i></span> 與增益計算，並透過保留平方項 <span class=\"math\"><i>v<sub>gs</sub></i><sup>2</sup></span> 量化線性近似下的二次諧波失真。",
        "steps": [
          {
            "title": "步驟 1：(a) 求直流電流 <span class=\"math\"><i>I<sub>D</sub></i></span> 與直流電壓 <span class=\"math\"><i>V<sub>DS</sub></i></span>",
            "html": "過驅電壓為 <span class=\"math\"><i>V<sub>OV</sub></i> = 0.7 − 0.5 = 0.2 V</span>，代入飽和區公式：<span class=\"math-block\"><i>I<sub>D</sub></i> = <span class=\"frac\"><span>1</span><span>2</span></span> <i>k'<sub>n</sub></i> (<span class=\"frac\"><span><i>W</i></span><span><i>L</i></span></span>) <i>V<sub>OV</sub></i><sup>2</sup> = <span class=\"frac\"><span>1</span><span>2</span></span> × 0.4 × 12.5 × 0.2<sup>2</sup> = 0.1 mA</span><span class=\"math-block\"><i>V<sub>DS</sub></i> = <i>V<sub>DD</sub></i> − <i>I<sub>D</sub></i><i>R<sub>D</sub></i> = 2 − 0.1 × 15 = 0.5 V</span>因 <span class=\"math\"><i>V<sub>DS</sub></i> = 0.5 V &gt; <i>V<sub>OV</sub></i> = 0.2 V</span>，確為飽和區。"
          },
          {
            "title": "步驟 2：(b) 求 <span class=\"math\"><i>g<sub>m</sub></i></span> 與 (c) 求電壓增益",
            "html": "• (b) 轉導：<span class=\"math-block\"><i>g<sub>m</sub></i> = <span class=\"frac\"><span>2<i>I<sub>D</sub></i></span><span><i>V<sub>OV</sub></i></span></span> = <span class=\"frac\"><span>2 × 0.1</span><span>0.2</span></span> = 1 mA/V</span>• (c) 電壓增益：<span class=\"math-block\"><i>A<sub>vo</sub></i> = −<i>g<sub>m</sub></i><i>R<sub>D</sub></i> = −1 × 15 = −15 V/V</span>"
          },
          {
            "title": "步驟 3：(d) 求 <span class=\"math\"><i>v<sub>ds</sub></i></span> 與 <span class=\"math\"><i>v<sub>DS</sub></i></span> 的極值",
            "html": "<span class=\"math-block\"><i>v<sub>ds</sub></i> = <i>A<sub>vo</sub></i> × <i>v<sub>gs</sub></i> = −15 × 0.015 sin <i>ωt</i> = −0.225 sin <i>ωt</i> V</span>因此總汲源電壓的最大與最小值為：<span class=\"math-block\"><i>v<sub>DS</sub></i><sub>(max)</sub> = <i>V<sub>DS</sub></i> + 0.225 = 0.5 + 0.225 = 0.725 V</span><span class=\"math-block\"><i>v<sub>DS</sub></i><sub>(min)</sub> = <i>V<sub>DS</sub></i> − 0.225 = 0.5 − 0.225 = 0.275 V</span>（最小值 <span class=\"math\">0.275 V &gt; <i>V<sub>OV</sub></i> = 0.2 V</span>，全週期均保持在飽和區。）"
          },
          {
            "title": "步驟 4：(e) 展開 <span class=\"math\"><i>i<sub>D</sub></i></span> 成分並求二次諧波失真",
            "html": "令 <span class=\"math\"><i>k<sub>n</sub></i> = <i>k'<sub>n</sub></i>(<i>W</i>/<i>L</i>) = 0.4 × 12.5 = 5 mA/V<sup>2</sup></span>，由式 (6.28) 得：<span class=\"math-block\"><i>i<sub>D</sub></i> = 0.1 + <i>k<sub>n</sub></i><i>V<sub>OV</sub></i><i>v<sub>gs</sub></i> + <span class=\"frac\"><span>1</span><span>2</span></span><i>k<sub>n</sub></i><i>v<sub>gs</sub></i><sup>2</sup> (mA)</span><span class=\"math-block\">= 0.1 + (5)(0.2)(0.015 sin <i>ωt</i>) + 2.5 × 0.015<sup>2</sup> sin<sup>2</sup> <i>ωt</i></span><span class=\"math-block\">= 0.1 + 0.015 sin <i>ωt</i> + 2.5 × 0.015<sup>2</sup> (<span class=\"frac\"><span>1</span><span>2</span></span> − <span class=\"frac\"><span>1</span><span>2</span></span> cos 2<i>ωt</i>)</span>其中直流偏移量為 <span class=\"math\">2.5 × 0.015<sup>2</sup> × 0.5 = 2.8 × 10<sup>−4</sup> mA = 0.28 μA</span>（相較於 <span class=\"math\"><i>I<sub>D</sub></i> = 100 μA</span> 可忽略），基頻成分振幅為 <span class=\"math\">0.015 mA</span>，二次諧波振幅為 <span class=\"math\">2.5 × 0.5 × 0.015<sup>2</sup> mA</span>。故二次諧波失真為：<span class=\"math-block\">HD<sub>2</sub> = <span class=\"frac\"><span>2.5 × <span class=\"frac\"><span>1</span><span>2</span></span> × 0.015<sup>2</sup></span><span>0.015</span></span> × 100 = 1.9%</span>"
          }
        ],
        "pitfalls": [
          "必須區分製程轉導參數 <span class=\"math\"><i>k'<sub>n</sub></i> = 0.4 mA/V<sup>2</sup></span> 與元件參數 <span class=\"math\"><i>k<sub>n</sub></i> = <i>k'<sub>n</sub></i>(<i>W</i>/<i>L</i>) = 5 mA/V<sup>2</sup></span>。",
          "檢驗線性放大時，記得確認 <span class=\"math\"><i>v<sub>DS</sub></i><sub>(min)</sub> ≥ <i>V<sub>OV</sub></i></span> 才不會進入三極管區。"
        ],
        "finalAnswer": "(a) I_D = 0.1 mA, V_DS = 0.5 V；(b) g_m = 1 mA/V；(c) A_v = −15 V/V；(d) v_ds = −0.225 sin ωt V, v_DS(min) = 0.275 V, v_DS(max) = 0.725 V；(e) 二次諧波失真 = 1.9%（直流偏移 0.28 μA）"
      }
    },
    {
      "id": "p6.24",
      "kind": "problem",
      "number": "6.24",
      "section": "6.2",
      "ready": true,
      "essential": true,
      "design": true,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "MOSFET 放大器設計",
        "飽和區邊界偏壓",
        "W/L 寬長比設計"
      ],
      "keywords": "6.24 NMOS amplifier design swing edge of saturation VOV ID W/L VGS 放大器設計 飽和邊界 寬長比",
      "enProblem": "<p>The NMOS amplifier of Fig. 6.10 is to be designed to provide a 0.2-V peak output signal. Assume <span class=\"math\"><i>V</i><sub>DD</sub> = 1.8 V</span> and <span class=\"math\"><i>R</i><sub>D</sub> = 10 kΩ</span>. If the gain is to be −10 V/V, what <span class=\"math\"><i>g</i><sub>m</sub></span> is required? Bias the amplifier as close to the edge of the saturation region as possible consistent with the required signal swing. Specify the required values of <span class=\"math\"><i>V</i><sub>OV</sub></span> and <span class=\"math\"><i>I</i><sub>D</sub></span>. If <span class=\"math\"><i>k</i>′<sub>n</sub> = 380 μA/V<sup>2</sup></span> what <span class=\"math\"><i>W</i>/<i>L</i></span> ratio is required? If <span class=\"math\"><i>V</i><sub>t</sub> = 0.4 V</span>, find <span class=\"math\"><i>V</i><sub>GS</sub></span>.</p>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_10.webp",
          "caption": "參考課本原圖 Figure 6.10"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_24_prob.webp",
          "caption": "課本原題 Problem 6.24"
        },
        {
          "src": "./assets/electronics-ch6/p6_24_prob_2.webp",
          "caption": "課本原題 Problem 6.24（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_24_prob.webp",
          "caption": "課本原題 Problem 6.24"
        },
        {
          "src": "./assets/electronics-ch6/p6_24_prob_2.webp",
          "caption": "課本原題 Problem 6.24（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_10.webp",
          "caption": "參考課本原圖 Figure 6.10"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_24_sol.webp",
          "caption": "官方解答手冊 6.24"
        }
      ],
      "zhTranslation": "圖 6.10 的 NMOS 放大器欲設計為能提供峰值 <span class=\"math\">0.2 V</span> 的輸出訊號。假設 <span class=\"math\"><i>V<sub>DD</sub></i> = 1.8 V</span> 與 <span class=\"math\"><i>R<sub>D</sub></i> = 10 kΩ</span>。若電壓增益須為 <span class=\"math\">−10 V/V</span>，所需的 <span class=\"math\"><i>g<sub>m</sub></i></span> 為多少？試將放大器偏壓於盡可能接近飽和區邊緣的位置，同時滿足所需的訊號擺幅，並指定所需的 <span class=\"math\"><i>V<sub>OV</sub></i></span> 與 <span class=\"math\"><i>I<sub>D</sub></i></span> 值。若 <span class=\"math\"><i>k'<sub>n</sub></i> = 380 μA/V<sup>2</sup></span>，所需的 <span class=\"math\"><i>W</i>/<i>L</i></span> 比值為何？若 <span class=\"math\"><i>V<sub>t</sub></i> = 0.4 V</span>，試求 <span class=\"math\"><i>V<sub>GS</sub></i></span>。",
      "zhHint": "最接近飽和邊緣且容許 <span class=\"math\">0.2 V</span> 負向擺幅的條件為 <span class=\"math\"><i>V<sub>DS</sub></i> = 0.2 + <i>V<sub>OV</sub></i></span>，再與增益公式 <span class=\"math\">|<i>A<sub>v</sub></i>| = (<i>V<sub>DD</sub></i> − <i>V<sub>DS</sub></i>)/(0.5<i>V<sub>OV</sub></i>)</span> 聯立求解。",
      "zhGuide": {
        "concept": "為了在固定 <span class=\"math\"><i>V<sub>DD</sub></i></span> 與 <span class=\"math\"><i>R<sub>D</sub></i></span> 下達到目標增益並確保負向輸出峰值不進入三極管區，須聯立「飽和邊界擺幅條件」與「直流壓降與過驅電壓關係式」。",
        "steps": [
          {
            "title": "步驟 1：求出所需轉導 <span class=\"math\"><i>g<sub>m</sub></i></span>",
            "html": "由增益公式 <span class=\"math\"><i>A<sub>v</sub></i> = −<i>g<sub>m</sub></i><i>R<sub>D</sub></i></span>：<span class=\"math-block\">−10 = −<i>g<sub>m</sub></i> × 10 kΩ ⇒ <i>g<sub>m</sub></i> = 1 mA/V</span>"
          },
          {
            "title": "步驟 2：聯立求解 <span class=\"math\"><i>V<sub>OV</sub></i></span>、<span class=\"math\"><i>V<sub>DS</sub></i></span> 與 <span class=\"math\"><i>I<sub>D</sub></i></span>",
            "html": "為滿足 <span class=\"math\">0.2 V</span> 負峰值不致離開飽和區（即 <span class=\"math\"><i>v<sub>DS</sub></i><sub>(min)</sub> = <i>V<sub>OV</sub></i></span>），設定偏壓：<span class=\"math-block\"><i>V<sub>DS</sub></i> = 0.2 + <i>V<sub>OV</sub></i> &nbsp; (1)</span>另一方面，增益大小亦可寫為 <span class=\"math\">|<i>A<sub>v</sub></i>| = <i>g<sub>m</sub></i><i>R<sub>D</sub></i> = <span class=\"frac\"><span>2<i>I<sub>D</sub></i><i>R<sub>D</sub></i></span><span><i>V<sub>OV</sub></i></span></span> = <span class=\"frac\"><span><i>V<sub>DD</sub></i> − <i>V<sub>DS</sub></i></span><span>0.5<i>V<sub>OV</sub></i></span></span></span>，代入 <span class=\"math\">|<i>A<sub>v</sub></i>| = 10</span> 與 <span class=\"math\"><i>V<sub>DD</sub></i> = 1.8 V</span>：<span class=\"math-block\">10 = <span class=\"frac\"><span>1.8 − <i>V<sub>DS</sub></i></span><span>0.5<i>V<sub>OV</sub></i></span></span> ⇒ <i>V<sub>DS</sub></i> = 1.8 − 5<i>V<sub>OV</sub></i> &nbsp; (2)</span>聯立 (1) 與 (2) 式得：<span class=\"math-block\">0.2 + <i>V<sub>OV</sub></i> = 1.8 − 5<i>V<sub>OV</sub></i> ⇒ <i>V<sub>OV</sub></i> = 0.27 V</span>進而求得：<span class=\"math-block\"><i>V<sub>DS</sub></i> = 0.2 + 0.27 = 0.47 V , &nbsp; <i>I<sub>D</sub></i> = <span class=\"frac\"><span>1.8 − 0.47</span><span>10 kΩ</span></span> = 0.133 mA</span>"
          },
          {
            "title": "步驟 3：求所需寬長比 <span class=\"math\"><i>W</i>/<i>L</i></span> 與閘源偏壓 <span class=\"math\"><i>V<sub>GS</sub></i></span>",
            "html": "由 <span class=\"math\"><i>I<sub>D</sub></i> = <span class=\"frac\"><span>1</span><span>2</span></span><i>k<sub>n</sub></i><i>V<sub>OV</sub></i><sup>2</sup></span> 與 <span class=\"math\"><i>k'<sub>n</sub></i> = 0.38 mA/V<sup>2</sup></span>：<span class=\"math-block\"><i>k<sub>n</sub></i> = <span class=\"frac\"><span>2 × 0.133</span><span>0.27<sup>2</sup></span></span> = 3.65 mA/V<sup>2</sup> ⇒ <span class=\"frac\"><span><i>W</i></span><span><i>L</i></span></span> = <span class=\"frac\"><span>3.65</span><span>0.38</span></span> = 9.6</span>最後由 <span class=\"math\"><i>V<sub>t</sub></i> = 0.4 V</span> 求得：<span class=\"math-block\"><i>V<sub>GS</sub></i> = <i>V<sub>t</sub></i> + <i>V<sub>OV</sub></i> = 0.4 + 0.27 = 0.67 V</span>"
          }
        ],
        "pitfalls": [
          "計算 <span class=\"math\"><i>W</i>/<i>L</i></span> 時注意將 <span class=\"math\"><i>k'<sub>n</sub></i> = 380 μA/V<sup>2</sup></span> 換算為 <span class=\"math\">0.38 mA/V<sup>2</sup></span>，再與 <span class=\"math\"><i>k<sub>n</sub></i></span>（單位 <span class=\"math\">mA/V<sup>2</sup></span>）相除。",
          "題末尚有要求 <span class=\"math\"><i>V<sub>GS</sub></i></span>，別漏掉 <span class=\"math\"><i>V<sub>GS</sub></i> = <i>V<sub>t</sub></i> + <i>V<sub>OV</sub></i></span> 這一步。"
        ],
        "finalAnswer": "g_m = 1 mA/V，V_OV = 0.27 V，I_D = 0.133 mA，W/L = 9.6，V_GS = 0.67 V"
      }
    },
    {
      "id": "p6.25",
      "kind": "problem",
      "number": "6.25",
      "section": "6.2",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "MOSFET T 型等效模型",
        "源極退化放大器",
        "分壓與雙端輸出增益"
      ],
      "keywords": "6.25 NMOS T equivalent circuit source degeneration vs/vi vd/vi T型等效電路 源極電阻 電壓增益",
      "enProblem": "<p>For the NMOS amplifier in Fig. P6.25, replace the transistor with its T equivalent circuit, assuming <span class=\"math\">λ = 0</span>. Derive expressions for the voltage gains <span class=\"math\"><i>v</i><sub>s</sub>/<i>v</i><sub>i</sub></span>, and <span class=\"math\"><i>v</i><sub>o</sub>/<i>v</i><sub>i</sub></span>.</p>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_25.webp",
          "caption": "原題電路圖 Figure P6.25"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_25_prob.webp",
          "caption": "課本原題 Problem 6.25"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_25_prob.webp",
          "caption": "課本原題 Problem 6.25"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_25.webp",
          "caption": "原題電路圖 Figure P6.25"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_25_sol.webp",
          "caption": "官方解答手冊 6.25"
        }
      ],
      "zhTranslation": "對於圖 P6.25 中的 NMOS 放大器，假設 <span class=\"math\"><i>λ</i> = 0</span>，試以電晶體的 T 型等效電路取代電晶體，推導電壓增益 <span class=\"math\"><i>v<sub>s</sub></i>/<i>v<sub>i</sub></i></span> 與 <span class=\"math\"><i>v<sub>d</sub></i>/<i>v<sub>i</sub></i></span> 的表示式。",
      "zhHint": "在 T 型等效電路中，閘極與源極之間接有電阻 <span class=\"math\">1/<i>g<sub>m</sub></i></span>，且電流 <span class=\"math\"><i>g<sub>m</sub></i><i>v<sub>gs</sub></i></span> 直接從汲極流經 <span class=\"math\">1/<i>g<sub>m</sub></i></span> 與 <span class=\"math\"><i>R<sub>S</sub></i></span> 至地。",
      "zhGuide": {
        "concept": "帶源極電阻 <span class=\"math\"><i>R<sub>S</sub></i></span> 的 MOSFET 電路最適合使用 T 型等效模型：<span class=\"math\">1/<i>g<sub>m</sub></i></span> 與 <span class=\"math\"><i>R<sub>S</sub></i></span> 形成單純串聯分壓，可直接寫出源極追隨與汲極反相放大的增益。",
        "steps": [
          {
            "title": "步驟 1：建立小訊號 T 型等效電路並寫出訊號電流",
            "html": "將直流電源 <span class=\"math\">+<i>V<sub>DD</sub></i></span> 與 <span class=\"math\">−<i>V<sub>SS</sub></i></span> 視為交流接地，並以 T 型模型（<span class=\"math\"><i>λ</i> = 0</span> 故 <span class=\"math\"><i>r<sub>o</sub></i> = ∞</span>）取代 NMOS：閘極電流為零，因此受控電流源電流 <span class=\"math\"><i>i<sub>d</sub></i> = <i>g<sub>m</sub></i><i>v<sub>gs</sub></i></span> 全部向下流經串聯的 <span class=\"math\">1/<i>g<sub>m</sub></i></span> 與 <span class=\"math\"><i>R<sub>S</sub></i></span> 至地，故：<span class=\"math-block\"><i>v<sub>i</sub></i> = (<i>g<sub>m</sub></i><i>v<sub>gs</sub></i>) (<span class=\"frac\"><span>1</span><span><i>g<sub>m</sub></i></span></span> + <i>R<sub>S</sub></i>)</span>"
          },
          {
            "title": "步驟 2：推導源極輸出增益 <span class=\"math\"><i>v<sub>s</sub></i>/<i>v<sub>i</sub></i></span>",
            "html": "源極電壓為電流流經 <span class=\"math\"><i>R<sub>S</sub></i></span> 的壓降 <span class=\"math\"><i>v<sub>s</sub></i> = +<i>g<sub>m</sub></i><i>v<sub>gs</sub></i><i>R<sub>S</sub></i></span>，兩式相除即為串聯分壓：<span class=\"math-block\"><span class=\"frac\"><span><i>v<sub>s</sub></i></span><span><i>v<sub>i</sub></i></span></span> = <span class=\"frac\"><span><i>R<sub>S</sub></i></span><span><span class=\"frac\"><span>1</span><span><i>g<sub>m</sub></i></span></span> + <i>R<sub>S</sub></i></span></span> = <span class=\"frac\"><span>+<i>g<sub>m</sub></i><i>R<sub>S</sub></i></span><span>1 + <i>g<sub>m</sub></i><i>R<sub>S</sub></i></span></span></span>"
          },
          {
            "title": "步驟 3：推導汲極輸出增益 <span class=\"math\"><i>v<sub>d</sub></i>/<i>v<sub>i</sub></i></span>",
            "html": "汲極電流 <span class=\"math\"><i>g<sub>m</sub></i><i>v<sub>gs</sub></i></span> 自地經 <span class=\"math\"><i>R<sub>D</sub></i></span> 流入汲極，故 <span class=\"math\"><i>v<sub>d</sub></i> = −<i>g<sub>m</sub></i><i>v<sub>gs</sub></i><i>R<sub>D</sub></i></span>，除以 <span class=\"math\"><i>v<sub>i</sub></i></span> 得：<span class=\"math-block\"><span class=\"frac\"><span><i>v<sub>d</sub></i></span><span><i>v<sub>i</sub></i></span></span> = <span class=\"frac\"><span>−<i>R<sub>D</sub></i></span><span><span class=\"frac\"><span>1</span><span><i>g<sub>m</sub></i></span></span> + <i>R<sub>S</sub></i></span></span> = <span class=\"frac\"><span>−<i>g<sub>m</sub></i><i>R<sub>D</sub></i></span><span>1 + <i>g<sub>m</sub></i><i>R<sub>S</sub></i></span></span></span>"
          }
        ],
        "pitfalls": [
          "注意題目定義兩個輸出端點：<span class=\"math\"><i>v<sub>s</sub></i>/<i>v<sub>i</sub></i></span> 為正值（同相，小於 <span class=\"math\">1</span>），<span class=\"math\"><i>v<sub>d</sub></i>/<i>v<sub>i</sub></i></span> 為負值（反相）。",
          "使用 T 型模型時，切記閘極端點在受控電流源與電阻 <span class=\"math\">1/<i>g<sub>m</sub></i></span> 的交會處，因電流源等於支路電流，閘極分流為零。"
        ],
        "finalAnswer": "v_s/v_i = g_m R_S / (1 + g_m R_S)；v_d/v_i = −g_m R_D / (1 + g_m R_S)"
      }
    },
    {
      "id": "p6.26",
      "kind": "problem",
      "number": "6.26",
      "section": "6.2",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "MOSFET 汲極回授偏壓",
        "小訊號電阻 r_o",
        "電流源負載放大器"
      ],
      "keywords": "6.26 NMOS current source bias drain feedback RG ro RL gain 電壓增益 電流源偏壓 輸出電阻",
      "enProblem": "<p>In the circuit of Fig. P6.26, the NMOS transistor has <span class=\"math\">|<i>V</i><sub>t</sub>| = 0.8 V</span> and <span class=\"math\"><i>V</i><sub>A</sub> = 20 V</span> and operates with <span class=\"math\"><i>V</i><sub>D</sub> = 1 V</span>. What is the voltage gain <span class=\"math\"><i>v</i><sub>o</sub>/<i>v</i><sub>i</sub></span>? What do <span class=\"math\"><i>V</i><sub>D</sub></span> and the gain become for <span class=\"math\"><i>I</i></span> increased to 1 mA?</p>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_26.webp",
          "caption": "原題電路圖 Figure P6.26"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_26_prob.webp",
          "caption": "課本原題 Problem 6.26"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_26_prob.webp",
          "caption": "課本原題 Problem 6.26"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_26.webp",
          "caption": "原題電路圖 Figure P6.26"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_26_sol.webp",
          "caption": "官方解答手冊 6.26"
        },
        {
          "src": "./assets/electronics-ch6/p6_26_sol_2.webp",
          "caption": "官方解答手冊 6.26（續 2）"
        }
      ],
      "zhTranslation": "在圖 P6.26 的電路中，NMOS 電晶體具有 <span class=\"math\">|<i>V<sub>t</sub></i>| = 0.8 V</span> 與 <span class=\"math\"><i>V<sub>A</sub></i> = 20 V</span>，並操作於 <span class=\"math\"><i>V<sub>D</sub></i> = 1 V</span>。試求電壓增益 <span class=\"math\"><i>v<sub>o</sub></i>/<i>v<sub>i</sub></i></span>。當電流源 <span class=\"math\"><i>I</i></span> 增加至 <span class=\"math\">1 mA</span> 時，<span class=\"math\"><i>V<sub>D</sub></i></span> 與電壓增益各變為多少？",
      "zhHint": "直流時閘極電流為零，因此 <span class=\"math\"><i>V<sub>GS</sub></i> = <i>V<sub>DS</sub></i> = <i>V<sub>D</sub></i></span>；交流時理想電壓源 <span class=\"math\"><i>v<sub>i</sub></i></span> 使 <span class=\"math\"><i>R<sub>G</sub></i></span> 與 <span class=\"math\"><i>R<sub>L</sub></i></span>、<span class=\"math\"><i>r<sub>o</sub></i></span> 並聯於輸出端。",
      "zhGuide": {
        "concept": "汲極透過大電阻 <span class=\"math\"><i>R<sub>G</sub></i></span> 接回閘極的偏壓架構可使電晶體穩定工作於 <span class=\"math\"><i>V<sub>DS</sub></i> = <i>V<sub>GS</sub></i></span> 飽和區；交流小訊號下，直流電流源 <span class=\"math\"><i>I</i></span> 視為開路，輸出總負載為 <span class=\"math\"><i>R<sub>G</sub></i> ∥ <i>R<sub>L</sub></i> ∥ <i>r<sub>o</sub></i></span>。",
        "steps": [
          {
            "title": "步驟 1：計算 <span class=\"math\"><i>I</i> = 200 μA</span> 時的小訊號參數與增益",
            "html": "直流下無閘極電流，電阻 <span class=\"math\"><i>R<sub>G</sub></i></span> 上無壓降，故 <span class=\"math\"><i>V<sub>DS</sub></i> = <i>V<sub>GS</sub></i> = 1 V</span>，且 <span class=\"math\"><i>I<sub>D</sub></i> = <i>I</i> = 0.2 mA</span>。<br>• <span class=\"math\"><i>V<sub>OV</sub></i> = <i>V<sub>GS</sub></i> − <i>V<sub>t</sub></i> = 1 − 0.8 = 0.2 V</span><br>• <span class=\"math\"><i>g<sub>m</sub></i> = <span class=\"frac\"><span>2<i>I<sub>D</sub></i></span><span><i>V<sub>OV</sub></i></span></span> = <span class=\"frac\"><span>2 × 0.2</span><span>0.2</span></span> = 2 mA/V</span><br>• <span class=\"math\"><i>r<sub>o</sub></i> = <span class=\"frac\"><span><i>V<sub>A</sub></i></span><span><i>I<sub>D</sub></i></span></span> = <span class=\"frac\"><span>20</span><span>0.2</span></span> = 100 kΩ</span><br>在交流小訊號下，耦合電容短路且 <span class=\"math\"><i>v<sub>gs</sub></i> = <i>v<sub>i</sub></i></span>，因 <span class=\"math\"><i>R<sub>G</sub></i> = 22 MΩ</span> 極大（<span class=\"math\">1/<i>R<sub>G</sub></i> ≪ <i>g<sub>m</sub></i></span>），電壓增益為：<span class=\"math-block\"><span class=\"frac\"><span><i>v<sub>o</sub></i></span><span><i>v<sub>i</sub></i></span></span> = −<i>g<sub>m</sub></i> (<i>R<sub>G</sub></i> ∥ <i>R<sub>L</sub></i> ∥ <i>r<sub>o</sub></i>) = −2 × (22 MΩ ∥ 15 kΩ ∥ 100 kΩ) = −26.1 V/V</span>"
          },
          {
            "title": "步驟 2：求電流 <span class=\"math\"><i>I</i></span> 增加至 <span class=\"math\">1 mA</span> 時的 <span class=\"math\"><i>V<sub>D</sub></i></span> 與增益",
            "html": "在飽和區 <span class=\"math\"><i>I<sub>D</sub></i> ∝ <i>V<sub>OV</sub></i><sup>2</sup></span>，當 <span class=\"math\"><i>I<sub>D</sub></i></span> 由 <span class=\"math\">0.2 mA</span> 增為 <span class=\"math\">1 mA</span>（變為 <span class=\"math\">5</span> 倍）時，<span class=\"math\"><i>V<sub>OV</sub></i></span> 增加為原本的 <span class=\"math\">√(1/0.2) = √5</span> 倍：<span class=\"math-block\"><i>V<sub>OV</sub></i> = √5 × 0.2 = 0.45 V</span>因此新的直流汲極電壓為：<span class=\"math-block\"><i>V<sub>D</sub></i> = <i>V<sub>DS</sub></i> = <i>V<sub>GS</sub></i> = <i>V<sub>t</sub></i> + <i>V<sub>OV</sub></i> = 0.8 + 0.45 = 1.25 V</span>新的小訊號參數與增益為：<span class=\"math-block\"><i>g<sub>m</sub></i> = <span class=\"frac\"><span>2 × 1</span><span>0.447</span></span> = 4.47 mA/V , &nbsp; <i>r<sub>o</sub></i> = <span class=\"frac\"><span>20</span><span>1</span></span> = 20 kΩ</span><span class=\"math-block\"><span class=\"frac\"><span><i>v<sub>o</sub></i></span><span><i>v<sub>i</sub></i></span></span> = −4.47 × (22 MΩ ∥ 15 kΩ ∥ 20 kΩ) = −38.3 V/V</span>"
          }
        ],
        "pitfalls": [
          "當 <span class=\"math\"><i>I<sub>D</sub></i></span> 改變時，因為電晶體尺寸不變，不可假設 <span class=\"math\"><i>V<sub>OV</sub></i></span> 固定，須利用 <span class=\"math\"><i>V<sub>OV</sub></i> ∝ √<i>I<sub>D</sub></i></span> 算出新的 <span class=\"math\"><i>V<sub>D</sub></i></span> 與 <span class=\"math\"><i>g<sub>m</sub></i></span>。",
          "別忘了 <span class=\"math\"><i>r<sub>o</sub></i> = <i>V<sub>A</sub></i>/<i>I<sub>D</sub></i></span> 也會隨電流變為 5 倍而縮小至 <span class=\"math\">1/5</span>（從 <span class=\"math\">100 kΩ</span> 降至 <span class=\"math\">20 kΩ</span>）。"
        ],
        "finalAnswer": "I = 200 μA 時：v_o/v_i = −26.1 V/V；I = 1 mA 時：V_D = 1.25 V，v_o/v_i = −38.3 V/V"
      }
    },
    {
      "id": "p6.27",
      "kind": "problem",
      "number": "6.27",
      "section": "6.2",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "分立式共源極放大器",
        "直流偏壓驗證",
        "輸入電阻與整體增益"
      ],
      "keywords": "6.27 discrete NMOS amplifier Rin vgs/vsig vo/vgs vo/vsig 分立式放大器 小訊號等效電路 整體增益",
      "enProblem": "<p>Figure P6.27 shows a discrete-circuit amplifier. The input signal <span class=\"math\"><i>v</i><sub>sig</sub></span> is coupled to the gate through a very large capacitor (shown as infinite). The transistor source is connected to ground at signal frequencies via a very large capacitor (shown as infinite). The output voltage signal that develops at the drain is coupled to a load resistance via a very large capacitor (shown as infinite). All capacitors behave as short circuits for signals and as open circuits for dc.</p><div class=\"en-subparts\"><div><b>(a)</b> If the transistor has <span class=\"math\"><i>V</i><sub>t</sub> = 1 V</span> and <span class=\"math\"><i>k</i><sub>n</sub> = 4 mA/V<sup>2</sup></span>, verify that the bias circuit establishes <span class=\"math\"><i>V</i><sub>GS</sub> = 1.5 V</span>, <span class=\"math\"><i>I</i><sub>D</sub> = 0.5 mA</span>, and <span class=\"math\"><i>V</i><sub>D</sub> = +7.0 V</span>. That is, assume these values, and verify that they are consistent with the values of the circuit components and the device parameters.</div><div><b>(b)</b> Find <span class=\"math\"><i>g</i><sub>m</sub></span> and <span class=\"math\"><i>r</i><sub>o</sub></span> if <span class=\"math\"><i>V</i><sub>A</sub> = 100 V</span>.</div><div><b>(c)</b> Draw a more formal small-signal equivalent circuit for the amplifier, assuming all capacitors behave as short circuits at signal frequencies.</div><div><b>(d)</b> Find <span class=\"math\"><i>R</i><sub>in</sub></span>, <span class=\"math\"><i>v</i><sub>gs</sub>/<i>v</i><sub>sig</sub></span>, <span class=\"math\"><i>v</i><sub>o</sub>/<i>v</i><sub>gs</sub></span>, and <span class=\"math\"><i>v</i><sub>o</sub>/<i>v</i><sub>sig</sub></span>.</div></div>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_27.webp",
          "caption": "原題電路圖 Figure P6.27"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_27_prob.webp",
          "caption": "課本原題 Problem 6.27"
        },
        {
          "src": "./assets/electronics-ch6/p6_27_prob_2.webp",
          "caption": "課本原題 Problem 6.27（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_27_prob_3.webp",
          "caption": "課本原題 Problem 6.27（續 3）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_27_prob.webp",
          "caption": "課本原題 Problem 6.27"
        },
        {
          "src": "./assets/electronics-ch6/p6_27_prob_2.webp",
          "caption": "課本原題 Problem 6.27（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_27_prob_3.webp",
          "caption": "課本原題 Problem 6.27（續 3）"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_27.webp",
          "caption": "原題電路圖 Figure P6.27"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_27_sol.webp",
          "caption": "官方解答手冊 6.27"
        },
        {
          "src": "./assets/electronics-ch6/p6_27_sol_2.webp",
          "caption": "官方解答手冊 6.27（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_27_sol_fig.webp",
          "caption": "官方解答附圖（Problem 6.27）"
        }
      ],
      "zhTranslation": "圖 P6.27 顯示一個分立式放大器電路。輸入訊號 <span class=\"math\"><i>v</i><sub>sig</sub></span> 透過極大電容（標示為 ∞）耦合至閘極；電晶體源極於訊號頻率下透過極大電容（∞）接地；汲極產生的輸出電壓訊號亦透過極大電容（∞）耦合至負載電阻（<span class=\"math\">16 kΩ</span>）。所有電容在訊號頻率下均視為短路，在直流下均視為開路。<br>(a) 若電晶體具 <span class=\"math\"><i>V<sub>t</sub></i> = 1 V</span> 且 <span class=\"math\"><i>k<sub>n</sub></i> = 4 mA/V<sup>2</sup></span>，試驗證該偏壓電路建立出 <span class=\"math\"><i>V<sub>GS</sub></i> = 1.5 V</span>、<span class=\"math\"><i>I<sub>D</sub></i> = 0.5 mA</span> 及 <span class=\"math\"><i>V<sub>D</sub></i> = +7.0 V</span>。亦即先假設這些數值成立，並驗證它們與電路元件值及元件參數一致。<br>(b) 若 <span class=\"math\"><i>V<sub>A</sub></i> = 100 V</span>，試求 <span class=\"math\"><i>g<sub>m</sub></i></span> 與 <span class=\"math\"><i>r<sub>o</sub></i></span>。<br>(c) 假設所有電容在訊號頻率下皆為短路，試繪出完整的放大器小訊號等效電路。<br>(d) 試求 <span class=\"math\"><i>R</i><sub>in</sub></span>、<span class=\"math\"><i>v<sub>gs</sub></i>/<i>v</i><sub>sig</sub></span>、<span class=\"math\"><i>v<sub>o</sub></i>/<i>v<sub>gs</sub></i></span> 及 <span class=\"math\"><i>v<sub>o</sub></i>/<i>v</i><sub>sig</sub></span>。",
      "zhHint": "直流時將電容開路，分別由閘極分壓、源極壓降、汲極壓降與電流公式核對一致性；交流時將旁路電容短路使源極接地，並把 <span class=\"math\"><i>r<sub>o</sub></i></span>、<span class=\"math\"><i>R<sub>D</sub></i></span> 與負載 <span class=\"math\"><i>R<sub>L</sub></i></span> 並聯。",
      "zhGuide": {
        "concept": "分立式共源極放大器透過源極旁路電容在交流時將源極接地，保留高電壓增益同時保有直流負回授穩定性；整體訊號源增益為輸入分壓比與本體增益之乘積。",
        "steps": [
          {
            "title": "步驟 1：(a) 驗證直流偏壓點的一致性",
            "html": "將所有電容視為開路，由閘極分壓器可得：<span class=\"math-block\"><i>V<sub>G</sub></i> = 15 × <span class=\"frac\"><span>5</span><span>10 + 5</span></span> = 5 V</span>假設 <span class=\"math\"><i>V<sub>GS</sub></i> = 1.5 V</span> 且 <span class=\"math\"><i>I<sub>D</sub></i> = 0.5 mA</span>，由電路迴路計算 <span class=\"math\"><i>V<sub>G</sub></i></span>：<span class=\"math-block\"><i>V<sub>G</sub></i> = <i>V<sub>GS</sub></i> + <i>I<sub>D</sub></i><i>R<sub>S</sub></i> = 1.5 + 0.5 × 7 = 5 V</span>與分壓結果一致。檢查汲極電壓：<span class=\"math-block\"><i>V<sub>D</sub></i> = <i>V<sub>DD</sub></i> − <i>I<sub>D</sub></i><i>R<sub>D</sub></i> = 15 − 0.5 × 16 = +7.0 V</span>因 <span class=\"math\"><i>V<sub>D</sub></i> (+7 V) &gt; <i>V<sub>G</sub></i> (+5 V)</span>，電晶體確實工作於飽和區。最後驗證電流公式：<span class=\"math-block\"><i>V<sub>OV</sub></i> = 1.5 − 1 = 0.5 V ⇒ <i>I<sub>D</sub></i> = <span class=\"frac\"><span>1</span><span>2</span></span><i>k<sub>n</sub></i><i>V<sub>OV</sub></i><sup>2</sup> = <span class=\"frac\"><span>1</span><span>2</span></span> × 4 × 0.5<sup>2</sup> = 0.5 mA</span>所有直流偏壓數值完全自洽。"
          },
          {
            "title": "步驟 2：(b) 求小訊號參數與 (c) 小訊號等效電路描述",
            "html": "• (b) 計算 <span class=\"math\"><i>g<sub>m</sub></i></span> 與 <span class=\"math\"><i>r<sub>o</sub></i></span>：<span class=\"math-block\"><i>g<sub>m</sub></i> = <span class=\"frac\"><span>2<i>I<sub>D</sub></i></span><span><i>V<sub>OV</sub></i></span></span> = <span class=\"frac\"><span>2 × 0.5</span><span>0.5</span></span> = 2 mA/V , &nbsp; <i>r<sub>o</sub></i> = <span class=\"frac\"><span><i>V<sub>A</sub></i></span><span><i>I<sub>D</sub></i></span></span> = <span class=\"frac\"><span>100</span><span>0.5</span></span> = 200 kΩ</span>• (c) 小訊號等效電路：輸入側由 <span class=\"math\"><i>v</i><sub>sig</sub></span> 串聯 <span class=\"math\"><i>R</i><sub>sig</sub> = 200 kΩ</span> 接往並聯電阻 <span class=\"math\">10 MΩ ∥ 5 MΩ</span> 至地，其端電壓即為 <span class=\"math\"><i>v<sub>gs</sub></i></span>（源極因旁路電容直接接地）；輸出側為受控電流源 <span class=\"math\"><i>g<sub>m</sub></i><i>v<sub>gs</sub></i></span> 向下流往地，並與 <span class=\"math\"><i>r<sub>o</sub></i> = 200 kΩ</span>、<span class=\"math\"><i>R<sub>D</sub></i> = 16 kΩ</span> 及負載電阻 <span class=\"math\"><i>R<sub>L</sub></i> = 16 kΩ</span> 四者並聯形成輸出節點 <span class=\"math\"><i>v<sub>o</sub></i></span>。"
          },
          {
            "title": "步驟 3：(d) 計算 <span class=\"math\"><i>R</i><sub>in</sub></span>、<span class=\"math\"><i>v<sub>gs</sub></i>/<i>v</i><sub>sig</sub></span>、<span class=\"math\"><i>v<sub>o</sub></i>/<i>v<sub>gs</sub></i></span> 與 <span class=\"math\"><i>v<sub>o</sub></i>/<i>v</i><sub>sig</sub></span>",
            "html": "• 輸入電阻：<span class=\"math-block\"><i>R</i><sub>in</sub> = 10 MΩ ∥ 5 MΩ = 3.33 MΩ</span>• 輸入耦合分壓比：<span class=\"math-block\"><span class=\"frac\"><span><i>v<sub>gs</sub></i></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span><i>R</i><sub>in</sub></span><span><i>R</i><sub>in</sub> + <i>R</i><sub>sig</sub></span></span> = <span class=\"frac\"><span>3.33</span><span>3.33 + 0.2</span></span> = 0.94 V/V</span>• 放大器本體增益：<span class=\"math-block\"><span class=\"frac\"><span><i>v<sub>o</sub></i></span><span><i>v<sub>gs</sub></i></span></span> = −<i>g<sub>m</sub></i> (<i>r<sub>o</sub></i> ∥ <i>R<sub>D</sub></i> ∥ <i>R<sub>L</sub></i>) = −2 × (200 ∥ 16 ∥ 16) = −2 × 7.69 = −15.38 V/V</span>• 整體電壓增益：<span class=\"math-block\"><span class=\"frac\"><span><i>v<sub>o</sub></i></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span><i>v<sub>gs</sub></i></span><span><i>v</i><sub>sig</sub></span></span> × <span class=\"frac\"><span><i>v<sub>o</sub></i></span><span><i>v<sub>gs</sub></i></span></span> = 0.94 × (−15.38) = −14.5 V/V</span>"
          }
        ],
        "pitfalls": [
          "源極電阻 <span class=\"math\">7 kΩ</span> 在交流時已被大旁路電容短路至地，不可列入小訊號等效電路中。",
          "圖 P6.27 最右側負載電阻 <span class=\"math\"><i>R<sub>L</sub></i> = 16 kΩ</span> 因跨頁排版印在下一頁左上角，計算並聯電阻時別漏了它。"
        ],
        "finalAnswer": "(b) g_m = 2 mA/V, r_o = 200 kΩ；(d) R_in = 3.33 MΩ, v_gs/v_sig = 0.94 V/V, v_o/v_gs = −15.38 V/V, v_o/v_sig = −14.5 V/V"
      }
    },
    {
      "id": "p6.28",
      "kind": "problem",
      "number": "6.28",
      "section": "6.2",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "BJT 指數特性與小訊號近似",
        "電壓增益比較",
        "近似誤差計算"
      ],
      "keywords": "6.28 npn BJT grounded emitter exponential vc/vbe gmRC error 指數關係 小訊號近似 誤差比較",
      "enProblem": "<p>An <i>npn</i> BJT with grounded emitter is operated with <span class=\"math\"><i>V</i><sub>BE</sub> = 0.700 V</span>, at which the collector current is 0.5 mA. A 5-kΩ resistor connects the collector to a +5-V supply. What is the resulting collector voltage <span class=\"math\"><i>v</i><sub>C</sub></span>? Now, if a signal applied to the base raises <span class=\"math\"><i>v</i><sub>BE</sub></span> to 705 mV, find the resulting total collector current <span class=\"math\"><i>i</i><sub>C</sub></span> and total collector voltage <span class=\"math\"><i>v</i><sub>C</sub></span> using the exponential <span class=\"math\"><i>i</i><sub>C</sub>−<i>v</i><sub>BE</sub></span> relationship. For this situation, what are <span class=\"math\"><i>v</i><sub>be</sub></span> and <span class=\"math\"><i>v</i><sub>c</sub></span>? Calculate the voltage gain <span class=\"math\"><i>v</i><sub>c</sub>/<i>v</i><sub>be</sub></span>. Compare with the value obtained using the small-signal approximation, that is, <span class=\"math\">−<i>g</i><sub>m</sub><i>R</i><sub>C</sub></span>.</p>",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_28_prob.webp",
          "caption": "課本原題 Problem 6.28"
        },
        {
          "src": "./assets/electronics-ch6/p6_28_prob_2.webp",
          "caption": "課本原題 Problem 6.28（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_28_prob.webp",
          "caption": "課本原題 Problem 6.28"
        },
        {
          "src": "./assets/electronics-ch6/p6_28_prob_2.webp",
          "caption": "課本原題 Problem 6.28（續 2）"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_28_sol.webp",
          "caption": "官方解答手冊 6.28"
        },
        {
          "src": "./assets/electronics-ch6/p6_28_sol_2.webp",
          "caption": "官方解答手冊 6.28（續 2）"
        }
      ],
      "zhTranslation": "一個射極接地的 npn BJT 操作於 <span class=\"math\"><i>V<sub>BE</sub></i> = 0.700 V</span>，此時集極電流為 <span class=\"math\">0.5 mA</span>。一個 <span class=\"math\">5 kΩ</span> 電阻將集極連接至 <span class=\"math\">+5 V</span> 電源。試求所產生的集極電壓 <span class=\"math\"><i>V<sub>C</sub></i></span>。若此時加於基極的訊號使 <span class=\"math\"><i>v<sub>BE</sub></i></span> 升至 <span class=\"math\">705 mV</span>，試利用指數關係式 <span class=\"math\"><i>i<sub>C</sub></i>–<i>v<sub>BE</sub></i></span> 求所產生的總集極電流 <span class=\"math\"><i>i<sub>C</sub></i></span> 與總集極電壓 <span class=\"math\"><i>v<sub>C</sub></i></span>。在此情況下，<span class=\"math\"><i>v<sub>be</sub></i></span> 與 <span class=\"math\"><i>v<sub>c</sub></i></span> 分別為何？計算電壓增益 <span class=\"math\"><i>v<sub>c</sub></i>/<i>v<sub>be</sub></i></span>，並與使用小訊號近似（即 <span class=\"math\">−<i>g<sub>m</sub></i><i>R<sub>C</sub></i></span>）所得的值比較。",
      "zhHint": "訊號增量為 <span class=\"math\"><i>v<sub>be</sub></i> = 705 − 700 = 5 mV</span>，利用 <span class=\"math\"><i>i<sub>C</sub></i> = <i>I<sub>C</sub></i> <i>e</i><sup><i>v<sub>be</sub></i>/<i>V<sub>T</sub></i></sup></span> 算出精確的總電流與總電壓後，再相減得 <span class=\"math\"><i>v<sub>c</sub></i> = <i>v<sub>C</sub></i> − <i>V<sub>C</sub></i></span>。",
      "zhGuide": {
        "concept": "透過實際數值比較精確大訊號指數解與小訊號線性化公式 <span class=\"math\">−<i>g<sub>m</sub></i><i>R<sub>C</sub></i></span>：當 <span class=\"math\"><i>v<sub>be</sub></i> = 5 mV</span> 時，線性近似在增益大小上會產生約 <span class=\"math\">−9.1%</span> 的誤差。",
        "steps": [
          {
            "title": "步驟 1：求直流集極電壓 <span class=\"math\"><i>V<sub>C</sub></i></span>",
            "html": "在 <span class=\"math\"><i>V<sub>BE</sub></i> = 0.700 V</span>、<span class=\"math\"><i>I<sub>C</sub></i> = 0.5 mA</span> 時：<span class=\"math-block\"><i>V<sub>C</sub></i> = <i>V<sub>CC</sub></i> − <i>R<sub>C</sub></i><i>I<sub>C</sub></i> = 5 − 5 × 0.5 = 2.5 V</span>"
          },
          {
            "title": "步驟 2：由指數關係式求 <span class=\"math\"><i>i<sub>C</sub></i></span>、<span class=\"math\"><i>v<sub>C</sub></i></span>、<span class=\"math\"><i>v<sub>be</sub></i></span>、<span class=\"math\"><i>v<sub>c</sub></i></span> 與實際增益",
            "html": "當 <span class=\"math\"><i>v<sub>BE</sub></i> = 705 mV</span> 時，基射極訊號分量為 <span class=\"math\"><i>v<sub>be</sub></i> = 705 − 700 = 5 mV</span>。代入指數關係（<span class=\"math\"><i>V<sub>T</sub></i> = 25 mV</span>）：<span class=\"math-block\"><i>i<sub>C</sub></i> = <i>I<sub>C</sub></i> <i>e</i><sup><i>v<sub>be</sub></i>/<i>V<sub>T</sub></i></sup> = 0.5 × <i>e</i><sup>5/25</sup> = 0.611 mA</span><span class=\"math-block\"><i>v<sub>C</sub></i> = <i>V<sub>CC</sub></i> − <i>R<sub>C</sub></i><i>i<sub>C</sub></i> = 5 − 5 × 0.611 = 1.95 V</span>集極訊號分量與電壓增益分別為：<span class=\"math-block\"><i>v<sub>c</sub></i> = <i>v<sub>C</sub></i> − <i>V<sub>C</sub></i> = 1.95 − 2.5 = −0.55 V</span><span class=\"math-block\"><i>A<sub>v</sub></i> = <span class=\"frac\"><span><i>v<sub>c</sub></i></span><span><i>v<sub>be</sub></i></span></span> = −<span class=\"frac\"><span>0.55 V</span><span>5 mV</span></span> = −110 V/V</span>"
          },
          {
            "title": "步驟 3：以小訊號近似計算增益並比較誤差",
            "html": "利用小訊號轉導 <span class=\"math\"><i>g<sub>m</sub></i> = <span class=\"frac\"><span><i>I<sub>C</sub></i></span><span><i>V<sub>T</sub></i></span></span> = <span class=\"frac\"><span>0.5 mA</span><span>0.025 V</span></span> = 20 mA/V</span>：<span class=\"math-block\"><i>A<sub>v</sub></i> ≈ −<i>g<sub>m</sub></i><i>R<sub>C</sub></i> = −20 × 5 = −100 V/V</span>比較兩者可知，在 <span class=\"math\"><i>v<sub>be</sub></i> = 5 mV</span> 的訊號準位下，小訊號近似所得增益大小會產生 <span class=\"math\"><span class=\"frac\"><span>100 − 110</span><span>110</span></span> = −9.1%</span> 的誤差。"
          }
        ],
        "pitfalls": [
          "符號大小寫須分清：<span class=\"math\"><i>V<sub>C</sub></i></span> 與 <span class=\"math\"><i>v<sub>C</sub></i></span> 分別代表直流與總量，<span class=\"math\"><i>v<sub>c</sub></i></span> 則專指純交流訊號變化量。",
          "計算增益 <span class=\"math\"><i>v<sub>c</sub></i>/<i>v<sub>be</sub></i></span> 時必須將 <span class=\"math\">−0.55 V</span> 除以 <span class=\"math\">0.005 V</span>（不可誤除成 <span class=\"math\">5</span>）。"
        ],
        "finalAnswer": "V_C = 2.5 V；i_C = 0.611 mA，v_C = 1.95 V；v_be = 5 mV，v_c = −0.55 V；v_c/v_be = −110 V/V；小訊號近似 A_v = −100 V/V（增益大小誤差 −9.1%）"
      }
    },
    {
      "id": "p6.29",
      "kind": "problem",
      "number": "6.29",
      "section": "6.2",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "pnp BJT 小訊號參數",
        "轉導與輸入電阻 (gm, re, rπ)",
        "共射極放大輸出"
      ],
      "keywords": "6.29 pnp BJT gm re rpi small-signal output voltage 轉導 射極電阻 基極電阻 小訊號參數",
      "enProblem": "<p>A <i>pnp</i> BJT is biased to operate at <span class=\"math\"><i>I</i><sub>C</sub> = 1.0 mA</span>. What is the associated value of <span class=\"math\"><i>g</i><sub>m</sub></span>? If <span class=\"math\">β = 100</span>, what is the value of the small-signal resistance seen looking into the emitter (<span class=\"math\"><i>r</i><sub>e</sub></span>)? Into the base (<span class=\"math\"><i>r</i><sub>π</sub></span>)? If the collector is connected to a 5-kΩ load, with a signal of 5-mV peak applied between base and emitter, what output signal voltage results?</p>",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_29_prob.webp",
          "caption": "課本原題 Problem 6.29"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_29_prob.webp",
          "caption": "課本原題 Problem 6.29"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_29_sol.webp",
          "caption": "官方解答手冊 6.29"
        }
      ],
      "zhTranslation": "一個 pnp BJT 偏壓操作於 <span class=\"math\"><i>I<sub>C</sub></i> = 1.0 mA</span>。試求對應的 <span class=\"math\"><i>g<sub>m</sub></i></span> 值。若 <span class=\"math\"><i>β</i> = 100</span>，從射極看入的小訊號電阻（<span class=\"math\"><i>r<sub>e</sub></i></span>）為何？從基極看入的小訊號電阻（<span class=\"math\"><i>r<sub>π</sub></i></span>）為何？若集極連接至一個 <span class=\"math\">5 kΩ</span> 負載，且於基極與射極之間施加一個峰值為 <span class=\"math\">5 mV</span> 的訊號，則會產生多大的輸出訊號電壓？",
      "zhHint": "pnp 與 npn 的小訊號模型參數公式完全相同（皆使用正值電流大小計算 <span class=\"math\"><i>g<sub>m</sub></i> = <i>I<sub>C</sub></i>/<i>V<sub>T</sub></i></span>、<span class=\"math\"><i>r<sub>e</sub></i> = <i>α</i>/<i>g<sub>m</sub></i></span>、<span class=\"math\"><i>r<sub>π</sub></i> = <i>β</i>/<i>g<sub>m</sub></i></span>）。",
      "zhGuide": {
        "concept": "在小訊號分析中，pnp 與 npn 電晶體擁有完全相同的小訊號等效電路與參數關係式，只要代入集極直流電流的大小即可求出 <span class=\"math\"><i>g<sub>m</sub></i></span>、<span class=\"math\"><i>r<sub>e</sub></i></span>、<span class=\"math\"><i>r<sub>π</sub></i></span> 與電壓放大倍數。",
        "steps": [
          {
            "title": "步驟 1：計算轉導 <span class=\"math\"><i>g<sub>m</sub></i></span>、射極電阻 <span class=\"math\"><i>r<sub>e</sub></i></span> 與基極電阻 <span class=\"math\"><i>r<sub>π</sub></i></span>",
            "html": "使用室溫熱電壓 <span class=\"math\"><i>V<sub>T</sub></i> = 0.025 V</span>：<span class=\"math-block\"><i>g<sub>m</sub></i> = <span class=\"frac\"><span><i>I<sub>C</sub></i></span><span><i>V<sub>T</sub></i></span></span> = <span class=\"frac\"><span>1 mA</span><span>0.025 V</span></span> = 40 mA/V</span>由 <span class=\"math\"><i>β</i> = 100</span> 得 <span class=\"math\"><i>α</i> = <span class=\"frac\"><span>100</span><span>101</span></span> ≈ 0.99</span>，故：<span class=\"math-block\"><i>r<sub>e</sub></i> = <span class=\"frac\"><span><i>α</i></span><span><i>g<sub>m</sub></i></span></span> = <span class=\"frac\"><span>0.99</span><span>40 mA/V</span></span> ≈ 25 Ω</span><span class=\"math-block\"><i>r<sub>π</sub></i> = <span class=\"frac\"><span><i>β</i></span><span><i>g<sub>m</sub></i></span></span> = <span class=\"frac\"><span>100</span><span>40 mA/V</span></span> = 2.5 kΩ</span>"
          },
          {
            "title": "步驟 2：計算小訊號增益與輸出訊號電壓峰值",
            "html": "集極接上 <span class=\"math\"><i>R<sub>C</sub></i> = 5 kΩ</span> 負載時，電壓增益為：<span class=\"math-block\"><i>A<sub>v</sub></i> = −<i>g<sub>m</sub></i><i>R<sub>C</sub></i> = −40 × 5 = −200 V/V</span>當基射極輸入峰值訊號 <span class=\"math\"><i>v̂<sub>be</sub></i> = 5 mV</span> 時，輸出訊號電壓峰值為：<span class=\"math-block\"><i>v̂<sub>o</sub></i> = |<i>A<sub>v</sub></i>| <i>v̂<sub>be</sub></i> = 200 × 5 mV = 1 V</span>（與輸入訊號反相，峰值振幅為 <span class=\"math\">1 V</span>）。"
          }
        ],
        "pitfalls": [
          "不要因為元件是 pnp 就把 <span class=\"math\"><i>g<sub>m</sub></i></span>、<span class=\"math\"><i>r<sub>e</sub></i></span> 或 <span class=\"math\"><i>r<sub>π</sub></i></span> 算成負值；所有小訊號元件值恆為正。",
          "<span class=\"math\"><i>r<sub>e</sub></i></span> 與 <span class=\"math\"><i>r<sub>π</sub></i></span> 滿足 <span class=\"math\"><i>r<sub>π</sub></i> = (<i>β</i> + 1)<i>r<sub>e</sub></i></span>，可作為快速驗算依據：<span class=\"math\">101 × 24.75 Ω = 2.5 kΩ</span>。"
        ],
        "finalAnswer": "g_m = 40 mA/V，r_e ≈ 25 Ω，r_π = 2.5 kΩ，輸出訊號電壓峰值 = 1 V（A_v = −200 V/V）"
      }
    },
    {
      "id": "p6.30",
      "kind": "problem",
      "number": "6.30",
      "section": "6.2",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "BJT 參數綜合換算",
        "直流電流增益 α 與 β",
        "小訊號參數關係"
      ],
      "keywords": "6.30 BJT table alpha beta IC IE IB gm re rpi 參數換算表 綜合練習",
      "enProblem": "<p>The table above summarizes some of the basic attributes of a number of BJTs of different types, operating as amplifiers under various conditions. Provide the missing entries.</p><div class=\"formula-table-wrap\"><table class=\"formula-table\"><thead><tr><th>Transistor</th><th>a</th><th>b</th><th>c</th><th>d</th><th>e</th><th>f</th><th>g</th></tr></thead><tbody><tr><th>α</th><td>1.000</td><td></td><td></td><td></td><td></td><td>0.90</td><td></td></tr><tr><th>β</th><td></td><td>100</td><td></td><td>∞</td><td></td><td></td><td></td></tr><tr><th><span class=\"math\"><i>I</i><sub>C</sub></span> (mA)</th><td>1.00</td><td></td><td>1.00</td><td></td><td></td><td>5</td><td></td></tr><tr><th><span class=\"math\"><i>I</i><sub>E</sub></span> (mA)</th><td></td><td>1.00</td><td></td><td></td><td></td><td></td><td>1.10</td></tr><tr><th><span class=\"math\"><i>I</i><sub>B</sub></span> (mA)</th><td></td><td></td><td>0.020</td><td></td><td></td><td></td><td></td></tr><tr><th><span class=\"math\"><i>g</i><sub>m</sub></span> (mA/V)</th><td></td><td></td><td></td><td>25</td><td></td><td></td><td></td></tr><tr><th><span class=\"math\"><i>r</i><sub>e</sub></span> (Ω)</th><td></td><td></td><td></td><td></td><td>100</td><td></td><td></td></tr><tr><th><span class=\"math\"><i>r</i><sub>π</sub></span> (Ω)</th><td></td><td></td><td></td><td></td><td>10.1 kΩ</td><td></td><td>700</td></tr></tbody></table></div>",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_30_prob.webp",
          "caption": "課本原題 Problem 6.30"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_30_prob.webp",
          "caption": "課本原題 Problem 6.30"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_30_sol.webp",
          "caption": "官方解答手冊 6.30"
        }
      ],
      "zhTranslation": "上表彙整了數個不同類型 BJT 在各種條件下作為放大器運作時的基本特性參數。試補全表中遺漏的空格。<br>已知各行由上至下依序為：<span class=\"math\"><i>α</i>, <i>β</i>, <i>I<sub>C</sub></i> (mA), <i>I<sub>E</sub></i> (mA), <i>I<sub>B</sub></i> (mA), <i>g<sub>m</sub></i> (mA/V), <i>r<sub>e</sub></i> (Ω), <i>r<sub>π</sub></i> (Ω)</span>，已知條件分別為：<br><b>a：</b><span class=\"math\"><i>α</i> = 1.000, <i>I<sub>C</sub></i> = 1.00 mA</span><br><b>b：</b><span class=\"math\"><i>β</i> = 100, <i>I<sub>E</sub></i> = 1.00 mA</span><br><b>c：</b><span class=\"math\"><i>I<sub>C</sub></i> = 1.00 mA, <i>I<sub>B</sub></i> = 0.020 mA</span><br><b>d：</b><span class=\"math\"><i>β</i> = ∞, <i>r<sub>e</sub></i> = 25 Ω</span><br><b>e：</b><span class=\"math\"><i>r<sub>e</sub></i> = 100 Ω, <i>r<sub>π</sub></i> = 10.1 kΩ</span><br><b>f：</b><span class=\"math\"><i>α</i> = 0.900, <i>I<sub>E</sub></i> = 5 mA</span><br><b>g：</b><span class=\"math\"><i>I<sub>B</sub></i> = 1.10 mA, <i>g<sub>m</sub></i> = 700 mA/V</span>",
      "zhHint": "熟記核心換算式：<span class=\"math\"><i>α</i> = <i>β</i>/(<i>β</i>+1)</span>、<span class=\"math\"><i>I<sub>C</sub></i> = <i>αI<sub>E</sub></i> = <i>βI<sub>B</sub></i></span>、<span class=\"math\"><i>g<sub>m</sub></i> = <i>I<sub>C</sub></i>/<i>V<sub>T</sub></i></span>、<span class=\"math\"><i>r<sub>e</sub></i> = <i>V<sub>T</sub></i>/<i>I<sub>E</sub></i></span>、<span class=\"math\"><i>r<sub>π</sub></i> = <i>β</i>/<i>g<sub>m</sub></i> = (<i>β</i>+1)<i>r<sub>e</sub></i></span>（取 <span class=\"math\"><i>V<sub>T</sub></i> = 25 mV</span>）。",
      "zhGuide": {
        "concept": "只要掌握任兩個獨立參數（一組電流增益關係與一組偏壓電流準位），即可利用 BJT 的直流與小訊號恆等式完整推出其餘六個參數。",
        "steps": [
          {
            "title": "步驟 1：電晶體 a、b、c、d 參數計算",
            "html": "取 <span class=\"math\"><i>V<sub>T</sub></i> = 25 mV = 0.025 V</span>：<br>• <b>a</b>（<span class=\"math\"><i>α</i> = 1.000, <i>I<sub>C</sub></i> = 1.00 mA</span>）：<span class=\"math\"><i>β</i> = ∞</span>，<span class=\"math\"><i>I<sub>E</sub></i> = 1.00 mA</span>，<span class=\"math\"><i>I<sub>B</sub></i> = 0</span>，<span class=\"math\"><i>g<sub>m</sub></i> = 1.00/0.025 = 40 mA/V</span>，<span class=\"math\"><i>r<sub>e</sub></i> = 25/1.00 = 25 Ω</span>，<span class=\"math\"><i>r<sub>π</sub></i> = ∞</span>。<br>• <b>b</b>（<span class=\"math\"><i>β</i> = 100, <i>I<sub>E</sub></i> = 1.00 mA</span>）：<span class=\"math\"><i>α</i> = 100/101 = 0.990</span>，<span class=\"math\"><i>I<sub>C</sub></i> = 0.99 mA</span>，<span class=\"math\"><i>I<sub>B</sub></i> = 1.00/101 ≈ 0.010 mA</span>，<span class=\"math\"><i>g<sub>m</sub></i> = 0.99/0.025 = 39.6 mA/V</span>，<span class=\"math\"><i>r<sub>e</sub></i> = 25/1.00 = 25 Ω</span>，<span class=\"math\"><i>r<sub>π</sub></i> = 100/39.6 = 2.525 kΩ</span>。<br>• <b>c</b>（<span class=\"math\"><i>I<sub>C</sub></i> = 1.00 mA, <i>I<sub>B</sub></i> = 0.020 mA</span>）：<span class=\"math\"><i>β</i> = 1.00/0.020 = 50</span>，<span class=\"math\"><i>α</i> = 50/51 = 0.980</span>，<span class=\"math\"><i>I<sub>E</sub></i> = 1.02 mA</span>，<span class=\"math\"><i>g<sub>m</sub></i> = 40 mA/V</span>，<span class=\"math\"><i>r<sub>e</sub></i> = 25/1.02 = 24.5 Ω</span>，<span class=\"math\"><i>r<sub>π</sub></i> = 50/40 = 1.25 kΩ</span>。<br>• <b>d</b>（<span class=\"math\"><i>β</i> = ∞, <i>r<sub>e</sub></i> = 25 Ω</span>）：<span class=\"math\"><i>α</i> = 1</span>，<span class=\"math\"><i>I<sub>E</sub></i> = 25/25 = 1.00 mA</span>，<span class=\"math\"><i>I<sub>C</sub></i> = 1.00 mA</span>，<span class=\"math\"><i>I<sub>B</sub></i> = 0</span>，<span class=\"math\"><i>g<sub>m</sub></i> = 40 mA/V</span>，<span class=\"math\"><i>r<sub>π</sub></i> = ∞</span>。"
          },
          {
            "title": "步驟 2：電晶體 e、f、g 參數計算",
            "html": "• <b>e</b>（<span class=\"math\"><i>r<sub>e</sub></i> = 100 Ω, <i>r<sub>π</sub></i> = 10.1 kΩ</span>）：<span class=\"math\"><i>β</i> + 1 = <i>r<sub>π</sub></i>/<i>r<sub>e</sub></i> = 101 ⇒ <i>β</i> = 100</span>，<span class=\"math\"><i>α</i> = 0.990</span>，<span class=\"math\"><i>I<sub>E</sub></i> = 25/100 = 0.25 mA</span>，<span class=\"math\"><i>I<sub>C</sub></i> = 0.99 × 0.25 = 0.248 mA</span>，<span class=\"math\"><i>I<sub>B</sub></i> = 0.25 − 0.248 = 0.002 mA</span>，<span class=\"math\"><i>g<sub>m</sub></i> = 0.248/0.025 = 9.92 mA/V</span>。<br>• <b>f</b>（<span class=\"math\"><i>α</i> = 0.900, <i>I<sub>E</sub></i> = 5 mA</span>）：<span class=\"math\"><i>β</i> = 0.9/(1 − 0.9) = 9</span>，<span class=\"math\"><i>I<sub>C</sub></i> = 0.9 × 5 = 4.5 mA</span>，<span class=\"math\"><i>I<sub>B</sub></i> = 5 − 4.5 = 0.5 mA</span>，<span class=\"math\"><i>g<sub>m</sub></i> = 4.5/0.025 = 180 mA/V</span>，<span class=\"math\"><i>r<sub>e</sub></i> = 25/5 = 5 Ω</span>，<span class=\"math\"><i>r<sub>π</sub></i> = 9/180 = 50 Ω</span>。<br>• <b>g</b>（<span class=\"math\"><i>I<sub>B</sub></i> = 1.10 mA, <i>g<sub>m</sub></i> = 700 mA/V</span>）：<span class=\"math\"><i>I<sub>C</sub></i> = 700 × 0.025 = 17.5 mA</span>，<span class=\"math\"><i>β</i> = 17.5/1.10 = 15.9</span>，<span class=\"math\"><i>I<sub>E</sub></i> = 17.5 + 1.10 = 18.6 mA</span>，<span class=\"math\"><i>α</i> = 17.5/18.6 ≈ 0.940</span>，<span class=\"math\"><i>r<sub>e</sub></i> = 25/18.6 = 1.34 Ω</span>，<span class=\"math\"><i>r<sub>π</sub></i> = 15.9/700 = 22.7 Ω</span>。"
          },
          {
            "title": "步驟 3：完整數值對照表",
            "html": "<div class=\"formula-table-wrap\"><table class=\"formula-table\"><thead><tr><th>Transistor</th><th>a</th><th>b</th><th>c</th><th>d</th><th>e</th><th>f</th><th>g</th></tr></thead><tbody><tr><td><i>α</i></td><td>1.000</td><td>0.990</td><td>0.980</td><td>1</td><td>0.990</td><td>0.900</td><td>0.940</td></tr><tr><td><i>β</i></td><td>∞</td><td>100</td><td>50</td><td>∞</td><td>100</td><td>9</td><td>15.9</td></tr><tr><td><i>I<sub>C</sub></i> (mA)</td><td>1.00</td><td>0.99</td><td>1.00</td><td>1.00</td><td>0.248</td><td>4.5</td><td>17.5</td></tr><tr><td><i>I<sub>E</sub></i> (mA)</td><td>1.00</td><td>1.00</td><td>1.02</td><td>1.00</td><td>0.25</td><td>5</td><td>18.6</td></tr><tr><td><i>I<sub>B</sub></i> (mA)</td><td>0</td><td>0.010</td><td>0.020</td><td>0</td><td>0.002</td><td>0.5</td><td>1.10</td></tr><tr><td><i>g<sub>m</sub></i> (mA/V)</td><td>40</td><td>39.6</td><td>40</td><td>40</td><td>9.92</td><td>180</td><td>700</td></tr><tr><td><i>r<sub>e</sub></i> (Ω)</td><td>25</td><td>25</td><td>24.5</td><td>25</td><td>100</td><td>5</td><td>1.34</td></tr><tr><td><i>r<sub>π</sub></i> (Ω)</td><td>∞</td><td>2.525 k</td><td>1.25 k</td><td>∞</td><td>10.1 k</td><td>50</td><td>22.7</td></tr></tbody></table></div>"
          }
        ],
        "pitfalls": [
          "當題目只給 <span class=\"math\"><i>r<sub>e</sub></i></span> 與 <span class=\"math\"><i>r<sub>π</sub></i></span>（如電晶體 e）時，最快的切入點是利用 <span class=\"math\"><i>r<sub>π</sub></i>/<i>r<sub>e</sub></i> = <i>β</i> + 1</span>，不可誤以為等於 <span class=\"math\"><i>β</i></span>。",
          "求 <span class=\"math\"><i>r<sub>e</sub></i></span> 時用的是射極電流 <span class=\"math\"><i>I<sub>E</sub></i></span>（<span class=\"math\"><i>V<sub>T</sub></i>/<i>I<sub>E</sub></i></span>），而求 <span class=\"math\"><i>g<sub>m</sub></i></span> 時用的是集極電流 <span class=\"math\"><i>I<sub>C</sub></i></span>（<span class=\"math\"><i>I<sub>C</sub></i>/<i>V<sub>T</sub></i></span>）；當 <span class=\"math\"><i>β</i></span> 較小時（如 f、g）兩者差別非常顯著。"
        ],
        "finalAnswer": "a: α=1.000, β=∞, I_C=1.00 mA, I_E=1.00 mA, I_B=0, g_m=40 mA/V, r_e=25 Ω, r_π=∞；b: α=0.990, I_C=0.99 mA, I_B=0.010 mA, g_m=39.6 mA/V, r_e=25 Ω, r_π=2.525 kΩ；c: α=0.980, β=50, I_E=1.02 mA, g_m=40 mA/V, r_e=24.5 Ω, r_π=1.25 kΩ；d: α=1, I_C=1.00 mA, I_E=1.00 mA, I_B=0, g_m=40 mA/V, r_π=∞；e: α=0.990, β=100, I_C=0.248 mA, I_E=0.25 mA, I_B=0.002 mA, g_m=9.92 mA/V；f: β=9, I_C=4.5 mA, I_B=0.5 mA, g_m=180 mA/V, r_e=5 Ω, r_π=50 Ω；g: α=0.940, β=15.9, I_C=17.5 mA, I_E=18.6 mA, r_e=1.34 Ω, r_π=22.7 Ω"
      }
    },
    {
      "id": "p6.31",
      "kind": "problem",
      "number": "6.31",
      "section": "6.2",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "BJT 小訊號參數",
        "混合 π 模型",
        "T 型模型"
      ],
      "keywords": "BJT small-signal model hybrid-pi T-model gm rpi ro re alpha beta Early voltage 小訊號模型 參數計算",
      "enProblem": "A BJT is biased to operate in the active mode at a dc collector current of <span class=\"math\">1 mA</span>. It has a <span class=\"math\"><i>β</i></span> of 100 and <span class=\"math\"><i>V</i><sub>A</sub></span> of <span class=\"math\">100 V</span>. Give the four small-signal models (Figs. 6.26 and 6.28) of the BJT complete with the values of their parameters.",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_31_prob.webp",
          "caption": "課本原題 Problem 6.31"
        },
        {
          "src": "./assets/electronics-ch6/p6_31_prob_2.webp",
          "caption": "課本原題 Problem 6.31（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_31_prob.webp",
          "caption": "課本原題 Problem 6.31"
        },
        {
          "src": "./assets/electronics-ch6/p6_31_prob_2.webp",
          "caption": "課本原題 Problem 6.31（續 2）"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_31_sol.webp",
          "caption": "官方解答手冊 6.31"
        },
        {
          "src": "./assets/electronics-ch6/p6_31_sol_fig.webp",
          "caption": "官方解答附圖（Problem 6.31）"
        }
      ],
      "zhTranslation": "一個雙極性接面電晶體（BJT）被偏壓於主動區（active mode），其直流集極電流為 <span class=\"math\">1 mA</span>，且 <span class=\"math\"><i>β</i> = 100</span>、<span class=\"math\"><i>V</i><sub>A</sub> = 100 V</span>。請畫出該 BJT 的四種小訊號等效模型（對應課本 Fig. 6.26 與 Fig. 6.28），並完整標示出各項模型參數值。",
      "zhHint": "先由直流工作點 <span class=\"math\"><i>I</i><sub>C</sub></span>、<span class=\"math\"><i>β</i></span>、<span class=\"math\"><i>V</i><sub>A</sub></span>（並取 <span class=\"math\"><i>V</i><sub>T</sub> = 25 mV</span>）算出 <span class=\"math\"><i>g</i><sub>m</sub></span>、<span class=\"math\"><i>r</i><sub>π</sub></span>、<span class=\"math\"><i>r</i><sub>o</sub></span>、<span class=\"math\"><i>α</i></span> 與 <span class=\"math\"><i>r</i><sub>e</sub></span>，再分別填入兩種混合 π 模型與兩種 T 型模型中。",
      "zhGuide": {
        "concept": "主動區 BJT 的四種小訊號等效模型（混合 π 模型與 T 型模型各有電壓控制電流源與電流控制電流源兩種形式）描述的是同一元件的線性化行為，其參數皆由直流偏壓電流 <span class=\"math\"><i>I</i><sub>C</sub></span> 與元件參數 <span class=\"math\"><i>β</i></span>、<span class=\"math\"><i>V</i><sub>A</sub></span> 決定。",
        "steps": [
          {
            "title": "步驟 1：計算轉導 <span class=\"math\"><i>g</i><sub>m</sub></span>、輸入電阻 <span class=\"math\"><i>r</i><sub>π</sub></span> 與輸出電阻 <span class=\"math\"><i>r</i><sub>o</sub></span>",
            "html": "取室溫熱電壓 <span class=\"math\"><i>V</i><sub>T</sub> = 25 mV = 0.025 V</span>，由 <span class=\"math\"><i>I</i><sub>C</sub> = 1 mA</span>、<span class=\"math\"><i>β</i> = 100</span>、<span class=\"math\"><i>V</i><sub>A</sub> = 100 V</span> 可得：<span class=\"math-block\"><i>g</i><sub>m</sub> = <span class=\"frac\"><span><i>I</i><sub>C</sub></span><span><i>V</i><sub>T</sub></span></span> = <span class=\"frac\"><span>1 mA</span><span>0.025 V</span></span> = 40 mA/V</span><span class=\"math-block\"><i>r</i><sub>π</sub> = <span class=\"frac\"><span><i>β</i></span><span><i>g</i><sub>m</sub></span></span> = <span class=\"frac\"><span>100</span><span>40 mA/V</span></span> = 2.5 kΩ</span><span class=\"math-block\"><i>r</i><sub>o</sub> = <span class=\"frac\"><span><i>V</i><sub>A</sub></span><span><i>I</i><sub>C</sub></span></span> = <span class=\"frac\"><span>100 V</span><span>1 mA</span></span> = 100 kΩ</span>"
          },
          {
            "title": "步驟 2：計算共基極電流增益 <span class=\"math\"><i>α</i></span> 與射極電阻 <span class=\"math\"><i>r</i><sub>e</sub></span>",
            "html": "利用 <span class=\"math\"><i>α</i></span> 與 <span class=\"math\"><i>β</i></span> 的關係及射極電流 <span class=\"math\"><i>I</i><sub>E</sub> = <i>I</i><sub>C</sub> / <i>α</i></span>：<span class=\"math-block\"><i>α</i> = <span class=\"frac\"><span><i>β</i></span><span><i>β</i> + 1</span></span> = <span class=\"frac\"><span>100</span><span>100 + 1</span></span> ≈ 0.99</span><span class=\"math-block\"><i>r</i><sub>e</sub> = <span class=\"frac\"><span><i>V</i><sub>T</sub></span><span><i>I</i><sub>E</sub></span></span> = <span class=\"frac\"><span><i>α</i><i>V</i><sub>T</sub></span><span><i>I</i><sub>C</sub></span></span> = <span class=\"frac\"><span>0.99 × 25 mV</span><span>1 mA</span></span> = 24.75 Ω</span>"
          },
          {
            "title": "步驟 3：整理四種小訊號等效模型與參數標示",
            "html": "四種模型皆在集極（C）與射極（E）之間並聯輸出電阻 <span class=\"math\"><i>r</i><sub>o</sub> = 100 kΩ</span>：<br>1. <b>混合 π 電壓控制電流源模型</b>：B–E 間接 <span class=\"math\"><i>r</i><sub>π</sub> = 2.5 kΩ</span>（跨壓為 <span class=\"math\"><i>v</i><sub>π</sub></span>），C–E 間受控電流源為 <span class=\"math\"><i>g</i><sub>m</sub><i>v</i><sub>π</sub></span>（<span class=\"math\"><i>g</i><sub>m</sub> = 40 mA/V</span>），並聯 <span class=\"math\"><i>r</i><sub>o</sub> = 100 kΩ</span>。<br>2. <b>混合 π 電流控制電流源模型</b>：B–E 間接 <span class=\"math\"><i>r</i><sub>π</sub> = 2.5 kΩ</span>（流入電流為 <span class=\"math\"><i>i</i><sub>b</sub></span>），C–E 間受控電流源為 <span class=\"math\"><i>β</i><i>i</i><sub>b</sub></span>（<span class=\"math\"><i>β</i> = 100</span>），並聯 <span class=\"math\"><i>r</i><sub>o</sub> = 100 kΩ</span>。<br>3. <b>T 型電壓控制電流源模型</b>：B–E 間接 <span class=\"math\"><i>r</i><sub>e</sub> = 24.75 Ω</span>（跨壓為 <span class=\"math\"><i>v</i><sub>π</sub></span>），C–B 間受控電流源為 <span class=\"math\"><i>g</i><sub>m</sub><i>v</i><sub>π</sub></span>（<span class=\"math\"><i>g</i><sub>m</sub> = 40 mA/V</span>），C–E 間跨接 <span class=\"math\"><i>r</i><sub>o</sub> = 100 kΩ</span>。<br>4. <b>T 型電流控制電流源模型</b>：B–E 間接 <span class=\"math\"><i>r</i><sub>e</sub> = 24.75 Ω</span>（向下電流為 <span class=\"math\"><i>i</i></span>），C–B 間受控電流源為 <span class=\"math\"><i>α</i><i>i</i></span>（<span class=\"math\"><i>α</i> = 0.99</span>），C–E 間跨接 <span class=\"math\"><i>r</i><sub>o</sub> = 100 kΩ</span>。"
          }
        ],
        "pitfalls": [
          "計算 <span class=\"math\"><i>r</i><sub>e</sub></span> 時容易誤用 <span class=\"math\"><i>V</i><sub>T</sub> / <i>I</i><sub>C</sub> = 25 Ω</span>；題目已明確給出 <span class=\"math\"><i>β</i> = 100</span>，因此應使用 <span class=\"math\"><i>r</i><sub>e</sub> = <i>α</i><i>V</i><sub>T</sub> / <i>I</i><sub>C</sub> = 24.75 Ω</span>。",
          "題目給定 <span class=\"math\"><i>V</i><sub>A</sub> = 100 V</span>，四個小訊號模型中都必須包含 C–E 間的輸出電阻 <span class=\"math\"><i>r</i><sub>o</sub> = 100 kΩ</span>，不可遺漏。"
        ],
        "finalAnswer": "gm = 40 mA/V, r_π = 2.5 kΩ, r_o = 100 kΩ, α = 0.99, r_e = 24.75 Ω, β = 100"
      }
    },
    {
      "id": "p6.32",
      "kind": "problem",
      "number": "6.32",
      "section": "6.2",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "共基極放大器",
        "T 型小訊號模型",
        "直流工作點與增益"
      ],
      "keywords": "common-base amplifier CB T-model re dc collector voltage gain 共基極 直流集極電壓 電壓增益",
      "enProblem": "The transistor amplifier in Fig. P6.32 is biased with a current source <span class=\"math\"><i>I</i></span> and has a very high <span class=\"math\"><i>β</i></span>. Find the dc voltage at the collector, <span class=\"math\"><i>V</i><sub>C</sub></span>. Also, find the value of <span class=\"math\"><i>r</i><sub>e</sub></span>. Replace the transistor with the T model of Fig. 6.27(b) (note that the dc current source <span class=\"math\"><i>I</i></span> should be replaced with an open circuit). Hence find the voltage gain <span class=\"math\"><i>v</i><sub>c</sub>/<i>v</i><sub>i</sub></span>.",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_32.webp",
          "caption": "原題電路圖 Figure P6.32"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_34.webp",
          "caption": "原題電路圖 Figure P6.34"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_27.webp",
          "caption": "參考課本原圖 Figure 6.27"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_32_prob.webp",
          "caption": "課本原題 Problem 6.32"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_32_prob.webp",
          "caption": "課本原題 Problem 6.32"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_32.webp",
          "caption": "原題電路圖 Figure P6.32"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_34.webp",
          "caption": "原題電路圖 Figure P6.34"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_27.webp",
          "caption": "參考課本原圖 Figure 6.27"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_32_sol.webp",
          "caption": "官方解答手冊 6.32"
        },
        {
          "src": "./assets/electronics-ch6/p6_32_sol_2.webp",
          "caption": "官方解答手冊 6.32（續 2）"
        }
      ],
      "zhTranslation": "如圖 P6.32 所示的電晶體放大器以電流源 <span class=\"math\"><i>I</i></span> 偏壓，且電晶體具有極高的 <span class=\"math\"><i>β</i></span> 值。<br>(a) 求集極的直流電壓 <span class=\"math\"><i>V</i><sub>C</sub></span>。<br>(b) 求小訊號射極電阻 <span class=\"math\"><i>r</i><sub>e</sub></span>。<br>(c) 以 Fig. 6.27(b) 的 T 型模型取代電晶體（注意：直流電流源 <span class=\"math\"><i>I</i></span> 應視為開路），進而求出小訊號電壓增益 <span class=\"math\"><i>v</i><sub>c</sub> / <i>v</i><sub>i</sub></span>。",
      "zhHint": "先利用高 <span class=\"math\"><i>β</i></span> 近似（<span class=\"math\"><i>I</i><sub>C</sub> ≈ <i>I</i><sub>E</sub> = <i>I</i></span>）做直流分析求 <span class=\"math\"><i>V</i><sub>C</sub></span> 與 <span class=\"math\"><i>r</i><sub>e</sub></span>；交流分析時將直流電源接地、耦合電容短路、直流電流源開路，並選用 T 型模型。",
      "zhGuide": {
        "concept": "圖 P6.32 為基極接地、射極輸入、集極輸出的共基極（Common-Base, CB）放大器；由於基極交流接地且輸入直接進入射極，採用 T 型小訊號模型最容易直接寫出射極電流與增益。",
        "steps": [
          {
            "title": "步驟 1：直流分析求 <span class=\"math\"><i>V</i><sub>C</sub></span> 與 <span class=\"math\"><i>r</i><sub>e</sub></span>",
            "html": "由圖 P6.32 可知射極偏壓電流源為 <span class=\"math\"><i>I</i> = 0.2 mA</span>。因電晶體 <span class=\"math\"><i>β</i></span> 極高（<span class=\"math\"><i>α</i> ≈ 1</span>），故 <span class=\"math\"><i>I</i><sub>C</sub> ≈ <i>I</i><sub>E</sub> = 0.2 mA</span>。集極經 <span class=\"math\">10 kΩ</span> 電阻接至 <span class=\"math\">+3 V</span> 電源，因此：<span class=\"math-block\"><i>V</i><sub>C</sub> = 3 − 0.2 × 10 = 1 V</span>小訊號射極電阻 <span class=\"math\"><i>r</i><sub>e</sub></span> 為：<span class=\"math-block\"><i>r</i><sub>e</sub> = <span class=\"frac\"><span><i>V</i><sub>T</sub></span><span><i>I</i><sub>E</sub></span></span> = <span class=\"frac\"><span>25 mV</span><span>0.2 mA</span></span> = 125 Ω = 0.125 kΩ</span>"
          },
          {
            "title": "步驟 2：建立 T 型小訊號等效電路並求電壓增益 <span class=\"math\"><i>v</i><sub>c</sub> / <i>v</i><sub>i</sub></span>",
            "html": "交流等效下，<span class=\"math\">+3 V</span> 電源接地、耦合電容視為短路、直流電流源 <span class=\"math\"><i>I</i></span> 開路，並以 T 型模型取代 BJT（<span class=\"math\"><i>α</i><i>i</i><sub>e</sub> ≈ <i>i</i><sub>e</sub></span>）。設向下離開射極之小訊號電流為 <span class=\"math\"><i>i</i><sub>e</sub></span>，因基極接地且輸入電壓 <span class=\"math\"><i>v</i><sub>i</sub></span> 直接加在射極：<span class=\"math-block\"><i>i</i><sub>e</sub> = −<span class=\"frac\"><span><i>v</i><sub>i</sub></span><span><i>r</i><sub>e</sub></span></span> = −<span class=\"frac\"><span><i>v</i><sub>i</sub></span><span>0.125 kΩ</span></span></span>集極受控電流源 <span class=\"math\"><i>α</i><i>i</i><sub>e</sub> ≈ <i>i</i><sub>e</sub></span> 自集極流向基極，故集極輸出電壓為：<span class=\"math-block\"><i>v</i><sub>c</sub> = −<i>i</i><sub>e</sub> × 10 kΩ</span>將 <span class=\"math\"><i>i</i><sub>e</sub></span> 代入，得同相電壓增益：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>c</sub></span><span><i>v</i><sub>i</sub></span></span> = <span class=\"frac\"><span>10 kΩ</span><span>0.125 kΩ</span></span> = 80 V/V</span>"
          }
        ],
        "pitfalls": [
          "共基極放大器為「正增益」（同相放大），輸出 <span class=\"math\"><i>v</i><sub>c</sub> / <i>v</i><sub>i</sub> = +80 V/V</span>，別與共射極放大器的負號混淆。",
          "小訊號分析時，理想的直流電流源 <span class=\"math\"><i>I</i></span> 必須視為開路（無限大交流阻抗），不可誤接地。"
        ],
        "finalAnswer": "V_C = 1 V, r_e = 125 Ω, v_c / v_i = 80 V/V"
      }
    },
    {
      "id": "p6.33",
      "kind": "problem",
      "number": "6.33",
      "section": "6.2",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "共射極放大器",
        "混合 π 模型",
        "總電壓增益推導"
      ],
      "keywords": "common-emitter hybrid-pi Rin transmission overall voltage gain Rsig 共射極 混合π 輸入電阻 總增益",
      "enProblem": "Figure P6.33 shows the circuit of an amplifier fed with a signal source <span class=\"math\"><i>v</i><sub>sig</sub></span> with a source resistance <span class=\"math\"><i>R</i><sub>sig</sub></span>. The bias circuitry is not shown. Replace the BJT with its hybrid-<span class=\"math\"><i>π</i></span> equivalent circuit of Fig. 6.25(a). Find the input resistance <span class=\"math\"><i>R</i><sub>in</sub> ≡ <i>v</i><sub>π</sub>/<i>i</i><sub>b</sub></span>, the voltage transmission from source to amplifier input, <span class=\"math\"><i>v</i><sub>π</sub>/<i>v</i><sub>sig</sub></span>, and the voltage gain from base to collector, <span class=\"math\"><i>v</i><sub>o</sub>/<i>v</i><sub>π</sub></span>. Use these to show that the overall voltage gain <span class=\"math\"><i>v</i><sub>o</sub>/<i>v</i><sub>sig</sub></span> is given by<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = −<span class=\"frac\"><span><i>βR</i><sub>C</sub></span><span><i>r</i><sub>π</sub> + <i>R</i><sub>sig</sub></span></span></span>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_33.webp",
          "caption": "原題電路圖 Figure P6.33"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_35.webp",
          "caption": "原題電路圖 Figure P6.35"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_25.webp",
          "caption": "參考課本原圖 Figure 6.25"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_33_prob.webp",
          "caption": "課本原題 Problem 6.33"
        },
        {
          "src": "./assets/electronics-ch6/p6_33_prob_2.webp",
          "caption": "課本原題 Problem 6.33（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_33_prob.webp",
          "caption": "課本原題 Problem 6.33"
        },
        {
          "src": "./assets/electronics-ch6/p6_33_prob_2.webp",
          "caption": "課本原題 Problem 6.33（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_33.webp",
          "caption": "原題電路圖 Figure P6.33"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_35.webp",
          "caption": "原題電路圖 Figure P6.35"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_25.webp",
          "caption": "參考課本原圖 Figure 6.25"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_33_sol.webp",
          "caption": "官方解答手冊 6.33"
        },
        {
          "src": "./assets/electronics-ch6/p6_33_sol_2.webp",
          "caption": "官方解答手冊 6.33（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_33_sol_fig.webp",
          "caption": "官方解答附圖（Problem 6.33）"
        }
      ],
      "zhTranslation": "圖 P6.33 所示為一個由具內阻 <span class=\"math\"><i>R</i><sub>sig</sub></span> 的訊號源 <span class=\"math\"><i>v</i><sub>sig</sub></span> 所驅動的放大器電路（偏壓電路未繪出）。請以 Fig. 6.25(a) 的混合 π 等效電路取代電晶體，求出輸入電阻 <span class=\"math\"><i>R</i><sub>in</sub> ≡ <i>v</i><sub>π</sub> / <i>i</i><sub>b</sub></span>、從訊號源至放大器輸入端的電壓傳遞比 <span class=\"math\"><i>v</i><sub>π</sub> / <i>v</i><sub>sig</sub></span>，以及從基極至集極的電壓增益 <span class=\"math\"><i>v</i><sub>o</sub> / <i>v</i><sub>π</sub></span>。並利用上述結果證明整體電壓增益 <span class=\"math\"><i>v</i><sub>o</sub> / <i>v</i><sub>sig</sub></span> 為：<br><span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = −<span class=\"frac\"><span><i>β</i><i>R</i><sub>C</sub></span><span><i>r</i><sub>π</sub> + <i>R</i><sub>sig</sub></span></span></span>",
      "zhHint": "將 BJT 換成無 <span class=\"math\"><i>r</i><sub>o</sub></span> 的基本混合 π 模型（輸入端為 <span class=\"math\"><i>r</i><sub>π</sub></span>、輸出端為 <span class=\"math\"><i>g</i><sub>m</sub><i>v</i><sub>π</sub></span>），分別求分壓與輸出級增益後相乘，並利用 <span class=\"math\"><i>g</i><sub>m</sub><i>r</i><sub>π</sub> = <i>β</i></span> 化簡。",
      "zhGuide": {
        "concept": "計入訊號源內阻 <span class=\"math\"><i>R</i><sub>sig</sub></span> 後，共射極放大器的整體電壓增益可拆解為「輸入端分壓衰減 <span class=\"math\"><i>v</i><sub>π</sub> / <i>v</i><sub>sig</sub></span>」與「核心放大級增益 <span class=\"math\"><i>v</i><sub>o</sub> / <i>v</i><sub>π</sub></span>」兩級之乘積。",
        "steps": [
          {
            "title": "步驟 1：求輸入電阻 <span class=\"math\"><i>R</i><sub>in</sub></span> 與輸入分壓比 <span class=\"math\"><i>v</i><sub>π</sub> / <i>v</i><sub>sig</sub></span>",
            "html": "以混合 π 模型（Fig. 6.25(a)）取代 BJT 後，射極接地，因此從基極看入的輸入端只有電阻 <span class=\"math\"><i>r</i><sub>π</sub></span> 接地：<span class=\"math-block\"><i>R</i><sub>in</sub> ≡ <span class=\"frac\"><span><i>v</i><sub>π</sub></span><span><i>i</i><sub>b</sub></span></span> = <i>r</i><sub>π</sub></span>訊號源 <span class=\"math\"><i>v</i><sub>sig</sub></span> 經由 <span class=\"math\"><i>R</i><sub>sig</sub></span> 與 <span class=\"math\"><i>r</i><sub>π</sub></span> 分壓得到 <span class=\"math\"><i>v</i><sub>π</sub></span>：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>π</sub></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span><i>r</i><sub>π</sub></span><span><i>r</i><sub>π</sub> + <i>R</i><sub>sig</sub></span></span></span>"
          },
          {
            "title": "步驟 2：求基極至集極電壓增益 <span class=\"math\"><i>v</i><sub>o</sub> / <i>v</i><sub>π</sub></span>",
            "html": "在輸出端，受控電流源 <span class=\"math\"><i>g</i><sub>m</sub><i>v</i><sub>π</sub></span> 流向接地，使得流出集極負載電阻 <span class=\"math\"><i>R</i><sub>C</sub></span> 的電流造成負的輸出電壓：<span class=\"math-block\"><i>v</i><sub>o</sub> = −<i>g</i><sub>m</sub><i>v</i><sub>π</sub><i>R</i><sub>C</sub></span>故從基極至集極的電壓增益為：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>π</sub></span></span> = −<i>g</i><sub>m</sub><i>R</i><sub>C</sub></span>"
          },
          {
            "title": "步驟 3：合併求證整體電壓增益 <span class=\"math\"><i>v</i><sub>o</sub> / <i>v</i><sub>sig</sub></span>",
            "html": "將兩部分相乘並利用恆等式 <span class=\"math\"><i>g</i><sub>m</sub><i>r</i><sub>π</sub> = <i>β</i></span> 化簡：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>π</sub></span></span> · <span class=\"frac\"><span><i>v</i><sub>π</sub></span><span><i>v</i><sub>sig</sub></span></span> = (−<i>g</i><sub>m</sub><i>R</i><sub>C</sub>) · <span class=\"frac\"><span><i>r</i><sub>π</sub></span><span><i>r</i><sub>π</sub> + <i>R</i><sub>sig</sub></span></span> = −<i>g</i><sub>m</sub><i>r</i><sub>π</sub> <span class=\"frac\"><span><i>R</i><sub>C</sub></span><span><i>r</i><sub>π</sub> + <i>R</i><sub>sig</sub></span></span> = −<span class=\"frac\"><span><i>β</i><i>R</i><sub>C</sub></span><span><i>r</i><sub>π</sub> + <i>R</i><sub>sig</sub></span></span></span>得證。"
          }
        ],
        "pitfalls": [
          "當題目明確要求區分訊號源電壓 <span class=\"math\"><i>v</i><sub>sig</sub></span> 與電晶體輸入電壓 <span class=\"math\"><i>v</i><sub>π</sub></span> 時，不可忽略 <span class=\"math\"><i>R</i><sub>sig</sub></span> 與 <span class=\"math\"><i>r</i><sub>π</sub></span> 之間的分壓損失。",
          "化簡最後一步別忘記關鍵關係式 <span class=\"math\"><i>g</i><sub>m</sub><i>r</i><sub>π</sub> = <i>β</i></span>。"
        ],
        "finalAnswer": "R_in = r_π, v_π / v_sig = r_π / (r_π + R_sig), v_o / v_π = −g_m R_C, v_o / v_sig = −β R_C / (r_π + R_sig)"
      }
    },
    {
      "id": "p6.34",
      "kind": "problem",
      "number": "6.34",
      "section": "6.2",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "二極體接法電晶體",
        "T 型小訊號模型",
        "小訊號電阻"
      ],
      "keywords": "diode-connected transistor T-model small-signal resistance re vBC=0 二極體接法 小訊號電阻",
      "enProblem": "Figure P6.34 shows a transistor with the collector connected to the base. The bias arrangement is not shown. Since a zero <span class=\"math\"><i>v</i><sub>BC</sub></span> implies operation in the active mode, the BJT can be replaced by one of the small-signal models of Figs. 6.25 and 6.27. Use the model of Fig. 6.27(b) and show that the resulting two-terminal device, known as a diode-connected transistor, has a small-signal resistance <span class=\"math\"><i>r</i></span> equal to <span class=\"math\"><i>r</i><sub>e</sub></span>.",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_34.webp",
          "caption": "原題電路圖 Figure P6.34"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_32.webp",
          "caption": "原題電路圖 Figure P6.32"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_33.webp",
          "caption": "原題電路圖 Figure P6.33"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_27.webp",
          "caption": "參考課本原圖 Figure 6.27"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_34_prob.webp",
          "caption": "課本原題 Problem 6.34"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_34_prob.webp",
          "caption": "課本原題 Problem 6.34"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_34.webp",
          "caption": "原題電路圖 Figure P6.34"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_32.webp",
          "caption": "原題電路圖 Figure P6.32"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_33.webp",
          "caption": "原題電路圖 Figure P6.33"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_27.webp",
          "caption": "參考課本原圖 Figure 6.27"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_34_sol.webp",
          "caption": "官方解答手冊 6.34"
        },
        {
          "src": "./assets/electronics-ch6/p6_34_sol_2.webp",
          "caption": "官方解答手冊 6.34（續 2）"
        }
      ],
      "zhTranslation": "圖 P6.34 顯示一個集極與基極短接的電晶體（偏壓電路未繪出）。由於 <span class=\"math\"><i>v</i><sub>BC</sub> = 0</span> 表示電晶體操作於主動區，因此可用 Fig. 6.25 或 Fig. 6.27 的小訊號模型取代該 BJT。請使用 Fig. 6.27(b) 的 T 型模型，證明此二極體接法電晶體（diode-connected transistor）之雙端小訊號電阻 <span class=\"math\"><i>r</i></span> 等於 <span class=\"math\"><i>r</i><sub>e</sub></span>。",
      "zhHint": "在 C–B 短接處與射極之間加上測試電壓 <span class=\"math\"><i>v</i><sub>x</sub></span>，利用 T 型模型中 <span class=\"math\"><i>v</i><sub>x</sub></span> 直接跨接於 <span class=\"math\"><i>r</i><sub>e</sub></span> 的特性，並對射極節點使用 KCL 找出 <span class=\"math\"><i>i</i><sub>x</sub></span> 與 <span class=\"math\"><i>i</i><sub>e</sub></span> 的關係。",
      "zhGuide": {
        "concept": "將 BJT 的集極與基極短接後，因 <span class=\"math\"><i>v</i><sub>BC</sub> = 0</span>（未達順偏飽和），元件仍處於主動區；由電流鏡常見的「二極體接法」看入，其小訊號等效電阻即為 <span class=\"math\"><i>r</i><sub>e</sub></span>。",
        "steps": [
          {
            "title": "步驟 1：代入 T 型模型並識別跨接電壓",
            "html": "以 Fig. 6.27(b) 的 T 型模型取代 BJT，並將基極（B）與集極（C）連接在一起，如解答附圖所示。因為 B 與 C 短路同電位，測試電壓源 <span class=\"math\"><i>v</i><sub>x</sub></span> 直接跨接於基極（B）與射極（E）之間，亦即直接跨接於電阻 <span class=\"math\"><i>r</i><sub>e</sub></span> 兩端。"
          },
          {
            "title": "步驟 2：應用 KCL 求取小訊號電阻 <span class=\"math\"><i>r</i></span>",
            "html": "流經 <span class=\"math\"><i>r</i><sub>e</sub></span> 的射極小訊號電流為：<span class=\"math-block\"><i>i</i><sub>e</sub> = <span class=\"frac\"><span><i>v</i><sub>x</sub></span><span><i>r</i><sub>e</sub></span></span></span>由整個二端網路或射極節點的電流守恆可知，從測試電壓源流入端口的總電流 <span class=\"math\"><i>i</i><sub>x</sub></span> 全部自射極流出（即 <span class=\"math\"><i>i</i><sub>x</sub> = <i>i</i><sub>e</sub></span>，因受控電流源 <span class=\"math\"><i>α</i><i>i</i><sub>e</sub></span> 與基極電流 <span class=\"math\"><i>i</i><sub>b</sub> = (1 − <i>α</i>)<i>i</i><sub>e</sub></span> 皆來自節點 C/B 並匯入射極）。因此：<span class=\"math-block\"><i>r</i> ≡ <span class=\"frac\"><span><i>v</i><sub>x</sub></span><span><i>i</i><sub>x</sub></span></span> = <span class=\"frac\"><span><i>v</i><sub>x</sub></span><span><i>i</i><sub>e</sub></span></span> = <i>r</i><sub>e</sub></span>得證。"
          }
        ],
        "pitfalls": [
          "若使用混合 π 模型推導，會得到 <span class=\"math\"><i>r</i> = <i>r</i><sub>π</sub> ∥ (1 / <i>g</i><sub>m</sub>) = <span class=\"frac\"><span><i>r</i><sub>π</sub></span><span><i>β</i> + 1</span></span> = <i>r</i><sub>e</sub></span>，結果完全一致，但本題指定用 T 型模型推導最直覺。"
        ],
        "finalAnswer": "r = r_e"
      }
    },
    {
      "id": "p6.35",
      "kind": "problem",
      "number": "6.35",
      "section": "6.2",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "共基極放大器",
        "T 型小訊號等效電路",
        "輸入電阻與電壓增益"
      ],
      "keywords": "common-base T-model alpha 0.99 Rin overall voltage gain RL RC 共基極 T型模型 總增益",
      "enProblem": "For the circuit shown in Fig. P6.35, draw a complete small-signal equivalent circuit using an appropriate T model for the BJT (use <span class=\"math\"><i>α</i> = 0.99</span>). You should show the values of all components, including the model parameters. What is the input resistance <span class=\"math\"><i>R</i><sub>in</sub></span>? Calculate the overall voltage gain <span class=\"math\">(<i>v</i><sub>o</sub>/<i>v</i><sub>sig</sub>)</span>.",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_35.webp",
          "caption": "原題電路圖 Figure P6.35"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_33.webp",
          "caption": "原題電路圖 Figure P6.33"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_25.webp",
          "caption": "參考課本原圖 Figure 6.25"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_35_prob.webp",
          "caption": "課本原題 Problem 6.35"
        },
        {
          "src": "./assets/electronics-ch6/p6_35_prob_2.webp",
          "caption": "課本原題 Problem 6.35（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_35_prob_3.webp",
          "caption": "課本原題 Problem 6.35（續 3）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_35_prob.webp",
          "caption": "課本原題 Problem 6.35"
        },
        {
          "src": "./assets/electronics-ch6/p6_35_prob_2.webp",
          "caption": "課本原題 Problem 6.35（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_35_prob_3.webp",
          "caption": "課本原題 Problem 6.35（續 3）"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_35.webp",
          "caption": "原題電路圖 Figure P6.35"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_33.webp",
          "caption": "原題電路圖 Figure P6.33"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_25.webp",
          "caption": "參考課本原圖 Figure 6.25"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_35_sol.webp",
          "caption": "官方解答手冊 6.35"
        }
      ],
      "zhTranslation": "針對圖 P6.35 所示電路，請使用適當的 BJT T 型模型（取 <span class=\"math\"><i>α</i> = 0.99</span>）繪出完整的小訊號等效電路，並標示所有元件與模型參數之數值。試問輸入電阻 <span class=\"math\"><i>R</i><sub>in</sub></span> 為何？並計算整體電壓增益 <span class=\"math\"><i>v</i><sub>o</sub> / <i>v</i><sub>sig</sub></span>。",
      "zhHint": "直流分析先由 <span class=\"math\"><i>I</i><sub>E</sub> = 0.33 mA</span> 算出 <span class=\"math\"><i>r</i><sub>e</sub></span>；交流分析時將 <span class=\"math\">+5 V</span> 接地、<span class=\"math\"><i>C</i><sub>1</sub></span> 與 <span class=\"math\"><i>C</i><sub>2</sub></span> 短路、<span class=\"math\">0.33 mA</span> 直流電流源開路，且集極負載為 <span class=\"math\"><i>R</i><sub>C</sub> ∥ <i>R</i><sub>L</sub></span>。",
      "zhGuide": {
        "concept": "共基極放大器外接負載 <span class=\"math\"><i>R</i><sub>L</sub></span> 與訊號源內阻 <span class=\"math\"><i>R</i><sub>sig</sub></span> 時，輸入端由 <span class=\"math\"><i>R</i><sub>sig</sub></span> 與 <span class=\"math\"><i>R</i><sub>in</sub> = <i>r</i><sub>e</sub></span> 串聯決定射極電流，輸出端則由集極受控電流源 <span class=\"math\"><i>α</i><i>i</i><sub>e</sub></span> 驅動並聯負載 <span class=\"math\"><i>R</i><sub>C</sub> ∥ <i>R</i><sub>L</sub></span>。",
        "steps": [
          {
            "title": "步驟 1：計算 T 型模型參數 <span class=\"math\"><i>r</i><sub>e</sub></span> 並繪製小訊號等效電路",
            "html": "由圖 P6.35 可知直流射極偏壓電流 <span class=\"math\"><i>I</i><sub>E</sub> = 0.33 mA</span>，故：<span class=\"math-block\"><i>r</i><sub>e</sub> = <span class=\"frac\"><span><i>V</i><sub>T</sub></span><span><i>I</i><sub>E</sub></span></span> = <span class=\"frac\"><span>25 mV</span><span>0.33 mA</span></span> ≈ 75 Ω</span>小訊號等效電路組成如下：耦合電容 <span class=\"math\"><i>C</i><sub>1</sub>, <i>C</i><sub>2</sub></span> 短路、<span class=\"math\">+5 V</span> 電源接地、<span class=\"math\">0.33 mA</span> 電流源開路；輸入側為 <span class=\"math\"><i>v</i><sub>sig</sub></span> 串聯 <span class=\"math\"><i>R</i><sub>sig</sub> = 75 Ω</span> 接至射極，經 <span class=\"math\"><i>r</i><sub>e</sub> = 75 Ω</span> 至接地（基極）；輸出側為受控電流源 <span class=\"math\"><i>α</i><i>i</i><sub>e</sub> = 0.99<i>i</i><sub>e</sub></span> 並聯 <span class=\"math\"><i>R</i><sub>C</sub> = 12 kΩ</span> 與 <span class=\"math\"><i>R</i><sub>L</sub> = 12 kΩ</span> 至接地。"
          },
          {
            "title": "步驟 2：求輸入電阻 <span class=\"math\"><i>R</i><sub>in</sub></span>",
            "html": "由等效電路從射極輸入端看入（直流電流源已開路，基極直接接地），可直接看出：<span class=\"math-block\"><i>R</i><sub>in</sub> = <i>r</i><sub>e</sub> = 75 Ω</span>"
          },
          {
            "title": "步驟 3：計算整體電壓增益 <span class=\"math\"><i>v</i><sub>o</sub> / <i>v</i><sub>sig</sub></span>",
            "html": "設流出射極（向下）的電流為 <span class=\"math\"><i>i</i><sub>e</sub></span>，則由輸入迴路可得：<span class=\"math-block\"><i>i</i><sub>e</sub> = −<span class=\"frac\"><span><i>v</i><sub>sig</sub></span><span><i>R</i><sub>sig</sub> + <i>r</i><sub>e</sub></span></span> = −<span class=\"frac\"><span><i>v</i><sub>sig</sub></span><span>75 Ω + 75 Ω</span></span> = −<span class=\"frac\"><span><i>v</i><sub>sig</sub></span><span>150 Ω</span></span> = −<span class=\"frac\"><span><i>v</i><sub>sig</sub></span><span>0.15 kΩ</span></span></span>輸出電壓 <span class=\"math\"><i>v</i><sub>o</sub></span> 由受控電流源流經 <span class=\"math\"><i>R</i><sub>C</sub> ∥ <i>R</i><sub>L</sub></span> 產生：<span class=\"math-block\"><i>v</i><sub>o</sub> = −<i>α</i><i>i</i><sub>e</sub>(<i>R</i><sub>C</sub> ∥ <i>R</i><sub>L</sub>) = −0.99<i>i</i><sub>e</sub> × (12 kΩ ∥ 12 kΩ) = −0.99 × 6 kΩ × <i>i</i><sub>e</sub></span>代入 <span class=\"math\"><i>i</i><sub>e</sub></span> 得：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = −0.99 × 6 × (−<span class=\"frac\"><span>1</span><span>0.15</span></span>) = 39.6 V/V</span>（註：官方解答手冊推導過程中將分子暫寫為 <span class=\"math\"><i>v</i><sub>i</sub></span>，實際即指輸入訊號源 <span class=\"math\"><i>v</i><sub>sig</sub></span>。）"
          }
        ],
        "pitfalls": [
          "若使用未四捨五入的 <span class=\"math\"><i>r</i><sub>e</sub> = 25 / 0.33 = 75.76 Ω</span> 計算，數值會略異，但教材與解答取 <span class=\"math\"><i>r</i><sub>e</sub> = 75 Ω</span> 使其剛好匹配 <span class=\"math\"><i>R</i><sub>sig</sub> = 75 Ω</span>。",
          "不要忘記輸出端負載同時包含 <span class=\"math\"><i>R</i><sub>C</sub></span> 與透過 <span class=\"math\"><i>C</i><sub>2</sub></span> 並聯的 <span class=\"math\"><i>R</i><sub>L</sub></span>，總負載電阻為 <span class=\"math\">12 kΩ ∥ 12 kΩ = 6 kΩ</span>。"
        ],
        "finalAnswer": "r_e = 75 Ω, R_in = 75 Ω, v_o / v_sig = 39.6 V/V"
      }
    },
    {
      "id": "p6.36",
      "kind": "problem",
      "number": "6.36",
      "section": "6.2",
      "ready": true,
      "essential": true,
      "design": true,
      "difficulty": 1,
      "devices": [
        "BJT"
      ],
      "topics": [
        "共基極放大器設計",
        "阻抗匹配",
        "最大線性輸出擺幅"
      ],
      "keywords": "PNP common-base design impedance matching 50 ohm RE RC active region swing 共基極設計 阻抗匹配 線性操作",
      "enProblem": "Design an amplifier using the configuration of Fig. 6.31(a). The power supplies available are <span class=\"math\">±5 V</span>. The input signal source has a resistance of <span class=\"math\">50 Ω</span>, and it is required that the amplifier input resistance match this value. (Note that <span class=\"math\"><i>R</i><sub>in</sub> = <i>r</i><sub>e</sub> ∥ <i>R</i><sub>E</sub> ≃ <i>r</i><sub>e</sub></span>.) The amplifier is to have the greatest possible voltage gain and the largest possible output signal but retain small-signal linear operation (i.e., the signal component across the base–emitter junction should be limited to no more than <span class=\"math\">10 mV</span>). Find appropriate values for <span class=\"math\"><i>R</i><sub>E</sub></span> and <span class=\"math\"><i>R</i><sub>C</sub></span>. What is the value of voltage gain realized from signal source to output?",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_3.webp",
          "caption": "參考課本原圖 Figure 6.3"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_36_prob.webp",
          "caption": "課本原題 Problem 6.36"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_36_prob.webp",
          "caption": "課本原題 Problem 6.36"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_3.webp",
          "caption": "參考課本原圖 Figure 6.3"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_36_sol.webp",
          "caption": "官方解答手冊 6.36"
        },
        {
          "src": "./assets/electronics-ch6/p6_36_sol_2.webp",
          "caption": "官方解答手冊 6.36（續 2）"
        }
      ],
      "zhTranslation": "利用課本 Fig. 6.31(a) 的共基極組態設計一個放大器。可用電源為 <span class=\"math\">±5 V</span>，輸入訊號源內阻為 <span class=\"math\">50 Ω</span>，且要求放大器輸入電阻與之匹配（注意：<span class=\"math\"><i>R</i><sub>in</sub> = <i>r</i><sub>e</sub> ∥ <i>R</i><sub>E</sub> ≈ <i>r</i><sub>e</sub></span>）。此放大器需在維持小訊號線性操作的前提下（亦即跨越射極—基極接面的訊號成分限制在 <span class=\"math\">10 mV</span> 以內），獲得盡可能大的電壓增益與最大輸出訊號。試求適當的 <span class=\"math\"><i>R</i><sub>E</sub></span> 與 <span class=\"math\"><i>R</i><sub>C</sub></span> 值，並計算從訊號源至輸出端所實現的電壓增益。",
      "zhHint": "由輸入匹配 <span class=\"math\"><i>r</i><sub>e</sub> = 50 Ω</span> 反推偏壓電流 <span class=\"math\"><i>I</i><sub>E</sub></span> 與 <span class=\"math\"><i>R</i><sub>E</sub></span>；再針對 PNP 電晶體維持主動區的集極最高容許電壓（<span class=\"math\"><i>V</i><sub>C,max</sub> = +0.4 V</span>）求取最大的 <span class=\"math\"><i>R</i><sub>C</sub></span>。",
      "zhGuide": {
        "concept": "Fig. 6.31(a) 為 PNP 共基極電阻偏壓電路；<span class=\"math\"><i>R</i><sub>in</sub> ≈ <i>r</i><sub>e</sub></span> 直接固定了直流電流 <span class=\"math\"><i>I</i><sub>E</sub></span> 與 <span class=\"math\"><i>R</i><sub>E</sub></span>，而集極電阻 <span class=\"math\"><i>R</i><sub>C</sub></span> 越高增益越大，但受限於輸出峰值不能將 PNP 推入飽和區。",
        "steps": [
          {
            "title": "步驟 1：由輸入阻抗匹配求偏壓電流 <span class=\"math\"><i>I</i><sub>E</sub></span> 與 <span class=\"math\"><i>R</i><sub>E</sub></span>",
            "html": "題目要求 <span class=\"math\"><i>R</i><sub>in</sub> ≈ <i>r</i><sub>e</sub> = 50 Ω</span>，故直流射極電流須為：<span class=\"math-block\"><i>r</i><sub>e</sub> = 50 Ω = <span class=\"frac\"><span><i>V</i><sub>T</sub></span><span><i>I</i><sub>E</sub></span></span> ⇒ <i>I</i><sub>E</sub> = <span class=\"frac\"><span>25 mV</span><span>50 Ω</span></span> = 0.5 mA</span>對於基極接地的 PNP 電晶體，射極直流電壓約為 <span class=\"math\"><i>V</i><sub>E</sub> ≈ +0.7 V</span>，連接至 <span class=\"math\">+5 V</span> 電源的射極電阻為：<span class=\"math-block\"><span class=\"frac\"><span>5 − <i>V</i><sub>E</sub></span><span><i>R</i><sub>E</sub></span></span> = 0.5 mA ⇒ <i>R</i><sub>E</sub> = <span class=\"frac\"><span>5 − 0.7</span><span>0.5 mA</span></span> = 8.6 kΩ</span>（此時 <span class=\"math\"><i>R</i><sub>in</sub> = 50 Ω ∥ 8.6 kΩ ≈ 49.7 Ω ≈ 50 Ω</span>，符合近似條件。）"
          },
          {
            "title": "步驟 2：由主動區上限與線性條件求最大 <span class=\"math\"><i>R</i><sub>C</sub></span>",
            "html": "當輸入接面訊號振幅 <span class=\"math\"><i>v</i><sub>eb</sub> = 10 mV = 0.01 V</span> 時，為使增益與輸出擺幅最大化且 PNP 仍維持在主動區（基極接地 <span class=\"math\"><i>V</i><sub>B</sub> = 0 V</span>，PNP 集極—基極順偏不超過 <span class=\"math\">0.4 V</span>，即集極最高容許電壓為 <span class=\"math\">+0.4 V</span>），集極總電壓上限須滿足：<span class=\"math-block\"><i>V</i><sub>C</sub> + |<i>A</i><sub>v</sub>| × 0.01 V = +0.4 V</span>取高 <span class=\"math\"><i>β</i></span> 近似 <span class=\"math\"><i>I</i><sub>C</sub> ≈ <i>I</i><sub>E</sub> = 0.5 mA</span> 與 <span class=\"math\"><i>g</i><sub>m</sub> ≈ <span class=\"frac\"><span><i>I</i><sub>C</sub></span><span><i>V</i><sub>T</sub></span></span> = 20 mA/V</span>，則 <span class=\"math\"><i>V</i><sub>C</sub> = −5 + <i>I</i><sub>C</sub><i>R</i><sub>C</sub> ≈ −5 + 0.5<i>R</i><sub>C</sub></span> 且 <span class=\"math\">|<i>A</i><sub>v</sub>| = <i>g</i><sub>m</sub><i>R</i><sub>C</sub></span>（<span class=\"math\"><i>R</i><sub>C</sub></span> 單位為 <span class=\"math\">kΩ</span>）：<span class=\"math-block\">−5 + 0.5<i>R</i><sub>C</sub> + (20<i>R</i><sub>C</sub>) × 0.01 = 0.4 ⇒ 0.7<i>R</i><sub>C</sub> = 5.4 ⇒ <i>R</i><sub>C</sub> ≈ 7.7 kΩ</span>"
          },
          {
            "title": "步驟 3：計算從訊號源至輸出端的整體電壓增益",
            "html": "考慮輸入端 <span class=\"math\"><i>R</i><sub>sig</sub> = 50 Ω</span> 與 <span class=\"math\"><i>R</i><sub>in</sub> = 50 Ω</span> 的分壓：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span><i>R</i><sub>in</sub></span><span><i>R</i><sub>in</sub> + <i>R</i><sub>sig</sub></span></span> × <i>g</i><sub>m</sub><i>R</i><sub>C</sub> = <span class=\"frac\"><span>50</span><span>50 + 50</span></span> × 20 × 7.7 = 77 V/V</span>"
          }
        ],
        "pitfalls": [
          "Fig. 6.31(a) 使用的是 PNP 電晶體且基極接地，因此直流工作點 <span class=\"math\"><i>V</i><sub>E</sub> ≈ +0.7 V</span>，而主動區集極電壓上限是 <span class=\"math\">+0.4 V</span>（相較於 NPN 共射極常以 <span class=\"math\"><i>V</i><sub>C</sub> − <i>V</i><sub>E</sub> ≥ 0.3 V</span> 判斷完全不同）。",
          "注意題目限制的「<span class=\"math\">10 mV</span>」是跨在射—基極接面的訊號 <span class=\"math\"><i>v</i><sub>eb</sub></span>（而非訊號源 <span class=\"math\"><i>v</i><sub>sig</sub></span>），因此輸出振幅直接用 <span class=\"math\">|<i>A</i><sub>v</sub>| × 0.01 V = <i>g</i><sub>m</sub><i>R</i><sub>C</sub> × 0.01 V</span> 計算。"
        ],
        "finalAnswer": "R_E = 8.6 kΩ, R_C = 7.7 kΩ, v_o / v_sig = 77 V/V"
      }
    },
    {
      "id": "p6.37",
      "kind": "problem",
      "number": "6.37",
      "section": "6.2",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "MOSFET 非線性失真",
        "二次諧波失真",
        "過驅動電壓限制"
      ],
      "keywords": "MOSFET nonlinear distortion second-harmonic distortion Vov Vgs Eq.6.28 非線性失真 二次諧波 過驅動電壓",
      "enProblem": "This problem investigates the nonlinear distortion introduced by a MOSFET amplifier. Let the signal <span class=\"math\"><i>v</i><sub>gs</sub></span> be a sine wave with amplitude <span class=\"math\"><i>V</i><sub>gs</sub></span>, and substitute <span class=\"math\"><i>v</i><sub>gs</sub> = <i>V</i><sub>gs</sub> sin <i>ωt</i></span> in Eq. (6.28). Using the trigonometric identity <span class=\"math\">sin<sup>2</sup> <i>θ</i> = <span class=\"frac\"><span>1</span><span>2</span></span> − <span class=\"frac\"><span>1</span><span>2</span></span> cos 2<i>θ</i></span>, show that the ratio of the signal at frequency <span class=\"math\">2<i>ω</i></span> to that at frequency <span class=\"math\"><i>ω</i></span>, expressed as a percentage (known as the second-harmonic distortion) is<span class=\"math-block\">Second-harmonic distortion = <span class=\"frac\"><span>1</span><span>4</span></span><span class=\"frac\"><span><i>V</i><sub>gs</sub></span><span><i>V</i><sub>OV</sub></span></span> × 100</span>If in a particular application <span class=\"math\"><i>V</i><sub>gs</sub></span> is <span class=\"math\">10 mV</span>, find the minimum overdrive voltage at which the transistor should be operated so that the second-harmonic distortion is kept to less than <span class=\"math\">1%</span>.",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_37_prob.webp",
          "caption": "課本原題 Problem 6.37"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_37_prob.webp",
          "caption": "課本原題 Problem 6.37"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_37_sol.webp",
          "caption": "官方解答手冊 6.37"
        },
        {
          "src": "./assets/electronics-ch6/p6_37_sol_2.webp",
          "caption": "官方解答手冊 6.37（續 2）"
        }
      ],
      "zhTranslation": "本題探討 MOSFET 放大器所引入的非線性失真。令輸入訊號 <span class=\"math\"><i>v</i><sub>gs</sub></span> 為振幅 <span class=\"math\"><i>V</i><sub>gs</sub></span> 的正弦波，並將 <span class=\"math\"><i>v</i><sub>gs</sub> = <i>V</i><sub>gs</sub> sin <i>ωt</i></span> 代入課本式 (6.28)。利用三角恆等式 <span class=\"math\">sin<sup>2</sup><i>θ</i> = <span class=\"frac\"><span>1</span><span>2</span></span> − <span class=\"frac\"><span>1</span><span>2</span></span> cos 2<i>θ</i></span>，證明頻率為 <span class=\"math\">2<i>ω</i></span> 的訊號與頻率為 <span class=\"math\"><i>ω</i></span> 的訊號振幅比（以百分比表示，稱為二次諧波失真）為：<br><span class=\"math-block\">二次諧波失真 = <span class=\"frac\"><span>1</span><span>4</span></span> <span class=\"frac\"><span><i>V</i><sub>gs</sub></span><span><i>V</i><sub>OV</sub></span></span> × 100</span>若在某特定應用中 <span class=\"math\"><i>V</i><sub>gs</sub> = 10 mV</span>，為使二次諧波失真低於 <span class=\"math\">1%</span>，求電晶體應操作的最小過驅動電壓 <span class=\"math\"><i>V</i><sub>OV</sub></span>。",
      "zhHint": "將 <span class=\"math\"><i>v</i><sub>gs</sub> = <i>V</i><sub>gs</sub> sin <i>ωt</i></span> 代入飽和區平方律展開式 <span class=\"math\"><i>i</i><sub>D</sub> = <i>I</i><sub>D</sub> + <i>k</i><sub>n</sub><i>V</i><sub>OV</sub><i>v</i><sub>gs</sub> + <span class=\"frac\"><span>1</span><span>2</span></span><i>k</i><sub>n</sub><i>v</i><sub>gs</sub><sup>2</sup></span>，把二次項化成 <span class=\"math\">cos 2<i>ωt</i></span> 後取兩頻率成分振幅之比。",
      "zhGuide": {
        "concept": "MOSFET 在飽和區具有平方律電流—電壓特性，輸入純弦波時除了直流位移外，還會產生基頻（<span class=\"math\"><i>ω</i></span>）與二次諧波（<span class=\"math\">2<i>ω</i></span>）；提高過驅動電壓 <span class=\"math\"><i>V</i><sub>OV</sub></span> 可抑制二次諧波失真。",
        "steps": [
          {
            "title": "步驟 1：展開總汲極電流並分離二次諧波成分",
            "html": "將 <span class=\"math\"><i>v</i><sub>gs</sub> = <i>V</i><sub>gs</sub> sin <i>ωt</i></span> 代入式 (6.28)，並利用 <span class=\"math\">sin<sup>2</sup><i>ωt</i> = <span class=\"frac\"><span>1</span><span>2</span></span> − <span class=\"frac\"><span>1</span><span>2</span></span> cos 2<i>ωt</i></span>：<span class=\"math-block\"><i>i</i><sub>D</sub> = <span class=\"frac\"><span>1</span><span>2</span></span><i>k</i><sub>n</sub>(<i>V</i><sub>GS</sub> − <i>V</i><sub>t</sub>)<sup>2</sup> + <i>k</i><sub>n</sub>(<i>V</i><sub>GS</sub> − <i>V</i><sub>t</sub>)<i>V</i><sub>gs</sub> sin <i>ωt</i> + <span class=\"frac\"><span>1</span><span>2</span></span><i>k</i><sub>n</sub><i>V</i><sub>gs</sub><sup>2</sup> sin<sup>2</sup><i>ωt</i></span><span class=\"math-block\">= <span class=\"frac\"><span>1</span><span>2</span></span><i>k</i><sub>n</sub>(<i>V</i><sub>GS</sub> − <i>V</i><sub>t</sub>)<sup>2</sup> + <i>k</i><sub>n</sub>(<i>V</i><sub>GS</sub> − <i>V</i><sub>t</sub>)<i>V</i><sub>gs</sub> sin <i>ωt</i> + <span class=\"frac\"><span>1</span><span>2</span></span><i>k</i><sub>n</sub><i>V</i><sub>gs</sub><sup>2</sup>(<span class=\"frac\"><span>1</span><span>2</span></span> − <span class=\"frac\"><span>1</span><span>2</span></span> cos 2<i>ωt</i>)</span>由上式可知，基頻（<span class=\"math\"><i>ω</i></span>）訊號振幅為 <span class=\"math\"><i>k</i><sub>n</sub>(<i>V</i><sub>GS</sub> − <i>V</i><sub>t</sub>)<i>V</i><sub>gs</sub> = <i>k</i><sub>n</sub><i>V</i><sub>OV</sub><i>V</i><sub>gs</sub></span>，而二次諧波（<span class=\"math\">2<i>ω</i></span>）訊號振幅為 <span class=\"math\"><span class=\"frac\"><span>1</span><span>4</span></span><i>k</i><sub>n</sub><i>V</i><sub>gs</sub><sup>2</sup></span>。"
          },
          {
            "title": "步驟 2：求證二次諧波失真公式與計算最小 <span class=\"math\"><i>V</i><sub>OV</sub></span>",
            "html": "取兩頻率振幅之比乘以 100：<span class=\"math-block\">二次諧波失真 = <span class=\"frac\"><span><span class=\"frac\"><span>1</span><span>4</span></span><i>k</i><sub>n</sub><i>V</i><sub>gs</sub><sup>2</sup></span><span><i>k</i><sub>n</sub>(<i>V</i><sub>GS</sub> − <i>V</i><sub>t</sub>)<i>V</i><sub>gs</sub></span></span> × 100 = <span class=\"frac\"><span>1</span><span>4</span></span> <span class=\"frac\"><span><i>V</i><sub>gs</sub></span><span><i>V</i><sub>OV</sub></span></span> × 100</span>得證。當 <span class=\"math\"><i>V</i><sub>gs</sub> = 10 mV = 0.01 V</span> 且要求失真小於 <span class=\"math\">1%</span> 時，所需的最小過驅動電壓為：<span class=\"math-block\"><i>V</i><sub>OV</sub> = <span class=\"frac\"><span>1</span><span>4</span></span> × <span class=\"frac\"><span>0.01 × 100</span><span>1</span></span> = 0.25 V</span>"
          }
        ],
        "pitfalls": [
          "展開 <span class=\"math\"><span class=\"frac\"><span>1</span><span>2</span></span><i>k</i><sub>n</sub><i>V</i><sub>gs</sub><sup>2</sup> sin<sup>2</sup><i>ωt</i></span> 時，因子 <span class=\"math\"><span class=\"frac\"><span>1</span><span>2</span></span></span> 再乘上 <span class=\"math\">sin<sup>2</sup><i>θ</i></span> 中的 <span class=\"math\"><span class=\"frac\"><span>1</span><span>2</span></span></span>，會得到係數 <span class=\"math\"><span class=\"frac\"><span>1</span><span>4</span></span></span>，常有同學漏乘其中一個 <span class=\"math\"><span class=\"frac\"><span>1</span><span>2</span></span></span> 而誤得 <span class=\"math\"><span class=\"frac\"><span>1</span><span>2</span></span></span>。",
          "此公式亦說明 MOSFET 小訊號線性條件「<span class=\"math\"><i>v</i><sub>gs</sub> ≪ 2<i>V</i><sub>OV</sub></span>」的物理來源：例如失真須小於 <span class=\"math\">1%</span> 時，即要求 <span class=\"math\"><i>V</i><sub>gs</sub> ≤ 0.04<i>V</i><sub>OV</sub></span>。"
        ],
        "finalAnswer": "Second-harmonic distortion = (1/4)(V_gs / V_OV) × 100%; V_OV(min) = 0.25 V"
      }
    },
    {
      "id": "p6.38",
      "kind": "problem",
      "number": "6.38",
      "section": "6.2",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "MOSFET 放大器偏壓",
        "轉導與輸出電阻",
        "厄利效應與電壓增益"
      ],
      "keywords": "FET amplifier Fig. 6.10 ID VDS gm ro lambda voltage gain 汲極電流 轉導 通道長度調變",
      "enProblem": "Consider the FET amplifier of Fig. 6.10 for the case <span class=\"math\"><i>V</i><sub>t</sub> = 0.4 V</span>, <span class=\"math\"><i>k</i><sub>n</sub> = 5 mA/V<sup>2</sup></span>, <span class=\"math\"><i>V</i><sub>GS</sub> = 0.6 V</span>, <span class=\"math\"><i>V</i><sub>DD</sub> = 1.8 V</span>, and <span class=\"math\"><i>R</i><sub>D</sub> = 10 kΩ</span>.<div class=\"en-subparts\"><div><b>(a)</b> Find the dc quantities <span class=\"math\"><i>I</i><sub>D</sub></span> and <span class=\"math\"><i>V</i><sub>DS</sub></span>.</div><div><b>(b)</b> Calculate the value of <span class=\"math\"><i>g</i><sub>m</sub></span> at the bias point.</div><div><b>(c)</b> Calculate the value of the voltage gain.</div><div><b>(d)</b> If the MOSFET has <span class=\"math\"><i>λ</i> = 0.1 V<sup>−1</sup></span>, find <span class=\"math\"><i>r</i><sub>o</sub></span> at the bias point and calculate the voltage gain.</div></div>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_10.webp",
          "caption": "參考課本原圖 Figure 6.10"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_38_prob.webp",
          "caption": "課本原題 Problem 6.38"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_38_prob.webp",
          "caption": "課本原題 Problem 6.38"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_10.webp",
          "caption": "參考課本原圖 Figure 6.10"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_38_sol.webp",
          "caption": "官方解答手冊 6.38"
        }
      ],
      "zhTranslation": "考慮課本 Fig. 6.10 的場效電晶體（FET）放大器，已知參數為 <span class=\"math\"><i>V</i><sub>t</sub> = 0.4 V</span>、<span class=\"math\"><i>k</i><sub>n</sub> = 5 mA/V<sup>2</sup></span>、<span class=\"math\"><i>V</i><sub>GS</sub> = 0.6 V</span>、<span class=\"math\"><i>V</i><sub>DD</sub> = 1.8 V</span> 以及 <span class=\"math\"><i>R</i><sub>D</sub> = 10 kΩ</span>。<br>(a) 求直流物理量 <span class=\"math\"><i>I</i><sub>D</sub></span> 與 <span class=\"math\"><i>V</i><sub>DS</sub></span>。<br>(b) 計算偏壓點處的轉導 <span class=\"math\"><i>g</i><sub>m</sub></span>。<br>(c) 計算放大器的電壓增益。<br>(d) 若此 MOSFET 的通道長度調變參數為 <span class=\"math\"><i>λ</i> = 0.1 V<sup>−1</sup></span>，求偏壓點處的輸出電阻 <span class=\"math\"><i>r</i><sub>o</sub></span> 並重新計算電壓增益。",
      "zhHint": "先用飽和區公式算 <span class=\"math\"><i>I</i><sub>D</sub></span> 與 <span class=\"math\"><i>V</i><sub>DS</sub></span> 並確認 <span class=\"math\"><i>V</i><sub>DS</sub> ≥ <i>V</i><sub>OV</sub></span>；第 (c) 小題為理想輸出（<span class=\"math\"><i>A</i><sub>v</sub> = −<i>g</i><sub>m</sub><i>R</i><sub>D</sub></span>），第 (d) 小題加入 <span class=\"math\"><i>r</i><sub>o</sub> = (1/<i>λ</i>)/<i>I</i><sub>D</sub></span> 並與 <span class=\"math\"><i>R</i><sub>D</sub></span> 並聯。",
      "zhGuide": {
        "concept": "在飽和區工作的共源極（Common-Source）放大器中，忽略通道長度調變時電壓增益為 <span class=\"math\">−<i>g</i><sub>m</sub><i>R</i><sub>D</sub></span>；若計入有限的輸出電阻 <span class=\"math\"><i>r</i><sub>o</sub> = <i>V</i><sub>A</sub> / <i>I</i><sub>D</sub> = 1 / (<i>λ</i><i>I</i><sub>D</sub>)</span>，則有效負載變為 <span class=\"math\"><i>R</i><sub>D</sub> ∥ <i>r</i><sub>o</sub></span>。",
        "steps": [
          {
            "title": "步驟 1：求直流工作點 <span class=\"math\"><i>I</i><sub>D</sub></span> 與 <span class=\"math\"><i>V</i><sub>DS</sub></span>（第 (a) 小題）",
            "html": "過驅動電壓為 <span class=\"math\"><i>V</i><sub>OV</sub> = <i>V</i><sub>GS</sub> − <i>V</i><sub>t</sub> = 0.6 − 0.4 = 0.2 V</span>。假設電晶體操作於飽和區：<span class=\"math-block\"><i>I</i><sub>D</sub> = <span class=\"frac\"><span>1</span><span>2</span></span><i>k</i><sub>n</sub>(<i>V</i><sub>GS</sub> − <i>V</i><sub>t</sub>)<sup>2</sup> = <span class=\"frac\"><span>1</span><span>2</span></span> × 5 × (0.6 − 0.4)<sup>2</sup> = 0.1 mA</span><span class=\"math-block\"><i>V</i><sub>DS</sub> = <i>V</i><sub>DD</sub> − <i>I</i><sub>D</sub><i>R</i><sub>D</sub> = 1.8 − 0.1 × 10 = 0.8 V</span>因 <span class=\"math\"><i>V</i><sub>DS</sub> = 0.8 V ≥ <i>V</i><sub>OV</sub> = 0.2 V</span>，確認電晶體確實工作於飽和區。"
          },
          {
            "title": "步驟 2：計算轉導 <span class=\"math\"><i>g</i><sub>m</sub></span> 與理想電壓增益（第 (b)、(c) 小題）",
            "html": "<span class=\"math-block\">(b) <i>g</i><sub>m</sub> = <i>k</i><sub>n</sub><i>V</i><sub>OV</sub> = 5 × 0.2 = 1 mA/V</span><span class=\"math-block\">(c) <i>A</i><sub>v</sub> = −<i>g</i><sub>m</sub><i>R</i><sub>D</sub> = −1 × 10 = −10 V/V</span>"
          },
          {
            "title": "步驟 3：計入 <span class=\"math\"><i>λ</i> = 0.1 V<sup>−1</sup></span> 求 <span class=\"math\"><i>r</i><sub>o</sub></span> 與實際電壓增益（第 (d) 小題）",
            "html": "由 <span class=\"math\"><i>λ</i> = 0.1 V<sup>−1</sup></span> 可得厄利電壓 <span class=\"math\"><i>V</i><sub>A</sub> = <span class=\"frac\"><span>1</span><span><i>λ</i></span></span> = 10 V</span>，因此輸出電阻為：<span class=\"math-block\"><i>r</i><sub>o</sub> = <span class=\"frac\"><span><i>V</i><sub>A</sub></span><span><i>I</i><sub>D</sub></span></span> = <span class=\"frac\"><span>10</span><span>0.1</span></span> = 100 kΩ</span>考慮 <span class=\"math\"><i>r</i><sub>o</sub></span> 並聯於輸出端後，電壓增益為：<span class=\"math-block\"><i>A</i><sub>v</sub> = −<i>g</i><sub>m</sub>(<i>R</i><sub>D</sub> ∥ <i>r</i><sub>o</sub>) = −1 × (10 ∥ 100) = −9.1 V/V</span>"
          }
        ],
        "pitfalls": [
          "注意題目給定的是製程整合後的元件參數 <span class=\"math\"><i>k</i><sub>n</sub> = <i>k</i><sub>n</sub>'(<i>W</i>/<i>L</i>) = 5 mA/V<sup>2</sup></span>，不可誤當成只有 <span class=\"math\"><i>μ</i><sub>n</sub><i>C</i><sub>ox</sub></span>。",
          "計入 <span class=\"math\"><i>r</i><sub>o</sub></span> 後，直流工作點依標準手冊近似維持不變，但小訊號增益絕對值會因分流效應略微下降（由 <span class=\"math\">10</span> 降至 <span class=\"math\">9.1</span>）。"
        ],
        "finalAnswer": "(a) I_D = 0.1 mA, V_DS = 0.8 V; (b) g_m = 1 mA/V; (c) A_v = −10 V/V; (d) r_o = 100 kΩ, A_v = −9.1 V/V"
      }
    },
    {
      "id": "p6.39",
      "kind": "problem",
      "number": "6.39",
      "section": "6.2",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "NMOS 小訊號參數",
        "轉導 gm 公式換算",
        "輸出電阻 ro"
      ],
      "keywords": "NMOS gm ro VGS ID unCox W/L VA 小訊號參數 轉導 輸出電阻",
      "enProblem": "An NMOS transistor has <span class=\"math\"><i>μ</i><sub>n</sub><i>C</i><sub>ox</sub> = 400 μA/V<sup>2</sup></span>, <span class=\"math\"><i>W</i>/<i>L</i> = 20</span>, <span class=\"math\"><i>V</i><sub>t</sub> = 0.5 V</span>, and <span class=\"math\"><i>V</i><sub>A</sub> = 5 V</span>. Find <span class=\"math\"><i>g</i><sub>m</sub></span> and <span class=\"math\"><i>r</i><sub>o</sub></span> when <b>(a)</b> the bias voltage <span class=\"math\"><i>V</i><sub>GS</sub> = 0.75 V</span>, <b>(b)</b> the bias current <span class=\"math\"><i>I</i><sub>D</sub> = 0.5 mA</span>.",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_39_prob.webp",
          "caption": "課本原題 Problem 6.39"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_39_prob.webp",
          "caption": "課本原題 Problem 6.39"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_39_sol.webp",
          "caption": "官方解答手冊 6.39"
        }
      ],
      "zhTranslation": "一個 NMOS 電晶體的參數為 <span class=\"math\"><i>μ</i><sub>n</sub><i>C</i><sub>ox</sub> = 400 μA/V<sup>2</sup></span>、<span class=\"math\"><i>W</i>/<i>L</i> = 20</span>、<span class=\"math\"><i>V</i><sub>t</sub> = 0.5 V</span> 及 <span class=\"math\"><i>V</i><sub>A</sub> = 5 V</span>。試求下列兩種偏壓條件下的 <span class=\"math\"><i>g</i><sub>m</sub></span> 與 <span class=\"math\"><i>r</i><sub>o</sub></span>：<br>(a) 偏壓電壓 <span class=\"math\"><i>V</i><sub>GS</sub> = 0.75 V</span>；<br>(b) 偏壓電流 <span class=\"math\"><i>I</i><sub>D</sub> = 0.5 mA</span>。",
      "zhHint": "(a) 已知 <span class=\"math\"><i>V</i><sub>GS</sub></span> 時先求 <span class=\"math\"><i>V</i><sub>OV</sub></span>，直接用 <span class=\"math\"><i>g</i><sub>m</sub> = <i>k</i><sub>n</sub><i>V</i><sub>OV</sub></span>，再求 <span class=\"math\"><i>I</i><sub>D</sub></span> 以得 <span class=\"math\"><i>r</i><sub>o</sub></span>；(b) 已知 <span class=\"math\"><i>I</i><sub>D</sub></span> 時先由平方律反推 <span class=\"math\"><i>V</i><sub>OV</sub></span>，再用 <span class=\"math\"><i>g</i><sub>m</sub> = 2<i>I</i><sub>D</sub> / <i>V</i><sub>OV</sub></span>。",
      "zhGuide": {
        "concept": "MOSFET 的轉導有三種等價表示式：<span class=\"math\"><i>g</i><sub>m</sub> = <i>k</i><sub>n</sub><i>V</i><sub>OV</sub> = 2<i>I</i><sub>D</sub> / <i>V</i><sub>OV</sub> = √(2<i>k</i><sub>n</sub><i>I</i><sub>D</sub>)</span>，應依據題目給定的偏壓變數（<span class=\"math\"><i>V</i><sub>GS</sub></span> 或 <span class=\"math\"><i>I</i><sub>D</sub></span>）靈活選用。",
        "steps": [
          {
            "title": "步驟 1：計算偏壓電壓 <span class=\"math\"><i>V</i><sub>GS</sub> = 0.75 V</span> 的情形（第 (a) 小題）",
            "html": "注意 <span class=\"math\"><i>k</i><sub>n</sub>' = <i>μ</i><sub>n</sub><i>C</i><sub>ox</sub> = 400 μA/V<sup>2</sup> = 0.4 mA/V<sup>2</sup></span>。過驅動電壓為：<span class=\"math-block\"><i>V</i><sub>OV</sub> = <i>V</i><sub>GS</sub> − <i>V</i><sub>t</sub> = 0.75 − 0.5 = 0.25 V</span>由此求得 <span class=\"math\"><i>g</i><sub>m</sub></span>：<span class=\"math-block\"><i>g</i><sub>m</sub> = <i>k</i><sub>n</sub><i>V</i><sub>OV</sub> = <i>k</i><sub>n</sub>'(<span class=\"frac\"><span><i>W</i></span><span><i>L</i></span></span>)<i>V</i><sub>OV</sub> = 0.4 × 20 × 0.25 = 2 mA/V</span>接著計算 <span class=\"math\"><i>I</i><sub>D</sub></span> 與 <span class=\"math\"><i>r</i><sub>o</sub></span>：<span class=\"math-block\"><i>I</i><sub>D</sub> = <span class=\"frac\"><span>1</span><span>2</span></span><i>k</i><sub>n</sub><i>V</i><sub>OV</sub><sup>2</sup> = <span class=\"frac\"><span>1</span><span>2</span></span> × 0.4 × 20 × 0.25<sup>2</sup> = 0.25 mA</span><span class=\"math-block\"><i>r</i><sub>o</sub> = <span class=\"frac\"><span><i>V</i><sub>A</sub></span><span><i>I</i><sub>D</sub></span></span> = <span class=\"frac\"><span>5 V</span><span>0.25 mA</span></span> = 20 kΩ</span>"
          },
          {
            "title": "步驟 2：計算偏壓電流 <span class=\"math\"><i>I</i><sub>D</sub> = 0.5 mA</span> 的情形（第 (b) 小題）",
            "html": "由飽和區電流公式反推 <span class=\"math\"><i>V</i><sub>OV</sub></span>：<span class=\"math-block\">0.5 = <span class=\"frac\"><span>1</span><span>2</span></span><i>k</i><sub>n</sub><i>V</i><sub>OV</sub><sup>2</sup> = 0.5 × 0.4 × 20 × <i>V</i><sub>OV</sub><sup>2</sup> ⇒ <i>V</i><sub>OV</sub> ≈ 0.35 V</span>再計算 <span class=\"math\"><i>g</i><sub>m</sub></span> 與 <span class=\"math\"><i>r</i><sub>o</sub></span>：<span class=\"math-block\"><i>g</i><sub>m</sub> = <span class=\"frac\"><span>2<i>I</i><sub>D</sub></span><span><i>V</i><sub>OV</sub></span></span> = <span class=\"frac\"><span>2 × 0.5</span><span>0.35</span></span> = 2.9 mA/V</span><span class=\"math-block\"><i>r</i><sub>o</sub> = <span class=\"frac\"><span><i>V</i><sub>A</sub></span><span><i>I</i><sub>D</sub></span></span> = <span class=\"frac\"><span>5 V</span><span>0.5 mA</span></span> = 10 kΩ</span>"
          }
        ],
        "pitfalls": [
          "單位換算務必一致：<span class=\"math\"><i>μ</i><sub>n</sub><i>C</i><sub>ox</sub> = 400 μA/V<sup>2</sup> = 0.4 mA/V<sup>2</sup></span>，換算成 <span class=\"math\">mA/V<sup>2</sup></span> 後即可直接配合 <span class=\"math\">mA</span> 與 <span class=\"math\">kΩ</span> 計算。",
          "第 (b) 小題中 <span class=\"math\"><i>V</i><sub>OV</sub> = √0.125 ≈ 0.3536 V</span>；解答手冊取 <span class=\"math\">0.35 V</span> 代入得 <span class=\"math\">2.9 mA/V</span>（若不四捨五入以 <span class=\"math\">√(2<i>k</i><sub>n</sub><i>I</i><sub>D</sub>)</span> 計算約為 <span class=\"math\">2.83 mA/V</span>）。"
        ],
        "finalAnswer": "(a) g_m = 2 mA/V, r_o = 20 kΩ; (b) g_m = 2.9 mA/V, r_o = 10 kΩ"
      }
    },
    {
      "id": "p6.40",
      "kind": "problem",
      "number": "6.40",
      "section": "6.2",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "MOSFET 尺寸設計",
        "轉導與寬長比",
        "直流偏壓 VGS"
      ],
      "keywords": "NMOS sizing W/L gm ID VGS VOV 尺寸設計 寬長比 轉導",
      "enProblem": "An NMOS technology has <span class=\"math\"><i>μ</i><sub>n</sub><i>C</i><sub>ox</sub> = 250 μA/V<sup>2</sup></span> and <span class=\"math\"><i>V</i><sub>t</sub> = 0.5 V</span>. For a transistor with <span class=\"math\"><i>L</i> = 0.5 μm</span>, find the value of <span class=\"math\"><i>W</i></span> that results in <span class=\"math\"><i>g</i><sub>m</sub> = 2 mA/V</span> at <span class=\"math\"><i>I</i><sub>D</sub> = 0.25 mA</span>. Also, find the required <span class=\"math\"><i>V</i><sub>GS</sub></span>.",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_40_prob.webp",
          "caption": "課本原題 Problem 6.40"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_40_prob.webp",
          "caption": "課本原題 Problem 6.40"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_40_sol.webp",
          "caption": "官方解答手冊 6.40"
        },
        {
          "src": "./assets/electronics-ch6/p6_40_sol_2.webp",
          "caption": "官方解答手冊 6.40（續 2）"
        }
      ],
      "zhTranslation": "某 NMOS 製程具有 <span class=\"math\"><i>μ</i><sub>n</sub><i>C</i><sub>ox</sub> = 250 μA/V<sup>2</sup></span> 與 <span class=\"math\"><i>V</i><sub>t</sub> = 0.5 V</span>。對於通道長度為 <span class=\"math\"><i>L</i> = 0.5 μm</span> 的電晶體，求在 <span class=\"math\"><i>I</i><sub>D</sub> = 0.25 mA</span> 下能得到 <span class=\"math\"><i>g</i><sub>m</sub> = 2 mA/V</span> 所需的通道寬度 <span class=\"math\"><i>W</i></span>，並求所需的閘極—源極偏壓 <span class=\"math\"><i>V</i><sub>GS</sub></span>。",
      "zhHint": "利用同時包含 <span class=\"math\"><i>g</i><sub>m</sub></span>、<span class=\"math\"><i>W</i>/<i>L</i></span> 與 <span class=\"math\"><i>I</i><sub>D</sub></span> 的公式 <span class=\"math\"><i>g</i><sub>m</sub> = √(2<i>μ</i><sub>n</sub><i>C</i><sub>ox</sub>(<i>W</i>/<i>L</i>)<i>I</i><sub>D</sub>)</span> 反推 <span class=\"math\"><i>W</i>/<i>L</i></span>，再用 <span class=\"math\"><i>V</i><sub>OV</sub> = 2<i>I</i><sub>D</sub> / <i>g</i><sub>m</sub></span> 求 <span class=\"math\"><i>V</i><sub>GS</sub></span>。",
      "zhGuide": {
        "concept": "當設計規格同時指定 <span class=\"math\"><i>g</i><sub>m</sub></span> 與 <span class=\"math\"><i>I</i><sub>D</sub></span> 時，可透過 <span class=\"math\"><i>g</i><sub>m</sub> = √(2<i>k</i><sub>n</sub><i>I</i><sub>D</sub>)</span> 唯一決定寬長比 <span class=\"math\"><i>W</i>/<i>L</i></span>，且同時由 <span class=\"math\"><i>V</i><sub>OV</sub> = 2<i>I</i><sub>D</sub> / <i>g</i><sub>m</sub></span> 決定過驅動電壓。",
        "steps": [
          {
            "title": "步驟 1：由 <span class=\"math\"><i>g</i><sub>m</sub></span> 與 <span class=\"math\"><i>I</i><sub>D</sub></span> 計算通道寬度 <span class=\"math\"><i>W</i></span>",
            "html": "已知 <span class=\"math\"><i>μ</i><sub>n</sub><i>C</i><sub>ox</sub> = 250 μA/V<sup>2</sup> = 0.25 mA/V<sup>2</sup></span>、<span class=\"math\"><i>I</i><sub>D</sub> = 0.25 mA</span>、<span class=\"math\"><i>g</i><sub>m</sub> = 2 mA/V</span>。由公式：<span class=\"math-block\"><i>g</i><sub>m</sub> = <span style=\"white-space:nowrap;\">√(2<i>μ</i><sub>n</sub><i>C</i><sub>ox</sub> <span class=\"frac\"><span><i>W</i></span><span><i>L</i></span></span> <i>I</i><sub>D</sub>)</span></span>兩邊平方代入數值：<span class=\"math-block\">2<sup>2</sup> = 2 × 0.25 × <span class=\"frac\"><span><i>W</i></span><span><i>L</i></span></span> × 0.25 ⇒ <span class=\"frac\"><span><i>W</i></span><span><i>L</i></span></span> = <span class=\"frac\"><span>4</span><span>0.125</span></span> = 32</span>因 <span class=\"math\"><i>L</i> = 0.5 μm</span>，故：<span class=\"math-block\"><i>W</i> = 32 × 0.5 μm = 16 μm</span>"
          },
          {
            "title": "步驟 2：求所需的偏壓電壓 <span class=\"math\"><i>V</i><sub>GS</sub></span>",
            "html": "先由 <span class=\"math\"><i>g</i><sub>m</sub> = 2<i>I</i><sub>D</sub> / <i>V</i><sub>OV</sub></span> 算出過驅動電壓：<span class=\"math-block\"><i>V</i><sub>OV</sub> = <span class=\"frac\"><span>2<i>I</i><sub>D</sub></span><span><i>g</i><sub>m</sub></span></span> = <span class=\"frac\"><span>2 × 0.25</span><span>2</span></span> = 0.25 V</span>再加上臨界電壓 <span class=\"math\"><i>V</i><sub>t</sub> = 0.5 V</span>：<span class=\"math-block\"><i>V</i><sub>GS</sub> = <i>V</i><sub>OV</sub> + <i>V</i><sub>t</sub> = 0.25 + 0.5 = 0.75 V</span>"
          }
        ],
        "pitfalls": [
          "解答手冊圖片第一段誤植為 <span class=\"math\"><i>g</i><sub>m</sub> = 2 mA/V<sup>2</sup></span>，正確單位應為 <span class=\"math\">mA/V</span>，計算結果 <span class=\"math\"><i>W</i> = 16 μm</span> 不受影響。",
          "記得 <span class=\"math\"><i>V</i><sub>GS</sub> = <i>V</i><sub>OV</sub> + <i>V</i><sub>t</sub></span>，算出 <span class=\"math\"><i>V</i><sub>OV</sub> = 0.25 V</span> 後不可忘記加上 <span class=\"math\"><i>V</i><sub>t</sub> = 0.5 V</span>。"
        ],
        "finalAnswer": "W = 16 μm, V_GS = 0.75 V"
      }
    },
    {
      "id": "p6.41",
      "kind": "problem",
      "number": "6.41",
      "section": "6.2",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "NMOS 與 PMOS 比較",
        "CMOS 小訊號參數",
        "過驅動電壓"
      ],
      "keywords": "0.18um CMOS NMOS PMOS gm ro VOV VA 5L 6L 製程比較 小訊號參數",
      "enProblem": "For a <span class=\"math\">0.18-μm</span> CMOS fabrication process: <span class=\"math\"><i>V</i><sub>tn</sub> = 0.5 V</span>, <span class=\"math\"><i>V</i><sub>tp</sub> = −0.5 V</span>, <span class=\"math\"><i>μ</i><sub>n</sub><i>C</i><sub>ox</sub> = 400 μA/V<sup>2</sup></span>, <span class=\"math\"><i>μ</i><sub>p</sub><i>C</i><sub>ox</sub> = 100 μA/V<sup>2</sup></span>, <span class=\"math\"><i>C</i><sub>ox</sub> = 8.6 fF/μm<sup>2</sup></span>, <span class=\"math\"><i>V</i><sub>A</sub> (<i>n</i>-channel devices) = 5<i>L</i> (μm)</span>, and <span class=\"math\">|<i>V</i><sub>A</sub>| (<i>p</i>-channel devices) = 6<i>L</i> (μm)</span>. Find the small-signal model parameters (<span class=\"math\"><i>g</i><sub>m</sub></span> and <span class=\"math\"><i>r</i><sub>o</sub></span>) for both an NMOS and a PMOS transistor having <span class=\"math\"><i>W</i>/<i>L</i> = 10 μm/0.5 μm</span> and operating at <span class=\"math\"><i>I</i><sub>D</sub> = 100 μA</span>. Also, find the overdrive voltage at which each device must be operating.",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_41_prob.webp",
          "caption": "課本原題 Problem 6.41"
        },
        {
          "src": "./assets/electronics-ch6/p6_41_prob_2.webp",
          "caption": "課本原題 Problem 6.41（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_41_prob.webp",
          "caption": "課本原題 Problem 6.41"
        },
        {
          "src": "./assets/electronics-ch6/p6_41_prob_2.webp",
          "caption": "課本原題 Problem 6.41（續 2）"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_41_sol.webp",
          "caption": "官方解答手冊 6.41"
        }
      ],
      "zhTranslation": "在某 <span class=\"math\">0.18-μm</span> CMOS 製程中，參數為：<span class=\"math\"><i>V</i><sub>tn</sub> = 0.5 V</span>、<span class=\"math\"><i>V</i><sub>tp</sub> = −0.5 V</span>、<span class=\"math\"><i>μ</i><sub>n</sub><i>C</i><sub>ox</sub> = 400 μA/V<sup>2</sup></span>、<span class=\"math\"><i>μ</i><sub>p</sub><i>C</i><sub>ox</sub> = 100 μA/V<sup>2</sup></span>、<span class=\"math\"><i>C</i><sub>ox</sub> = 8.6 fF/μm<sup>2</sup></span>、<span class=\"math\"><i>V</i><sub>A</sub> (n 通道) = 5<i>L</i> (μm)</span>，以及 <span class=\"math\">|<i>V</i><sub>A</sub>| (p 通道) = 6<i>L</i> (μm)</span>。針對 <span class=\"math\"><i>W</i>/<i>L</i> = 10 μm / 0.5 μm</span> 且操作在 <span class=\"math\"><i>I</i><sub>D</sub> = 100 μA</span> 的 NMOS 與 PMOS 電晶體，分別求出兩者的小訊號模型參數（<span class=\"math\"><i>g</i><sub>m</sub></span> 與 <span class=\"math\"><i>r</i><sub>o</sub></span>）及各自的過驅動電壓。",
      "zhHint": "先由飽和區電流公式 <span class=\"math\"><i>I</i><sub>D</sub> = <span class=\"frac\"><span>1</span><span>2</span></span><i>μ</i><i>C</i><sub>ox</sub>(<i>W</i>/<i>L</i>)<i>V</i><sub>OV</sub><sup>2</sup></span> 解出 <span class=\"math\"><i>V</i><sub>OV</sub></span>，再算出 <span class=\"math\"><i>g</i><sub>m</sub> = 2<i>I</i><sub>D</sub> / <i>V</i><sub>OV</sub></span> 與 <span class=\"math\"><i>r</i><sub>o</sub> = |<i>V</i><sub>A</sub>| / <i>I</i><sub>D</sub></span>（注意 <span class=\"math\"><i>L</i></span> 以 <span class=\"math\">μm</span> 代入）。",
      "zhGuide": {
        "concept": "相同尺寸與相同偏壓電流下，因電洞遷移率較電子低（<span class=\"math\"><i>μ</i><sub>p</sub> = <i>μ</i><sub>n</sub> / 4</span>），PMOS 需要兩倍大的過驅動電壓，使得其轉導 <span class=\"math\"><i>g</i><sub>m</sub></span> 僅為 NMOS 的一半。",
        "steps": [
          {
            "title": "步驟 1：計算 NMOS 電晶體參數",
            "html": "已知 <span class=\"math\"><i>I</i><sub>D</sub> = 100 μA = 0.1 mA</span>、<span class=\"math\"><i>W</i>/<i>L</i> = 10 / 0.5 = 20</span>、<span class=\"math\"><i>μ</i><sub>n</sub><i>C</i><sub>ox</sub> = 400 μA/V<sup>2</sup></span>：<span class=\"math-block\">100 = <span class=\"frac\"><span>1</span><span>2</span></span> × 400 × <span class=\"frac\"><span>10</span><span>0.5</span></span> × <i>V</i><sub>OV</sub><sup>2</sup> = 4000<i>V</i><sub>OV</sub><sup>2</sup> ⇒ <i>V</i><sub>OV</sub> ≈ 0.16 V</span><span class=\"math-block\"><i>g</i><sub>m</sub> = <span class=\"frac\"><span>2<i>I</i><sub>D</sub></span><span><i>V</i><sub>OV</sub></span></span> = <span class=\"frac\"><span>2 × 0.1 mA</span><span>0.16 V</span></span> = 1.25 mA/V</span>厄利電壓與輸出電阻為（<span class=\"math\"><i>L</i> = 0.5 μm</span>）：<span class=\"math-block\"><i>V</i><sub>A</sub> = 5<i>L</i> = 5 × 0.5 = 2.5 V,   <i>r</i><sub>o</sub> = <span class=\"frac\"><span><i>V</i><sub>A</sub></span><span><i>I</i><sub>D</sub></span></span> = <span class=\"frac\"><span>2.5 V</span><span>0.1 mA</span></span> = 25 kΩ</span>"
          },
          {
            "title": "步驟 2：計算 PMOS 電晶體參數",
            "html": "對 PMOS 而言，<span class=\"math\"><i>μ</i><sub>p</sub><i>C</i><sub>ox</sub> = 100 μA/V<sup>2</sup></span>（以下以絕對值表示過驅動電壓大小 <span class=\"math\">|<i>V</i><sub>OV</sub>|</span>）：<span class=\"math-block\">100 = <span class=\"frac\"><span>1</span><span>2</span></span> × 100 × <span class=\"frac\"><span>10</span><span>0.5</span></span> × |<i>V</i><sub>OV</sub>|<sup>2</sup> = 1000|<i>V</i><sub>OV</sub>|<sup>2</sup> ⇒ |<i>V</i><sub>OV</sub>| ≈ 0.316 V</span><span class=\"math-block\"><i>g</i><sub>m</sub> = <span class=\"frac\"><span>2<i>I</i><sub>D</sub></span><span>|<i>V</i><sub>OV</sub>|</span></span> = <span class=\"frac\"><span>2 × 0.1 mA</span><span>0.316 V</span></span> = 0.63 mA/V</span>厄利電壓與輸出電阻為：<span class=\"math-block\">|<i>V</i><sub>A</sub>| = 6<i>L</i> = 6 × 0.5 = 3 V,   <i>r</i><sub>o</sub> = <span class=\"frac\"><span>|<i>V</i><sub>A</sub>|</span><span><i>I</i><sub>D</sub></span></span> = <span class=\"frac\"><span>3 V</span><span>0.1 mA</span></span> = 30 kΩ</span>"
          }
        ],
        "pitfalls": [
          "公式 <span class=\"math\"><i>V</i><sub>A</sub> = 5<i>L</i> (μm)</span> 表示直接將以微米為單位的數值 <span class=\"math\"><i>L</i> = 0.5</span> 代入即可得伏特數 <span class=\"math\">2.5 V</span>，切勿乘上 <span class=\"math\">10<sup>−6</sup></span>。",
          "題幹所給的 <span class=\"math\"><i>C</i><sub>ox</sub> = 8.6 fF/μm<sup>2</sup></span> 與 <span class=\"math\"><i>V</i><sub>tn</sub>, <i>V</i><sub>tp</sub></span> 在本題不需用來求 <span class=\"math\"><i>g</i><sub>m</sub>, <i>r</i><sub>o</sub>, |<i>V</i><sub>OV</sub>|</span>（屬於多餘的製程背景參數）。"
        ],
        "finalAnswer": "NMOS: V_OV = 0.16 V, g_m = 1.25 mA/V, r_o = 25 kΩ; PMOS: |V_OV| = 0.316 V, g_m = 0.63 mA/V, r_o = 30 kΩ"
      }
    },
    {
      "id": "p6.42",
      "kind": "problem",
      "number": "6.42",
      "section": "6.2",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "BJT 小訊號近似",
        "指數特性誤差",
        "小訊號適用範圍"
      ],
      "keywords": "BJT exponential characteristic small-signal approximation error validity vbe VT 指數特性 小訊號近似誤差",
      "enProblem": "Consider a transistor biased to operate in the active mode at a dc collector current <span class=\"math\"><i>I</i><sub>C</sub></span>. Calculate the collector signal current as a fraction of <span class=\"math\"><i>I</i><sub>C</sub></span> (i.e., <span class=\"math\"><i>i</i><sub>c</sub>/<i>I</i><sub>C</sub></span>) for input signals <span class=\"math\"><i>v</i><sub>be</sub></span> of <span class=\"math\">+1 mV</span>, <span class=\"math\">−1 mV</span>, <span class=\"math\">+2 mV</span>, <span class=\"math\">−2 mV</span>, <span class=\"math\">+5 mV</span>, <span class=\"math\">−5 mV</span>, <span class=\"math\">+8 mV</span>, <span class=\"math\">−8 mV</span>, <span class=\"math\">+10 mV</span>, <span class=\"math\">−10 mV</span>, <span class=\"math\">+12 mV</span>, and <span class=\"math\">−12 mV</span>. In each case do the calculation two ways:<div class=\"en-subparts\"><div><b>(a)</b> using the exponential characteristic, and</div><div><b>(b)</b> using the small-signal approximation.</div></div>Present your results in the form of a table that includes a column for the error introduced by the small-signal approximation. Comment on the range of validity of the small-signal approximation.",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_42_prob.webp",
          "caption": "課本原題 Problem 6.42"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_42_prob.webp",
          "caption": "課本原題 Problem 6.42"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_42_sol.webp",
          "caption": "官方解答手冊 6.42"
        },
        {
          "src": "./assets/electronics-ch6/p6_42_sol_2.webp",
          "caption": "官方解答手冊 6.42（續 2）"
        }
      ],
      "zhTranslation": "考慮一個偏壓於主動區且直流集極電流為 <span class=\"math\"><i>I</i><sub>C</sub></span> 的 BJT。針對輸入訊號 <span class=\"math\"><i>v</i><sub>be</sub></span> 分別為 <span class=\"math\">+1 mV</span>、<span class=\"math\">−1 mV</span>、<span class=\"math\">+2 mV</span>、<span class=\"math\">−2 mV</span>、<span class=\"math\">+5 mV</span>、<span class=\"math\">−5 mV</span>、<span class=\"math\">+8 mV</span>、<span class=\"math\">−8 mV</span>、<span class=\"math\">+10 mV</span>、<span class=\"math\">−10 mV</span>、<span class=\"math\">+12 mV</span> 與 <span class=\"math\">−12 mV</span> 時，計算集極訊號電流對 <span class=\"math\"><i>I</i><sub>C</sub></span> 的比值（即 <span class=\"math\"><i>i</i><sub>c</sub> / <i>I</i><sub>C</sub></span>）。每種情況皆以兩種方法計算：<br>(a) 使用精確的指數特性；<br>(b) 使用小訊號線性近似。<br>請以表格呈現結果，並包含一欄顯示小訊號近似引入的誤差百分比，最後評論小訊號近似的有效適用範圍。",
      "zhHint": "精確式為 <span class=\"math\"><i>i</i><sub>c</sub> / <i>I</i><sub>C</sub> = <i>e</i><sup><i>v</i><sub>be</sub>/<i>V</i><sub>T</sub></sup> − 1</span>，小訊號近似為 <span class=\"math\"><i>i</i><sub>c</sub> / <i>I</i><sub>C</sub> = <i>v</i><sub>be</sub> / <i>V</i><sub>T</sub></span>（取 <span class=\"math\"><i>V</i><sub>T</sub> = 25 mV</span>），誤差百分比為 <span class=\"math\">(近似值 − 指數值) / 指數值 × 100%</span>。",
      "zhGuide": {
        "concept": "BJT 的電流—電壓關係是指數函數，小訊號模型僅是工作點附近的一階泰勒展開；只有當 <span class=\"math\">|<i>v</i><sub>be</sub>| ≪ <i>V</i><sub>T</sub></span> 時，線性近似誤差才可忽略。",
        "steps": [
          {
            "title": "步驟 1：寫出兩種計算方法的公式",
            "html": "(a) <b>指數特性</b>：由總電流 <span class=\"math\"><i>i</i><sub>C</sub> = <i>I</i><sub>C</sub><i>e</i><sup><i>v</i><sub>be</sub>/<i>V</i><sub>T</sub></sup></span> 減去直流電流 <span class=\"math\"><i>I</i><sub>C</sub></span>，得 <span class=\"math\"><i>i</i><sub>c</sub> = <i>I</i><sub>C</sub><i>e</i><sup><i>v</i><sub>be</sub>/<i>V</i><sub>T</sub></sup> − <i>I</i><sub>C</sub></span>，故：<span class=\"math-block\"><span class=\"frac\"><span><i>i</i><sub>c</sub></span><span><i>I</i><sub>C</sub></span></span> = <i>e</i><sup><i>v</i><sub>be</sub>/<i>V</i><sub>T</sub></sup> − 1</span>(b) <b>小訊號近似</b>：由 <span class=\"math\"><i>i</i><sub>c</sub> = <i>g</i><sub>m</sub><i>v</i><sub>be</sub> = (<span class=\"frac\"><span><i>I</i><sub>C</sub></span><span><i>V</i><sub>T</sub></span></span>)<i>v</i><sub>be</sub></span>，得：<span class=\"math-block\"><span class=\"frac\"><span><i>i</i><sub>c</sub></span><span><i>I</i><sub>C</sub></span></span> = <span class=\"frac\"><span><i>v</i><sub>be</sub></span><span><i>V</i><sub>T</sub></span></span></span>（取 <span class=\"math\"><i>V</i><sub>T</sub> = 25 mV</span>）"
          },
          {
            "title": "步驟 2：數值比較表（依官方解答手冊）",
            "html": "<div class=\"formula-table-wrap\"><table class=\"formula-table\"><thead><tr><th><span class=\"math\"><i>v</i><sub>be</sub></span> (mV)</th><th><span class=\"math\"><i>i</i><sub>c</sub>/<i>I</i><sub>C</sub></span>（指數特性）</th><th><span class=\"math\"><i>i</i><sub>c</sub>/<i>I</i><sub>C</sub></span>（小訊號近似）</th><th>誤差 (%)</th></tr></thead><tbody><tr><td>+1</td><td>+0.041</td><td>+0.040</td><td>−2.4</td></tr><tr><td>−1</td><td>−0.039</td><td>−0.040</td><td>+2.4</td></tr><tr><td>+2</td><td>+0.083</td><td>+0.080</td><td>−3.6</td></tr><tr><td>−2</td><td>−0.077</td><td>−0.080</td><td>+3.9</td></tr><tr><td>+5</td><td>+0.221</td><td>+0.200</td><td>−9.7</td></tr><tr><td>−5</td><td>−0.181</td><td>−0.200</td><td>+10.3</td></tr><tr><td>+8</td><td>+0.377</td><td>+0.320</td><td>−15.2</td></tr><tr><td>−8</td><td>−0.274</td><td>−0.320</td><td>+16.8</td></tr><tr><td>+10</td><td>+0.492</td><td>+0.400</td><td>−18.7</td></tr><tr><td>−10</td><td>−0.330</td><td>−0.400</td><td>+21.3</td></tr><tr><td>+12</td><td>+0.616</td><td>+0.480</td><td>−22.1</td></tr><tr><td>−12</td><td>−0.381</td><td>−0.480</td><td>+25.9</td></tr></tbody></table></div>"
          },
          {
            "title": "步驟 3：評論小訊號近似的適用範圍",
            "html": "由表中結果可見：當輸入訊號為 <span class=\"math\">±5 mV</span> 時，小訊號近似所引入的誤差已達約 <span class=\"math\">10%</span>；當輸入訊號增至 <span class=\"math\">±10 mV</span> 時，誤差更上升至超過 <span class=\"math\">20%</span>。因此一般工程上要求 <span class=\"math\">|<i>v</i><sub>be</sub>| ≪ <i>V</i><sub>T</sub></span>（通常限制在 <span class=\"math\">|<i>v</i><sub>be</sub>| ≤ 5 mV</span> 或 <span class=\"math\">10 mV</span> 以內），小訊號近似才具有良好準確度。"
          }
        ],
        "pitfalls": [
          "正負對稱的 <span class=\"math\"><i>v</i><sub>be</sub></span> 所造成的相對誤差並不完全對稱（例如 <span class=\"math\">+10 mV</span> 誤差為 <span class=\"math\">−18.7%</span>，而 <span class=\"math\">−10 mV</span> 為 <span class=\"math\">+21.3%</span>），這是因為指數函數具非對稱曲率（向上凹）。"
        ],
        "finalAnswer": "v_be = ±5 mV 時誤差約 10%，v_be = ±10 mV 時誤差超過 20%；小訊號近似應限制在 |v_be| ≤ 5 mV（或遠小於 V_T = 25 mV）以內"
      }
    },
    {
      "id": "p6.43",
      "kind": "problem",
      "number": "6.43",
      "section": "6.2",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "BJT 小訊號參數",
        "偏壓電流影響"
      ],
      "keywords": "BJT gm rpi re beta 100 0.5mA 50uA 小訊號參數 偏壓電流相依性",
      "enProblem": "A transistor with <span class=\"math\"><i>β</i> = 100</span> is biased to operate at a dc collector current of <span class=\"math\">0.5 mA</span>. Find the values of <span class=\"math\"><i>g</i><sub>m</sub></span>, <span class=\"math\"><i>r</i><sub>π</sub></span>, and <span class=\"math\"><i>r</i><sub>e</sub></span>. Repeat for a bias current of <span class=\"math\">50 μA</span>.",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_43_prob.webp",
          "caption": "課本原題 Problem 6.43"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_43_prob.webp",
          "caption": "課本原題 Problem 6.43"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_43_sol.webp",
          "caption": "官方解答手冊 6.43"
        }
      ],
      "zhTranslation": "一個 <span class=\"math\"><i>β</i> = 100</span> 的電晶體被偏壓於 <span class=\"math\">0.5 mA</span> 的直流集極電流下操作，試求 <span class=\"math\"><i>g</i><sub>m</sub></span>、<span class=\"math\"><i>r</i><sub>π</sub></span> 與 <span class=\"math\"><i>r</i><sub>e</sub></span> 的數值；並對 <span class=\"math\">50 μA</span> 的偏壓電流重複計算。",
      "zhHint": "套用 <span class=\"math\"><i>g</i><sub>m</sub> = <i>I</i><sub>C</sub> / <i>V</i><sub>T</sub></span>、<span class=\"math\"><i>r</i><sub>π</sub> = <i>β</i> / <i>g</i><sub>m</sub></span> 與 <span class=\"math\"><i>r</i><sub>e</sub> = <i>α</i><i>V</i><sub>T</sub> / <i>I</i><sub>C</sub></span>，並觀察電流變為十分之一時各參數的倍數變化。",
      "zhGuide": {
        "concept": "BJT 的小訊號參數直接與直流偏壓電流連動：<span class=\"math\"><i>g</i><sub>m</sub></span> 與 <span class=\"math\"><i>I</i><sub>C</sub></span> 成正比，而電阻參數 <span class=\"math\"><i>r</i><sub>π</sub></span> 與 <span class=\"math\"><i>r</i><sub>e</sub></span> 則與 <span class=\"math\"><i>I</i><sub>C</sub></span> 成反比。",
        "steps": [
          {
            "title": "步驟 1：計算 <span class=\"math\"><i>I</i><sub>C</sub> = 0.5 mA</span> 時的參數",
            "html": "取 <span class=\"math\"><i>V</i><sub>T</sub> = 25 mV = 0.025 V</span>，且 <span class=\"math\"><i>α</i> = <span class=\"frac\"><span><i>β</i></span><span><i>β</i> + 1</span></span> = <span class=\"frac\"><span>100</span><span>101</span></span> ≈ 0.99</span>：<span class=\"math-block\"><i>g</i><sub>m</sub> = <span class=\"frac\"><span><i>I</i><sub>C</sub></span><span><i>V</i><sub>T</sub></span></span> = <span class=\"frac\"><span>0.5 mA</span><span>0.025 V</span></span> = 20 mA/V</span><span class=\"math-block\"><i>r</i><sub>π</sub> = <span class=\"frac\"><span><i>β</i></span><span><i>g</i><sub>m</sub></span></span> = <span class=\"frac\"><span>100</span><span>20 mA/V</span></span> = 5 kΩ</span><span class=\"math-block\"><i>r</i><sub>e</sub> = <span class=\"frac\"><span><i>V</i><sub>T</sub></span><span><i>I</i><sub>E</sub></span></span> = <span class=\"frac\"><span><i>α</i><i>V</i><sub>T</sub></span><span><i>I</i><sub>C</sub></span></span> = <span class=\"frac\"><span>0.99 × 25 mV</span><span>0.5 mA</span></span> ≈ 50 Ω</span>"
          },
          {
            "title": "步驟 2：計算 <span class=\"math\"><i>I</i><sub>C</sub> = 50 μA = 0.05 mA</span> 時的參數",
            "html": "偏壓電流降為原本的 <span class=\"math\">1/10</span>：<span class=\"math-block\"><i>g</i><sub>m</sub> = <span class=\"frac\"><span><i>I</i><sub>C</sub></span><span><i>V</i><sub>T</sub></span></span> = <span class=\"frac\"><span>0.05 mA</span><span>0.025 V</span></span> = 2 mA/V</span><span class=\"math-block\"><i>r</i><sub>π</sub> = <span class=\"frac\"><span><i>β</i></span><span><i>g</i><sub>m</sub></span></span> = <span class=\"frac\"><span>100</span><span>2 mA/V</span></span> = 50 kΩ</span><span class=\"math-block\"><i>r</i><sub>e</sub> = <span class=\"frac\"><span><i>α</i><i>V</i><sub>T</sub></span><span><i>I</i><sub>C</sub></span></span> = <span class=\"frac\"><span>0.99 × 25 mV</span><span>0.05 mA</span></span> ≈ 500 Ω</span>"
          }
        ],
        "pitfalls": [
          "官方解答圖片最後一行分母誤印為 <span class=\"math\">0.5 mA</span>，實際應為 <span class=\"math\">0.05 mA</span>，計算結果 <span class=\"math\"><i>r</i><sub>e</sub> = 495 Ω ≈ 500 Ω</span> 正確。",
          "低電流偏壓雖可降低功耗並大幅提高輸入電阻 <span class=\"math\"><i>r</i><sub>π</sub></span>，但轉導 <span class=\"math\"><i>g</i><sub>m</sub></span> 會等比例下降。"
        ],
        "finalAnswer": "I_C = 0.5 mA: g_m = 20 mA/V, r_π = 5 kΩ, r_e ≈ 50 Ω; I_C = 50 μA: g_m = 2 mA/V, r_π = 50 kΩ, r_e ≈ 500 Ω"
      }
    },
    {
      "id": "p6.44",
      "kind": "problem",
      "number": "6.44",
      "section": "6.2",
      "ready": true,
      "essential": false,
      "design": true,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "BJT 放大器設計",
        "偏壓電流選擇",
        "最小 β 規格"
      ],
      "keywords": "BJT design gm 30mA/V base input resistance 3000 ohm minimum beta IC 設計 偏壓電流 最小beta",
      "enProblem": "A designer wishes to create a BJT amplifier with a <span class=\"math\"><i>g</i><sub>m</sub></span> of <span class=\"math\">30 mA/V</span> and a base input resistance of <span class=\"math\">3000 Ω</span> or more. What collector-bias current should he choose? What is the minimum <span class=\"math\"><i>β</i></span> he can tolerate for the transistor used?",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_44_prob.webp",
          "caption": "課本原題 Problem 6.44"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_44_prob.webp",
          "caption": "課本原題 Problem 6.44"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_44_sol.webp",
          "caption": "官方解答手冊 6.44"
        }
      ],
      "zhTranslation": "一位設計師想設計一個 BJT 放大器，使其轉導 <span class=\"math\"><i>g</i><sub>m</sub> = 30 mA/V</span>，且基極輸入電阻至少為 <span class=\"math\">3000 Ω</span>。他應選擇多大的集極偏壓電流 <span class=\"math\"><i>I</i><sub>C</sub></span>？所用電晶體能容許的最小 <span class=\"math\"><i>β</i></span> 值為何？",
      "zhHint": "BJT 的 <span class=\"math\"><i>g</i><sub>m</sub></span> 只取決於 <span class=\"math\"><i>I</i><sub>C</sub></span>，可直接算出 <span class=\"math\"><i>I</i><sub>C</sub></span>；基極輸入電阻即為 <span class=\"math\"><i>r</i><sub>π</sub> = <i>β</i> / <i>g</i><sub>m</sub></span>，由 <span class=\"math\"><i>r</i><sub>π</sub> ≥ 3 kΩ</span> 解出 <span class=\"math\"><i>β</i><sub>min</sub></span>。",
      "zhGuide": {
        "concept": "對共射極型態（射極接地）的 BJT 而言，轉導 <span class=\"math\"><i>g</i><sub>m</sub></span> 唯一決定了直流集極電流 <span class=\"math\"><i>I</i><sub>C</sub></span>，而輸入電阻需求 <span class=\"math\"><i>r</i><sub>π</sub> = <i>β</i> / <i>g</i><sub>m</sub></span> 則對電晶體的電流增益 <span class=\"math\"><i>β</i></span> 設下最低門檻。",
        "steps": [
          {
            "title": "步驟 1：由目標轉導 <span class=\"math\"><i>g</i><sub>m</sub></span> 決定集極偏壓電流 <span class=\"math\"><i>I</i><sub>C</sub></span>",
            "html": "已知 <span class=\"math\"><i>g</i><sub>m</sub> = 30 mA/V</span> 且 <span class=\"math\"><i>V</i><sub>T</sub> = 25 mV = 0.025 V</span>：<span class=\"math-block\"><i>g</i><sub>m</sub> = <span class=\"frac\"><span><i>I</i><sub>C</sub></span><span><i>V</i><sub>T</sub></span></span> ⇒ <i>I</i><sub>C</sub> = <i>g</i><sub>m</sub><i>V</i><sub>T</sub> = 30 × 0.025 = 0.75 mA</span>"
          },
          {
            "title": "步驟 2：由基極輸入電阻下限求最小 <span class=\"math\"><i>β</i></span>",
            "html": "基極輸入電阻為 <span class=\"math\"><i>r</i><sub>π</sub></span>，要求 <span class=\"math\"><i>r</i><sub>π</sub> ≥ 3000 Ω = 3 kΩ</span>：<span class=\"math-block\"><i>r</i><sub>π</sub> = <span class=\"frac\"><span><i>β</i></span><span><i>g</i><sub>m</sub></span></span> = <span class=\"frac\"><span><i>β</i></span><span>30 mA/V</span></span> ≥ 3 kΩ ⇒ <i>β</i> ≥ 90</span>因此，可容許的最小電流增益為 <span class=\"math\"><i>β</i><sub>min</sub> = 90</span>。"
          }
        ],
        "pitfalls": [
          "計算 <span class=\"math\"><i>β</i> = <i>g</i><sub>m</sub><i>r</i><sub>π</sub></span> 時注意單位匹配：<span class=\"math\">(mA/V) × kΩ = 無因次</span>，故 <span class=\"math\">30 mA/V × 3 kΩ = 90</span>。",
          "題目問「3000 Ω or more」，表示設計不等式方向為 <span class=\"math\"><i>r</i><sub>π</sub> ≥ 3 kΩ</span>，因此得到的是 <span class=\"math\"><i>β</i></span> 的下限（最小值）。"
        ],
        "finalAnswer": "I_C = 0.75 mA, β_min = 90"
      }
    },
    {
      "id": "p6.45",
      "kind": "problem",
      "number": "6.45",
      "section": "6.2",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "輸入電阻極值分析",
        "偏壓漂移與製程變異",
        "rπ 範圍"
      ],
      "keywords": "BJT rpi extreme values beta 50 to 150 IC variation 20% worst-case 輸入電阻極值 製程變異 偏壓漂移",
      "enProblem": "A transistor operating with nominal <span class=\"math\"><i>g</i><sub>m</sub></span> of <span class=\"math\">40 mA/V</span> has a <span class=\"math\"><i>β</i></span> that ranges from 50 to 150. Also, the bias circuit, being less than ideal, allows a <span class=\"math\">±20%</span> variation in <span class=\"math\"><i>I</i><sub>C</sub></span>. What are the extreme values found of the resistance looking into the base?",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_45_prob.webp",
          "caption": "課本原題 Problem 6.45"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_45_prob.webp",
          "caption": "課本原題 Problem 6.45"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_45_sol.webp",
          "caption": "官方解答手冊 6.45"
        },
        {
          "src": "./assets/electronics-ch6/p6_45_sol_2.webp",
          "caption": "官方解答手冊 6.45（續 2）"
        }
      ],
      "zhTranslation": "一個操作在標稱轉導 <span class=\"math\"><i>g</i><sub>m</sub> = 40 mA/V</span> 的電晶體，其 <span class=\"math\"><i>β</i></span> 值變化範圍為 <span class=\"math\">50</span> 至 <span class=\"math\">150</span>；此外，由於偏壓電路不夠理想，允許 <span class=\"math\"><i>I</i><sub>C</sub></span> 產生 <span class=\"math\">±20%</span> 的變動。試問從基極看入的輸入電阻極值（最小值與最大值）為何？",
      "zhHint": "寫出 <span class=\"math\"><i>r</i><sub>π</sub> = <i>β</i> / <i>g</i><sub>m</sub></span> 與 <span class=\"math\"><i>g</i><sub>m</sub> = <i>I</i><sub>C</sub> / <i>V</i><sub>T</sub></span>；<span class=\"math\"><i>I</i><sub>C</sub></span> 的 <span class=\"math\">±20%</span> 變動使 <span class=\"math\"><i>g</i><sub>m</sub></span> 也在 <span class=\"math\">±20%</span> 間變化，分別取最壞情況組合即可。",
      "zhGuide": {
        "concept": "實際電路設計須考慮製程變異（<span class=\"math\"><i>β</i></span> 離散性）與偏壓誤差（<span class=\"math\"><i>I</i><sub>C</sub></span> 漂移）的最壞情況（worst-case）組合；由於 <span class=\"math\"><i>r</i><sub>π</sub> = <i>β</i> / <i>g</i><sub>m</sub></span>，最小 <span class=\"math\"><i>r</i><sub>π</sub></span> 發生在最小 <span class=\"math\"><i>β</i></span> 與最大 <span class=\"math\"><i>g</i><sub>m</sub></span> 同時出現時，反之亦然。",
        "steps": [
          {
            "title": "步驟 1：求取 <span class=\"math\"><i>g</i><sub>m</sub></span> 的變動範圍",
            "html": "因為 <span class=\"math\"><i>g</i><sub>m</sub> = <i>I</i><sub>C</sub> / <i>V</i><sub>T</sub></span> 與 <span class=\"math\"><i>I</i><sub>C</sub></span> 成正比，當標稱 <span class=\"math\"><i>g</i><sub>m</sub> = 40 mA/V</span> 且 <span class=\"math\"><i>I</i><sub>C</sub></span> 變動 <span class=\"math\">±20%</span> 時：<span class=\"math-block\"><i>g</i><sub>m,min</sub> = 40 × (1 − 0.20) = 32 mA/V</span><span class=\"math-block\"><i>g</i><sub>m,max</sub> = 40 × (1 + 0.20) = 48 mA/V</span>亦即 <span class=\"math\"><i>g</i><sub>m</sub></span> 落於 <span class=\"math\">32 mA/V</span> 至 <span class=\"math\">48 mA/V</span> 之間。"
          },
          {
            "title": "步驟 2：求基極輸入電阻 <span class=\"math\"><i>r</i><sub>π</sub></span> 的極值",
            "html": "由 <span class=\"math\"><i>r</i><sub>π</sub> = <span class=\"frac\"><span><i>β</i></span><span><i>g</i><sub>m</sub></span></span></span>，其範圍為 <span class=\"math\"><span class=\"frac\"><span>50 至 150</span><span>32 至 48 mA/V</span></span></span>：<br>最小輸入電阻（取最小 <span class=\"math\"><i>β</i></span> 與最大 <span class=\"math\"><i>g</i><sub>m</sub></span>）：<span class=\"math-block\"><i>r</i><sub>π,min</sub> = <span class=\"frac\"><span>50</span><span>48 mA/V</span></span> = 1.04 kΩ</span>最大輸入電阻（取最大 <span class=\"math\"><i>β</i></span> 與最小 <span class=\"math\"><i>g</i><sub>m</sub></span>）：<span class=\"math-block\"><i>r</i><sub>π,max</sub> = <span class=\"frac\"><span>150</span><span>32 mA/V</span></span> ≈ 4.7 kΩ</span>（精確值為 <span class=\"math\">4.6875 kΩ</span>）"
          }
        ],
        "pitfalls": [
          "求分式 <span class=\"math\"><i>β</i> / <i>g</i><sub>m</sub></span> 的極值時，分子取最小、分母要取最大才會得到整體最小值（<span class=\"math\">50 / 48</span>），切勿誤將 <span class=\"math\">50</span> 配 <span class=\"math\">32</span>。"
        ],
        "finalAnswer": "r_π(min) = 1.04 kΩ, r_π(max) = 4.7 kΩ"
      }
    },
    {
      "id": "p6.46",
      "kind": "problem",
      "number": "6.46",
      "section": "6.2",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "BJT 小訊號操作",
        "總瞬時量",
        "共射極電壓增益"
      ],
      "keywords": "6.46 BJT Fig 6.21 iC vC iB instantaneous quantities voltage gain 總瞬時電流 電壓增益 共射極",
      "enProblem": "In the circuit of Fig. 6.21, <span class=\"math\"><i>V</i><sub><i>BE</i></sub></span> is adjusted so that <span class=\"math\"><i>V</i><sub><i>C</i></sub> = 1 V</span>. If <span class=\"math\"><i>V</i><sub><i>CC</i></sub> = 3 V</span>, <span class=\"math\"><i>R</i><sub><i>C</i></sub> = 2 kΩ</span>, and a signal <span class=\"math\"><i>v</i><sub><i>be</i></sub> = 0.005 sin <i>ωt</i></span> volts is applied, find expressions for the total instantaneous quantities <span class=\"math\"><i>i</i><sub><i>C</i></sub>(<i>t</i>)</span>, <span class=\"math\"><i>v</i><sub><i>C</i></sub>(<i>t</i>)</span>, and <span class=\"math\"><i>i</i><sub><i>B</i></sub>(<i>t</i>)</span>. Assume linear operation. The transistor has <span class=\"math\"><i>β</i> = 100</span>. What is the voltage gain?",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_21.webp",
          "caption": "參考課本原圖 Figure 6.21"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_46_prob.webp",
          "caption": "課本原題 Problem 6.46"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_46_prob.webp",
          "caption": "課本原題 Problem 6.46"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_21.webp",
          "caption": "參考課本原圖 Figure 6.21"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_46_sol.webp",
          "caption": "官方解答手冊 6.46"
        }
      ],
      "zhTranslation": "在 Fig. 6.21 的電路中，調整 <span class=\"math\"><i>V</i><sub>BE</sub></span> 使得集極直流電壓 <span class=\"math\"><i>V</i><sub>C</sub> = 1 V</span>。若 <span class=\"math\"><i>V</i><sub>CC</sub> = 3 V</span>、<span class=\"math\"><i>R</i><sub>C</sub> = 2 kΩ</span>，且施加輸入訊號 <span class=\"math\"><i>v</i><sub>be</sub> = 0.005 sin <i>ωt</i> V</span>，試求總瞬時量 <span class=\"math\"><i>i</i><sub>C</sub>(<i>t</i>)</span>、<span class=\"math\"><i>v</i><sub>C</sub>(<i>t</i>)</span> 與 <span class=\"math\"><i>i</i><sub>B</sub>(<i>t</i>)</span> 的表示式（假設為線性操作）。已知電晶體的 <span class=\"math\"><i>β</i> = 100</span>，其電壓增益為何？",
      "zhHint": "先由直流偏壓 <span class=\"math\"><i>V</i><sub>CC</sub></span> 與 <span class=\"math\"><i>V</i><sub>C</sub></span> 求出 <span class=\"math\"><i>I</i><sub>C</sub></span> 及轉導 <span class=\"math\"><i>g</i><sub>m</sub> = <i>I</i><sub>C</sub> / <i>V</i><sub>T</sub></span>，再將直流分量與小訊號分量疊加得到總瞬時量。",
      "zhGuide": {
        "concept": "在線性小訊號操作下，BJT 電路中的每個電流與電壓皆為「直流偏壓分量」與「交流小訊號分量」之疊加（例如 <span class=\"math\"><i>i</i><sub>C</sub>(<i>t</i>) = <i>I</i><sub>C</sub> + <i>i</i><sub>c</sub></span>）。",
        "steps": [
          {
            "title": "步驟 1：求直流集極電流 <i>I</i><sub>C</sub> 與轉導 <i>g</i><sub>m</sub>",
            "html": "由 Fig. 6.21 可知直流集極電流為：<span class=\"math-block\"><i>I</i><sub>C</sub> = <span class=\"frac\"><span><i>V</i><sub>CC</sub> − <i>V</i><sub>C</sub></span><span><i>R</i><sub>C</sub></span></span> = <span class=\"frac\"><span>3 − 1</span><span>2 kΩ</span></span> = <b>1 mA</b></span>代入室溫熱電壓 <span class=\"math\"><i>V</i><sub>T</sub> = 25 mV = 0.025 V</span>，求得小訊號轉導：<span class=\"math-block\"><i>g</i><sub>m</sub> = <span class=\"frac\"><span><i>I</i><sub>C</sub></span><span><i>V</i><sub>T</sub></span></span> = <span class=\"frac\"><span>1 mA</span><span>0.025 V</span></span> = <b>40 mA/V</b></span>"
          },
          {
            "title": "步驟 2：求總瞬時集極電流 <i>i</i><sub>C</sub>(<i>t</i>) 與集極電壓 <i>v</i><sub>C</sub>(<i>t</i>)",
            "html": "已知 <span class=\"math\"><i>v</i><sub>be</sub> = 0.005 sin <i>ωt</i> V</span>，小訊號集極電流為：<span class=\"math-block\"><i>i</i><sub>c</sub> = <i>g</i><sub>m</sub><i>v</i><sub>be</sub> = 40 × 0.005 sin <i>ωt</i> = 0.2 sin <i>ωt</i> mA</span>故總瞬時集極電流與集極電壓分別為：<span class=\"math-block\"><i>i</i><sub>C</sub>(<i>t</i>) = <i>I</i><sub>C</sub> + <i>i</i><sub>c</sub> = <b>1 + 0.2 sin <i>ωt</i> mA</b></span><span class=\"math-block\"><i>v</i><sub>C</sub>(<i>t</i>) = <i>V</i><sub>CC</sub> − <i>R</i><sub>C</sub><i>i</i><sub>C</sub>(<i>t</i>) = 3 − 2(1 + 0.2 sin <i>ωt</i>) = <b>1 − 0.4 sin <i>ωt</i> V</b></span>"
          },
          {
            "title": "步驟 3：求總瞬時基極電流 <i>i</i><sub>B</sub>(<i>t</i>) 與電壓增益 <i>A</i><sub>v</sub>",
            "html": "在主動區中 <span class=\"math\"><i>i</i><sub>B</sub>(<i>t</i>) = <i>i</i><sub>C</sub>(<i>t</i>) / <i>β</i></span>（<span class=\"math\"><i>β</i> = 100</span>），得：<span class=\"math-block\"><i>i</i><sub>B</sub>(<i>t</i>) = <span class=\"frac\"><span>1 + 0.2 sin <i>ωt</i></span><span>100</span></span> = <b>0.01 + 0.002 sin <i>ωt</i> mA</b></span>取集極交流訊號 <span class=\"math\"><i>v</i><sub>c</sub> = −0.4 sin <i>ωt</i> V</span> 對輸入 <span class=\"math\"><i>v</i><sub>be</sub></span> 之比值，得到電壓增益：<span class=\"math-block\"><i>A</i><sub>v</sub> = <span class=\"frac\"><span><i>v</i><sub>c</sub></span><span><i>v</i><sub>be</sub></span></span> = −<span class=\"frac\"><span>0.4</span><span>0.005</span></span> = <b>−80 V/V</b></span>"
          }
        ],
        "pitfalls": [
          "計算 <span class=\"math\"><i>v</i><sub>C</sub>(<i>t</i>)</span> 時注意單位一致：<span class=\"math\"><i>R</i><sub>C</sub></span> 用 <span class=\"math\">kΩ</span> 搭配 <span class=\"math\"><i>i</i><sub>C</sub></span> 用 <span class=\"math\">mA</span>，乘積直接為 <span class=\"math\">V</span>。",
          "小訊號幅度 <span class=\"math\"><i>v̂</i><sub>be</sub> = 5 mV ≪ 25 mV</span>，符合 BJT 小訊號線性近似條件。"
        ],
        "finalAnswer": "i_C(t) = 1 + 0.2 sin ωt mA, v_C(t) = 1 − 0.4 sin ωt V, i_B(t) = 0.01 + 0.002 sin ωt mA, A_v = −80 V/V"
      }
    },
    {
      "id": "p6.47",
      "kind": "problem",
      "number": "6.47",
      "section": "6.2",
      "ready": true,
      "essential": false,
      "design": true,
      "difficulty": 1,
      "devices": [
        "BJT"
      ],
      "topics": [
        "BJT 放大器設計",
        "最大輸出擺幅",
        "主動區邊界條件"
      ],
      "keywords": "6.47 BJT design Fig 6.21 maximum signal collector active region VCEsat 0.3 V voltage gain 最大輸出訊號 主動區 設計",
      "enProblem": "We wish to design the amplifier circuit of Fig. 6.21 under the constraint that <span class=\"math\"><i>V</i><sub><i>CC</i></sub></span> is fixed. Let the input signal <span class=\"math\"><i>v</i><sub><i>be</i></sub> = <i>V̂</i><sub><i>be</i></sub> sin <i>ωt</i></span>, where <span class=\"math\"><i>V̂</i><sub><i>be</i></sub></span> is the maximum value for acceptable linearity. For the design that results in the largest signal at the collector, without the BJT leaving the active region, show that<div class=\"math-block\"><i>R</i><sub><i>C</i></sub><i>I</i><sub><i>C</i></sub> = (<i>V</i><sub><i>CC</i></sub> − 0.3)/(1 + <span class=\"frac\"><span><i>V̂</i><sub><i>be</i></sub></span><span><i>V</i><sub><i>T</i></sub></span></span>)</div>and find an expression for the voltage gain obtained. For <span class=\"math\"><i>V</i><sub><i>CC</i></sub> = 3 V</span> and <span class=\"math\"><i>V̂</i><sub><i>be</i></sub> = 5 mV</span>, find the dc voltage at the collector, the amplitude of the output voltage signal, and the voltage gain.",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_2.webp",
          "caption": "參考課本原圖 Figure 6.2"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_47_prob.webp",
          "caption": "課本原題 Problem 6.47"
        },
        {
          "src": "./assets/electronics-ch6/p6_47_prob_2.webp",
          "caption": "課本原題 Problem 6.47（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_47_prob.webp",
          "caption": "課本原題 Problem 6.47"
        },
        {
          "src": "./assets/electronics-ch6/p6_47_prob_2.webp",
          "caption": "課本原題 Problem 6.47（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_2.webp",
          "caption": "參考課本原圖 Figure 6.2"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_47_sol.webp",
          "caption": "官方解答手冊 6.47"
        },
        {
          "src": "./assets/electronics-ch6/p6_47_sol_2.webp",
          "caption": "官方解答手冊 6.47（續 2）"
        }
      ],
      "zhTranslation": "我們希望在電源電壓 <span class=\"math\"><i>V</i><sub>CC</sub></span> 固定的限制下，設計 Fig. 6.21 的放大器電路。設輸入訊號為 <span class=\"math\"><i>v</i><sub>be</sub> = <i>V̂</i><sub>be</sub> sin <i>ωt</i></span>，其中 <span class=\"math\"><i>V̂</i><sub>be</sub></span> 為維持可接受線性度的最大振幅。為了在 BJT 不離開主動區的前提下，於集極獲得最大的輸出訊號，試證明：<br><span class=\"math-block\"><i>R</i><sub>C</sub><i>I</i><sub>C</sub> = <span class=\"frac\"><span><i>V</i><sub>CC</sub> − 0.3</span><span>1 + <span class=\"frac\"><span><i>V̂</i><sub>be</sub></span><span><i>V</i><sub>T</sub></span></span></span></span></span>並求出此時所獲得的電壓增益表示式。若 <span class=\"math\"><i>V</i><sub>CC</sub> = 3 V</span> 且 <span class=\"math\"><i>V̂</i><sub>be</sub> = 5 mV</span>，試求集極直流電壓、輸出電壓訊號的振幅以及電壓增益。",
      "zhHint": "固定 <span class=\"math\"><i>V̂</i><sub>be</sub></span> 時，要使輸出振幅 <span class=\"math\"><i>V̂</i><sub>o</sub> = |<i>A</i><sub>v</sub>|<i>V̂</i><sub>be</sub></span> 最大，必須把集極直流偏壓 <span class=\"math\"><i>V</i><sub>CE</sub></span> 降到剛好在輸出負半週谷底觸及主動區邊界 <span class=\"math\"><i>V</i><sub>CEsat</sub> = 0.3 V</span>。",
      "zhGuide": {
        "concept": "在線性度限制最大輸入振幅 <span class=\"math\"><i>V̂</i><sub>be</sub></span> 後，最大輸出擺幅等價於最大化增益量值 <span class=\"math\">|<i>A</i><sub>v</sub>| = <i>I</i><sub>C</sub><i>R</i><sub>C</sub> / <i>V</i><sub>T</sub></span>，其極限發生於集極負峰值剛好到達飽和邊界 <span class=\"math\"><i>V</i><sub>CEsat</sub> = 0.3 V</span>。",
        "steps": [
          {
            "title": "步驟 1：建立主動區邊界條件並證明 <i>R</i><sub>C</sub><i>I</i><sub>C</sub> 公式",
            "html": "欲使輸出振幅最大，需使 <span class=\"math\">|<i>A</i><sub>v</sub>|</span> 最大，即讓直流壓降 <span class=\"math\"><i>I</i><sub>C</sub><i>R</i><sub>C</sub></span> 盡可能大（亦即把直流偏壓 <span class=\"math\"><i>V</i><sub>CE</sub></span> 設為不進入飽和區的最小值）。在輸出訊號的負峰值處設 <span class=\"math\"><i>V</i><sub>CE,min</sub> = <i>V</i><sub>CEsat</sub> = 0.3 V</span>：<span class=\"math-block\"><i>V</i><sub>CE</sub> − |<i>A</i><sub>v</sub>|<i>V̂</i><sub>be</sub> = 0.3</span>將 <span class=\"math\"><i>V</i><sub>CE</sub> = <i>V</i><sub>CC</sub> − <i>I</i><sub>C</sub><i>R</i><sub>C</sub></span> 與 <span class=\"math\">|<i>A</i><sub>v</sub>| = <i>g</i><sub>m</sub><i>R</i><sub>C</sub> = <span class=\"frac\"><span><i>I</i><sub>C</sub><i>R</i><sub>C</sub></span><span><i>V</i><sub>T</sub></span></span></span> 代入上式：<span class=\"math-block\"><i>V</i><sub>CC</sub> − <i>I</i><sub>C</sub><i>R</i><sub>C</sub> − <span class=\"frac\"><span><i>V̂</i><sub>be</sub></span><span><i>V</i><sub>T</sub></span></span><i>I</i><sub>C</sub><i>R</i><sub>C</sub> = 0.3</span>整理即得：<span class=\"math-block\"><i>R</i><sub>C</sub><i>I</i><sub>C</sub> = <span class=\"frac\"><span><i>V</i><sub>CC</sub> − 0.3</span><span>1 + <span class=\"frac\"><span><i>V̂</i><sub>be</sub></span><span><i>V</i><sub>T</sub></span></span></span></span></span>"
          },
          {
            "title": "步驟 2：推導電壓增益表示式",
            "html": "因為共射極小訊號電壓增益為 <span class=\"math\"><i>A</i><sub>v</sub> = −<span class=\"frac\"><span><i>I</i><sub>C</sub><i>R</i><sub>C</sub></span><span><i>V</i><sub>T</sub></span></span></span>，將步驟 1 的 <span class=\"math\"><i>I</i><sub>C</sub><i>R</i><sub>C</sub></span> 代入並將分子分母同乘 <span class=\"math\"><i>V</i><sub>T</sub></span>：<span class=\"math-block\"><i>A</i><sub>v</sub> = −<span class=\"frac\"><span><i>V</i><sub>CC</sub> − 0.3</span><span><i>V</i><sub>T</sub> + <i>V̂</i><sub>be</sub></span></span></span>"
          },
          {
            "title": "步驟 3：代入數值 <i>V</i><sub>CC</sub> = 3 V、<i>V̂</i><sub>be</sub> = 5 mV",
            "html": "取 <span class=\"math\"><i>V</i><sub>T</sub> = 25 mV = 0.025 V</span>，先計算 <span class=\"math\"><i>I</i><sub>C</sub><i>R</i><sub>C</sub></span>：<span class=\"math-block\"><i>I</i><sub>C</sub><i>R</i><sub>C</sub> = <span class=\"frac\"><span>3 − 0.3</span><span>1 + <span class=\"frac\"><span>5</span><span>25</span></span></span></span> = <span class=\"frac\"><span>2.7</span><span>1.2</span></span> = 2.25 V</span>由此求得集極直流電壓、輸出訊號振幅與電壓增益：<span class=\"math-block\"><i>V</i><sub>CE</sub> = <i>V</i><sub>C</sub> = <i>V</i><sub>CC</sub> − <i>I</i><sub>C</sub><i>R</i><sub>C</sub> = 3 − 2.25 = <b>0.75 V</b></span><span class=\"math-block\"><i>V̂</i><sub>o</sub> = <i>V</i><sub>CE</sub> − 0.3 = 0.75 − 0.3 = <b>0.45 V</b></span><span class=\"math-block\"><i>A</i><sub>v</sub> = −<span class=\"frac\"><span>3 − 0.3</span><span>0.025 + 0.005</span></span> = −<span class=\"frac\"><span>2.7</span><span>0.03</span></span> = <b>−90 V/V</b></span>驗算：<span class=\"math\"><i>A</i><sub>v</sub> = −2.25 / 0.025 = −90 V/V</span>，且 <span class=\"math\"><i>V̂</i><sub>o</sub> = |<i>A</i><sub>v</sub>| × <i>V̂</i><sub>be</sub> = 90 × 5 mV = 450 mV = 0.45 V</span>。"
          }
        ],
        "pitfalls": [
          "BJT 主動區／飽和區交界依課本慣例取 <span class=\"math\"><i>V</i><sub>CEsat</sub> = 0.3 V</span>，而非 MOSFET 的 <span class=\"math\"><i>V</i><sub>OV</sub></span>。",
          "此處「最佳偏壓」不是對稱擺幅的電源一半，因為題目先固定了最大輸入振幅 <span class=\"math\"><i>V̂</i><sub>be</sub></span>，而非允許任意大的輸入訊號。"
        ],
        "finalAnswer": "A_v = −(V_CC − 0.3)/(V_T + V̂_be); V_C = 0.75 V, V̂_o = 0.45 V, A_v = −90 V/V"
      }
    },
    {
      "id": "p6.48",
      "kind": "problem",
      "number": "6.48",
      "section": "6.2",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "T 等效模型",
        "小訊號輸入電阻",
        "模型等效證明"
      ],
      "keywords": "6.48 BJT T model Fig 6.27(a) input resistance r_pi base emitter T模型 輸入電阻 證明",
      "enProblem": "Using the T model of Fig. 6.27(a), show that the input resistance between base and emitter, looking into the base, is equal to <span class=\"math\"><i>r</i><sub><i>π</i></sub></span>.",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_27.webp",
          "caption": "參考課本原圖 Figure 6.27"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_48_prob.webp",
          "caption": "課本原題 Problem 6.48"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_48_prob.webp",
          "caption": "課本原題 Problem 6.48"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_27.webp",
          "caption": "參考課本原圖 Figure 6.27"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_48_sol.webp",
          "caption": "官方解答手冊 6.48"
        }
      ],
      "zhTranslation": "利用 Fig. 6.27(a) 的 BJT 小訊號 T 模型，試證明從基極（B）往基極與射極（E）之間看入的輸入電阻等於 <span class=\"math\"><i>r</i><sub>π</sub></span>。",
      "zhHint": "將射極接地並在基極施加測試電壓 <span class=\"math\"><i>v</i><sub>be</sub></span>，利用節點電流法（KCL）表示基極電流 <span class=\"math\"><i>i</i><sub>b</sub></span>，再結合 <span class=\"math\"><i>r</i><sub>e</sub> = <i>α</i> / <i>g</i><sub>m</sub></span> 與 <span class=\"math\"><i>β</i> = <i>α</i> / (1 − <i>α</i>)</span> 化簡。",
      "zhGuide": {
        "concept": "BJT 的 T 模型與混合 π 模型在端點外特性上完全等價；即使 T 模型將電阻 <span class=\"math\"><i>r</i><sub>e</sub></span> 畫在射極端，從基極看入的輸入電阻仍受受控電流源回饋效應影響而放大為 <span class=\"math\"><i>r</i><sub>π</sub></span>。",
        "steps": [
          {
            "title": "步驟 1：建立測試電路並對基極節點列寫 KCL",
            "html": "將射極 E 接地，於基極 B 與地之間施加電壓 <span class=\"math\"><i>v</i><sub>be</sub></span>（見解答附圖）。流經射極電阻 <span class=\"math\"><i>r</i><sub>e</sub></span> 的電流為 <span class=\"math\"><i>v</i><sub>be</sub> / <i>r</i><sub>e</sub></span>，而集極受控電流源 <span class=\"math\"><i>g</i><sub>m</sub><i>v</i><sub>be</sub></span> 流入該節點，故基極電流 <span class=\"math\"><i>i</i><sub>b</sub></span> 為：<span class=\"math-block\"><i>i</i><sub>b</sub> = <span class=\"frac\"><span><i>v</i><sub>be</sub></span><span><i>r</i><sub>e</sub></span></span> − <i>g</i><sub>m</sub><i>v</i><sub>be</sub> = <i>v</i><sub>be</sub>(<span class=\"frac\"><span>1</span><span><i>r</i><sub>e</sub></span></span> − <i>g</i><sub>m</sub>)</span>"
          },
          {
            "title": "步驟 2：代入 <i>r</i><sub>e</sub> = <i>α</i> / <i>g</i><sub>m</sub> 並化簡求 <i>R</i><sub>in</sub>",
            "html": "已知 <span class=\"math\"><i>r</i><sub>e</sub> = <i>α</i> / <i>g</i><sub>m</sub></span>，代入上式得：<span class=\"math-block\"><i>i</i><sub>b</sub> = <i>v</i><sub>be</sub>(<span class=\"frac\"><span><i>g</i><sub>m</sub></span><span><i>α</i></span></span> − <i>g</i><sub>m</sub>) = <i>g</i><sub>m</sub><i>v</i><sub>be</sub><span class=\"frac\"><span>1 − <i>α</i></span><span><i>α</i></span></span> = <span class=\"frac\"><span><i>g</i><sub>m</sub><i>v</i><sub>be</sub></span><span><i>β</i></span></span></span>其中利用了 <span class=\"math\"><i>β</i> = <span class=\"frac\"><span><i>α</i></span><span>1 − <i>α</i></span></span></span>。因此從基極看入的輸入電阻為：<span class=\"math-block\"><i>R</i><sub>in</sub> ≡ <span class=\"frac\"><span><i>v</i><sub>be</sub></span><span><i>i</i><sub>b</sub></span></span> = <span class=\"frac\"><span><i>β</i></span><span><i>g</i><sub>m</sub></span></span> = <b><i>r</i><sub>π</sub></b>&emsp;（得證）</span>"
          }
        ],
        "pitfalls": [
          "切勿誤以為從基極看入的電阻是 <span class=\"math\"><i>r</i><sub>e</sub></span>！因為受控電流源 <span class=\"math\"><i>g</i><sub>m</sub><i>v</i><sub>be</sub></span>（即 <span class=\"math\"><i>αi</i><sub>e</sub></span>）分擔了絕大部分射極電流，使 <span class=\"math\"><i>i</i><sub>b</sub></span> 只有 <span class=\"math\"><i>i</i><sub>e</sub> / (<i>β</i> + 1)</span>，電阻因此放大為 <span class=\"math\"><i>r</i><sub>π</sub> = (<i>β</i> + 1)<i>r</i><sub>e</sub></span>。"
        ],
        "finalAnswer": "R_in = v_be / i_b = β / g_m = r_π"
      }
    },
    {
      "id": "p6.49",
      "kind": "problem",
      "number": "6.49",
      "section": "6.2",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "T 等效模型",
        "受控電流源轉換",
        "小訊號模型等價性"
      ],
      "keywords": "6.49 BJT T model Fig 6.27(b) Fig 6.27(a) collector current ic alpha ie gm vbe T模型 集極電流 等價",
      "enProblem": "Show that the collector current provided by the model of Fig. 6.27(b) is equal to that provided by the model in Fig. 6.27(a).",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_27.webp",
          "caption": "參考課本原圖 Figure 6.27"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_49_prob.webp",
          "caption": "課本原題 Problem 6.49"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_49_prob.webp",
          "caption": "課本原題 Problem 6.49"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_27.webp",
          "caption": "參考課本原圖 Figure 6.27"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_49_sol.webp",
          "caption": "官方解答手冊 6.49"
        }
      ],
      "zhTranslation": "試證明 Fig. 6.27(b) 所示模型提供的集極電流等於 Fig. 6.27(a) 所示模型提供的集極電流。",
      "zhHint": "在 Fig. 6.27(b) 中 <span class=\"math\"><i>i</i><sub>c</sub> = <i>αi</i><sub>e</sub></span>，將射極電流 <span class=\"math\"><i>i</i><sub>e</sub></span> 以跨於 <span class=\"math\"><i>r</i><sub>e</sub></span> 的電壓 <span class=\"math\"><i>v</i><sub>be</sub></span> 表示，再代入 <span class=\"math\"><i>r</i><sub>e</sub> = <i>α</i> / <i>g</i><sub>m</sub></span>。",
      "zhGuide": {
        "concept": "Fig. 6.27(a) 為壓控電流源（VCCS）形式的 T 模型，Fig. 6.27(b) 為流控電流源（CCCS）形式的 T 模型，兩者僅是將射極電流以歐姆定律互換表示，集極電流完全相同。",
        "steps": [
          {
            "title": "步驟 1：寫出 Fig. 6.27(b) 的集極電流並代換 <i>i</i><sub>e</sub>",
            "html": "由 Fig. 6.27(b) 可得集極電流為 <span class=\"math\"><i>i</i><sub>c</sub> = <i>αi</i><sub>e</sub></span>，且跨於射極電阻 <span class=\"math\"><i>r</i><sub>e</sub></span> 的電壓為 <span class=\"math\"><i>v</i><sub>be</sub></span>，故 <span class=\"math\"><i>i</i><sub>e</sub> = <span class=\"frac\"><span><i>v</i><sub>be</sub></span><span><i>r</i><sub>e</sub></span></span></span>：<span class=\"math-block\"><i>i</i><sub>c</sub> = <i>αi</i><sub>e</sub> = <i>α</i><span class=\"frac\"><span><i>v</i><sub>be</sub></span><span><i>r</i><sub>e</sub></span></span> = <span class=\"frac\"><span><i>α</i></span><span><i>r</i><sub>e</sub></span></span><i>v</i><sub>be</sub></span>"
          },
          {
            "title": "步驟 2：利用 <i>r</i><sub>e</sub> = <i>α</i> / <i>g</i><sub>m</sub> 完成證明",
            "html": "已知 BJT 小訊號參數關係 <span class=\"math\"><i>r</i><sub>e</sub> = <span class=\"frac\"><span><i>α</i></span><span><i>g</i><sub>m</sub></span></span></span>，即 <span class=\"math\"><span class=\"frac\"><span><i>α</i></span><span><i>r</i><sub>e</sub></span></span> = <i>g</i><sub>m</sub></span>，代入上式得：<span class=\"math-block\"><i>i</i><sub>c</sub> = <b><i>g</i><sub>m</sub><i>v</i><sub>be</sub></b>&emsp;（得證）</span>此結果恰好等於 Fig. 6.27(a) 模型的集極電流。"
          }
        ],
        "pitfalls": [
          "不要混淆 <span class=\"math\"><i>g</i><sub>m</sub> = <i>I</i><sub>C</sub> / <i>V</i><sub>T</sub> = <i>α</i> / <i>r</i><sub>e</sub></span> 與 <span class=\"math\">1 / <i>r</i><sub>e</sub> = <i>I</i><sub>E</sub> / <i>V</i><sub>T</sub></span>；當 <span class=\"math\"><i>β</i></span> 有限時，<span class=\"math\"><i>g</i><sub>m</sub></span> 與 <span class=\"math\">1 / <i>r</i><sub>e</sub></span> 相差一個 <span class=\"math\"><i>α</i></span> 因子。"
        ],
        "finalAnswer": "i_c = α i_e = α(v_be / r_e) = g_m v_be"
      }
    },
    {
      "id": "p6.50",
      "kind": "problem",
      "number": "6.50",
      "section": "6.2",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "混合 π 模型",
        "大訊號轉小訊號線性化",
        "增量等效電路"
      ],
      "keywords": "6.50 BJT hybrid-pi model Fig 6.25(b) large-signal model Fig 4.5(d) incremental version 混合π模型 大訊號 增量",
      "enProblem": "Show that the hybrid-<span class=\"math\"><i>π</i></span> model of Fig. 6.25(b) is the incremental version of the large-signal model of Fig. 4.5(d).",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_25.webp",
          "caption": "參考課本原圖 Figure 6.25"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_50_prob.webp",
          "caption": "課本原題 Problem 6.50"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_50_prob.webp",
          "caption": "課本原題 Problem 6.50"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_25.webp",
          "caption": "參考課本原圖 Figure 6.25"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_50_sol.webp",
          "caption": "官方解答手冊 6.50"
        }
      ],
      "zhTranslation": "試證明 Fig. 6.25(b) 的混合 π 模型是 Fig. 4.5(d) 大訊號模型的增量（小訊號）版本。",
      "zhHint": "從 Fig. 4.5(d) 中基射極二極體 <span class=\"math\"><i>D</i><sub>B</sub></span> 在直流偏壓點 <span class=\"math\"><i>I</i><sub>B</sub></span> 處的小訊號增量電阻 <span class=\"math\"><i>V</i><sub>T</sub> / <i>I</i><sub>B</sub></span> 與受控源 <span class=\"math\"><i>βi</i><sub>B</sub></span> 的增量變化出發推導。",
      "zhGuide": {
        "concept": "將大訊號模型在直流工作點（Q 點）附近進行微小擾動線性化，指數型二極體由其增量電阻 <span class=\"math\"><i>r</i><sub>π</sub></span> 取代，線性受控電流源則保留為增量電流形式，即得小訊號混合 π 模型。",
        "steps": [
          {
            "title": "步驟 1：檢視 Fig. 4.5(d) 大訊號模型並施加小訊號增量",
            "html": "在 Fig. 4.5(d) 的大訊號模型中，基極與射極之間為二極體 <span class=\"math\"><i>D</i><sub>B</sub></span>（飽和電流 <span class=\"math\"><i>I</i><sub>SB</sub> = <i>I</i><sub>S</sub> / <i>β</i></span>），集極與射極之間為電流源 <span class=\"math\"><i>βi</i><sub>B</sub></span>。<br>當 <span class=\"math\"><i>v</i><sub>BE</sub></span> 相對於平衡偏壓值 <span class=\"math\"><i>V</i><sub>BE</sub></span> 產生微小增量 <span class=\"math\"><i>v</i><sub>be</sub></span> 時，基極電流 <span class=\"math\"><i>i</i><sub>B</sub></span> 亦相對於直流值 <span class=\"math\"><i>I</i><sub>B</sub></span> 產生增量 <span class=\"math\"><i>i</i><sub>b</sub></span>。"
          },
          {
            "title": "步驟 2：將二極體線性化為 <i>r</i><sub>π</sub> 並求增量集極電流",
            "html": "對微小訊號而言，增量 <span class=\"math\"><i>v</i><sub>be</sub></span> 與 <span class=\"math\"><i>i</i><sub>b</sub></span> 透過二極體 <span class=\"math\"><i>D</i><sub>B</sub></span> 在偏壓電流 <span class=\"math\"><i>I</i><sub>B</sub></span> 處的增量電阻相聯繫：<span class=\"math-block\"><i>r</i><sub>dB</sub> = <span class=\"frac\"><span><i>V</i><sub>T</sub></span><span><i>I</i><sub>B</sub></span></span> = <i>r</i><sub>π</sub></span>同時，大訊號集極電流從 <span class=\"math\"><i>βI</i><sub>B</sub></span> 變為 <span class=\"math\"><i>β</i>(<i>I</i><sub>B</sub> + <i>i</i><sub>b</sub>)</span>，其交流增量為 <span class=\"math\"><i>i</i><sub>c</sub> = <i>βi</i><sub>b</sub></span>。<br>將此二增量關係組合成等效電路，即為在 B、E 間接電阻 <span class=\"math\"><i>r</i><sub>π</sub></span> 且 C、E 間接電流源 <span class=\"math\"><i>βi</i><sub>b</sub></span> 的 Fig. 6.25(b) 混合 π 模型（得證）。"
          }
        ],
        "pitfalls": [
          "解答手冊附圖文字誤將 Fig. 6.25(b) 印為舊版的 Fig. 7.25(b)，實際對應第 8 版課本的 Fig. 6.25(b)。",
          "請注意區分大訊號符號 <span class=\"math\"><i>i</i><sub>B</sub>, <i>v</i><sub>BE</sub></span> 與小訊號增量符號 <span class=\"math\"><i>i</i><sub>b</sub>, <i>v</i><sub>be</sub></span>。"
        ],
        "finalAnswer": "二極體 D_B 線性化為 r_π = V_T / I_B，受控源增量為 β i_b，即為 Fig. 6.25(b) 混合 π 模型"
      }
    },
    {
      "id": "p6.51",
      "kind": "problem",
      "number": "6.51",
      "section": "6.2",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "T 等效模型",
        "大訊號轉小訊號線性化",
        "增量等效電路"
      ],
      "keywords": "6.51 BJT T model Fig 6.27(b) large-signal model Fig 4.5(b) incremental version T模型 大訊號 增量",
      "enProblem": "Show that the T model of Fig. 6.27(b) is the incremental version of the large-signal model of Fig. 4.5(b).",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_27.webp",
          "caption": "參考課本原圖 Figure 6.27"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_51_prob.webp",
          "caption": "課本原題 Problem 6.51"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_51_prob.webp",
          "caption": "課本原題 Problem 6.51"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_27.webp",
          "caption": "參考課本原圖 Figure 6.27"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_51_sol.webp",
          "caption": "官方解答手冊 6.51"
        },
        {
          "src": "./assets/electronics-ch6/p6_51_sol_2.webp",
          "caption": "官方解答手冊 6.51（續 2）"
        }
      ],
      "zhTranslation": "試證明 Fig. 6.27(b) 的 T 模型是 Fig. 4.5(b) 大訊號模型的增量（小訊號）版本。",
      "zhHint": "觀察 Fig. 4.5(b) 大訊號 T 模型中的射極二極體 <span class=\"math\"><i>D</i><sub>E</sub></span> 與電流源 <span class=\"math\"><i>αi</i><sub>E</sub></span>，在工作點 <span class=\"math\"><i>I</i><sub>E</sub></span> 附近取小訊號增量。",
      "zhGuide": {
        "concept": "與混合 π 模型的推導相對應，將大訊號 T 模型在直流射極電流 <span class=\"math\"><i>I</i><sub>E</sub></span> 處線性化，射極二極體 <span class=\"math\"><i>D</i><sub>E</sub></span> 化為小訊號射極電阻 <span class=\"math\"><i>r</i><sub>e</sub> = <i>V</i><sub>T</sub> / <i>I</i><sub>E</sub></span>，即得 Fig. 6.27(b) 的小訊號 T 模型。",
        "steps": [
          {
            "title": "步驟 1：對 Fig. 4.5(b) 大訊號 T 模型施加增量擾動",
            "html": "在 Fig. 4.5(b) 的大訊號 T 模型中，射極支路為二極體 <span class=\"math\"><i>D</i><sub>E</sub></span>（飽和電流 <span class=\"math\"><i>I</i><sub>SE</sub> = <i>I</i><sub>S</sub> / <i>α</i></span>），集極支路為受控電流源 <span class=\"math\"><i>αi</i><sub>E</sub></span>。<br>當射極電流 <span class=\"math\"><i>i</i><sub>E</sub></span> 相對於直流偏壓值 <span class=\"math\"><i>I</i><sub>E</sub></span> 產生增量變化 <span class=\"math\"><i>i</i><sub>e</sub></span> 時，電壓 <span class=\"math\"><i>v</i><sub>BE</sub></span> 亦相對於 <span class=\"math\"><i>V</i><sub>BE</sub></span> 產生對應增量 <span class=\"math\"><i>v</i><sub>be</sub></span>。"
          },
          {
            "title": "步驟 2：求二極體增量電阻 <i>r</i><sub>e</sub> 與增量受控電流源",
            "html": "在偏壓電流 <span class=\"math\"><i>I</i><sub>E</sub></span> 下，<span class=\"math\"><i>v</i><sub>be</sub></span> 與 <span class=\"math\"><i>i</i><sub>e</sub></span> 由二極體 <span class=\"math\"><i>D</i><sub>E</sub></span> 的增量電阻相連：<span class=\"math-block\"><i>r</i><sub>dE</sub> = <span class=\"frac\"><span><i>V</i><sub>T</sub></span><span><i>I</i><sub>E</sub></span></span> = <i>r</i><sub>e</sub></span>同時，射極電流的增量 <span class=\"math\"><i>i</i><sub>e</sub></span> 使得集極受控電流源產生增量變化 <span class=\"math\"><i>i</i><sub>c</sub> = <i>αi</i><sub>e</sub></span>。<br>將此二增量關係以電路圖表示，即成為 Fig. 6.27(b) 的小訊號 T 模型（得證）。"
          }
        ],
        "pitfalls": [
          "解答手冊 Fig. 2 電流源旁印刷誤寫為 <span class=\"math\"><i>αi</i><sub>E</sub></span>，小訊號模型中實際應為小寫增量 <span class=\"math\"><i>αi</i><sub>e</sub></span>。",
          "記得 <span class=\"math\"><i>r</i><sub>e</sub> = <i>V</i><sub>T</sub> / <i>I</i><sub>E</sub></span> 的分母是 <span class=\"math\"><i>I</i><sub>E</sub></span>，而 <span class=\"math\"><i>r</i><sub>π</sub> = <i>V</i><sub>T</sub> / <i>I</i><sub>B</sub></span> 的分母是 <span class=\"math\"><i>I</i><sub>B</sub></span>。"
        ],
        "finalAnswer": "二極體 D_E 線性化為 r_e = V_T / I_E，受控源增量為 α i_e，即為 Fig. 6.27(b) 小訊號 T 模型"
      }
    },
    {
      "id": "p6.52",
      "kind": "problem",
      "number": "6.52",
      "section": "6.2",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "小訊號電壓增益",
        "混合 π 參數",
        "峰對峰值換算"
      ],
      "keywords": "6.52 BJT Fig 6.24 peak-to-peak vbe ib gm RC beta r_pi 峰對峰值 電壓增益",
      "enProblem": "For the conceptual circuit shown in Fig. 6.24, <span class=\"math\"><i>R</i><sub><i>C</i></sub> = 2 kΩ</span>, <span class=\"math\"><i>g</i><sub><i>m</i></sub> = 50 mA/V</span>, and <span class=\"math\"><i>β</i> = 100</span>. If a peak-to-peak output voltage of 1 V is measured at the collector, what are the peak-to-peak values of <span class=\"math\"><i>v</i><sub><i>be</i></sub></span> and <span class=\"math\"><i>i</i><sub><i>b</i></sub></span>?",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_24.webp",
          "caption": "參考課本原圖 Figure 6.24"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_52_prob.webp",
          "caption": "課本原題 Problem 6.52"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_52_prob.webp",
          "caption": "課本原題 Problem 6.52"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_24.webp",
          "caption": "參考課本原圖 Figure 6.24"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_52_sol.webp",
          "caption": "官方解答手冊 6.52"
        }
      ],
      "zhTranslation": "在 Fig. 6.24 所示的概念電路中，已知 <span class=\"math\"><i>R</i><sub>C</sub> = 2 kΩ</span>、<span class=\"math\"><i>g</i><sub>m</sub> = 50 mA/V</span> 且 <span class=\"math\"><i>β</i> = 100</span>。若在集極測得峰對峰值（peak-to-peak）為 <span class=\"math\">1 V</span> 的輸出電壓，試求 <span class=\"math\"><i>v</i><sub>be</sub></span> 與 <span class=\"math\"><i>i</i><sub>b</sub></span> 的峰對峰值各為何？",
      "zhHint": "由 <span class=\"math\">|<i>A</i><sub>v</sub>| = <i>g</i><sub>m</sub><i>R</i><sub>C</sub></span> 從輸出電壓反推 <span class=\"math\"><i>v</i><sub>be</sub></span>，再利用 <span class=\"math\"><i>r</i><sub>π</sub> = <i>β</i> / <i>g</i><sub>m</sub></span> 求 <span class=\"math\"><i>i</i><sub>b</sub></span>。",
      "zhGuide": {
        "concept": "在小訊號線性關係中，振幅、有效值與峰對峰值（p-p）遵守相同的比例關係：<span class=\"math\"><i>v</i><sub>ce(p-p)</sub> = |<i>A</i><sub>v</sub>|<i>v</i><sub>be(p-p)</sub></span>，再由輸入電阻 <span class=\"math\"><i>r</i><sub>π</sub></span> 即可求得基極電流擺幅。",
        "steps": [
          {
            "title": "步驟 1：計算電壓增益量值並求 <i>v</i><sub>be</sub> 峰對峰值",
            "html": "小訊號電壓增益量值為：<span class=\"math-block\">|<i>A</i><sub>v</sub>| = <i>g</i><sub>m</sub><i>R</i><sub>C</sub> = 50 mA/V × 2 kΩ = 100 V/V</span>已知 <span class=\"math\"><i>v</i><sub>ce</sub></span> 的峰對峰值為 <span class=\"math\">1 V</span>，因此 <span class=\"math\"><i>v</i><sub>be</sub></span> 的峰對峰值為：<span class=\"math-block\"><i>v</i><sub>be(p-p)</sub> = <span class=\"frac\"><span>1 V</span><span>100</span></span> = <b>0.01 V</b>（即 10 mV<sub>p-p</sub>）</span>"
          },
          {
            "title": "步驟 2：求輸入電阻 <i>r</i><sub>π</sub> 與 <i>i</i><sub>b</sub> 峰對峰值",
            "html": "先求出 BJT 的混合 π 輸入電阻 <span class=\"math\"><i>r</i><sub>π</sub></span>：<span class=\"math-block\"><i>r</i><sub>π</sub> = <span class=\"frac\"><span><i>β</i></span><span><i>g</i><sub>m</sub></span></span> = <span class=\"frac\"><span>100</span><span>50 mA/V</span></span> = 2 kΩ</span>由 <span class=\"math\"><i>i</i><sub>b</sub> = <i>v</i><sub>be</sub> / <i>r</i><sub>π</sub></span>，得 <span class=\"math\"><i>i</i><sub>b</sub></span> 的峰對峰值為：<span class=\"math-block\"><i>i</i><sub>b(p-p)</sub> = <span class=\"frac\"><span>0.01 V</span><span>2 kΩ</span></span> = <b>0.005 mA</b>（即 5 μA<sub>p-p</sub>）</span>"
          }
        ],
        "pitfalls": [
          "注意題目問的是「峰對峰值（peak-to-peak）」，不要誤除以 2 變成峰值（amplitude）。",
          "<span class=\"math\"><i>v</i><sub>be(p-p)</sub> = 10 mV</span> 代表峰值僅 <span class=\"math\">5 mV</span>（<span class=\"math\">≪ 25 mV</span>），小訊號線性近似相當準確。"
        ],
        "finalAnswer": "v_be(p-p) = 0.01 V (10 mV), i_b(p-p) = 0.005 mA (5 μA)"
      }
    },
    {
      "id": "p6.53",
      "kind": "problem",
      "number": "6.53",
      "section": "6.2",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "射極隨耦器",
        "共集極組態",
        "T 等效模型"
      ],
      "keywords": "6.53 BJT emitter follower Fig P6.53 T model Fig 6.27(b) Rin vo/vi 射極隨耦器 共集極 輸入電阻 電壓增益",
      "enProblem": "Figure P6.53 shows a particular configuration of BJT amplifiers known as “emitter follower.” The bias arrangement is not shown. Replace the BJT with its T equivalent-circuit model of Fig. 6.27(b). Show that<div class=\"math-block\"><i>R</i><sub>in</sub> ≡ <span class=\"frac\"><span><i>v</i><sub><i>i</i></sub></span><span><i>i</i><sub><i>b</i></sub></span></span> = (<i>β</i> + 1)(<i>r</i><sub><i>e</i></sub> + <i>R</i><sub><i>e</i></sub>)</div><div class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub><i>o</i></sub></span><span><i>v</i><sub><i>i</i></sub></span></span> = <span class=\"frac\"><span><i>R</i><sub><i>e</i></sub></span><span><i>R</i><sub><i>e</i></sub> + <i>r</i><sub><i>e</i></sub></span></span></div>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_53.webp",
          "caption": "原題電路圖 Figure P6.53"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_27.webp",
          "caption": "參考課本原圖 Figure 6.27"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_53_prob.webp",
          "caption": "課本原題 Problem 6.53"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_53_prob.webp",
          "caption": "課本原題 Problem 6.53"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_53.webp",
          "caption": "原題電路圖 Figure P6.53"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_27.webp",
          "caption": "參考課本原圖 Figure 6.27"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_53_sol.webp",
          "caption": "官方解答手冊 6.53"
        },
        {
          "src": "./assets/electronics-ch6/p6_53_sol_2.webp",
          "caption": "官方解答手冊 6.53（續 2）"
        }
      ],
      "zhTranslation": "Figure P6.53 顯示一種稱為「射極隨耦器（emitter follower）」的 BJT 放大器組態（偏壓電路未畫出）。試以 Fig. 6.27(b) 的 T 等效電路模型取代 BJT，並證明：<br><span class=\"math-block\"><i>R</i><sub>in</sub> ≡ <span class=\"frac\"><span><i>v</i><sub>i</sub></span><span><i>i</i><sub>b</sub></span></span> = (<i>β</i> + 1)(<i>r</i><sub>e</sub> + <i>R</i><sub>e</sub>)</span><span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>i</sub></span></span> = <span class=\"frac\"><span><i>R</i><sub>e</sub></span><span><i>R</i><sub>e</sub> + <i>r</i><sub>e</sub></span></span></span>",
      "zhHint": "畫出集極接交流地的小訊號 T 模型電路後，直接寫出射極迴路電流 <span class=\"math\"><i>i</i><sub>e</sub></span> 與 <span class=\"math\"><i>i</i><sub>b</sub> = (1 − <i>α</i>)<i>i</i><sub>e</sub></span>，再用分壓定理求 <span class=\"math\"><i>v</i><sub>o</sub> / <i>v</i><sub>i</sub></span>。",
      "zhGuide": {
        "concept": "射極隨耦器（共集極 CC 放大器）將射極電阻的效應經由電流增益反射到基極，使輸入電阻放大 <span class=\"math\">(<i>β</i> + 1)</span> 倍，而電壓增益為接近 1 的正值分壓。",
        "steps": [
          {
            "title": "步驟 1：替換為 T 模型並推導輸入電阻 <i>R</i><sub>in</sub>",
            "html": "將 Fig. P6.53 中的 BJT 以 Fig. 6.27(b) 的 T 模型取代（集極 C 接地），可得射極支路為 <span class=\"math\"><i>r</i><sub>e</sub></span> 與 <span class=\"math\"><i>R</i><sub>e</sub></span> 串聯接至地，因此射極小訊號電流為：<span class=\"math-block\"><i>i</i><sub>e</sub> = <span class=\"frac\"><span><i>v</i><sub>i</sub></span><span><i>r</i><sub>e</sub> + <i>R</i><sub>e</sub></span></span></span>又基極電流與射極電流之關係為 <span class=\"math\"><i>i</i><sub>b</sub> = (1 − <i>α</i>)<i>i</i><sub>e</sub></span>，故輸入電阻為：<span class=\"math-block\"><i>R</i><sub>in</sub> ≡ <span class=\"frac\"><span><i>v</i><sub>i</sub></span><span><i>i</i><sub>b</sub></span></span> = <span class=\"frac\"><span><i>v</i><sub>i</sub></span><span>(1 − <i>α</i>)<i>i</i><sub>e</sub></span></span> = <span class=\"frac\"><span><i>r</i><sub>e</sub> + <i>R</i><sub>e</sub></span><span>1 − <i>α</i></span></span></span>利用 <span class=\"math\">1 − <i>α</i> = <span class=\"frac\"><span>1</span><span><i>β</i> + 1</span></span></span>，即得：<span class=\"math-block\"><i>R</i><sub>in</sub> = <b>(<i>β</i> + 1)(<i>r</i><sub>e</sub> + <i>R</i><sub>e</sub>)</b>&emsp;（得證）</span>"
          },
          {
            "title": "步驟 2：推導電壓增益 <i>v</i><sub>o</sub> / <i>v</i><sub>i</sub>",
            "html": "由等效電路可見，輸入電壓 <span class=\"math\"><i>v</i><sub>i</sub></span> 直接跨於串聯的 <span class=\"math\"><i>r</i><sub>e</sub></span> 與 <span class=\"math\"><i>R</i><sub>e</sub></span> 兩端，而輸出 <span class=\"math\"><i>v</i><sub>o</sub></span> 取自 <span class=\"math\"><i>R</i><sub>e</sub></span> 兩端，依分壓定理：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>i</sub></span></span> = <b><span class=\"frac\"><span><i>R</i><sub>e</sub></span><span><i>R</i><sub>e</sub> + <i>r</i><sub>e</sub></span></span></b>&emsp;（得證）</span>"
          }
        ],
        "pitfalls": [
          "反射電阻的倍率是 <span class=\"math\">(<i>β</i> + 1)</span> 而非 <span class=\"math\"><i>β</i></span>，因為流過 <span class=\"math\"><i>r</i><sub>e</sub> + <i>R</i><sub>e</sub></span> 的是 <span class=\"math\"><i>i</i><sub>e</sub> = (<i>β</i> + 1)<i>i</i><sub>b</sub></span>。",
          "射極隨耦器屬於同相緩衝級，電壓增益小於但接近於 <span class=\"math\">1</span>（無負號）。"
        ],
        "finalAnswer": "R_in = (β + 1)(r_e + R_e), v_o / v_i = R_e / (R_e + r_e)"
      }
    },
    {
      "id": "p6.54",
      "kind": "problem",
      "number": "6.54",
      "section": "6.2",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "PNP 共射極放大器",
        "混合 π 模型分析",
        "總電壓增益"
      ],
      "keywords": "6.54 PNP BJT Fig P6.54 hybrid-pi Rib Rin vo/vsig collector voltage 共射極 混合π模型 總增益",
      "enProblem": "In the circuit shown in Fig. P6.54, the transistor has a <span class=\"math\"><i>β</i></span> of 200. What is the dc voltage at the collector? Replacing the BJT with one of the hybrid-<span class=\"math\"><i>π</i></span> models (neglecting <span class=\"math\"><i>r</i><sub><i>o</i></sub></span>), draw the equivalent circuit of the amplifier. Find the input resistances <span class=\"math\"><i>R</i><sub><i>ib</i></sub></span> and <span class=\"math\"><i>R</i><sub>in</sub></span> and the overall voltage gain (<span class=\"math\"><i>v</i><sub><i>o</i></sub>/<i>v</i><sub>sig</sub></span>). For an output signal of ±0.4 V, what values of <span class=\"math\"><i>v</i><sub>sig</sub></span> and <span class=\"math\"><i>v</i><sub><i>b</i></sub></span> are required?",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_54.webp",
          "caption": "原題電路圖 Figure P6.54"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_54_prob.webp",
          "caption": "課本原題 Problem 6.54"
        },
        {
          "src": "./assets/electronics-ch6/p6_54_prob_2.webp",
          "caption": "課本原題 Problem 6.54（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_54_prob.webp",
          "caption": "課本原題 Problem 6.54"
        },
        {
          "src": "./assets/electronics-ch6/p6_54_prob_2.webp",
          "caption": "課本原題 Problem 6.54（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_54.webp",
          "caption": "原題電路圖 Figure P6.54"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_54_sol.webp",
          "caption": "官方解答手冊 6.54"
        },
        {
          "src": "./assets/electronics-ch6/p6_54_sol_2.webp",
          "caption": "官方解答手冊 6.54（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_54_sol_fig.webp",
          "caption": "官方解答附圖（Problem 6.54）"
        }
      ],
      "zhTranslation": "在 Fig. P6.54 所示電路中，電晶體的 <span class=\"math\"><i>β</i> = 200</span>。試求集極的直流電壓為何？以任一種混合 π 模型取代該 BJT（忽略 <span class=\"math\"><i>r</i><sub>o</sub></span>），繪出放大器的等效電路。試求輸入電阻 <span class=\"math\"><i>R</i><sub>ib</sub></span> 與 <span class=\"math\"><i>R</i><sub>in</sub></span>，以及總電壓增益 <span class=\"math\">(<i>v</i><sub>o</sub> / <i>v</i><sub>sig</sub>)</span>。若要求輸出訊號為 <span class=\"math\">±0.4 V</span>，則需要多大的 <span class=\"math\"><i>v</i><sub>sig</sub></span> 與 <span class=\"math\"><i>v</i><sub>b</sub></span>？",
      "zhHint": "直流分析時射極電流源直接固定 <span class=\"math\"><i>I</i><sub>E</sub> = 10 mA</span>；交流小訊號分析時大容量電容視為短路（射極交流接地），直流電源視為交流接地、電流源視為開路。",
      "zhGuide": {
        "concept": "即使本題採用 PNP 電晶體，只要將射極以旁路電容交流接地，其小訊號等效電路與反相電壓增益公式仍與 NPN 共射極組態具有相同形式（<span class=\"math\"><i>v</i><sub>o</sub> / <i>v</i><sub>b</sub> = −<i>g</i><sub>m</sub><i>R</i><sub>C</sub></span>）。",
        "steps": [
          {
            "title": "步驟 1：直流偏壓分析（求集極直流電壓 <i>V</i><sub>C</sub>）",
            "html": "由 Fig. P6.54 知射極電流源固定 <span class=\"math\"><i>I</i><sub>E</sub> = 10 mA</span>，且 <span class=\"math\"><i>β</i> = 200</span>：<span class=\"math-block\"><i>α</i> = <span class=\"frac\"><span><i>β</i></span><span><i>β</i> + 1</span></span> = <span class=\"frac\"><span>200</span><span>201</span></span> = 0.995</span><span class=\"math-block\"><i>I</i><sub>C</sub> = <i>αI</i><sub>E</sub> = 0.995 × 10 mA = 9.95 mA</span>故集極直流電壓為（<span class=\"math\"><i>R</i><sub>C</sub> = 100 Ω = 0.1 kΩ</span>）：<span class=\"math-block\"><i>V</i><sub>C</sub> = <i>I</i><sub>C</sub><i>R</i><sub>C</sub> = 9.95 mA × 0.1 kΩ = <b>0.995 V ≈ 1 V</b></span>"
          },
          {
            "title": "步驟 2：建立混合 π 小訊號等效電路並求 <i>R</i><sub>ib</sub> 與 <i>R</i><sub>in</sub>",
            "html": "將直流電源 <span class=\"math\">+1.5 V</span> 接地、直流電流源 <span class=\"math\">10 mA</span> 開路、各耦合／旁路大電容短路，可得：射極交流接地，基極端有 <span class=\"math\">10 kΩ</span> 偏壓電阻並聯 <span class=\"math\"><i>r</i><sub>π</sub></span> 接地（經 <span class=\"math\"><i>R</i><sub>sig</sub> = 1 kΩ</span> 接 <span class=\"math\"><i>v</i><sub>sig</sub></span>），輸出端為 <span class=\"math\"><i>g</i><sub>m</sub><i>v</i><sub>π</sub></span> 並聯 <span class=\"math\"><i>R</i><sub>C</sub></span>（見解答附圖）。<br>依官方解答近似取 <span class=\"math\"><i>I</i><sub>C</sub> ≈ 10 mA</span>（<span class=\"math\"><i>V</i><sub>T</sub> = 0.025 V</span>）：<span class=\"math-block\"><i>g</i><sub>m</sub> = <span class=\"frac\"><span><i>I</i><sub>C</sub></span><span><i>V</i><sub>T</sub></span></span> ≈ <span class=\"frac\"><span>10 mA</span><span>0.025 V</span></span> = 400 mA/V</span><span class=\"math-block\"><i>r</i><sub>π</sub> = <span class=\"frac\"><span><i>β</i></span><span><i>g</i><sub>m</sub></span></span> = <span class=\"frac\"><span>200</span><span>400 mA/V</span></span> = 0.5 kΩ</span>由此得輸入電阻：<span class=\"math-block\"><i>R</i><sub>ib</sub> = <i>r</i><sub>π</sub> = <b>0.5 kΩ</b></span><span class=\"math-block\"><i>R</i><sub>in</sub> = 10 kΩ ∥ 0.5 kΩ = <b>0.476 kΩ</b></span>"
          },
          {
            "title": "步驟 3：求總電壓增益 <i>v</i><sub>o</sub> / <i>v</i><sub>sig</sub> 與所需的 <i>v</i><sub>b</sub>、<i>v</i><sub>sig</sub>",
            "html": "輸入端分壓比與內部增益分別為：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>π</sub></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span><i>R</i><sub>in</sub></span><span><i>R</i><sub>in</sub> + <i>R</i><sub>sig</sub></span></span> = <span class=\"frac\"><span>0.476</span><span>0.476 + 1</span></span> = 0.322 V/V</span><span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>π</sub></span></span> = −<i>g</i><sub>m</sub><i>R</i><sub>C</sub> = −400 × 0.1 = −40 V/V</span>故總電壓增益為：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = −40 × 0.322 = <b>−12.9 V/V</b></span>當要求輸出訊號 <span class=\"math\"><i>v</i><sub>o</sub> = ±0.4 V</span> 時，所需之 <span class=\"math\"><i>v</i><sub>b</sub></span> 與 <span class=\"math\"><i>v</i><sub>sig</sub></span> 為：<span class=\"math-block\"><i>v</i><sub>b</sub> = <i>v</i><sub>π</sub> = <span class=\"frac\"><span>±0.4</span><span>−40</span></span> = <b>∓0.01 V = ∓10 mV</b></span><span class=\"math-block\"><i>v</i><sub>sig</sub> = <span class=\"frac\"><span>±0.4</span><span>−12.9</span></span> = <b>∓31 mV</b></span>"
          }
        ],
        "pitfalls": [
          "解答手冊於 <span class=\"math\"><i>g</i><sub>m</sub></span> 處將 <span class=\"math\"><i>I</i><sub>C</sub> = 9.95 mA</span> 簡化取約 <span class=\"math\">10 mA</span> 得 <span class=\"math\">400 mA/V</span>；同時解答印刷將 <span class=\"math\"><i>v</i><sub>o</sub> = ±0.4 V</span> 誤印成 <span class=\"math\">V/V</span>，應為伏特 <span class=\"math\">V</span>。",
          "符號 <span class=\"math\">∓</span> 表示放大器為反相：輸出為正 <span class=\"math\">+0.4 V</span> 時，輸入必須為負（<span class=\"math\">−10 mV</span> 與 <span class=\"math\">−31 mV</span>）。"
        ],
        "finalAnswer": "V_C = 0.995 V ≈ 1 V, R_ib = 0.5 kΩ, R_in = 0.476 kΩ, v_o/v_sig = −12.9 V/V, v_b = ∓10 mV, v_sig = ∓31 mV"
      }
    },
    {
      "id": "p6.55",
      "kind": "problem",
      "number": "6.55",
      "section": "6.2",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "爾利效應與 r_o",
        "本質增益",
        "擴增混合 π 模型"
      ],
      "keywords": "6.55 BJT augmented hybrid-pi model Fig 6.26(a) ro VA intrinsic gain maximum voltage gain 本質增益 爾利電壓",
      "enProblem": "Consider the augmented hybrid-<span class=\"math\"><i>π</i></span> model shown in Fig. 6.26(a). Disregarding how biasing is to be done, what is the largest possible voltage gain available for a signal source connected directly to the base and a very-high-resistance load? Calculate the value of the maximum possible gain for <span class=\"math\"><i>V</i><sub><i>A</i></sub> = 25 V</span> and <span class=\"math\"><i>V</i><sub><i>A</i></sub> = 125 V</span>.",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_26.webp",
          "caption": "參考課本原圖 Figure 6.26"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_55_prob.webp",
          "caption": "課本原題 Problem 6.55"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_55_prob.webp",
          "caption": "課本原題 Problem 6.55"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_26.webp",
          "caption": "參考課本原圖 Figure 6.26"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_55_sol.webp",
          "caption": "官方解答手冊 6.55"
        },
        {
          "src": "./assets/electronics-ch6/p6_55_sol_fig.webp",
          "caption": "官方解答附圖（Problem 6.55）"
        }
      ],
      "zhTranslation": "考慮 Fig. 6.26(a) 所示的擴增混合 π 模型（含輸出電阻 <span class=\"math\"><i>r</i><sub>o</sub></span>）。若暫不考慮偏壓方式，當訊號源直接連接至基極且輸出接上極高電阻負載時，所能獲得的最大可能電壓增益為何？試分別計算 <span class=\"math\"><i>V</i><sub>A</sub> = 25 V</span> 與 <span class=\"math\"><i>V</i><sub>A</sub> = 125 V</span> 時的最大可能增益值。",
      "zhHint": "訊號源直接接基極代表 <span class=\"math\"><i>v</i><sub>π</sub> = <i>v</i><sub>sig</sub></span>，極高電阻負載代表 <span class=\"math\"><i>R</i><sub>L</sub> → ∞</span>，此時集極端僅剩電晶體自身的輸出電阻 <span class=\"math\"><i>r</i><sub>o</sub> = <i>V</i><sub>A</sub> / <i>I</i><sub>C</sub></span>。",
      "zhGuide": {
        "concept": "單顆 BJT 所能達到的理論最大電壓增益稱為「本質增益（intrinsic gain）」，等於 <span class=\"math\">−<i>g</i><sub>m</sub><i>r</i><sub>o</sub> = −<i>V</i><sub>A</sub> / <i>V</i><sub>T</sub></span>，神奇之處在於偏壓電流 <span class=\"math\"><i>I</i><sub>C</sub></span> 會剛好消掉，僅取決於爾利電壓 <span class=\"math\"><i>V</i><sub>A</sub></span>。",
        "steps": [
          {
            "title": "步驟 1：推導開路極限下的最大電壓增益公式",
            "html": "訊號源直接接於 B、E 間使 <span class=\"math\"><i>v</i><sub>π</sub> = <i>v</i><sub>sig</sub></span>；當負載電阻極大（<span class=\"math\"><i>R</i><sub>L</sub> → ∞</span>）時，受控電流源 <span class=\"math\"><i>g</i><sub>m</sub><i>v</i><sub>π</sub></span> 全部流經自身輸出電阻 <span class=\"math\"><i>r</i><sub>o</sub></span>，因此最大電壓增益為：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = −<i>g</i><sub>m</sub><i>r</i><sub>o</sub> = −<span class=\"frac\"><span><i>I</i><sub>C</sub></span><span><i>V</i><sub>T</sub></span></span> × <span class=\"frac\"><span><i>V</i><sub>A</sub></span><span><i>I</i><sub>C</sub></span></span> = <b>−<span class=\"frac\"><span><i>V</i><sub>A</sub></span><span><i>V</i><sub>T</sub></span></span></b></span>"
          },
          {
            "title": "步驟 2：計算 <i>V</i><sub>A</sub> = 25 V 與 <i>V</i><sub>A</sub> = 125 V 之增益",
            "html": "代入室溫熱電壓 <span class=\"math\"><i>V</i><sub>T</sub> = 0.025 V</span>：<br>當 <span class=\"math\"><i>V</i><sub>A</sub> = 25 V</span> 時：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = −<span class=\"frac\"><span>25</span><span>0.025</span></span> = <b>−1000 V/V</b></span>當 <span class=\"math\"><i>V</i><sub>A</sub> = 125 V</span> 時：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = −<span class=\"frac\"><span>125</span><span>0.025</span></span> = <b>−5000 V/V</b></span>"
          }
        ],
        "pitfalls": [
          "注意 BJT 本質增益 <span class=\"math\">−<i>V</i><sub>A</sub> / <i>V</i><sub>T</sub></span> 與偏壓電流 <span class=\"math\"><i>I</i><sub>C</sub></span> 無關（與 MOSFET 的 <span class=\"math\">−2<i>V</i><sub>A</sub> / <i>V</i><sub>OV</sub></span> 不同），且數量級通常可達數千倍。",
          "不要忘記反相組態的負號。"
        ],
        "finalAnswer": "−V_A / V_T; −1000 V/V (V_A = 25 V), −5000 V/V (V_A = 125 V)"
      }
    },
    {
      "id": "p6.56",
      "kind": "problem",
      "number": "6.56",
      "section": "6.2",
      "ready": true,
      "essential": false,
      "design": true,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "共基極放大器",
        "阻抗匹配",
        "電阻縮放設計"
      ],
      "keywords": "6.56 BJT Fig 6.31(a) common base grounded-base 75 ohm matching voltage gain 共基極 阻抗匹配 電阻縮放",
      "enProblem": "Redesign the circuit of Fig. 6.31(a) by raising the resistor values by a factor of <span class=\"math\"><i>n</i></span> to increase the resistance seen by the input <span class=\"math\"><i>v</i><sub><i>i</i></sub></span> to 75 Ω. What value of voltage gain results? Grounded-base circuits of this kind are used in systems such as cable TV, in which, for highest-quality signaling, load resistances need to be “matched” to the equivalent resistances of the interconnecting cables.",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_3.webp",
          "caption": "參考課本原圖 Figure 6.3"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_56_prob.webp",
          "caption": "課本原題 Problem 6.56"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_56_prob.webp",
          "caption": "課本原題 Problem 6.56"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_3.webp",
          "caption": "參考課本原圖 Figure 6.3"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_56_sol.webp",
          "caption": "官方解答手冊 6.56"
        },
        {
          "src": "./assets/electronics-ch6/p6_56_sol_2.webp",
          "caption": "官方解答手冊 6.56（續 2）"
        }
      ],
      "zhTranslation": "將 Fig. 6.31(a) 的電路重新設計，把所有電阻值同時放大 <span class=\"math\"><i>n</i></span> 倍，以使輸入端 <span class=\"math\"><i>v</i><sub>i</sub></span> 所見的電阻提高至 <span class=\"math\">75 Ω</span>。試求此時產生的電壓增益值為何？（此類基極接地電路常用於有線電視等系統，為了獲得最佳訊號品質，負載電阻必須與互連同軸電纜的等效電阻「匹配」。）",
      "zhHint": "在 Fig. 6.31(a) 的共基極（CB）組態中，<span class=\"math\"><i>R</i><sub>in</sub> ≈ <i>r</i><sub>e</sub> = <i>V</i><sub>T</sub> / <i>I</i><sub>E</sub></span>；先由目標 <span class=\"math\"><i>r</i><sub>e</sub> = 75 Ω</span> 求出所需偏壓電流 <span class=\"math\"><i>I</i><sub>E</sub></span>，進而求出縮放倍率 <span class=\"math\"><i>n</i></span> 與新的 <span class=\"math\"><i>R</i><sub>C</sub></span>。",
      "zhGuide": {
        "concept": "當共基極電路的所有電阻同乘以 <span class=\"math\"><i>n</i></span> 時，偏壓電流變為原本的 <span class=\"math\">1 / <i>n</i></span>，使 <span class=\"math\"><i>r</i><sub>e</sub></span> 與 <span class=\"math\"><i>R</i><sub>C</sub></span> 同步放大 <span class=\"math\"><i>n</i></span> 倍；因此直流集極電壓與電壓增益 <span class=\"math\"><i>αR</i><sub>C</sub> / <i>r</i><sub>e</sub></span> 理論上保持不變。",
        "steps": [
          {
            "title": "步驟 1：由目標輸入電阻 75 Ω 求所需射極電流 <i>I</i><sub>E</sub>",
            "html": "在 Fig. 6.31(a) 的共基極放大器（原參數：<span class=\"math\">±10 V</span> 電源、<span class=\"math\"><i>R</i><sub>E</sub> = 10 kΩ</span>、<span class=\"math\"><i>R</i><sub>C</sub> = 5 kΩ</span>、<span class=\"math\"><i>α</i> = 0.99</span>）中，輸入電阻為 <span class=\"math\"><i>R</i><sub>in</sub> ≈ <i>r</i><sub>e</sub></span>。欲得 <span class=\"math\"><i>R</i><sub>in</sub> = 75 Ω</span>：<span class=\"math-block\"><i>r</i><sub>e</sub> = 75 Ω = <span class=\"frac\"><span><i>V</i><sub>T</sub></span><span><i>I</i><sub>E</sub></span></span></span><span class=\"math-block\">⇒ <i>I</i><sub>E</sub> = <span class=\"frac\"><span>25 mV</span><span>75 Ω</span></span> = <b>0.33 mA</b></span>"
          },
          {
            "title": "步驟 2：求電阻縮放倍率 <i>n</i> 與新電阻值",
            "html": "欲由射極電源 <span class=\"math\">−10 V</span> 與基射極壓降 <span class=\"math\">0.7 V</span> 產生 <span class=\"math\"><i>I</i><sub>E</sub> = 0.33 mA</span>，新射極電阻需為：<span class=\"math-block\"><i>I</i><sub>E</sub> = <span class=\"frac\"><span>10 − 0.7</span><span><i>R</i><sub>E</sub></span></span> = 0.33 mA ⇒ <i>R</i><sub>E</sub> = 28.2 kΩ</span>因此電阻放大倍率為：<span class=\"math-block\"><i>n</i> = <span class=\"frac\"><span>28.2</span><span>10</span></span> = 2.82</span>集極電阻同步放大為：<span class=\"math-block\"><i>R</i><sub>C</sub> = 2.82 × 5 kΩ = 14.1 kΩ</span>"
          },
          {
            "title": "步驟 3：計算電壓增益 <i>v</i><sub>o</sub> / <i>v</i><sub>i</sub>",
            "html": "由於集極直流電壓不變（<span class=\"math\"><i>I</i><sub>C</sub><i>R</i><sub>C</sub></span> 乘積不變），共基極同相電壓增益為：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>i</sub></span></span> = <span class=\"frac\"><span><i>αR</i><sub>C</sub></span><span><i>r</i><sub>e</sub></span></span> = <span class=\"frac\"><span>0.99 × 14.1 kΩ</span><span>0.075 kΩ</span></span> = <b>186 V/V</b></span>"
          }
        ],
        "pitfalls": [
          "題目是將「所有電阻值同乘以 <span class=\"math\"><i>n</i></span>」而非只改 <span class=\"math\"><i>R</i><sub>E</sub></span>，因此 <span class=\"math\"><i>R</i><sub>C</sub></span> 也會隨之變為 <span class=\"math\">2.82 × 5 = 14.1 kΩ</span>，使增益幾乎維持在原本的 <span class=\"math\">186 V/V</span> 附近。",
          "共基極組態為同相放大（增益為正值），且因輸入電阻 <span class=\"math\"><i>r</i><sub>e</sub></span> 低，非常適合做為同軸電纜（如 <span class=\"math\">75 Ω</span>）的終端阻抗匹配輸入級。"
        ],
        "finalAnswer": "v_o / v_i = 186 V/V (n = 2.82, R_E = 28.2 kΩ, R_C = 14.1 kΩ)"
      }
    },
    {
      "id": "p6.57",
      "kind": "problem",
      "number": "6.57",
      "section": "6.2",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 1,
      "devices": [
        "BJT"
      ],
      "topics": [
        "分壓偏壓",
        "T 模型雙端輸出分析",
        "射極退化與旁路"
      ],
      "keywords": "6.57 BJT Fig P6.57 IC T model vo1/vi vo2/vi emitter degeneration bypass 分壓偏壓 射極退化 旁路接地",
      "enProblem": "The transistor in the circuit shown in Fig. P6.57 (see page 465) is biased to operate in the active mode. Assuming that <span class=\"math\"><i>β</i></span> is very large, find the collector bias current <span class=\"math\"><i>I</i><sub><i>C</i></sub></span>. Replace the transistor with the small-signal equivalent-circuit model of Fig. 6.27(b) (remember to replace the dc power supply with a short circuit). Analyze the resulting amplifier equivalent circuit to show that<div class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub><i>o</i>1</sub></span><span><i>v</i><sub><i>i</i></sub></span></span> = <span class=\"frac\"><span><i>R</i><sub><i>E</i></sub></span><span><i>R</i><sub><i>E</i></sub> + <i>r</i><sub><i>e</i></sub></span></span></div><div class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub><i>o</i>2</sub></span><span><i>v</i><sub><i>i</i></sub></span></span> = <span class=\"frac\"><span>−<i>αR</i><sub><i>C</i></sub></span><span><i>R</i><sub><i>E</i></sub> + <i>r</i><sub><i>e</i></sub></span></span></div>Find the values of these voltage gains (for <span class=\"math\"><i>α</i> ≃ 1</span>). Now, if the terminal labeled <span class=\"math\"><i>v</i><sub><i>o</i>1</sub></span> is connected to ground, what does the voltage gain <span class=\"math\"><i>v</i><sub><i>o</i>2</sub>/<i>v</i><sub><i>i</i></sub></span> become?",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_57.webp",
          "caption": "原題電路圖 Figure P6.57"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_27.webp",
          "caption": "參考課本原圖 Figure 6.27"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_57_prob.webp",
          "caption": "課本原題 Problem 6.57"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_57_prob.webp",
          "caption": "課本原題 Problem 6.57"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_57.webp",
          "caption": "原題電路圖 Figure P6.57"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_27.webp",
          "caption": "參考課本原圖 Figure 6.27"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_57_sol.webp",
          "caption": "官方解答手冊 6.57"
        },
        {
          "src": "./assets/electronics-ch6/p6_57_sol_2.webp",
          "caption": "官方解答手冊 6.57（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_57_sol_fig.webp",
          "caption": "官方解答附圖（Problem 6.57）"
        }
      ],
      "zhTranslation": "Fig. P6.57（見第 465 頁）所示電路中的電晶體被偏壓於主動區操作。假設 <span class=\"math\"><i>β</i></span> 非常大，試求集極偏壓電流 <span class=\"math\"><i>I</i><sub>C</sub></span>。以 Fig. 6.27(b) 的小訊號等效電路模型取代該電晶體（記得將直流電源以短路取代），分析所得之放大器等效電路並證明：<br><span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o1</sub></span><span><i>v</i><sub>i</sub></span></span> = <span class=\"frac\"><span><i>R</i><sub>E</sub></span><span><i>R</i><sub>E</sub> + <i>r</i><sub>e</sub></span></span>&emsp;，&emsp;<span class=\"frac\"><span><i>v</i><sub>o2</sub></span><span><i>v</i><sub>i</sub></span></span> = <span class=\"frac\"><span>−<i>αR</i><sub>C</sub></span><span><i>R</i><sub>E</sub> + <i>r</i><sub>e</sub></span></span></span>試求這些電壓增益的數值（令 <span class=\"math\"><i>α</i> ≈ 1</span>）。接著，若將標記為 <span class=\"math\"><i>v</i><sub>o1</sub></span> 的端點接地，則電壓增益 <span class=\"math\"><i>v</i><sub>o2</sub> / <i>v</i><sub>i</sub></span> 會變為多少？",
      "zhHint": "大 <span class=\"math\"><i>β</i></span> 下可忽略 <span class=\"math\"><i>I</i><sub>B</sub></span>，直接由 <span class=\"math\">100 kΩ / 100 kΩ</span> 分壓求 <span class=\"math\"><i>V</i><sub>B</sub></span>；小訊號分析時 T 模型讓基極電壓 <span class=\"math\"><i>v</i><sub>i</sub></span> 直接跨於 <span class=\"math\"><i>r</i><sub>e</sub> + <i>R</i><sub>E</sub></span> 兩端。",
      "zhGuide": {
        "concept": "本電路同時引出射極輸出 <span class=\"math\"><i>v</i><sub>o1</sub></span>（同相射極隨耦器）與集極輸出 <span class=\"math\"><i>v</i><sub>o2</sub></span>（含射極電阻的共射極反相放大器），亦可作為分相器（phase splitter）；當射極交流接地時，退化電阻 <span class=\"math\"><i>R</i><sub>E</sub></span> 被旁路，增益大幅提升。",
        "steps": [
          {
            "title": "步驟 1：直流偏壓分析（求 <i>I</i><sub>C</sub>）",
            "html": "因為 <span class=\"math\"><i>β</i></span> 非常大，直流基極電流 <span class=\"math\"><i>I</i><sub>B</sub></span> 可忽略不計。由基極分壓電阻得：<span class=\"math-block\"><i>V</i><sub>B</sub> = 5 × <span class=\"frac\"><span>100</span><span>100 + 100</span></span> = 2.5 V</span>射極直流電壓與射極／集極電流為：<span class=\"math-block\"><i>V</i><sub>E</sub> = <i>V</i><sub>B</sub> − 0.7 = 1.8 V</span><span class=\"math-block\"><i>I</i><sub>E</sub> = <span class=\"frac\"><span><i>V</i><sub>E</sub></span><span><i>R</i><sub>E</sub></span></span> = <span class=\"frac\"><span>1.8 V</span><span>3.6 kΩ</span></span> = 0.5 mA</span><span class=\"math-block\"><i>I</i><sub>C</sub> ≈ <i>I</i><sub>E</sub> = <b>0.5 mA</b></span>"
          },
          {
            "title": "步驟 2：小訊號 T 模型分析並證明雙輸出增益公式",
            "html": "將直流電源 <span class=\"math\">+5 V</span> 短路接地並以 Fig. 6.27(b) 的 T 模型取代 BJT（見解答附圖），輸入訊號 <span class=\"math\"><i>v</i><sub>i</sub></span> 直接驅動基極，故流經 <span class=\"math\"><i>r</i><sub>e</sub></span> 與 <span class=\"math\"><i>R</i><sub>E</sub></span> 的射極交流電流為：<span class=\"math-block\"><i>i</i><sub>e</sub> = <span class=\"frac\"><span><i>v</i><sub>i</sub></span><span><i>R</i><sub>E</sub> + <i>r</i><sub>e</sub></span></span></span>因此射極端輸出與集極端輸出分別為：<span class=\"math-block\"><i>v</i><sub>o1</sub> = <i>i</i><sub>e</sub><i>R</i><sub>E</sub> = <i>v</i><sub>i</sub><span class=\"frac\"><span><i>R</i><sub>E</sub></span><span><i>R</i><sub>E</sub> + <i>r</i><sub>e</sub></span></span> ⇒ <span class=\"frac\"><span><i>v</i><sub>o1</sub></span><span><i>v</i><sub>i</sub></span></span> = <b><span class=\"frac\"><span><i>R</i><sub>E</sub></span><span><i>R</i><sub>E</sub> + <i>r</i><sub>e</sub></span></span></b>&emsp;（得證）</span><span class=\"math-block\"><i>v</i><sub>o2</sub> = −<i>αi</i><sub>e</sub><i>R</i><sub>C</sub> = −<i>αv</i><sub>i</sub><span class=\"frac\"><span><i>R</i><sub>C</sub></span><span><i>R</i><sub>E</sub> + <i>r</i><sub>e</sub></span></span> ⇒ <span class=\"frac\"><span><i>v</i><sub>o2</sub></span><span><i>v</i><sub>i</sub></span></span> = <b>−<span class=\"frac\"><span><i>αR</i><sub>C</sub></span><span><i>R</i><sub>E</sub> + <i>r</i><sub>e</sub></span></span></b>&emsp;（得證）</span>"
          },
          {
            "title": "步驟 3：代入數值並分析 <i>v</i><sub>o1</sub> 接地後之增益",
            "html": "令 <span class=\"math\"><i>α</i> ≈ 1</span>，計算射極小訊號電阻 <span class=\"math\"><i>r</i><sub>e</sub></span>：<span class=\"math-block\"><i>r</i><sub>e</sub> = <span class=\"frac\"><span><i>V</i><sub>T</sub></span><span><i>I</i><sub>E</sub></span></span> = <span class=\"frac\"><span>25 mV</span><span>0.5 mA</span></span> = 50 Ω = 0.05 kΩ</span>代入 <span class=\"math\"><i>R</i><sub>E</sub> = 3.6 kΩ</span> 與 <span class=\"math\"><i>R</i><sub>C</sub> = 3.3 kΩ</span>：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o1</sub></span><span><i>v</i><sub>i</sub></span></span> = <span class=\"frac\"><span>3.6</span><span>3.6 + 0.05</span></span> = <b>0.986 V/V</b></span><span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o2</sub></span><span><i>v</i><sub>i</sub></span></span> = −<span class=\"frac\"><span>3.3</span><span>3.6 + 0.05</span></span> = <b>−0.904 V/V</b></span>若將 <span class=\"math\"><i>v</i><sub>o1</sub></span> 端點接地，因輸出端有耦合大電容，相當於將 <span class=\"math\"><i>R</i><sub>E</sub></span> 在訊號頻率下交流短路（直流偏壓不變），此時增益變為：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o2</sub></span><span><i>v</i><sub>i</sub></span></span> = −<span class=\"frac\"><span><i>αR</i><sub>C</sub></span><span><i>r</i><sub>e</sub></span></span> = −<span class=\"frac\"><span>3.3</span><span>0.05</span></span> = <b>−66 V/V</b></span>"
          }
        ],
        "pitfalls": [
          "官方解答手冊中寫出「<span class=\"math\"><i>v</i><sub>o2</sub> / <i>v</i><sub>i</sub> = −3.3 / (3.6 + 0.05) = 0.904 V/V</span>」時漏印了等號後的負號，正確答案應為 <span class=\"math\">−0.904 V/V</span>。",
          "將 <span class=\"math\"><i>v</i><sub>o1</sub></span> 接地是透過耦合電容將射極「交流接地」，並不會破壞原本的直流偏壓點 <span class=\"math\"><i>I</i><sub>C</sub> = 0.5 mA</span>。"
        ],
        "finalAnswer": "I_C = 0.5 mA, v_o1/v_i = 0.986 V/V, v_o2/v_i = −0.904 V/V; v_o1 接地時 v_o2/v_i = −66 V/V"
      }
    },
    {
      "id": "p6.58",
      "kind": "problem",
      "number": "6.58",
      "section": "6.3",
      "ready": true,
      "essential": true,
      "design": true,
      "difficulty": 0,
      "devices": [],
      "topics": [
        "放大器雙埠模型",
        "負載效應與分壓",
        "放大器規格設計"
      ],
      "keywords": "6.58 amplifier specification Rin Avo Ro 100k source 2k load 5% loss nominal gain 10 雙埠模型 輸入電阻 輸出電阻 開路增益",
      "enProblem": "Specify the parameters <span class=\"math\"><i>R</i><sub>in</sub></span>, <span class=\"math\"><i>A</i><sub><i>vo</i></sub></span>, and <span class=\"math\"><i>R</i><sub><i>o</i></sub></span> of an amplifier that is to be connected between a 100-kΩ source and a 2-kΩ load and is required to meet the following specifications:<div class=\"en-subparts\"><div><b>(a)</b> No more than 5% of the signal strength is lost in the connection to the amplifier input;</div><div><b>(b)</b> If the load resistance changes from the nominal value of 2 kΩ to a low value of 1 kΩ, the change in output voltage is limited to 5% of nominal value; and</div><div><b>(c)</b> The nominal overall voltage gain is 10 V/V.</div></div>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_57.webp",
          "caption": "原題電路圖 Figure P6.57"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_58_prob.webp",
          "caption": "課本原題 Problem 6.58"
        },
        {
          "src": "./assets/electronics-ch6/p6_58_prob_2.webp",
          "caption": "課本原題 Problem 6.58（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_58_prob_3.webp",
          "caption": "課本原題 Problem 6.58（續 3）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_58_prob.webp",
          "caption": "課本原題 Problem 6.58"
        },
        {
          "src": "./assets/electronics-ch6/p6_58_prob_2.webp",
          "caption": "課本原題 Problem 6.58（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_58_prob_3.webp",
          "caption": "課本原題 Problem 6.58（續 3）"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_57.webp",
          "caption": "原題電路圖 Figure P6.57"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_58_sol.webp",
          "caption": "官方解答手冊 6.58"
        },
        {
          "src": "./assets/electronics-ch6/p6_58_sol_2.webp",
          "caption": "官方解答手冊 6.58（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_58_sol_fig.webp",
          "caption": "官方解答附圖（Problem 6.58）"
        }
      ],
      "zhTranslation": "某放大器須連接於一個內阻為 <span class=\"math\">100 kΩ</span> 的訊號源與一個 <span class=\"math\">2 kΩ</span> 的負載之間，試訂定該放大器的參數 <span class=\"math\"><i>R</i><sub>in</sub></span>、<span class=\"math\"><i>A</i><sub>vo</sub></span> 與 <span class=\"math\"><i>R</i><sub>o</sub></span>，以滿足下列規格要求：<br>(a) 連接至放大器輸入端時，訊號強度的損失不得超過 <span class=\"math\">5%</span>；<br>(b) 若負載電阻從標稱值 <span class=\"math\">2 kΩ</span> 降低至 <span class=\"math\">1 kΩ</span>，輸出電壓的變化量限制在標稱值的 <span class=\"math\">5%</span> 以內；且<br>(c) 標稱的總電壓增益為 <span class=\"math\">10 V/V</span>。",
      "zhHint": "利用電壓放大器的雙埠等效模型（輸入端 <span class=\"math\"><i>R</i><sub>in</sub></span> 與 <span class=\"math\"><i>R</i><sub>sig</sub></span> 分壓、輸出端 <span class=\"math\"><i>A</i><sub>vo</sub><i>v</i><sub>i</sub></span> 經 <span class=\"math\"><i>R</i><sub>o</sub></span> 與 <span class=\"math\"><i>R</i><sub>L</sub></span> 分壓），分別從 (a)、(b)、(c) 列出限制式求解極限值。",
      "zhGuide": {
        "concept": "電壓放大器的理想條件為極高輸入電阻（減少輸入分壓衰減）與極低輸出電阻（減少負載變動造成的壓降變化），兩者的限制決定了達成目標總增益 <span class=\"math\"><i>G</i><sub>v</sub></span> 所需的開路電壓增益 <span class=\"math\"><i>A</i><sub>vo</sub></span>。",
        "steps": [
          {
            "title": "步驟 1：由 (a) 輸入衰減限制求 <i>R</i><sub>in</sub>",
            "html": "輸入端訊號損失不超過 <span class=\"math\">5%</span>，表示輸入分壓比至少須為 <span class=\"math\">0.95</span>（取等號求邊界值）：<span class=\"math-block\"><span class=\"frac\"><span><i>R</i><sub>in</sub></span><span><i>R</i><sub>in</sub> + <i>R</i><sub>sig</sub></span></span> = <span class=\"frac\"><span><i>R</i><sub>in</sub></span><span><i>R</i><sub>in</sub> + 100 kΩ</span></span> = 0.95</span>解得：<span class=\"math-block\"><i>R</i><sub>in</sub> = 1900 kΩ = 1.9 MΩ ⇒ <b><i>R</i><sub>in</sub> ≥ 1.9 MΩ</b></span>"
          },
          {
            "title": "步驟 2：由 (b) 負載變動率限制求 <i>R</i><sub>o</sub>",
            "html": "當 <span class=\"math\"><i>R</i><sub>L</sub> = 2 kΩ</span> 時，<span class=\"math\"><i>v</i><sub>o</sub> = <i>A</i><sub>vo</sub><i>v</i><sub>i</sub><span class=\"frac\"><span>2</span><span>2 + <i>R</i><sub>o</sub></span></span></span>；當 <span class=\"math\"><i>R</i><sub>L</sub> = 1 kΩ</span> 時，<span class=\"math\"><i>v</i><sub>o</sub> = <i>A</i><sub>vo</sub><i>v</i><sub>i</sub><span class=\"frac\"><span>1</span><span>1 + <i>R</i><sub>o</sub></span></span></span>（單位均為 <span class=\"math\">kΩ</span>）。<br>輸出電壓相對於標稱值的變化量限制為 <span class=\"math\">5%</span>：<span class=\"math-block\"><span class=\"frac\"><span><span class=\"frac\"><span>2</span><span>2 + <i>R</i><sub>o</sub></span></span> − <span class=\"frac\"><span>1</span><span>1 + <i>R</i><sub>o</sub></span></span></span><span><span class=\"frac\"><span>2</span><span>2 + <i>R</i><sub>o</sub></span></span></span></span> = 0.05</span>化簡上式得 <span class=\"math\"><span class=\"frac\"><span><i>R</i><sub>o</sub></span><span>2(1 + <i>R</i><sub>o</sub>)</span></span> = 0.05</span>，解得：<span class=\"math-block\"><i>R</i><sub>o</sub> = <span class=\"frac\"><span>1</span><span>9</span></span> kΩ = 111 Ω ⇒ <b><i>R</i><sub>o</sub> ≤ 111 Ω</b></span>"
          },
          {
            "title": "步驟 3：由 (c) 標稱總增益求 <i>A</i><sub>vo</sub>",
            "html": "將邊界值 <span class=\"math\"><i>R</i><sub>in</sub> = 1.9 MΩ</span>、<span class=\"math\"><i>R</i><sub>o</sub> = 0.111 kΩ</span> 及標稱負載 <span class=\"math\"><i>R</i><sub>L</sub> = 2 kΩ</span> 代入總增益公式 <span class=\"math\"><i>G</i><sub>v</sub> = 10 V/V</span>：<span class=\"math-block\"><i>G</i><sub>v</sub> = <span class=\"frac\"><span><i>R</i><sub>in</sub></span><span><i>R</i><sub>in</sub> + <i>R</i><sub>sig</sub></span></span> × <i>A</i><sub>vo</sub> × <span class=\"frac\"><span><i>R</i><sub>L</sub></span><span><i>R</i><sub>L</sub> + <i>R</i><sub>o</sub></span></span> = <span class=\"frac\"><span>1.9</span><span>1.9 + 0.1</span></span> × <i>A</i><sub>vo</sub> × <span class=\"frac\"><span>2</span><span>2 + 0.111</span></span> = 10</span>解得邊界值 <span class=\"math\"><i>A</i><sub>vo</sub> = 11.1 V/V</span>，故規格需求為：<span class=\"math-block\"><b><i>R</i><sub>in</sub> ≥ 1.9 MΩ，<i>R</i><sub>o</sub> ≤ 111 Ω，<i>A</i><sub>vo</sub> ≥ 11.1 V/V</b></span>"
          }
        ],
        "pitfalls": [
          "題目 (b) 是要求相對於「<span class=\"math\">2 kΩ</span> 標稱值」的變化比例不超過 <span class=\"math\">5%</span>，分母必須放 <span class=\"math\">2 / (2 + <i>R</i><sub>o</sub>)</span>。",
          "上述 <span class=\"math\">1.9 MΩ</span> 與 <span class=\"math\">111 Ω</span> 為最壞情況的邊界值，若使用該邊界阻抗值，則必須有 <span class=\"math\"><i>A</i><sub>vo</sub> = 11.1 V/V</span> 才能達成 <span class=\"math\"><i>G</i><sub>v</sub> = 10 V/V</span>。"
        ],
        "finalAnswer": "R_in ≥ 1.9 MΩ, R_o ≤ 111 Ω, A_vo ≥ 11.1 V/V (邊界值為 R_in = 1.9 MΩ, R_o = 111 Ω, A_vo = 11.1 V/V)"
      }
    },
    {
      "id": "p6.59",
      "kind": "problem",
      "number": "6.59",
      "section": "6.3",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [],
      "topics": [
        "轉導放大器模型",
        "開路電壓增益",
        "總電壓增益"
      ],
      "keywords": "6.59 amplifier Gm 10 mA/V Rin 100k Ro 100k Rsig 100k RL 100k Avo Gv 轉導模型 開路增益 總增益",
      "enProblem": "An amplifier has an input resistance of 100 kΩ, a short-circuit transconductance of 10 mA/V, and an output resistance of 100 kΩ. Find the open-circuit voltage gain <span class=\"math\"><i>A</i><sub><i>vo</i></sub></span>, and the overall voltage gain <span class=\"math\"><i>G</i><sub><i>v</i></sub></span> when the amplifier is fed with a voltage source having <span class=\"math\"><i>R</i><sub>sig</sub> = 100 kΩ</span>, and a load resistance <span class=\"math\"><i>R</i><sub><i>L</i></sub> = 100 kΩ</span> is connected at the output.",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_59_prob.webp",
          "caption": "課本原題 Problem 6.59"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_59_prob.webp",
          "caption": "課本原題 Problem 6.59"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_59_sol.webp",
          "caption": "官方解答手冊 6.59"
        },
        {
          "src": "./assets/electronics-ch6/p6_59_sol_fig.webp",
          "caption": "官方解答附圖（Problem 6.59）"
        }
      ],
      "zhTranslation": "某放大器具有 <span class=\"math\">100 kΩ</span> 的輸入電阻、<span class=\"math\">10 mA/V</span> 的短路轉導，以及 <span class=\"math\">100 kΩ</span> 的輸出電阻。當此放大器由內阻為 <span class=\"math\"><i>R</i><sub>sig</sub> = 100 kΩ</span> 的電壓源饋入，且輸出端連接負載電阻 <span class=\"math\"><i>R</i><sub>L</sub> = 100 kΩ</span> 時，試求其開路電壓增益 <span class=\"math\"><i>A</i><sub>vo</sub></span> 與總電壓增益 <span class=\"math\"><i>G</i><sub>v</sub></span>。",
      "zhHint": "先畫出轉導放大器等效電路（輸入 <span class=\"math\"><i>R</i><sub>in</sub></span>、輸出受控電流源 <span class=\"math\"><i>G</i><sub>m</sub><i>v</i><sub>i</sub></span> 並聯 <span class=\"math\"><i>R</i><sub>o</sub></span>），開路增益即 <span class=\"math\"><i>A</i><sub>vo</sub> = <i>G</i><sub>m</sub><i>R</i><sub>o</sub></span>。",
      "zhGuide": {
        "concept": "放大器的開路電壓增益與短路轉導可透過諾頓／戴維寧等效直接互換（<span class=\"math\"><i>A</i><sub>vo</sub> = <i>G</i><sub>m</sub><i>R</i><sub>o</sub></span>），加上負載後輸出等效電阻為 <span class=\"math\"><i>R</i><sub>o</sub> ∥ <i>R</i><sub>L</sub></span>。",
        "steps": [
          {
            "title": "步驟 1：求開路電壓增益 <i>A</i><sub>vo</sub>",
            "html": "在輸出開路（<span class=\"math\"><i>R</i><sub>L</sub> = ∞</span>）時，短路轉導電流源 <span class=\"math\"><i>G</i><sub>m</sub><i>v</i><sub>i</sub></span> 全部流過輸出電阻 <span class=\"math\"><i>R</i><sub>o</sub></span>，故：<span class=\"math-block\"><i>A</i><sub>vo</sub> = <span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>i</sub></span></span>|<sub><i>R</i><sub>L</sub>=∞</sub> = <i>G</i><sub>m</sub><i>R</i><sub>o</sub> = 10 mA/V × 100 kΩ = <b>1000 V/V</b></span>"
          },
          {
            "title": "步驟 2：求總電壓增益 <i>G</i><sub>v</sub>",
            "html": "考慮訊號源內阻 <span class=\"math\"><i>R</i><sub>sig</sub> = 100 kΩ</span> 的輸入分壓與負載 <span class=\"math\"><i>R</i><sub>L</sub> = 100 kΩ</span> 的並聯等效：<span class=\"math-block\"><i>G</i><sub>v</sub> = <span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span><i>v</i><sub>i</sub></span><span><i>v</i><sub>sig</sub></span></span> × <span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>i</sub></span></span> = <span class=\"frac\"><span><i>R</i><sub>in</sub></span><span><i>R</i><sub>in</sub> + <i>R</i><sub>sig</sub></span></span> × <i>G</i><sub>m</sub>(<i>R</i><sub>L</sub> ∥ <i>R</i><sub>o</sub>)</span>代入數值（<span class=\"math\">100 kΩ ∥ 100 kΩ = 50 kΩ</span>）：<span class=\"math-block\"><i>G</i><sub>v</sub> = <span class=\"frac\"><span>100</span><span>100 + 100</span></span> × 10 × (100 ∥ 100) = 0.5 × 10 × 50 = <b>250 V/V</b></span>"
          }
        ],
        "pitfalls": [
          "注意單位配對：<span class=\"math\">mA/V × kΩ = V/V</span>（毫安乘千歐剛好抵消），切勿再額外乘除 <span class=\"math\">1000</span>。",
          "輸入端與輸出端各有一個 <span class=\"math\">1/2</span> 的分壓衰減，因此 <span class=\"math\"><i>G</i><sub>v</sub></span> 僅為 <span class=\"math\"><i>A</i><sub>vo</sub></span> 的 <span class=\"math\">1/4</span>。"
        ],
        "finalAnswer": "A_vo = 1000 V/V, G_v = 250 V/V"
      }
    },
    {
      "id": "p6.60",
      "kind": "problem",
      "number": "6.60",
      "section": "6.3",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "共源極 CS 放大器",
        "小訊號雙埠參數",
        "負載效應與輸入峰值"
      ],
      "keywords": "6.60 MOSFET CS amplifier unCox 400 W/L 10 ID 320 uA RD 10k Rin Avo Ro Gv vsig 共源極 雙埠參數 總增益",
      "enProblem": "A CS amplifier utilizes a MOSFET with <span class=\"math\"><i>μ</i><sub><i>n</i></sub><i>C</i><sub><i>ox</i></sub> = 400 μA/V<sup>2</sup></span> and <span class=\"math\"><i>W</i>/<i>L</i> = 10</span>. It is biased at <span class=\"math\"><i>I</i><sub><i>D</i></sub> = 320 μA</span> and uses <span class=\"math\"><i>R</i><sub><i>D</i></sub> = 10 kΩ</span>. Find <span class=\"math\"><i>R</i><sub>in</sub></span>, <span class=\"math\"><i>A</i><sub><i>vo</i></sub></span>, and <span class=\"math\"><i>R</i><sub><i>o</i></sub></span>. Also, if a load resistance of 10 kΩ is connected to the output, what overall voltage gain <span class=\"math\"><i>G</i><sub><i>v</i></sub></span> is realized? Now, if a 0.2-V peak sine-wave signal is required at the output, what must the peak amplitude of <span class=\"math\"><i>v</i><sub>sig</sub></span> be?",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_60_prob.webp",
          "caption": "課本原題 Problem 6.60"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_60_prob.webp",
          "caption": "課本原題 Problem 6.60"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_60_sol.webp",
          "caption": "官方解答手冊 6.60"
        },
        {
          "src": "./assets/electronics-ch6/p6_60_sol_2.webp",
          "caption": "官方解答手冊 6.60（續 2）"
        }
      ],
      "zhTranslation": "一個共源極（CS）放大器使用一顆 <span class=\"math\"><i>μ</i><sub>n</sub><i>C</i><sub>ox</sub> = 400 μA/V<sup>2</sup></span> 且 <span class=\"math\"><i>W</i>/<i>L</i> = 10</span> 的 MOSFET，偏壓於 <span class=\"math\"><i>I</i><sub>D</sub> = 320 μA</span> 並採用 <span class=\"math\"><i>R</i><sub>D</sub> = 10 kΩ</span>。試求 <span class=\"math\"><i>R</i><sub>in</sub></span>、<span class=\"math\"><i>A</i><sub>vo</sub></span> 與 <span class=\"math\"><i>R</i><sub>o</sub></span>。此外，若在輸出端接上 <span class=\"math\">10 kΩ</span> 的負載電阻，可實現的總電壓增益 <span class=\"math\"><i>G</i><sub>v</sub></span> 為何？接著，若要求輸出端產生峰值為 <span class=\"math\">0.2 V</span> 的正弦波訊號，則 <span class=\"math\"><i>v</i><sub>sig</sub></span> 的峰值振幅必須為多少？",
      "zhHint": "先由飽和電流公式 <span class=\"math\"><i>I</i><sub>D</sub> = (1/2)<i>μ</i><sub>n</sub><i>C</i><sub>ox</sub>(<i>W</i>/<i>L</i>)<i>V</i><sub>OV</sub><sup>2</sup></span> 求出 <span class=\"math\"><i>V</i><sub>OV</sub></span> 與轉導 <span class=\"math\"><i>g</i><sub>m</sub> = 2<i>I</i><sub>D</sub> / <i>V</i><sub>OV</sub></span>，再求基本 CS 放大器的 <span class=\"math\"><i>R</i><sub>in</sub>, <i>A</i><sub>vo</sub>, <i>R</i><sub>o</sub></span>。",
      "zhGuide": {
        "concept": "基本共源極（CS）MOSFET 放大器（未接外加偏壓電阻且忽略 <span class=\"math\"><i>r</i><sub>o</sub></span>）具有無窮大輸入電阻 <span class=\"math\"><i>R</i><sub>in</sub> = ∞</span>、開路增益 <span class=\"math\"><i>A</i><sub>vo</sub> = −<i>g</i><sub>m</sub><i>R</i><sub>D</sub></span> 與輸出電阻 <span class=\"math\"><i>R</i><sub>o</sub> = <i>R</i><sub>D</sub></span>。",
        "steps": [
          {
            "title": "步驟 1：求輸入電阻 <i>R</i><sub>in</sub> 與過驅動電壓 <i>V</i><sub>OV</sub>、轉導 <i>g</i><sub>m</sub>",
            "html": "MOSFET 閘極絕緣，故低／中頻輸入電阻為：<span class=\"math-block\"><i>R</i><sub>in</sub> = <b>∞</b></span>由飽和區電流公式計算 <span class=\"math\"><i>V</i><sub>OV</sub></span>：<span class=\"math-block\"><i>I</i><sub>D</sub> = <span class=\"frac\"><span>1</span><span>2</span></span><i>μ</i><sub>n</sub><i>C</i><sub>ox</sub><span class=\"frac\"><span><i>W</i></span><span><i>L</i></span></span><i>V</i><sub>OV</sub><sup>2</sup> ⇒ 320 = <span class=\"frac\"><span>1</span><span>2</span></span> × 400 × 10 × <i>V</i><sub>OV</sub><sup>2</sup></span>解得 <span class=\"math\"><i>V</i><sub>OV</sub><sup>2</sup> = 0.16</span>，即 <span class=\"math\"><i>V</i><sub>OV</sub> = 0.4 V</span>。進而求轉導 <span class=\"math\"><i>g</i><sub>m</sub></span>：<span class=\"math-block\"><i>g</i><sub>m</sub> = <span class=\"frac\"><span>2<i>I</i><sub>D</sub></span><span><i>V</i><sub>OV</sub></span></span> = <span class=\"frac\"><span>2 × 0.32 mA</span><span>0.4 V</span></span> = 1.6 mA/V</span>"
          },
          {
            "title": "步驟 2：求開路電壓增益 <i>A</i><sub>vo</sub> 與輸出電阻 <i>R</i><sub>o</sub>",
            "html": "忽略 <span class=\"math\"><i>r</i><sub>o</sub></span> 時，開路電壓增益與輸出電阻為：<span class=\"math-block\"><i>A</i><sub>vo</sub> = −<i>g</i><sub>m</sub><i>R</i><sub>D</sub> = −1.6 mA/V × 10 kΩ = <b>−16 V/V</b></span><span class=\"math-block\"><i>R</i><sub>o</sub> = <i>R</i><sub>D</sub> = <b>10 kΩ</b></span>"
          },
          {
            "title": "步驟 3：求接上負載後之 <i>G</i><sub>v</sub> 與所需的 <i>v</i><sub>sig</sub> 峰值",
            "html": "接上 <span class=\"math\"><i>R</i><sub>L</sub> = 10 kΩ</span> 後（因 <span class=\"math\"><i>R</i><sub>in</sub> = ∞</span>，輸入端無分壓衰減）：<span class=\"math-block\"><i>G</i><sub>v</sub> = <i>A</i><sub>vo</sub><span class=\"frac\"><span><i>R</i><sub>L</sub></span><span><i>R</i><sub>L</sub> + <i>R</i><sub>o</sub></span></span> = −16 × <span class=\"frac\"><span>10</span><span>10 + 10</span></span> = <b>−8 V/V</b></span>若要求輸出正弦波峰值為 <span class=\"math\">0.2 V</span>，則輸入訊號 <span class=\"math\"><i>v</i><sub>sig</sub></span> 的峰值振幅必須為：<span class=\"math-block\"><i>V̂</i><sub>sig</sub> = <span class=\"frac\"><span>0.2 V</span><span>|<i>G</i><sub>v</sub>|</span></span> = <span class=\"frac\"><span>0.2 V</span><span>8</span></span> = <b>0.025 V = 25 mV</b></span>"
          }
        ],
        "pitfalls": [
          "MOSFET 轉導公式是 <span class=\"math\"><i>g</i><sub>m</sub> = 2<i>I</i><sub>D</sub> / <i>V</i><sub>OV</sub></span>，有因子 <span class=\"math\">2</span>，切勿與 BJT 的 <span class=\"math\"><i>I</i><sub>C</sub> / <i>V</i><sub>T</sub></span> 混淆。",
          "所求 <span class=\"math\"><i>V̂</i><sub>sig</sub> = 25 mV ≪ 2<i>V</i><sub>OV</sub> = 0.8 V</span>，滿足 MOSFET 小訊號線性條件。"
        ],
        "finalAnswer": "R_in = ∞, A_vo = −16 V/V, R_o = 10 kΩ, G_v = −8 V/V, V̂_sig = 25 mV"
      }
    },
    {
      "id": "p6.61",
      "kind": "problem",
      "number": "6.61",
      "section": "6.3",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "共源極 CS",
        "兩級串接放大器",
        "總電壓增益 G_v"
      ],
      "keywords": "6.61 MOSFET cascade CS amplifier two-stage R_sig 200k R_D 10k R_L 10k I_D 0.3mA V_OV 0.2V G_v 450 串接 共源極 兩級放大器",
      "enProblem": "Two identical CS amplifiers are connected in cascade. The first stage is fed with a source <span class=\"math\"><i>v</i><sub>sig</sub></span> having a resistance <span class=\"math\"><i>R</i><sub>sig</sub> = 200 kΩ</span>. A load resistance <span class=\"math\"><i>R</i><sub>L</sub> = 10 kΩ</span> is connected to the drain of the second stage. Each MOSFET is biased at <span class=\"math\"><i>I</i><sub>D</sub> = 0.3 mA</span> and operates with <span class=\"math\"><i>V</i><sub>OV</sub> = 0.2 V</span>. Each stage utilizes a drain resistance <span class=\"math\"><i>R</i><sub>D</sub> = 10 kΩ</span>.<div class=\"en-subparts\"><div><b>(a)</b> Sketch the equivalent circuit of the two-stage amplifier.</div><div><b>(b)</b> Calculate the overall voltage gain <span class=\"math\"><i>G</i><sub>v</sub></span>.</div></div>",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_61_prob.webp",
          "caption": "課本原題 Problem 6.61"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_61_prob.webp",
          "caption": "課本原題 Problem 6.61"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_61_sol.webp",
          "caption": "官方解答手冊 6.61"
        },
        {
          "src": "./assets/electronics-ch6/p6_61_sol_fig.webp",
          "caption": "官方解答附圖（Problem 6.61）"
        }
      ],
      "zhTranslation": "將兩個完全相同的共源極（CS）放大器串接（Cascade）。第一級由訊號源 <span class=\"math\"><i>v</i><sub>sig</sub></span> 推動，其訊號源電阻 <span class=\"math\"><i>R</i><sub>sig</sub> = 200 kΩ</span>；第二級的汲極接有負載電阻 <span class=\"math\"><i>R</i><sub>L</sub> = 10 kΩ</span>。每個 MOSFET 均偏壓於 <span class=\"math\"><i>I</i><sub>D</sub> = 0.3 mA</span> 且操作於過驅動電壓 <span class=\"math\"><i>V</i><sub>OV</sub> = 0.2 V</span>，每一級皆使用汲極電阻 <span class=\"math\"><i>R</i><sub>D</sub> = 10 kΩ</span>。<br>(a) 試繪出此兩級放大器的小訊號等效電路。<br>(b) 試計算總電壓增益 <span class=\"math\"><i>G</i><sub>v</sub></span>。",
      "zhHint": "MOSFET 閘極輸入阻抗為無窮大，故兩級串接不會對訊號源或前級造成負載效應（<i>v</i><sub>gs1</sub> = <i>v</i><sub>sig</sub>），總增益即為兩級電壓增益的乘積。",
      "zhGuide": {
        "concept": "多級串接放大器的總電壓增益等於各級有載增益的乘積；由於 MOSFET 閘極開路（<i>R</i><sub>in</sub> = ∞），<i>R</i><sub>sig</sub> 與第一級對第二級皆無分壓衰減，只需注意第二級汲極並聯了 <i>R</i><sub>L</sub>。",
        "steps": [
          {
            "title": "步驟 1：繪製兩級串接小訊號等效電路（第 (a) 題）",
            "html": "忽略通道長度調變效應（<i>r</i><sub>o</sub> = ∞），每一級以受控電流源 <span class=\"math\"><i>g</i><sub>m</sub><i>v</i><sub>gs</sub></span> 並聯汲極電阻表示：<br>1. 輸入端：<span class=\"math\"><i>v</i><sub>sig</sub></span> 串聯 <span class=\"math\"><i>R</i><sub>sig</sub> = 200 kΩ</span> 接到第一級閘極；因閘極開路（無電流流過 <span class=\"math\"><i>R</i><sub>sig</sub></span>），故 <span class=\"math\"><i>v</i><sub>gs1</sub> = <i>v</i><sub>sig</sub></span>。<br>2. 第一級輸出：<span class=\"math\"><i>g</i><sub>m1</sub><i>v</i><sub>gs1</sub></span> 並聯 <span class=\"math\"><i>R</i><sub>D1</sub> = 10 kΩ</span>，輸出電壓即為第二級閘源極電壓 <span class=\"math\"><i>v</i><sub>gs2</sub></span>。<br>3. 第二級輸出：<span class=\"math\"><i>g</i><sub>m2</sub><i>v</i><sub>gs2</sub></span> 並聯 <span class=\"math\"><i>R</i><sub>D2</sub> = 10 kΩ</span> 與負載 <span class=\"math\"><i>R</i><sub>L</sub> = 10 kΩ</span>，輸出為 <span class=\"math\"><i>v</i><sub>o</sub></span>。"
          },
          {
            "title": "步驟 2：計算兩顆 MOSFET 的轉導 <i>g</i><sub>m</sub>",
            "html": "由 MOSFET 飽和區轉導公式 <span class=\"math\"><i>g</i><sub>m</sub> = 2<i>I</i><sub>D</sub> / <i>V</i><sub>OV</sub></span>，兩顆電晶體偏壓條件相同：<span class=\"math-block\"><i>g</i><sub>m1</sub> = <i>g</i><sub>m2</sub> = <span class=\"frac\"><span>2<i>I</i><sub>D</sub></span><span><i>V</i><sub>OV</sub></span></span> = <span class=\"frac\"><span>2 × 0.3 mA</span><span>0.2 V</span></span> = <b>3 mA/V</b></span>"
          },
          {
            "title": "步驟 3：計算總電壓增益 <i>G</i><sub>v</sub>（第 (b) 題）",
            "html": "因 <span class=\"math\"><i>v</i><sub>gs1</sub> = <i>v</i><sub>sig</sub></span>，且 <span class=\"math\"><i>R</i><sub>D1</sub> = <i>R</i><sub>D2</sub> = <i>R</i><sub>L</sub> = 10 kΩ</span>，總電壓增益為兩級增益相乘：<span class=\"math-block\"><i>G</i><sub>v</sub> = <span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span><i>v</i><sub>gs2</sub></span><span><i>v</i><sub>gs1</sub></span></span> × <span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>gs2</sub></span></span> = (−<i>g</i><sub>m1</sub><i>R</i><sub>D1</sub>) × [−<i>g</i><sub>m2</sub>(<i>R</i><sub>D2</sub> ∥ <i>R</i><sub>L</sub>)]</span><span class=\"math-block\"><i>G</i><sub>v</sub> = (−3 × 10) × [−3 × (10 ∥ 10)] = (−30) × (−15) = <b>450 V/V</b></span>"
          }
        ],
        "pitfalls": [
          "<b>別被 <i>R</i><sub>sig</sub> = 200 kΩ 騙了：</b> 在 MOSFET 共源極組態（無 <i>R</i><sub>G</sub> 分壓電阻）下，閘極電流為零，因此即使 <i>R</i><sub>sig</sub> 高達 200 kΩ，也不會造成輸入分壓衰減。",
          "<b>兩次反相變同相：</b> 每一級 CS 皆為反相放大（帶負號），兩級串接後負負得正，故總增益 <i>G</i><sub>v</sub> = +450 V/V 為正值。"
        ],
        "finalAnswer": "(a) 見兩級串接小訊號等效電路（v_gs1 = v_sig）；(b) G_v = 450 V/V"
      }
    },
    {
      "id": "p6.62",
      "kind": "problem",
      "number": "6.62",
      "section": "6.3",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "共射極 CE",
        "混合 π 模型",
        "輸入輸出阻抗與訊號擺幅"
      ],
      "keywords": "6.62 BJT CE amplifier beta 100 I_C 0.5mA R_C 10k R_in R_o A_vo A_v G_v 5mV v_sig 共射極 輸入電阻 輸出電阻 增益",
      "enProblem": "A CE amplifier utilizes a BJT with <span class=\"math\">β = 100</span> biased at <span class=\"math\"><i>I</i><sub>C</sub> = 0.5 mA</span>; it has a collector resistance <span class=\"math\"><i>R</i><sub>C</sub> = 10 kΩ</span>. Find <span class=\"math\"><i>R</i><sub>in</sub></span>, <span class=\"math\"><i>R</i><sub>o</sub></span>, and <span class=\"math\"><i>A</i><sub>vo</sub></span>. If the amplifier is fed with a signal source having a resistance of 10 kΩ, and a load resistance <span class=\"math\"><i>R</i><sub>L</sub> = 10 kΩ</span> is connected to the output terminal, find the resulting overall voltage gain <span class=\"math\"><i>G</i><sub>v</sub></span>. If the peak voltage between base and emitter is to be limited to 5 mV, what <span class=\"math\"><i>v̂</i><sub>sig</sub></span> is allowed, and what output voltage signal appears across the load?",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_62_prob.webp",
          "caption": "課本原題 Problem 6.62"
        },
        {
          "src": "./assets/electronics-ch6/p6_62_prob_2.webp",
          "caption": "課本原題 Problem 6.62（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_62_prob.webp",
          "caption": "課本原題 Problem 6.62"
        },
        {
          "src": "./assets/electronics-ch6/p6_62_prob_2.webp",
          "caption": "課本原題 Problem 6.62（續 2）"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_62_sol.webp",
          "caption": "官方解答手冊 6.62"
        }
      ],
      "zhTranslation": "某共射極（CE）放大器使用一顆 <span class=\"math\"><i>β</i> = 100</span> 的 BJT，偏壓於 <span class=\"math\"><i>I</i><sub>C</sub> = 0.5 mA</span>，集極電阻 <span class=\"math\"><i>R</i><sub>C</sub> = 10 kΩ</span>。試求 <span class=\"math\"><i>R</i><sub>in</sub></span>、<span class=\"math\"><i>R</i><sub>o</sub></span> 與無載電壓增益 <span class=\"math\"><i>A</i><sub>vo</sub></span>。<br>若此放大器接上電阻為 <span class=\"math\">10 kΩ</span> 的訊號源，並在輸出端接上負載電阻 <span class=\"math\"><i>R</i><sub>L</sub> = 10 kΩ</span>，試求有載電壓增益 <span class=\"math\"><i>A</i><sub>v</sub></span> 與總電壓增益 <span class=\"math\"><i>G</i><sub>v</sub></span>。<br>若基極與射極之間的正弦波峰值電壓必須限制在 <span class=\"math\">5 mV</span> 以內，則允許的最大訊號源峰值電壓 <span class=\"math\"><i>v̂</i><sub>sig</sub></span> 為何？此時負載兩端會出現多大的輸出電壓訊號？",
      "zhHint": "先由 <i>I</i><sub>C</sub> 與 <i>β</i> 算出 BJT 小訊號參數 <i>g</i><sub>m</sub> 和 <i>r</i><sub>π</sub>，再依序求雙埠參數 <i>R</i><sub>in</sub>、<i>R</i><sub>o</sub>、<i>A</i><sub>vo</sub>，最後用輸入與輸出分壓比求 <i>A</i><sub>v</sub>、<i>G</i><sub>v</sub> 與線性最大輸入 <i>v̂</i><sub>sig</sub>。",
      "zhGuide": {
        "concept": "基本 CE 放大器（無射極電阻、忽略 <i>r</i><sub>o</sub>）的輸入電阻為 <i>r</i><sub>π</sub>、輸出電阻為 <i>R</i><sub>C</sub>；接入 <i>R</i><sub>sig</sub> 與 <i>R</i><sub>L</sub> 後須分別考慮輸入分壓與輸出分壓。",
        "steps": [
          {
            "title": "步驟 1：求小訊號參數與雙埠特徵參數 <i>R</i><sub>in</sub>、<i>R</i><sub>o</sub>、<i>A</i><sub>vo</sub>",
            "html": "取室溫熱電壓 <span class=\"math\"><i>V</i><sub>T</sub> = 25 mV = 0.025 V</span>：<span class=\"math-block\"><i>g</i><sub>m</sub> = <span class=\"frac\"><span><i>I</i><sub>C</sub></span><span><i>V</i><sub>T</sub></span></span> = <span class=\"frac\"><span>0.5 mA</span><span>0.025 V</span></span> = <b>20 mA/V</b></span><span class=\"math-block\"><i>r</i><sub>π</sub> = <span class=\"frac\"><span><i>β</i></span><span><i>g</i><sub>m</sub></span></span> = <span class=\"frac\"><span>100</span><span>20 mA/V</span></span> = <b>5 kΩ</b></span>因此 CE 放大器的開路／空載特徵參數為：<span class=\"math-block\"><i>R</i><sub>in</sub> = <i>r</i><sub>π</sub> = <b>5 kΩ</b> &emsp;，&emsp; <i>R</i><sub>o</sub> = <i>R</i><sub>C</sub> = <b>10 kΩ</b></span><span class=\"math-block\"><i>A</i><sub>vo</sub> = −<i>g</i><sub>m</sub><i>R</i><sub>C</sub> = −20 × 10 = <b>−200 V/V</b></span>"
          },
          {
            "title": "步驟 2：求接入 <i>R</i><sub>sig</sub> 與 <i>R</i><sub>L</sub> 後的 <i>A</i><sub>v</sub> 與 <i>G</i><sub>v</sub>",
            "html": "考慮輸出端 <span class=\"math\"><i>R</i><sub>L</sub> = 10 kΩ</span> 與 <span class=\"math\"><i>R</i><sub>o</sub> = 10 kΩ</span> 分壓，得有載電壓增益 <span class=\"math\"><i>A</i><sub>v</sub></span>：<span class=\"math-block\"><i>A</i><sub>v</sub> = <i>A</i><sub>vo</sub> <span class=\"frac\"><span><i>R</i><sub>L</sub></span><span><i>R</i><sub>L</sub> + <i>R</i><sub>o</sub></span></span> = −200 × <span class=\"frac\"><span>10</span><span>10 + 10</span></span> = <b>−100 V/V</b></span>再考慮輸入端 <span class=\"math\"><i>R</i><sub>in</sub> = 5 kΩ</span> 與 <span class=\"math\"><i>R</i><sub>sig</sub> = 10 kΩ</span> 分壓，得總電壓增益 <span class=\"math\"><i>G</i><sub>v</sub></span>：<span class=\"math-block\"><i>G</i><sub>v</sub> = <span class=\"frac\"><span><i>R</i><sub>in</sub></span><span><i>R</i><sub>in</sub> + <i>R</i><sub>sig</sub></span></span> <i>A</i><sub>v</sub> = <span class=\"frac\"><span>5</span><span>5 + 10</span></span> × (−100) = <b>−33.3 V/V</b></span>"
          },
          {
            "title": "步驟 3：計算允許的 <i>v̂</i><sub>sig</sub> 與負載輸出峰值 <i>v̂</i><sub>o</sub>",
            "html": "當基射極峰值電壓限制在 <span class=\"math\"><i>v̂</i><sub>π</sub> = 5 mV</span> 時，由輸入分壓關係反推 <span class=\"math\"><i>v̂</i><sub>sig</sub></span>：<span class=\"math-block\"><i>v̂</i><sub>π</sub> = <i>v̂</i><sub>sig</sub> × <span class=\"frac\"><span><i>R</i><sub>in</sub></span><span><i>R</i><sub>in</sub> + <i>R</i><sub>sig</sub></span></span> = <i>v̂</i><sub>sig</sub> × <span class=\"frac\"><span>5</span><span>5 + 10</span></span> &rArr; <i>v̂</i><sub>sig</sub> = <b>15 mV</b></span>對應的負載輸出正弦波峰值振幅為：<span class=\"math-block\"><i>v̂</i><sub>o</sub> = |<i>G</i><sub>v</sub>| <i>v̂</i><sub>sig</sub> = 33.3 × 15 mV = <b>500 mV = 0.5 V</b></span>"
          }
        ],
        "pitfalls": [
          "<b>區分 <i>A</i><sub>vo</sub>、<i>A</i><sub>v</sub> 與 <i>G</i><sub>v</sub>：</b> <i>A</i><sub>vo</sub> 不含 <i>R</i><sub>sig</sub> 與 <i>R</i><sub>L</sub>；<i>A</i><sub>v</sub> = <i>v</i><sub>o</sub>/<i>v</i><sub>i</sub> 只含輸出負載 <i>R</i><sub>L</sub>；<i>G</i><sub>v</sub> = <i>v</i><sub>o</sub>/<i>v</i><sub>sig</sub> 同時包含輸入分壓與輸出負載。",
          "<b>輸出振幅與反相：</b> 題目問「輸出電壓訊號大小（峰值）」，解答寫作 <i>v̂</i><sub>o</sub> = 500 mV = 0.5 V（實際波形與 <i>v</i><sub>sig</sub> 反相 180°）。"
        ],
        "finalAnswer": "R_in = 5 kΩ, R_o = 10 kΩ, A_vo = −200 V/V; A_v = −100 V/V, G_v = −33.3 V/V; v̂_sig = 15 mV, v̂_o = 0.5 V (500 mV)"
      }
    },
    {
      "id": "p6.63",
      "kind": "problem",
      "number": "6.63",
      "section": "6.3",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "共源極 CS",
        "源極退化電阻 R_s",
        "增益設計"
      ],
      "keywords": "6.63 MOSFET CS amplifier source degeneration R_s 200 ohm -10 V/V -20 V/V -16 V/V g_m R_D 共源極 源極電阻 退化",
      "enProblem": "The overall voltage gain of a CS amplifier with a resistance <span class=\"math\"><i>R</i><sub>s</sub> = 200 Ω</span> in the source lead is measured and found to be −10 V/V. When <span class=\"math\"><i>R</i><sub>s</sub></span> is shorted, but the circuit operation remains linear, the gain doubles. What must <span class=\"math\"><i>g</i><sub>m</sub></span> and <span class=\"math\"><i>R</i><sub>D</sub></span> be? What value of <span class=\"math\"><i>R</i><sub>s</sub></span> is needed to obtain an overall voltage gain of −16 V/V?",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_63_prob.webp",
          "caption": "課本原題 Problem 6.63"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_63_prob.webp",
          "caption": "課本原題 Problem 6.63"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_63_sol.webp",
          "caption": "官方解答手冊 6.63"
        }
      ],
      "zhTranslation": "某個在源極端接有電阻 <span class=\"math\"><i>R</i><sub>s</sub> = 200 Ω</span> 的共源極（CS）放大器，測得其總電壓增益為 <span class=\"math\">−10 V/V</span>。當將 <span class=\"math\"><i>R</i><sub>s</sub></span> 短路且電路仍維持線性操作時，增益變為兩倍（<span class=\"math\">−20 V/V</span>）。<br>試求 MOSFET 的 <span class=\"math\"><i>g</i><sub>m</sub></span> 與汲極電阻 <span class=\"math\"><i>R</i><sub>D</sub></span> 各為何？若要獲得 <span class=\"math\">−16 V/V</span> 的總電壓增益，則需使用多大的 <span class=\"math\"><i>R</i><sub>s</sub></span>？",
      "zhHint": "加入源極退化電阻 <i>R</i><sub>s</sub> 會使 CS 放大器的增益縮小 (1 + <i>g</i><sub>m</sub><i>R</i><sub>s</sub>) 倍，由增益倍數變化即可直接解出 <i>g</i><sub>m</sub>。",
      "zhGuide": {
        "concept": "在 CS 放大器源極串接電阻 <i>R</i><sub>s</sub>（未旁路）時，電壓增益為 <i>G</i><sub>v</sub> = −<i>g</i><sub>m</sub><i>R</i><sub>D</sub> / (1 + <i>g</i><sub>m</sub><i>R</i><sub>s</sub>)，退化因子 (1 + <i>g</i><sub>m</sub><i>R</i><sub>s</sub>) 控制增益衰減比例。",
        "steps": [
          {
            "title": "步驟 1：由增益減半關係求出 <i>g</i><sub>m</sub>",
            "html": "加入 <span class=\"math\"><i>R</i><sub>s</sub> = 200 Ω = 0.2 kΩ</span> 後增益縮小為原來的一半，故退化因子必為 2：<span class=\"math-block\">1 + <i>g</i><sub>m</sub><i>R</i><sub>s</sub> = 2 &rArr; <i>g</i><sub>m</sub> = <span class=\"frac\"><span>1</span><span><i>R</i><sub>s</sub></span></span> = <span class=\"frac\"><span>1</span><span>0.2 kΩ</span></span> = <b>5 mA/V</b></span>"
          },
          {
            "title": "步驟 2：由無 <i>R</i><sub>s</sub> 時的增益求 <i>R</i><sub>D</sub>",
            "html": "將 <span class=\"math\"><i>R</i><sub>s</sub></span> 短路後增益加倍，即 <span class=\"math\"><i>G</i><sub>v</sub> = −20 V/V</span>，代入基本 CS 增益公式：<span class=\"math-block\">−<i>g</i><sub>m</sub><i>R</i><sub>D</sub> = −20 &rArr; <i>R</i><sub>D</sub> = <span class=\"frac\"><span>20</span><span>5 mA/V</span></span> = <b>4 kΩ</b></span>"
          },
          {
            "title": "步驟 3：計算目標增益 −16 V/V 所需的 <i>R</i><sub>s</sub>",
            "html": "令帶有源極電阻的增益等於 <span class=\"math\">−16 V/V</span>（單位取 kΩ 與 mA/V）：<span class=\"math-block\">16 = <span class=\"frac\"><span>20</span><span>1 + <i>g</i><sub>m</sub><i>R</i><sub>s</sub></span></span> = <span class=\"frac\"><span>20</span><span>1 + 5<i>R</i><sub>s</sub></span></span></span><span class=\"math-block\">1 + 5<i>R</i><sub>s</sub> = 1.25 &rArr; 5<i>R</i><sub>s</sub> = 0.25 &rArr; <i>R</i><sub>s</sub> = 0.05 kΩ = <b>50 Ω</b></span>"
          }
        ],
        "pitfalls": [
          "<b>注意單位一致性：</b> 若 <i>g</i><sub>m</sub> 使用 <code>mA/V</code>，則電阻 <i>R</i><sub>s</sub>、<i>R</i><sub>D</sub> 必須使用 <code>kΩ</code>，最後再換回 <code>Ω</code>（0.05 kΩ = 50 Ω）。"
        ],
        "finalAnswer": "g_m = 5 mA/V, R_D = 4 kΩ, R_s = 50 Ω"
      }
    },
    {
      "id": "p6.64",
      "kind": "problem",
      "number": "6.64",
      "section": "6.3",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "共射極 CE",
        "射極退化電阻 R_e",
        "輸入阻抗提升與增益"
      ],
      "keywords": "6.64 BJT CE amplifier emitter degeneration R_e 200 ohm beta 100 I_C 0.5mA R_C 15k R_L 15k R_in A_vo A_v G_v v_sig 共射極 射極電阻",
      "enProblem": "A CE amplifier uses a BJT with <span class=\"math\">β = 100</span> biased at <span class=\"math\"><i>I</i><sub>C</sub> = 0.5 mA</span> and has a collector resistance <span class=\"math\"><i>R</i><sub>C</sub> = 15 kΩ</span> and a resistance <span class=\"math\"><i>R</i><sub>e</sub> = 200 Ω</span> connected in the emitter. Find <span class=\"math\"><i>R</i><sub>in</sub></span>, <span class=\"math\"><i>A</i><sub>vo</sub></span>, and <span class=\"math\"><i>R</i><sub>o</sub></span>. If the amplifier is fed with a signal source having a resistance of 10 kΩ, and a load resistance <span class=\"math\"><i>R</i><sub>L</sub> = 15 kΩ</span> is connected to the output terminal, find the resulting <span class=\"math\"><i>A</i><sub>v</sub></span> and <span class=\"math\"><i>G</i><sub>v</sub></span>. If the peak voltage of the sine wave appearing between base and emitter is to be limited to 5 mV, what <span class=\"math\"><i>v̂</i><sub>sig</sub></span> is allowed, and what output voltage signal appears across the load?",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_64_prob.webp",
          "caption": "課本原題 Problem 6.64"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_64_prob.webp",
          "caption": "課本原題 Problem 6.64"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_64_sol.webp",
          "caption": "官方解答手冊 6.64"
        },
        {
          "src": "./assets/electronics-ch6/p6_64_sol_2.webp",
          "caption": "官方解答手冊 6.64（續 2）"
        }
      ],
      "zhTranslation": "某共射極（CE）放大器使用 <span class=\"math\"><i>β</i> = 100</span> 的 BJT，偏壓於 <span class=\"math\"><i>I</i><sub>C</sub> = 0.5 mA</span>，集極電阻 <span class=\"math\"><i>R</i><sub>C</sub> = 15 kΩ</span>，並在射極接有一顆電阻 <span class=\"math\"><i>R</i><sub>e</sub> = 200 Ω</span>。試求 <span class=\"math\"><i>R</i><sub>in</sub></span>、<span class=\"math\"><i>A</i><sub>vo</sub></span> 與 <span class=\"math\"><i>R</i><sub>o</sub></span>。<br>若放大器由電阻為 <span class=\"math\">10 kΩ</span> 的訊號源推動，且輸出端接上負載電阻 <span class=\"math\"><i>R</i><sub>L</sub> = 15 kΩ</span>，試求 <span class=\"math\"><i>A</i><sub>v</sub></span> 與 <span class=\"math\"><i>G</i><sub>v</sub></span>。<br>若基極與射極間之正弦波峰值電壓須限制在 <span class=\"math\">5 mV</span> 以內，則允許的最大 <span class=\"math\"><i>v̂</i><sub>sig</sub></span> 為何？此時負載兩端出現的輸出電壓訊號多大？",
      "zhHint": "射極加入 <i>R</i><sub>e</sub> 後改用 T 模型最直覺：<i>R</i><sub>in</sub> = (<i>β</i> + 1)(<i>r</i><sub>e</sub> + <i>R</i><sub>e</sub>)，<i>A</i><sub>vo</sub> = −<i>αR</i><sub>C</sub> / (<i>r</i><sub>e</sub> + <i>R</i><sub>e</sub>)，且 <i>v̂</i><sub>b</sub> 與 <i>v̂</i><sub>π</sub> 之間按 <i>r</i><sub>e</sub> + <i>R</i><sub>e</sub> 與 <i>r</i><sub>e</sub> 成比例分壓。",
      "zhGuide": {
        "concept": "在射極加入電阻 <i>R</i><sub>e</sub> 會將輸入電阻放大至 (<i>β</i> + 1)(<i>r</i><sub>e</sub> + <i>R</i><sub>e</sub>)，同時分擔了訊號電壓（<i>v</i><sub>b</sub> 只有 <i>r</i><sub>e</sub>/(<i>r</i><sub>e</sub> + <i>R</i><sub>e</sub>) 落在 <i>v</i><sub>be</sub> 上），大幅提高線性輸入範圍。",
        "steps": [
          {
            "title": "步驟 1：求 T 模型參數與 <i>R</i><sub>in</sub>、<i>A</i><sub>vo</sub>、<i>R</i><sub>o</sub>",
            "html": "由 <span class=\"math\"><i>I</i><sub>C</sub> = 0.5 mA</span> 與 <span class=\"math\"><i>V</i><sub>T</sub> = 25 mV</span>：<span class=\"math-block\"><i>g</i><sub>m</sub> = <span class=\"frac\"><span><i>I</i><sub>C</sub></span><span><i>V</i><sub>T</sub></span></span> = <span class=\"frac\"><span>0.5</span><span>0.025</span></span> = 20 mA/V &emsp;，&emsp; <i>r</i><sub>e</sub> &sime; <span class=\"frac\"><span>1</span><span><i>g</i><sub>m</sub></span></span> = 50 Ω</span>依含有射極電阻的 CE 公式計算（<span class=\"math\"><i>α</i> = <i>β</i>/(<i>β</i> + 1) &sime; 0.99</span>）：<span class=\"math-block\"><i>R</i><sub>in</sub> = (<i>β</i> + 1)(<i>r</i><sub>e</sub> + <i>R</i><sub>e</sub>) = 101(50 + 200) = <b>25.25 kΩ</b></span><span class=\"math-block\"><i>A</i><sub>vo</sub> = −<span class=\"frac\"><span><i>αR</i><sub>C</sub></span><span><i>r</i><sub>e</sub> + <i>R</i><sub>e</sub></span></span> = −<span class=\"frac\"><span>0.99 × 15</span><span>0.25</span></span> &sime; <b>−60 V/V</b> &emsp;，&emsp; <i>R</i><sub>o</sub> = <i>R</i><sub>C</sub> = <b>15 kΩ</b></span>"
          },
          {
            "title": "步驟 2：計算有載增益 <i>A</i><sub>v</sub> 與總增益 <i>G</i><sub>v</sub>",
            "html": "接入 <span class=\"math\"><i>R</i><sub>L</sub> = 15 kΩ</span> 與 <span class=\"math\"><i>R</i><sub>sig</sub> = 10 kΩ</span> 後：<span class=\"math-block\"><i>A</i><sub>v</sub> = <i>A</i><sub>vo</sub> <span class=\"frac\"><span><i>R</i><sub>L</sub></span><span><i>R</i><sub>L</sub> + <i>R</i><sub>o</sub></span></span> = −60 × <span class=\"frac\"><span>15</span><span>15 + 15</span></span> = <b>−30 V/V</b></span><span class=\"math-block\"><i>G</i><sub>v</sub> = <span class=\"frac\"><span><i>R</i><sub>in</sub></span><span><i>R</i><sub>in</sub> + <i>R</i><sub>sig</sub></span></span> × <i>A</i><sub>v</sub> = <span class=\"frac\"><span>25.25</span><span>25.25 + 10</span></span> × (−30) = <b>−21.5 V/V</b></span>"
          },
          {
            "title": "步驟 3：求最大允許輸入 <i>v̂</i><sub>sig</sub> 與輸出振幅 <i>v̂</i><sub>o</sub>",
            "html": "因射極串聯了 <span class=\"math\"><i>R</i><sub>e</sub></span>，基極電壓 <span class=\"math\"><i>v̂</i><sub>b</sub></span> 只有部分跨在 <i>r</i><sub>e</sub>（即 <i>v</i><sub>π</sub>）上：<span class=\"math-block\"><i>v̂</i><sub>π</sub> = 5 mV &rArr; <i>v̂</i><sub>b</sub> = <i>v̂</i><sub>π</sub> <span class=\"frac\"><span><i>r</i><sub>e</sub> + <i>R</i><sub>e</sub></span><span><i>r</i><sub>e</sub></span></span> = 5 × <span class=\"frac\"><span>50 + 200</span><span>50</span></span> = <b>25 mV</b></span>再透過輸入分壓反推訊號源峰值 <span class=\"math\"><i>v̂</i><sub>sig</sub></span> 與負載輸出峰值 <span class=\"math\"><i>v̂</i><sub>o</sub></span>：<span class=\"math-block\"><i>v̂</i><sub>sig</sub> = <i>v̂</i><sub>b</sub> <span class=\"frac\"><span><i>R</i><sub>sig</sub> + <i>R</i><sub>in</sub></span><span><i>R</i><sub>in</sub></span></span> = 25 × <span class=\"frac\"><span>10 + 25.25</span><span>25.25</span></span> &sime; <b>35 mV</b></span><span class=\"math-block\"><i>v̂</i><sub>o</sub> = <i>v̂</i><sub>sig</sub> × |<i>G</i><sub>v</sub>| = 35 mV × 21.5 &sime; <b>753 mV</b></span>"
          }
        ],
        "pitfalls": [
          "<b>對比 Problem 6.62 與 6.64：</b> 加上 200 Ω 射極電阻後，<i>R</i><sub>in</sub> 由 5 kΩ 暴增至 25.25 kΩ，允許的 <i>v̂</i><sub>sig</sub> 也從 15 mV 提升到 35 mV，且輸出擺幅反而比無 <i>R</i><sub>e</sub> 時更大（753 mV vs 500 mV）。",
          "<b>解答近似值說明：</b> 解答手冊在計算 <i>A</i><sub>vo</sub> 時取 0.99 × 15 / 0.25 ≃ 60 V/V（精確值為 −59.4 V/V），並以此續算得到 <i>G</i><sub>v</sub> = −21.5 V/V 與 <i>v̂</i><sub>o</sub> ≃ 753 mV。"
        ],
        "finalAnswer": "R_in = 25.25 kΩ, A_vo ≃ −60 V/V, R_o = 15 kΩ; A_v = −30 V/V, G_v = −21.5 V/V; v̂_sig = 35 mV, v̂_o ≃ 753 mV"
      }
    },
    {
      "id": "p6.65",
      "kind": "problem",
      "number": "6.65",
      "section": "6.3",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "共閘極 CG",
        "輸入電阻 1/g_m",
        "過驅動電壓 V_OV"
      ],
      "keywords": "6.65 MOSFET CG amplifier R_sig 100 ohm 12 V/V 10 V/V g_m I_D 0.25mA V_OV 0.2V 共閘極 輸入電阻 過驅動電壓",
      "enProblem": "A CG amplifier when fed with a signal source having <span class=\"math\"><i>R</i><sub>sig</sub> = 100 Ω</span> is found to have an overall voltage gain of 12 V/V. When a 100-Ω resistance is added in series with the signal generator, the overall voltage gain decreases to 10 V/V. What must <span class=\"math\"><i>g</i><sub>m</sub></span> of the MOSFET be? If the MOSFET is biased at <span class=\"math\"><i>I</i><sub>D</sub> = 0.25 mA</span>, at what overdrive voltage must it operate?",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_65_prob.webp",
          "caption": "課本原題 Problem 6.65"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_65_prob.webp",
          "caption": "課本原題 Problem 6.65"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_65_sol.webp",
          "caption": "官方解答手冊 6.65"
        }
      ],
      "zhTranslation": "某共閘極（CG）放大器在以內阻 <span class=\"math\"><i>R</i><sub>sig</sub> = 100 Ω</span> 的訊號源推動時，測得總電壓增益為 <span class=\"math\">12 V/V</span>。若在訊號產生器串聯加入一顆 <span class=\"math\">100 Ω</span> 的電阻，總電壓增益下降至 <span class=\"math\">10 V/V</span>。<br>試求該 MOSFET 的轉導 <span class=\"math\"><i>g</i><sub>m</sub></span> 必須為何？若此 MOSFET 偏壓於 <span class=\"math\"><i>I</i><sub>D</sub> = 0.25 mA</span>，則它必須操作在多大的過驅動電壓 <span class=\"math\"><i>V</i><sub>OV</sub></span>？",
      "zhHint": "CG 放大器從源極看進去的輸入電阻為 <i>R</i><sub>in</sub> = 1/<i>g</i><sub>m</sub>，因此兩次總增益的比值完全取決於輸入分壓比 <i>R</i><sub>in</sub> / (<i>R</i><sub>in</sub> + <i>R</i><sub>sig</sub>)。",
      "zhGuide": {
        "concept": "共閘極（CG）放大器的低輸入電阻 <i>R</i><sub>in</sub> = 1/<i>g</i><sub>m</sub> 會與 <i>R</i><sub>sig</sub> 分壓；當僅改變 <i>R</i><sub>sig</sub> 時，有載增益 <i>A</i><sub>v</sub> 與輸出分壓都不變，故兩次總增益之比即為輸入分壓之比。",
        "steps": [
          {
            "title": "步驟 1：利用輸入分壓比變化求解 <i>g</i><sub>m</sub>",
            "html": "CG 組態的輸入電阻為 <span class=\"math\"><i>R</i><sub>in</sub> = 1/<i>g</i><sub>m</sub></span>。在 <span class=\"math\">100 Ω</span> 的 <span class=\"math\"><i>R</i><sub>sig</sub></span> 上再串聯 <span class=\"math\">100 Ω</span> 後，總訊號源電阻變為 <span class=\"math\">200 Ω</span>，輸入分壓比由 <span class=\"math\">(1/<i>g</i><sub>m</sub>) / [(1/<i>g</i><sub>m</sub>) + 100]</span> 變為 <span class=\"math\">(1/<i>g</i><sub>m</sub>) / [(1/<i>g</i><sub>m</sub>) + 200]</span>。<br>由於總增益由 <span class=\"math\">12</span> 降至 <span class=\"math\">10</span>，兩者比值滿足：<span class=\"math-block\"><span class=\"frac\"><span>12</span><span>10</span></span> = <span class=\"frac\"><span>(1/<i>g</i><sub>m</sub>) + 200</span><span>(1/<i>g</i><sub>m</sub>) + 100</span></span> &rArr; 1.2<span class=\"big\">(</span><span class=\"frac\"><span>1</span><span><i>g</i><sub>m</sub></span></span> + 100<span class=\"big\">)</span> = <span class=\"frac\"><span>1</span><span><i>g</i><sub>m</sub></span></span> + 200</span><span class=\"math-block\">0.2 × <span class=\"frac\"><span>1</span><span><i>g</i><sub>m</sub></span></span> = 80 &rArr; <i>g</i><sub>m</sub> = <span class=\"frac\"><span>0.2</span><span>80</span></span> A/V = <b>2.5 mA/V</b></span>"
          },
          {
            "title": "步驟 2：計算操作過驅動電壓 <i>V</i><sub>OV</sub>",
            "html": "已知偏壓電流 <span class=\"math\"><i>I</i><sub>D</sub> = 0.25 mA</span>，利用 <span class=\"math\"><i>g</i><sub>m</sub> = 2<i>I</i><sub>D</sub> / <i>V</i><sub>OV</sub></span>：<span class=\"math-block\">2.5 mA/V = <span class=\"frac\"><span>2<i>I</i><sub>D</sub></span><span><i>V</i><sub>OV</sub></span></span> = <span class=\"frac\"><span>2 × 0.25 mA</span><span><i>V</i><sub>OV</sub></span></span> &rArr; <i>V</i><sub>OV</sub> = <b>0.2 V</b></span>"
          }
        ],
        "pitfalls": [
          "<b>別把 1/<i>g</i><sub>m</sub> 的單位搞混：</b> 若方程式中的電阻 100 與 200 使用 <code>Ω</code>，解出的 <i>g</i><sub>m</sub> 單位是 <code>A/V</code>（0.0025 A/V = 2.5 mA/V）；若使用 <code>kΩ</code>（0.1 與 0.2），解出即直接為 <code>mA/V</code>。"
        ],
        "finalAnswer": "g_m = 2.5 mA/V, V_OV = 0.2 V"
      }
    },
    {
      "id": "p6.66",
      "kind": "problem",
      "number": "6.66",
      "section": "6.3",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "共基極 CB",
        "電流源輸入",
        "電流緩衝器"
      ],
      "keywords": "6.66 BJT CB common base current source i_sig R_sig r_e alpha v_o R_C 共基極 電流輸入 轉阻放大",
      "enProblem": "For the circuit in Fig. P6.66, let <span class=\"math\"><i>R</i><sub>sig</sub> ≫ <i>r</i><sub>e</sub></span> and <span class=\"math\">α ≃ 1</span>. Find <span class=\"math\"><i>v</i><sub>o</sub></span>.",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_66.webp",
          "caption": "原題電路圖 Figure P6.66"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_66_prob.webp",
          "caption": "課本原題 Problem 6.66"
        },
        {
          "src": "./assets/electronics-ch6/p6_66_prob_2.webp",
          "caption": "課本原題 Problem 6.66（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_66_prob.webp",
          "caption": "課本原題 Problem 6.66"
        },
        {
          "src": "./assets/electronics-ch6/p6_66_prob_2.webp",
          "caption": "課本原題 Problem 6.66（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_66.webp",
          "caption": "原題電路圖 Figure P6.66"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_66_sol.webp",
          "caption": "官方解答手冊 6.66"
        }
      ],
      "zhTranslation": "在圖 P6.66 所示的電路中，設 <span class=\"math\"><i>R</i><sub>sig</sub> ≫ <i>r</i><sub>e</sub></span> 且 <span class=\"math\"><i>α</i> &sime; 1</span>。試求輸出電壓 <span class=\"math\"><i>v</i><sub>o</sub></span>。",
      "zhHint": "CB 放大器從射極看進去的輸入電阻極小（等於 <i>r</i><sub>e</sub>），與並聯的 <i>R</i><sub>sig</sub> 進行電流分流時，幾乎所有訊號電流 <i>i</i><sub>sig</sub> 都會流入射極。",
      "zhGuide": {
        "concept": "共基極（CB）組態是優良的電流緩衝器（Current Buffer）：極低的輸入電阻 <i>r</i><sub>e</sub> 能幾乎無損地接收來自電流源的訊號電流，並以接近 1 的電流增益傳送至高輸出阻抗的集極端。",
        "steps": [
          {
            "title": "步驟 1：求流入射極的訊號電流 <i>i</i><sub>e</sub>",
            "html": "如圖 P6.66 所示，訊號電流源 <span class=\"math\"><i>i</i><sub>sig</sub></span> 並聯 <span class=\"math\"><i>R</i><sub>sig</sub></span> 後接至 NPN 電晶體的射極。因射極輸入電阻為 <span class=\"math\"><i>r</i><sub>e</sub></span>，且題設 <span class=\"math\"><i>R</i><sub>sig</sub> ≫ <i>r</i><sub>e</sub></span>，依分流定理可知幾乎全部的 <span class=\"math\"><i>i</i><sub>sig</sub></span> 皆流入電晶體射極：<span class=\"math-block\"><i>i</i><sub>e</sub> = <i>i</i><sub>sig</sub> × <span class=\"frac\"><span><i>R</i><sub>sig</sub></span><span><i>R</i><sub>sig</sub> + <i>r</i><sub>e</sub></span></span> &sime; <b><i>i</i><sub>sig</sub></b></span>"
          },
          {
            "title": "步驟 2：求集極電流與輸出電壓 <i>v</i><sub>o</sub>",
            "html": "電流經電晶體傳送至集極端（由集極流出經 <span class=\"math\"><i>R</i><sub>C</sub></span> 入地，與圖中 <span class=\"math\"><i>i</i><sub>sig</sub></span> 推入方向一致），因 <span class=\"math\"><i>α</i> &sime; 1</span>：<span class=\"math-block\"><i>i</i><sub>c</sub> = <i>αi</i><sub>e</sub> &sime; <i>i</i><sub>sig</sub></span>故跨於集極電阻 <span class=\"math\"><i>R</i><sub>C</sub></span> 上的輸出電壓（上正下負）為：<span class=\"math-block\"><i>v</i><sub>o</sub> = <i>i</i><sub>c</sub><i>R</i><sub>C</sub> = <b><i>i</i><sub>sig</sub><i>R</i><sub>C</sub></b></span>"
          }
        ],
        "pitfalls": [
          "<b>正負號別寫反：</b> 電流源 <i>i</i><sub>sig</sub> 向上推入 NPN 的射極，會使總射極電流減少（相當於小訊號電流由集極流出並往下流過 <i>R</i><sub>C</sub>），因此在 <i>R</i><sub>C</sub> 上端產生正的電壓 <i>v</i><sub>o</sub> = +<i>i</i><sub>sig</sub><i>R</i><sub>C</sub>。"
        ],
        "finalAnswer": "v_o = i_sig R_C"
      }
    },
    {
      "id": "p6.67",
      "kind": "problem",
      "number": "6.67",
      "section": "6.3",
      "ready": true,
      "essential": true,
      "design": true,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "源極隨耦器 Source Follower",
        "T 模型分壓",
        "線性訊號擺幅設計"
      ],
      "keywords": "6.67 MOSFET source follower 0.5V peak 2k load v_gs 50mV k_n 5 mA/V^2 I_D max min current v_sig 源極隨耦器 共汲極",
      "enProblem": "A source follower is required to deliver a 0.5-V peak sinusoid to a 2-kΩ load. If the peak amplitude of <span class=\"math\"><i>v</i><sub>gs</sub></span> is to be limited to 50 mV, and the MOSFET transconductance [text cropped in the supplied image] which the MOSFET can be biased? At this bias current, what are the maximum and minimum currents that the MOSFET will be conducting (at the positive and negative peaks of the output sine wave)? What must the peak amplitude of <span class=\"math\"><i>v</i><sub>sig</sub></span> be?",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_67_prob.webp",
          "caption": "課本原題 Problem 6.67"
        },
        {
          "src": "./assets/electronics-ch6/p6_67_prob_2.webp",
          "caption": "課本原題 Problem 6.67（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_67_prob.webp",
          "caption": "課本原題 Problem 6.67"
        },
        {
          "src": "./assets/electronics-ch6/p6_67_prob_2.webp",
          "caption": "課本原題 Problem 6.67（續 2）"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_67_sol.webp",
          "caption": "官方解答手冊 6.67"
        }
      ],
      "zhTranslation": "設計一個源極隨耦器（Source Follower），要求能將峰值為 <span class=\"math\">0.5 V</span> 的正弦波訊號傳送至 <span class=\"math\">2 kΩ</span> 的負載電阻。若閘源極小訊號電壓 <span class=\"math\"><i>v</i><sub>gs</sub></span> 的峰值振幅必須限制在 <span class=\"math\">50 mV</span> 以內，且 MOSFET 的轉導參數 <span class=\"math\"><i>k</i><sub>n</sub> = 5 mA/V<sup>2</sup></span>，試求：<br>(1) 此 MOSFET 可偏壓的最低直流電流 <span class=\"math\"><i>I</i><sub>D</sub></span> 為何？<br>(2) 在此偏壓電流下，於輸出正弦波的正峰值與負峰值時，MOSFET 各自導通的最大與最小電流為何？<br>(3) 訊號源 <span class=\"math\"><i>v</i><sub>sig</sub></span> 的峰值振幅必須為何？",
      "zhHint": "利用 MOSFET 的 T 模型，源極隨耦器可視為電阻 1/<i>g</i><sub>m</sub> 與 <i>R</i><sub>L</sub> 串聯分壓；由 <i>v̂</i><sub>gs</sub> 與 <i>v̂</i><sub>o</sub> 的比值即可直接定出 1/<i>g</i><sub>m</sub>。",
      "zhGuide": {
        "concept": "源極隨耦器（共汲極 CD 組態）可用 T 模型化簡為由閘極輸入、經電阻 1/<i>g</i><sub>m</sub> 推動負載 <i>R</i><sub>L</sub> 的分壓器，因此限制 <i>v̂</i><sub>gs</sub> 等價於限制 1/<i>g</i><sub>m</sub> 相對於 <i>R</i><sub>L</sub> 的大小，進而決定最小偏壓電流 <i>I</i><sub>D</sub>。",
        "steps": [
          {
            "title": "步驟 1：由 T 模型分壓關係求所需 <i>g</i><sub>m</sub> 與最低偏壓 <i>I</i><sub>D</sub>",
            "html": "在源極隨耦器的 T 模型中，流經 <span class=\"math\">1/<i>g</i><sub>m</sub></span> 與負載 <span class=\"math\"><i>R</i><sub>L</sub> = 2 kΩ</span> 的小訊號電流相同，故電壓比等於電阻比：<span class=\"math-block\"><span class=\"frac\"><span>1/<i>g</i><sub>m</sub></span><span><i>R</i><sub>L</sub></span></span> = <span class=\"frac\"><span><i>v̂</i><sub>gs</sub></span><span><i>v̂</i><sub>o</sub></span></span> = <span class=\"frac\"><span>50 mV</span><span>0.5 V</span></span> = 0.1 &rArr; <span class=\"frac\"><span>1</span><span><i>g</i><sub>m</sub></span></span> = 0.1 × 2 kΩ = 0.2 kΩ &rArr; <i>g</i><sub>m</sub> = <b>5 mA/V</b></span>由 <span class=\"math\"><i>g</i><sub>m</sub> = √(2<i>k</i><sub>n</sub><i>I</i><sub>D</sub>)</span> 求解最低直流偏壓電流 <span class=\"math\"><i>I</i><sub>D</sub></span>：<span class=\"math-block\">5 = √(2 × 5 × <i>I</i><sub>D</sub>) &rArr; 25 = 10<i>I</i><sub>D</sub> &rArr; <i>I</i><sub>D</sub> = <b>2.5 mA</b></span>"
          },
          {
            "title": "步驟 2：求正負峰值時的最大與最小汲極電流",
            "html": "在輸出正弦波峰值（<span class=\"math\"><i>v̂</i><sub>o</sub> = 0.5 V</span>）時，流入負載的交流峰值電流為：<span class=\"math-block\"><i>i</i><sub>d</sub> = <span class=\"frac\"><span>0.5 V</span><span>2 kΩ</span></span> = 0.25 mA</span>疊加直流偏壓電流 <span class=\"math\"><i>I</i><sub>D</sub> = 2.5 mA</span>，得導通電流的極值：<span class=\"math-block\"><i>i</i><sub>Dmax</sub> = <i>I</i><sub>D</sub> + 0.25 = <b>2.75 mA</b> &emsp;，&emsp; <i>i</i><sub>Dmin</sub> = <i>I</i><sub>D</sub> − 0.25 = <b>2.25 mA</b></span>"
          },
          {
            "title": "步驟 3：求訊號源峰值振幅 <i>v̂</i><sub>sig</sub>",
            "html": "由於 MOSFET 閘極開路（沒有電流流過 <span class=\"math\"><i>R</i><sub>sig</sub></span>），訊號源電壓全部加在閘極端，等於 <span class=\"math\"><i>v</i><sub>gs</sub> + <i>v</i><sub>o</sub></span>：<span class=\"math-block\"><i>v̂</i><sub>sig</sub> = <i>v̂</i><sub>gs</sub> + <i>v̂</i><sub>o</sub> = 0.05 V + 0.5 V = <b>0.55 V</b></span>"
          }
        ],
        "pitfalls": [
          "<b>為何題目要求「最低」偏壓電流 <i>I</i><sub>D</sub>？</b> 因為 <i>v̂</i><sub>gs</sub> ≤ 50 mV 要求 1/<i>g</i><sub>m</sub> ≤ 0.2 kΩ，即 <i>g</i><sub>m</sub> ≥ 5 mA/V，故對應到 <i>I</i><sub>D</sub> ≥ 2.5 mA。"
        ],
        "finalAnswer": "I_D = 2.5 mA, i_Dmax = 2.75 mA, i_Dmin = 2.25 mA, v̂_sig = 0.55 V"
      }
    },
    {
      "id": "p6.68",
      "kind": "problem",
      "number": "6.68",
      "section": "6.3",
      "ready": true,
      "essential": true,
      "design": true,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "射極隨耦器 Emitter Follower",
        "T 模型分壓",
        "R_sig 反射至射極"
      ],
      "keywords": "6.68 BJT emitter follower CC 0.5V peak 2k load v_be 5mV I_E R_sig 200k beta 100 G_v v_sig 射極隨耦器 共集極",
      "enProblem": "An emitter follower is required to deliver a 0.5-V peak sinusoid to a 2-kΩ load. If the peak amplitude of <span class=\"math\"><i>v</i><sub>be</sub></span> is to be limited to 5 mV, what is the lowest value of <span class=\"math\"><i>I</i><sub>E</sub></span> at which the BJT can be biased? At this bias current, what are the maximum and minimum currents that the BJT will be conducting (at the positive and negative peaks of the output sine wave)? If the resistance of the signal source is 200 kΩ, what is the value of <span class=\"math\"><i>G</i><sub>v</sub></span> if obtained? Thus determine the required amplitude of <span class=\"math\"><i>v</i><sub>sig</sub></span>. Assume <span class=\"math\">β = 100</span>.",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_68_prob.webp",
          "caption": "課本原題 Problem 6.68"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_68_prob.webp",
          "caption": "課本原題 Problem 6.68"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_68_sol.webp",
          "caption": "官方解答手冊 6.68"
        },
        {
          "src": "./assets/electronics-ch6/p6_68_sol_2.webp",
          "caption": "官方解答手冊 6.68（續 2）"
        }
      ],
      "zhTranslation": "設計一個射極隨耦器（Emitter Follower），要求能將峰值為 <span class=\"math\">0.5 V</span> 的正弦波訊號傳送至 <span class=\"math\">2 kΩ</span> 的負載電阻。若 <span class=\"math\"><i>v</i><sub>be</sub></span> 的峰值振幅必須限制在 <span class=\"math\">5 mV</span> 以內，試求：<br>(1) 此 BJT 可偏壓的最低射極直流電流 <span class=\"math\"><i>I</i><sub>E</sub></span> 為何？<br>(2) 在此偏壓電流下，於輸出正弦波的正峰值與負峰值時，BJT 各自導通的最大與最小電流為何？<br>(3) 若訊號源電阻 <span class=\"math\"><i>R</i><sub>sig</sub> = 200 kΩ</span>，則總電壓增益 <span class=\"math\"><i>G</i><sub>v</sub></span> 為何？並據此求所需的 <span class=\"math\"><i>v</i><sub>sig</sub></span> 峰值振幅。假設 <span class=\"math\"><i>β</i> = 100</span>。",
      "zhHint": "將 <i>R</i><sub>sig</sub> 反射到射極側變為 <i>R</i><sub>sig</sub>/(<i>β</i> + 1)，即可與 <i>r</i><sub>e</sub> 及 <i>R</i><sub>L</sub> 組成單一串聯分壓迴路；注意 <i>v̂</i><sub>be</sub> 僅是跨在 <i>r</i><sub>e</sub> 上的電壓。",
      "zhGuide": {
        "concept": "利用「基極電阻反射法則」，把 <i>R</i><sub>sig</sub> 除以 (<i>β</i> + 1) 搬移到射極端，即可將射極隨耦器化為由 <i>v</i><sub>sig</sub> 推動 [<i>R</i><sub>sig</sub>/(<i>β</i>+1) + <i>r</i><sub>e</sub> + <i>R</i><sub>L</sub>] 的串聯分壓電路。",
        "steps": [
          {
            "title": "步驟 1：由 T 模型分壓求出 <i>r</i><sub>e</sub> 與最低偏壓 <i>I</i><sub>E</sub>",
            "html": "已知 <span class=\"math\"><i>v̂</i><sub>o</sub> = 0.5 V = 500 mV</span>、<span class=\"math\"><i>R</i><sub>L</sub> = 2 kΩ</span>、<span class=\"math\"><i>v̂</i><sub>be</sub> = 5 mV</span>。在射極側，<i>v</i><sub>be</sub> 跨於 <i>r</i><sub>e</sub> 兩端，而 <i>v</i><sub>o</sub> 跨於 <i>R</i><sub>L</sub> 兩端，流經電流相同：<span class=\"math-block\"><span class=\"frac\"><span><i>r</i><sub>e</sub></span><span><i>R</i><sub>L</sub></span></span> = <span class=\"frac\"><span>5 mV</span><span>500 mV</span></span> &rArr; <i>r</i><sub>e</sub> = <span class=\"frac\"><span><i>R</i><sub>L</sub></span><span>100</span></span> = <b>20 Ω</b></span>由 <span class=\"math\"><i>r</i><sub>e</sub> = <i>V</i><sub>T</sub> / <i>I</i><sub>E</sub></span>（取 <span class=\"math\"><i>V</i><sub>T</sub> = 25 mV</span>）得最低偏壓電流：<span class=\"math-block\"><i>I</i><sub>E</sub> = <span class=\"frac\"><span><i>V</i><sub>T</sub></span><span><i>r</i><sub>e</sub></span></span> = <span class=\"frac\"><span>25 mV</span><span>20 Ω</span></span> = <b>1.25 mA</b></span>"
          },
          {
            "title": "步驟 2：求輸出正負峰值時的最大與最小射極電流",
            "html": "在輸出正弦波峰值時，負載峰值電流為：<span class=\"math-block\"><i>î</i><sub>e</sub> = <span class=\"frac\"><span><i>v̂</i><sub>o</sub></span><span><i>R</i><sub>L</sub></span></span> = <span class=\"frac\"><span>0.5 V</span><span>2 kΩ</span></span> = 0.25 mA</span>故 BJT 導通的極大與極小射極電流為：<span class=\"math-block\"><i>i</i><sub>Emax</sub> = 1.25 + 0.25 = <b>1.5 mA</b> &emsp;，&emsp; <i>i</i><sub>Emin</sub> = 1.25 − 0.25 = <b>1.0 mA</b></span>"
          },
          {
            "title": "步驟 3：計算總電壓增益 <i>G</i><sub>v</sub> 與所需的 <i>v̂</i><sub>sig</sub>",
            "html": "將訊號源電阻 <span class=\"math\"><i>R</i><sub>sig</sub> = 200 kΩ</span> 反射至射極側為 <span class=\"math\"><i>R</i><sub>sig</sub> / (<i>β</i> + 1) = 200 / 101 kΩ</span>，則總電壓增益為：<span class=\"math-block\"><i>G</i><sub>v</sub> = <span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span><i>R</i><sub>L</sub></span><span><i>R</i><sub>L</sub> + <i>r</i><sub>e</sub> + <span class=\"frac\"><span><i>R</i><sub>sig</sub></span><span><i>β</i> + 1</span></span></span></span> = <span class=\"frac\"><span>2</span><span>2 + 0.02 + <span class=\"frac\"><span>200</span><span>101</span></span></span></span> = <b>0.5 V/V</b></span>因此所需的訊號源峰值振幅為：<span class=\"math-block\"><i>v̂</i><sub>sig</sub> = <span class=\"frac\"><span><i>v̂</i><sub>o</sub></span><span><i>G</i><sub>v</sub></span></span> = <span class=\"frac\"><span>0.5 V</span><span>0.5 V/V</span></span> = <b>1 V</b></span>"
          }
        ],
        "pitfalls": [
          "<b>對比 Problem 6.67 與 6.68：</b> BJT 的小訊號線性上限是 <i>v̂</i><sub>be</sub> = 5 mV（遠小於 MOSFET 的 50 mV），但 BJT 只要 1.25 mA 就能達成 <i>r</i><sub>e</sub> = 20 Ω，比 MOSFET 所需的 2.5 mA 更省電；不過受限於 <i>R</i><sub>sig</sub> 反射分壓，BJT 版本需要更大的 <i>v̂</i><sub>sig</sub>（1 V vs 0.55 V）。"
        ],
        "finalAnswer": "I_E = 1.25 mA, i_Emax = 1.5 mA, i_Emin = 1.0 mA, G_v = 0.5 V/V, v̂_sig = 1 V"
      }
    },
    {
      "id": "p6.69",
      "kind": "problem",
      "number": "6.69",
      "section": "6.3",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "達靈頓對管 Darlington",
        "射極隨耦器",
        "高輸入阻抗與 R_out"
      ],
      "keywords": "6.69 BJT Darlington follower Fig 6.48(b) Q2 10mA beta 100 R_sig 1M R_L 1k G_vo R_out G_v 達靈頓對 電壓隨耦器",
      "enProblem": "For the Darlington follower in Fig. 6.48(b) let <span class=\"math\"><i>Q</i><sub>2</sub></span> be biased at a collector current of 10 mA and let <span class=\"math\">β<sub>1</sub> = β<sub>2</sub> = 100</span>. If <span class=\"math\"><i>R</i><sub>sig</sub> = 1 MΩ</span> and <span class=\"math\"><i>R</i><sub>L</sub> = 1 kΩ</span>, find <span class=\"math\"><i>G</i><sub>vo</sub></span>, <span class=\"math\"><i>R</i><sub>out</sub></span>, and <span class=\"math\"><i>G</i><sub>v</sub></span>.",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_48.webp",
          "caption": "參考課本原圖 Figure 6.48"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_69_prob.webp",
          "caption": "課本原題 Problem 6.69"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_69_prob.webp",
          "caption": "課本原題 Problem 6.69"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_48.webp",
          "caption": "參考課本原圖 Figure 6.48"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_69_sol.webp",
          "caption": "官方解答手冊 6.69"
        }
      ],
      "zhTranslation": "考慮課本圖 6.48(b) 所示的達靈頓隨耦器（Darlington Follower），設電晶體 <span class=\"math\"><i>Q</i><sub>2</sub></span> 偏壓於集極電流 <span class=\"math\">10 mA</span>，且 <span class=\"math\"><i>β</i><sub>1</sub> = <i>β</i><sub>2</sub> = 100</span>。若 <span class=\"math\"><i>R</i><sub>sig</sub> = 1 MΩ</span> 且 <span class=\"math\"><i>R</i><sub>L</sub> = 1 kΩ</span>，試求無載總電壓增益 <span class=\"math\"><i>G</i><sub>vo</sub></span>、輸出電阻 <span class=\"math\"><i>R</i><sub>out</sub></span> 與總電壓增益 <span class=\"math\"><i>G</i><sub>v</sub></span>。",
      "zhHint": "達靈頓對可視為兩級共集極串接：求 <i>R</i><sub>out</sub> 時由 <i>Q</i><sub>2</sub> 射極往上看，須將前級電阻逐級除以 (<i>β</i> + 1) 反射至輸出端；並注意 <i>I</i><sub>E1</sub> = <i>I</i><sub>E2</sub> / (<i>β</i><sub>2</sub> + 1)。",
      "zhGuide": {
        "concept": "達靈頓隨耦器透過雙重電流增益 (<i>β</i><sub>1</sub> + 1)(<i>β</i><sub>2</sub> + 1) 把高達 1 MΩ 的 <i>R</i><sub>sig</sub> 縮減約 10<sup>4</sup> 倍，實現極佳的緩衝隔離與接近 1 的電壓追隨能力。",
        "steps": [
          {
            "title": "步驟 1：求無載總電壓增益 <i>G</i><sub>vo</sub>",
            "html": "將負載 <span class=\"math\"><i>R</i><sub>L</sub></span> 移開（<span class=\"math\"><i>R</i><sub>L</sub> = ∞</span>）時，<i>Q</i><sub>2</sub> 與 <i>Q</i><sub>1</sub> 射極小訊號電流為零，因此 <span class=\"math\"><i>v</i><sub>o</sub> = <i>v</i><sub>sig</sub></span>：<span class=\"math-block\"><i>G</i><sub>vo</sub> = <b>1 V/V</b></span>"
          },
          {
            "title": "步驟 2：計算兩顆電晶體的直流偏壓與 <i>r</i><sub>e</sub>",
            "html": "已知 <span class=\"math\"><i>I</i><sub>C2</sub> = 10 mA</span>，取 <span class=\"math\"><i>I</i><sub>E2</sub> &sime; <i>I</i><sub>C2</sub> = 10 mA</span>，且 <i>Q</i><sub>1</sub> 的射極電流即為 <i>Q</i><sub>2</sub> 的基極電流：<span class=\"math-block\"><i>r</i><sub>e2</sub> = <span class=\"frac\"><span><i>V</i><sub>T</sub></span><span><i>I</i><sub>E2</sub></span></span> = <span class=\"frac\"><span>25 mV</span><span>10 mA</span></span> = <b>2.5 Ω</b></span><span class=\"math-block\"><i>I</i><sub>E1</sub> = <span class=\"frac\"><span><i>I</i><sub>E2</sub></span><span><i>β</i><sub>2</sub> + 1</span></span> = <span class=\"frac\"><span>10 mA</span><span>101</span></span> &sime; 0.1 mA &rArr; <i>r</i><sub>e1</sub> = <span class=\"frac\"><span>25 mV</span><span>0.1 mA</span></span> = <b>250 Ω</b></span>"
          },
          {
            "title": "步驟 3：求輸出電阻 <i>R</i><sub>out</sub> 與總電壓增益 <i>G</i><sub>v</sub>",
            "html": "由 <i>Q</i><sub>2</sub> 射極往回看，把 <span class=\"math\"><i>R</i><sub>sig</sub></span> 經過兩次反射、<i>r</i><sub>e1</sub> 經過一次反射：<span class=\"math-block\"><i>R</i><sub>out</sub> = <i>r</i><sub>e2</sub> + <span class=\"frac\"><span><i>r</i><sub>e1</sub> + <i>R</i><sub>sig</sub> / (<i>β</i><sub>1</sub> + 1)</span><span><i>β</i><sub>2</sub> + 1</span></span> = 2.5 + <span class=\"frac\"><span>250 + 10<sup>6</sup> / 101</span><span>101</span></span> &sime; <b>105 Ω</b></span>最後代入等效電路輸出分壓公式求 <span class=\"math\"><i>G</i><sub>v</sub></span>：<span class=\"math-block\"><i>G</i><sub>v</sub> = <i>G</i><sub>vo</sub> <span class=\"frac\"><span><i>R</i><sub>L</sub></span><span><i>R</i><sub>L</sub> + <i>R</i><sub>out</sub></span></span> = 1 × <span class=\"frac\"><span>1000</span><span>1000 + 105</span></span> = <b>0.9 V/V</b></span>"
          }
        ],
        "pitfalls": [
          "<b>解答手冊四捨五入提醒：</b> 若完全不將 101 近似為 100 直接計算，<i>r</i><sub>e1</sub> = 252.5 Ω，<i>R</i><sub>out</sub> = 2.5 + (252.5 + 9901)/101 ≈ 103.0 Ω，<i>G</i><sub>v</sub> = 1000/(1000+103) ≈ 0.907 V/V；解答手冊於最後步驟以 100 估算得到 <i>R</i><sub>out</sub> = 105 Ω 與 <i>G</i><sub>v</sub> = 0.9 V/V。",
          "<b>別忽略 <i>r</i><sub>e1</sub>：</b> 因為 <i>Q</i><sub>1</sub> 的偏壓電流只有 <i>Q</i><sub>2</sub> 的約 1/101，所以 <i>r</i><sub>e1</sub> = 250 Ω 遠大於 <i>r</i><sub>e2</sub> = 2.5 Ω！"
        ],
        "finalAnswer": "G_vo = 1 V/V, R_out = 105 Ω, G_v = 0.9 V/V"
      }
    },
    {
      "id": "p6.70",
      "kind": "problem",
      "number": "6.70",
      "section": "6.3",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "一般化 BJT 放大組態",
        "CE 與 CB 轉換",
        "小訊號 T 模型"
      ],
      "keywords": "6.70 BJT general amplifier Fig P6.70 R_B R_E R_C v_c/v_sig v_e/v_sig node X node Y CE CB 一般化放大器",
      "enProblem": "For the general amplifier circuit shown in Fig. P6.70 neglect the Early effect.<div class=\"en-subparts\"><div><b>(a)</b> Find expressions for <span class=\"math\"><span class=\"frac\"><span><i>v</i><sub>L</sub></span><span><i>v</i><sub>sig</sub></span></span></span> and <span class=\"math\"><span class=\"frac\"><span><i>v</i><sub>L</sub></span><span><i>v</i>′<sub>sig</sub></span></span></span>.</div><div><b>(b)</b> If <span class=\"math\"><i>v</i><sub>sig</sub></span> is disconnected from node X, node X is grounded, and node Y is disconnected from ground and connected to <span class=\"math\"><i>v</i><sub>sig</sub></span>, find the new expression for <span class=\"math\"><span class=\"frac\"><span><i>v</i><sub>L</sub></span><span><i>v</i><sub>sig</sub></span></span></span>.</div></div>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_70.webp",
          "caption": "原題電路圖 Figure P6.70"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_70_prob.webp",
          "caption": "課本原題 Problem 6.70"
        },
        {
          "src": "./assets/electronics-ch6/p6_70_prob_2.webp",
          "caption": "課本原題 Problem 6.70（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_70_prob.webp",
          "caption": "課本原題 Problem 6.70"
        },
        {
          "src": "./assets/electronics-ch6/p6_70_prob_2.webp",
          "caption": "課本原題 Problem 6.70（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_70.webp",
          "caption": "原題電路圖 Figure P6.70"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_70_sol.webp",
          "caption": "官方解答手冊 6.70"
        },
        {
          "src": "./assets/electronics-ch6/p6_70_sol_2.webp",
          "caption": "官方解答手冊 6.70（續 2）"
        }
      ],
      "zhTranslation": "對於圖 P6.70 所示的一般化放大器電路，忽略爾利效應（Early effect）：<br>(a) 試求 <span class=\"math\"><i>v</i><sub>c</sub> / <i>v</i><sub>sig</sub></span> 與 <span class=\"math\"><i>v</i><sub>e</sub> / <i>v</i><sub>sig</sub></span> 的表示式。<br>(b) 若將 <span class=\"math\"><i>v</i><sub>sig</sub></span> 從節點 X 斷開並將節點 X 接地，同時將節點 Y 從地端斷開改接至 <span class=\"math\"><i>v</i><sub>sig</sub></span>，試求新的 <span class=\"math\"><i>v</i><sub>c</sub> / <i>v</i><sub>sig</sub></span> 表示式。",
      "zhHint": "用 T 模型將從基極與射極之間的電流關係 <i>i</i><sub>e</sub> = (<i>β</i> + 1)<i>i</i><sub>b</sub> 與 <i>i</i><sub>c</sub> = <i>αi</i><sub>e</sub> = <i>βi</i><sub>b</sub> 代入 KVL 迴路方程式即可快速求解。",
      "zhGuide": {
        "concept": "同一組 BJT 偏壓與電阻架構，當訊號由基極輸入（節點 X）時為帶退化電阻的 CE 放大器；改由射極輸入（節點 Y）且基極交流接地時，則轉為共基極（CB）放大器。",
        "steps": [
          {
            "title": "步驟 1：推導第 (a) 題的 <i>v</i><sub>c</sub>/<i>v</i><sub>sig</sub> 與 <i>v</i><sub>e</sub>/<i>v</i><sub>sig</sub>",
            "html": "由圖 P6.70 的基極—射極輸入迴路寫出 KVL：<span class=\"math\"><i>v</i><sub>sig</sub> = <i>i</i><sub>b</sub><i>R</i><sub>B</sub> + <i>i</i><sub>e</sub>(<i>r</i><sub>e</sub> + <i>R</i><sub>E</sub>)</span>，且集極輸出電壓為 <span class=\"math\"><i>v</i><sub>c</sub> = −<i>i</i><sub>c</sub><i>R</i><sub>C</sub></span>。利用 <span class=\"math\"><i>i</i><sub>c</sub>/<i>i</i><sub>b</sub> = <i>β</i></span> 與 <span class=\"math\"><i>i</i><sub>e</sub>/<i>i</i><sub>b</sub> = <i>β</i> + 1</span> 化簡：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>c</sub></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span>−<i>i</i><sub>c</sub><i>R</i><sub>C</sub></span><span><i>i</i><sub>b</sub><i>R</i><sub>B</sub> + <i>i</i><sub>e</sub>(<i>r</i><sub>e</sub> + <i>R</i><sub>E</sub>)</span></span> = −<span class=\"frac\"><span><i>i</i><sub>c</sub></span><span><i>i</i><sub>b</sub></span></span> <span class=\"frac\"><span><i>R</i><sub>C</sub></span><span><i>R</i><sub>B</sub> + (<span class=\"frac\"><span><i>i</i><sub>e</sub></span><span><i>i</i><sub>b</sub></span></span>)(<i>r</i><sub>e</sub> + <i>R</i><sub>E</sub>)</span></span> = <b>−<i>β</i> <span class=\"frac\"><span><i>R</i><sub>C</sub></span><span><i>R</i><sub>B</sub> + (<i>β</i> + 1)(<i>r</i><sub>e</sub> + <i>R</i><sub>E</sub>)</span></span></b></span>射極輸出電壓為 <span class=\"math\"><i>v</i><sub>e</sub> = <i>i</i><sub>e</sub><i>R</i><sub>E</sub></span>，將分母同除以 <span class=\"math\"><i>i</i><sub>e</sub></span> 得：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>e</sub></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span><i>i</i><sub>e</sub><i>R</i><sub>E</sub></span><span><i>i</i><sub>b</sub><i>R</i><sub>B</sub> + <i>i</i><sub>e</sub>(<i>r</i><sub>e</sub> + <i>R</i><sub>E</sub>)</span></span> = <b><span class=\"frac\"><span><i>R</i><sub>E</sub></span><span><span class=\"frac\"><span><i>R</i><sub>B</sub></span><span><i>β</i> + 1</span></span> + <i>r</i><sub>e</sub> + <i>R</i><sub>E</sub></span></span></b></span>"
          },
          {
            "title": "步驟 2：推導第 (b) 題改由節點 Y 輸入的 <i>v</i><sub>c</sub>/<i>v</i><sub>sig</sub>",
            "html": "節點 X 接地、訊號源改接至節點 Y 時（依官方解答手冊等效圖將基極視為接地），電流 <span class=\"math\"><i>i</i><sub>e</sub></span> 向下流出射極並流經 <span class=\"math\"><i>R</i><sub>E</sub></span> 至 <span class=\"math\"><i>v</i><sub>sig</sub></span>，故：<span class=\"math-block\"><i>i</i><sub>e</sub> = −<span class=\"frac\"><span><i>v</i><sub>sig</sub></span><span><i>r</i><sub>e</sub> + <i>R</i><sub>E</sub></span></span> &emsp;，&emsp; <i>v</i><sub>c</sub> = −<i>i</i><sub>c</sub><i>R</i><sub>C</sub> = −<i>αi</i><sub>e</sub><i>R</i><sub>C</sub></span>兩式相除即得共基極（同相）增益：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>c</sub></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span>−<i>i</i><sub>c</sub><i>R</i><sub>C</sub></span><span><i>i</i><sub>e</sub>(<i>r</i><sub>e</sub> + <i>R</i><sub>E</sub>)</span></span> = <b><i>α</i> <span class=\"frac\"><span><i>R</i><sub>C</sub></span><span><i>r</i><sub>e</sub> + <i>R</i><sub>E</sub></span></span></b></span>"
          }
        ],
        "pitfalls": [
          "<b>第 (b) 題官方解答對 <i>R</i><sub>B</sub> 的簡化提醒：</b> 嚴格依圖 P6.70 將節點 X 接地時，基極與地之間仍隔著 <i>R</i><sub>B</sub>，此時 <i>R</i><sub>B</sub> 會以 <i>R</i><sub>B</sub>/(<i>β</i> + 1) 反射至射極迴路，精確表示式為 <i>αR</i><sub>C</sub> / [<i>R</i><sub>B</sub>/(<i>β</i> + 1) + <i>r</i><sub>e</sub> + <i>R</i><sub>E</sub>]；官方解答手冊附圖直接把基極接地（等同忽略 <i>R</i><sub>B</sub> 或設 <i>R</i><sub>B</sub> = 0）而得到 <i>αR</i><sub>C</sub> / (<i>r</i><sub>e</sub> + <i>R</i><sub>E</sub>)，考試時可依題意或同時註明以保萬全。"
        ],
        "finalAnswer": "(a) v_c/v_sig = −β R_C / [R_B + (β+1)(r_e+R_E)], v_e/v_sig = R_E / [R_B/(β+1) + r_e + R_E]; (b) v_c/v_sig = α R_C / (r_e + R_E)"
      }
    },
    {
      "id": "p6.71",
      "kind": "problem",
      "number": "6.71",
      "section": "6.3",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "MOSFET",
        "BJT"
      ],
      "topics": [
        "單向雙埠模型",
        "總電壓增益 G_v",
        "電流增益 A_i"
      ],
      "keywords": "6.71 two-port amplifier R_in 100k A_vo 100 R_o 100 R_sig 20k R_L 2k G_v 79.4 current gain 4762 雙埠模型 電壓增益 電流增益",
      "enProblem": "An amplifier with an input resistance of 100 kΩ, an open-circuit voltage gain of 100 V/V, and an output resistance of 100 Ω is connected between a 20-kΩ signal source and a 2-kΩ load. Find the overall voltage gain <span class=\"math\"><i>G</i><sub>v</sub></span>. Also find the current gain, defined as the ratio of the load current to the current drawn from the signal source.",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_71_prob.webp",
          "caption": "課本原題 Problem 6.71"
        },
        {
          "src": "./assets/electronics-ch6/p6_71_prob_2.webp",
          "caption": "課本原題 Problem 6.71（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_71_prob.webp",
          "caption": "課本原題 Problem 6.71"
        },
        {
          "src": "./assets/electronics-ch6/p6_71_prob_2.webp",
          "caption": "課本原題 Problem 6.71（續 2）"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_71_sol.webp",
          "caption": "官方解答手冊 6.71"
        },
        {
          "src": "./assets/electronics-ch6/p6_71_sol_2.webp",
          "caption": "官方解答手冊 6.71（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_71_sol_fig.webp",
          "caption": "官方解答附圖（Problem 6.71）"
        }
      ],
      "zhTranslation": "某個具有輸入電阻 <span class=\"math\"><i>R</i><sub>in</sub> = 100 kΩ</span>、開路電壓增益 <span class=\"math\"><i>A</i><sub>vo</sub> = 100 V/V</span> 與輸出電阻 <span class=\"math\"><i>R</i><sub>o</sub> = 100 Ω</span> 的放大器，連接於 <span class=\"math\">20 kΩ</span> 訊號源與 <span class=\"math\">2 kΩ</span> 負載之間。<br>試求總電壓增益 <span class=\"math\"><i>G</i><sub>v</sub></span>；並求電流增益（定義為負載電流與從訊號源汲取之電流的比值）。",
      "zhHint": "套用單向電壓放大器雙埠等效模型計算 <i>G</i><sub>v</sub>，再用 <i>i</i><sub>o</sub> = <i>v</i><sub>o</sub>/<i>R</i><sub>L</sub> 與 <i>i</i><sub>i</sub> = <i>v</i><sub>sig</sub>/(<i>R</i><sub>sig</sub> + <i>R</i><sub>in</sub>) 直接將電流增益表為 <i>G</i><sub>v</sub> 的函數。",
      "zhGuide": {
        "concept": "已知雙埠特徵參數 (<i>R</i><sub>in</sub>, <i>A</i><sub>vo</sub>, <i>R</i><sub>o</sub>) 時，總電壓增益等於「輸入分壓比 × 開路增益 × 輸出分壓比」，而電流增益 <i>i</i><sub>o</sub>/<i>i</i><sub>i</sub> 可直接由 <i>G</i><sub>v</sub> 乘上阻抗比求得。",
        "steps": [
          {
            "title": "步驟 1：計算總電壓增益 <i>G</i><sub>v</sub>",
            "html": "將 <span class=\"math\"><i>R</i><sub>in</sub> = 100 kΩ</span>、<span class=\"math\"><i>R</i><sub>sig</sub> = 20 kΩ</span>、<span class=\"math\"><i>A</i><sub>vo</sub> = 100 V/V</span>、<span class=\"math\"><i>R</i><sub>L</sub> = 2 kΩ</span>、<span class=\"math\"><i>R</i><sub>o</sub> = 100 Ω = 0.1 kΩ</span> 代入公式：<span class=\"math-block\"><i>G</i><sub>v</sub> = <span class=\"frac\"><span><i>R</i><sub>in</sub></span><span><i>R</i><sub>in</sub> + <i>R</i><sub>sig</sub></span></span> <i>A</i><sub>vo</sub> <span class=\"frac\"><span><i>R</i><sub>L</sub></span><span><i>R</i><sub>L</sub> + <i>R</i><sub>o</sub></span></span> = <span class=\"frac\"><span>100</span><span>100 + 20</span></span> × 100 × <span class=\"frac\"><span>2</span><span>2 + 0.1</span></span> = <b>79.4 V/V</b></span>"
          },
          {
            "title": "步驟 2：計算電流增益 <i>i</i><sub>o</sub> / <i>i</i><sub>i</sub>",
            "html": "負載電流為 <span class=\"math\"><i>i</i><sub>o</sub> = <i>v</i><sub>o</sub> / <i>R</i><sub>L</sub></span>，由訊號源抽出的輸入電流為 <span class=\"math\"><i>i</i><sub>i</sub> = <i>v</i><sub>sig</sub> / (<i>R</i><sub>sig</sub> + <i>R</i><sub>in</sub>)</span>，兩者相除：<span class=\"math-block\"><span class=\"frac\"><span><i>i</i><sub>o</sub></span><span><i>i</i><sub>i</sub></span></span> = <span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> × <span class=\"frac\"><span><i>R</i><sub>sig</sub> + <i>R</i><sub>in</sub></span><span><i>R</i><sub>L</sub></span></span> = <i>G</i><sub>v</sub> <span class=\"frac\"><span><i>R</i><sub>sig</sub> + <i>R</i><sub>in</sub></span><span><i>R</i><sub>L</sub></span></span></span>代入數值（精確 <span class=\"math\"><i>G</i><sub>v</sub> = 1000/12.6 &sime; 79.365</span>）：<span class=\"math-block\"><span class=\"frac\"><span><i>i</i><sub>o</sub></span><span><i>i</i><sub>i</sub></span></span> = 79.365 × <span class=\"frac\"><span>20 + 100</span><span>2</span></span> = <b>4762 A/A</b></span>"
          }
        ],
        "pitfalls": [
          "<b>解答附圖誤植提醒：</b> 官方解答附圖中把 <i>R</i><sub>in</sub> 誤標為 200 kΩ、<i>R</i><sub>o</sub> 誤標為 200 Ω，但解答文字與算式完全依照題目正確數據（100 kΩ 與 100 Ω）計算，切勿被附圖數字混淆。",
          "<b>保留有效位數避免誤差：</b> 若直接用四捨五入後的 79.4 乘以 60 會得 4764，略異於用未進位分數計算的 4762 A/A。"
        ],
        "finalAnswer": "G_v = 79.4 V/V, i_o/i_i = 4762 A/A"
      }
    },
    {
      "id": "p6.72",
      "kind": "problem",
      "number": "6.72",
      "section": "6.3",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "MOSFET",
        "BJT"
      ],
      "topics": [
        "放大器等效模型",
        "戴維寧輸出表現",
        "G_vo 與 R_out 證明"
      ],
      "keywords": "6.72 alternative equivalent circuit Fig P6.72 G_vo R_out R_i A_vo G_v 替代等效電路 開路總增益 輸出電阻 證明",
      "enProblem": "An alternative equivalent circuit of an amplifier fed with a signal source <span class=\"math\">(<i>v</i><sub>sig</sub>, <i>R</i><sub>sig</sub>)</span> and connected to a load <span class=\"math\"><i>R</i><sub>L</sub></span> is shown in Fig. P6.72. Here <span class=\"math\"><i>G</i><sub>vo</sub></span> is the open-circuit overall voltage gain, <span class=\"math\"><i>G</i><sub>vo</sub> ≡ <span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> | <i>R</i><sub>L</sub> = ∞</span>, and <span class=\"math\"><i>R</i><sub>out</sub></span> is the output resistance with <span class=\"math\"><i>v</i><sub>sig</sub></span> set to zero. This is different from <span class=\"math\"><i>R</i><sub>o</sub></span>. Show that <span class=\"math\"><i>G</i><sub>vo</sub> = <span class=\"frac\"><span><i>R</i><sub>i</sub></span><span><i>R</i><sub>i</sub> + <i>R</i><sub>sig</sub></span></span><i>A</i><sub>vo</sub></span> where <span class=\"math\"><i>R</i><sub>i</sub> = <i>R</i><sub>in</sub> | <i>R</i><sub>L</sub> = ∞</span>. Also show that the overall voltage gain is <span class=\"math\"><i>G</i><sub>v</sub> = <i>G</i><sub>vo</sub><span class=\"frac\"><span><i>R</i><sub>L</sub></span><span><i>R</i><sub>L</sub> + <i>R</i><sub>out</sub></span></span></span>.",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_72.webp",
          "caption": "原題電路圖 Figure P6.72"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_72_prob.webp",
          "caption": "課本原題 Problem 6.72"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_72_prob.webp",
          "caption": "課本原題 Problem 6.72"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_72.webp",
          "caption": "原題電路圖 Figure P6.72"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_72_sol.webp",
          "caption": "官方解答手冊 6.72"
        },
        {
          "src": "./assets/electronics-ch6/p6_72_sol_fig.webp",
          "caption": "官方解答附圖（Problem 6.72）"
        }
      ],
      "zhTranslation": "圖 P6.72 顯示了一種以訊號源（<span class=\"math\"><i>v</i><sub>sig</sub></span>、<span class=\"math\"><i>R</i><sub>sig</sub></span>）推動並接有負載 <span class=\"math\"><i>R</i><sub>L</sub></span> 之放大器的替代等效電路。其中 <span class=\"math\"><i>G</i><sub>vo</sub> = (<i>v</i><sub>o</sub> / <i>v</i><sub>sig</sub>)|<sub><i>R</i><sub>L</sub> = ∞</sub></span> 為開路總電壓增益，而 <span class=\"math\"><i>R</i><sub>out</sub></span> 為令 <span class=\"math\"><i>v</i><sub>sig</sub> = 0</span> 時從輸出端看入的輸出電阻（此與 <span class=\"math\"><i>R</i><sub>o</sub></span> 不同）。<br>(1) 試證明 <span class=\"math\"><i>G</i><sub>vo</sub> = [<i>R</i><sub>i</sub> / (<i>R</i><sub>i</sub> + <i>R</i><sub>sig</sub>)] <i>A</i><sub>vo</sub></span>，其中 <span class=\"math\"><i>R</i><sub>i</sub> = <i>R</i><sub>in</sub>|<sub><i>R</i><sub>L</sub> = ∞</sub></span>。<br>(2) 並證明總電壓增益為 <span class=\"math\"><i>G</i><sub>v</sub> = <i>G</i><sub>vo</sub> [<i>R</i><sub>L</sub> / (<i>R</i><sub>L</sub> + <i>R</i><sub>out</sub>)]</span>。",
      "zhHint": "將標準 (<i>R</i><sub>in</sub>, <i>A</i><sub>vo</sub>, <i>R</i><sub>o</sub>) 模型令 <i>R</i><sub>L</sub> = ∞ 即可得到 <i>G</i><sub>vo</sub>；再由圖 P6.72 輸出側的戴維寧等效回路作分壓即可得 <i>G</i><sub>v</sub>。",
      "zhGuide": {
        "concept": "圖 P6.72 是從「系統端對端戴維寧觀點」來建模：<i>G</i><sub>vo</sub><i>v</i><sub>sig</sub> 是把 <i>R</i><sub>sig</sub> 的影響已納入後的輸出開路戴維寧電壓，而 <i>R</i><sub>out</sub> 則為從輸出端看入（含訊號源端電阻效應）的等效內阻。",
        "steps": [
          {
            "title": "步驟 1：證明 <i>G</i><sub>vo</sub> 與 <i>A</i><sub>vo</sub> 的關係",
            "html": "考慮標準雙埠電壓放大器等效電路（輸入電阻 <i>R</i><sub>in</sub>、受控電壓源 <i>A</i><sub>vo</sub><i>v</i><sub>i</sub>、輸出電阻 <i>R</i><sub>o</sub>）。令輸出開路（<span class=\"math\"><i>R</i><sub>L</sub> = ∞</span>）時，無電流流經 <i>R</i><sub>o</sub>，故 <span class=\"math\"><i>v</i><sub>o</sub> = <i>A</i><sub>vo</sub><i>v</i><sub>i</sub></span>，且輸入端分壓為 <span class=\"math\"><i>v</i><sub>i</sub> = [<i>R</i><sub>in</sub> / (<i>R</i><sub>in</sub> + <i>R</i><sub>sig</sub>)] <i>v</i><sub>sig</sub></span>。<br>定義 <span class=\"math\"><i>R</i><sub>L</sub> = ∞</span> 時的輸入電阻為 <span class=\"math\"><i>R</i><sub>i</sub> = <i>R</i><sub>in</sub>|<sub><i>R</i><sub>L</sub> = ∞</sub></span>，即得：<span class=\"math-block\"><i>G</i><sub>vo</sub> = <span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span>|<sub><i>R</i><sub>L</sub> = ∞</sub> = <span class=\"frac\"><span><i>R</i><sub>in</sub></span><span><i>R</i><sub>in</sub> + <i>R</i><sub>sig</sub></span></span>|<sub><i>R</i><sub>L</sub> = ∞</sub> <i>A</i><sub>vo</sub> = <b><span class=\"frac\"><span><i>R</i><sub>i</sub></span><span><i>R</i><sub>i</sub> + <i>R</i><sub>sig</sub></span></span> <i>A</i><sub>vo</sub></b> &emsp;（得證）</span>"
          },
          {
            "title": "步驟 2：證明總電壓增益 <i>G</i><sub>v</sub> 表示式",
            "html": "直接觀察圖 P6.72 的輸出側等效電路：電源為受控電壓源 <span class=\"math\"><i>G</i><sub>vo</sub><i>v</i><sub>sig</sub></span>，串聯輸出電阻 <span class=\"math\"><i>R</i><sub>out</sub></span> 後再跨接負載電阻 <span class=\"math\"><i>R</i><sub>L</sub></span>。由單純電阻分壓即得：<span class=\"math-block\"><i>v</i><sub>o</sub> = (<i>G</i><sub>vo</sub><i>v</i><sub>sig</sub>) <span class=\"frac\"><span><i>R</i><sub>L</sub></span><span><i>R</i><sub>L</sub> + <i>R</i><sub>out</sub></span></span> &rArr; <i>G</i><sub>v</sub> = <span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = <b><i>G</i><sub>vo</sub> <span class=\"frac\"><span><i>R</i><sub>L</sub></span><span><i>R</i><sub>L</sub> + <i>R</i><sub>out</sub></span></span></b> &emsp;（得證）</span>"
          }
        ],
        "pitfalls": [
          "<b>為何 <i>R</i><sub>out</sub> 不同於 <i>R</i><sub>o</sub>？</b> 在非單向放大器（如 CB、CC/Follower 或含內部回授網路）中，令 <i>v</i><sub>sig</sub> = 0 時 <i>v</i><sub>i</sub> 不一定為零（會受 <i>R</i><sub>sig</sub> 影響），因此包含 <i>R</i><sub>sig</sub> 效應的 <i>R</i><sub>out</sub> 才是真正做輸出分壓時該用的電阻！"
        ],
        "finalAnswer": "G_vo = [R_i / (R_i + R_sig)] A_vo 且 G_v = G_vo [R_L / (R_L + R_out)]（得證）"
      }
    },
    {
      "id": "p6.73",
      "kind": "problem",
      "number": "6.73",
      "section": "6.3",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 1,
      "devices": [
        "MOSFET",
        "BJT"
      ],
      "topics": [
        "非單向放大器",
        "內部回授 R_f",
        "密勒效應與參數靈敏度"
      ],
      "keywords": "6.73 non-unilateral amplifier feedback resistance R_f Fig P6.73 R_in A_vo R_o G_v Miller effect 非單向 內部回授 密勒效應",
      "enProblem": "Most practical amplifiers have internal feedback that makes them non-unilateral. In such a case, <span class=\"math\"><i>R</i><sub>in</sub></span> depends on <span class=\"math\"><i>R</i><sub>L</sub></span>. To illustrate this point we show in Fig. P6.73 the equivalent circuit of an amplifier where a feedback resistance <span class=\"math\"><i>R</i><sub>f</sub></span> models the internal feedback mechanism that is present in this amplifier. It is <span class=\"math\"><i>R</i><sub>f</sub></span> that makes the amplifier non-unilateral. Show that <span class=\"math\"><i>R</i><sub>in</sub> = <i>R</i><sub>1</sub> ∥ <span class=\"frac\"><span><i>R</i><sub>f</sub> + (<i>R</i><sub>2</sub> ∥ <i>R</i><sub>L</sub>)</span><span>1 + <i>g</i><sub>m</sub>(<i>R</i><sub>2</sub> ∥ <i>R</i><sub>L</sub>)</span></span></span>, <span class=\"math\"><i>A</i><sub>vo</sub> = −<i>g</i><sub>m</sub><i>R</i><sub>2</sub><span class=\"frac\"><span>1 − <span class=\"frac\"><span>1</span><span><i>g</i><sub>m</sub><i>R</i><sub>f</sub></span></span></span><span>1 + <span class=\"frac\"><span><i>R</i><sub>2</sub></span><span><i>R</i><sub>f</sub></span></span></span></span></span>, and <span class=\"math\"><i>R</i><sub>o</sub> = <i>R</i><sub>2</sub> ∥ <i>R</i><sub>f</sub></span>. Evaluate <span class=\"math\"><i>R</i><sub>in</sub></span>, <span class=\"math\"><i>A</i><sub>vo</sub></span>, and <span class=\"math\"><i>R</i><sub>o</sub></span> for the case <span class=\"math\"><i>R</i><sub>1</sub> = 100 kΩ</span>, <span class=\"math\"><i>R</i><sub>f</sub> = 1 MΩ</span>, <span class=\"math\"><i>g</i><sub>m</sub> = 100 mA/V</span>, <span class=\"math\"><i>R</i><sub>2</sub> = 100 Ω</span>, and <span class=\"math\"><i>R</i><sub>L</sub> = 1 kΩ</span>. Which of the amplifier characteristic parameters is most affected by <span class=\"math\"><i>R</i><sub>f</sub></span> (that is, relative to the case with <span class=\"math\"><i>R</i><sub>f</sub> = ∞</span>)? For <span class=\"math\"><i>R</i><sub>sig</sub> = 100 kΩ</span> determine the overall voltage gain, <span class=\"math\"><i>G</i><sub>v</sub></span>, with and without <span class=\"math\"><i>R</i><sub>f</sub></span> present.",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_73.webp",
          "caption": "原題電路圖 Figure P6.73"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_73_prob.webp",
          "caption": "課本原題 Problem 6.73"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_73_prob.webp",
          "caption": "課本原題 Problem 6.73"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_73.webp",
          "caption": "原題電路圖 Figure P6.73"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_73_sol.webp",
          "caption": "官方解答手冊 6.73"
        },
        {
          "src": "./assets/electronics-ch6/p6_73_sol_2.webp",
          "caption": "官方解答手冊 6.73（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_73_sol_3.webp",
          "caption": "官方解答手冊 6.73（續 3）"
        },
        {
          "src": "./assets/electronics-ch6/p6_73_sol_fig.webp",
          "caption": "官方解答附圖（Problem 6.73）"
        }
      ],
      "zhTranslation": "大多數實際放大器皆存在內部回授，使其成為非單向（Non-unilateral），此時 <span class=\"math\"><i>R</i><sub>in</sub></span> 會相依於負載 <span class=\"math\"><i>R</i><sub>L</sub></span>。圖 P6.73 以回授電阻 <span class=\"math\"><i>R</i><sub>f</sub></span> 模擬此內部回授機制。<br>(1) 試證明：<br><span class=\"math\"><i>R</i><sub>in</sub> = <i>R</i><sub>1</sub> ∥ [ (<i>R</i><sub>f</sub> + (<i>R</i><sub>2</sub> ∥ <i>R</i><sub>L</sub>)) / (1 + <i>g</i><sub>m</sub>(<i>R</i><sub>2</sub> ∥ <i>R</i><sub>L</sub>)) ]</span><br><span class=\"math\"><i>A</i><sub>vo</sub> = −<i>g</i><sub>m</sub><i>R</i><sub>2</sub> [ 1 − 1/(<i>g</i><sub>m</sub><i>R</i><sub>f</sub>) ] / [ 1 + (<i>R</i><sub>2</sub>/<i>R</i><sub>f</sub>) ]</span><br><span class=\"math\"><i>R</i><sub>o</sub> = <i>R</i><sub>2</sub> ∥ <i>R</i><sub>f</sub></span><br>(2) 若 <span class=\"math\"><i>R</i><sub>1</sub> = 100 kΩ</span>、<span class=\"math\"><i>R</i><sub>f</sub> = 1 MΩ</span>、<span class=\"math\"><i>g</i><sub>m</sub> = 100 mA/V</span>、<span class=\"math\"><i>R</i><sub>2</sub> = 100 Ω</span> 且 <span class=\"math\"><i>R</i><sub>L</sub> = 1 kΩ</span>，試計算 <span class=\"math\"><i>R</i><sub>in</sub></span>、<span class=\"math\"><i>A</i><sub>vo</sub></span> 與 <span class=\"math\"><i>R</i><sub>o</sub></span>。<br>(3) 相較於無回授（<span class=\"math\"><i>R</i><sub>f</sub> = ∞</span>）的情況，哪一個放大器特徵參數受 <span class=\"math\"><i>R</i><sub>f</sub></span> 的影響最大？<br>(4) 若 <span class=\"math\"><i>R</i><sub>sig</sub> = 100 kΩ</span>，試求有 <span class=\"math\"><i>R</i><sub>f</sub></span> 與無 <span class=\"math\"><i>R</i><sub>f</sub></span> 兩種情況下的總電壓增益 <span class=\"math\"><i>G</i><sub>v</sub></span>。",
      "zhHint": "求 <i>R</i><sub>in</sub> 時先拆出並聯的 <i>R</i><sub>1</sub>，對跨接於輸出 <i>R</i><sub>2</sub>∥<i>R</i><sub>L</sub> 與輸入間的 <i>R</i><sub>f</sub> 支路寫 <i>v</i><sub>i</sub> 與 <i>i</i><sub>f</sub> 的關係；求 <i>A</i><sub>vo</sub> 則令 <i>R</i><sub>L</sub> = ∞ 寫 KCL/KVL；求 <i>R</i><sub>o</sub> 令 <i>v</i><sub>i</sub> = 0（注意這會使 <i>g</i><sub>m</sub><i>v</i><sub>i</sub> 關斷）。",
      "zhGuide": {
        "concept": "跨接於反相放大級輸入與輸出之間的電阻 <i>R</i><sub>f</sub> 會產生密勒效應（Miller Effect）：雖然對開路增益 <i>A</i><sub>vo</sub> 與輸出電阻 <i>R</i><sub>o</sub> 幾乎毫無影響，卻會讓等效輸入電阻縮減約 (1 + |<i>A</i><sub>v</sub>|) 倍，大幅拉低整體電壓增益 <i>G</i><sub>v</sub>。",
        "steps": [
          {
            "title": "步驟 1：推導 <i>R</i><sub>in</sub>、<i>A</i><sub>vo</sub> 與 <i>R</i><sub>o</sub> 解析式",
            "html": "<b>(i) 推導 <i>R</i><sub>in</sub>：</b> 在輸入接測試電源 <span class=\"math\"><i>v</i><sub>i</sub></span>，輸出端負載為 <span class=\"math\"><i>R</i><sub>2</sub> ∥ <i>R</i><sub>L</sub></span>。令流入 <span class=\"math\"><i>R</i><sub>f</sub></span> 的電流為 <span class=\"math\"><i>i</i><sub>f</sub></span>，則流經 <span class=\"math\"><i>R</i><sub>2</sub> ∥ <i>R</i><sub>L</sub></span> 的電流為 <span class=\"math\"><i>i</i><sub>f</sub> − <i>g</i><sub>m</sub><i>v</i><sub>i</sub></span>：<span class=\"math-block\"><i>v</i><sub>i</sub> = <i>i</i><sub>f</sub><i>R</i><sub>f</sub> + (<i>i</i><sub>f</sub> − <i>g</i><sub>m</sub><i>v</i><sub>i</sub>)(<i>R</i><sub>2</sub> ∥ <i>R</i><sub>L</sub>) &rArr; <i>v</i><sub>i</sub>[1 + <i>g</i><sub>m</sub>(<i>R</i><sub>2</sub> ∥ <i>R</i><sub>L</sub>)] = <i>i</i><sub>f</sub>[<i>R</i><sub>f</sub> + (<i>R</i><sub>2</sub> ∥ <i>R</i><sub>L</sub>)]</span><span class=\"math-block\"><i>R</i><sub>in</sub>' = <span class=\"frac\"><span><i>v</i><sub>i</sub></span><span><i>i</i><sub>f</sub></span></span> = <span class=\"frac\"><span><i>R</i><sub>f</sub> + (<i>R</i><sub>2</sub> ∥ <i>R</i><sub>L</sub>)</span><span>1 + <i>g</i><sub>m</sub>(<i>R</i><sub>2</sub> ∥ <i>R</i><sub>L</sub>)</span></span> &rArr; <i>R</i><sub>in</sub> = <i>R</i><sub>1</sub> ∥ <span class=\"big\">[</span><span class=\"frac\"><span><i>R</i><sub>f</sub> + (<i>R</i><sub>2</sub> ∥ <i>R</i><sub>L</sub>)</span><span>1 + <i>g</i><sub>m</sub>(<i>R</i><sub>2</sub> ∥ <i>R</i><sub>L</sub>)</span></span><span class=\"big\">]</span></span><b>(ii) 推導 <i>A</i><sub>vo</sub>：</b> 令 <span class=\"math\"><i>R</i><sub>L</sub> = ∞</span>，由輸出端 KCL 得 <span class=\"math\"><i>i</i><sub>f</sub> = <i>g</i><sub>m</sub><i>v</i><sub>i</sub> + <i>v</i><sub>o</sub> / <i>R</i><sub>2</sub></span>，代入 <span class=\"math\"><i>v</i><sub>i</sub> = <i>i</i><sub>f</sub><i>R</i><sub>f</sub> + <i>v</i><sub>o</sub></span>：<span class=\"math-block\"><i>v</i><sub>i</sub>(1 − <i>g</i><sub>m</sub><i>R</i><sub>f</sub>) = <i>v</i><sub>o</sub><span class=\"big\">(</span>1 + <span class=\"frac\"><span><i>R</i><sub>f</sub></span><span><i>R</i><sub>2</sub></span></span><span class=\"big\">)</span> &rArr; <i>A</i><sub>vo</sub> = <span class=\"frac\"><span>1 − <i>g</i><sub>m</sub><i>R</i><sub>f</sub></span><span>1 + <i>R</i><sub>f</sub>/<i>R</i><sub>2</sub></span></span> = −<i>g</i><sub>m</sub><i>R</i><sub>2</sub> <span class=\"frac\"><span>1 − 1/(<i>g</i><sub>m</sub><i>R</i><sub>f</sub>)</span><span>1 + (<i>R</i><sub>2</sub>/<i>R</i><sub>f</sub>)</span></span></span><b>(iii) 推導 <i>R</i><sub>o</sub>：</b> 求 <i>R</i><sub>o</sub> 時將 <span class=\"math\"><i>v</i><sub>i</sub></span> 短路（<span class=\"math\"><i>v</i><sub>i</sub> = 0</span>），受控源 <span class=\"math\"><i>g</i><sub>m</sub><i>v</i><sub>i</sub> = 0</span>（開路），故由輸出端看入僅見 <i>R</i><sub>2</sub> 與 <i>R</i><sub>f</sub> 並聯：<span class=\"math\"><i>R</i><sub>o</sub> = <i>R</i><sub>2</sub> ∥ <i>R</i><sub>f</sub></span>。"
          },
          {
            "title": "步驟 2：代入數值並比較有無 <i>R</i><sub>f</sub> 的差異",
            "html": "代入 <span class=\"math\"><i>R</i><sub>1</sub> = 100 kΩ</span>、<span class=\"math\"><i>R</i><sub>f</sub> = 1000 kΩ</span>、<span class=\"math\"><i>g</i><sub>m</sub> = 100 mA/V</span>、<span class=\"math\"><i>R</i><sub>2</sub> = 0.1 kΩ</span>、<span class=\"math\"><i>R</i><sub>L</sub> = 1 kΩ</span>：<span class=\"math-block\"><i>R</i><sub>in</sub> = 100 ∥ <span class=\"frac\"><span>1000 + (0.1 ∥ 1)</span><span>1 + 100(0.1 ∥ 1)</span></span> = 100 ∥ 99.1 = <b>49.8 kΩ</b> &emsp;（無 <i>R</i><sub>f</sub> 時為 100 kΩ）</span><span class=\"math-block\"><i>A</i><sub>vo</sub> = −100 × 0.1 × <span class=\"frac\"><span>1 − 1/(100 × 1000)</span><span>1 + 0.1/1000</span></span> &sime; <b>−10 V/V</b> &emsp;（無 <i>R</i><sub>f</sub> 時為 −10 V/V）</span><span class=\"math-block\"><i>R</i><sub>o</sub> = 0.1 ∥ 1000 &sime; 0.1 kΩ = <b>100 Ω</b> &emsp;（無 <i>R</i><sub>f</sub> 時為 100 Ω）</span>顯然唯一受到 <i>R</i><sub>f</sub> 顯著影響的參數是 <b><i>R</i><sub>in</sub></b>（縮減為原本的一半！）。"
          },
          {
            "title": "步驟 3：計算 <i>R</i><sub>sig</sub> = 100 kΩ 時的總電壓增益 <i>G</i><sub>v</sub>",
            "html": "利用 <span class=\"math\"><i>G</i><sub>v</sub> = [<i>R</i><sub>in</sub>/(<i>R</i><sub>in</sub> + <i>R</i><sub>sig</sub>)] <i>A</i><sub>vo</sub> [<i>R</i><sub>L</sub>/(<i>R</i><sub>L</sub> + <i>R</i><sub>o</sub>)]</span>：<br>有 <span class=\"math\"><i>R</i><sub>f</sub></span> 時：<span class=\"math-block\"><i>G</i><sub>v</sub> = <span class=\"frac\"><span>49.8</span><span>49.8 + 100</span></span> × (−10) × <span class=\"frac\"><span>1</span><span>1 + 0.1</span></span> = <b>−3 V/V</b></span>無 <span class=\"math\"><i>R</i><sub>f</sub></span> 時：<span class=\"math-block\"><i>G</i><sub>v</sub> = <span class=\"frac\"><span>100</span><span>100 + 100</span></span> × (−10) × <span class=\"frac\"><span>1</span><span>1 + 0.1</span></span> = <b>−4.5 V/V</b></span>"
          }
        ],
        "pitfalls": [
          "<b>別把 <i>R</i><sub>o</sub> 和 <i>R</i><sub>out</sub> 搞混：</b> 求 <i>R</i><sub>o</sub> 時是將 <i>v</i><sub>i</sub> 短路（不是 <i>v</i><sub>sig</sub> 短路！），所以 <i>g</i><sub>m</sub><i>v</i><sub>i</sub> 必定歸零，<i>R</i><sub>o</sub> 就只是簡單的 <i>R</i><sub>2</sub> ∥ <i>R</i><sub>f</sub>。",
          "<b>單位換算小心：</b> <i>R</i><sub>f</sub> = 1 MΩ = 1000 kΩ，<i>R</i><sub>2</sub> = 100 Ω = 0.1 kΩ，全部統一用 kΩ 與 mA/V 才不會在 <i>g</i><sub>m</sub><i>R</i><sub>f</sub> = 100 × 1000 = 10<sup>5</sup> 上算錯。"
        ],
        "finalAnswer": "R_in = 49.8 kΩ, A_vo ≃ −10 V/V, R_o ≃ 100 Ω；受 R_f 影響最大者為 R_in（減半）；有 R_f 時 G_v = −3 V/V，無 R_f 時 G_v = −4.5 V/V"
      }
    },
    {
      "id": "p6.74",
      "kind": "problem",
      "number": "6.74",
      "section": "6.3",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "共源極 CS",
        "有載總電壓增益 G_v",
        "無輸入衰減特性"
      ],
      "keywords": "6.74 MOSFET CS amplifier 1M source 10k load g_m 2 mA/V R_D 10k G_v -10 V/V 共源極 總電壓增益",
      "enProblem": "Calculate the overall voltage gain of a CS amplifier fed with a 1-MΩ source and connected to a 10-kΩ load. The MOSFET has <span class=\"math\"><i>g</i><sub>m</sub> = 2 mA/V</span>, and a drain resistance <span class=\"math\"><i>R</i><sub>D</sub> = 10 kΩ</span> is utilized.",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_72.webp",
          "caption": "原題電路圖 Figure P6.72"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_73.webp",
          "caption": "原題電路圖 Figure P6.73"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_74_prob.webp",
          "caption": "課本原題 Problem 6.74"
        },
        {
          "src": "./assets/electronics-ch6/p6_74_prob_2.webp",
          "caption": "課本原題 Problem 6.74（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_74_prob.webp",
          "caption": "課本原題 Problem 6.74"
        },
        {
          "src": "./assets/electronics-ch6/p6_74_prob_2.webp",
          "caption": "課本原題 Problem 6.74（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_72.webp",
          "caption": "原題電路圖 Figure P6.72"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_73.webp",
          "caption": "原題電路圖 Figure P6.73"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_74_sol.webp",
          "caption": "官方解答手冊 6.74"
        }
      ],
      "zhTranslation": "一個共源極（CS）放大器由內阻為 <span class=\"math\">1 MΩ</span> 的訊號源推動，並接上 <span class=\"math\">10 kΩ</span> 的負載電阻。已知該 MOSFET 的轉導 <span class=\"math\"><i>g</i><sub>m</sub> = 2 mA/V</span>，且使用汲極電阻 <span class=\"math\"><i>R</i><sub>D</sub> = 10 kΩ</span>，試計算其總電壓增益 <span class=\"math\"><i>G</i><sub>v</sub></span>。",
      "zhHint": "先檢查 MOSFET 閘極輸入端有無偏壓分壓電阻 <i>R</i><sub>G</sub>；若無，則 <i>R</i><sub>in</sub> = ∞，1 MΩ 的訊號源內阻完全不會造成壓降。",
      "zhGuide": {
        "concept": "基本共源極放大器因具有無窮大的閘極輸入電阻（<i>R</i><sub>in</sub> = ∞），面對高達 1 MΩ 的高內阻訊號源仍能維持 100% 的輸入耦合（<i>v</i><sub>gs</sub> = <i>v</i><sub>sig</sub>），因此總增益直接等於有載增益 −<i>g</i><sub>m</sub>(<i>R</i><sub>D</sub> ∥ <i>R</i><sub>L</sub>)。",
        "steps": [
          {
            "title": "步驟 1：確認輸入耦合比例",
            "html": "題目條件為 <span class=\"math\"><i>R</i><sub>sig</sub> = 1 MΩ</span>、<span class=\"math\"><i>R</i><sub>L</sub> = 10 kΩ</span>、<span class=\"math\"><i>g</i><sub>m</sub> = 2 mA/V</span>、<span class=\"math\"><i>R</i><sub>D</sub> = 10 kΩ</span>。因 MOSFET 閘極輸入電阻無窮大（<span class=\"math\"><i>R</i><sub>in</sub> = ∞</span>），訊號源內阻 <span class=\"math\"><i>R</i><sub>sig</sub> = 1 MΩ</span> 上沒有電流流過，故 <span class=\"math\"><i>v</i><sub>gs</sub> = <i>v</i><sub>sig</sub></span>。"
          },
          {
            "title": "步驟 2：計算總電壓增益 <i>G</i><sub>v</sub>",
            "html": "輸出端等效負載為 <span class=\"math\"><i>R</i><sub>D</sub> ∥ <i>R</i><sub>L</sub></span>，直接代入 CS 增益公式：<span class=\"math-block\"><i>G</i><sub>v</sub> = −<i>g</i><sub>m</sub>(<i>R</i><sub>D</sub> ∥ <i>R</i><sub>L</sub>) = −2 mA/V × (10 kΩ ∥ 10 kΩ) = −2 × 5 = <b>−10 V/V</b></span>"
          }
        ],
        "pitfalls": [
          "<b>別誤將 <i>R</i><sub>sig</sub> 納入分壓：</b> 只有當題目另外接了閘極偏壓電阻 <i>R</i><sub>G</sub>（使 <i>R</i><sub>in</sub> = <i>R</i><sub>G</sub> 有限值）時，1 MΩ 才會造成嚴重衰減；單純的基本 CS 組態 <i>R</i><sub>in</sub> = ∞，<i>R</i><sub>sig</sub> 不影響 <i>G</i><sub>v</sub>。"
        ],
        "finalAnswer": "G_v = −10 V/V"
      }
    },
    {
      "id": "p6.75",
      "kind": "problem",
      "number": "6.75",
      "section": "6.3",
      "ready": true,
      "essential": false,
      "design": true,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "共源極 CS 設計",
        "偏壓電流 I_D",
        "增益與輸出擺幅取捨"
      ],
      "keywords": "6.75 MOSFET CS amplifier design V_OV 0.25V R_L 15k R_D 2R_L G_v -10 V/V g_m I_D 125uA -7.5 V/V 共源極 設計 輸出擺幅",
      "enProblem": "A common-source amplifier utilizes a MOSFET operated at <span class=\"math\"><i>V</i><sub>OV</sub> = 0.25 V</span>. The amplifier feeds a load resistance <span class=\"math\"><i>R</i><sub>L</sub> = 15 kΩ</span>. The designer selects <span class=\"math\"><i>R</i><sub>D</sub> = 2<i>R</i><sub>L</sub></span>. If it is required to realize an overall voltage gain <span class=\"math\"><i>G</i><sub>v</sub></span> of −10 V/V, what <span class=\"math\"><i>g</i><sub>m</sub></span> is needed? Also specify the bias current <span class=\"math\"><i>I</i><sub>D</sub></span>. If, to increase the output signal swing, <span class=\"math\"><i>R</i><sub>D</sub></span> is reduced to <span class=\"math\"><i>R</i><sub>D</sub> = <i>R</i><sub>L</sub></span>, what does <span class=\"math\"><i>G</i><sub>v</sub></span> become?",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_75_prob.webp",
          "caption": "課本原題 Problem 6.75"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_75_prob.webp",
          "caption": "課本原題 Problem 6.75"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_75_sol.webp",
          "caption": "官方解答手冊 6.75"
        }
      ],
      "zhTranslation": "設計一個共源極（CS）放大器，使用操作於過驅動電壓 <span class=\"math\"><i>V</i><sub>OV</sub> = 0.25 V</span> 的 MOSFET，並推動負載電阻 <span class=\"math\"><i>R</i><sub>L</sub> = 15 kΩ</span>。設計者選取 <span class=\"math\"><i>R</i><sub>D</sub> = 2<i>R</i><sub>L</sub></span>。<br>(1) 若要求實現總電壓增益 <span class=\"math\"><i>G</i><sub>v</sub> = −10 V/V</span>，則需要多大的 <span class=\"math\"><i>g</i><sub>m</sub></span>？並請指定直流偏壓電流 <span class=\"math\"><i>I</i><sub>D</sub></span>。<br>(2) 若為了增加輸出訊號擺幅而將 <span class=\"math\"><i>R</i><sub>D</sub></span> 減小為 <span class=\"math\"><i>R</i><sub>D</sub> = <i>R</i><sub>L</sub></span>，則 <span class=\"math\"><i>G</i><sub>v</sub></span> 會變為多少？",
      "zhHint": "由 <i>G</i><sub>v</sub> = −<i>g</i><sub>m</sub>(<i>R</i><sub>D</sub> ∥ <i>R</i><sub>L</sub>) 反推所需的 <i>g</i><sub>m</sub>，再透過 <i>g</i><sub>m</sub> = 2<i>I</i><sub>D</sub>/<i>V</i><sub>OV</sub> 定出 <i>I</i><sub>D</sub>；最後在 <i>g</i><sub>m</sub> 不變下更換 <i>R</i><sub>D</sub> 即可求新增益。",
      "zhGuide": {
        "concept": "在固定 <i>V</i><sub>OV</sub> 與 <i>R</i><sub>L</sub> 下設計 CS 放大器時，選較大的 <i>R</i><sub>D</sub>（如 2<i>R</i><sub>L</sub>）雖能以較低 <i>g</i><sub>m</sub> 與 <i>I</i><sub>D</sub> 達成增益需求，但直流壓降 <i>I</i><sub>D</sub><i>R</i><sub>D</sub> 較大、會壓縮輸出擺幅；減小 <i>R</i><sub>D</sub> 則可換取較大的線性擺幅，代價是增益下降。",
        "steps": [
          {
            "title": "步驟 1：由目標增益 <i>G</i><sub>v</sub> 求出所需轉導 <i>g</i><sub>m</sub>",
            "html": "已知 <span class=\"math\"><i>R</i><sub>L</sub> = 15 kΩ</span>，選取 <span class=\"math\"><i>R</i><sub>D</sub> = 2<i>R</i><sub>L</sub> = 30 kΩ</span>。代入 CS 總增益公式：<span class=\"math-block\"><i>G</i><sub>v</sub> = −<i>g</i><sub>m</sub>(<i>R</i><sub>D</sub> ∥ <i>R</i><sub>L</sub>) &rArr; −10 = −<i>g</i><sub>m</sub>(30 ∥ 15) = −10<i>g</i><sub>m</sub> &rArr; <i>g</i><sub>m</sub> = <b>1 mA/V</b></span>"
          },
          {
            "title": "步驟 2：指定所需的直流偏壓電流 <i>I</i><sub>D</sub>",
            "html": "已知 <span class=\"math\"><i>V</i><sub>OV</sub> = 0.25 V</span>，利用 <span class=\"math\"><i>g</i><sub>m</sub> = 2<i>I</i><sub>D</sub> / <i>V</i><sub>OV</sub></span> 求解 <span class=\"math\"><i>I</i><sub>D</sub></span>：<span class=\"math-block\">1 = <span class=\"frac\"><span>2 × <i>I</i><sub>D</sub></span><span>0.25</span></span> &rArr; <i>I</i><sub>D</sub> = <b>0.125 mA = 125 μA</b></span>"
          },
          {
            "title": "步驟 3：求 <i>R</i><sub>D</sub> 減為 <i>R</i><sub>L</sub> 後的新總增益 <i>G</i><sub>v</sub>",
            "html": "維持同一顆電晶體與偏壓電流（<span class=\"math\"><i>g</i><sub>m</sub> = 1 mA/V</span> 不變），將 <span class=\"math\"><i>R</i><sub>D</sub></span> 降至 <span class=\"math\">15 kΩ</span>：<span class=\"math-block\"><i>G</i><sub>v</sub> = −<i>g</i><sub>m</sub>(<i>R</i><sub>D</sub> ∥ <i>R</i><sub>L</sub>) = −1 × (15 ∥ 15) = <b>−7.5 V/V</b></span>"
          }
        ],
        "pitfalls": [
          "<b>設計直覺整理：</b> 把 <i>R</i><sub>D</sub> 從 2<i>R</i><sub>L</sub> 降成 <i>R</i><sub>L</sub> 時，有效負載從 (2/3)<i>R</i><sub>L</sub> 變成 (1/2)<i>R</i><sub>L</sub>，因此增益大小直接縮為原本的 (1/2)/(2/3) = 3/4 倍（10 → 7.5 V/V），但汲極直流壓降 <i>I</i><sub>D</sub><i>R</i><sub>D</sub> 減半，有效增加了飽和區擺幅餘裕。"
        ],
        "finalAnswer": "g_m = 1 mA/V, I_D = 0.125 mA (125 μA); R_D = R_L 時 G_v = −7.5 V/V"
      }
    },
    {
      "id": "p6.76",
      "kind": "problem",
      "number": "6.76",
      "section": "6.3",
      "ready": true,
      "essential": false,
      "design": true,
      "difficulty": 1,
      "devices": [
        "BJT"
      ],
      "topics": [
        "共射極 CE",
        "增益靈敏度與 β 變異",
        "偏壓電流設計"
      ],
      "keywords": "6.76 BJT CE amplifier beta variability sensitivity overall gain Gv IC 共射極 增益 變異 穩定度",
      "enProblem": "<p>In this problem we investigate the effect of the inevitable variability of β on the realized gain of the CE amplifier. For this purpose, use the overall gain expression in Eq. (6.114).</p><p><span class=\"math\">|<i>G</i><sub>v</sub>| = <span class=\"frac\"><span><i>R</i>′<sub>L</sub></span><span>(<span class=\"frac\"><span><i>R</i><sub>sig</sub></span><span>β</span></span>) + (<span class=\"frac\"><span>1</span><span><i>g</i><sub>m</sub></span></span>)</span></span></span></p><p>where <span class=\"math\"><i>R</i>′<sub>L</sub> = <i>R</i><sub>L</sub> ∥ <i>R</i><sub>C</sub></span>.</p><p>Consider the case <span class=\"math\"><i>R</i>′<sub>L</sub> = 10 kΩ</span> and <span class=\"math\"><i>R</i><sub>sig</sub> = 10 kΩ</span>, and let the BJT be biased at <span class=\"math\"><i>I</i><sub>C</sub> = 1 mA</span>. The BJT has a nominal β of 100.</p><div class=\"en-subparts\"><div><b>(a)</b> What is the nominal value of <span class=\"math\">|<i>G</i><sub>v</sub>|</span>?</div><div><b>(b)</b> If β can be anywhere between 50 and 150, what is the corresponding range of <span class=\"math\">|<i>G</i><sub>v</sub>|</span>?</div><div><b>(c)</b> If in a particular design, it is required to maintain <span class=\"math\">|<i>G</i><sub>v</sub>|</span> within ±20% of its nominal value, what is the maximum allowable range of β?</div><div><b>(d)</b> If it is not possible to restrict β to the range found in (c), and the designer has to contend with β in the range 50 to 150, what value of bias current <span class=\"math\"><i>I</i><sub>C</sub></span> would result in <span class=\"math\">|<i>G</i><sub>v</sub>|</span> falling in a range of ±20% of a new nominal value? What is the nominal value of <span class=\"math\">|<i>G</i><sub>v</sub>|</span> in this case?</div></div>",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_76_prob.webp",
          "caption": "課本原題 Problem 6.76"
        },
        {
          "src": "./assets/electronics-ch6/p6_76_prob_2.webp",
          "caption": "課本原題 Problem 6.76（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_76_prob.webp",
          "caption": "課本原題 Problem 6.76"
        },
        {
          "src": "./assets/electronics-ch6/p6_76_prob_2.webp",
          "caption": "課本原題 Problem 6.76（續 2）"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_76_sol.webp",
          "caption": "官方解答手冊 6.76"
        },
        {
          "src": "./assets/electronics-ch6/p6_76_sol_2.webp",
          "caption": "官方解答手冊 6.76（續 2）"
        }
      ],
      "zhTranslation": "本題探討電晶體電流增益 <span class=\"math\"><i>β</i></span> 不可避免的變異對共射極（CE）放大器實際總增益的影響。請使用課本式 (6.114) 的總電壓增益表示式：<br><span class=\"math-block\">|<i>G</i><sub>v</sub>| = <span class=\"frac\"><span><i>R</i>′<sub>L</sub></span><span>(<i>R</i><sub>sig</sub> / <i>β</i>) + (1 / <i>g</i><sub>m</sub>)</span></span></span>其中 <span class=\"math\"><i>R</i>′<sub>L</sub> = <i>R</i><sub>L</sub> ∥ <i>R</i><sub>C</sub></span>。考慮 <span class=\"math\"><i>R</i>′<sub>L</sub> = 10 kΩ</span>、<span class=\"math\"><i>R</i><sub>sig</sub> = 10 kΩ</span>，且 BJT 偏壓於 <span class=\"math\"><i>I</i><sub>C</sub> = 1 mA</span>，BJT 的標稱值 <span class=\"math\"><i>β</i> = 100</span>。<br>(a) 試求 <span class=\"math\">|<i>G</i><sub>v</sub>|</span> 的標稱值為何？<br>(b) 若 <span class=\"math\"><i>β</i></span> 可能落於 50 至 150 之間的任意值，對應的 <span class=\"math\">|<i>G</i><sub>v</sub>|</span> 變化範圍為何？<br>(c) 若在某設計中要求 <span class=\"math\">|<i>G</i><sub>v</sub>|</span> 必須維持在其標稱值的 ±20% 以內，允許的 <span class=\"math\"><i>β</i></span> 最大範圍為何？<br>(d) 若無法將 <span class=\"math\"><i>β</i></span> 限制在 (c) 小題求得的範圍內，設計者必須面對 <span class=\"math\"><i>β</i></span> 落於 50 至 150 的情況，試問應選用何種偏壓電流 <span class=\"math\"><i>I</i><sub>C</sub></span> 才能使 <span class=\"math\">|<i>G</i><sub>v</sub>|</span> 落在新標稱值的 ±20% 範圍內？此時的新標稱值 <span class=\"math\">|<i>G</i><sub>v</sub>|</span> 為何？",
      "zhHint": "觀察分母中 <i>R</i><sub>sig</sub> / <i>β</i> 與 1 / <i>g</i><sub>m</sub> 的相對大小：當 1 / <i>g</i><sub>m</sub> 越大（即 <i>I</i><sub>C</sub> 越小），<i>β</i> 變異對總增益的影響就越小。",
      "zhGuide": {
        "concept": "CE 放大器的總增益對 <i>β</i> 的敏感度取決於分母兩項 (<i>R</i><sub>sig</sub> / <i>β</i>) 與 (1 / <i>g</i><sub>m</sub>) 的比例；降低偏壓電流 <i>I</i><sub>C</sub> 可增大 1 / <i>g</i><sub>m</sub>，以犧牲增益大小為代價來換取較佳的增益穩定度。",
        "steps": [
          {
            "title": "步驟 1：計算標稱轉導與 (a) 標稱總增益",
            "html": "當 <span class=\"math\"><i>I</i><sub>C</sub> = 1 mA</span>、室溫 <span class=\"math\"><i>V</i><sub>T</sub> = 0.025 V</span> 時：<span class=\"math-block\"><i>g</i><sub>m</sub> = <span class=\"frac\"><span><i>I</i><sub>C</sub></span><span><i>V</i><sub>T</sub></span></span> = <span class=\"frac\"><span>1 mA</span><span>0.025 V</span></span> = 40 mA/V&emsp;⇒&emsp;<span class=\"frac\"><span>1</span><span><i>g</i><sub>m</sub></span></span> = 0.025 kΩ</span>將標稱值 <span class=\"math\"><i>β</i> = 100</span>、<span class=\"math\"><i>R</i>′<sub>L</sub> = 10 kΩ</span>、<span class=\"math\"><i>R</i><sub>sig</sub> = 10 kΩ</span> 代入式 (6.114)：<span class=\"math-block\">|<i>G</i><sub>v</sub>|<sub>nominal</sub> = <span class=\"frac\"><span>10</span><span>(10 / 100) + 0.025</span></span> = <span class=\"frac\"><span>10</span><span>0.125</span></span> = <b>80 V/V</b></span>"
          },
          {
            "title": "步驟 2：求 (b) 當 β 在 50 至 150 之間的增益範圍",
            "html": "分別代入邊界值 <span class=\"math\"><i>β</i> = 50</span> 與 <span class=\"math\"><i>β</i> = 150</span>：<span class=\"math-block\"><i>β</i> = 50：|<i>G</i><sub>v</sub>|<sub>min</sub> = <span class=\"frac\"><span>10</span><span>(10 / 50) + 0.025</span></span> = <span class=\"frac\"><span>10</span><span>0.225</span></span> = <b>44.4 V/V</b></span><span class=\"math-block\"><i>β</i> = 150：|<i>G</i><sub>v</sub>|<sub>max</sub> = <span class=\"frac\"><span>10</span><span>(10 / 150) + 0.025</span></span> = <span class=\"frac\"><span>10</span><span>0.0917</span></span> = <b>109.1 V/V</b></span>因此 <span class=\"math\">|<i>G</i><sub>v</sub>|</span> 的變化範圍為 <b>44.4 V/V 至 109.1 V/V</b>。"
          },
          {
            "title": "步驟 3：求 (c) 增益維持 ±20% 時的允許 β 範圍",
            "html": "標稱值 80 V/V 的 ±20% 範圍為 <span class=\"math\">64 V/V</span> 至 <span class=\"math\">96 V/V</span>，反解對應的 <span class=\"math\"><i>β</i><sub>min</sub></span> 與 <span class=\"math\"><i>β</i><sub>max</sub></span>：<span class=\"math-block\">64 = <span class=\"frac\"><span>10</span><span>(10 / <i>β</i><sub>min</sub>) + 0.025</span></span>&emsp;⇒&emsp;<span class=\"frac\"><span>10</span><span><i>β</i><sub>min</sub></span></span> = 0.15625 − 0.025 = 0.13125&emsp;⇒&emsp;<i>β</i><sub>min</sub> = <b>76.2</b></span><span class=\"math-block\">96 = <span class=\"frac\"><span>10</span><span>(10 / <i>β</i><sub>max</sub>) + 0.025</span></span>&emsp;⇒&emsp;<span class=\"frac\"><span>10</span><span><i>β</i><sub>max</sub></span></span> = 0.10417 − 0.025 = 0.07917&emsp;⇒&emsp;<i>β</i><sub>max</sub> = <b>126.3</b></span>"
          },
          {
            "title": "步驟 4：求 (d) 調整 I_C 使 β ∈ [50, 150] 滿足 ±20% 規格",
            "html": "改變 <span class=\"math\"><i>I</i><sub>C</sub></span> 即改變分母中的 <span class=\"math\">1 / <i>g</i><sub>m</sub></span>（單位 kΩ）。新標稱值與最小增益（發生在 <span class=\"math\"><i>β</i> = 50</span>）分別為：<span class=\"math-block\">|<i>G</i><sub>v</sub>|<sub>nominal</sub> = <span class=\"frac\"><span>10</span><span>0.1 + (1 / <i>g</i><sub>m</sub>)</span></span>&emsp;，&emsp;|<i>G</i><sub>v</sub>|<sub>min</sub> = <span class=\"frac\"><span>10</span><span>0.2 + (1 / <i>g</i><sub>m</sub>)</span></span></span>令 <span class=\"math\">|<i>G</i><sub>v</sub>|<sub>min</sub> = 0.8 |<i>G</i><sub>v</sub>|<sub>nominal</sub></span>：<span class=\"math-block\"><span class=\"frac\"><span>8</span><span>0.1 + (1 / <i>g</i><sub>m</sub>)</span></span> = <span class=\"frac\"><span>10</span><span>0.2 + (1 / <i>g</i><sub>m</sub>)</span></span>&emsp;⇒&emsp;<span class=\"frac\"><span>1</span><span><i>g</i><sub>m</sub></span></span> = 0.3 kΩ&emsp;(<i>g</i><sub>m</sub> = 3.33 mA/V)</span>此時新標稱值為 <span class=\"math\">|<i>G</i><sub>v</sub>|<sub>nominal</sub> = 10 / (0.1 + 0.3) = <b>25 V/V</b></span>，最小增益為 <span class=\"math\">20 V/V</span>（−20%）。檢驗 <span class=\"math\"><i>β</i> = 150</span>：<span class=\"math-block\">|<i>G</i><sub>v</sub>|<sub>max</sub> = <span class=\"frac\"><span>10</span><span>(10 / 150) + 0.3</span></span> = 27.3 V/V &lt; 1.2 × 25 = 30 V/V</span>滿足 ±20% 規格！所需偏壓電流為：<span class=\"math-block\"><i>I</i><sub>C</sub> = <i>g</i><sub>m</sub> × <i>V</i><sub>T</sub> = 3.33 mA/V × 0.025 V = <b>0.083 mA</b></span>"
          }
        ],
        "pitfalls": [
          "<b>單位統一最不易算錯：</b> 將 <i>R</i>′<sub>L</sub>、<i>R</i><sub>sig</sub> 與 1 / <i>g</i><sub>m</sub> 全部統一用 <code>kΩ</code>（對應 <i>g</i><sub>m</sub> 用 <code>mA/V</code>），能大幅減少指數冪次誤算。",
          "<b>別忘了驗證上限 <i>β</i> = 150：</b> 因為分母是非線性反比關係，下限剛好 −20% 時上限不一定會超過 +20%，但題目要求在 ±20% 內，務必代回 <i>β</i> = 150 確認 27.3 V/V ≤ 30 V/V。"
        ],
        "finalAnswer": "(a) 80 V/V；(b) 44.4 V/V 至 109.1 V/V；(c) 76.2 ≤ β ≤ 126.3；(d) I_C = 0.083 mA，新標稱值 |G_v| = 25 V/V"
      }
    },
    {
      "id": "p6.77",
      "kind": "problem",
      "number": "6.77",
      "section": "6.3",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "共射極 CE",
        "兩級串級放大器",
        "級間負載效應"
      ],
      "keywords": "6.77 BJT cascade CE amplifier two-stage overall voltage gain hybrid-pi 共射極 串級 級聯 總增益",
      "enProblem": "<p>Two identical CE amplifiers are connected in cascade. The first stage is fed with a source <span class=\"math\"><i>v</i><sub>sig</sub></span> having a resistance <span class=\"math\"><i>R</i><sub>sig</sub> = 10 kΩ</span>. A load resistance <span class=\"math\"><i>R</i><sub>L</sub> = 10 kΩ</span> is connected to the collector of the second stage. Each BJT is biased at <span class=\"math\"><i>I</i><sub>C</sub> = 0.25 mA</span> and has <span class=\"math\">β = 100</span>. Each stage utilizes a collector resistance <span class=\"math\"><i>R</i><sub>C</sub> = 10 kΩ</span>.</p><div class=\"en-subparts\"><div><b>(a)</b> Sketch the equivalent circuit of the two-stage amplifier.</div><div><b>(b)</b> Find the overall voltage gain, <span class=\"math\"><i>v</i><sub>o</sub>/<i>v</i><sub>sig</sub></span>.</div></div>",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_77_prob.webp",
          "caption": "課本原題 Problem 6.77"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_77_prob.webp",
          "caption": "課本原題 Problem 6.77"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_77_sol.webp",
          "caption": "官方解答手冊 6.77"
        },
        {
          "src": "./assets/electronics-ch6/p6_77_sol_fig.webp",
          "caption": "官方解答附圖（Problem 6.77）"
        }
      ],
      "zhTranslation": "兩個相同的共射極（CE）放大器採串級（cascade）連接。第一級由具有內阻 <span class=\"math\"><i>R</i><sub>sig</sub> = 10 kΩ</span> 的訊號源 <span class=\"math\"><i>v</i><sub>sig</sub></span> 驅動，第二級的集極端接有負載電阻 <span class=\"math\"><i>R</i><sub>L</sub> = 10 kΩ</span>。每個 BJT 皆偏壓於 <span class=\"math\"><i>I</i><sub>C</sub> = 0.25 mA</span> 且 <span class=\"math\"><i>β</i> = 100</span>，每一級皆使用集極電阻 <span class=\"math\"><i>R</i><sub>C</sub> = 10 kΩ</span>。<br>(a) 繪出此兩級放大器的小訊號等效電路。<br>(b) 試求整體電壓增益 <span class=\"math\"><i>v</i><sub>o2</sub> / <i>v</i><sub>sig</sub></span>。",
      "zhHint": "採用混合 π（hybrid-π）模型畫出兩級串接電路，注意第一級的負載是「<i>R</i><sub>C1</sub> 並聯第二級的輸入電阻 <i>r</i><sub>π2</sub>」。",
      "zhGuide": {
        "concept": "多級串級放大器的總增益等於「輸入分壓比 × 第一級增益 × 第二級增益」，計算前級增益時必須把下一級的輸入電阻 <i>r</i><sub>π2</sub> 計入並聯負載。",
        "steps": [
          {
            "title": "步驟 1：(a) 繪製兩級 CE 串級小訊號等效電路",
            "html": "使用忽略 <span class=\"math\"><i>r</i><sub>o</sub></span> 的混合 π 等效模型（可對照官方解答附圖）：<br>1. 輸入端：<span class=\"math\"><i>v</i><sub>sig</sub></span> 串聯 <span class=\"math\"><i>R</i><sub>sig</sub> = 10 kΩ</span> 接至第一級輸入電阻 <span class=\"math\"><i>r</i><sub>π1</sub></span>，兩端跨壓為 <span class=\"math\"><i>v</i><sub>π1</sub></span>。<br>2. 第一級與級間：相依電流源 <span class=\"math\"><i>g</i><sub>m1</sub><i>v</i><sub>π1</sub></span> 向下流向地，集極並聯 <span class=\"math\"><i>R</i><sub>C1</sub></span> 與第二級輸入電阻 <span class=\"math\"><i>r</i><sub>π2</sub></span>，其上端電壓即為 <span class=\"math\"><i>v</i><sub>π2</sub></span>。<br>3. 第二級輸出：相依電流源 <span class=\"math\"><i>g</i><sub>m2</sub><i>v</i><sub>π2</sub></span> 向下流向地，集極並聯 <span class=\"math\"><i>R</i><sub>C2</sub></span> 與負載 <span class=\"math\"><i>R</i><sub>L</sub></span>，產生輸出電壓 <span class=\"math\"><i>v</i><sub>o</sub></span>（即 <span class=\"math\"><i>v</i><sub>o2</sub></span>）。"
          },
          {
            "title": "步驟 2：求兩級電晶體的小訊號參數",
            "html": "兩顆 BJT 條件相同，由 <span class=\"math\"><i>I</i><sub>C</sub> = 0.25 mA</span>、<span class=\"math\"><i>β</i> = 100</span> 與 <span class=\"math\"><i>V</i><sub>T</sub> = 0.025 V</span> 得：<span class=\"math-block\"><i>g</i><sub>m1</sub> = <i>g</i><sub>m2</sub> = <span class=\"frac\"><span><i>I</i><sub>C</sub></span><span><i>V</i><sub>T</sub></span></span> = <span class=\"frac\"><span>0.25 mA</span><span>0.025 V</span></span> = <b>10 mA/V</b></span><span class=\"math-block\"><i>r</i><sub>π1</sub> = <i>r</i><sub>π2</sub> = <span class=\"frac\"><span><i>β</i></span><span><i>g</i><sub>m</sub></span></span> = <span class=\"frac\"><span>100</span><span>10 mA/V</span></span> = <b>10 kΩ</b></span>"
          },
          {
            "title": "步驟 3：(b) 逐級計算分壓與電壓增益並相乘",
            "html": "依序計算訊號源分壓比、第一級增益與第二級增益：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>π1</sub></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span><i>r</i><sub>π1</sub></span><span><i>r</i><sub>π1</sub> + <i>R</i><sub>sig</sub></span></span> = <span class=\"frac\"><span>10</span><span>10 + 10</span></span> = <b>0.5 V/V</b></span><span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>π2</sub></span><span><i>v</i><sub>π1</sub></span></span> = −<i>g</i><sub>m1</sub>(<i>R</i><sub>C1</sub> ∥ <i>r</i><sub>π2</sub>) = −10 × (10 ∥ 10) = <b>−50 V/V</b></span><span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o2</sub></span><span><i>v</i><sub>π2</sub></span></span> = −<i>g</i><sub>m2</sub>(<i>R</i><sub>C2</sub> ∥ <i>R</i><sub>L</sub>) = −10 × (10 ∥ 10) = <b>−50 V/V</b></span>將三段增益相乘得整體電壓增益：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o2</sub></span><span><i>v</i><sub>sig</sub></span></span> = (−50) × (−50) × 0.5 = <b>1250 V/V</b></span>"
          }
        ],
        "pitfalls": [
          "<b>兩級負號會負負得正：</b> 每一級 CE 都是反相放大（各帶一個負號），兩級串接後整體增益為正值（+1250 V/V），代表輸出與輸入同相。",
          "<b>別漏掉級間負載效應：</b> 第一級的等效負載不是只有 <i>R</i><sub>C1</sub>，還必須並聯第二級的輸入電阻 <i>r</i><sub>π2</sub>；同樣的，輸入端也有 <i>r</i><sub>π1</sub> 與 <i>R</i><sub>sig</sub> 的分壓衰減。"
        ],
        "finalAnswer": "v_o2 / v_sig = 1250 V/V"
      }
    },
    {
      "id": "p6.78",
      "kind": "problem",
      "number": "6.78",
      "section": "6.3",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "共源極 CS",
        "源極退化電阻",
        "等效轉導"
      ],
      "keywords": "6.78 MOSFET CS source resistance effective transconductance gm Rs 共源極 源極電阻 等效轉導",
      "enProblem": "<p>A MOSFET connected in the CS configuration has a transconductance <span class=\"math\"><i>g</i><sub>m</sub> = 5 mA/V</span>. When a resistance <span class=\"math\"><i>R</i><sub>s</sub></span> is connected in the source lead, the effective transconductance is reduced to 2 mA/V. What do you estimate the value of <span class=\"math\"><i>R</i><sub>s</sub></span> to be?</p>",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_78_prob.webp",
          "caption": "課本原題 Problem 6.78"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_78_prob.webp",
          "caption": "課本原題 Problem 6.78"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_78_sol.webp",
          "caption": "官方解答手冊 6.78"
        }
      ],
      "zhTranslation": "一個接成共源極（CS）組態的 MOSFET 具有轉導 <span class=\"math\"><i>g</i><sub>m</sub> = 5 mA/V</span>。當源極接腳串入一個電阻 <span class=\"math\"><i>R</i><sub>s</sub></span> 後，其等效轉導下降為 <span class=\"math\">2 mA/V</span>。試估計電阻 <span class=\"math\"><i>R</i><sub>s</sub></span> 的數值為何？",
      "zhHint": "直接套用含源極退化電阻（source degeneration）的等效轉導公式 <i>g</i><sub>m,eff</sub> = <i>g</i><sub>m</sub> / (1 + <i>g</i><sub>m</sub><i>R</i><sub>s</sub>) 求解。",
      "zhGuide": {
        "concept": "在共源極 MOSFET 源極串接電阻 <i>R</i><sub>s</sub> 會引入局部負回授，使等效轉導從 <i>g</i><sub>m</sub> 縮小為 <i>g</i><sub>m</sub> / (1 + <i>g</i><sub>m</sub><i>R</i><sub>s</sub>)。",
        "steps": [
          {
            "title": "步驟 1：列出含源極電阻的等效轉導公式並求解 R_s",
            "html": "忽略通道長度調變效應（<span class=\"math\"><i>r</i><sub>o</sub> → ∞</span>）時，含源極電阻 <span class=\"math\"><i>R</i><sub>s</sub></span> 的等效轉導為：<span class=\"math-block\"><i>g</i><sub>m</sub>|<sub>effective</sub> = <span class=\"frac\"><span><i>g</i><sub>m</sub></span><span>1 + <i>g</i><sub>m</sub><i>R</i><sub>s</sub></span></span></span>代入題意 <span class=\"math\"><i>g</i><sub>m</sub> = 5 mA/V</span> 與 <span class=\"math\"><i>g</i><sub>m</sub>|<sub>effective</sub> = 2 mA/V</span>（電阻單位為 <span class=\"math\">kΩ</span>）：<span class=\"math-block\">2 = <span class=\"frac\"><span>5</span><span>1 + 5<i>R</i><sub>s</sub></span></span>&emsp;⇒&emsp;1 + 5<i>R</i><sub>s</sub> = 2.5&emsp;⇒&emsp;5<i>R</i><sub>s</sub> = 1.5</span><span class=\"math-block\"><i>R</i><sub>s</sub> = <b>0.3 kΩ = 300 Ω</b></span>"
          }
        ],
        "pitfalls": [
          "<b>單位換算檢查：</b> 當 <i>g</i><sub>m</sub> 以 <code>mA/V</code>（即 mS）代入時，求得的 <i>R</i><sub>s</sub> 單位自然是 <code>kΩ</code>（0.3 kΩ = 300 Ω），不要誤寫成 0.3 Ω。"
        ],
        "finalAnswer": "R_s = 0.3 kΩ = 300 Ω"
      }
    },
    {
      "id": "p6.79",
      "kind": "problem",
      "number": "6.79",
      "section": "6.3",
      "ready": true,
      "essential": false,
      "design": true,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "共源極 CS",
        "源極退化電阻",
        "電壓增益"
      ],
      "keywords": "6.79 NMOS CS amplifier source resistance voltage gain gm Rs 共源極 源極電阻 增益衰減",
      "enProblem": "<p>A CS amplifier using an NMOS transistor with <span class=\"math\"><i>g</i><sub>m</sub> = 2 mA/V</span> is found to have an overall voltage gain of −10 V/V. What value should a resistance <span class=\"math\"><i>R</i><sub>s</sub></span> inserted in the source lead have to reduce the overall voltage gain to −5 V/V?</p>",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_79_prob.webp",
          "caption": "課本原題 Problem 6.79"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_79_prob.webp",
          "caption": "課本原題 Problem 6.79"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_79_sol.webp",
          "caption": "官方解答手冊 6.79"
        }
      ],
      "zhTranslation": "一個採用 NMOS 電晶體（<span class=\"math\"><i>g</i><sub>m</sub> = 2 mA/V</span>）的共源極（CS）放大器，測得其總電壓增益為 <span class=\"math\">−10 V/V</span>。若欲將總電壓增益降至 <span class=\"math\">−5 V/V</span>，應在源極接腳串入多大的電阻 <span class=\"math\"><i>R</i><sub>s</sub></span>？",
      "zhHint": "加入 <i>R</i><sub>s</sub> 後，MOSFET 閘極輸入電阻仍為無窮大，故總增益量值單純縮小為原來的 1 / (1 + <i>g</i><sub>m</sub><i>R</i><sub>s</sub>) 倍。",
      "zhGuide": {
        "concept": "因為 MOSFET 閘極沒有直流或小訊號輸入電流，加入 <i>R</i><sub>s</sub> 不會改變輸入端分壓比，總電壓增益僅按因子 (1 + <i>g</i><sub>m</sub><i>R</i><sub>s</sub>) 等比例縮小。",
        "steps": [
          {
            "title": "步驟 1：利用增益縮小因子求解 R_s",
            "html": "無源極電阻時，總增益為 <span class=\"math\"><i>G</i><sub>v0</sub> = −<i>g</i><sub>m</sub><i>R</i>′<sub>L</sub> = −10 V/V</span>。加入源極電阻 <span class=\"math\"><i>R</i><sub>s</sub></span> 後（忽略 <span class=\"math\"><i>r</i><sub>o</sub></span>）：<span class=\"math-block\"><i>G</i><sub>v</sub> = −<span class=\"frac\"><span><i>g</i><sub>m</sub><i>R</i>′<sub>L</sub></span><span>1 + <i>g</i><sub>m</sub><i>R</i><sub>s</sub></span></span> = <span class=\"frac\"><span><i>G</i><sub>v0</sub></span><span>1 + <i>g</i><sub>m</sub><i>R</i><sub>s</sub></span></span></span>欲使增益從 <span class=\"math\">−10 V/V</span> 減半為 <span class=\"math\">−5 V/V</span>，衰減因子必須為 2：<span class=\"math-block\">1 + <i>g</i><sub>m</sub><i>R</i><sub>s</sub> = 2&emsp;⇒&emsp;<i>g</i><sub>m</sub><i>R</i><sub>s</sub> = 1</span>代入 <span class=\"math\"><i>g</i><sub>m</sub> = 2 mA/V</span>：<span class=\"math-block\"><i>R</i><sub>s</sub> = <span class=\"frac\"><span>1</span><span><i>g</i><sub>m</sub></span></span> = <span class=\"frac\"><span>1</span><span>2 mA/V</span></span> = <b>0.5 kΩ</b>（即 500 Ω）</span>"
          }
        ],
        "pitfalls": [
          "<b>CS 與 CE 的關鍵差異：</b> CS 放大器因 <i>R</i><sub>in</sub> 幾乎無窮大，不需知道 <i>R</i><sub>sig</sub> 或 <i>R</i>′<sub>L</sub> 即可直接用 (1 + <i>g</i><sub>m</sub><i>R</i><sub>s</sub>) 求增益減半條件；若是 BJT CE 放大器，加入 <i>R</i><sub>e</sub> 還會同時提高 <i>R</i><sub>in</sub> 而影響輸入分壓比。"
        ],
        "finalAnswer": "R_s = 0.5 kΩ (500 Ω)"
      }
    },
    {
      "id": "p6.80",
      "kind": "problem",
      "number": "6.80",
      "section": "6.3",
      "ready": true,
      "essential": false,
      "design": true,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "共射極 CE",
        "射極退化電阻",
        "放大器設計與訊號擺幅"
      ],
      "keywords": "6.80 BJT CE amplifier emitter resistance Re Rin bias current IC Gv peak amplitude 共射極 射極電阻 設計",
      "enProblem": "<p>Design a CE amplifier with a resistance <span class=\"math\"><i>R</i><sub>e</sub></span> in the emitter to meet the following specifications:</p><div class=\"en-subparts\"><div><b>(i)</b> Input resistance <span class=\"math\"><i>R</i><sub>in</sub> = 15 kΩ</span>.</div><div><b>(ii)</b> When fed from a signal source with a peak amplitude of 0.15 V and a source resistance of 30 kΩ, the peak amplitude of <span class=\"math\"><i>v</i><sub>o</sub></span> is 5 mV.</div></div><p>Specify <span class=\"math\"><i>R</i><sub>e</sub></span> and the bias current <span class=\"math\"><i>I</i><sub>C</sub></span>. The BJT has <span class=\"math\">β = 74</span>. If the total resistance in the collector is 6 kΩ, find the overall voltage gain <span class=\"math\"><i>G</i><sub>v</sub></span>, and the peak amplitude of the output signal <span class=\"math\"><i>v</i><sub>o</sub></span>.</p>",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_80_prob.webp",
          "caption": "課本原題 Problem 6.80"
        },
        {
          "src": "./assets/electronics-ch6/p6_80_prob_2.webp",
          "caption": "課本原題 Problem 6.80（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_80_prob.webp",
          "caption": "課本原題 Problem 6.80"
        },
        {
          "src": "./assets/electronics-ch6/p6_80_prob_2.webp",
          "caption": "課本原題 Problem 6.80（續 2）"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_80_sol.webp",
          "caption": "官方解答手冊 6.80"
        }
      ],
      "zhTranslation": "試設計一個在射極端含有電阻 <span class=\"math\"><i>R</i><sub>e</sub></span> 的共射極（CE）放大器，以滿足下列規格：<br>(i) 輸入電阻 <span class=\"math\"><i>R</i><sub>in</sub> = 15 kΩ</span>。<br>(ii) 當由峰值振幅為 <span class=\"math\">0.15 V</span>、訊號源電阻為 <span class=\"math\">30 kΩ</span> 的訊號源驅動時，<span class=\"math\"><i>v</i><sub>π</sub></span> 的峰值振幅為 <span class=\"math\">5 mV</span>。<br>請決定 <span class=\"math\"><i>R</i><sub>e</sub></span> 與偏壓電流 <span class=\"math\"><i>I</i><sub>C</sub></span> 的數值，已知 BJT 的 <span class=\"math\"><i>β</i> = 74</span>。若集極端的總電阻為 <span class=\"math\">6 kΩ</span>，試求總電壓增益 <span class=\"math\"><i>G</i><sub>v</sub></span> 與輸出訊號 <span class=\"math\"><i>v</i><sub>o</sub></span> 的峰值振幅。",
      "zhHint": "先用 <i>R</i><sub>in</sub> = (<i>β</i> + 1)(<i>r</i><sub>e</sub> + <i>R</i><sub>e</sub>) 求出總射極電阻 (<i>r</i><sub>e</sub> + <i>R</i><sub>e</sub>)，再利用兩段分壓關係反推出 <i>r</i><sub>e</sub> 佔比。",
      "zhGuide": {
        "concept": "含射極電阻 <i>R</i><sub>e</sub> 的 CE 放大器中，基極看入電阻為 (<i>β</i> + 1)(<i>r</i><sub>e</sub> + <i>R</i><sub>e</sub>)，而跨於 b-e 接面的 <i>v</i><sub>π</sub> 僅分得射極總電壓中的 <i>r</i><sub>e</sub> / (<i>r</i><sub>e</sub> + <i>R</i><sub>e</sub>) 比例，此比例決定線性度與偏壓電流。",
        "steps": [
          {
            "title": "步驟 1：由輸入電阻規格求總射極電阻 (r_e + R_e)",
            "html": "已知 <span class=\"math\"><i>β</i> = 74</span>（故 <span class=\"math\"><i>β</i> + 1 = 75</span>）且 <span class=\"math\"><i>R</i><sub>in</sub> = 15 kΩ</span>：<span class=\"math-block\"><i>R</i><sub>in</sub> = (<i>β</i> + 1)(<i>r</i><sub>e</sub> + <i>R</i><sub>e</sub>)&emsp;⇒&emsp;15 kΩ = 75(<i>r</i><sub>e</sub> + <i>R</i><sub>e</sub>)</span><span class=\"math-block\"><i>r</i><sub>e</sub> + <i>R</i><sub>e</sub> = <span class=\"frac\"><span>15 kΩ</span><span>75</span></span> = <b>200 Ω</b></span>"
          },
          {
            "title": "步驟 2：由 v_π 振幅限制求 r_e、I_C 與 R_e",
            "html": "訊號源峰值 <span class=\"math\"><i>v̂</i><sub>sig</sub> = 0.15 V = 150 mV</span>，經過輸入端分壓 <span class=\"math\"><i>R</i><sub>in</sub> / (<i>R</i><sub>in</sub> + <i>R</i><sub>sig</sub>)</span> 到達基極後，再於射極路徑 <span class=\"math\"><i>r</i><sub>e</sub></span> 與 <span class=\"math\"><i>R</i><sub>e</sub></span> 之間分壓得到 <span class=\"math\"><i>v̂</i><sub>π</sub></span>：<span class=\"math-block\"><i>v̂</i><sub>π</sub> = <i>v̂</i><sub>sig</sub> × <span class=\"frac\"><span><i>R</i><sub>in</sub></span><span><i>R</i><sub>in</sub> + <i>R</i><sub>sig</sub></span></span> × <span class=\"frac\"><span><i>r</i><sub>e</sub></span><span><i>r</i><sub>e</sub> + <i>R</i><sub>e</sub></span></span></span>代入數值 <span class=\"math\"><i>v̂</i><sub>π</sub> = 5 mV</span>、<span class=\"math\"><i>R</i><sub>in</sub> = 15 kΩ</span>、<span class=\"math\"><i>R</i><sub>sig</sub> = 30 kΩ</span>：<span class=\"math-block\">5 = 150 × <span class=\"frac\"><span>15</span><span>15 + 30</span></span> × <span class=\"frac\"><span><i>r</i><sub>e</sub></span><span><i>r</i><sub>e</sub> + <i>R</i><sub>e</sub></span></span> = 50 × <span class=\"frac\"><span><i>r</i><sub>e</sub></span><span><i>r</i><sub>e</sub> + <i>R</i><sub>e</sub></span></span>&emsp;⇒&emsp;<span class=\"frac\"><span><i>r</i><sub>e</sub></span><span><i>r</i><sub>e</sub> + <i>R</i><sub>e</sub></span></span> = 0.1</span>結合 <span class=\"math\"><i>r</i><sub>e</sub> + <i>R</i><sub>e</sub> = 200 Ω</span>，可得：<span class=\"math-block\"><i>r</i><sub>e</sub> = 0.1 × 200 Ω = <b>20 Ω</b>&emsp;，&emsp;<i>R</i><sub>e</sub> = 200 − 20 = <b>180 Ω</b></span>由 <span class=\"math\"><i>r</i><sub>e</sub> = <i>V</i><sub>T</sub> / <i>I</i><sub>E</sub></span> 求得偏壓電流（取 <span class=\"math\"><i>V</i><sub>T</sub> = 25 mV</span>）：<span class=\"math-block\"><i>I</i><sub>E</sub> = <span class=\"frac\"><span>25 mV</span><span>20 Ω</span></span> = 1.25 mA&emsp;⇒&emsp;<i>I</i><sub>C</sub> ≃ <i>I</i><sub>E</sub> = <b>1.25 mA</b></span>"
          },
          {
            "title": "步驟 3：求總電壓增益 G_v 與輸出訊號峰值 v̂_o",
            "html": "已知集極端總電阻為 <span class=\"math\">6 kΩ</span>，且 <span class=\"math\"><i>α</i> = 74 / 75 ≈ 0.987 ≈ 0.99</span>（官方解答採 <span class=\"math\"><i>α</i> ≈ 0.99</span>）：<span class=\"math-block\"><i>G</i><sub>v</sub> = <span class=\"frac\"><span><i>R</i><sub>in</sub></span><span><i>R</i><sub>in</sub> + <i>R</i><sub>sig</sub></span></span> × <span class=\"frac\"><span>−<i>α</i> × (集極總電阻)</span><span>(射極總電阻)</span></span> = <span class=\"frac\"><span>15</span><span>15 + 30</span></span> × <span class=\"frac\"><span>−0.99 × 6 kΩ</span><span>0.2 kΩ</span></span> ≃ <b>−10 V/V</b></span>輸出訊號的峰值振幅為：<span class=\"math-block\"><i>v̂</i><sub>o</sub> = 0.15 V × |<i>G</i><sub>v</sub>| = 0.15 × 10 = <b>1.5 V</b></span>"
          }
        ],
        "pitfalls": [
          "<b>別忘記輸入電阻 <i>R</i><sub>in</sub> 也要計入分壓：</b> 若沒將 <i>R</i><sub>in</sub> / (<i>R</i><sub>in</sub> + <i>R</i><sub>sig</sub>) = 1/3 算入，只直接把 <i>v̂</i><sub>sig</sub> 當作基極電壓，會嚴重算錯 <i>r</i><sub>e</sub> 與 <i>I</i><sub>C</sub>。",
          "<b>精確 <i>α</i> 與近似取捨：</b> 若嚴格代入 <i>α</i> = 74/75，則 <i>I</i><sub>C</sub> = 1.233 mA、<i>G</i><sub>v</sub> = −9.87 V/V、<i>v̂</i><sub>o</sub> = 1.48 V；官方解答手冊近似取 <i>I</i><sub>C</sub> ≃ 1.25 mA 與 <i>α</i> ≈ 0.99 得到 −10 V/V 與 1.5 V。"
        ],
        "finalAnswer": "R_e = 180 Ω, I_C ≃ 1.25 mA, G_v ≃ −10 V/V, v̂_o = 1.5 V"
      }
    },
    {
      "id": "p6.81",
      "kind": "problem",
      "number": "6.81",
      "section": "6.3",
      "ready": true,
      "essential": false,
      "design": true,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "共射極 CE",
        "射極退化電阻",
        "增益穩定度設計"
      ],
      "keywords": "6.81 BJT CE amplifier emitter resistance Re beta variability Gv design 共射極 射極電阻 增益穩定度",
      "enProblem": "<p>Including an emitter resistance <span class=\"math\"><i>R</i><sub>e</sub></span> reduces the variability of the gain <span class=\"math\"><i>G</i><sub>v</sub></span> due to the inevitable wide variance in the value of β. Consider a CE amplifier operating between a signal source with <span class=\"math\"><i>R</i><sub>sig</sub> = 10 kΩ</span> and a total collector resistance <span class=\"math\"><i>R</i><sub>C</sub> ∥ <i>R</i><sub>L</sub></span> of 10 kΩ. The BJT is biased at <span class=\"math\"><i>I</i><sub>C</sub> = 1 mA</span> and its β is specified to be nominally 100 but can lie in the range of 50 to 150. First determine the nominal value and the range of <span class=\"math\">|<i>G</i><sub>v</sub>|</span> without resistance <span class=\"math\"><i>R</i><sub>e</sub></span>. Then select a value for <span class=\"math\"><i>R</i><sub>e</sub></span> that will ensure that <span class=\"math\">|<i>G</i><sub>v</sub>|</span> will be within ±20% of its new nominal value. Specify the value of <span class=\"math\"><i>R</i><sub>e</sub></span>, the new nominal value of <span class=\"math\">|<i>G</i><sub>v</sub>|</span>, and the expected range of <span class=\"math\">|<i>G</i><sub>v</sub>|</span>.</p>",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_81_prob.webp",
          "caption": "課本原題 Problem 6.81"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_81_prob.webp",
          "caption": "課本原題 Problem 6.81"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_81_sol.webp",
          "caption": "官方解答手冊 6.81"
        },
        {
          "src": "./assets/electronics-ch6/p6_81_sol_2.webp",
          "caption": "官方解答手冊 6.81（續 2）"
        }
      ],
      "zhTranslation": "加入射極電阻 <span class=\"math\"><i>R</i><sub>e</sub></span> 可降低因 <span class=\"math\"><i>β</i></span> 值不可避免的大幅變異所造成的總增益 <span class=\"math\"><i>G</i><sub>v</sub></span> 浮動。考慮一個操作在訊號源內阻 <span class=\"math\"><i>R</i><sub>sig</sub> = 10 kΩ</span> 與集極總負載電阻 <span class=\"math\"><i>R</i><sub>C</sub> ∥ <i>R</i><sub>L</sub> = 10 kΩ</span> 之間的 CE 放大器。BJT 偏壓於 <span class=\"math\"><i>I</i><sub>C</sub> = 1 mA</span>，其 <span class=\"math\"><i>β</i></span> 標稱值為 100，但實際可能介於 50 至 150 之間。請先求未接電阻 <span class=\"math\"><i>R</i><sub>e</sub></span> 時 <span class=\"math\">|<i>G</i><sub>v</sub>|</span> 的標稱值與變化範圍；接著選擇一個 <span class=\"math\"><i>R</i><sub>e</sub></span> 值，以確保 <span class=\"math\">|<i>G</i><sub>v</sub>|</span> 落在新標稱值的 ±20% 範圍內。請具體列出 <span class=\"math\"><i>R</i><sub>e</sub></span> 數值、新標稱值 <span class=\"math\">|<i>G</i><sub>v</sub>|</span>，以及預期的 <span class=\"math\">|<i>G</i><sub>v</sub>|</span> 變化範圍。",
      "zhHint": "套用課本式 (6.113) 近似式 |<i>G</i><sub>v</sub>| ≃ (<i>R</i><sub>C</sub> ∥ <i>R</i><sub>L</sub>) / [(<i>R</i><sub>sig</sub> / <i>β</i>) + <i>r</i><sub>e</sub> + <i>R</i><sub>e</sub>]，將 <i>R</i><sub>e</sub> 與 <i>r</i><sub>e</sub> 併入分母，再由 <i>β</i> = 50 對應 −20% 的條件解出 <i>R</i><sub>e</sub>。",
      "zhGuide": {
        "concept": "與題 6.76 相比，加入射極退化電阻 <i>R</i><sub>e</sub> 不需犧牲偏壓電流 <i>I</i><sub>C</sub>，而是直接提高分母中的常數項 (<i>r</i><sub>e</sub> + <i>R</i><sub>e</sub>)，大幅壓制 <i>R</i><sub>sig</sub> / <i>β</i> 變動對總增益的影響。",
        "steps": [
          {
            "title": "步驟 1：建立含 R_e 的增益式並計算無 R_e 時的增益範圍",
            "html": "由課本式 (6.113)（電阻單位統一為 <span class=\"math\">kΩ</span>）：<span class=\"math-block\"><i>G</i><sub>v</sub> = −<i>β</i> <span class=\"frac\"><span><i>R</i><sub>C</sub> ∥ <i>R</i><sub>L</sub></span><span><i>R</i><sub>sig</sub> + (<i>β</i> + 1)(<i>r</i><sub>e</sub> + <i>R</i><sub>e</sub>)</span></span> ≃ −<span class=\"frac\"><span><i>R</i><sub>C</sub> ∥ <i>R</i><sub>L</sub></span><span>(<i>R</i><sub>sig</sub> / <i>β</i>) + (<i>r</i><sub>e</sub> + <i>R</i><sub>e</sub>)</span></span></span>因 <span class=\"math\"><i>I</i><sub>C</sub> = 1 mA</span>，得 <span class=\"math\"><i>r</i><sub>e</sub> ≈ <i>V</i><sub>T</sub> / <i>I</i><sub>C</sub> = 0.025 kΩ</span>，代入 <span class=\"math\"><i>R</i><sub>sig</sub> = 10 kΩ</span>、<span class=\"math\"><i>R</i><sub>C</sub> ∥ <i>R</i><sub>L</sub> = 10 kΩ</span>：<span class=\"math-block\">|<i>G</i><sub>v</sub>| = <span class=\"frac\"><span>10</span><span>(10 / <i>β</i>) + 0.025 + <i>R</i><sub>e</sub></span></span></span>當無 <span class=\"math\"><i>R</i><sub>e</sub></span>（<span class=\"math\"><i>R</i><sub>e</sub> = 0</span>）時：<br>• <span class=\"math\"><i>β</i> = 100</span>（標稱）：<span class=\"math\">|<i>G</i><sub>v</sub>|<sub>nominal</sub> = 10 / (0.1 + 0.025) = <b>80 V/V</b></span><br>• <span class=\"math\"><i>β</i> = 50</span>（下限）：<span class=\"math\">|<i>G</i><sub>v</sub>|<sub>low</sub> = 10 / (0.2 + 0.025) = <b>44.4 V/V</b></span>（−44.5%）<br>• <span class=\"math\"><i>β</i> = 150</span>（上限）：<span class=\"math\">|<i>G</i><sub>v</sub>|<sub>high</sub> = 10 / (1/15 + 0.025) = <b>109.1 V/V</b></span>（+36.4%）"
          },
          {
            "title": "步驟 2：設計 R_e 使最小增益不低於新標稱值的 80%",
            "html": "接上 <span class=\"math\"><i>R</i><sub>e</sub></span> 後，標稱增益（<span class=\"math\"><i>β</i> = 100</span>）與最小增益（<span class=\"math\"><i>β</i> = 50</span>）分別為：<span class=\"math-block\">|<i>G</i><sub>v</sub>|<sub>nominal</sub> = <span class=\"frac\"><span>10</span><span>0.125 + <i>R</i><sub>e</sub></span></span>&emsp;，&emsp;|<i>G</i><sub>v</sub>|<sub>low</sub> = <span class=\"frac\"><span>10</span><span>0.225 + <i>R</i><sub>e</sub></span></span></span>令下限為標稱值的 −20%（即 0.8 倍）：<span class=\"math-block\"><span class=\"frac\"><span>10</span><span>0.225 + <i>R</i><sub>e</sub></span></span> = 0.8 × <span class=\"frac\"><span>10</span><span>0.125 + <i>R</i><sub>e</sub></span></span>&emsp;⇒&emsp;0.125 + <i>R</i><sub>e</sub> = 0.18 + 0.8<i>R</i><sub>e</sub></span><span class=\"math-block\">0.2<i>R</i><sub>e</sub> = 0.055&emsp;⇒&emsp;<i>R</i><sub>e</sub> = <b>0.275 kΩ = 275 Ω</b></span>"
          },
          {
            "title": "步驟 3：求新標稱增益並檢驗上下限範圍",
            "html": "將 <span class=\"math\"><i>R</i><sub>e</sub> = 0.275 kΩ</span> 代回增益表示式：<span class=\"math-block\">|<i>G</i><sub>v</sub>|<sub>nominal</sub> = <span class=\"frac\"><span>10</span><span>0.125 + 0.275</span></span> = <b>25 V/V</b></span><span class=\"math-block\">|<i>G</i><sub>v</sub>|<sub>low</sub> = <span class=\"frac\"><span>10</span><span>0.225 + 0.275</span></span> = <b>20 V/V</b>（標稱值的 −20%）</span><span class=\"math-block\">|<i>G</i><sub>v</sub>|<sub>high</sub> = <span class=\"frac\"><span>10</span><span>(1/15) + 0.025 + 0.275</span></span> = <b>27.3 V/V</b>（標稱值的 +9.1%）</span>上下限皆落於 ±20% 範圍內。"
          }
        ],
        "pitfalls": [
          "<b>為何只先解下限 −20%？</b> 因為分母對 <i>β</i> 成反比，當 <i>β</i> 從 100 降到 50 時的變化幅度（<i>R</i><sub>sig</sub> / <i>β</i> 增加 0.1 kΩ）大於 <i>β</i> 升到 150 時的幅度（僅減少 0.033 kΩ），故下限永遠是較嚴苛的條件；不過解完後仍須代回 <i>β</i> = 150 確認上限為 +9.1%（≤ +20%）。"
        ],
        "finalAnswer": "無 R_e 時：標稱 80 V/V，範圍 44.4 至 109.1 V/V；選用 R_e = 275 Ω 時：新標稱 |G_v| = 25 V/V，範圍 20 V/V 至 27.3 V/V"
      }
    },
    {
      "id": "p6.82",
      "kind": "problem",
      "number": "6.82",
      "section": "6.3",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "共閘極 CG",
        "輸入匹配",
        "小訊號電壓增益"
      ],
      "keywords": "6.82 NMOS CG common gate input resistance Rin Gv bias current ID match 共閘極 輸入電阻 阻抗匹配",
      "enProblem": "<p>A CG amplifier using an NMOS transistor for which <span class=\"math\"><i>g</i><sub>m</sub> = 5 mA/V</span> has a 5-kΩ drain resistance <span class=\"math\"><i>R</i><sub>D</sub></span>, and a 5-kΩ load resistance <span class=\"math\"><i>R</i><sub>L</sub></span>. The amplifier is driven by a voltage source with a 250-Ω resistance. What is the input resistance of the amplifier? What is the overall voltage gain <span class=\"math\"><i>G</i><sub>v</sub></span>? By what factor must the bias current <span class=\"math\"><i>I</i><sub>D</sub></span> of the MOSFET be changed so that <span class=\"math\"><i>R</i><sub>in</sub></span> matches <span class=\"math\"><i>R</i><sub>sig</sub></span>?</p>",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_82_prob.webp",
          "caption": "課本原題 Problem 6.82"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_82_prob.webp",
          "caption": "課本原題 Problem 6.82"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_82_sol.webp",
          "caption": "官方解答手冊 6.82"
        },
        {
          "src": "./assets/electronics-ch6/p6_82_sol_2.webp",
          "caption": "官方解答手冊 6.82（續 2）"
        }
      ],
      "zhTranslation": "一個採用 NMOS 電晶體（<span class=\"math\"><i>g</i><sub>m</sub> = 5 mA/V</span>）的共閘極（CG）放大器，具有汲極電阻 <span class=\"math\"><i>R</i><sub>D</sub> = 5 kΩ</span> 與負載電阻 <span class=\"math\"><i>R</i><sub>L</sub> = 5 kΩ</span>。該放大器由一個內阻為 <span class=\"math\">250 Ω</span> 的電壓源驅動。試求此放大器的輸入電阻為何？總電壓增益 <span class=\"math\"><i>G</i><sub>v</sub></span> 為何？為了使 <span class=\"math\"><i>R</i><sub>in</sub></span> 與訊號源內阻 <span class=\"math\"><i>R</i><sub>sig</sub></span> 匹配，MOSFET 的偏壓電流 <span class=\"math\"><i>I</i><sub>D</sub></span> 必須改變為原來的幾倍？",
      "zhHint": "CG 組態的輸入電阻為 <i>R</i><sub>in</sub> = 1 / <i>g</i><sub>m</sub>（忽略 <i>r</i><sub>o</sub>），增益為正值；另外留意 <i>g</i><sub>m</sub> 與 √<i>I</i><sub>D</sub> 成正比。",
      "zhGuide": {
        "concept": "共閘極（CG）放大器為非反相、低輸入阻抗組態（<i>R</i><sub>in</sub> = 1 / <i>g</i><sub>m</sub>），常用於高頻或低內阻訊號源的阻抗匹配；由於 MOSFET 的 <i>g</i><sub>m</sub> = √(2<i>k</i><sub>n</sub><i>I</i><sub>D</sub>)，欲改變 <i>g</i><sub>m</sub> 倍率需將 <i>I</i><sub>D</sub> 調整為該倍率的平方。",
        "steps": [
          {
            "title": "步驟 1：求輸入電阻 R_in 與總電壓增益 G_v",
            "html": "忽略 <span class=\"math\"><i>r</i><sub>o</sub></span> 時，CG 放大器從源極看入的輸入電阻為：<span class=\"math-block\"><i>R</i><sub>in</sub> = <span class=\"frac\"><span>1</span><span><i>g</i><sub>m</sub></span></span> = <span class=\"frac\"><span>1</span><span>5 mA/V</span></span> = <b>0.2 kΩ</b>（200 Ω）</span>總電壓增益為輸入分壓比乘以汲極有效負載轉導增益（非反相，取正號）：<span class=\"math-block\"><i>G</i><sub>v</sub> = <span class=\"frac\"><span><i>R</i><sub>in</sub></span><span><i>R</i><sub>in</sub> + <i>R</i><sub>sig</sub></span></span> × <i>g</i><sub>m</sub>(<i>R</i><sub>D</sub> ∥ <i>R</i><sub>L</sub>) = <span class=\"frac\"><span>0.2</span><span>0.2 + 0.25</span></span> × 5 × (5 ∥ 5) = <b>5.6 V/V</b></span>（精確值為 <span class=\"math\">5.56 V/V</span>，官方解答取至小數第一位 <span class=\"math\">5.6 V/V</span>）"
          },
          {
            "title": "步驟 2：求阻抗匹配時偏壓電流 I_D 的改變倍率",
            "html": "欲使 <span class=\"math\"><i>R</i><sub>in</sub> = <i>R</i><sub>sig</sub> = 250 Ω = 0.25 kΩ</span>，新的轉導需為：<span class=\"math-block\"><span class=\"frac\"><span>1</span><span><i>g</i><sub>m,new</sub></span></span> = 0.25 kΩ&emsp;⇒&emsp;<i>g</i><sub>m,new</sub> = 4 mA/V</span>因為 <span class=\"math\"><i>g</i><sub>m</sub> = √(2<i>k</i><sub>n</sub><i>I</i><sub>D</sub>)</span> 與 <span class=\"math\">√<i>I</i><sub>D</sub></span> 成正比，當 <span class=\"math\"><i>g</i><sub>m</sub></span> 變為原來的 <span class=\"math\">4 / 5 = 0.8</span> 倍時，<span class=\"math\"><i>I</i><sub>D</sub></span> 必須改變為原來的：<span class=\"math-block\">(0.8)<sup>2</sup> = <b>0.64 倍</b></span>"
          }
        ],
        "pitfalls": [
          "<b>MOSFET 與 BJT 的電流關係不同：</b> BJT 的 <i>g</i><sub>m</sub> 與 <i>I</i><sub>C</sub> 成正比（一次方），但 MOSFET 的 <i>g</i><sub>m</sub> 與 √<i>I</i><sub>D</sub> 成正比，因此 <i>g</i><sub>m</sub> 乘 0.8 倍時 <i>I</i><sub>D</sub> 要乘 0.8<sup>2</sup> = 0.64 倍。",
          "<b>CG 組態是正增益：</b> 訊號從源極輸入、汲極輸出時不會反相，<i>G</i><sub>v</sub> 為正值。"
        ],
        "finalAnswer": "R_in = 0.2 kΩ (200 Ω), G_v = 5.6 V/V, I_D 需變為原來的 0.64 倍"
      }
    },
    {
      "id": "p6.83",
      "kind": "problem",
      "number": "6.83",
      "section": "6.3",
      "ready": true,
      "essential": false,
      "design": true,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "共基極 CB",
        "輸入匹配",
        "偏壓電流設計"
      ],
      "keywords": "6.83 BJT CB common base Rin Rsig bias current IC voltage gain Gv 共基極 阻抗匹配 偏壓設計",
      "enProblem": "<p>A CB amplifier is operating with <span class=\"math\"><i>R</i><sub>L</sub> = 5 kΩ</span>, <span class=\"math\"><i>R</i><sub>C</sub> = 5 kΩ</span>, and <span class=\"math\"><i>R</i><sub>sig</sub> = 50 Ω</span>. At what current <span class=\"math\"><i>I</i><sub>C</sub></span> should the transistor be biased for the input resistance <span class=\"math\"><i>R</i><sub>in</sub></span> to equal that of the signal source? What is the resulting overall voltage gain? Assume <span class=\"math\">α ≃ 1</span>.</p>",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_83_prob.webp",
          "caption": "課本原題 Problem 6.83"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_83_prob.webp",
          "caption": "課本原題 Problem 6.83"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_83_sol.webp",
          "caption": "官方解答手冊 6.83"
        }
      ],
      "zhTranslation": "一個共基極（CB）放大器操作於 <span class=\"math\"><i>R</i><sub>L</sub> = 5 kΩ</span>、<span class=\"math\"><i>R</i><sub>C</sub> = 5 kΩ</span> 與 <span class=\"math\"><i>R</i><sub>sig</sub> = 50 Ω</span> 的條件下。為了使輸入電阻 <span class=\"math\"><i>R</i><sub>in</sub></span> 等於訊號源電阻，電晶體應偏壓於多大的電流 <span class=\"math\"><i>I</i><sub>C</sub></span>？此時產生的總電壓增益為何？假設 <span class=\"math\"><i>α</i> ≃ 1</span>。",
      "zhHint": "CB 組態的輸入電阻為 <i>R</i><sub>in</sub> = <i>r</i><sub>e</sub>（忽略 <i>r</i><sub>o</sub>），利用 <i>r</i><sub>e</sub> = <i>V</i><sub>T</sub> / <i>I</i><sub>E</sub> ≃ <i>V</i><sub>T</sub> / <i>I</i><sub>C</sub> 即可求得 <i>I</i><sub>C</sub>。",
      "zhGuide": {
        "concept": "共基極（CB）放大器從射極看入的輸入電阻為 <i>r</i><sub>e</sub>（與 <i>β</i> 無關），常用於高頻 50 Ω 同軸線阻抗匹配；當 <i>R</i><sub>in</sub> = <i>R</i><sub>sig</sub> 時輸入分壓比為 1/2。",
        "steps": [
          {
            "title": "步驟 1：由輸入匹配條件求偏壓電流 I_C",
            "html": "CB 放大器（忽略 <span class=\"math\"><i>r</i><sub>o</sub></span>）的輸入電阻為 <span class=\"math\"><i>R</i><sub>in</sub> = <i>r</i><sub>e</sub></span>。欲使 <span class=\"math\"><i>R</i><sub>in</sub> = <i>R</i><sub>sig</sub> = 50 Ω</span>，則需 <span class=\"math\"><i>r</i><sub>e</sub> = 50 Ω</span>。在 <span class=\"math\"><i>α</i> ≃ 1</span>（<span class=\"math\"><i>I</i><sub>C</sub> ≃ <i>I</i><sub>E</sub></span>）與 <span class=\"math\"><i>V</i><sub>T</sub> = 25 mV</span> 下：<span class=\"math-block\"><i>I</i><sub>C</sub> ≃ <span class=\"frac\"><span><i>V</i><sub>T</sub></span><span><i>r</i><sub>e</sub></span></span> = <span class=\"frac\"><span>25 mV</span><span>50 Ω</span></span> = <b>0.5 mA</b></span>"
          },
          {
            "title": "步驟 2：計算總電壓增益 G_v",
            "html": "對應的轉導為 <span class=\"math\"><i>g</i><sub>m</sub> = <i>I</i><sub>C</sub> / <i>V</i><sub>T</sub> = 0.5 mA / 0.025 V = 20 mA/V</span>，代入 CB 總增益公式：<span class=\"math-block\"><i>G</i><sub>v</sub> = <span class=\"frac\"><span><i>R</i><sub>in</sub></span><span><i>R</i><sub>in</sub> + <i>R</i><sub>sig</sub></span></span> × <i>g</i><sub>m</sub>(<i>R</i><sub>C</sub> ∥ <i>R</i><sub>L</sub>) = <span class=\"frac\"><span>50</span><span>50 + 50</span></span> × 20 × (5 ∥ 5) = 0.5 × 20 × 2.5 = <b>25 V/V</b></span>"
          }
        ],
        "pitfalls": [
          "<b>匹配時的功率與電壓分配：</b> 當 <i>R</i><sub>in</sub> = <i>R</i><sub>sig</sub> 時，射極只分得一半的 <i>v</i><sub>sig</sub>（即分壓比 0.5），別誤把 <i>g</i><sub>m</sub>(<i>R</i><sub>C</sub> ∥ <i>R</i><sub>L</sub>) = 50 V/V 直接當成總增益 <i>G</i><sub>v</sub>。"
        ],
        "finalAnswer": "I_C = 0.5 mA, G_v = 25 V/V"
      }
    },
    {
      "id": "p6.84",
      "kind": "problem",
      "number": "6.84",
      "section": "6.3",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "共基極 CB",
        "小訊號線性擺幅",
        "總電壓增益"
      ],
      "keywords": "6.84 BJT CB common base IE 0.2mA Gv vsig vo vbe amplitude 共基極 電壓增益 線性擺幅",
      "enProblem": "<p>A CB amplifier biased at <span class=\"math\"><i>I</i><sub>E</sub> = 0.2 mA</span> with <span class=\"math\"><i>R</i><sub>C</sub> = <i>R</i><sub>L</sub> = 10 kΩ</span> is driven by a signal source with <span class=\"math\"><i>R</i><sub>sig</sub> = 0.5 kΩ</span>. Find the overall voltage gain <span class=\"math\"><i>G</i><sub>v</sub></span>. If the maximum signal amplitude of the voltage between base and emitter is limited to 10 mV, what are the corresponding amplitudes of <span class=\"math\"><i>v</i><sub>sig</sub></span> and <span class=\"math\"><i>v</i><sub>o</sub></span>? Assume <span class=\"math\">α ≃ 1</span>.</p>",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_84_prob.webp",
          "caption": "課本原題 Problem 6.84"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_84_prob.webp",
          "caption": "課本原題 Problem 6.84"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_84_sol.webp",
          "caption": "官方解答手冊 6.84"
        }
      ],
      "zhTranslation": "一個偏壓於 <span class=\"math\"><i>I</i><sub>E</sub> = 0.2 mA</span>、具有 <span class=\"math\"><i>R</i><sub>C</sub> = <i>R</i><sub>L</sub> = 10 kΩ</span> 的共基極（CB）放大器，由一個內阻 <span class=\"math\"><i>R</i><sub>sig</sub> = 0.5 kΩ</span> 的訊號源驅動。試求總電壓增益 <span class=\"math\"><i>G</i><sub>v</sub></span>。若基極與射極間的訊號電壓振幅上限限制為 <span class=\"math\">10 mV</span>，則對應的 <span class=\"math\"><i>v</i><sub>sig</sub></span> 與 <span class=\"math\"><i>v</i><sub>o</sub></span> 振幅各為何？假設 <span class=\"math\"><i>α</i> ≃ 1</span>。",
      "zhHint": "CB 組態中基-射極接面訊號電壓 <i>v</i><sub>π</sub> 的大小就等於射極對地電壓 <i>v</i><sub>e</sub>（因為基極交流接地），亦即等於經過 <i>R</i><sub>in</sub> / (<i>R</i><sub>in</sub> + <i>R</i><sub>sig</sub>) 分壓後的電壓。",
      "zhGuide": {
        "concept": "在 CB 組態中，基極交流接地使 |<i>v</i><sub>be</sub>| = |<i>v</i><sub>e</sub>|，因此訊號源先透過 <i>r</i><sub>e</sub> 與 <i>R</i><sub>sig</sub> 分壓，使允許的輸入振幅 <i>v̂</i><sub>sig</sub> 可大於 <i>v̂</i><sub>be</sub> 的小訊號線性上限 10 mV。",
        "steps": [
          {
            "title": "步驟 1：求 R_in、g_m 與總電壓增益 G_v",
            "html": "由 <span class=\"math\"><i>I</i><sub>E</sub> = 0.2 mA</span>、<span class=\"math\"><i>α</i> ≃ 1</span>（<span class=\"math\"><i>I</i><sub>C</sub> ≃ 0.2 mA</span>）及 <span class=\"math\"><i>V</i><sub>T</sub> = 25 mV</span>：<span class=\"math-block\"><i>R</i><sub>in</sub> = <i>r</i><sub>e</sub> = <span class=\"frac\"><span><i>V</i><sub>T</sub></span><span><i>I</i><sub>E</sub></span></span> = <span class=\"frac\"><span>25 mV</span><span>0.2 mA</span></span> = <b>125 Ω</b>（0.125 kΩ）</span><span class=\"math-block\"><i>g</i><sub>m</sub> = <span class=\"frac\"><span><i>I</i><sub>C</sub></span><span><i>V</i><sub>T</sub></span></span> ≃ <span class=\"frac\"><span>0.2 mA</span><span>0.025 V</span></span> = <b>8 mA/V</b></span>代入 CB 總增益公式：<span class=\"math-block\"><i>G</i><sub>v</sub> = <span class=\"frac\"><span><i>R</i><sub>in</sub></span><span><i>R</i><sub>in</sub> + <i>R</i><sub>sig</sub></span></span> × <i>g</i><sub>m</sub>(<i>R</i><sub>C</sub> ∥ <i>R</i><sub>L</sub>) = <span class=\"frac\"><span>0.125</span><span>0.125 + 0.5</span></span> × 8 × (10 ∥ 10) = 0.2 × 8 × 5 = <b>8 V/V</b></span>"
          },
          {
            "title": "步驟 2：由 v̂_π = 10 mV 求訊號源與輸出振幅",
            "html": "因基極接地，b-e 間訊號振幅 <span class=\"math\"><i>v̂</i><sub>π</sub></span> 即等於輸入端電阻 <span class=\"math\"><i>R</i><sub>in</sub></span> 上的分壓振幅：<span class=\"math-block\"><i>v̂</i><sub>π</sub> = <i>v̂</i><sub>sig</sub> <span class=\"frac\"><span><i>R</i><sub>in</sub></span><span><i>R</i><sub>in</sub> + <i>R</i><sub>sig</sub></span></span>&emsp;⇒&emsp;10 mV = <i>v̂</i><sub>sig</sub> × <span class=\"frac\"><span>0.125</span><span>0.125 + 0.5</span></span> = 0.2 <i>v̂</i><sub>sig</sub></span><span class=\"math-block\"><i>v̂</i><sub>sig</sub> = <b>50 mV</b></span>對應的輸出訊號振幅為：<span class=\"math-block\"><i>v̂</i><sub>o</sub> = <i>G</i><sub>v</sub> <i>v̂</i><sub>sig</sub> = 8 × 50 mV = <b>400 mV = 0.4 V</b></span>"
          }
        ],
        "pitfalls": [
          "<b>直接驗證輸出振幅：</b> 也可直接用 <i>v̂</i><sub>o</sub> = <i>g</i><sub>m</sub>(<i>R</i><sub>C</sub> ∥ <i>R</i><sub>L</sub>) × <i>v̂</i><sub>π</sub> = 8 × 5 × 10 mV = 400 mV 交叉驗算，兩者一致！"
        ],
        "finalAnswer": "G_v = 8 V/V, v̂_sig = 50 mV, v̂_o = 0.4 V (400 mV)"
      }
    },
    {
      "id": "p6.85",
      "kind": "problem",
      "number": "6.85",
      "section": "6.3",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "源極隨耦器 (CD)",
        "輸出電阻設計",
        "負載變動穩定度"
      ],
      "keywords": "6.85 MOSFET source follower CD output resistance Ro ID Vov load variation 源極隨耦器 共汲極 輸出電阻 過驅動電壓",
      "enProblem": "<p>A source follower is required to connect a high-resistance source to a load whose resistance is nominally 2 kΩ but can be as low as 1.5 kΩ and as high as 5 kΩ. What is the maximum output resistance that the source follower must have if the output voltage is to remain within ±10% of nominal value? If the MOSFET has <span class=\"math\"><i>k</i><sub>n</sub> = 10 mA/V<sup>2</sup></span>, at what current <span class=\"math\"><i>I</i><sub>D</sub></span> must it be biased? At what overdrive voltage is the MOSFET operating?</p>",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_85_prob.webp",
          "caption": "課本原題 Problem 6.85"
        },
        {
          "src": "./assets/electronics-ch6/p6_85_prob_2.webp",
          "caption": "課本原題 Problem 6.85（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_85_prob.webp",
          "caption": "課本原題 Problem 6.85"
        },
        {
          "src": "./assets/electronics-ch6/p6_85_prob_2.webp",
          "caption": "課本原題 Problem 6.85（續 2）"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_85_sol.webp",
          "caption": "官方解答手冊 6.85"
        },
        {
          "src": "./assets/electronics-ch6/p6_85_sol_2.webp",
          "caption": "官方解答手冊 6.85（續 2）"
        }
      ],
      "zhTranslation": "一個源極隨耦器（source follower）需要將高內阻訊號源連接至一個負載電阻，該負載電阻的標稱值為 <span class=\"math\">2 kΩ</span>，但可能低至 <span class=\"math\">1.5 kΩ</span> 或高至 <span class=\"math\">5 kΩ</span>。若要求輸出電壓必須維持在標稱值的 ±10% 以內，則該源極隨耦器所能允許的最大輸出電阻為何？若此 MOSFET 具有 <span class=\"math\"><i>k</i><sub>n</sub> = 10 mA/V<sup>2</sup></span>，它必須偏壓於多大的電流 <span class=\"math\"><i>I</i><sub>D</sub></span>？此時 MOSFET 操作於多大的過驅動電壓（overdrive voltage）？",
      "zhHint": "源極隨耦器增益為 <i>A</i><sub>v</sub> = <i>R</i><sub>L</sub> / (<i>R</i><sub>L</sub> + <i>R</i><sub>o</sub>)。比較 <i>R</i><sub>L</sub> 升到 5 kΩ（+10% 上限）與降到 1.5 kΩ（−10% 下限），找出較嚴苛的限制來解出 <i>R</i><sub>o</sub> = 1 / <i>g</i><sub>m</sub>。",
      "zhGuide": {
        "concept": "源極隨耦器的電壓增益隨負載 <i>R</i><sub>L</sub> 增大而趨近 1，為了讓輸出電壓在負載於 1.5 kΩ 至 5 kΩ 間變動時不偏離標稱值（<i>R</i><sub>L</sub> = 2 kΩ）超過 ±10%，必須使輸出電阻 <i>R</i><sub>o</sub> = 1 / <i>g</i><sub>m</sub> 足夠小。",
        "steps": [
          {
            "title": "步驟 1：建立三種負載下的增益並求最大允許輸出電阻 R_o",
            "html": "忽略 <span class=\"math\"><i>r</i><sub>o</sub></span> 時，源極隨耦器電壓增益（電阻單位為 <span class=\"math\">kΩ</span>）為 <span class=\"math\"><i>A</i><sub>v</sub> = <i>R</i><sub>L</sub> / (<i>R</i><sub>L</sub> + <i>R</i><sub>o</sub>)</span>：<br>• 標稱（<span class=\"math\"><i>R</i><sub>L</sub> = 2 kΩ</span>）：<span class=\"math\"><i>A</i><sub>v</sub>|<sub>nominal</sub> = 2 / (2 + <i>R</i><sub>o</sub>)</span><br>• 最低（<span class=\"math\"><i>R</i><sub>L</sub> = 1.5 kΩ</span>）：<span class=\"math\"><i>A</i><sub>v</sub>|<sub>low</sub> = 1.5 / (1.5 + <i>R</i><sub>o</sub>)</span><br>• 最高（<span class=\"math\"><i>R</i><sub>L</sub> = 5 kΩ</span>）：<span class=\"math\"><i>A</i><sub>v</sub>|<sub>high</sub> = 5 / (5 + <i>R</i><sub>o</sub>)</span><br>由於 5 kΩ 相對 2 kΩ 的向上變動比例較大，先令最高負載不超過標稱值的 +10%（即 <span class=\"math\"><i>A</i><sub>v</sub>|<sub>high</sub> = 1.1 <i>A</i><sub>v</sub>|<sub>nominal</sub></span>）：<span class=\"math-block\"><span class=\"frac\"><span>5</span><span>5 + <i>R</i><sub>o</sub></span></span> = <span class=\"frac\"><span>1.1 × 2</span><span>2 + <i>R</i><sub>o</sub></span></span>&emsp;⇒&emsp;10 + 5<i>R</i><sub>o</sub> = 11 + 2.2<i>R</i><sub>o</sub>&emsp;⇒&emsp;2.8<i>R</i><sub>o</sub> = 1</span><span class=\"math-block\"><i>R</i><sub>o</sub> = <b>0.357 kΩ</b>（357 Ω）</span>檢驗此 <span class=\"math\"><i>R</i><sub>o</sub></span> 下的變化幅度：<span class=\"math\"><i>A</i><sub>v</sub>|<sub>nominal</sub> = 2 / 2.357 = 0.85 V/V</span>、<span class=\"math\"><i>A</i><sub>v</sub>|<sub>high</sub> = 5 / 5.357 = 0.93</span>（+10%）、<span class=\"math\"><i>A</i><sub>v</sub>|<sub>low</sub> = 1.5 / 1.857 = 0.81</span>（−5%，確實也在 ±10% 內）。"
          },
          {
            "title": "步驟 2：求偏壓電流 I_D 與過驅動電壓 V_OV",
            "html": "由輸出電阻與轉導關係：<span class=\"math-block\"><span class=\"frac\"><span>1</span><span><i>g</i><sub>m</sub></span></span> = <i>R</i><sub>o</sub> = 0.357 kΩ&emsp;⇒&emsp;<i>g</i><sub>m</sub> = 2.8 mA/V</span>代入 <span class=\"math\"><i>g</i><sub>m</sub> = √(2<i>k</i><sub>n</sub><i>I</i><sub>D</sub>)</span>（其中 <span class=\"math\"><i>k</i><sub>n</sub> = 10 mA/V<sup>2</sup></span>）：<span class=\"math-block\"><i>I</i><sub>D</sub> = <span class=\"frac\"><span><i>g</i><sub>m</sub><sup>2</sup></span><span>2<i>k</i><sub>n</sub></span></span> = <span class=\"frac\"><span>2.8<sup>2</sup></span><span>2 × 10</span></span> = <b>0.392 mA</b></span>再利用飽和區電流公式求過驅動電壓 <span class=\"math\"><i>V</i><sub>OV</sub></span>：<span class=\"math-block\"><i>I</i><sub>D</sub> = <span class=\"frac\"><span>1</span><span>2</span></span> <i>k</i><sub>n</sub><i>V</i><sub>OV</sub><sup>2</sup>&emsp;⇒&emsp;0.392 = <span class=\"frac\"><span>1</span><span>2</span></span> × 10 × <i>V</i><sub>OV</sub><sup>2</sup>&emsp;⇒&emsp;<i>V</i><sub>OV</sub> = <b>0.28 V</b></span>"
          }
        ],
        "pitfalls": [
          "<b>先判斷上限還是下限最嚴苛：</b> 2 kΩ 升到 5 kΩ（2.5 倍）遠比降到 1.5 kΩ（0.75 倍）劇烈，因此 +10% 上限才是決定 <i>R</i><sub>o</sub> 的瓶頸條件；同時也可用 <i>V</i><sub>OV</sub> = 2<i>I</i><sub>D</sub> / <i>g</i><sub>m</sub> = 0.784 / 2.8 = 0.28 V 快速驗算。"
        ],
        "finalAnswer": "R_o(max) = 0.357 kΩ (357 Ω), I_D = 0.392 mA, V_OV = 0.28 V"
      }
    },
    {
      "id": "p6.86",
      "kind": "problem",
      "number": "6.86",
      "section": "6.3",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "射極隨耦器 (CC)",
        "輸入與輸出電阻",
        "小訊號擺幅與戴維寧驗證"
      ],
      "keywords": "6.86 BJT emitter follower CC Rin Rout Gvo Gv vbe amplitude 共集極 射極隨耦器 輸出電阻 開路增益",
      "enProblem": "<p>An emitter follower with a BJT biased at <span class=\"math\"><i>I</i><sub>C</sub> = 5 mA</span> and having <span class=\"math\">β = 200</span> is connected between a source with <span class=\"math\"><i>R</i><sub>sig</sub> = 10 kΩ</span> and a load <span class=\"math\"><i>R</i><sub>L</sub> = 200 Ω</span>.</p><div class=\"en-subparts\"><div><b>(a)</b> Find <span class=\"math\"><i>R</i><sub>in</sub></span>, <span class=\"math\"><i>v</i><sub>i</sub>/<i>v</i><sub>sig</sub></span>, and <span class=\"math\"><i>v</i><sub>o</sub>/<i>v</i><sub>i</sub></span>.</div><div><b>(b)</b> If the signal amplitude across the base–emitter junction is to be limited to 10 mV, what is the corresponding amplitude of <span class=\"math\"><i>v</i><sub>sig</sub></span> and <span class=\"math\"><i>v</i><sub>o</sub></span>?</div><div><b>(c)</b> Find the open-circuit voltage gain <span class=\"math\"><i>G</i><sub>vo</sub></span> and the output resistance <span class=\"math\"><i>R</i><sub>out</sub></span>. Use these values to verify the value of <span class=\"math\"><i>G</i><sub>v</sub></span> obtained in (a), then to find the value of <span class=\"math\"><i>G</i><sub>v</sub></span> obtained with <span class=\"math\"><i>R</i><sub>L</sub></span> reduced to 150 Ω.</div></div>",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_86_prob.webp",
          "caption": "課本原題 Problem 6.86"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_86_prob.webp",
          "caption": "課本原題 Problem 6.86"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_86_sol.webp",
          "caption": "官方解答手冊 6.86"
        },
        {
          "src": "./assets/electronics-ch6/p6_86_sol_2.webp",
          "caption": "官方解答手冊 6.86（續 2）"
        }
      ],
      "zhTranslation": "一個射極隨耦器（emitter follower）使用偏壓於 <span class=\"math\"><i>I</i><sub>C</sub> = 5 mA</span>、且 <span class=\"math\"><i>β</i> = 200</span> 的 BJT，連接於訊號源電阻 <span class=\"math\"><i>R</i><sub>sig</sub> = 10 kΩ</span> 與負載 <span class=\"math\"><i>R</i><sub>L</sub> = 200 Ω</span> 之間。<br>(a) 試求 <span class=\"math\"><i>R</i><sub>in</sub></span>、<span class=\"math\"><i>v</i><sub>b</sub> / <i>v</i><sub>sig</sub></span> 與 <span class=\"math\"><i>v</i><sub>o</sub> / <i>v</i><sub>sig</sub></span>。<br>(b) 若跨於基-射極接面的訊號振幅必須限制在 <span class=\"math\">10 mV</span> 以內，則對應的 <span class=\"math\"><i>v</i><sub>sig</sub></span> 與 <span class=\"math\"><i>v</i><sub>o</sub></span> 振幅各為何？<br>(c) 試求開路電壓增益 <span class=\"math\"><i>G</i><sub>vo</sub></span> 與輸出電阻 <span class=\"math\"><i>R</i><sub>out</sub></span>。先用此兩值驗證 (a) 小題求得的 <span class=\"math\"><i>G</i><sub>v</sub></span>，再求當 <span class=\"math\"><i>R</i><sub>L</sub></span> 降至 <span class=\"math\">150 Ω</span> 時的 <span class=\"math\"><i>G</i><sub>v</sub></span> 值。",
      "zhHint": "先算 <i>r</i><sub>e</sub> ≈ <i>V</i><sub>T</sub> / <i>I</i><sub>C</sub> = 5 Ω，再利用 <i>R</i><sub>in</sub> = (<i>β</i> + 1)(<i>r</i><sub>e</sub> + <i>R</i><sub>L</sub>) 與 <i>R</i><sub>out</sub> = <i>r</i><sub>e</sub> + <i>R</i><sub>sig</sub> / (<i>β</i> + 1) 求解與交叉驗證（注意官方解答手冊在此題誤代入 <i>β</i> = 100）。",
      "zhGuide": {
        "concept": "射極隨耦器（CC）作為電壓緩衝器，可用「輸入側分壓＋射極分壓」分析，也可用輸出戴維寧等效（開路增益 <i>G</i><sub>vo</sub> = 1 串聯輸出電阻 <i>R</i><sub>out</sub>）分析，兩種方法必得完全相同的總增益 <i>G</i><sub>v</sub>。",
        "steps": [
          {
            "title": "步驟 1：計算 r_e 與 (a) R_in、v_b / v_sig、v_o / v_sig",
            "html": "已知 <span class=\"math\"><i>I</i><sub>C</sub> = 5 mA</span>、<span class=\"math\"><i>β</i> = 200</span>（故 <span class=\"math\"><i>β</i> + 1 = 201</span>）、<span class=\"math\"><i>V</i><sub>T</sub> = 25 mV</span>：<span class=\"math-block\"><i>r</i><sub>e</sub> = <span class=\"frac\"><span><i>V</i><sub>T</sub></span><span><i>I</i><sub>E</sub></span></span> ≃ <span class=\"frac\"><span><i>V</i><sub>T</sub></span><span><i>I</i><sub>C</sub></span></span> = <span class=\"frac\"><span>25 mV</span><span>5 mA</span></span> = 5 Ω</span>依題目條件 <span class=\"math\"><i>β</i> = 200</span> 計算：<span class=\"math-block\"><i>R</i><sub>in</sub> = (<i>β</i> + 1)(<i>r</i><sub>e</sub> + <i>R</i><sub>L</sub>) = 201 × (5 + 200) = <b>41.2 kΩ</b></span><span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>b</sub></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span><i>R</i><sub>in</sub></span><span><i>R</i><sub>in</sub> + <i>R</i><sub>sig</sub></span></span> = <span class=\"frac\"><span>41.205</span><span>41.205 + 10</span></span> = <b>0.805 V/V</b></span><span class=\"math-block\"><i>G</i><sub>v</sub> = <span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span><i>v</i><sub>b</sub></span><span><i>v</i><sub>sig</sub></span></span> × <span class=\"frac\"><span><i>R</i><sub>L</sub></span><span><i>R</i><sub>L</sub> + <i>r</i><sub>e</sub></span></span> = 0.8047 × <span class=\"frac\"><span>200</span><span>200 + 5</span></span> = <b>0.785 V/V</b></span>"
          },
          {
            "title": "步驟 2：(b) 由 v̂_be = 10 mV 求 v̂_o 與 v̂_sig",
            "html": "由 T 型等效模型可見 <span class=\"math\"><i>v</i><sub>be</sub></span> 與 <span class=\"math\"><i>v</i><sub>o</sub></span> 分別跨於串聯的 <span class=\"math\"><i>r</i><sub>e</sub></span> 與 <span class=\"math\"><i>R</i><sub>L</sub></span> 上（流經相同電流 <span class=\"math\"><i>i</i></span>）：<span class=\"math-block\"><i>v̂</i><sub>o</sub> = <span class=\"frac\"><span><i>R</i><sub>L</sub></span><span><i>r</i><sub>e</sub></span></span> × <i>v̂</i><sub>be</sub> = <span class=\"frac\"><span>200</span><span>5</span></span> × 10 mV = <b>400 mV = 0.4 V</b></span>對應的訊號源振幅為：<span class=\"math-block\"><i>v̂</i><sub>sig</sub> = <span class=\"frac\"><span><i>v̂</i><sub>o</sub></span><span><i>G</i><sub>v</sub></span></span> = <span class=\"frac\"><span>0.4 V</span><span>0.785</span></span> = <b>0.510 V</b></span>"
          },
          {
            "title": "步驟 3：(c) 求 G_vo、R_out 並驗證與計算 R_L = 150 Ω 增益",
            "html": "當輸出開路（<span class=\"math\"><i>R</i><sub>L</sub> → ∞</span>，忽略 <span class=\"math\"><i>r</i><sub>o</sub></span>）時：<span class=\"math-block\"><i>G</i><sub>vo</sub> = <b>1 V/V</b></span>輸出電阻為：<span class=\"math-block\"><i>R</i><sub>out</sub> = <i>r</i><sub>e</sub> + <span class=\"frac\"><span><i>R</i><sub>sig</sub></span><span><i>β</i> + 1</span></span> = 5 + <span class=\"frac\"><span>10,000</span><span>201</span></span> = <b>54.8 Ω</b>（54.75 Ω）</span>利用輸出戴維寧模型驗證 (a) 小題的 <span class=\"math\"><i>R</i><sub>L</sub> = 200 Ω</span>：<span class=\"math-block\"><i>G</i><sub>v</sub> = <i>G</i><sub>vo</sub> <span class=\"frac\"><span><i>R</i><sub>L</sub></span><span><i>R</i><sub>L</sub> + <i>R</i><sub>out</sub></span></span> = 1 × <span class=\"frac\"><span>200</span><span>200 + 54.75</span></span> = <b>0.785 V/V</b>（與 (a) 完全一致！）</span>當負載降至 <span class=\"math\"><i>R</i><sub>L</sub> = 150 Ω</span> 時：<span class=\"math-block\"><i>G</i><sub>v</sub> = 1 × <span class=\"frac\"><span>150</span><span>150 + 54.75</span></span> = <b>0.733 V/V</b></span>"
          }
        ],
        "pitfalls": [
          "<b>注意官方解答手冊勘誤（<i>β</i> = 100 筆誤）：</b> 課本原題明確給 <i>β</i> = 200，但官方解答手冊圖片在計算時誤將 (<i>β</i> + 1) 代成 101（對應 <i>β</i> = 100），導致手冊出現 <i>R</i><sub>in</sub> = 20.7 kΩ、<i>v</i><sub>b</sub>/<i>v</i><sub>sig</sub> = 0.67 V/V、<i>G</i><sub>v</sub> = 0.65 V/V、<i>v̂</i><sub>sig</sub> = 0.615 V、<i>R</i><sub>out</sub> = 104 Ω、<i>G</i><sub>v</sub>(150 Ω) = 0.59 V/V 的結果。考試請務必依題目給定的 <i>β</i> = 200 計算！"
        ],
        "finalAnswer": "依題目 β=200：(a) R_in = 41.2 kΩ, v_b/v_sig = 0.805 V/V, v_o/v_sig = 0.785 V/V；(b) v̂_o = 0.4 V, v̂_sig = 0.510 V；(c) G_vo = 1 V/V, R_out = 54.8 Ω, G_v(150 Ω) = 0.733 V/V（官方手冊誤用 β=100）"
      }
    },
    {
      "id": "p6.87",
      "kind": "problem",
      "number": "6.87",
      "section": "6.3",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "射極隨耦器 (CC)",
        "輸出電阻反推參數",
        "整體電壓增益"
      ],
      "keywords": "6.87 BJT emitter follower Rout source resistance doubled overall voltage gain 射極隨耦器 輸出電阻 參數反推",
      "enProblem": "<p>An emitter follower, when driven from a 10-kΩ source, was found to have an output resistance <span class=\"math\"><i>R</i><sub>out</sub></span> of 125 Ω. The output resistance increased to 225 Ω when the source resistance was doubled. Find the overall voltage gain when the follower is driven by a 10-kΩ source and loaded with a 1-kΩ resistor.</p>",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_87_prob.webp",
          "caption": "課本原題 Problem 6.87"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_87_prob.webp",
          "caption": "課本原題 Problem 6.87"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_87_sol.webp",
          "caption": "官方解答手冊 6.87"
        },
        {
          "src": "./assets/electronics-ch6/p6_87_sol_2.webp",
          "caption": "官方解答手冊 6.87（續 2）"
        }
      ],
      "zhTranslation": "一個射極隨耦器由 <span class=\"math\">10 kΩ</span> 訊號源驅動時，測得其輸出電阻 <span class=\"math\"><i>R</i><sub>out</sub></span> 為 <span class=\"math\">125 Ω</span>；當訊號源電阻加倍時，輸出電阻上升至 <span class=\"math\">225 Ω</span>。試求該隨耦器由 <span class=\"math\">10 kΩ</span> 訊號源驅動並接上 <span class=\"math\">1 kΩ</span> 負載電阻時的總電壓增益。",
      "zhHint": "利用 <i>R</i><sub>out</sub> = <i>r</i><sub>e</sub> + <i>R</i><sub>sig</sub> / (<i>β</i> + 1) 對兩組 <i>R</i><sub>sig</sub> 列出聯立方程式，相減即可瞬間解出 (<i>β</i> + 1) 與 <i>r</i><sub>e</sub>。",
      "zhGuide": {
        "concept": "射極隨耦器的輸出電阻 <i>R</i><sub>out</sub> 與訊號源內阻 <i>R</i><sub>sig</sub> 呈線性關係 <i>R</i><sub>out</sub> = <i>r</i><sub>e</sub> + <i>R</i><sub>sig</sub> / (<i>β</i> + 1)，因此改變 <i>R</i><sub>sig</sub> 即可反推出電晶體內部的 <i>r</i><sub>e</sub> 與 <i>β</i> + 1。",
        "steps": [
          {
            "title": "步驟 1：由兩次 R_out 量測值聯立求解 (β + 1) 與 r_e",
            "html": "套用射極隨耦器輸出電阻公式 <span class=\"math\"><i>R</i><sub>out</sub> = <i>r</i><sub>e</sub> + <i>R</i><sub>sig</sub> / (<i>β</i> + 1)</span>，分別代入 <span class=\"math\"><i>R</i><sub>sig</sub> = 10 kΩ</span> 與 <span class=\"math\">20 kΩ</span>：<span class=\"math-block\">125 = <i>r</i><sub>e</sub> + <span class=\"frac\"><span>10,000</span><span><i>β</i> + 1</span></span>&emsp;⋯ (1)</span><span class=\"math-block\">225 = <i>r</i><sub>e</sub> + <span class=\"frac\"><span>20,000</span><span><i>β</i> + 1</span></span>&emsp;⋯ (2)</span>將式 (2) 減去式 (1)：<span class=\"math-block\">100 = <span class=\"frac\"><span>10,000</span><span><i>β</i> + 1</span></span>&emsp;⇒&emsp;<i>β</i> + 1 = <b>100</b></span>代回式 (1) 解得 <span class=\"math\"><i>r</i><sub>e</sub></span>：<span class=\"math-block\">125 = <i>r</i><sub>e</sub> + <span class=\"frac\"><span>10,000</span><span>100</span></span>&emsp;⇒&emsp;<i>r</i><sub>e</sub> = <b>25 Ω</b></span>"
          },
          {
            "title": "步驟 2：計算 R_sig = 10 kΩ、R_L = 1 kΩ 時的總電壓增益",
            "html": "代入總電壓增益公式（或直接用 <span class=\"math\"><i>R</i><sub>L</sub> / (<i>R</i><sub>L</sub> + <i>R</i><sub>out</sub>)</span>）：<span class=\"math-block\"><i>G</i><sub>v</sub> = <span class=\"frac\"><span><i>R</i><sub>L</sub></span><span><i>R</i><sub>L</sub> + <i>r</i><sub>e</sub> + <span class=\"frac\"><span><i>R</i><sub>sig</sub></span><span><i>β</i> + 1</span></span></span></span> = <span class=\"frac\"><span>1000</span><span>1000 + 25 + 100</span></span> = <span class=\"frac\"><span>1000</span><span>1125</span></span> = <b>0.89 V/V</b></span>"
          }
        ],
        "pitfalls": [
          "<b>其實也能直接用 <i>R</i><sub>out</sub> = 125 Ω 算增益：</b> 因為題目已經給了 <i>R</i><sub>sig</sub> = 10 kΩ 時的 <i>R</i><sub>out</sub> = 125 Ω（且忽略 <i>r</i><sub>o</sub> 時 <i>G</i><sub>vo</sub> = 1），若只求第二題增益其實 <i>G</i><sub>v</sub> = 1000 / (1000 + 125) = 0.889 V/V；不過仍建議依解答解出 <i>β</i> + 1 = 100 與 <i>r</i><sub>e</sub> = 25 Ω 以展現完整推導。"
        ],
        "finalAnswer": "G_v = 0.89 V/V (0.889 V/V)"
      }
    },
    {
      "id": "p6.88",
      "kind": "problem",
      "number": "6.88",
      "section": "6.3",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "共射極 CE",
        "爾利效應 (Early Effect)",
        "輸出電阻 r_o 修正"
      ],
      "keywords": "6.88 BJT CE amplifier Early effect VA ro collector resistance Gv 共射極 爾利效應 輸出電阻 增益修正",
      "enProblem": "<p>When the Early effect is neglected, the overall voltage gain of a CE amplifier with a collector resistance <span class=\"math\"><i>R</i><sub>C</sub> = 10 kΩ</span> is calculated to be −100 V/V. If the BJT is biased at <span class=\"math\"><i>I</i><sub>C</sub> = 1 mA</span> and the Early voltage is 125 V, provide a better estimate of the voltage gain <span class=\"math\"><i>G</i><sub>v</sub></span>.</p>",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_88_prob.webp",
          "caption": "課本原題 Problem 6.88"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_88_prob.webp",
          "caption": "課本原題 Problem 6.88"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_88_sol.webp",
          "caption": "官方解答手冊 6.88"
        }
      ],
      "zhTranslation": "當忽略爾利效應（Early effect）時，一個集極電阻 <span class=\"math\"><i>R</i><sub>C</sub> = 10 kΩ</span> 的共射極（CE）放大器算得的總電壓增益為 <span class=\"math\">−100 V/V</span>。若該 BJT 偏壓於 <span class=\"math\"><i>I</i><sub>C</sub> = 1 mA</span>，且爾利電壓為 <span class=\"math\">125 V</span>，試提供一個更精確的電壓增益 <span class=\"math\"><i>G</i><sub>v</sub></span> 估計值。",
      "zhHint": "計入爾利效應後，集極端的有效交流負載電阻會從原本的 <i>R</i><sub>C</sub> 變成並聯電阻 (<i>R</i><sub>C</sub> ∥ <i>r</i><sub>o</sub>)，增益即按比例縮小。",
      "zhGuide": {
        "concept": "有限的爾利電壓 <i>V</i><sub>A</sub> 會使集極與射極間出現小訊號輸出電阻 <i>r</i><sub>o</sub> = <i>V</i><sub>A</sub> / <i>I</i><sub>C</sub>，此電阻在交流等效電路中與 <i>R</i><sub>C</sub> 並聯，使實際電壓增益量值略為下降。",
        "steps": [
          {
            "title": "步驟 1：計算 BJT 小訊號輸出電阻 r_o",
            "html": "由 <span class=\"math\"><i>V</i><sub>A</sub> = 125 V</span> 與 <span class=\"math\"><i>I</i><sub>C</sub> = 1 mA</span>：<span class=\"math-block\"><i>r</i><sub>o</sub> = <span class=\"frac\"><span><i>V</i><sub>A</sub></span><span><i>I</i><sub>C</sub></span></span> = <span class=\"frac\"><span>125 V</span><span>1 mA</span></span> = <b>125 kΩ</b></span>"
          },
          {
            "title": "步驟 2：將 R_C 修正為 (R_C ∥ r_o) 並重算 G_v",
            "html": "忽略 <span class=\"math\"><i>r</i><sub>o</sub></span> 時，<span class=\"math\"><i>G</i><sub>v,ideal</sub> = −<i>g</i><sub>m</sub><i>R</i><sub>C</sub> = −100 V/V</span>（或含輸入分壓因子與 <i>R</i><sub>C</sub> 相乘）。計入 <span class=\"math\"><i>r</i><sub>o</sub> = 125 kΩ</span> 後，集極有效電阻變為：<span class=\"math-block\"><i>R</i><sub>C</sub> ∥ <i>r</i><sub>o</sub> = 10 kΩ ∥ 125 kΩ = <span class=\"frac\"><span>10 × 125</span><span>10 + 125</span></span> = <b>9.26 kΩ</b></span>因此更精確的電壓增益為：<span class=\"math-block\"><i>G</i><sub>v</sub> = −100 × <span class=\"frac\"><span>9.26 kΩ</span><span>10 kΩ</span></span> = <b>−92.6 V/V</b></span>"
          }
        ],
        "pitfalls": [
          "<b>注意官方解答手冊筆誤（誤代 r_o = 100 kΩ）：</b> 官方解答手冊第一行正確寫出 <i>r</i><sub>o</sub> = 125 kΩ，但下一行並聯計算時卻誤寫成 10 ∥ 100 = 9.1 kΩ，進而得到 <i>G</i><sub>v</sub> = −91 V/V。依題意 <i>V</i><sub>A</sub> = 125 V 嚴格計算應為 9.26 kΩ 與 −92.6 V/V。"
        ],
        "finalAnswer": "G_v = −92.6 V/V（官方手冊誤代 10∥100 得 −91 V/V）"
      }
    },
    {
      "id": "p6.89",
      "kind": "problem",
      "number": "6.89",
      "section": "6.3",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "源極隨耦器 (CD)",
        "通道長度調變 r_o",
        "參數萃取"
      ],
      "keywords": "6.89 MOSFET source follower ro open circuit gain halved gm 源極隨耦器 輸出電阻 參數萃取",
      "enProblem": "<p>Show that when <span class=\"math\"><i>r</i><sub>o</sub></span> is taken into account, the voltage gain of the source follower becomes</p><p><span class=\"math\"><i>G</i><sub>v</sub> = <span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span><i>R</i><sub>L</sub> ∥ <i>r</i><sub>o</sub></span><span>(<i>R</i><sub>L</sub> ∥ <i>r</i><sub>o</sub>) + <span class=\"frac\"><span>1</span><span><i>g</i><sub>m</sub></span></span></span></span></span></p><p>Now, with <span class=\"math\"><i>R</i><sub>L</sub></span> removed, the voltage gain is carefully measured and found to be 0.98. Then, when <span class=\"math\"><i>R</i><sub>L</sub></span> is connected and its value is varied, it is found that the gain is halved at <span class=\"math\"><i>R</i><sub>L</sub> = 500 Ω</span>. If the amplifier remained linear throughout this measurement, what must the values of <span class=\"math\"><i>g</i><sub>m</sub></span> and <span class=\"math\"><i>r</i><sub>o</sub></span> be?</p>",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_89_prob.webp",
          "caption": "課本原題 Problem 6.89"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_89_prob.webp",
          "caption": "課本原題 Problem 6.89"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_89_sol.webp",
          "caption": "官方解答手冊 6.89"
        },
        {
          "src": "./assets/electronics-ch6/p6_89_sol_2.webp",
          "caption": "官方解答手冊 6.89（續 2）"
        }
      ],
      "zhTranslation": "試證明當計入電晶體輸出電阻 <span class=\"math\"><i>r</i><sub>o</sub></span> 時，源極隨耦器（source follower）的電壓增益變為：<br><span class=\"math-block\"><i>G</i><sub>v</sub> ≡ <span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span><i>R</i><sub>L</sub> ∥ <i>r</i><sub>o</sub></span><span>(<i>R</i><sub>L</sub> ∥ <i>r</i><sub>o</sub>) + <span class=\"frac\"><span>1</span><span><i>g</i><sub>m</sub></span></span></span></span></span>現在將 <span class=\"math\"><i>R</i><sub>L</sub></span> 移除後，仔細測得其電壓增益為 <span class=\"math\">0.98</span>；接著接上 <span class=\"math\"><i>R</i><sub>L</sub></span> 並調整其阻值，發現當 <span class=\"math\"><i>R</i><sub>L</sub> = 500 Ω</span> 時增益恰好減半。若放大器在整個量測過程中均維持於線性區操作，則 <span class=\"math\"><i>g</i><sub>m</sub></span> 與 <span class=\"math\"><i>r</i><sub>o</sub></span> 的數值必須各為何？",
      "zhHint": "畫出含 <i>r</i><sub>o</sub> 的源極隨耦器 T 型模型，注意汲極交流接地，故 <i>r</i><sub>o</sub> 實質上是與負載 <i>R</i><sub>L</sub> 並聯；接著由開路增益 0.98 與 <i>R</i><sub>L</sub> = 500 Ω 時增益 0.49 列兩式求解。",
      "zhGuide": {
        "concept": "由於 MOSFET 汲極在小訊號電路中接地，連接於汲-源極之間的 <i>r</i><sub>o</sub> 等效上直接與負載 <i>R</i><sub>L</sub> 並聯，形成 (<i>R</i><sub>L</sub> ∥ <i>r</i><sub>o</sub>) 與 1 / <i>g</i><sub>m</sub> 的分壓器，這也限制了開路時的最高增益無法達到 1。",
        "steps": [
          {
            "title": "步驟 1：證明含 r_o 的源極隨耦器增益公式",
            "html": "使用含 <span class=\"math\"><i>r</i><sub>o</sub></span> 的 MOSFET T 型小訊號模型：因為閘極輸入電流為 0，訊號源內阻 <span class=\"math\"><i>R</i><sub>sig</sub></span> 上無壓降，故 <span class=\"math\"><i>v</i><sub>g</sub> = <i>v</i><sub>sig</sub></span>。汲極交流接地，使 <span class=\"math\"><i>r</i><sub>o</sub></span> 跨接於輸出端（源極）與地之間，與 <span class=\"math\"><i>R</i><sub>L</sub></span> 並聯。由 <span class=\"math\">1 / <i>g</i><sub>m</sub></span> 與 <span class=\"math\">(<i>R</i><sub>L</sub> ∥ <i>r</i><sub>o</sub>)</span> 構成的分壓關係得：<span class=\"math-block\"><i>G</i><sub>v</sub> = <span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>g</sub></span></span> = <span class=\"frac\"><span><i>R</i><sub>L</sub> ∥ <i>r</i><sub>o</sub></span><span>(<i>R</i><sub>L</sub> ∥ <i>r</i><sub>o</sub>) + <span class=\"frac\"><span>1</span><span><i>g</i><sub>m</sub></span></span></span></span>&emsp;（得證）</span>"
          },
          {
            "title": "步驟 2：由開路增益與負載減半條件聯立解出 r_o 與 g_m",
            "html": "1. 移除 <span class=\"math\"><i>R</i><sub>L</sub></span>（即 <span class=\"math\"><i>R</i><sub>L</sub> → ∞</span>，<span class=\"math\"><i>R</i><sub>L</sub> ∥ <i>r</i><sub>o</sub> = <i>r</i><sub>o</sub></span>）時：<span class=\"math-block\"><i>G</i><sub>v</sub> = <span class=\"frac\"><span><i>r</i><sub>o</sub></span><span><i>r</i><sub>o</sub> + <span class=\"frac\"><span>1</span><span><i>g</i><sub>m</sub></span></span></span></span> = 0.98&emsp;⋯ (1)&emsp;⇒&emsp;<span class=\"frac\"><span>1</span><span><i>g</i><sub>m</sub></span></span> = <span class=\"frac\"><span><i>r</i><sub>o</sub></span><span>49</span></span></span>2. 接上 <span class=\"math\"><i>R</i><sub>L</sub> = 500 Ω = 0.5 kΩ</span> 時增益減半為 <span class=\"math\">0.49</span>：<span class=\"math-block\"><i>G</i><sub>v</sub> = <span class=\"frac\"><span>0.5 ∥ <i>r</i><sub>o</sub></span><span>(0.5 ∥ <i>r</i><sub>o</sub>) + <span class=\"frac\"><span>1</span><span><i>g</i><sub>m</sub></span></span></span></span> = 0.49&emsp;⋯ (2)</span>將 <span class=\"math\">1 / <i>g</i><sub>m</sub> = <i>r</i><sub>o</sub> / 49</span> 代入式 (2)（所有電阻以 <span class=\"math\">kΩ</span> 計）：<span class=\"math-block\"><span class=\"frac\"><span>0.5<i>r</i><sub>o</sub> / (0.5 + <i>r</i><sub>o</sub>)</span><span>0.5<i>r</i><sub>o</sub> / (0.5 + <i>r</i><sub>o</sub>) + <i>r</i><sub>o</sub> / 49</span></span> = 0.49&emsp;⇒&emsp;<span class=\"frac\"><span>24.5</span><span>25 + <i>r</i><sub>o</sub></span></span> = 0.49&emsp;⇒&emsp;<i>r</i><sub>o</sub> = <b>25 kΩ</b></span>代回求得 <span class=\"math\">1 / <i>g</i><sub>m</sub></span> 與 <span class=\"math\"><i>g</i><sub>m</sub></span>：<span class=\"math-block\"><span class=\"frac\"><span>1</span><span><i>g</i><sub>m</sub></span></span> = <span class=\"frac\"><span>25</span><span>49</span></span> kΩ&emsp;⇒&emsp;<i>g</i><sub>m</sub> = <span class=\"frac\"><span>49</span><span>25</span></span> = <b>1.96 mA/V</b></span>"
          }
        ],
        "pitfalls": [
          "<b>為何增益減半時不能直接套用 <i>R</i><sub>L</sub> = <i>R</i><sub>out</sub>？</b> 其實也可以！開路後輸出電阻為 <i>R</i><sub>out</sub> = <i>r</i><sub>o</sub> ∥ (1 / <i>g</i><sub>m</sub>)，當 <i>R</i><sub>L</sub> = <i>R</i><sub>out</sub> = 500 Ω 時負載增益剛好減半；由 <i>r</i><sub>o</sub> ∥ (<i>r</i><sub>o</sub> / 49) = <i>r</i><sub>o</sub> / 50 = 0.5 kΩ 也能一眼看出 <i>r</i><sub>o</sub> = 25 kΩ！"
        ],
        "finalAnswer": "g_m = 1.96 mA/V, r_o = 25 kΩ"
      }
    },
    {
      "id": "p6.90",
      "kind": "problem",
      "number": "6.90",
      "section": "6.3",
      "ready": true,
      "essential": false,
      "design": true,
      "difficulty": 1,
      "devices": [
        "BJT"
      ],
      "topics": [
        "共射極 CE",
        "爾利效應與偏壓最佳化",
        "最佳電流設計"
      ],
      "keywords": "6.90 BJT CE amplifier bias current IC Early effect VA ro Gv optimization 共射極 偏壓電流 爾利效應 增益極大值",
      "enProblem": "<p>In this problem we investigate the effect of changing the bias current <span class=\"math\"><i>I</i><sub>C</sub></span> on the overall voltage gain <span class=\"math\"><i>G</i><sub>v</sub></span> of a CE amplifier. Consider a CE amplifier operating with a signal source <span class=\"math\"><i>R</i><sub>sig</sub> = 10 kΩ</span> and with <span class=\"math\"><i>R</i><sub>C</sub> ∥ <i>R</i><sub>L</sub> = 10 kΩ</span>. The BJT is specified to have <span class=\"math\">β = 100</span> and <span class=\"math\"><i>V</i><sub>A</sub> = 25 V</span>. Use Eq. (6.114) (with <span class=\"math\"><i>r</i><sub>o</sub></span> included in parallel with <span class=\"math\"><i>R</i><sub>C</sub></span> and <span class=\"math\"><i>R</i><sub>L</sub></span> in the numerator) to find <span class=\"math\">|<i>G</i><sub>v</sub>|</span> at <span class=\"math\"><i>I</i><sub>C</sub> = 0.1 mA, 0.2 mA, 0.5 mA, 1.0 mA, and 1.25 mA</span>. Observe the effect of <span class=\"math\"><i>r</i><sub>o</sub></span> on limiting <span class=\"math\">|<i>G</i><sub>v</sub>|</span> as <span class=\"math\"><i>I</i><sub>C</sub></span> is increased. Find the value of <span class=\"math\"><i>I</i><sub>C</sub></span> that results in <span class=\"math\">|<i>G</i><sub>v</sub>| = 50 V/V</span>.</p>",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_90_prob.webp",
          "caption": "課本原題 Problem 6.90"
        },
        {
          "src": "./assets/electronics-ch6/p6_90_prob_2.webp",
          "caption": "課本原題 Problem 6.90（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_90_prob.webp",
          "caption": "課本原題 Problem 6.90"
        },
        {
          "src": "./assets/electronics-ch6/p6_90_prob_2.webp",
          "caption": "課本原題 Problem 6.90（續 2）"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_90_sol.webp",
          "caption": "官方解答手冊 6.90"
        },
        {
          "src": "./assets/electronics-ch6/p6_90_sol_2.webp",
          "caption": "官方解答手冊 6.90（續 2）"
        }
      ],
      "zhTranslation": "本題探討改變偏壓電流 <span class=\"math\"><i>I</i><sub>C</sub></span> 對共射極（CE）放大器總電壓增益 <span class=\"math\"><i>G</i><sub>v</sub></span> 的影響。考慮一個訊號源內阻 <span class=\"math\"><i>R</i><sub>sig</sub> = 10 kΩ</span>、且集極負載 <span class=\"math\"><i>R</i><sub>C</sub> ∥ <i>R</i><sub>L</sub> = 10 kΩ</span> 的 CE 放大器，指定 BJT 具有 <span class=\"math\"><i>β</i> = 100</span> 與 <span class=\"math\"><i>V</i><sub>A</sub> = 25 V</span>。請利用課本式 (6.114)（在分子中將 <span class=\"math\"><i>r</i><sub>o</sub></span> 與 <span class=\"math\"><i>R</i><sub>C</sub></span>、<span class=\"math\"><i>R</i><sub>L</sub></span> 並聯），分別求出 <span class=\"math\"><i>I</i><sub>C</sub> = 0.1 mA</span>、<span class=\"math\">0.2 mA</span>、<span class=\"math\">0.5 mA</span>、<span class=\"math\">1.0 mA</span> 與 <span class=\"math\">1.25 mA</span> 時的 <span class=\"math\">|<i>G</i><sub>v</sub>|</span>。觀察當 <span class=\"math\"><i>I</i><sub>C</sub></span> 增加時 <span class=\"math\"><i>r</i><sub>o</sub></span> 如何限制 <span class=\"math\">|<i>G</i><sub>v</sub>|</span> 的成長，並求能使 <span class=\"math\">|<i>G</i><sub>v</sub>| = 50 V/V</span> 的偏壓電流 <span class=\"math\"><i>I</i><sub>C</sub></span> 值。",
      "zhHint": "將 1 / <i>g</i><sub>m</sub> = 0.025 / <i>I</i><sub>C</sub> 與 <i>r</i><sub>o</sub> = 25 / <i>I</i><sub>C</sub>（<i>I</i><sub>C</sub> 用 mA、電阻用 kΩ）全部表示成 <i>I</i><sub>C</sub> 的函數，即可觀察兩者消長並列出二次方程式求 <i>I</i><sub>C</sub>。",
      "zhGuide": {
        "concept": "提高 <i>I</i><sub>C</sub> 雖能降低分母中的 1 / <i>g</i><sub>m</sub> 而提升增益，卻同時會使分子的 <i>r</i><sub>o</sub> = <i>V</i><sub>A</sub> / <i>I</i><sub>C</sub> 下降並分流集極負載，因此 CE 放大器增益隨 <i>I</i><sub>C</sub> 呈現先升後降的非單調趨勢。",
        "steps": [
          {
            "title": "步驟 1：建立含 r_o 與 I_C 關係的總增益公式",
            "html": "將課本式 (6.114) 的分子計入並聯輸出電阻 <span class=\"math\"><i>r</i><sub>o</sub></span>：<span class=\"math-block\"><i>G</i><sub>v</sub> = −<i>β</i> <span class=\"frac\"><span><i>R</i><sub>C</sub> ∥ <i>R</i><sub>L</sub> ∥ <i>r</i><sub>o</sub></span><span><i>R</i><sub>sig</sub> + (<i>β</i> + 1)<i>r</i><sub>e</sub></span></span> ≃ −<span class=\"frac\"><span><i>R</i><sub>C</sub> ∥ <i>R</i><sub>L</sub> ∥ <i>r</i><sub>o</sub></span><span>(<i>R</i><sub>sig</sub> / <i>β</i>) + (1 / <i>g</i><sub>m</sub>)</span></span></span>代入 <span class=\"math\"><i>R</i><sub>C</sub> ∥ <i>R</i><sub>L</sub> = 10 kΩ</span>、<span class=\"math\"><i>R</i><sub>sig</sub> / <i>β</i> = 10 / 100 = 0.1 kΩ</span>（電阻單位為 <span class=\"math\">kΩ</span>、<span class=\"math\"><i>I</i><sub>C</sub></span> 為 <span class=\"math\">mA</span>）：<span class=\"math-block\">|<i>G</i><sub>v</sub>| = <span class=\"frac\"><span>10 ∥ <i>r</i><sub>o</sub></span><span>0.1 + (1 / <i>g</i><sub>m</sub>)</span></span>&emsp;⋯ (1)</span>其中：<span class=\"math-block\"><i>r</i><sub>o</sub> = <span class=\"frac\"><span><i>V</i><sub>A</sub></span><span><i>I</i><sub>C</sub></span></span> = <span class=\"frac\"><span>25</span><span><i>I</i><sub>C</sub></span></span> kΩ&emsp;，&emsp;<span class=\"frac\"><span>1</span><span><i>g</i><sub>m</sub></span></span> = <span class=\"frac\"><span><i>V</i><sub>T</sub></span><span><i>I</i><sub>C</sub></span></span> = <span class=\"frac\"><span>0.025</span><span><i>I</i><sub>C</sub></span></span> kΩ</span>"
          },
          {
            "title": "步驟 2：逐點計算各 I_C 下的 |G_v| 並觀察趨勢",
            "html": "依序代入五組偏壓電流：<br>• <span class=\"math\"><i>I</i><sub>C</sub> = 0.1 mA</span>：<span class=\"math\">1 / <i>g</i><sub>m</sub> = 0.250 kΩ</span>，<span class=\"math\"><i>r</i><sub>o</sub> = 250 kΩ</span> ⇒ <span class=\"math\">|<i>G</i><sub>v</sub>| = (10 ∥ 250) / (0.1 + 0.250) = <b>27.5 V/V</b></span><br>• <span class=\"math\"><i>I</i><sub>C</sub> = 0.2 mA</span>：<span class=\"math\">1 / <i>g</i><sub>m</sub> = 0.125 kΩ</span>，<span class=\"math\"><i>r</i><sub>o</sub> = 125 kΩ</span> ⇒ <span class=\"math\">|<i>G</i><sub>v</sub>| = (10 ∥ 125) / (0.1 + 0.125) = <b>41.2 V/V</b></span><br>• <span class=\"math\"><i>I</i><sub>C</sub> = 0.5 mA</span>：<span class=\"math\">1 / <i>g</i><sub>m</sub> = 0.050 kΩ</span>，<span class=\"math\"><i>r</i><sub>o</sub> = 50 kΩ</span> ⇒ <span class=\"math\">|<i>G</i><sub>v</sub>| = (10 ∥ 50) / (0.1 + 0.050) = <b>55.6 V/V</b></span><br>• <span class=\"math\"><i>I</i><sub>C</sub> = 1.0 mA</span>：<span class=\"math\">1 / <i>g</i><sub>m</sub> = 0.025 kΩ</span>，<span class=\"math\"><i>r</i><sub>o</sub> = 25 kΩ</span> ⇒ <span class=\"math\">|<i>G</i><sub>v</sub>| = (10 ∥ 25) / (0.1 + 0.025) = <b>57.1 V/V</b></span><br>• <span class=\"math\"><i>I</i><sub>C</sub> = 1.25 mA</span>：<span class=\"math\">1 / <i>g</i><sub>m</sub> = 0.020 kΩ</span>，<span class=\"math\"><i>r</i><sub>o</sub> = 20 kΩ</span> ⇒ <span class=\"math\">|<i>G</i><sub>v</sub>| = (10 ∥ 20) / (0.1 + 0.020) = <b>55.6 V/V</b></span><br><b>趨勢觀察：</b> 起初 <span class=\"math\"><i>I</i><sub>C</sub></span> 增加使 <span class=\"math\">|<i>G</i><sub>v</sub>|</span> 上升，但在超過約 1 mA 後因 <span class=\"math\"><i>r</i><sub>o</sub></span> 變得太小而使有效負載 <span class=\"math\">10 ∥ <i>r</i><sub>o</sub></span> 明顯下降，導致增益反而轉為衰減。"
          },
          {
            "title": "步驟 3：求解使 |G_v| = 50 V/V 的偏壓電流 I_C",
            "html": "將 <span class=\"math\"><i>r</i><sub>o</sub> = 25 / <i>I</i><sub>C</sub></span> 與 <span class=\"math\">1 / <i>g</i><sub>m</sub> = 0.025 / <i>I</i><sub>C</sub></span> 代入式 (1) 並令等於 50：<span class=\"math-block\"><span class=\"frac\"><span>10 × (25 / <i>I</i><sub>C</sub>)</span><span>10 + (25 / <i>I</i><sub>C</sub>)</span></span> = 50 × (0.1 + <span class=\"frac\"><span>0.025</span><span><i>I</i><sub>C</sub></span></span>)</span>化簡整理得一元二次方程式：<span class=\"math-block\"><i>I</i><sub>C</sub><sup>2</sup> − 2.25<i>I</i><sub>C</sub> + 0.625 = 0</span>解出兩根為 <span class=\"math\"><i>I</i><sub>C</sub> = 0.325 mA</span> 與 <span class=\"math\"><i>I</i><sub>C</sub> = 1.925 mA</span>。實務上為了降低功率消耗，通常選用較小的電流：<span class=\"math-block\"><i>I</i><sub>C</sub> = <b>0.325 mA</b></span>"
          }
        ],
        "pitfalls": [
          "<b>為何有兩個解卻只選 0.325 mA？</b> 因為 |<i>G</i><sub>v</sub>| 曲線呈單峰狀（在 ~0.8 mA 附近有最大值），在峰值兩側各有一點等於 50 V/V；選 0.325 mA 不但省電（功耗僅為 1.925 mA 的 1/6），輸入電阻 <i>r</i><sub>π</sub> 也較大。"
        ],
        "finalAnswer": "I_C = 0.1, 0.2, 0.5, 1.0, 1.25 mA 時 |G_v| = 27.5, 41.2, 55.6, 57.1, 55.6 V/V；滿足 |G_v| = 50 V/V 之設計值為 I_C = 0.325 mA（另一根為 1.925 mA）"
      }
    },
    {
      "id": "p6.91",
      "kind": "problem",
      "number": "6.91",
      "section": "6.4",
      "ready": true,
      "essential": true,
      "design": true,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "MOSFET 直流偏壓設計",
        "單電源分壓偏壓",
        "飽和區邊界餘裕"
      ],
      "keywords": "MOSFET classical biasing voltage divider single supply Fig. 6.50(c) saturation edge 單電源分壓偏壓 飽和區邊界",
      "enProblem": "<p>Consider the classical biasing scheme shown in Fig. 6.50(c), using a 9-V supply. For the MOSFET, <span class=\"math\"><i>V</i><sub>t</sub> = 0.7 V</span>, <span class=\"math\">λ = 0</span>, and <span class=\"math\"><i>k</i><sub>n</sub> = 5 mA/V<sup>2</sup></span>. Arrange that the drain current is 0.2 mA, with about one-third of the supply voltage across each of <span class=\"math\"><i>R</i><sub>S</sub></span> and <span class=\"math\"><i>R</i><sub>D</sub></span>. Use 22 MΩ for the larger of <span class=\"math\"><i>R</i><sub>G1</sub></span> and <span class=\"math\"><i>R</i><sub>G2</sub></span>. What are the values of <span class=\"math\"><i>R</i><sub>G1</sub></span>, <span class=\"math\"><i>R</i><sub>G2</sub></span>, <span class=\"math\"><i>R</i><sub>S</sub></span>, and <span class=\"math\"><i>R</i><sub>D</sub></span> you have chosen? Specify them to two significant digits. For your design, how far is the drain voltage from the edge of saturation?</p>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_50.webp",
          "caption": "參考課本原圖 Figure 6.50"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_91_prob.webp",
          "caption": "課本原題 Problem 6.91"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_91_prob.webp",
          "caption": "課本原題 Problem 6.91"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_50.webp",
          "caption": "參考課本原圖 Figure 6.50"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_91_sol.webp",
          "caption": "官方解答手冊 6.91"
        },
        {
          "src": "./assets/electronics-ch6/p6_91_sol_2.webp",
          "caption": "官方解答手冊 6.91（續 2）"
        }
      ],
      "zhTranslation": "考慮圖 6.50(c) 所示之經典偏壓電路，使用 <span class=\"math\">9 V</span> 單電源。MOSFET 之參數為 <span class=\"math\"><i>V</i><sub>t</sub> = 0.7 V</span>、<span class=\"math\"><i>λ</i> = 0</span>、<span class=\"math\"><i>k</i><sub>n</sub> = 5 mA/V<sup>2</sup></span>。試設計電路使汲極電流為 <span class=\"math\">0.2 mA</span>，且 <span class=\"math\"><i>R</i><sub>S</sub></span> 與 <span class=\"math\"><i>R</i><sub>D</sub></span> 兩端壓降各約為電源電壓的三分之一；並取 <span class=\"math\"><i>R</i><sub>G1</sub></span> 與 <span class=\"math\"><i>R</i><sub>G2</sub></span> 中較大者為 <span class=\"math\">22 MΩ</span>。<br>請問你選用的 <span class=\"math\"><i>R</i><sub>G1</sub></span>、<span class=\"math\"><i>R</i><sub>G2</sub></span>、<span class=\"math\"><i>R</i><sub>S</sub></span> 與 <span class=\"math\"><i>R</i><sub>D</sub></span> 數值為何？請以兩位有效數字表示。依此設計，汲極電壓距離飽和區邊界（進入三極管區之臨界值）尚有多少電壓餘裕？",
      "zhHint": "先由飽和區電流公式求出過驅動電壓 <i>V</i><sub>OV</sub> 與 <i>V</i><sub>GS</sub>，再依三分之一電源壓降分配求出 <i>R</i><sub>S</sub>、<i>R</i><sub>D</sub> 與 <i>V</i><sub>G</sub>，最後依壓降比例決定較大的閘極分壓電阻為 22 MΩ。",
      "zhGuide": {
        "concept": "單電源四電阻分壓偏壓利用 <i>R</i><sub>S</sub> 的負回授穩定靜態電流 <i>I</i><sub>D</sub>；將 <i>V</i><sub>DD</sub> 均分為三份（<i>R</i><sub>S</sub>、<i>V</i><sub>DS</sub>、<i>R</i><sub>D</sub>）可同時兼顧偏壓穩定度與輸出擺幅。",
        "steps": [
          {
            "title": "步驟 1：求過驅動電壓與閘源極電壓",
            "html": "假設電晶體工作於飽和區（<span class=\"math\"><i>λ</i> = 0</span>），由 <span class=\"math\"><i>I</i><sub>D</sub> = 0.2 mA</span> 得：<span class=\"math-block\"><i>I</i><sub>D</sub> = <span class=\"frac\"><span>1</span><span>2</span></span><i>k</i><sub>n</sub><i>V</i><sub>OV</sub><sup>2</sup> ⇒ 0.2 = <span class=\"frac\"><span>1</span><span>2</span></span> × 5 × <i>V</i><sub>OV</sub><sup>2</sup> ⇒ <i>V</i><sub>OV</sub> = 0.28 V</span>因此：<span class=\"math-block\"><i>V</i><sub>GS</sub> = <i>V</i><sub>t</sub> + <i>V</i><sub>OV</sub> = 0.7 + 0.28 = 0.98 ≈ 1 V</span>"
          },
          {
            "title": "步驟 2：計算 <i>R</i><sub>S</sub>、<i>R</i><sub>D</sub> 與閘極電壓 <i>V</i><sub>G</sub>",
            "html": "依題意使 <span class=\"math\"><i>R</i><sub>S</sub></span> 與 <span class=\"math\"><i>R</i><sub>D</sub></span> 壓降各為 <span class=\"math\"><i>V</i><sub>DD</sub> / 3 = 3 V</span>：<span class=\"math-block\"><i>V</i><sub>S</sub> = <i>I</i><sub>D</sub><i>R</i><sub>S</sub> = 3 V ⇒ <i>R</i><sub>S</sub> = <span class=\"frac\"><span>3</span><span>0.2</span></span> = 15 kΩ</span><span class=\"math-block\"><i>I</i><sub>D</sub><i>R</i><sub>D</sub> = 3 V ⇒ <i>R</i><sub>D</sub> = <span class=\"frac\"><span>3</span><span>0.2</span></span> = 15 kΩ</span>閘極直流電壓為：<span class=\"math-block\"><i>V</i><sub>G</sub> = <i>V</i><sub>S</sub> + <i>V</i><sub>GS</sub> = 3 + 1 = 4 V</span>"
          },
          {
            "title": "步驟 3：設計分壓電阻 <i>R</i><sub>G1</sub> 與 <i>R</i><sub>G2</sub>",
            "html": "<span class=\"math\"><i>R</i><sub>G1</sub></span> 兩端壓降為 <span class=\"math\">9 − 4 = 5 V</span>，大於 <span class=\"math\"><i>R</i><sub>G2</sub></span> 兩端壓降 <span class=\"math\">4 V</span>，故選用較大者 <span class=\"math\"><i>R</i><sub>G1</sub> = 22 MΩ</span>：<span class=\"math-block\"><span class=\"frac\"><span><i>R</i><sub>G2</sub></span><span><i>R</i><sub>G1</sub></span></span> = <span class=\"frac\"><span>4 V</span><span>5 V</span></span> ⇒ <i>R</i><sub>G2</sub> = 0.8 × 22 = 17.6 MΩ</span>取兩位有效數字得 <span class=\"math\"><i>R</i><sub>G2</sub> = 18 MΩ</span>。此時實際 <span class=\"math\"><i>V</i><sub>G</sub> = 9 × <span class=\"frac\"><span>18</span><span>22 + 18</span></span> = 4.05 V</span>，對應 <span class=\"math\"><i>I</i><sub>D</sub> = 0.204 mA</span>，極為接近設計目標 <span class=\"math\">0.2 mA</span>。"
          },
          {
            "title": "步驟 4：求汲極與飽和區邊界之餘裕",
            "html": "汲極電壓為 <span class=\"math\"><i>V</i><sub>D</sub> = <i>V</i><sub>DD</sub> − <i>I</i><sub>D</sub><i>R</i><sub>D</sub> ≈ 9 − 3 = +6 V</span>。MOSFET 維持飽和區需滿足 <span class=\"math\"><i>v</i><sub>D</sub> ≥ <i>V</i><sub>G</sub> − <i>V</i><sub>t</sub> = 4 − 0.7 = 3.3 V</span>，故汲極電壓距離飽和區邊界尚有：<span class=\"math-block\">6 − 3.3 = 2.7 V</span>"
          }
        ],
        "pitfalls": [
          "MOSFET 閘極電流為 0，故分壓電阻 <i>R</i><sub>G1</sub>、<i>R</i><sub>G2</sub> 壓降比例直接等於電阻比例；題目要求較大者為 22 MΩ，應先比較兩端壓降（5 V vs. 4 V）再指派 <i>R</i><sub>G1</sub>。",
          "取兩位有效數字將 <i>R</i><sub>G2</sub> 選為 18 MΩ 後，若檢查實際 <i>I</i><sub>D</sub> 會略升至 0.204 mA。"
        ],
        "finalAnswer": "R_G1 = 22 MΩ, R_G2 = 18 MΩ, R_S = 15 kΩ, R_D = 15 kΩ；汲極電壓距離飽和區邊界尚有 2.7 V"
      }
    },
    {
      "id": "p6.92",
      "kind": "problem",
      "number": "6.92",
      "section": "6.4",
      "ready": true,
      "essential": true,
      "design": true,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "MOSFET 雙電源偏壓",
        "直流偏壓點設計",
        "最大對稱擺幅"
      ],
      "keywords": "MOSFET dual supply bias Fig. 6.50(e) midway cutoff triode 雙電源偏壓 截止區 三極管區中點",
      "enProblem": "<p>Using the circuit topology displayed in Fig. 6.50(e), arrange to bias the NMOS transistor at <span class=\"math\"><i>I</i><sub>D</sub> = 0.5 mA</span> with <span class=\"math\"><i>V</i><sub>D</sub></span> midway between cutoff and the beginning of triode operation. The available supplies are ±5 V. For the NMOS transistor, <span class=\"math\"><i>V</i><sub>t</sub> = 1.0 V</span>, <span class=\"math\">λ = 0</span>, and <span class=\"math\"><i>k</i><sub>n</sub> = 1 mA/V<sup>2</sup></span>. Use a gate-bias resistor of 10 MΩ. Specify <span class=\"math\"><i>R</i><sub>S</sub></span> and <span class=\"math\"><i>R</i><sub>D</sub></span> to two significant digits.</p>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_50.webp",
          "caption": "參考課本原圖 Figure 6.50"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_92_prob.webp",
          "caption": "課本原題 Problem 6.92"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_92_prob.webp",
          "caption": "課本原題 Problem 6.92"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_50.webp",
          "caption": "參考課本原圖 Figure 6.50"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_92_sol.webp",
          "caption": "官方解答手冊 6.92"
        },
        {
          "src": "./assets/electronics-ch6/p6_92_sol_2.webp",
          "caption": "官方解答手冊 6.92（續 2）"
        }
      ],
      "zhTranslation": "使用圖 6.50(e) 所示之電路拓撲，將 NMOS 電晶體偏壓於 <span class=\"math\"><i>I</i><sub>D</sub> = 0.5 mA</span>，且使 <span class=\"math\"><i>V</i><sub>D</sub></span> 位於截止點與進入三極管區起點之間的中點。可用電源為 <span class=\"math\">±5 V</span>，NMOS 參數為 <span class=\"math\"><i>V</i><sub>t</sub> = 1.0 V</span>、<span class=\"math\"><i>λ</i> = 0</span>、<span class=\"math\"><i>k</i><sub>n</sub> = 1 mA/V<sup>2</sup></span>，並使用 <span class=\"math\">10 MΩ</span> 的閘極偏壓電阻。試以兩位有效數字指定 <span class=\"math\"><i>R</i><sub>S</sub></span> 與 <span class=\"math\"><i>R</i><sub>D</sub></span>。",
      "zhHint": "雙電源電路中閘極經 <i>R</i><sub>G</sub> 接地故 <i>V</i><sub>G</sub> = 0 V；分別寫出截止時汲極電壓 (+5 V) 與飽和區邊界 (<i>V</i><sub>G</sub> − <i>V</i><sub>t</sub>) 取平均即可定出 <i>V</i><sub>D</sub>。",
      "zhGuide": {
        "concept": "在 ±<i>V</i> 雙電源偏壓中，<i>V</i><sub>G</sub> = 0 V 使源極位於負電位 −<i>V</i><sub>GS</sub>；將直流工作點 <i>V</i><sub>D</sub> 設於截止點 (+<i>V</i><sub>DD</sub>) 與飽和邊界 (<i>V</i><sub>G</sub> − <i>V</i><sub>t</sub>) 之中點可獲得最大的對稱擺幅。",
        "steps": [
          {
            "title": "步驟 1：求 <i>V</i><sub>OV</sub>、<i>V</i><sub>GS</sub> 與源極電壓 <i>V</i><sub>S</sub>",
            "html": "由飽和區電流公式求過驅動電壓：<span class=\"math-block\"><i>I</i><sub>D</sub> = <span class=\"frac\"><span>1</span><span>2</span></span><i>k</i><sub>n</sub><i>V</i><sub>OV</sub><sup>2</sup> ⇒ 0.5 = <span class=\"frac\"><span>1</span><span>2</span></span> × 1 × <i>V</i><sub>OV</sub><sup>2</sup> ⇒ <i>V</i><sub>OV</sub> = 1 V</span><span class=\"math-block\"><i>V</i><sub>GS</sub> = <i>V</i><sub>t</sub> + <i>V</i><sub>OV</sub> = 1.0 + 1 = 2 V</span>因閘極無直流電流，故 <span class=\"math\"><i>V</i><sub>G</sub> = 0 V</span>，得源極電位：<span class=\"math-block\"><i>V</i><sub>S</sub> = −<i>V</i><sub>GS</sub> = −2 V</span>"
          },
          {
            "title": "步驟 2：計算源極電阻 <i>R</i><sub>S</sub>",
            "html": "負電源為 <span class=\"math\">−5 V</span>，故：<span class=\"math-block\"><i>R</i><sub>S</sub> = <span class=\"frac\"><span><i>V</i><sub>S</sub> − (−5)</span><span><i>I</i><sub>D</sub></span></span> = <span class=\"frac\"><span>−2 + 5</span><span>0.5</span></span> = 6.0 kΩ</span>"
          },
          {
            "title": "步驟 3：求中點汲極電壓 <i>V</i><sub>D</sub> 與汲極電阻 <i>R</i><sub>D</sub>",
            "html": "截止時電流為零，<span class=\"math\"><i>V</i><sub>D,cutoff</sub> = +5 V</span>；進入三極管區之邊界為 <span class=\"math\"><i>V</i><sub>D,sat</sub> = <i>V</i><sub>G</sub> − <i>V</i><sub>t</sub> = 0 − 1.0 = −1 V</span>。取兩者之中點：<span class=\"math-block\"><i>V</i><sub>D</sub> = <span class=\"frac\"><span>5 + (−1)</span><span>2</span></span> = +2 V</span>因此汲極電阻為：<span class=\"math-block\"><i>R</i><sub>D</sub> = <span class=\"frac\"><span>5 − 2</span><span>0.5</span></span> = 6.0 kΩ</span>"
          }
        ],
        "pitfalls": [
          "計算進入三極管區邊界 <i>V</i><sub>D</sub> = <i>V</i><sub>G</sub> − <i>V</i><sub>t</sub> 時，若閘極為固定偏壓（<i>V</i><sub>G</sub> = 0 V），邊界取決於 <i>V</i><sub>G</sub> − <i>V</i><sub>t</sub> = −1 V，切勿誤代入 <i>V</i><sub>S</sub>。",
          "官方解答中計算 <i>R</i><sub>S</sub> 的分母誤植為 <i>I</i><sub>C</sub>，實際應為 MOSFET 汲極電流 <i>I</i><sub>D</sub> = 0.5 mA。"
        ],
        "finalAnswer": "R_S = 6.0 kΩ (6 kΩ), R_D = 6.0 kΩ (6 kΩ)"
      }
    },
    {
      "id": "p6.93",
      "kind": "problem",
      "number": "6.93",
      "section": "6.4",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "MOSFET 偏壓分析",
        "電流穩定度",
        "元件參數變異"
      ],
      "keywords": "MOSFET bias analysis source resistance kn variation percentage increase 偏壓電流 參數變異 源極負回授",
      "enProblem": "<p>An NMOS transistor is connected in the bias circuit of Fig. 6.50(c), with <span class=\"math\"><i>V</i><sub>G</sub> = 5 V</span> and <span class=\"math\"><i>R</i><sub>S</sub> = 3 kΩ</span>. The transistor has <span class=\"math\"><i>V</i><sub>t</sub> = 1 V</span> and <span class=\"math\"><i>k</i><sub>n</sub> = 2 mA/V<sup>2</sup></span>. What bias current results? If a transistor for which <span class=\"math\"><i>k</i><sub>n</sub></span> is 50% higher is used, what is the resulting percentage increase in <span class=\"math\"><i>I</i><sub>D</sub></span>?</p>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_50.webp",
          "caption": "參考課本原圖 Figure 6.50"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_52.webp",
          "caption": "參考課本原圖 Figure 6.52"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_93_prob.webp",
          "caption": "課本原題 Problem 6.93"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_93_prob.webp",
          "caption": "課本原題 Problem 6.93"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_50.webp",
          "caption": "參考課本原圖 Figure 6.50"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_52.webp",
          "caption": "參考課本原圖 Figure 6.52"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_93_sol.webp",
          "caption": "官方解答手冊 6.93"
        }
      ],
      "zhTranslation": "將一顆 NMOS 電晶體接成圖 6.50(c) 之偏壓電路，其中 <span class=\"math\"><i>V</i><sub>G</sub> = 5 V</span>、<span class=\"math\"><i>R</i><sub>S</sub> = 3 kΩ</span>。該電晶體具有 <span class=\"math\"><i>V</i><sub>t</sub> = 1 V</span> 與 <span class=\"math\"><i>k</i><sub>n</sub> = 2 mA/V<sup>2</sup></span>。試求所得之偏壓電流 <span class=\"math\"><i>I</i><sub>D</sub></span>。若改用一顆 <span class=\"math\"><i>k</i><sub>n</sub></span> 高出 <span class=\"math\">50%</span> 的電晶體，則 <span class=\"math\"><i>I</i><sub>D</sub></span> 將增加百分之多少？",
      "zhHint": "以 <i>V</i><sub>GS</sub> = <i>V</i><sub>G</sub> − <i>I</i><sub>D</sub><i>R</i><sub>S</sub> 代入飽和區電流公式解一元二次方程式，並利用 <i>V</i><sub>GS</sub> > <i>V</i><sub>t</sub> 剔除不合理解。",
      "zhGuide": {
        "concept": "源極電阻 <i>R</i><sub>S</sub> 透過負回授大幅抑制元件跨導參數 <i>k</i><sub>n</sub> 變異對靜態電流 <i>I</i><sub>D</sub> 的影響；解二次方程式時必須檢驗 <i>V</i><sub>GS</sub> > <i>V</i><sub>t</sub>。",
        "steps": [
          {
            "title": "步驟 1：求原始電晶體（<i>k</i><sub>n</sub> = 2 mA/V<sup>2</sup>）的偏壓電流",
            "html": "源極電壓 <span class=\"math\"><i>V</i><sub>S</sub> = <i>I</i><sub>D</sub><i>R</i><sub>S</sub> = 3<i>I</i><sub>D</sub></span>，故 <span class=\"math\"><i>V</i><sub>GS</sub> = 5 − 3<i>I</i><sub>D</sub></span>。代入飽和區公式：<span class=\"math-block\"><i>I</i><sub>D</sub> = <span class=\"frac\"><span>1</span><span>2</span></span><i>k</i><sub>n</sub>(<i>V</i><sub>GS</sub> − <i>V</i><sub>t</sub>)<sup>2</sup> = <span class=\"frac\"><span>1</span><span>2</span></span> × 2 × (5 − 3<i>I</i><sub>D</sub> − 1)<sup>2</sup> = 16 − 24<i>I</i><sub>D</sub> + 9<i>I</i><sub>D</sub><sup>2</sup></span>整理得：<span class=\"math-block\">9<i>I</i><sub>D</sub><sup>2</sup> − 25<i>I</i><sub>D</sub> + 16 = 0 ⇒ <i>I</i><sub>D</sub> = 1.78 mA 或 1 mA</span>當 <span class=\"math\"><i>I</i><sub>D</sub> = 1.78 mA</span> 時，<span class=\"math\"><i>V</i><sub>S</sub> = 5.33 V &gt; <i>V</i><sub>G</sub></span>，電晶體已截止故不合理；因此 <span class=\"math\"><i>I</i><sub>D</sub> = 1 mA</span>。"
          },
          {
            "title": "步驟 2：求 <i>k</i><sub>n</sub> 增加 50% 後的偏壓電流與增加百分比",
            "html": "當 <span class=\"math\"><i>k</i><sub>n</sub> = 1.5 × 2 = 3 mA/V<sup>2</sup></span> 時：<span class=\"math-block\"><i>I</i><sub>D</sub> = <span class=\"frac\"><span>1</span><span>2</span></span> × 3 × (4 − 3<i>I</i><sub>D</sub>)<sup>2</sup> = 1.5(16 − 24<i>I</i><sub>D</sub> + 9<i>I</i><sub>D</sub><sup>2</sup>)</span>化簡得：<span class=\"math-block\">9<i>I</i><sub>D</sub><sup>2</sup> − 24.67<i>I</i><sub>D</sub> + 16 = 0</span>解得兩個根為 <span class=\"math\">1.69 mA</span>（不合理）與 <span class=\"math\">1.05 mA</span>（精確值 <span class=\"math\">1.054 mA</span>）。因此電流增加百分比為：<span class=\"math-block\"><span class=\"frac\"><span>1.05 − 1</span><span>1</span></span> × 100% = 5%</span>（若未四捨五入則約為 <span class=\"math\">5.4%</span>）。"
          }
        ],
        "pitfalls": [
          "解 <i>I</i><sub>D</sub> 的二次方程式一定會出現兩個正根，其中較大的根會使 <i>V</i><sub>S</sub> > <i>V</i><sub>G</sub> − <i>V</i><sub>t</sub>（即 <i>V</i><sub>GS</sub> < <i>V</i><sub>t</sub>），務必排除！",
          "官方解答最後列到 <i>I</i><sub>D</sub> = 1.05 mA，別忘了進一步依題意算出電流增加百分比（5%）。"
        ],
        "finalAnswer": "原始 I_D = 1 mA；k_n 增加 50% 後 I_D = 1.05 mA，增加百分比為 5%（精確值約 5.4%）"
      }
    },
    {
      "id": "p6.94",
      "kind": "problem",
      "number": "6.94",
      "section": "6.4",
      "ready": true,
      "essential": true,
      "design": true,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "PMOS 直流偏壓設計",
        "飽和區邊界條件",
        "單電源分壓偏壓"
      ],
      "keywords": "PMOS biasing design Fig. P6.94 saturation edge V_SG voltage divider PMOS 偏壓設計 飽和區條件",
      "enProblem": "<p>Design the circuit in Fig. P6.94 so that the transistor operates in saturation with <span class=\"math\"><i>V</i><sub>D</sub></span> biased 1 V from the edge of the triode region, with <span class=\"math\"><i>I</i><sub>D</sub> = 1 mA</span> and <span class=\"math\"><i>V</i><sub>D</sub> = 3 V</span>, for each of the following two devices (use a 10-μA current in the voltage divider):</p><div class=\"en-subparts\"><div><b>(a)</b> <span class=\"math\">|<i>V</i><sub>t</sub>| = 1 V</span> and <span class=\"math\"><i>k</i>′<sub>p</sub><span class=\"frac\"><span><i>W</i></span><span><i>L</i></span></span> = 0.5 mA/V<sup>2</sup></span></div><div><b>(b)</b> <span class=\"math\">|<i>V</i><sub>t</sub>| = 2 V</span> and <span class=\"math\"><i>k</i>′<sub>p</sub><span class=\"frac\"><span><i>W</i></span><span><i>L</i></span></span> = 1.25 mA/V<sup>2</sup></span></div></div><p>For each case, specify the values of <span class=\"math\"><i>V</i><sub>G</sub></span>, <span class=\"math\"><i>V</i><sub>D</sub></span>, <span class=\"math\"><i>V</i><sub>S</sub></span>, <span class=\"math\"><i>R</i><sub>1</sub></span>, <span class=\"math\"><i>R</i><sub>2</sub></span>, <span class=\"math\"><i>R</i><sub>S</sub></span>, and <span class=\"math\"><i>R</i><sub>D</sub></span>.</p>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_94.webp",
          "caption": "原題電路圖 Figure P6.94"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_54.webp",
          "caption": "參考課本原圖 Figure 6.54"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_94_prob.webp",
          "caption": "課本原題 Problem 6.94"
        },
        {
          "src": "./assets/electronics-ch6/p6_94_prob_2.webp",
          "caption": "課本原題 Problem 6.94（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_94_prob_3.webp",
          "caption": "課本原題 Problem 6.94（續 3）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_94_prob.webp",
          "caption": "課本原題 Problem 6.94"
        },
        {
          "src": "./assets/electronics-ch6/p6_94_prob_2.webp",
          "caption": "課本原題 Problem 6.94（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_94_prob_3.webp",
          "caption": "課本原題 Problem 6.94（續 3）"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_94.webp",
          "caption": "原題電路圖 Figure P6.94"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_54.webp",
          "caption": "參考課本原圖 Figure 6.54"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_94_sol.webp",
          "caption": "官方解答手冊 6.94"
        },
        {
          "src": "./assets/electronics-ch6/p6_94_sol_2.webp",
          "caption": "官方解答手冊 6.94（續 2）"
        }
      ],
      "zhTranslation": "設計圖 P6.94 所示之 PMOS 電路，使其在飽和區工作，且 <span class=\"math\"><i>V</i><sub>D</sub></span> 距離進入三極管區之邊界尚有 <span class=\"math\">1 V</span>，同時滿足 <span class=\"math\"><i>I</i><sub>D</sub> = 1 mA</span> 與 <span class=\"math\"><i>V</i><sub>D</sub> = 3 V</span>。針對下列兩種電晶體分別完成設計（分壓器電流請取 <span class=\"math\">10 μA</span>）：<br>(a) <span class=\"math\">|<i>V</i><sub>t</sub>| = 1 V</span> 且 <span class=\"math\"><i>k'</i><sub>p</sub>(<i>W</i>/<i>L</i>) = 0.5 mA/V<sup>2</sup></span><br>(b) <span class=\"math\">|<i>V</i><sub>t</sub>| = 2 V</span> 且 <span class=\"math\"><i>k'</i><sub>p</sub>(<i>W</i>/<i>L</i>) = 1.25 mA/V<sup>2</sup></span><br>對每一種情況，試求 <span class=\"math\"><i>V</i><sub>G</sub></span>、<span class=\"math\"><i>V</i><sub>D</sub></span>、<span class=\"math\"><i>V</i><sub>S</sub></span>、<span class=\"math\"><i>R</i><sub>1</sub></span>、<span class=\"math\"><i>R</i><sub>2</sub></span>、<span class=\"math\"><i>R</i><sub>S</sub></span> 與 <span class=\"math\"><i>R</i><sub>D</sub></span> 之值。",
      "zhHint": "PMOS 進入飽和區條件為 <i>V</i><sub>SD</sub> ≥ <i>V</i><sub>SG</sub> − |<i>V</i><sub>t</sub>|，即 <i>V</i><sub>D</sub> ≤ <i>V</i><sub>G</sub> + |<i>V</i><sub>t</sub>|；距三極管區邊界 1 V 代表 <i>V</i><sub>D</sub> = <i>V</i><sub>G</sub> + |<i>V</i><sub>t</sub>| − 1。",
      "zhGuide": {
        "concept": "PMOS 的源極接正電位、汲極接負側（或接地電阻），其電流方向由源極流向汲極；飽和區判別條件為 <i>V</i><sub>D</sub> ≤ <i>V</i><sub>G</sub> + |<i>V</i><sub>t</sub>|。",
        "steps": [
          {
            "title": "步驟 1：求共通之 <i>R</i><sub>D</sub> 與 <i>V</i><sub>G</sub> + |<i>V</i><sub>t</sub>| 條件",
            "html": "由圖 P6.94 知電源 <span class=\"math\"><i>V</i><sub>DD</sub> = +10 V</span>，且 <span class=\"math\"><i>I</i><sub>D</sub> = 1 mA</span>、<span class=\"math\"><i>V</i><sub>D</sub> = 3 V</span>，故：<span class=\"math-block\"><i>R</i><sub>D</sub> = <span class=\"frac\"><span><i>V</i><sub>D</sub></span><span><i>I</i><sub>D</sub></span></span> = <span class=\"frac\"><span>3 V</span><span>1 mA</span></span> = 3 kΩ</span>欲使電晶體在距離三極管區邊界 <span class=\"math\">1 V</span> 處操作於飽和區：<span class=\"math-block\"><i>V</i><sub>D</sub> = <i>V</i><sub>G</sub> + |<i>V</i><sub>t</sub>| − 1 ⇒ 3 = <i>V</i><sub>G</sub> + |<i>V</i><sub>t</sub>| − 1 ⇒ <i>V</i><sub>G</sub> + |<i>V</i><sub>t</sub>| = 4 V</span>"
          },
          {
            "title": "步驟 2：第 (a) 題（|<i>V</i><sub>t</sub>| = 1 V, <i>k</i><sub>p</sub> = 0.5 mA/V<sup>2</sup>）",
            "html": "<span class=\"math\"><i>V</i><sub>G</sub> = 4 − 1 = 3 V</span>。分壓器電流 <span class=\"math\"><i>I</i><sub>G</sub> = 10 μA</span>，故：<span class=\"math-block\"><i>R</i><sub>2</sub> = <span class=\"frac\"><span>3 V</span><span>10 μA</span></span> = 0.3 MΩ (300 kΩ), <i>R</i><sub>1</sub> = <span class=\"frac\"><span>10 − 3</span><span>10 μA</span></span> = 0.7 MΩ (700 kΩ)</span>再由 PMOS 飽和電流求 <span class=\"math\"><i>V</i><sub>SG</sub></span>：<span class=\"math-block\">1 = <span class=\"frac\"><span>1</span><span>2</span></span> × 0.5(<i>V</i><sub>SG</sub> − 1)<sup>2</sup> ⇒ <i>V</i><sub>SG</sub> = 3 V</span>故 <span class=\"math\"><i>V</i><sub>S</sub> = <i>V</i><sub>G</sub> + <i>V</i><sub>SG</sub> = 3 + 3 = 6 V</span>，且：<span class=\"math-block\"><i>R</i><sub>S</sub> = <span class=\"frac\"><span>10 − 6</span><span>1</span></span> = 4 kΩ</span>"
          },
          {
            "title": "步驟 3：第 (b) 題（|<i>V</i><sub>t</sub>| = 2 V, <i>k</i><sub>p</sub> = 1.25 mA/V<sup>2</sup>）",
            "html": "<span class=\"math\"><i>V</i><sub>G</sub> = 4 − 2 = 2 V</span>。由分壓器電流 <span class=\"math\">10 μA</span> 得：<span class=\"math-block\"><i>R</i><sub>2</sub> = <span class=\"frac\"><span>2 V</span><span>10 μA</span></span> = 0.2 MΩ (200 kΩ), <i>R</i><sub>1</sub> = <span class=\"frac\"><span>10 − 2</span><span>10 μA</span></span> = 0.8 MΩ (800 kΩ)</span>由飽和電流求 <span class=\"math\"><i>V</i><sub>SG</sub></span>：<span class=\"math-block\">1 = <span class=\"frac\"><span>1</span><span>2</span></span> × 1.25(<i>V</i><sub>SG</sub> − 2)<sup>2</sup> ⇒ <i>V</i><sub>SG</sub> = 2 + √1.6 = 3.265 V</span>故 <span class=\"math\"><i>V</i><sub>S</sub> = 2 + 3.265 = 5.265 V</span>，且：<span class=\"math-block\"><i>R</i><sub>S</sub> = <span class=\"frac\"><span>10 − 5.265</span><span>1</span></span> ≈ 4.7 kΩ</span>"
          }
        ],
        "pitfalls": [
          "PMOS 的極性與 NMOS 相反：<i>V</i><sub>S</sub> > <i>V</i><sub>G</sub> > <i>V</i><sub>D</sub>，進入三極管區的臨界條件為 <i>V</i><sub>D</sub> = <i>V</i><sub>G</sub> + |<i>V</i><sub>t</sub>|，且飽和區要求 <i>V</i><sub>D</sub> ≤ <i>V</i><sub>G</sub> + |<i>V</i><sub>t</sub>|。",
          "<i>R</i><sub>S</sub> 接在 +10 V 與 <i>V</i><sub>S</sub> 之間，<i>R</i><sub>D</sub> 接在 <i>V</i><sub>D</sub> 與地之間，列歐姆定律時切勿搞反。"
        ],
        "finalAnswer": "(a) V_G = 3 V, V_D = 3 V, V_S = 6 V, R_1 = 0.7 MΩ, R_2 = 0.3 MΩ, R_S = 4 kΩ, R_D = 3 kΩ；(b) V_G = 2 V, V_D = 3 V, V_S = 5.265 V, R_1 = 0.8 MΩ, R_2 = 0.2 MΩ, R_S = 4.7 kΩ, R_D = 3 kΩ"
      }
    },
    {
      "id": "p6.95",
      "kind": "problem",
      "number": "6.95",
      "section": "6.4",
      "ready": true,
      "essential": true,
      "design": true,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "汲極至閘極回授偏壓",
        "直流偏壓設計",
        "飽和區信號擺幅"
      ],
      "keywords": "MOSFET feedback bias drain to gate Fig. P6.95 negative swing RG1 RG2 回授偏壓 汲極擺幅",
      "enProblem": "<p>Fig. P6.95 shows a variation of the feedback-bias circuit of Fig. 6.52. Using a 5-V supply with an NMOS transistor for which <span class=\"math\"><i>V</i><sub>t</sub> = 0.8 V</span>, <span class=\"math\"><i>k</i><sub>n</sub> = 8 mA/V<sup>2</sup></span>, and <span class=\"math\">λ = 0</span>, provide a design that biases the transistor at <span class=\"math\"><i>I</i><sub>D</sub> = 1 mA</span> with <span class=\"math\"><i>V</i><sub>DS</sub></span> large enough to allow saturation operation for a 2-V negative signal swing at the drain. Use 22 MΩ as the largest resistor in the feedback-bias network. What values of <span class=\"math\"><i>R</i><sub>D</sub></span>, <span class=\"math\"><i>R</i><sub>G1</sub></span>, and <span class=\"math\"><i>R</i><sub>G2</sub></span> have you chosen? Specify all resistors to two significant digits.</p>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_94.webp",
          "caption": "原題電路圖 Figure P6.94"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_52.webp",
          "caption": "參考課本原圖 Figure 6.52"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_95_prob.webp",
          "caption": "課本原題 Problem 6.95"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_95_prob.webp",
          "caption": "課本原題 Problem 6.95"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_94.webp",
          "caption": "原題電路圖 Figure P6.94"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_52.webp",
          "caption": "參考課本原圖 Figure 6.52"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_95_sol.webp",
          "caption": "官方解答手冊 6.95"
        },
        {
          "src": "./assets/electronics-ch6/p6_95_sol_2.webp",
          "caption": "官方解答手冊 6.95（續 2）"
        }
      ],
      "zhTranslation": "圖 P6.95 顯示圖 6.52 回授偏壓電路的變化型。使用 <span class=\"math\">5 V</span> 電源與一顆參數為 <span class=\"math\"><i>V</i><sub>t</sub> = 0.8 V</span>、<span class=\"math\"><i>k</i><sub>n</sub> = 8 mA/V<sup>2</sup></span>、<span class=\"math\"><i>λ</i> = 0</span> 的 NMOS 電晶體，試設計電路使電晶體偏壓於 <span class=\"math\"><i>I</i><sub>D</sub> = 1 mA</span>，且 <span class=\"math\"><i>V</i><sub>DS</sub></span> 足夠大以允許汲極處有 <span class=\"math\">2 V</span> 負向信號擺幅而仍保持於飽和區。回授偏壓網路中最大電阻請選用 <span class=\"math\">22 MΩ</span>。<br>請問你選用的 <span class=\"math\"><i>R</i><sub>D</sub></span>、<span class=\"math\"><i>R</i><sub>G1</sub></span> 與 <span class=\"math\"><i>R</i><sub>G2</sub></span> 數值為何？所有電阻值請以兩位有效數字表示。",
      "zhHint": "由 <i>I</i><sub>D</sub> = 1 mA 求出 <i>V</i><sub>OV</sub> 與 <i>V</i><sub>GS</sub>；為允許 2 V 負向擺幅而不進入三極管區，需設定 <i>V</i><sub>D</sub> = <i>V</i><sub>OV</sub> + 2 V，再依 <i>R</i><sub>G1</sub>、<i>R</i><sub>G2</sub> 的壓降決定何者為 22 MΩ。",
      "zhGuide": {
        "concept": "此電路利用汲極經分壓網路 <i>R</i><sub>G1</sub>、<i>R</i><sub>G2</sub> 回授至閘極，可將 <i>V</i><sub>D</sub> 設定在與 <i>V</i><sub>GS</sub> 不同的理想電位，同時維持負回授穩壓效果，且微安培級以下的分壓電流可忽略不計。",
        "steps": [
          {
            "title": "步驟 1：求 <i>V</i><sub>OV</sub>、<i>V</i><sub>D</sub> 與汲極電阻 <i>R</i><sub>D</sub>",
            "html": "由飽和電流求過驅動電壓：<span class=\"math-block\"><i>I</i><sub>D</sub> = <span class=\"frac\"><span>1</span><span>2</span></span><i>k</i><sub>n</sub><i>V</i><sub>OV</sub><sup>2</sup> ⇒ 1 = <span class=\"frac\"><span>1</span><span>2</span></span> × 8 × <i>V</i><sub>OV</sub><sup>2</sup> ⇒ <i>V</i><sub>OV</sub> = 0.5 V</span>電晶體在 <span class=\"math\"><i>v</i><sub>D</sub> &lt; <i>V</i><sub>OV</sub></span> 時離開飽和區，欲允許 <span class=\"math\">2 V</span> 負向擺幅，選取：<span class=\"math-block\"><i>V</i><sub>D</sub> = <i>V</i><sub>OV</sub> + 2 = 0.5 + 2 = 2.5 V</span>因回授分支電流 <span class=\"math\"><i>I</i><sub>G</sub> ≪ <i>I</i><sub>D</sub></span>，可得：<span class=\"math-block\"><i>R</i><sub>D</sub> = <span class=\"frac\"><span><i>V</i><sub>DD</sub> − <i>V</i><sub>D</sub></span><span><i>I</i><sub>D</sub></span></span> = <span class=\"frac\"><span>5 − 2.5</span><span>1</span></span> = 2.5 kΩ</span>"
          },
          {
            "title": "步驟 2：決定回授分壓電阻 <i>R</i><sub>G1</sub> 與 <i>R</i><sub>G2</sub>",
            "html": "閘源極偏壓為：<span class=\"math-block\"><i>V</i><sub>GS</sub> = <i>V</i><sub>t</sub> + <i>V</i><sub>OV</sub> = 0.8 + 0.5 = 1.3 V</span>故 <span class=\"math\"><i>R</i><sub>G2</sub></span> 兩端壓降為 <span class=\"math\">1.3 V</span>，而 <span class=\"math\"><i>R</i><sub>G1</sub></span> 兩端壓降為 <span class=\"math\">2.5 − 1.3 = 1.2 V</span>。因此 <span class=\"math\"><i>R</i><sub>G2</sub></span> 較大，選取 <span class=\"math\"><i>R</i><sub>G2</sub> = 22 MΩ</span>，由分壓比例得：<span class=\"math-block\"><span class=\"frac\"><span><i>R</i><sub>G1</sub></span><span><i>R</i><sub>G2</sub></span></span> = <span class=\"frac\"><span>1.2</span><span>1.3</span></span> ⇒ <i>R</i><sub>G1</sub> = <span class=\"frac\"><span>1.2</span><span>1.3</span></span> × 22 = 20.3 MΩ</span>取兩位有效數字得 <span class=\"math\"><i>R</i><sub>G1</sub> = 20 MΩ</span>。"
          }
        ],
        "pitfalls": [
          "注意比較兩電阻上的壓降：<i>R</i><sub>G2</sub> 跨壓為 1.3 V，<i>R</i><sub>G1</sub> 跨壓為 1.2 V，故較大者為 <i>R</i><sub>G2</sub> = 22 MΩ（官方解答手冊末行誤將 <i>R</i><sub>G2</sub> = 22 MΩ 印成 <i>R</i><sub>G1</sub> = 22 MΩ，前文推導確認應為 <i>R</i><sub>G2</sub> = 22 MΩ、<i>R</i><sub>G1</sub> = 20 MΩ）。"
        ],
        "finalAnswer": "R_D = 2.5 kΩ, R_G1 = 20 MΩ, R_G2 = 22 MΩ"
      }
    },
    {
      "id": "p6.96",
      "kind": "problem",
      "number": "6.96",
      "section": "6.4",
      "ready": true,
      "essential": true,
      "design": true,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "BJT 單電源分壓偏壓",
        "5% 標準電阻選用",
        "β 變化影響評估"
      ],
      "keywords": "BJT single supply bias Fig. 6.54(a) 5% standard resistors Appendix J beta=90 單電源偏壓 分壓網路",
      "enProblem": "<p>Consider the single-supply bias network shown in Fig. 6.54(a). Provide a design using a 9-V supply in which the supply voltage is equally split between <span class=\"math\"><i>R</i><sub>C</sub></span>, <span class=\"math\"><i>V</i><sub>CE</sub></span>, and <span class=\"math\"><i>R</i><sub>E</sub></span> with a collector current of 0.6 mA. The transistor β is specified to have a minimum value of 90. Use a voltage-divider current of <span class=\"math\"><span class=\"frac\"><span><i>I</i><sub>E</sub></span><span>10</span></span></span>, or slightly higher. Since a reasonable design should operate for the best transistors for which β is very high, do your initial design with <span class=\"math\">β = ∞</span>. Then choose suitable 5% resistors (see Appendix J), making the choice in a way that will result in a <span class=\"math\"><i>V</i><sub>BB</sub></span> that is slightly higher than the ideal value. Specify the values you have chosen for <span class=\"math\"><i>R</i><sub>E</sub></span>, <span class=\"math\"><i>R</i><sub>C</sub></span>, <span class=\"math\"><i>R</i><sub>1</sub></span>, and <span class=\"math\"><i>R</i><sub>2</sub></span>. Now, find <span class=\"math\"><i>V</i><sub>B</sub></span>, <span class=\"math\"><i>V</i><sub>E</sub></span>, <span class=\"math\"><i>V</i><sub>C</sub></span>, and <span class=\"math\"><i>I</i><sub>C</sub></span> for your final design using <span class=\"math\">β = 90</span>.</p>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_54.webp",
          "caption": "參考課本原圖 Figure 6.54"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_96_prob.webp",
          "caption": "課本原題 Problem 6.96"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_96_prob.webp",
          "caption": "課本原題 Problem 6.96"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_54.webp",
          "caption": "參考課本原圖 Figure 6.54"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_96_sol.webp",
          "caption": "官方解答手冊 6.96"
        },
        {
          "src": "./assets/electronics-ch6/p6_96_sol_2.webp",
          "caption": "官方解答手冊 6.96（續 2）"
        }
      ],
      "zhTranslation": "考慮圖 6.54(a) 所示之單電源 BJT 偏壓網路。使用 <span class=\"math\">9 V</span> 電源設計電路，使電源電壓均分於 <span class=\"math\"><i>R</i><sub>C</sub></span>、<span class=\"math\"><i>V</i><sub>CE</sub></span> 與 <span class=\"math\"><i>R</i><sub>E</sub></span> 上，且集極電流 <span class=\"math\"><i>I</i><sub>C</sub> = 0.6 mA</span>。電晶體規定之最小 <span class=\"math\"><i>β</i></span> 值為 <span class=\"math\">90</span>，分壓器電流取 <span class=\"math\"><i>I</i><sub>E</sub> / 10</span> 或略高。由於合理設計應適用於 <span class=\"math\"><i>β</i></span> 極高的優良電晶體，請先以 <span class=\"math\"><i>β</i> = ∞</span> 進行初始設計，再選用適當的 <span class=\"math\">5%</span> 標準電阻（見附錄 J），選取方式應使 <span class=\"math\"><i>V</i><sub>BB</sub></span> 略高於理想值。試列出所選之 <span class=\"math\"><i>R</i><sub>E</sub></span>、<span class=\"math\"><i>R</i><sub>C</sub></span>、<span class=\"math\"><i>R</i><sub>1</sub></span> 與 <span class=\"math\"><i>R</i><sub>2</sub></span>，並計算此最終設計在 <span class=\"math\"><i>β</i> = 90</span> 時的 <span class=\"math\"><i>V</i><sub>B</sub></span>、<span class=\"math\"><i>V</i><sub>E</sub></span>、<span class=\"math\"><i>V</i><sub>C</sub></span> 與 <span class=\"math\"><i>I</i><sub>C</sub></span>。",
      "zhHint": "依題意先令 <i>β</i> = ∞（<i>I</i><sub>E</sub> = <i>I</i><sub>C</sub> = 0.6 mA）算出理想 <i>R</i><sub>E</sub>、<i>R</i><sub>C</sub> 及 <i>I</i><sub>div</sub> = 0.06 mA 下的 <i>R</i><sub>1</sub>、<i>R</i><sub>2</sub>，再挑選使 <i>V</i><sub>BB</sub> 略高於 3.7 V 的 5% 電阻並以戴維寧等效驗算 <i>β</i> = 90。",
      "zhGuide": {
        "concept": "單電源 BJT 分壓偏壓先以 <i>β</i> = ∞ 完成理想設計，刻意使實際分壓比 <i>V</i><sub>BB</sub> 略高於理想值可補償有限 <i>β</i> 時基極電流在 <i>R</i><sub>B</sub> 上造成的壓降。",
        "steps": [
          {
            "title": "步驟 1：以 <i>β</i> = ∞ 進行初始設計",
            "html": "<span class=\"math\">9 V</span> 均分為三份，即 <span class=\"math\"><i>V</i><sub>E</sub> = 3 V</span>、<span class=\"math\"><i>V</i><sub>CE</sub> = 3 V</span>、<span class=\"math\"><i>I</i><sub>C</sub><i>R</i><sub>C</sub> = 3 V</span>。取 <span class=\"math\"><i>β</i> = ∞</span> 時 <span class=\"math\"><i>I</i><sub>E</sub> = <i>I</i><sub>C</sub> = 0.6 mA</span>：<span class=\"math-block\"><i>R</i><sub>E</sub> = <span class=\"frac\"><span>3 V</span><span>0.6 mA</span></span> = 5.0 kΩ, <i>R</i><sub>C</sub> = <span class=\"frac\"><span>3 V</span><span>0.6 mA</span></span> = 5.0 kΩ</span>基極理想電壓為 <span class=\"math\"><i>V</i><sub>B</sub> = <i>V</i><sub>E</sub> + 0.7 = 3.7 V</span>。取分壓電流 <span class=\"math\"><i>I</i><sub>div</sub> = <i>I</i><sub>E</sub> / 10 = 0.06 mA</span>：<span class=\"math-block\"><i>R</i><sub>1</sub> = <span class=\"frac\"><span>9 − 3.7</span><span>0.06</span></span> = 88.3 kΩ, <i>R</i><sub>2</sub> = <span class=\"frac\"><span>3.7</span><span>0.06</span></span> = 61.7 kΩ</span>"
          },
          {
            "title": "步驟 2：選用 5% 標準電阻使 <i>V</i><sub>BB</sub> 略高於 3.7 V",
            "html": "查附錄 J 之 5% 標準電阻表，最接近 <span class=\"math\">5.0 kΩ</span> 者為 <span class=\"math\"><i>R</i><sub>E</sub> = <i>R</i><sub>C</sub> = 5.1 kΩ</span>。分壓電阻選取 <span class=\"math\"><i>R</i><sub>1</sub> = 82 kΩ</span>、<span class=\"math\"><i>R</i><sub>2</sub> = 62 kΩ</span>，此時無載分壓與總電流為：<span class=\"math-block\"><i>V</i><sub>BB</sub> = 9 × <span class=\"frac\"><span>62</span><span>82 + 62</span></span> = 3.875 V (&gt; 3.7 V), <i>I</i><sub>div</sub> = <span class=\"frac\"><span>9</span><span>144 kΩ</span></span> = 0.0625 mA (&gt; 0.06 mA)</span><span class=\"math-block\"><i>R</i><sub>B</sub> = <i>R</i><sub>1</sub> ∥ <i>R</i><sub>2</sub> = 82 ∥ 62 = 35.31 kΩ</span>"
          },
          {
            "title": "步驟 3：計算 <i>β</i> = 90 時之實際工作點",
            "html": "利用圖 6.54(b) 戴維寧等效迴路公式（式 6.143）代入 <span class=\"math\"><i>β</i> = 90</span>（<span class=\"math\"><i>α</i> = 90/91 = 0.989</span>）：<span class=\"math-block\"><i>I</i><sub>E</sub> = <span class=\"frac\"><span><i>V</i><sub>BB</sub> − <i>V</i><sub>BE</sub></span><span><i>R</i><sub>E</sub> + <i>R</i><sub>B</sub> / (<i>β</i> + 1)</span></span> = <span class=\"frac\"><span>3.875 − 0.7</span><span>5.1 + 35.31 / 91</span></span> = <span class=\"frac\"><span>3.175</span><span>5.488</span></span> = 0.579 mA</span><span class=\"math-block\"><i>I</i><sub>C</sub> = <i>α</i><i>I</i><sub>E</sub> = <span class=\"frac\"><span>90</span><span>91</span></span> × 0.579 = 0.572 mA</span><span class=\"math-block\"><i>V</i><sub>E</sub> = <i>I</i><sub>E</sub><i>R</i><sub>E</sub> = 0.579 × 5.1 = 2.95 V</span><span class=\"math-block\"><i>V</i><sub>B</sub> = <i>V</i><sub>E</sub> + 0.7 = 3.65 V</span><span class=\"math-block\"><i>V</i><sub>C</sub> = 9 − <i>I</i><sub>C</sub><i>R</i><sub>C</sub> = 9 − 0.572 × 5.1 = 6.08 V</span>"
          }
        ],
        "pitfalls": [
          "版本差異提醒：第 8 版課本題目為 <i>I</i><sub>C</sub> = 0.6 mA、<i>β</i><sub>min</sub> = 90 且先以 <i>β</i> = ∞ 設計；本系統隨附之舊版解答圖片為 <i>I</i><sub>C</sub> = 0.5 mA、<i>β</i> = 80（對應 <i>R</i><sub>E</sub> = <i>R</i><sub>C</sub> = 6.2 kΩ、<i>R</i><sub>1</sub> = 100 kΩ、<i>R</i><sub>2</sub> = 82 kΩ），研讀時請以第 8 版題目推導為準。",
          "若 5% 電阻改選 <i>R</i><sub>1</sub> = 75 kΩ、<i>R</i><sub>2</sub> = 56 kΩ 亦符合 <i>V</i><sub>BB</sub> = 3.85 V > 3.7 V 的條件，工程設計允許些微不同標準值組合。"
        ],
        "finalAnswer": "R_E = R_C = 5.1 kΩ, R_1 = 82 kΩ, R_2 = 62 kΩ；在 β = 90 時：I_C = 0.57 mA, V_E = 2.95 V, V_B = 3.65 V, V_C = 6.08 V"
      }
    },
    {
      "id": "p6.97",
      "kind": "problem",
      "number": "6.97",
      "section": "6.4",
      "ready": true,
      "essential": true,
      "design": true,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "BJT 雙電源偏壓",
        "5% 標準電阻設計",
        "β 獨立性驗證"
      ],
      "keywords": "BJT two power supplies Fig. 6.55 beta=50 beta=inf 5% resistors 雙電源偏壓 射極穩定",
      "enProblem": "<p>Design the circuit in Fig. 6.55 using ±1.5-V supplies, <span class=\"math\"><i>I</i><sub>C</sub> = 0.2 mA</span>, and <span class=\"math\"><i>V</i><sub>C</sub></span> placed 1 V above <span class=\"math\"><i>V</i><sub>E</sub></span>. The transistor to be used has a minimum β of 50. Design for the device with the lowest β and use the largest value for <span class=\"math\"><i>R</i><sub>C</sub></span> consistent with limiting the voltage drop across it to approximately one-tenth the voltage drop across <span class=\"math\"><i>R</i><sub>E</sub></span>. Use standard 5% resistors (see Appendix J). Evaluate your design by calculating <span class=\"math\"><i>I</i><sub>C</sub></span>, <span class=\"math\"><i>V</i><sub>E</sub></span>, <span class=\"math\"><i>V</i><sub>B</sub></span>, and <span class=\"math\"><i>V</i><sub>C</sub></span> for the two cases: <span class=\"math\">β = ∞</span> and <span class=\"math\">β = 50</span>.</p>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_55.webp",
          "caption": "參考課本原圖 Figure 6.55"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_97_prob.webp",
          "caption": "課本原題 Problem 6.97"
        },
        {
          "src": "./assets/electronics-ch6/p6_97_prob_2.webp",
          "caption": "課本原題 Problem 6.97（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_97_prob.webp",
          "caption": "課本原題 Problem 6.97"
        },
        {
          "src": "./assets/electronics-ch6/p6_97_prob_2.webp",
          "caption": "課本原題 Problem 6.97（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_55.webp",
          "caption": "參考課本原圖 Figure 6.55"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_97_sol.webp",
          "caption": "官方解答手冊 6.97"
        },
        {
          "src": "./assets/electronics-ch6/p6_97_sol_2.webp",
          "caption": "官方解答手冊 6.97（續 2）"
        }
      ],
      "zhTranslation": "使用 <span class=\"math\">±1.5 V</span> 電源設計圖 6.55 之電路，使 <span class=\"math\"><i>I</i><sub>C</sub> = 0.2 mA</span>，且 <span class=\"math\"><i>V</i><sub>C</sub></span> 高於 <span class=\"math\"><i>V</i><sub>E</sub></span> <span class=\"math\">1 V</span>。所用電晶體之最小 <span class=\"math\"><i>β</i></span> 為 <span class=\"math\">50</span>。請針對最小 <span class=\"math\"><i>β</i></span> 進行設計，並選用滿足 <span class=\"math\"><i>R</i><sub>B</sub></span> 兩端壓降約為 <span class=\"math\"><i>R</i><sub>E</sub></span> 兩端壓降十分之一的最大 <span class=\"math\"><i>R</i><sub>B</sub></span> 值，電阻請採用標準 <span class=\"math\">5%</span> 電阻（見附錄 J）。<br>完成設計後，請分別計算 <span class=\"math\"><i>β</i> = ∞</span> 與 <span class=\"math\"><i>β</i> = 50</span> 兩種情況下的 <span class=\"math\"><i>I</i><sub>C</sub></span>、<span class=\"math\"><i>V</i><sub>E</sub></span>、<span class=\"math\"><i>V</i><sub>B</sub></span> 與 <span class=\"math\"><i>V</i><sub>C</sub></span>。",
      "zhHint": "利用條件 <i>I</i><sub>B</sub><i>R</i><sub>B</sub> = 0.1<i>I</i><sub>E</sub><i>R</i><sub>E</sub> 可直接推得 <i>R</i><sub>B</sub> = 0.1(<i>β</i> + 1)<i>R</i><sub>E</sub> = 5.1<i>R</i><sub>E</sub>，再代入基極－射極迴路求理想 <i>R</i><sub>E</sub>、<i>R</i><sub>B</sub> 與 <i>R</i><sub>C</sub>。",
      "zhGuide": {
        "concept": "雙電源偏壓利用 <i>R</i><sub>E</sub> 建立幾乎與 <i>β</i> 無關的射極電流；限制 <i>I</i><sub>B</sub><i>R</i><sub>B</sub> ≤ 0.1<i>I</i><sub>E</sub><i>R</i><sub>E</sub> 即相當於讓 <i>R</i><sub>B</sub>/(<i>β</i>+1) ≤ 0.1<i>R</i><sub>E</sub>，確保偏壓穩定。",
        "steps": [
          {
            "title": "步驟 1：針對 <i>β</i> = 50 求解理想電阻值",
            "html": "於 <span class=\"math\"><i>β</i> = 50</span> 時，<span class=\"math\"><i>α</i> = 50/51</span>，故 <span class=\"math\"><i>I</i><sub>E</sub> = <i>I</i><sub>C</sub> / <i>α</i> = 0.2 / (50/51) = 0.204 mA</span>。由壓降限制條件：<span class=\"math-block\"><i>I</i><sub>B</sub><i>R</i><sub>B</sub> = 0.1<i>I</i><sub>E</sub><i>R</i><sub>E</sub> ⇒ <i>R</i><sub>B</sub> = 0.1 × <span class=\"frac\"><span><i>I</i><sub>E</sub></span><span><i>I</i><sub>B</sub></span></span> × <i>R</i><sub>E</sub> = 0.1 × 51 × <i>R</i><sub>E</sub> = 5.1<i>R</i><sub>E</sub></span>代入基射極迴路方程式：<span class=\"math-block\"><i>I</i><sub>E</sub> = <span class=\"frac\"><span>1.5 − 0.7</span><span><i>R</i><sub>E</sub> + <i>R</i><sub>B</sub> / 51</span></span> = <span class=\"frac\"><span>0.8</span><span>1.1<i>R</i><sub>E</sub></span></span> = 0.204 mA ⇒ <i>R</i><sub>E</sub> = 3.57 kΩ</span><span class=\"math-block\"><i>R</i><sub>B</sub> = 5.1 × 3.57 = 18.18 kΩ</span><span class=\"math-block\"><i>V</i><sub>E</sub> = −1.5 + 0.204 × 3.57 = −0.773 V, <i>V</i><sub>C</sub> = <i>V</i><sub>E</sub> + 1 = +0.227 V</span><span class=\"math-block\"><i>R</i><sub>C</sub> = <span class=\"frac\"><span>1.5 − 0.227</span><span>0.2</span></span> = 6.36 kΩ</span>"
          },
          {
            "title": "步驟 2：選取 5% 標準電阻（附錄 J）",
            "html": "查表選取最接近的 5% 電阻：<span class=\"math-block\"><i>R</i><sub>E</sub> = 3.6 kΩ, <i>R</i><sub>C</sub> = 6.2 kΩ, <i>R</i><sub>B</sub> = 18 kΩ</span>"
          },
          {
            "title": "步驟 3：驗證 <i>β</i> = ∞ 與 <i>β</i> = 50 之工作點",
            "html": "<b>當 <span class=\"math\"><i>β</i> = ∞</span> 時</b>（<span class=\"math\"><i>I</i><sub>B</sub> = 0</span>）：<span class=\"math-block\"><i>I</i><sub>E</sub> = <span class=\"frac\"><span>1.5 − 0.7</span><span>3.6</span></span> = 0.222 mA, <i>I</i><sub>C</sub> = 0.222 mA</span><span class=\"math-block\"><i>V</i><sub>E</sub> = −1.5 + 0.222 × 3.6 = −0.70 V, <i>V</i><sub>B</sub> = 0 V, <i>V</i><sub>C</sub> = 1.5 − 6.2 × 0.222 = +0.12 V</span><b>當 <span class=\"math\"><i>β</i> = 50</span> 時</b>：<span class=\"math-block\"><i>I</i><sub>E</sub> = <span class=\"frac\"><span>1.5 − 0.7</span><span>3.6 + 18/51</span></span> = 0.202 mA, <i>I</i><sub>C</sub> = <span class=\"frac\"><span>50</span><span>51</span></span> × 0.202 = 0.198 mA</span><span class=\"math-block\"><i>V</i><sub>E</sub> = −1.5 + 0.202 × 3.6 = −0.77 V, <i>V</i><sub>B</sub> = <i>V</i><sub>E</sub> + 0.7 = −0.07 V</span><span class=\"math-block\"><i>V</i><sub>C</sub> = 1.5 − 6.2 × 0.198 = +0.27 V</span>（此時 <span class=\"math\"><i>V</i><sub>C</sub> − <i>V</i><sub>E</sub> = 1.04 V ≈ 1 V</span>，且 <span class=\"math\"><i>I</i><sub>B</sub><i>R</i><sub>B</sub> = 0.07 V ≈ 0.1<i>I</i><sub>E</sub><i>R</i><sub>E</sub></span>）。"
          }
        ],
        "pitfalls": [
          "版本差異提醒：第 8 版課本題目指定 <i>I</i><sub>C</sub> = 0.2 mA；隨附舊版解答圖片使用 <i>I</i><sub>C</sub> = 0.5 mA（得到 <i>R</i><sub>E</sub> = 1.5 kΩ、<i>R</i><sub>C</sub> = 2.4 kΩ、<i>R</i><sub>B</sub> = 7.5 kΩ），考試請務必看清題目給定的電流數值。",
          "基極經 <i>R</i><sub>B</sub> 接地，故當 <i>β</i> 有限時 <i>V</i><sub>B</sub> = −<i>I</i><sub>B</sub><i>R</i><sub>B</sub> 為微負電位，不可直接設 <i>V</i><sub>B</sub> = 0 V。"
        ],
        "finalAnswer": "R_E = 3.6 kΩ, R_C = 6.2 kΩ, R_B = 18 kΩ；β = ∞ 時：I_C = 0.222 mA, V_E = −0.70 V, V_B = 0 V, V_C = +0.12 V；β = 50 時：I_C = 0.198 mA, V_E = −0.77 V, V_B = −0.07 V, V_C = +0.27 V"
      }
    },
    {
      "id": "p6.98",
      "kind": "problem",
      "number": "6.98",
      "section": "6.4",
      "ready": true,
      "essential": true,
      "design": true,
      "difficulty": 1,
      "devices": [
        "BJT"
      ],
      "topics": [
        "BJT 集極－基極回授偏壓",
        "5% 標準電阻分析",
        "雙電阻分壓穩定改良"
      ],
      "keywords": "BJT collector-to-base feedback bias Fig. 6.56 Fig. P6.98 RB1 RB2 beta sensitivity 集極回授偏壓",
      "enProblem": "<div class=\"en-subparts\"><div><b>(a)</b> Using a 3-V power supply, design the feedback bias circuit of Fig. 6.56 to provide <span class=\"math\"><i>I</i><sub>C</sub> = 1 mA</span> and <span class=\"math\"><i>V</i><sub>C</sub> = <span class=\"frac\"><span><i>V</i><sub>CC</sub></span><span>2</span></span></span> for <span class=\"math\">β = 100</span>.</div><div><b>(b)</b> Select standard 5% resistor values, and reevaluate <span class=\"math\"><i>V</i><sub>C</sub></span> and <span class=\"math\"><i>I</i><sub>C</sub></span> for <span class=\"math\">β = 100</span>.</div><div><b>(c)</b> Find <span class=\"math\"><i>V</i><sub>C</sub></span> and <span class=\"math\"><i>I</i><sub>C</sub></span> for <span class=\"math\">β = ∞</span>.</div><div><b>(d)</b> To improve the situation that occurs when high-β transistors are used, we have to arrange for an additional current to flow through <span class=\"math\"><i>R</i><sub>B</sub></span>. We can do this by connecting a resistor between base and emitter, as shown in Fig. P6.98. Design this circuit for <span class=\"math\">β = 100</span>. Use a current through <span class=\"math\"><i>R</i><sub>B2</sub></span> equal to the base current. Now, what values of <span class=\"math\"><i>V</i><sub>C</sub></span> and <span class=\"math\"><i>I</i><sub>C</sub></span> will result with <span class=\"math\">β = ∞</span>?</div></div>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_98.webp",
          "caption": "原題電路圖 Figure P6.98"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_56.webp",
          "caption": "參考課本原圖 Figure 6.56"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_98_prob.webp",
          "caption": "課本原題 Problem 6.98"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_98_prob.webp",
          "caption": "課本原題 Problem 6.98"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_98.webp",
          "caption": "原題電路圖 Figure P6.98"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_56.webp",
          "caption": "參考課本原圖 Figure 6.56"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_98_sol.webp",
          "caption": "官方解答手冊 6.98"
        },
        {
          "src": "./assets/electronics-ch6/p6_98_sol_2.webp",
          "caption": "官方解答手冊 6.98（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_98_sol_3.webp",
          "caption": "官方解答手冊 6.98（續 3）"
        }
      ],
      "zhTranslation": "(a) 使用 <span class=\"math\">3 V</span> 電源設計圖 6.56 之回授偏壓電路，在 <span class=\"math\"><i>β</i> = 100</span> 時提供 <span class=\"math\"><i>I</i><sub>C</sub> = 1 mA</span> 與 <span class=\"math\"><i>V</i><sub>C</sub> = <i>V</i><sub>CC</sub> / 2</span>。<br>(b) 選用標準 <span class=\"math\">5%</span> 電阻值，並重新計算 <span class=\"math\"><i>β</i> = 100</span> 時的 <span class=\"math\"><i>V</i><sub>C</sub></span> 與 <span class=\"math\"><i>I</i><sub>C</sub></span>。<br>(c) 求 <span class=\"math\"><i>β</i> = ∞</span> 時的 <span class=\"math\"><i>V</i><sub>C</sub></span> 與 <span class=\"math\"><i>I</i><sub>C</sub></span>。<br>(d) 為了改善高 <span class=\"math\"><i>β</i></span> 電晶體造成的偏移，需安排額外電流流過 <span class=\"math\"><i>R</i><sub>B</sub></span>，可在基極與射極間跨接一顆電阻如圖 P6.98 所示。針對 <span class=\"math\"><i>β</i> = 100</span> 設計此電路，令流經 <span class=\"math\"><i>R</i><sub>B2</sub></span> 的電流等於基極電流。請問當 <span class=\"math\"><i>β</i> = ∞</span> 時，新的 <span class=\"math\"><i>V</i><sub>C</sub></span> 與 <span class=\"math\"><i>I</i><sub>C</sub></span> 各為何？",
      "zhHint": "圖 6.56 中流經 <i>R</i><sub>C</sub> 的電流為 <i>I</i><sub>E</sub> = <i>I</i><sub>C</sub> + <i>I</i><sub>B</sub>；(d) 題加入 <i>R</i><sub>B2</sub> 後，<i>R</i><sub>B1</sub> 流過 2<i>I</i><sub>B</sub>，當 <i>β</i> = ∞ 時 <i>I</i><sub>B</sub> = 0，<i>R</i><sub>B1</sub> 與 <i>R</i><sub>B2</sub> 形成串聯使 <i>V</i><sub>C</sub> 維持在較高電位。",
      "zhGuide": {
        "concept": "單純集極回授電阻在 <i>β</i> → ∞ 時會退化為 <i>V</i><sub>C</sub> = <i>V</i><sub>BE</sub> = 0.7 V 導致 <i>I</i><sub>C</sub> 大增；在 B-E 間並聯分流電阻 <i>R</i><sub>B2</sub> 形成 V<sub>BE</sub> 倍增器偏壓架構，可顯著抑制高 <i>β</i> 造成的電流上升。",
        "steps": [
          {
            "title": "步驟 1：(a) 設計理想 <i>R</i><sub>C</sub> 與 <i>R</i><sub>B</sub>（<i>β</i> = 100）",
            "html": "當 <span class=\"math\"><i>I</i><sub>C</sub> = 1 mA</span>、<span class=\"math\"><i>β</i> = 100</span> 時，<span class=\"math\"><i>I</i><sub>B</sub> = 0.01 mA</span>，流經 <span class=\"math\"><i>R</i><sub>C</sub></span> 的電流為 <span class=\"math\">1.01 mA</span>，且 <span class=\"math\"><i>V</i><sub>C</sub> = 1.5 V</span>：<span class=\"math-block\"><i>R</i><sub>C</sub> = <span class=\"frac\"><span>3 − 1.5</span><span>1.01 mA</span></span> ≈ 1.5 kΩ</span><span class=\"math-block\">1.5 = 0.01<i>R</i><sub>B</sub> + <i>V</i><sub>BE</sub> = 0.01<i>R</i><sub>B</sub> + 0.7 ⇒ <i>R</i><sub>B</sub> = 80 kΩ</span>"
          },
          {
            "title": "步驟 2：(b) 選用 5% 電阻並重算（<i>β</i> = 100）",
            "html": "選用標準 5% 電阻：<span class=\"math\"><i>R</i><sub>C</sub> = 1.5 kΩ</span>、<span class=\"math\"><i>R</i><sub>B</sub> = 82 kΩ</span>。代入迴路方程式：<span class=\"math-block\"><i>I</i><sub>E</sub> = <span class=\"frac\"><span><i>V</i><sub>CC</sub> − <i>V</i><sub>BE</sub></span><span><i>R</i><sub>C</sub> + <i>R</i><sub>B</sub> / (<i>β</i> + 1)</span></span> = <span class=\"frac\"><span>3 − 0.7</span><span>1.5 + 82 / 101</span></span> = 0.99 mA</span><span class=\"math-block\"><i>I</i><sub>C</sub> = <i>α</i><i>I</i><sub>E</sub> = 0.99 × 0.99 = 0.98 mA, <i>V</i><sub>C</sub> = 3 − 1.5 × 0.99 = 1.52 V</span>"
          },
          {
            "title": "步驟 3：(c) 評估 <i>β</i> = ∞ 時的工作點",
            "html": "當 <span class=\"math\"><i>β</i> = ∞</span> 時，<span class=\"math\"><i>I</i><sub>B</sub> = 0</span>，故 <span class=\"math\"><i>R</i><sub>B</sub></span> 無壓降，<span class=\"math\"><i>V</i><sub>C</sub> = <i>V</i><sub>BE</sub> = 0.7 V</span>：<span class=\"math-block\"><i>I</i><sub>C</sub> = <i>I</i><sub>E</sub> = <span class=\"frac\"><span>3 − 0.7</span><span>1.5</span></span> = 1.53 mA, <i>V</i><sub>C</sub> = 0.7 V</span>"
          },
          {
            "title": "步驟 4：(d) 加入 <i>R</i><sub>B2</sub> 改良設計並求 <i>β</i> = ∞ 結果",
            "html": "在 <span class=\"math\"><i>β</i> = 100</span> 下設計（<span class=\"math\"><i>I</i><sub>B</sub> = 0.01 mA</span>、<span class=\"math\"><i>I</i><sub>B2</sub> = <i>I</i><sub>B</sub> = 0.01 mA</span>）：<span class=\"math-block\"><i>R</i><sub>B2</sub> = <span class=\"frac\"><span>0.7</span><span>0.01</span></span> = 70 kΩ</span>流經 <span class=\"math\"><i>R</i><sub>B1</sub></span> 電流為 <span class=\"math\">2<i>I</i><sub>B</sub> = 0.02 mA</span>，故：<span class=\"math-block\">1.5 = 2<i>I</i><sub>B</sub><i>R</i><sub>B1</sub> + 0.7 ⇒ <i>R</i><sub>B1</sub> = <span class=\"frac\"><span>0.8</span><span>0.02</span></span> = 40 kΩ</span><span class=\"math-block\"><i>R</i><sub>C</sub> = <span class=\"frac\"><span>3 − 1.5</span><span>1 + 0.02</span></span> = 1.47 kΩ</span>當 <span class=\"math\"><i>β</i> = ∞</span> 時，<span class=\"math\"><i>I</i><sub>B</sub> = 0</span>，<span class=\"math\"><i>I</i><sub>B1</sub> = <i>I</i><sub>B2</sub> = <span class=\"frac\"><span>0.7</span><span>70</span></span> = 0.01 mA</span>，得：<span class=\"math-block\"><i>V</i><sub>C</sub> = 0.01 × <i>R</i><sub>B1</sub> + 0.7 = 0.01 × 40 + 0.7 = 1.1 V</span><span class=\"math-block\"><i>I</i><sub>C</sub> + 0.01 = <span class=\"frac\"><span>3 − 1.1</span><span>1.47</span></span> = 1.29 mA ⇒ <i>I</i><sub>C</sub> = 1.28 mA</span>"
          }
        ],
        "pitfalls": [
          "在集極回授偏壓中，<i>R</i><sub>C</sub> 承載的是射極總電流（<i>I</i><sub>C</sub> + <i>I</i><sub>B</sub> 或 <i>I</i><sub>C</sub> + 2<i>I</i><sub>B</sub>），寫 <i>V</i><sub>C</sub> 壓降時不可漏掉基極分支電流。",
          "第 (d) 小題藉由 <i>R</i><sub>B2</sub> 將原本 <i>β</i> = ∞ 時劇增至 1.53 mA 的電流成功壓低至 1.28 mA。"
        ],
        "finalAnswer": "(a) R_C = 1.5 kΩ, R_B = 80 kΩ；(b) R_C = 1.5 kΩ, R_B = 82 kΩ 時 I_C = 0.98 mA, V_C = 1.52 V；(c) I_C = 1.53 mA, V_C = 0.7 V；(d) R_B2 = 70 kΩ, R_B1 = 40 kΩ, R_C = 1.47 kΩ，β = ∞ 時 V_C = 1.1 V, I_C = 1.28 mA"
      }
    },
    {
      "id": "p6.99",
      "kind": "problem",
      "number": "6.99",
      "section": "6.4",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "BJT 恆流源分析",
        "戴維寧等效電路",
        "主動區電流公式推導"
      ],
      "keywords": "BJT constant current source Fig. P6.99 Thevenin equivalent active mode proof 恆流源 戴維寧等效 證明",
      "enProblem": "The circuit in Fig. P6.99 provides a constant current <span class=\"math\"><i>I</i><sub>O</sub></span> as long as the circuit to which the collector is connected maintains the BJT in the active mode. Show that <span class=\"math\"><i>I</i><sub>O</sub> = <span class=\"frac\"><span><i>V</i><sub>CC</sub><span class=\"frac\"><span><i>R</i><sub>2</sub></span><span><i>R</i><sub>1</sub> + <i>R</i><sub>2</sub></span></span> − <i>V</i><sub>BE</sub></span><span><i>R</i><sub>E</sub> + <span class=\"frac\"><span><i>R</i><sub>1</sub> ∥ <i>R</i><sub>2</sub></span><span>β + 1</span></span></span></span></span>.",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_99.webp",
          "caption": "原題電路圖 Figure P6.99"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_99_prob.webp",
          "caption": "課本原題 Problem 6.99"
        },
        {
          "src": "./assets/electronics-ch6/p6_99_prob_2.webp",
          "caption": "課本原題 Problem 6.99（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_99_prob_3.webp",
          "caption": "課本原題 Problem 6.99（續 3）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_99_prob.webp",
          "caption": "課本原題 Problem 6.99"
        },
        {
          "src": "./assets/electronics-ch6/p6_99_prob_2.webp",
          "caption": "課本原題 Problem 6.99（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_99_prob_3.webp",
          "caption": "課本原題 Problem 6.99（續 3）"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_99.webp",
          "caption": "原題電路圖 Figure P6.99"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_99_sol.webp",
          "caption": "官方解答手冊 6.99"
        }
      ],
      "zhTranslation": "只要集極所連接之外接電路能使圖 P6.99 中之 BJT 維持於主動區工作，該電路便能提供一個恆定電流 <span class=\"math\"><i>I</i><sub>O</sub></span>。試證明：<span class=\"math-block\"><i>I</i><sub>O</sub> = <i>α</i><span class=\"frac\"><span><i>V</i><sub>CC</sub>[<i>R</i><sub>2</sub> / (<i>R</i><sub>1</sub> + <i>R</i><sub>2</sub>)] − <i>V</i><sub>BE</sub></span><span><i>R</i><sub>E</sub> + (<i>R</i><sub>1</sub> ∥ <i>R</i><sub>2</sub>) / (<i>β</i> + 1)</span></span></span>",
      "zhHint": "將 <i>V</i><sub>CC</sub> 與分壓網路 (<i>R</i><sub>1</sub>, <i>R</i><sub>2</sub>) 轉換為戴維寧等效電壓源 <i>V</i><sub>BB</sub> 與等效電阻 <i>R</i><sub>B</sub>，再對基極－射極－地迴路寫 KVL。",
      "zhGuide": {
        "concept": "此恆流源即單電源分壓偏壓架構去掉集極電阻；利用戴維寧等效與基極電流關係 <i>I</i><sub>B</sub> = <i>I</i><sub>E</sub> / (<i>β</i> + 1)，即可直接解出射極電流與集極輸出電流 <i>I</i><sub>O</sub> = <i>αI</i><sub>E</sub>。",
        "steps": [
          {
            "title": "步驟 1：求基極側戴維寧等效電路",
            "html": "將電源 <span class=\"math\"><i>V</i><sub>CC</sub></span> 與分壓電阻 <span class=\"math\"><i>R</i><sub>1</sub></span>、<span class=\"math\"><i>R</i><sub>2</sub></span> 轉換為戴維寧等效電路：<span class=\"math-block\"><i>V</i><sub>BB</sub> = <i>V</i><sub>CC</sub><span class=\"frac\"><span><i>R</i><sub>2</sub></span><span><i>R</i><sub>1</sub> + <i>R</i><sub>2</sub></span></span>, <i>R</i><sub>B</sub> = (<i>R</i><sub>1</sub> ∥ <i>R</i><sub>2</sub>)</span>"
          },
          {
            "title": "步驟 2：列寫基極－射極迴路 KVL 並求 <i>I</i><sub>O</sub>",
            "html": "流經 <span class=\"math\"><i>R</i><sub>B</sub></span> 之基極電流為 <span class=\"math\"><i>I</i><sub>B</sub> = <span class=\"frac\"><span><i>I</i><sub>E</sub></span><span><i>β</i> + 1</span></span></span>，由迴路 KVL 得：<span class=\"math-block\"><i>V</i><sub>BB</sub> = <span class=\"frac\"><span><i>I</i><sub>E</sub></span><span><i>β</i> + 1</span></span><i>R</i><sub>B</sub> + <i>V</i><sub>BE</sub> + <i>I</i><sub>E</sub><i>R</i><sub>E</sub></span>解出射極電流 <span class=\"math\"><i>I</i><sub>E</sub></span>：<span class=\"math-block\"><i>I</i><sub>E</sub> = <span class=\"frac\"><span><i>V</i><sub>BB</sub> − <i>V</i><sub>BE</sub></span><span><i>R</i><sub>E</sub> + (<i>R</i><sub>1</sub> ∥ <i>R</i><sub>2</sub>) / (<i>β</i> + 1)</span></span></span>因電晶體位於主動區，集極電流 <span class=\"math\"><i>I</i><sub>O</sub> = <i>I</i><sub>C</sub> = <i>αI</i><sub>E</sub></span>，代入 <span class=\"math\"><i>V</i><sub>BB</sub></span> 即得：<span class=\"math-block\"><i>I</i><sub>O</sub> = <i>α</i><span class=\"frac\"><span><i>V</i><sub>CC</sub>[<i>R</i><sub>2</sub> / (<i>R</i><sub>1</sub> + <i>R</i><sub>2</sub>)] − <i>V</i><sub>BE</sub></span><span><i>R</i><sub>E</sub> + (<i>R</i><sub>1</sub> ∥ <i>R</i><sub>2</sub>) / (<i>β</i> + 1)</span></span></span>證畢。"
          }
        ],
        "pitfalls": [
          "切勿忘記最後一步的係數 <i>α</i>（因為輸出端是集極電流 <i>I</i><sub>C</sub> = <i>αI</i><sub>E</sub>，而迴路方程式直接解出的是射極電流 <i>I</i><sub>E</sub>）。"
        ],
        "finalAnswer": "I_O = α · [V_CC(R_2/(R_1+R_2)) − V_BE] / [R_E + (R_1 ∥ R_2)/(β + 1)]（證明如步驟所示）"
      }
    },
    {
      "id": "p6.100",
      "kind": "problem",
      "number": "6.100",
      "section": "6.4",
      "ready": true,
      "essential": true,
      "design": true,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "PNP 恆流源設計",
        "飽和極限電壓",
        "主動區操作範圍"
      ],
      "keywords": "PNP current source Fig. P6.100 largest collector voltage V_ECsat 恆流源 PNP 集極最大電壓",
      "enProblem": "<p>For the circuit in Fig. P6.100, find the value of <span class=\"math\"><i>R</i></span> that will result in <span class=\"math\"><i>I</i><sub>Q</sub> ≈ 0.5 mA</span>. What is the largest voltage that can be applied to the collector? Assume <span class=\"math\">|<i>V</i><sub>BE</sub>| = 0.7 V</span>.</p>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_100.webp",
          "caption": "原題電路圖 Figure P6.100"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_100_prob.webp",
          "caption": "課本原題 Problem 6.100"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_100_prob.webp",
          "caption": "課本原題 Problem 6.100"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_100.webp",
          "caption": "原題電路圖 Figure P6.100"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_100_sol.webp",
          "caption": "官方解答手冊 6.100"
        },
        {
          "src": "./assets/electronics-ch6/p6_100_sol_2.webp",
          "caption": "官方解答手冊 6.100（續 2）"
        }
      ],
      "zhTranslation": "在圖 P6.100 所示之電路中，試求能使輸出電流 <span class=\"math\"><i>I</i><sub>O</sub> ≈ 0.5 mA</span> 的電阻值 <span class=\"math\"><i>R</i></span>。此電路集極端所能施加的最大電壓為何？假設 <span class=\"math\">|<i>V</i><sub>BE</sub>| = 0.7 V</span>。",
      "zhHint": "此為共基極接法之 PNP 恆流源：基極接地故 <i>V</i><sub>E</sub> = +0.7 V；集極電壓過高會使 PNP 進入飽和區（以 <i>V</i><sub>ECsat</sub> = 0.3 V 作為進入深飽和之邊界）。",
      "zhGuide": {
        "concept": "PNP 射極接正電阻、基極固定接地可構成高輸出阻抗之拉電流（Current Source）恆流源；為避免電晶體飽和，集極電位不可高於 <i>V</i><sub>E</sub> − <i>V</i><sub>ECsat</sub>。",
        "steps": [
          {
            "title": "步驟 1：計算電阻值 <i>R</i>",
            "html": "PNP 基極接地（<span class=\"math\"><i>V</i><sub>B</sub> = 0 V</span>），且 <span class=\"math\">|<i>V</i><sub>BE</sub>| = 0.7 V</span>，故射極電位為 <span class=\"math\"><i>V</i><sub>E</sub> = +0.7 V</span>。令 <span class=\"math\"><i>I</i><sub>O</sub> = <i>αI</i><sub>E</sub> ≈ <i>I</i><sub>E</sub> = 0.5 mA</span>：<span class=\"math-block\"><i>R</i> = <span class=\"frac\"><span>5 − 0.7</span><span>0.5</span></span> = 8.6 kΩ</span>"
          },
          {
            "title": "步驟 2：求集極端允許施加之最大電壓",
            "html": "為維持 PNP 電晶體不進入飽和區（取飽和壓降 <span class=\"math\"><i>V</i><sub>ECsat</sub> = 0.3 V</span>），集極電壓最高不可超過：<span class=\"math-block\"><i>v</i><sub>Cmax</sub> = <i>V</i><sub>E</sub> − <i>V</i><sub>ECsat</sub> = 0.7 − 0.3 = +0.4 V</span>"
          }
        ],
        "pitfalls": [
          "PNP 電晶體的電壓關係與 NPN 相反：工作於主動區時 <i>V</i><sub>E</sub> > <i>V</i><sub>B</sub> ≥ <i>V</i><sub>C</sub>（或 <i>V</i><sub>CB</sub> 不得順偏超過約 0.4 V），集極電壓上限即為 +0.4 V。",
          "題目問的是集極「最大」電壓（因為電壓再升高就會壓縮 <i>V</i><sub>EC</sub> 使 PNP 飽和），而非最小電壓。"
        ],
        "finalAnswer": "R = 8.6 kΩ；集極最大允許電壓 v_Cmax = +0.4 V"
      }
    },
    {
      "id": "p6.101",
      "kind": "problem",
      "number": "6.101",
      "section": "6.4",
      "ready": true,
      "essential": false,
      "design": true,
      "difficulty": 1,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "MOSFET 偏壓穩定度",
        "元件參數離散極值",
        "源極電阻設計"
      ],
      "keywords": "MOSFET bias error Rs=0 extreme I_D values 5% resistor 620 Ohm Fig. 6.50(c) 極值電流 5% 標準電阻",
      "enProblem": "<p>In an electronic instrument using the biasing scheme of Fig. 6.50(c), a manufacturing error reduces <span class=\"math\"><i>R</i><sub>S</sub></span> to zero. Let <span class=\"math\"><i>V</i><sub>DD</sub> = 15 V</span>, <span class=\"math\"><i>R</i><sub>G1</sub> = 10 MΩ</span>, and <span class=\"math\"><i>R</i><sub>G2</sub> = 5.1 MΩ</span>. What is the value of <span class=\"math\"><i>V</i><sub>G</sub></span> created? If supplier specifications allow <span class=\"math\"><i>k</i><sub>n</sub></span> to vary from 0.2 to 0.3 mA/V<sup>2</sup> and <span class=\"math\"><i>V</i><sub>t</sub></span> to vary from 1.0 V to 1.5 V, what are the extreme values of <span class=\"math\"><i>I</i><sub>D</sub></span> that may result? What value of <span class=\"math\"><i>R</i><sub>S</sub></span> should have been installed to limit the maximum value of <span class=\"math\"><i>I</i><sub>D</sub></span> to 1.5 mA? Choose an appropriate standard 5% resistor value (refer to Appendix J). What extreme values of current now result?</p>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_50.webp",
          "caption": "參考課本原圖 Figure 6.50"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_101_prob.webp",
          "caption": "課本原題 Problem 6.101"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_101_prob.webp",
          "caption": "課本原題 Problem 6.101"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_50.webp",
          "caption": "參考課本原圖 Figure 6.50"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_101_sol.webp",
          "caption": "官方解答手冊 6.101"
        },
        {
          "src": "./assets/electronics-ch6/p6_101_sol_2.webp",
          "caption": "官方解答手冊 6.101（續 2）"
        }
      ],
      "zhTranslation": "某電子儀器採用圖 6.50(c) 之偏壓電路，因製造失誤導致 <span class=\"math\"><i>R</i><sub>S</sub></span> 變為零。已知 <span class=\"math\"><i>V</i><sub>DD</sub> = 15 V</span>、<span class=\"math\"><i>R</i><sub>G1</sub> = 10 MΩ</span>、<span class=\"math\"><i>R</i><sub>G2</sub> = 5.1 MΩ</span>。<br>試求此時產生之閘極電壓 <span class=\"math\"><i>V</i><sub>G</sub></span>？若供應商規格允許 <span class=\"math\"><i>k</i><sub>n</sub></span> 在 <span class=\"math\">0.2</span> 至 <span class=\"math\">0.3 mA/V<sup>2</sup></span> 間變化，且 <span class=\"math\"><i>V</i><sub>t</sub></span> 在 <span class=\"math\">1.0 V</span> 至 <span class=\"math\">1.5 V</span> 間變化，則可能產生之 <span class=\"math\"><i>I</i><sub>D</sub></span> 極大與極小值為何？原本應安裝多大的 <span class=\"math\"><i>R</i><sub>S</sub></span> 才能將最大 <span class=\"math\"><i>I</i><sub>D</sub></span> 限制在 <span class=\"math\">1.5 mA</span>？請選用適當之 <span class=\"math\">5%</span> 標準電阻（參考附錄 J），並求此電阻下所對應的電流極值範圍。",
      "zhHint": "<i>I</i><sub>D</sub> 最大值發生在 <i>k</i><sub>n,max</sub> 且 <i>V</i><sub>t,min</sub>；最小值則在 <i>k</i><sub>n,min</sub> 且 <i>V</i><sub>t,max</sub>。加入 5% 標準電阻後需重新聯立求解二次方程式以驗證最大與最小 <i>I</i><sub>D</sub>。",
      "zhGuide": {
        "concept": "當沒有源極負回授電阻（<i>R</i><sub>S</sub> = 0）時，製程變異會使汲極電流劇烈飄移；適度加入 <i>R</i><sub>S</sub> 可壓縮電流離散範圍。",
        "steps": [
          {
            "title": "步驟 1：求 <i>V</i><sub>G</sub> 與 <i>R</i><sub>S</sub> = 0 時之電流極值",
            "html": "閘極偏壓為：<span class=\"math-block\"><i>V</i><sub>G</sub> = <i>V</i><sub>DD</sub><span class=\"frac\"><span><i>R</i><sub>G2</sub></span><span><i>R</i><sub>G1</sub> + <i>R</i><sub>G2</sub></span></span> = 15 × <span class=\"frac\"><span>5.1</span><span>10 + 5.1</span></span> = 5.07 V</span>當 <span class=\"math\"><i>R</i><sub>S</sub> = 0</span> 時，<span class=\"math\"><i>I</i><sub>D</sub> = <span class=\"frac\"><span>1</span><span>2</span></span><i>k</i><sub>n</sub>(<i>V</i><sub>G</sub> − <i>V</i><sub>t</sub>)<sup>2</sup></span>。最大電流取 <span class=\"math\"><i>k</i><sub>n,max</sub> = 0.3 mA/V<sup>2</sup></span> 與 <span class=\"math\"><i>V</i><sub>t,min</sub> = 1.0 V</span>；最小電流取 <span class=\"math\"><i>k</i><sub>n,min</sub> = 0.2 mA/V<sup>2</sup></span> 與 <span class=\"math\"><i>V</i><sub>t,max</sub> = 1.5 V</span>：<span class=\"math-block\"><i>I</i><sub>Dmax</sub> = <span class=\"frac\"><span>1</span><span>2</span></span> × 0.3(5.07 − 1)<sup>2</sup> = 2.48 mA</span><span class=\"math-block\"><i>I</i><sub>Dmin</sub> = <span class=\"frac\"><span>1</span><span>2</span></span> × 0.2(5.07 − 1.5)<sup>2</sup> = 1.27 mA</span>"
          },
          {
            "title": "步驟 2：設計限制 <i>I</i><sub>Dmax</sub> ≤ 1.5 mA 所需之 <i>R</i><sub>S</sub> 與 5% 電阻",
            "html": "在最壞上限（<span class=\"math\"><i>k</i><sub>n</sub> = 0.3 mA/V<sup>2</sup></span>、<span class=\"math\"><i>V</i><sub>t</sub> = 1.0 V</span>）令 <span class=\"math\"><i>I</i><sub>D</sub> = 1.5 mA</span>：<span class=\"math-block\">1.5 = <span class=\"frac\"><span>1</span><span>2</span></span> × 0.3(<i>V</i><sub>GS</sub> − 1)<sup>2</sup> ⇒ <i>V</i><sub>GS</sub> = 4.16 V</span><span class=\"math-block\"><i>V</i><sub>S</sub> = <i>V</i><sub>G</sub> − <i>V</i><sub>GS</sub> = 5.07 − 4.16 = 0.91 V ⇒ <i>R</i><sub>S</sub> = <span class=\"frac\"><span>0.91</span><span>1.5</span></span> = 607 Ω</span>查附錄 J 選用最接近且足以限制上限的 5% 標準電阻：<span class=\"math\"><i>R</i><sub>S</sub> = 620 Ω (0.62 kΩ)</span>。"
          },
          {
            "title": "步驟 3：求安裝 620 Ω 後之新電流極值",
            "html": "此時 <span class=\"math\"><i>V</i><sub>GS</sub> = 5.07 − 0.62<i>I</i><sub>D</sub></span>，代入 <span class=\"math\"><i>I</i><sub>D</sub> = <span class=\"frac\"><span>1</span><span>2</span></span><i>k</i><sub>n</sub>(5.07 − 0.62<i>I</i><sub>D</sub> − <i>V</i><sub>t</sub>)<sup>2</sup></span>：<br>• 對 <span class=\"math\"><i>k</i><sub>n</sub> = 0.3 mA/V<sup>2</sup>, <i>V</i><sub>t</sub> = 1 V</span>：<span class=\"math-block\">0.058<i>I</i><sub>D</sub><sup>2</sup> − 1.757<i>I</i><sub>D</sub> + 2.488 = 0 ⇒ <i>I</i><sub>Dmax</sub> = 1.49 mA ≈ 1.5 mA</span>（捨去不合理解 <span class=\"math\">28.8 mA</span>）。<br>• 對 <span class=\"math\"><i>k</i><sub>n</sub> = 0.2 mA/V<sup>2</sup>, <i>V</i><sub>t</sub> = 1.5 V</span>：<span class=\"math-block\">0.038<i>I</i><sub>D</sub><sup>2</sup> − 1.442<i>I</i><sub>D</sub> + 1.274 = 0 ⇒ <i>I</i><sub>Dmin</sub> = 0.91 mA</span>（捨去不合理解 <span class=\"math\">37 mA</span>）。因此電流範圍受限於 <span class=\"math\">0.91 mA</span> 至 <span class=\"math\">1.5 mA</span>。"
          }
        ],
        "pitfalls": [
          "計算最壞上限 <i>I</i><sub>Dmax</sub> 須配對最大 <i>k</i><sub>n</sub> 與最小 <i>V</i><sub>t</sub>；計算 <i>I</i><sub>Dmin</sub> 則配對最小 <i>k</i><sub>n</sub> 與最大 <i>V</i><sub>t</sub>。",
          "607 Ω 最接近的 5% 電阻為 620 Ω（不可選 560 Ω，否則 <i>I</i><sub>Dmax</sub> 會超過 1.5 mA）。"
        ],
        "finalAnswer": "V_G = 5.07 V；R_S = 0 時 I_D 範圍為 1.27 mA 至 2.48 mA；所需 R_S = 607 Ω，選用 5% 標準電阻 620 Ω；此時 I_D 範圍為 0.91 mA 至 1.49 mA (≈ 1.5 mA)"
      }
    },
    {
      "id": "p6.102",
      "kind": "problem",
      "number": "6.102",
      "section": "6.4",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "MOSFET 臨界電壓計算",
        "偏壓穩定度",
        "源極負回授分析"
      ],
      "keywords": "MOSFET bias Fig. 6.50(c) threshold voltage Vt reduced 0.5V source voltage 臨界電壓 源極電壓",
      "enProblem": "<p>The bias circuit of Fig. 6.50(c) is used in a design with <span class=\"math\"><i>V</i><sub>G</sub> = 5 V</span> and <span class=\"math\"><i>R</i><sub>S</sub> = 2 kΩ</span>. For a MOSFET with <span class=\"math\"><i>k</i><sub>n</sub> = 2 mA/V<sup>2</sup></span>, the source voltage is 2 V. What must <span class=\"math\"><i>V</i><sub>t</sub></span> be for this device? In a device for which <span class=\"math\"><i>V</i><sub>t</sub></span> is 0.5 V less, what does <span class=\"math\"><i>V</i><sub>S</sub></span> become? What bias current results?</p>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_50.webp",
          "caption": "參考課本原圖 Figure 6.50"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_102_prob.webp",
          "caption": "課本原題 Problem 6.102"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_102_prob.webp",
          "caption": "課本原題 Problem 6.102"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_50.webp",
          "caption": "參考課本原圖 Figure 6.50"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_102_sol.webp",
          "caption": "官方解答手冊 6.102"
        },
        {
          "src": "./assets/electronics-ch6/p6_102_sol_2.webp",
          "caption": "官方解答手冊 6.102（續 2）"
        }
      ],
      "zhTranslation": "將圖 6.50(c) 之偏壓電路設計為 <span class=\"math\"><i>V</i><sub>G</sub> = 5 V</span> 與 <span class=\"math\"><i>R</i><sub>S</sub> = 2 kΩ</span>。對於一顆 <span class=\"math\"><i>k</i><sub>n</sub> = 2 mA/V<sup>2</sup></span> 的 MOSFET，量得其源極電壓為 <span class=\"math\">2 V</span>。試問該元件的 <span class=\"math\"><i>V</i><sub>t</sub></span> 必為何值？若換用一顆 <span class=\"math\"><i>V</i><sub>t</sub></span> 少 <span class=\"math\">0.5 V</span> 的元件，則 <span class=\"math\"><i>V</i><sub>S</sub></span> 將變為何值？所產生的偏壓電流為何？",
      "zhHint": "先由 <i>V</i><sub>S</sub> / <i>R</i><sub>S</sub> 算出 <i>I</i><sub>D</sub>，代回飽和公式反求 <i>V</i><sub>t</sub>；接著將 <i>V</i><sub>t</sub> 減去 0.5 V 後重新求解關於 <i>I</i><sub>D</sub> 的二次方程式。",
      "zhGuide": {
        "concept": "利用源極節點電壓 <i>V</i><sub>S</sub> 可直接推得偏壓電流 <i>I</i><sub>D</sub>，進而反推出元件的臨界電壓 <i>V</i><sub>t</sub>；當 <i>V</i><sub>t</sub> 下降 0.5 V 時，由於 <i>R</i><sub>S</sub> 的負回授作用，<i>V</i><sub>S</sub> 會隨之上升以抑制電流增幅。",
        "steps": [
          {
            "title": "步驟 1：求原元件之臨界電壓 <i>V</i><sub>t</sub>",
            "html": "由源極電壓與電阻得汲極電流：<span class=\"math-block\"><i>I</i><sub>D</sub> = <span class=\"frac\"><span>2 V</span><span>2 kΩ</span></span> = 1 mA</span>代入飽和區電流公式（<span class=\"math\"><i>V</i><sub>GS</sub> = <i>V</i><sub>G</sub> − <i>V</i><sub>S</sub> = 5 − 2 = 3 V</span>）：<span class=\"math-block\">1 = <span class=\"frac\"><span>1</span><span>2</span></span> × 2(5 − 2 − <i>V</i><sub>t</sub>)<sup>2</sup> ⇒ (3 − <i>V</i><sub>t</sub>)<sup>2</sup> = 1 ⇒ <i>V</i><sub>t</sub> = 2 V</span>（取使 <span class=\"math\"><i>V</i><sub>GS</sub> &gt; <i>V</i><sub>t</sub></span> 的解，故捨去 <span class=\"math\">4 V</span>）。"
          },
          {
            "title": "步驟 2：求 <i>V</i><sub>t</sub> = 1.5 V 時之偏壓電流與源極電壓",
            "html": "當 <span class=\"math\"><i>V</i><sub>t</sub> = 2 − 0.5 = 1.5 V</span> 時，<span class=\"math\"><i>V</i><sub>S</sub> = 2<i>I</i><sub>D</sub></span>，<span class=\"math\"><i>V</i><sub>GS</sub> = 5 − 2<i>I</i><sub>D</sub></span>，代入飽和公式：<span class=\"math-block\"><i>I</i><sub>D</sub> = <span class=\"frac\"><span>1</span><span>2</span></span> × 2(5 − 2<i>I</i><sub>D</sub> − 1.5)<sup>2</sup> = (3.5 − 2<i>I</i><sub>D</sub>)<sup>2</sup></span>整理成二次方程式：<span class=\"math-block\">4<i>I</i><sub>D</sub><sup>2</sup> − 15<i>I</i><sub>D</sub> + 12.25 = 0</span>解得合理解（滿足 <span class=\"math\"><i>V</i><sub>GS</sub> &gt; 1.5 V</span>）：<span class=\"math-block\"><i>I</i><sub>D</sub> = 1.2 mA, <i>V</i><sub>S</sub> = 2 × 1.2 = 2.4 V</span>"
          }
        ],
        "pitfalls": [
          "第一步開根號 (3 − <i>V</i><sub>t</sub>)<sup>2</sup> = 1 會得到 <i>V</i><sub>t</sub> = 2 V 或 4 V，因電晶體必須導通（<i>V</i><sub>GS</sub> = 3 V > <i>V</i><sub>t</sub>），故僅 <i>V</i><sub>t</sub> = 2 V 合理。",
          "同樣在第二步解二次方程式時須剔除使 <i>V</i><sub>GS</sub> < <i>V</i><sub>t</sub> 的較大根（2.55 mA）。"
        ],
        "finalAnswer": "原元件 V_t = 2 V；當 V_t 減少 0.5 V（V_t = 1.5 V）時，V_S = 2.4 V, I_D = 1.2 mA"
      }
    },
    {
      "id": "p6.103",
      "kind": "problem",
      "number": "6.103",
      "section": "6.4",
      "ready": true,
      "essential": false,
      "design": true,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "MOSFET 雙電源偏壓設計",
        "最大電壓增益設計",
        "峰對峰擺幅限制"
      ],
      "keywords": "MOSFET design Fig. 6.50(e) largest possible voltage gain largest RD 2-V peak-to-peak swing 雙電源偏壓 最大增益 擺幅限制",
      "enProblem": "<p>Design the circuit of Fig. 6.50(e) for a MOSFET having <span class=\"math\"><i>V</i><sub>t</sub> = 1 V</span> and <span class=\"math\"><i>k</i><sub>n</sub> = 4 mA/V<sup>2</sup></span>. Let <span class=\"math\"><i>V</i><sub>DD</sub> = <i>V</i><sub>SS</sub> = 5 V</span>. Design for a dc bias current of 0.5 mA and for the largest possible voltage gain (and thus the largest possible <span class=\"math\"><i>R</i><sub>D</sub></span>) consistent with allowing a 2-V peak-to-peak voltage swing at the drain. Assume that the signal voltage on the source terminal of the FET is zero.</p>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_50.webp",
          "caption": "參考課本原圖 Figure 6.50"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_103_prob.webp",
          "caption": "課本原題 Problem 6.103"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_103_prob.webp",
          "caption": "課本原題 Problem 6.103"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_50.webp",
          "caption": "參考課本原圖 Figure 6.50"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_103_sol.webp",
          "caption": "官方解答手冊 6.103"
        }
      ],
      "zhTranslation": "針對一顆 <span class=\"math\"><i>V</i><sub>t</sub> = 1 V</span>、<span class=\"math\"><i>k</i><sub>n</sub> = 4 mA/V<sup>2</sup></span> 的 MOSFET 設計圖 6.50(e) 之電路，電源為 <span class=\"math\"><i>V</i><sub>DD</sub> = <i>V</i><sub>SS</sub> = 5 V</span>。設計目標為直流偏壓電流 <span class=\"math\">0.5 mA</span>，且在允許汲極有 <span class=\"math\">2 V</span> 峰對峰（peak-to-peak）電壓擺幅的前提下，獲得最大可能之電壓增益（亦即最大可能之 <span class=\"math\"><i>R</i><sub>D</sub></span>）。假設 FET 源極端的信號電壓為零。",
      "zhHint": "2 V 峰對峰擺幅表示負向信號峰值為 −1 V；在源極信號為零且閘極小信號極小時，飽和區邊界 <i>v</i><sub>Dmin</sub> = <i>V</i><sub>G</sub> − <i>V</i><sub>t</sub> = −1 V，由此可定出最低允許直流 <i>V</i><sub>D</sub> 與最大 <i>R</i><sub>D</sub>。",
      "zhGuide": {
        "concept": "共源極放大器增益大小與 <i>R</i><sub>D</sub> 成正比，增大 <i>R</i><sub>D</sub> 會壓低靜態汲極電位 <i>V</i><sub>D</sub>；因此最大 <i>R</i><sub>D</sub> 受限於負向擺幅下仍不得進入三極管區的最低靜態 <i>V</i><sub>D</sub>。",
        "steps": [
          {
            "title": "步驟 1：求 <i>V</i><sub>GS</sub>、<i>V</i><sub>S</sub> 與源極電阻 <i>R</i><sub>S</sub>",
            "html": "由目標偏壓電流 <span class=\"math\"><i>I</i><sub>D</sub> = 0.5 mA</span>：<span class=\"math-block\"><i>I</i><sub>D</sub> = 0.5 = <span class=\"frac\"><span>1</span><span>2</span></span> × 4(<i>V</i><sub>GS</sub> − 1)<sup>2</sup> ⇒ <i>V</i><sub>GS</sub> = 1.5 V</span>因閘極無直流電流而接地（<span class=\"math\"><i>V</i><sub>G</sub> = 0 V</span>），故 <span class=\"math\"><i>V</i><sub>S</sub> = −1.5 V</span>：<span class=\"math-block\"><i>R</i><sub>S</sub> = <span class=\"frac\"><span>−1.5 − (−5)</span><span>0.5</span></span> = 7 kΩ</span>"
          },
          {
            "title": "步驟 2：求最大允許 <i>R</i><sub>D</sub>",
            "html": "欲使 <span class=\"math\"><i>R</i><sub>D</sub></span> 最大，需取滿足 <span class=\"math\">1 V</span> 負向信號擺幅（對應 <span class=\"math\">2 V</span> 峰對峰）之最低靜態 <span class=\"math\"><i>V</i><sub>D</sub></span>。假設閘極輸入信號極小，則汲極電壓最低點為飽和邊界 <span class=\"math\"><i>v</i><sub>Dmin</sub> = <i>V</i><sub>G</sub> − <i>V</i><sub>t</sub> = 0 − 1 = −1 V</span>：<span class=\"math-block\"><i>V</i><sub>D</sub> − 1 = <i>v</i><sub>Dmin</sub> = −1 V ⇒ <i>V</i><sub>D</sub> = 0 V</span>因此最大汲極電阻為：<span class=\"math-block\"><i>R</i><sub>D</sub> = <span class=\"frac\"><span><i>V</i><sub>DD</sub> − <i>V</i><sub>D</sub></span><span><i>I</i><sub>D</sub></span></span> = <span class=\"frac\"><span>5 − 0</span><span>0.5</span></span> = 10 kΩ</span>（閘極偏壓電阻 <i>R</i><sub>G</sub> 可任選大電阻如 10 MΩ）。"
          }
        ],
        "pitfalls": [
          "「2-V peak-to-peak（峰對峰）」代表對稱擺幅為 ±1 V，切勿誤當成負向擺幅 2 V。",
          "題目假設源極交流信號為零（已被旁路電容接地）且閘極信號很小，故最低汲極瞬時電壓直接受限於 <i>V</i><sub>G</sub> − <i>V</i><sub>t</sub> = −1 V。"
        ],
        "finalAnswer": "R_S = 7 kΩ, R_D = 10 kΩ (V_D = 0 V, V_S = −1.5 V)"
      }
    },
    {
      "id": "p6.104",
      "kind": "problem",
      "number": "6.104",
      "section": "6.4",
      "ready": true,
      "essential": false,
      "design": true,
      "difficulty": 2,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "偏壓電流靈敏度分析",
        "K 參數變異推導",
        "雙電源偏壓穩定設計"
      ],
      "keywords": "MOSFET bias sensitivity S_K^ID Fig. 6.50(e) variability tolerance 靈敏度函數 參數容差 偏壓設計",
      "enProblem": "<p>A very useful way to characterize the stability of the bias current <span class=\"math\"><i>I</i><sub>D</sub></span> is to evaluate the sensitivity of <span class=\"math\"><i>I</i><sub>D</sub></span> relative to a particular transistor parameter whose variability might be large. The sensitivity of <span class=\"math\"><i>I</i><sub>D</sub></span> relative to the MOSFET parameter <span class=\"math\"><i>K</i> ≡ <span class=\"frac\"><span>1</span><span>2</span></span><i>k</i>′<sub>n</sub>(<span class=\"frac\"><span><i>W</i></span><span><i>L</i></span></span>)</span> is defined as</p><p><span class=\"math\"><i>S</i><sup>D</sup><sub>K</sub> ≡ <span class=\"frac\"><span>∂<i>I</i><sub>D</sub>/<i>I</i><sub>D</sub></span><span>∂<i>K</i>/<i>K</i></span></span> = <span class=\"frac\"><span>∂<i>I</i><sub>D</sub></span><span>∂<i>K</i></span></span><span class=\"frac\"><span><i>K</i></span><span><i>I</i><sub>D</sub></span></span></span></p><p>and its value, when multiplied by the variability (or tolerance) of <span class=\"math\"><i>K</i></span>, provides the corresponding expected variability of <span class=\"math\"><i>I</i><sub>D</sub></span>,</p><p><span class=\"math\"><span class=\"frac\"><span>Δ<i>I</i><sub>D</sub></span><span><i>I</i><sub>D</sub></span></span> = <i>S</i><sup>D</sup><sub>K</sub>(<span class=\"frac\"><span>Δ<i>K</i></span><span><i>K</i></span></span>)</span></p><p>The purpose of this problem is to investigate the use of the sensitivity function in the design of the bias circuit of Fig. 6.50(e).</p><div class=\"en-subparts\"><div><b>(a)</b> Show that when <span class=\"math\"><i>V</i><sub>t</sub></span> is constant, <span class=\"math\"><i>S</i><sup>D</sup><sub>K</sub> = <span class=\"frac\"><span>1</span><span>1 + 2√(<i>K</i><i>I</i><sub>D</sub>)<i>R</i><sub>S</sub></span></span></span></div><div><b>(b)</b> For a MOSFET having <span class=\"math\"><i>K</i> = 100 μA/V<sup>2</sup></span> with a variability of ±10% and <span class=\"math\"><i>V</i><sub>t</sub> = 1 V</span>, find the value of <span class=\"math\"><i>R</i><sub>S</sub></span> that would result in <span class=\"math\"><i>I</i><sub>D</sub> = 100 μA</span> with a variability of ±1%. Also, find <span class=\"math\"><i>V</i><sub>GS</sub></span> and the required value of <span class=\"math\"><i>V</i><sub>SS</sub></span>.</div><div><b>(c)</b> Using the same MOSFET as in (a), with the available supply <span class=\"math\"><i>V</i><sub>SS</sub> = 5 V</span>, find the value of <span class=\"math\"><i>R</i><sub>S</sub></span> for <span class=\"math\"><i>I</i><sub>D</sub> = 100 μA</span>. Evaluate the sensitivity function, and give the expected variability of <span class=\"math\"><i>I</i><sub>D</sub></span> in this case.</div></div>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_50.webp",
          "caption": "參考課本原圖 Figure 6.50"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_104_prob.webp",
          "caption": "課本原題 Problem 6.104"
        },
        {
          "src": "./assets/electronics-ch6/p6_104_prob_2.webp",
          "caption": "課本原題 Problem 6.104（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_104_prob.webp",
          "caption": "課本原題 Problem 6.104"
        },
        {
          "src": "./assets/electronics-ch6/p6_104_prob_2.webp",
          "caption": "課本原題 Problem 6.104（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_50.webp",
          "caption": "參考課本原圖 Figure 6.50"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_104_sol.webp",
          "caption": "官方解答手冊 6.104"
        },
        {
          "src": "./assets/electronics-ch6/p6_104_sol_2.webp",
          "caption": "官方解答手冊 6.104（續 2）"
        }
      ],
      "zhTranslation": "評估偏壓電流 <span class=\"math\"><i>I</i><sub>D</sub></span> 對某個可能大幅變異之電晶體參數的靈敏度，是刻畫 <span class=\"math\"><i>I</i><sub>D</sub></span> 穩定度非常有效的方法。<span class=\"math\"><i>I</i><sub>D</sub></span> 對 MOSFET 參數 <span class=\"math\"><i>K</i> ≡ <span class=\"frac\"><span>1</span><span>2</span></span><i>k'</i>(<i>W</i>/<i>L</i>)</span> 的靈敏度定義為：<span class=\"math-block\"><i>S</i><sub>K</sub><sup>I<sub>D</sub></sup> ≡ <span class=\"frac\"><span>∂<i>I</i><sub>D</sub> / <i>I</i><sub>D</sub></span><span>∂<i>K</i> / <i>K</i></span></span> = <span class=\"frac\"><span>∂<i>I</i><sub>D</sub></span><span>∂<i>K</i></span></span><span class=\"frac\"><span><i>K</i></span><span><i>I</i><sub>D</sub></span></span></span>將其乘上 <span class=\"math\"><i>K</i></span> 的相對變異量（容差），即可得預期的 <span class=\"math\"><i>I</i><sub>D</sub></span> 相對變異量：<span class=\"math-block\"><span class=\"frac\"><span>Δ<i>I</i><sub>D</sub></span><span><i>I</i><sub>D</sub></span></span> = <i>S</i><sub>K</sub><sup>I<sub>D</sub></sup>(<span class=\"frac\"><span>Δ<i>K</i></span><span><i>K</i></span></span>)</span>本題旨在探討如何利用此靈敏度函數來設計圖 6.50(e) 之偏壓電路。<br>(a) 試證明當 <span class=\"math\"><i>V</i><sub>t</sub></span> 為定值時：<span class=\"math-block\"><i>S</i><sub>K</sub><sup>I<sub>D</sub></sup> = 1 / (1 + 2√(<i>K</i><i>I</i><sub>D</sub>)<i>R</i><sub>S</sub>)</span>(b) 若 MOSFET 具有 <span class=\"math\"><i>K</i> = 100 μA/V<sup>2</sup></span>（變異為 <span class=\"math\">±10%</span>）且 <span class=\"math\"><i>V</i><sub>t</sub> = 1 V</span>，試求能使 <span class=\"math\"><i>I</i><sub>D</sub> = 100 μA</span> 之變異限制在 <span class=\"math\">±1%</span> 的 <span class=\"math\"><i>R</i><sub>S</sub></span> 值，並求 <span class=\"math\"><i>V</i><sub>GS</sub></span> 與所需之電源電壓 <span class=\"math\"><i>V</i><sub>SS</sub></span>。<br>(c) 使用與 (a) 相同之 MOSFET，若可用電源為 <span class=\"math\"><i>V</i><sub>SS</sub> = 5 V</span>，試求使 <span class=\"math\"><i>I</i><sub>D</sub> = 100 μA</span> 之 <span class=\"math\"><i>R</i><sub>S</sub></span> 值，計算此時之靈敏度函數值與預期的 <span class=\"math\"><i>I</i><sub>D</sub></span> 變異百分比。",
      "zhHint": "在圖 6.50(e) 中 <i>V</i><sub>GS</sub> + <i>I</i><sub>D</sub><i>R</i><sub>S</sub> = <i>V</i><sub>SS</sub>，將 <i>V</i><sub>GS</sub> = <i>V</i><sub>t</sub> + √(<i>I</i><sub>D</sub>/<i>K</i>) 代入後對 <i>K</i> 隱函數微分即可證明 (a)。",
      "zhGuide": {
        "concept": "靈敏度 <i>S</i><sub>K</sub><sup>I<sub>D</sub></sup> 量化了 <i>K</i> 的相對誤差傳遞到 <i>I</i><sub>D</sub> 的倍數；當 <i>R</i><sub>S</sub> 增大時，靈敏度依 1/(1 + <i>g</i><sub>m</sub><i>R</i><sub>S</sub>) 下降，因為 <i>g</i><sub>m</sub> = 2√(<i>KI</i><sub>D</sub>)。",
        "steps": [
          {
            "title": "步驟 1：(a) 推導靈敏度公式",
            "html": "由圖 6.50(e) 迴路知 <span class=\"math\"><i>V</i><sub>GS</sub> + <i>I</i><sub>D</sub><i>R</i><sub>S</sub> = <i>V</i><sub>SS</sub></span>，且 <span class=\"math\"><i>I</i><sub>D</sub> = <i>K</i>(<i>V</i><sub>GS</sub> − <i>V</i><sub>t</sub>)<sup>2</sup> ⇒ <i>V</i><sub>GS</sub> = <i>V</i><sub>t</sub> + √(<i>I</i><sub>D</sub>/<i>K</i>)</span>，代入得：<span class=\"math-block\"><i>V</i><sub>t</sub> + √<span class=\"frac\"><span><i>I</i><sub>D</sub></span><span><i>K</i></span></span> + <i>I</i><sub>D</sub><i>R</i><sub>S</sub> = <i>V</i><sub>SS</sub></span>兩邊對 <span class=\"math\"><i>K</i></span> 微分（<span class=\"math\"><i>V</i><sub>t</sub></span> 與 <span class=\"math\"><i>V</i><sub>SS</sub></span> 為常數）：<span class=\"math-block\">0 + <span class=\"frac\"><span>1</span><span>2√(<i>I</i><sub>D</sub>/<i>K</i>)</span></span>[<span class=\"frac\"><span>1</span><span><i>K</i></span></span><span class=\"frac\"><span>∂<i>I</i><sub>D</sub></span><span>∂<i>K</i></span></span> − <span class=\"frac\"><span><i>I</i><sub>D</sub></span><span><i>K</i><sup>2</sup></span></span>] + <i>R</i><sub>S</sub><span class=\"frac\"><span>∂<i>I</i><sub>D</sub></span><span>∂<i>K</i></span></span> = 0</span>整理化簡即得：<span class=\"math-block\"><i>S</i><sub>K</sub><sup>I<sub>D</sub></sup> = <span class=\"frac\"><span>∂<i>I</i><sub>D</sub></span><span>∂<i>K</i></span></span><span class=\"frac\"><span><i>K</i></span><span><i>I</i><sub>D</sub></span></span> = <span class=\"frac\"><span>1</span><span>1 + 2√(<i>K</i><i>I</i><sub>D</sub>)<i>R</i><sub>S</sub></span></span></span>"
          },
          {
            "title": "步驟 2：(b) 依 ±1% 變異規格設計 <i>R</i><sub>S</sub>、<i>V</i><sub>GS</sub> 與 <i>V</i><sub>SS</sub>",
            "html": "已知 <span class=\"math\"><i>K</i> = 0.1 mA/V<sup>2</sup></span>、<span class=\"math\"><i>I</i><sub>D</sub> = 0.1 mA</span>，要求 <span class=\"math\">Δ<i>I</i><sub>D</sub>/<i>I</i><sub>D</sub> = ±1%</span> 且 <span class=\"math\">Δ<i>K</i>/<i>K</i> = ±10%</span>：<span class=\"math-block\"><i>S</i><sub>K</sub><sup>I<sub>D</sub></sup> = <span class=\"frac\"><span>0.01</span><span>0.10</span></span> = 0.1</span>代入 (a) 之結果：<span class=\"math-block\">0.1 = <span class=\"frac\"><span>1</span><span>1 + 2√(0.1 × 0.1)<i>R</i><sub>S</sub></span></span> = <span class=\"frac\"><span>1</span><span>1 + 0.2<i>R</i><sub>S</sub></span></span> ⇒ <i>R</i><sub>S</sub> = 45 kΩ</span>由 <span class=\"math\">100 = 100(<i>V</i><sub>GS</sub> − 1)<sup>2</sup></span> 得 <span class=\"math\"><i>V</i><sub>GS</sub> = 2 V</span>，故：<span class=\"math-block\"><i>V</i><sub>SS</sub> = <i>V</i><sub>GS</sub> + <i>I</i><sub>D</sub><i>R</i><sub>S</sub> = 2 + 0.1 × 45 = 6.5 V</span>"
          },
          {
            "title": "步驟 3：(c) 固定 <i>V</i><sub>SS</sub> = 5 V 時之設計與靈敏度評估",
            "html": "當 <span class=\"math\"><i>V</i><sub>SS</sub> = 5 V</span>、<span class=\"math\"><i>V</i><sub>GS</sub> = 2 V</span> 時：<span class=\"math-block\"><i>I</i><sub>D</sub><i>R</i><sub>S</sub> = 5 − 2 = 3 V ⇒ <i>R</i><sub>S</sub> = <span class=\"frac\"><span>3</span><span>0.1</span></span> = 30 kΩ</span>靈敏度與預期電流變異為：<span class=\"math-block\"><i>S</i><sub>K</sub><sup>I<sub>D</sub></sup> = <span class=\"frac\"><span>1</span><span>1 + 2√(0.1 × 0.1) × 30</span></span> = <span class=\"frac\"><span>1</span><span>7</span></span> ≈ 0.143</span><span class=\"math-block\"><span class=\"frac\"><span>Δ<i>I</i><sub>D</sub></span><span><i>I</i><sub>D</sub></span></span> = <span class=\"frac\"><span>1</span><span>7</span></span> × (±10%) = ±1.4%</span>"
          }
        ],
        "pitfalls": [
          "計算 √(<i>KI</i><sub>D</sub>)<i>R</i><sub>S</sub> 時單位務必統一：<i>K</i> 與 <i>I</i><sub>D</sub> 若取 mA/V<sup>2</sup> 與 mA，則 <i>R</i><sub>S</sub> 對應 kΩ（例如 0.1 mA/V<sup>2</sup> × 0.1 mA 乘以 kΩ 無因次）。"
        ],
        "finalAnswer": "(a) 證明略；(b) R_S = 45 kΩ, V_GS = 2 V, V_SS = 6.5 V；(c) R_S = 30 kΩ, S_K^ID = 1/7 (≈ 0.143), ΔI_D/I_D = ±1.4%"
      }
    },
    {
      "id": "p6.105",
      "kind": "problem",
      "number": "6.105",
      "section": "6.4",
      "ready": true,
      "essential": false,
      "design": true,
      "difficulty": 1,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "臨界電壓靈敏度分析",
        "固定 VGS 與源極負回授比較",
        "偏壓穩定設計"
      ],
      "keywords": "MOSFET sensitivity threshold voltage Vt fixed VGS source resistor Rs 臨界電壓靈敏度 源極負回授",
      "enProblem": "<p>The variability (<span class=\"math\"><span class=\"frac\"><span>Δ<i>I</i><sub>D</sub></span><span><i>I</i><sub>D</sub></span></span></span>) in the bias current <span class=\"math\"><i>I</i><sub>D</sub></span> due to the variability (<span class=\"math\"><span class=\"frac\"><span>Δ<i>V</i><sub>t</sub></span><span><i>V</i><sub>t</sub></span></span></span>) in the threshold voltage <span class=\"math\"><i>V</i><sub>t</sub></span> can be evaluated from</p><p><span class=\"math\"><span class=\"frac\"><span>Δ<i>I</i><sub>D</sub></span><span><i>I</i><sub>D</sub></span></span> = <i>S</i><sup>D</sup><sub>Vt</sub>(<span class=\"frac\"><span>Δ<i>V</i><sub>t</sub></span><span><i>V</i><sub>t</sub></span></span>)</span></p><p>where <span class=\"math\"><i>S</i><sup>D</sup><sub>Vt</sub></span>, the sensitivity of <span class=\"math\"><i>I</i><sub>D</sub></span> relative to <span class=\"math\"><i>V</i><sub>t</sub></span>, is defined as</p><p><span class=\"math\"><i>S</i><sup>D</sup><sub>Vt</sub> ≡ <span class=\"frac\"><span>∂<i>I</i><sub>D</sub></span><span>∂<i>V</i><sub>t</sub></span></span><span class=\"frac\"><span><i>V</i><sub>t</sub></span><span><i>I</i><sub>D</sub></span></span></span></p><div class=\"en-subparts\"><div><b>(a)</b> For a MOSFET biased with a fixed <span class=\"math\"><i>V</i><sub>GS</sub></span>, show that <span class=\"math\"><i>S</i><sup>D</sup><sub>Vt</sub> = −<span class=\"frac\"><span>2<i>V</i><sub>t</sub></span><span><i>V</i><sub>OV</sub></span></span></span> and find the variability in <span class=\"math\"><i>I</i><sub>D</sub></span> for <span class=\"math\"><i>V</i><sub>t</sub> = 0.5 V</span> and <span class=\"math\"><span class=\"frac\"><span>Δ<i>V</i><sub>t</sub></span><span><i>V</i><sub>t</sub></span></span> = ±5%</span>. Let the MOSFET be biased at <span class=\"math\"><i>V</i><sub>OV</sub> = 0.25 V</span>.</div><div><b>(b)</b> For a MOSFET biased with a fixed gate voltage <span class=\"math\"><i>V</i><sub>G</sub></span> and a resistance <span class=\"math\"><i>R</i><sub>S</sub></span> included in the source lead, show that <span class=\"math\"><i>S</i><sup>D</sup><sub>Vt</sub> = −<span class=\"frac\"><span>2<i>V</i><sub>t</sub></span><span><i>V</i><sub>OV</sub> + 2<i>I</i><sub>D</sub><i>R</i><sub>S</sub></span></span></span>. For the same parameters given in (a), find the required value of <span class=\"math\">(<i>I</i><sub>D</sub><i>R</i><sub>S</sub>)</span> and <span class=\"math\"><i>V</i><sub>G</sub></span> to limit <span class=\"math\"><span class=\"frac\"><span>Δ<i>I</i><sub>D</sub></span><span><i>I</i><sub>D</sub></span></span></span> to ±5%. What value of <span class=\"math\"><i>R</i><sub>S</sub></span> is needed if <span class=\"math\"><i>I</i><sub>D</sub></span> is 100 μA?</div></div>",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_105_prob.webp",
          "caption": "課本原題 Problem 6.105"
        },
        {
          "src": "./assets/electronics-ch6/p6_105_prob_2.webp",
          "caption": "課本原題 Problem 6.105（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_105_prob.webp",
          "caption": "課本原題 Problem 6.105"
        },
        {
          "src": "./assets/electronics-ch6/p6_105_prob_2.webp",
          "caption": "課本原題 Problem 6.105（續 2）"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_105_sol.webp",
          "caption": "官方解答手冊 6.105"
        },
        {
          "src": "./assets/electronics-ch6/p6_105_sol_2.webp",
          "caption": "官方解答手冊 6.105（續 2）"
        }
      ],
      "zhTranslation": "因臨界電壓 <span class=\"math\"><i>V</i><sub>t</sub></span> 之變異（<span class=\"math\">Δ<i>V</i><sub>t</sub> / <i>V</i><sub>t</sub></span>）所造成的偏壓電流變異（<span class=\"math\">Δ<i>I</i><sub>D</sub> / <i>I</i><sub>D</sub></span>）可由下式評估：<span class=\"math-block\"><span class=\"frac\"><span>Δ<i>I</i><sub>D</sub></span><span><i>I</i><sub>D</sub></span></span> = <i>S</i><sub>V<sub>t</sub></sub><sup>I<sub>D</sub></sup>(<span class=\"frac\"><span>Δ<i>V</i><sub>t</sub></span><span><i>V</i><sub>t</sub></span></span>)</span>其中 <span class=\"math\"><i>I</i><sub>D</sub></span> 對 <span class=\"math\"><i>V</i><sub>t</sub></span> 之靈敏度 <span class=\"math\"><i>S</i><sub>V<sub>t</sub></sub><sup>I<sub>D</sub></sup></span> 定義為：<span class=\"math-block\"><i>S</i><sub>V<sub>t</sub></sub><sup>I<sub>D</sub></sup> = <span class=\"frac\"><span>∂<i>I</i><sub>D</sub></span><span>∂<i>V</i><sub>t</sub></span></span><span class=\"frac\"><span><i>V</i><sub>t</sub></span><span><i>I</i><sub>D</sub></span></span></span>(a) 對固定 <span class=\"math\"><i>V</i><sub>GS</sub></span> 偏壓之 MOSFET，試證明：<span class=\"math-block\"><i>S</i><sub>V<sub>t</sub></sub><sup>I<sub>D</sub></sup> = −<span class=\"frac\"><span>2<i>V</i><sub>t</sub></span><span><i>V</i><sub>OV</sub></span></span></span>並求在 <span class=\"math\"><i>V</i><sub>t</sub> = 0.5 V</span>、<span class=\"math\">Δ<i>V</i><sub>t</sub> / <i>V</i><sub>t</sub> = ±5%</span> 且 <span class=\"math\"><i>V</i><sub>OV</sub> = 0.25 V</span> 時的 <span class=\"math\"><i>I</i><sub>D</sub></span> 變異百分比。<br>(b) 對固定閘極電壓 <span class=\"math\"><i>V</i><sub>G</sub></span> 並在源極串接電阻 <span class=\"math\"><i>R</i><sub>S</sub></span> 之 MOSFET，試證明：<span class=\"math-block\"><i>S</i><sub>V<sub>t</sub></sub><sup>I<sub>D</sub></sup> = −<span class=\"frac\"><span>2<i>V</i><sub>t</sub></span><span><i>V</i><sub>OV</sub> + 2<i>I</i><sub>D</sub><i>R</i><sub>S</sub></span></span></span>對與 (a) 相同之電晶體參數，試求將 <span class=\"math\"><i>I</i><sub>D</sub></span> 變異限制在 <span class=\"math\">±5%</span> 以內所需之 (<span class=\"math\"><i>I</i><sub>D</sub><i>R</i><sub>S</sub></span>) 與 <span class=\"math\"><i>V</i><sub>G</sub></span> 值；若 <span class=\"math\"><i>I</i><sub>D</sub> = 100 μA</span>，則需要多大的 <span class=\"math\"><i>R</i><sub>S</sub></span>？",
      "zhHint": "(a) 直接對 <i>I</i><sub>D</sub> = (1/2)<i>k</i><sub>n</sub>(<i>V</i><sub>GS</sub> − <i>V</i><sub>t</sub>)<sup>2</sup> 求 ∂<i>I</i><sub>D</sub>/∂<i>V</i><sub>t</sub>；(b) 將 <i>V</i><sub>G</sub> = <i>V</i><sub>t</sub> + √(2<i>I</i><sub>D</sub>/<i>k</i><sub>n</sub>) + <i>I</i><sub>D</sub><i>R</i><sub>S</sub> 兩邊對 <i>V</i><sub>t</sub> 微分並利用 <i>V</i><sub>OV</sub> = √(2<i>I</i><sub>D</sub>/<i>k</i><sub>n</sub>) 化簡。",
      "zhGuide": {
        "concept": "在低過驅動電壓（<i>V</i><sub>OV</sub> = 0.25 V）下，固定 <i>V</i><sub>GS</sub> 偏壓對 <i>V</i><sub>t</sub> 飄移極為敏感（靈敏度達 −4）；藉由在源極電阻上建立壓降 <i>I</i><sub>D</sub><i>R</i><sub>S</sub>，可有效分母加項 2<i>I</i><sub>D</sub><i>R</i><sub>S</sub> 而壓低靈敏度。",
        "steps": [
          {
            "title": "步驟 1：(a) 固定 <i>V</i><sub>GS</sub> 之靈敏度證明與數值計算",
            "html": "固定 <span class=\"math\"><i>V</i><sub>GS</sub></span> 時，<span class=\"math\"><i>I</i><sub>D</sub> = <span class=\"frac\"><span>1</span><span>2</span></span><i>k</i><sub>n</sub>(<i>V</i><sub>GS</sub> − <i>V</i><sub>t</sub>)<sup>2</sup></span>，對 <span class=\"math\"><i>V</i><sub>t</sub></span> 微分得 <span class=\"math\"><span class=\"frac\"><span>∂<i>I</i><sub>D</sub></span><span>∂<i>V</i><sub>t</sub></span></span> = −<i>k</i><sub>n</sub>(<i>V</i><sub>GS</sub> − <i>V</i><sub>t</sub>)</span>，故：<span class=\"math-block\"><i>S</i><sub>V<sub>t</sub></sub><sup>I<sub>D</sub></sup> = −<span class=\"frac\"><span><i>k</i><sub>n</sub>(<i>V</i><sub>GS</sub> − <i>V</i><sub>t</sub>)<i>V</i><sub>t</sub></span><span><span class=\"frac\"><span>1</span><span>2</span></span><i>k</i><sub>n</sub>(<i>V</i><sub>GS</sub> − <i>V</i><sub>t</sub>)<sup>2</sup></span></span> = −<span class=\"frac\"><span>2<i>V</i><sub>t</sub></span><span><i>V</i><sub>GS</sub> − <i>V</i><sub>t</sub></span></span> = −<span class=\"frac\"><span>2<i>V</i><sub>t</sub></span><span><i>V</i><sub>OV</sub></span></span></span>代入 <span class=\"math\"><i>V</i><sub>t</sub> = 0.5 V</span>、<span class=\"math\"><i>V</i><sub>OV</sub> = 0.25 V</span> 與 <span class=\"math\">Δ<i>V</i><sub>t</sub> / <i>V</i><sub>t</sub> = ±5%</span>：<span class=\"math-block\"><span class=\"frac\"><span>Δ<i>I</i><sub>D</sub></span><span><i>I</i><sub>D</sub></span></span> = −<span class=\"frac\"><span>2 × 0.5</span><span>0.25</span></span> × (±5%) = ∓20%</span>"
          },
          {
            "title": "步驟 2：(b) 推導含 <i>R</i><sub>S</sub> 時之靈敏度公式",
            "html": "由 <span class=\"math\"><i>V</i><sub>G</sub> = <i>V</i><sub>GS</sub> + <i>I</i><sub>D</sub><i>R</i><sub>S</sub></span> 與 <span class=\"math\"><i>V</i><sub>GS</sub> = <i>V</i><sub>t</sub> + √(2<i>I</i><sub>D</sub> / <i>k</i><sub>n</sub>)</span> 得：<span class=\"math-block\"><i>V</i><sub>t</sub> + √<span class=\"frac\"><span>2<i>I</i><sub>D</sub></span><span><i>k</i><sub>n</sub></span></span> + <i>I</i><sub>D</sub><i>R</i><sub>S</sub> = <i>V</i><sub>G</sub></span>兩邊對 <span class=\"math\"><i>V</i><sub>t</sub></span> 微分：<span class=\"math-block\">1 + <span class=\"frac\"><span>1</span><span>2√(2<i>I</i><sub>D</sub> / <i>k</i><sub>n</sub>)</span></span><span class=\"frac\"><span>2</span><span><i>k</i><sub>n</sub></span></span><span class=\"frac\"><span>∂<i>I</i><sub>D</sub></span><span>∂<i>V</i><sub>t</sub></span></span> + <i>R</i><sub>S</sub><span class=\"frac\"><span>∂<i>I</i><sub>D</sub></span><span>∂<i>V</i><sub>t</sub></span></span> = 0 ⇒ <span class=\"frac\"><span>∂<i>I</i><sub>D</sub></span><span>∂<i>V</i><sub>t</sub></span></span> = −<span class=\"frac\"><span>1</span><span>1/√(2<i>k</i><sub>n</sub><i>I</i><sub>D</sub>) + <i>R</i><sub>S</sub></span></span></span>乘以 <span class=\"math\"><i>V</i><sub>t</sub> / <i>I</i><sub>D</sub></span> 並代入 <span class=\"math\"><i>V</i><sub>OV</sub> = √(2<i>I</i><sub>D</sub> / <i>k</i><sub>n</sub>)</span>：<span class=\"math-block\"><i>S</i><sub>V<sub>t</sub></sub><sup>I<sub>D</sub></sup> = −<span class=\"frac\"><span><i>V</i><sub>t</sub></span><span>√(<i>I</i><sub>D</sub> / (2<i>k</i><sub>n</sub>)) + <i>I</i><sub>D</sub><i>R</i><sub>S</sub></span></span> = −<span class=\"frac\"><span>2<i>V</i><sub>t</sub></span><span><i>V</i><sub>OV</sub> + 2<i>I</i><sub>D</sub><i>R</i><sub>S</sub></span></span></span>"
          },
          {
            "title": "步驟 3：設計 (<i>I</i><sub>D</sub><i>R</i><sub>S</sub>)、<i>V</i><sub>G</sub> 與 <i>R</i><sub>S</sub>",
            "html": "欲將 <span class=\"math\"><i>I</i><sub>D</sub></span> 變異限制在 <span class=\"math\">∓5%</span>，需使 <span class=\"math\"><i>S</i><sub>V<sub>t</sub></sub><sup>I<sub>D</sub></sup> = −1</span>：<span class=\"math-block\">−1 = −<span class=\"frac\"><span>2 × 0.5</span><span>0.25 + 2<i>I</i><sub>D</sub><i>R</i><sub>S</sub></span></span> ⇒ <i>I</i><sub>D</sub><i>R</i><sub>S</sub> = 0.375 V</span>若 <span class=\"math\"><i>I</i><sub>D</sub> = 100 μA = 0.1 mA</span>：<span class=\"math-block\"><i>R</i><sub>S</sub> = <span class=\"frac\"><span>0.375</span><span>0.1</span></span> = 3.75 kΩ</span>且所需閘極偏壓為：<span class=\"math-block\"><i>V</i><sub>G</sub> = <i>V</i><sub>GS</sub> + <i>I</i><sub>D</sub><i>R</i><sub>S</sub> = (0.5 + 0.25) + 0.375 = 1.125 V</span>"
          }
        ],
        "pitfalls": [
          "注意負號意義：<i>V</i><sub>t</sub> 升高（+5%）會使 <i>I</i><sub>D</sub> 下降（−20% 或 −5%），因此官方解答以 ∓ 表示與 Δ<i>V</i><sub>t</sub> 相反的符號關係。",
          "計算 <i>V</i><sub>G</sub> 時別漏掉 <i>V</i><sub>GS</sub> = <i>V</i><sub>t</sub> + <i>V</i><sub>OV</sub> = 0.75 V 再加上 <i>I</i><sub>D</sub><i>R</i><sub>S</sub> = 0.375 V。"
        ],
        "finalAnswer": "(a) ΔI_D/I_D = ∓20%；(b) I_D·R_S = 0.375 V, V_G = 1.125 V, R_S = 3.75 kΩ"
      }
    },
    {
      "id": "p6.106",
      "kind": "problem",
      "number": "6.106",
      "section": "6.4",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "汲極至閘極回授偏壓",
        "MOSFET飽和區偏壓分析",
        "直流工作點求解"
      ],
      "keywords": "MOSFET feedback bias drain-to-gate RG RD saturation quadratic p6.106 汲極至閘極回授 直流偏壓",
      "enProblem": "In the circuit of Fig. 6.52, let <span class='math'><i>R</i><sub>G</sub> = 10 MΩ</span>, <span class='math'><i>R</i><sub>D</sub> = 5 kΩ</span>, and <span class='math'><i>V</i><sub>DD</sub> = 5 V</span>. For each of the following two transistors, find the voltages <span class='math'><i>V</i><sub>D</sub></span> and <span class='math'><i>V</i><sub>G</sub></span>.<div class='en-subparts'><div><b>(a)</b> <span class='math'><i>V</i><sub>t</sub> = 0.7 V</span> and <span class='math'><i>k</i><sub>n</sub> = 5 mA/V<sup>2</sup></span></div><div><b>(b)</b> <span class='math'><i>V</i><sub>t</sub> = 1.5 V</span> and <span class='math'><i>k</i><sub>n</sub> = 10 mA/V<sup>2</sup></span></div></div>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_52.webp",
          "caption": "參考課本原圖 Figure 6.52"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_106_prob.webp",
          "caption": "課本原題 Problem 6.106"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_106_prob.webp",
          "caption": "課本原題 Problem 6.106"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_52.webp",
          "caption": "參考課本原圖 Figure 6.52"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_106_sol.webp",
          "caption": "官方解答手冊 6.106"
        },
        {
          "src": "./assets/electronics-ch6/p6_106_sol_2.webp",
          "caption": "官方解答手冊 6.106（續 2）"
        }
      ],
      "zhTranslation": "在圖 6.52 的電路中，令 <span class=\"math\"><i>R</i><sub>G</sub> = 10 MΩ</span>、<span class=\"math\"><i>R</i><sub>D</sub> = 5 kΩ</span>，且 <span class=\"math\"><i>V</i><sub>DD</sub> = 5 V</span>。針對下列兩種電晶體參數，分別求電壓 <span class=\"math\"><i>V</i><sub>D</sub></span> 與 <span class=\"math\"><i>V</i><sub>G</sub></span>：<br>(a) <span class=\"math\"><i>V</i><sub>t</sub> = 0.7 V</span> 且 <span class=\"math\"><i>k</i><sub>n</sub> = 5 mA/V<sup>2</sup></span><br>(b) <span class=\"math\"><i>V</i><sub>t</sub> = 1.5 V</span> 且 <span class=\"math\"><i>k</i><sub>n</sub> = 10 mA/V<sup>2</sup></span>",
      "zhHint": "因閘極直流電流為零，電阻 <span class=\"math\"><i>R</i><sub>G</sub></span> 上無壓降，故 <span class=\"math\"><i>V</i><sub>G</sub> = <i>V</i><sub>D</sub></span>（即 <span class=\"math\"><i>V</i><sub>GS</sub> = <i>V</i><sub>DS</sub></span>），電晶體導通時必工作於飽和區；將 <span class=\"math\"><i>V</i><sub>GS</sub> = <i>V</i><sub>DD</sub> − <i>I</i><sub>D</sub><i>R</i><sub>D</sub></span> 代入飽和電流公式解一元二次方程式即可。",
      "zhGuide": {
        "concept": "汲極至閘極回授偏壓利用大電阻 <span class=\"math\"><i>R</i><sub>G</sub></span> 將閘極與汲極直流等電位連接（<span class=\"math\"><i>I</i><sub>G</sub> = 0</span>），使 <span class=\"math\"><i>V</i><sub>DS</sub> = <i>V</i><sub>GS</sub> > <i>V</i><sub>GS</sub> − <i>V</i><sub>t</sub></span>，確保導通時必定處於飽和區並提供負回授穩定電流。",
        "steps": [
          {
            "title": "步驟 1：建立閘極與汲極電壓關係",
            "html": "由於 MOSFET 閘極直流電流 <span class=\"math\"><i>I</i><sub>G</sub> = 0</span>，故 <span class=\"math\"><i>R</i><sub>G</sub> = 10 MΩ</span> 上無直流壓降，可得：<span class=\"math-block\"><i>V</i><sub>G</sub> = <i>V</i><sub>D</sub>，<i>V</i><sub>GS</sub> = <i>V</i><sub>DS</sub> = <i>V</i><sub>DD</sub> − <i>I</i><sub>D</sub><i>R</i><sub>D</sub> = 5 − 5<i>I</i><sub>D</sub></span>（其中 <span class=\"math\"><i>I</i><sub>D</sub></span> 單位為 <span class=\"math\">mA</span>）。且因 <span class=\"math\"><i>V</i><sub>DS</sub> = <i>V</i><sub>GS</sub> > <i>V</i><sub>GS</sub> − <i>V</i><sub>t</sub></span>（<span class=\"math\"><i>V</i><sub>t</sub> > 0</span>），只要電晶體導通（<span class=\"math\"><i>V</i><sub>GS</sub> > <i>V</i><sub>t</sub></span>）即必定工作在飽和區。"
          },
          {
            "title": "步驟 2：求解 (a) 小題（V_t = 0.7 V, k_n = 5 mA/V²）",
            "html": "代入飽和區汲極電流公式：<span class=\"math-block\"><i>I</i><sub>D</sub> = <span class=\"frac\"><span>1</span><span>2</span></span><i>k</i><sub>n</sub>(<i>V</i><sub>GS</sub> − <i>V</i><sub>t</sub>)<sup>2</sup> = <span class=\"frac\"><span>1</span><span>2</span></span> × 5 × (5 − 5<i>I</i><sub>D</sub> − 0.7)<sup>2</sup></span>展開化簡得：<span class=\"math-block\"><i>I</i><sub>D</sub><sup>2</sup> − 1.736<i>I</i><sub>D</sub> + 0.7396 = 0</span>解得 <span class=\"math\"><i>I</i><sub>D</sub> = 0.99 mA</span> 或 <span class=\"math\">0.75 mA</span>。檢驗第一個根：<span class=\"math\"><i>I</i><sub>D</sub> ≈ 0.99 mA</span> 對應 <span class=\"math\"><i>V</i><sub>GS</sub> < <i>V</i><sub>t</sub></span>（解答手冊記為 <span class=\"math\"><i>V</i><sub>GS</sub> = −0.05 V</span>，實際約 <span class=\"math\">0.07 V < 0.7 V</span>），不符導通條件故無物理意義，捨去。取合理根 <span class=\"math\"><i>I</i><sub>D</sub> = 0.75 mA</span>，得：<span class=\"math-block\"><i>V</i><sub>G</sub> = <i>V</i><sub>D</sub> = 5 − 5 × 0.75 = 1.25 V</span>"
          },
          {
            "title": "步驟 3：求解 (b) 小題（V_t = 1.5 V, k_n = 10 mA/V²）",
            "html": "同理代入飽和區電流公式：<span class=\"math-block\"><i>I</i><sub>D</sub> = <span class=\"frac\"><span>1</span><span>2</span></span> × 10 × (5 − 5<i>I</i><sub>D</sub> − 1.5)<sup>2</sup></span>展開化簡得：<span class=\"math-block\"><i>I</i><sub>D</sub><sup>2</sup> − 1.408<i>I</i><sub>D</sub> + 0.49 = 0</span>解得 <span class=\"math\"><i>I</i><sub>D</sub> = 0.78 mA</span> 或 <span class=\"math\">0.63 mA</span>。第一個根 <span class=\"math\">0.78 mA</span> 使 <span class=\"math\"><i>V</i><sub>GS</sub> = 1.1 V < <i>V</i><sub>t</sub> = 1.5 V</span>，無物理意義，故捨去；取 <span class=\"math\"><i>I</i><sub>D</sub> = 0.63 mA</span>，得：<span class=\"math-block\"><i>V</i><sub>G</sub> = <i>V</i><sub>D</sub> = 5 − 5 × 0.63 = 1.85 V</span>"
          }
        ],
        "pitfalls": [
          "二次方程式必有兩個數學根，務必代回檢查 <span class=\"math\"><i>V</i><sub>GS</sub> > <i>V</i><sub>t</sub></span>，另一根必定落在臨界電壓以下（對應拋物線非物理分支），不可誤選。",
          "雖然 <span class=\"math\"><i>R</i><sub>G</sub> = 10 MΩ</span> 很大，但在直流下因閘極電流為零，不會造成任何直流壓降。"
        ],
        "finalAnswer": "(a) V_D = V_G = 1.25 V；(b) V_D = V_G = 1.85 V"
      }
    },
    {
      "id": "p6.107",
      "kind": "problem",
      "number": "6.107",
      "section": "6.4",
      "ready": true,
      "essential": false,
      "design": true,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "汲極至閘極回授偏壓",
        "偏壓電阻設計",
        "MOSFET飽和區"
      ],
      "keywords": "MOSFET feedback bias design RD drain current 0.2mA p6.107 汲極至閘極回授 電阻設計",
      "enProblem": "Using the feedback bias arrangement shown in Fig. 6.52 with a 5-V supply and an NMOS device for which <span class='math'><i>V</i><sub>t</sub> = 1 V</span> and <span class='math'><i>k</i><sub>n</sub> = 10 mA/V<sup>2</sup></span>, find <span class='math'><i>R</i><sub>D</sub></span> to establish a drain current of 0.2 mA.",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_52.webp",
          "caption": "參考課本原圖 Figure 6.52"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_107_prob.webp",
          "caption": "課本原題 Problem 6.107"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_107_prob.webp",
          "caption": "課本原題 Problem 6.107"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_52.webp",
          "caption": "參考課本原圖 Figure 6.52"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_107_sol.webp",
          "caption": "官方解答手冊 6.107"
        }
      ],
      "zhTranslation": "採用圖 6.52 所示之回授偏壓組態，電源電壓為 <span class=\"math\">5 V</span>，NMOS 元件參數為 <span class=\"math\"><i>V</i><sub>t</sub> = 1 V</span> 與 <span class=\"math\"><i>k</i><sub>n</sub> = 10 mA/V<sup>2</sup></span>，求建立 <span class=\"math\">0.2 mA</span> 汲極電流所需的電阻 <span class=\"math\"><i>R</i><sub>D</sub></span> 值。",
      "zhHint": "由目標電流 <span class=\"math\"><i>I</i><sub>D</sub></span> 反推飽和區所需的 <span class=\"math\"><i>V</i><sub>GS</sub></span>，再利用 <span class=\"math\"><i>V</i><sub>D</sub> = <i>V</i><sub>G</sub> = <i>V</i><sub>GS</sub></span> 與歐姆定律求 <span class=\"math\"><i>R</i><sub>D</sub></span>。",
      "zhGuide": {
        "concept": "設計汲極回授偏壓電路時，先由指定電流 <span class=\"math\"><i>I</i><sub>D</sub></span> 與飽和電流公式確定 <span class=\"math\"><i>V</i><sub>GS</sub></span>；因 <span class=\"math\"><i>V</i><sub>D</sub> = <i>V</i><sub>G</sub> = <i>V</i><sub>GS</sub></span>，即可直接求出 <span class=\"math\"><i>R</i><sub>D</sub> = (<i>V</i><sub>DD</sub> − <i>V</i><sub>GS</sub>) / <i>I</i><sub>D</sub></span>。",
        "steps": [
          {
            "title": "步驟 1：由目標汲極電流求 V_GS",
            "html": "因電晶體處於飽和區（<span class=\"math\"><i>V</i><sub>DS</sub> = <i>V</i><sub>GS</sub> > <i>V</i><sub>GS</sub> − <i>V</i><sub>t</sub></span>），代入飽和電流公式：<span class=\"math-block\"><i>I</i><sub>D</sub> = 0.2 = <span class=\"frac\"><span>1</span><span>2</span></span> × 10 × (<i>V</i><sub>GS</sub> − 1)<sup>2</sup></span>整理得 <span class=\"math\">(<i>V</i><sub>GS</sub> − 1)<sup>2</sup> = 0.04</span>，取正根得 <span class=\"math\"><i>V</i><sub>GS</sub> − 1 = 0.2 V</span>，故：<span class=\"math-block\"><i>V</i><sub>GS</sub> = 1.2 V</span>"
          },
          {
            "title": "步驟 2：計算所需電阻 R_D",
            "html": "由於閘極電流為零，電阻 <span class=\"math\"><i>R</i><sub>G</sub></span> 無壓降，因此 <span class=\"math\"><i>V</i><sub>D</sub> = <i>V</i><sub>G</sub> = <i>V</i><sub>GS</sub> = 1.2 V</span>。流經 <span class=\"math\"><i>R</i><sub>D</sub></span> 的電流即為 <span class=\"math\"><i>I</i><sub>D</sub> = 0.2 mA</span>，故：<span class=\"math-block\"><i>R</i><sub>D</sub> = <span class=\"frac\"><span>5 − 1.2</span><span>0.2</span></span> = 19 kΩ</span>"
          }
        ],
        "pitfalls": [
          "計算 <span class=\"math\"><i>R</i><sub>D</sub></span> 時別忘了 <span class=\"math\"><i>I</i><sub>D</sub></span> 的單位是 <span class=\"math\">mA</span>，電壓除以 <span class=\"math\">mA</span> 直接得到 <span class=\"math\">kΩ</span>。",
          "<span class=\"math\"><i>R</i><sub>G</sub></span> 的數值不影響直流偏壓點，但小訊號下會作為輸入電阻與跨接在閘-汲極之間的負回授電阻。"
        ],
        "finalAnswer": "R_D = 19 kΩ"
      }
    },
    {
      "id": "p6.108",
      "kind": "problem",
      "number": "6.108",
      "section": "6.4",
      "ready": true,
      "essential": false,
      "design": true,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "固定 V_BE 偏壓缺陷",
        "BJT 偏壓靈敏度分析",
        "電阻公差影響"
      ],
      "keywords": "BJT fixed VBE bias sensitivity resistor tolerance saturation p6.108 固定VBE偏壓 電阻公差",
      "enProblem": "For the circuit in Fig. 6.53(a), neglect the base current <span class='math'><i>I</i><sub>B</sub></span> in comparison with the current in the voltage divider. It is required to bias the transistor at <span class='math'><i>I</i><sub>C</sub> = 1 mA</span>, which requires selecting <span class='math'><i>R</i><sub>B1</sub></span> and <span class='math'><i>R</i><sub>B2</sub></span> so that <span class='math'><i>V</i><sub>BE</sub> = 0.710 V</span>. If <span class='math'><i>V</i><sub>CC</sub> = 3 V</span>, what must the ratio <span class='math'><span class='frac'><span><i>R</i><sub>B1</sub></span><span><i>R</i><sub>B2</sub></span></span></span> be? Now, if <span class='math'><i>R</i><sub>B1</sub></span> and <span class='math'><i>R</i><sub>B2</sub></span> are 1% resistors, that is, each can be in the range 0.99 to 1.01 of its nominal value, what is the range obtained for <span class='math'><i>V</i><sub>BE</sub></span>? What is the corresponding range of <span class='math'><i>I</i><sub>C</sub></span>? If <span class='math'><i>R</i><sub>C</sub> = 2 kΩ</span>, what is the range obtained for <span class='math'><i>V</i><sub>CE</sub></span>? Comment on the efficacy of this biasing arrangement.",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_53.webp",
          "caption": "參考課本原圖 Figure 6.53"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_108_prob.webp",
          "caption": "課本原題 Problem 6.108"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_108_prob.webp",
          "caption": "課本原題 Problem 6.108"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_53.webp",
          "caption": "參考課本原圖 Figure 6.53"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_108_sol.webp",
          "caption": "官方解答手冊 6.108"
        },
        {
          "src": "./assets/electronics-ch6/p6_108_sol_2.webp",
          "caption": "官方解答手冊 6.108（續 2）"
        }
      ],
      "zhTranslation": "在圖 6.53(a) 的電路中，忽略基極電流 <span class=\"math\"><i>I</i><sub>B</sub></span>（相較於分壓器中的電流）。現欲將電晶體偏壓於 <span class=\"math\"><i>I</i><sub>C</sub> = 1 mA</span>，這需要選擇 <span class=\"math\"><i>R</i><sub>B1</sub></span> 與 <span class=\"math\"><i>R</i><sub>B2</sub></span> 使得 <span class=\"math\"><i>V</i><sub>BE</sub> = 0.710 V</span>。若 <span class=\"math\"><i>V</i><sub>CC</sub> = 3 V</span>，比值 <span class=\"math\"><i>R</i><sub>B1</sub>/<i>R</i><sub>B2</sub></span> 必須為多少？接著，若 <span class=\"math\"><i>R</i><sub>B1</sub></span> 與 <span class=\"math\"><i>R</i><sub>B2</sub></span> 為 <span class=\"math\">1%</span> 電阻（即各別阻值可能落在標稱值的 <span class=\"math\">0.99</span> 至 <span class=\"math\">1.01</span> 倍之間），則 <span class=\"math\"><i>V</i><sub>BE</sub></span> 的變化範圍為何？對應的 <span class=\"math\"><i>I</i><sub>C</sub></span> 範圍為何？若 <span class=\"math\"><i>R</i><sub>C</sub> = 2 kΩ</span>，求 <span class=\"math\"><i>V</i><sub>CE</sub></span> 的變化範圍，並評論此偏壓組態的有效性。",
      "zhHint": "先用分壓公式求出標稱電阻比 <span class=\"math\"><i>R</i><sub>B1</sub>/<i>R</i><sub>B2</sub></span>，再考慮兩電阻在極端反向公差（<span class=\"math\">0.99</span> 與 <span class=\"math\">1.01</span>）下的最壞情況比值，最後用 <span class=\"math\"><i>I</i><sub>C</sub> = <i>I</i><sub>C0</sub><i>e</i><sup>Δ<i>V</i><sub>BE</sub>/<i>V</i><sub>T</sub></sup></span> 計算集極電流變化。",
      "zhGuide": {
        "concept": "此題示範為何「直接固定 <span class=\"math\"><i>V</i><sub>BE</sub></span>」是極差的 BJT 偏壓方式：集極電流對 <span class=\"math\"><i>V</i><sub>BE</sub></span> 呈指數敏感（每變化 <span class=\"math\">25 mV</span> 電流便改變 <span class=\"math\">e</span> 倍），即使僅有 <span class=\"math\">±1%</span> 的電阻公差也會使 <span class=\"math\"><i>I</i><sub>C</sub></span> 劇烈偏移甚至使電晶體飽和。",
        "steps": [
          {
            "title": "步驟 1：求標稱電阻比 R_B1 / R_B2",
            "html": "忽略 <span class=\"math\"><i>I</i><sub>B</sub></span>，由分壓公式：<span class=\"math-block\"><span class=\"frac\"><span><i>R</i><sub>B2</sub></span><span><i>R</i><sub>B1</sub> + <i>R</i><sub>B2</sub></span></span> × 3 = 0.710 ⇒ <span class=\"frac\"><span><i>R</i><sub>B1</sub></span><span><i>R</i><sub>B2</sub></span></span> = <span class=\"frac\"><span>3 − 0.710</span><span>0.710</span></span> = 3.225</span>"
          },
          {
            "title": "步驟 2：計算 1% 電阻公差下的 V_BE 範圍",
            "html": "當 <span class=\"math\"><i>R</i><sub>B1</sub></span> 與 <span class=\"math\"><i>R</i><sub>B2</sub></span> 皆有 <span class=\"math\">±1%</span> 誤差時，比值 <span class=\"math\"><i>R</i><sub>B1</sub>/<i>R</i><sub>B2</sub></span> 的最大與最小值發生在兩者朝相反方向偏移時（手冊近似倍數為 <span class=\"math\">1.02</span> 與 <span class=\"math\">0.98</span>，精確值為 <span class=\"math\">1.01/0.99 ≈ 1.0202</span> 與 <span class=\"math\">0.99/1.01 ≈ 0.9802</span>）：<span class=\"math-block\">(<span class=\"frac\"><span><i>R</i><sub>B1</sub></span><span><i>R</i><sub>B2</sub></span></span>)<sub>max</sub> = 3.225 × 1.02 = 3.2899，(<span class=\"frac\"><span><i>R</i><sub>B1</sub></span><span><i>R</i><sub>B2</sub></span></span>)<sub>min</sub> = 3.225 × 0.98 = 3.1608</span>代入 <span class=\"math\"><i>V</i><sub>BE</sub> = 3 / (1 + <i>R</i><sub>B1</sub>/<i>R</i><sub>B2</sub>)</span>，得 <span class=\"math\"><i>V</i><sub>BE</sub></span> 範圍為：<span class=\"math-block\"><i>V</i><sub>BE,min</sub> = 0.699 V，<i>V</i><sub>BE,max</sub> = 0.721 V</span>"
          },
          {
            "title": "步驟 3：計算對應的 I_C 與 V_CE 範圍",
            "html": "利用 <span class=\"math\"><i>V</i><sub>T</sub> = 25 mV = 0.025 V</span> 與指數關係 <span class=\"math\"><i>I</i><sub>C</sub> = (1 mA) · <i>e</i><sup>(<i>V</i><sub>BE</sub> − 0.710)/0.025</sup></span>：<span class=\"math-block\"><i>I</i><sub>C,max</sub> = 1 × <i>e</i><sup>(0.721 − 0.710)/0.025</sup> = 1.55 mA</span><span class=\"math-block\"><i>I</i><sub>C,min</sub> = 1 × <i>e</i><sup>(0.699 − 0.710)/0.025</sup> = 0.64 mA</span>（註：解答手冊印刷時將兩式指數括號內的減法順序寫反，但數值 <span class=\"math\">1.55 mA</span> 與 <span class=\"math\">0.64 mA</span> 正確。）<br>接著計算 <span class=\"math\"><i>V</i><sub>CE</sub> = <i>V</i><sub>CC</sub> − <i>I</i><sub>C</sub><i>R</i><sub>C</sub></span>（<span class=\"math\"><i>R</i><sub>C</sub> = 2 kΩ</span>）：<span class=\"math-block\"><i>V</i><sub>CE,min</sub> = 3 − 1.55 × 2 = −0.1 V（不可能，表示電晶體已進入飽和區！）</span><span class=\"math-block\"><i>V</i><sub>CE,max</sub> = 3 − 0.64 × 2 = 1.72 V</span>"
          },
          {
            "title": "步驟 4：偏壓有效性評論",
            "html": "顯然此偏壓架構完全不實用（useless）：即便採用高精度 <span class=\"math\">1%</span> 電阻，微小且不可避免的電阻公差就會導致 <span class=\"math\"><i>I</i><sub>C</sub></span> 產生高達 <span class=\"math\">0.64 mA</span> 至 <span class=\"math\">1.55 mA</span> 的劇烈變動，在極端情況下甚至使電晶體脫離主動區而飽和。"
          }
        ],
        "pitfalls": [
          "極端最壞情況（worst-case）是 <span class=\"math\"><i>R</i><sub>B1</sub></span> 偏高 <span class=\"math\">+1%</span> 同時 <span class=\"math\"><i>R</i><sub>B2</sub></span> 偏低 <span class=\"math\">−1%</span>（及反之），切勿只算單一電阻變動。",
          "算出的 <span class=\"math\"><i>V</i><sub>CE,min</sub> = −0.1 V</span> 代表主動區假設已失效，實務上應寫「進入飽和區（<span class=\"math\"><i>V</i><sub>CE</sub> = <i>V</i><sub>CEsat</sub></span>）」。"
        ],
        "finalAnswer": "R_B1/R_B2 = 3.225；V_BE 範圍 0.699 V 至 0.721 V；I_C 範圍 0.64 mA 至 1.55 mA；V_CE 範圍由飽和區（主動區公式得 −0.1 V）至 1.72 V；此偏壓設計極差、不具實用性"
      }
    },
    {
      "id": "p6.109",
      "kind": "problem",
      "number": "6.109",
      "section": "6.4",
      "ready": true,
      "essential": false,
      "design": true,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "固定基極電流偏壓",
        "β 變異對偏壓之影響",
        "BJT 偏壓穩定性"
      ],
      "keywords": "BJT fixed base current bias beta variation sensitivity saturation p6.109 固定基極電流偏壓 β變異",
      "enProblem": "It is required to bias the transistor in the circuit of Fig. 6.53(b) at <span class='math'><i>I</i><sub>C</sub> = 1 mA</span>. The transistor <span class='math'>β</span> is specified to be nominally 100, but it can fall in the range of 50 to 150. For <span class='math'><i>V</i><sub>CC</sub> = +3 V</span> and <span class='math'><i>R</i><sub>C</sub> = 2 kΩ</span>, find the required value of <span class='math'><i>R</i><sub>B</sub></span> to achieve <span class='math'><i>I</i><sub>C</sub> = 1 mA</span> for the “nominal” transistor. What is the expected range for <span class='math'><i>I</i><sub>C</sub></span> and <span class='math'><i>V</i><sub>CE</sub></span>? Comment on the efficacy of this bias design.",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_53.webp",
          "caption": "參考課本原圖 Figure 6.53"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_109_prob.webp",
          "caption": "課本原題 Problem 6.109"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_109_prob.webp",
          "caption": "課本原題 Problem 6.109"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_53.webp",
          "caption": "參考課本原圖 Figure 6.53"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_109_sol.webp",
          "caption": "官方解答手冊 6.109"
        }
      ],
      "zhTranslation": "在圖 6.53(b) 的電路中，需將電晶體偏壓於 <span class=\"math\"><i>I</i><sub>C</sub> = 1 mA</span>。電晶體的標稱電流增益 <span class=\"math\"><i>β</i></span> 為 <span class=\"math\">100</span>，但實際可能落在 <span class=\"math\">50</span> 至 <span class=\"math\">150</span> 的範圍內。已知 <span class=\"math\"><i>V</i><sub>CC</sub> = +3 V</span> 且 <span class=\"math\"><i>R</i><sub>C</sub> = 2 kΩ</span>，求使標稱電晶體達成 <span class=\"math\"><i>I</i><sub>C</sub> = 1 mA</span> 所需的 <span class=\"math\"><i>R</i><sub>B</sub></span> 值。<span class=\"math\"><i>I</i><sub>C</sub></span> 與 <span class=\"math\"><i>V</i><sub>CE</sub></span> 的預期範圍為何？並評論此偏壓設計的有效性。",
      "zhHint": "先用標稱 <span class=\"math\"><i>β</i> = 100</span> 算出固定基極電流 <span class=\"math\"><i>I</i><sub>B</sub></span> 與 <span class=\"math\"><i>R</i><sub>B</sub> = (<i>V</i><sub>CC</sub> − 0.7)/<i>I</i><sub>B</sub></span>；因 <span class=\"math\"><i>I</i><sub>B</sub></span> 幾乎不隨 <span class=\"math\"><i>β</i></span> 改變，直接以 <span class=\"math\"><i>I</i><sub>C</sub> = <i>βI</i><sub>B</sub></span> 求極值。",
      "zhGuide": {
        "concept": "「固定基極電流 <span class=\"math\"><i>I</i><sub>B</sub></span>」的偏壓電路完全沒有射極回授電阻，因此 <span class=\"math\"><i>I</i><sub>C</sub> = <i>βI</i><sub>B</sub></span> 會與 <span class=\"math\"><i>β</i></span> 成正比劇烈變動，屬於極不穩定的壞偏壓方式。",
        "steps": [
          {
            "title": "步驟 1：求標稱設計所需的 R_B",
            "html": "對標稱電晶體（<span class=\"math\"><i>β</i> = 100</span>），欲得 <span class=\"math\"><i>I</i><sub>C</sub> = 1 mA</span>，所需基極電流為：<span class=\"math-block\"><i>I</i><sub>B</sub> = <span class=\"frac\"><span><i>I</i><sub>C</sub></span><span><i>β</i></span></span> = <span class=\"frac\"><span>1 mA</span><span>100</span></span> = 0.01 mA</span>假設 <span class=\"math\"><i>V</i><sub>BE</sub> ≈ 0.7 V</span>，則：<span class=\"math-block\"><i>R</i><sub>B</sub> = <span class=\"frac\"><span><i>V</i><sub>CC</sub> − <i>V</i><sub>BE</sub></span><span><i>I</i><sub>B</sub></span></span> ≈ <span class=\"frac\"><span>3 − 0.7</span><span>0.01</span></span> = 230 kΩ</span>"
          },
          {
            "title": "步驟 2：計算 β = 50 至 150 時的 I_C 與 V_CE 範圍",
            "html": "由於 <span class=\"math\"><i>I</i><sub>B</sub></span> 固定在 <span class=\"math\">0.01 mA</span>，當 <span class=\"math\"><i>β</i></span> 在 <span class=\"math\">50</span> 到 <span class=\"math\">150</span> 間變動時，集極電流範圍為：<span class=\"math-block\"><i>I</i><sub>C,min</sub> = 0.01 × 50 = 0.5 mA，<i>I</i><sub>C,max</sub> = 0.01 × 150 = 1.5 mA</span>對應的 <span class=\"math\"><i>V</i><sub>CE</sub> = <i>V</i><sub>CC</sub> − <i>I</i><sub>C</sub><i>R</i><sub>C</sub></span> 範圍為：<span class=\"math-block\"><i>V</i><sub>CE,max</sub> = 3 − 0.5 × 2 = 2 V？</span>（注意：解答手冊此處寫為「由 <span class=\"math\">3 − 0.5 × 2 = 1 V</span>」應為口誤／印刷筆誤，實為 <span class=\"math\">3 − 1 = 2 V</span>；另一端為 <span class=\"math\">3 − 1.5 × 2 = 0 V</span>。）當 <span class=\"math\"><i>β</i> = 150</span> 時，<span class=\"math\">3 − 1.5 × 2 = 0 V</span> 代表高 <span class=\"math\"><i>β</i></span> 電晶體已經離開主動區並進入飽和區。"
          },
          {
            "title": "步驟 3：偏壓有效性評論",
            "html": "此偏壓方法對元件不可避免的 <span class=\"math\"><i>β</i></span> 變異毫無抵抗力（<span class=\"math\"><i>I</i><sub>C</sub></span> 直接隨 <span class=\"math\"><i>β</i></span> 上下跳動三倍），因此並不是一個好的 BJT 偏壓方法。"
          }
        ],
        "pitfalls": [
          "核對算術時請注意：解答手冊中 <span class=\"math\">3 − 0.5 × 2</span> 誤印為 <span class=\"math\">1 V</span>，正確算術值為 <span class=\"math\">2 V</span>；但結論「<span class=\"math\"><i>β</i> = 150</span> 時進入飽和區（<span class=\"math\"><i>V</i><sub>CE</sub> → 0 V</span>）」完全相同。",
          "只有加上射極電阻 <span class=\"math\"><i>R</i><sub>E</sub></span> 或改用集極至基極回授，才能抑制 <span class=\"math\"><i>β</i></span> 變動的影響。"
        ],
        "finalAnswer": "R_B = 230 kΩ；I_C 範圍 0.5 mA 至 1.5 mA；V_CE 範圍為飽和區（0 V）至 2 V（官方解答手冊筆誤印為 1 V）；此偏壓設計對 β 變異極度敏感，不建議採用"
      }
    },
    {
      "id": "p6.110",
      "kind": "problem",
      "number": "6.110",
      "section": "6.4",
      "ready": true,
      "essential": true,
      "design": true,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "經典四電阻分壓偏壓設計",
        "5% 標準電阻選用",
        "BJT 直流工作點設計"
      ],
      "keywords": "BJT classical bias voltage divider design 5% resistors VCC 9V IC 0.5mA beta 80 p6.110 經典分壓偏壓",
      "enProblem": "This problem investigates an alternative solution to the design problem specified in Problem 6.97. You are required to design the bias circuit of Fig. 6.54(a) for the case <span class='math'><i>V</i><sub>CC</sub> = 9 V</span>. Design for the supply voltage equally split between <span class='math'><i>R</i><sub>C</sub></span>, <span class='math'><i>V</i><sub>CE</sub></span>, and <span class='math'><i>R</i><sub>E</sub></span> with a collector current of <span class='math'><i>I</i><sub>C</sub> = 0.5 mA</span>. Your design should be based on a minimum value of 80 for the transistor <span class='math'>β</span>. Use a current in <span class='math'><i>R</i><sub>1</sub></span> equal to <span class='math'><span class='frac'><span><i>I</i><sub>C</sub></span><span>10</span></span></span>. Begin your design by finding <span class='math'><i>R</i><sub>E</sub> = <span class='frac'><span><i>V</i><sub>E</sub></span><span><i>I</i><sub>E</sub></span></span></span> and then find <span class='math'><i>R</i><sub>C</sub></span>, <span class='math'><i>R</i><sub>1</sub></span>, and <span class='math'><i>R</i><sub>2</sub></span>. Choose suitable 5% resistors (see Appendix J). Specify the values you have chosen for <span class='math'><i>R</i><sub>E</sub></span>, <span class='math'><i>R</i><sub>C</sub></span>, <span class='math'><i>R</i><sub>1</sub></span>, and <span class='math'><i>R</i><sub>2</sub></span>, and find <span class='math'><i>I</i><sub>E</sub></span>, <span class='math'><i>I</i><sub>C</sub></span>, <span class='math'><i>V</i><sub>B</sub></span>, and <span class='math'><i>V</i><sub>C</sub></span>.",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_54.webp",
          "caption": "參考課本原圖 Figure 6.54"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_110_prob.webp",
          "caption": "課本原題 Problem 6.110"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_110_prob.webp",
          "caption": "課本原題 Problem 6.110"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_54.webp",
          "caption": "參考課本原圖 Figure 6.54"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_110_sol.webp",
          "caption": "官方解答手冊 6.110"
        }
      ],
      "zhTranslation": "本題探討習題 6.97 所指定設計問題的另一種解法。請為圖 6.54(a) 的偏壓電路進行設計（<span class=\"math\"><i>V</i><sub>CC</sub> = 9 V</span>）：使電源電壓均分於 <span class=\"math\"><i>R</i><sub>C</sub></span>、<span class=\"math\"><i>V</i><sub>CE</sub></span> 與 <span class=\"math\"><i>R</i><sub>E</sub></span> 上，且集極電流為 <span class=\"math\"><i>I</i><sub>C</sub> = 0.5 mA</span>。設計應基於電晶體的最小 <span class=\"math\"><i>β</i></span> 值為 <span class=\"math\">80</span>，並令流經 <span class=\"math\"><i>R</i><sub>1</sub></span> 的電流等於 <span class=\"math\"><i>I</i><sub>C</sub>/10</span>。從計算 <span class=\"math\"><i>R</i><sub>E</sub> = <i>V</i><sub>E</sub>/<i>I</i><sub>E</sub></span> 開始，依序求出 <span class=\"math\"><i>R</i><sub>C</sub></span>、<span class=\"math\"><i>R</i><sub>1</sub></span> 與 <span class=\"math\"><i>R</i><sub>2</sub></span>。選用適當的 <span class=\"math\">5%</span> 標準電阻（參見附錄 J），寫出你所選定的 <span class=\"math\"><i>R</i><sub>E</sub></span>、<span class=\"math\"><i>R</i><sub>C</sub></span>、<span class=\"math\"><i>R</i><sub>1</sub></span>、<span class=\"math\"><i>R</i><sub>2</sub></span> 阻值，並求實際的 <span class=\"math\"><i>I</i><sub>E</sub></span>、<span class=\"math\"><i>I</i><sub>C</sub></span>、<span class=\"math\"><i>V</i><sub>B</sub></span> 與 <span class=\"math\"><i>V</i><sub>C</sub></span>。",
      "zhHint": "將 <span class=\"math\"><i>V</i><sub>CC</sub> = 9 V</span> 三等分得 <span class=\"math\"><i>V</i><sub>E</sub> = <i>V</i><sub>CE</sub> = <i>V</i><sub>RC</sub> = 3 V</span>。先以 <span class=\"math\"><i>β</i> = ∞</span> 求出理想阻值，再挑選使戴維寧電壓 <span class=\"math\"><i>V</i><sub>BB</sub></span> 略高於 <span class=\"math\">3.7 V</span> 的 <span class=\"math\">5%</span> 標準電阻，以補償有限 <span class=\"math\"><i>β</i> = 80</span> 所造成的基極電流壓降。",
      "zhGuide": {
        "concept": "經典四電阻分壓偏壓常採用「<span class=\"math\">1/3 <i>V</i><sub>CC</sub></span> 分配準則」（<span class=\"math\"><i>V</i><sub>E</sub> = <i>V</i><sub>CE</sub> = <i>V</i><sub>RC</sub> = <i>V</i><sub>CC</sub>/3</span>），並令分壓器電流約為 <span class=\"math\">0.1<i>I</i><sub>C</sub></span>，可在維持良好的 <span class=\"math\"><i>β</i></span> 穩定度與足夠輸出擺幅之間取得平衡。",
        "steps": [
          {
            "title": "步驟 1：依題目規格（I_C = 0.5 mA, β = 80）計算初步阻值",
            "html": "電源電壓 <span class=\"math\">9 V</span> 均分為三份：<span class=\"math\"><i>V</i><sub>E</sub> = <i>V</i><sub>CE</sub> = <i>V</i><sub>RC</sub> = 3 V</span>。先由理想 <span class=\"math\"><i>β</i> = ∞</span>（<span class=\"math\"><i>I</i><sub>E</sub> ≈ <i>I</i><sub>C</sub> = 0.5 mA</span>）估計：<span class=\"math-block\"><i>R</i><sub>E</sub> = <i>R</i><sub>C</sub> = <span class=\"frac\"><span>3 V</span><span>0.5 mA</span></span> = 6 kΩ</span>分壓器電流取 <span class=\"math\"><i>I</i><sub>R1</sub> ≈ <i>I</i><sub>C</sub>/10 = 0.05 mA</span>，則 <span class=\"math\"><i>R</i><sub>1</sub> + <i>R</i><sub>2</sub> = 9 / 0.05 = 180 kΩ</span>。又 <span class=\"math\"><i>V</i><sub>B</sub> = <i>V</i><sub>E</sub> + <i>V</i><sub>BE</sub> = 3 + 0.7 = 3.7 V</span>，故理想值為：<span class=\"math-block\"><i>R</i><sub>2</sub> = <span class=\"frac\"><span>3.7</span><span>0.05</span></span> = 74 kΩ，<i>R</i><sub>1</sub> = 180 − 74 = 106 kΩ</span>"
          },
          {
            "title": "步驟 2：選用 5% 標準電阻並補償有限 β = 80",
            "html": "從 <span class=\"math\">5%</span> 電阻系列選用 <span class=\"math\"><i>R</i><sub>E</sub> = 6.2 kΩ</span>、<span class=\"math\"><i>R</i><sub>C</sub> = 6.2 kΩ</span>，並選使 <span class=\"math\"><i>V</i><sub>BB</sub></span> 略高於 <span class=\"math\">3.7 V</span>（補償基極電流壓降）的 <span class=\"math\"><i>R</i><sub>1</sub> = 91 kΩ</span>、<span class=\"math\"><i>R</i><sub>2</sub> = 75 kΩ</span>。驗算如下：<span class=\"math-block\"><i>V</i><sub>BB</sub> = 9 × <span class=\"frac\"><span>75</span><span>91 + 75</span></span> = 4.066 V，<i>R</i><sub>B</sub> = 91 ∥ 75 = 41.11 kΩ</span>代入射極電流公式（<span class=\"math\"><i>β</i> = 80</span>）：<span class=\"math-block\"><i>I</i><sub>E</sub> = <span class=\"frac\"><span>4.066 − 0.7</span><span>6.2 + <span class=\"frac\"><span>41.11</span><span>81</span></span></span></span> = 0.502 mA</span>進而得 <span class=\"math\"><i>I</i><sub>C</sub> = (80/81) × 0.502 = 0.496 mA</span>（極接近 <span class=\"math\">0.5 mA</span>），<span class=\"math\"><i>V</i><sub>E</sub> = 0.502 × 6.2 = 3.11 V</span>、<span class=\"math\"><i>V</i><sub>B</sub> = 3.11 + 0.7 = 3.81 V</span>、<span class=\"math\"><i>V</i><sub>C</sub> = 9 − 0.496 × 6.2 = 5.93 V</span>。"
          },
          {
            "title": "步驟 3：對照官方解答手冊版本（I_C = 0.6 mA, β = 90）",
            "html": "註：官方解答手冊在 8 版印刷中仍沿用前版規格 <span class=\"math\"><i>I</i><sub>C</sub> = 0.6 mA</span>、<span class=\"math\"><i>β</i> = 90</span>（<span class=\"math\"><i>I</i><sub>R1</sub> = 0.06 mA</span>），算得理想值 <span class=\"math\"><i>R</i><sub>C</sub> = <i>R</i><sub>E</sub> = 5 kΩ</span>、<span class=\"math\"><i>R</i><sub>2</sub> = 61.7 kΩ</span>、<span class=\"math\"><i>R</i><sub>1</sub> = 88.3 kΩ</span>；選用 <span class=\"math\">5%</span> 電阻 <span class=\"math\"><i>R</i><sub>E</sub> = <i>R</i><sub>C</sub> = 5.1 kΩ</span>、<span class=\"math\"><i>R</i><sub>1</sub> = 82 kΩ</span>、<span class=\"math\"><i>R</i><sub>2</sub> = 62 kΩ</span>，得 <span class=\"math\"><i>V</i><sub>BB</sub> = 3.875 V</span>、<span class=\"math\"><i>R</i><sub>B</sub> = 35.3 kΩ</span>、<span class=\"math\"><i>I</i><sub>E</sub> = 0.58 mA</span>、<span class=\"math\"><i>I</i><sub>C</sub> = 0.57 mA</span>、<span class=\"math\"><i>V</i><sub>B</sub> = 3.88 V</span>、<span class=\"math\"><i>V</i><sub>C</sub> = 6.1 V</span>。兩種規格推導步驟完全一致，作答時依題面條件（<span class=\"math\">0.5 mA, <i>β</i> = 80</span>）為主即可。"
          }
        ],
        "pitfalls": [
          "因 <span class=\"math\"><i>I</i><sub>B</sub></span> 流經戴維寧等效電阻 <span class=\"math\"><i>R</i><sub>B</sub></span> 會造成壓降，挑選 <span class=\"math\"><i>R</i><sub>1</sub>, <i>R</i><sub>2</sub></span> 時應讓 <span class=\"math\"><i>V</i><sub>BB</sub></span> 比理想 <span class=\"math\"><i>V</i><sub>B</sub></span> 略高約 <span class=\"math\">0.2∼0.35 V</span>。",
          "第八版題目為 <span class=\"math\"><i>I</i><sub>C</sub> = 0.5 mA, <i>β</i> = 80</span>，但解答手冊圖檔仍顯示舊版 <span class=\"math\">0.6 mA, <i>β</i> = 90</span>，檢核時務必分辨清楚。"
        ],
        "finalAnswer": "依題面 (I_C = 0.5 mA, β = 80)：R_E = R_C = 6.2 kΩ, R_1 = 91 kΩ, R_2 = 75 kΩ，得 I_E = 0.502 mA, I_C = 0.496 mA, V_B = 3.81 V, V_C = 5.93 V（解答手冊舊版規格 I_C = 0.6 mA, β = 90 則為 R_E = R_C = 5.1 kΩ, R_1 = 82 kΩ, R_2 = 62 kΩ, I_E = 0.58 mA, I_C = 0.57 mA, V_B = 3.88 V, V_C = 6.1 V）"
      }
    },
    {
      "id": "p6.111",
      "kind": "problem",
      "number": "6.111",
      "section": "6.4",
      "ready": true,
      "essential": false,
      "design": true,
      "difficulty": 1,
      "devices": [
        "BJT"
      ],
      "topics": [
        "偏壓穩定度設計",
        "射極電阻與分壓器比值",
        "β 變動範圍分析"
      ],
      "keywords": "BJT bias stability RB/RE ratio ±5% beta 50 150 VCC 5V p6.111 偏壓穩定度",
      "enProblem": "You are required to design the bias circuit of Fig. 6.54(a) for a BJT whose nominal <span class='math'>β = 100</span>.<div class='en-subparts'><div><b>(a)</b> Find the largest ratio <span class='math'><span class='frac'><span><i>R</i><sub>2</sub></span><span><i>R</i><sub>E</sub></span></span></span> that will guarantee <span class='math'><i>I</i><sub>E</sub></span> remains within ±5% of its nominal value for <span class='math'>β</span> as low as 50 and as high as 150.</div><div><b>(b)</b> If the resistance ratio found in (a) is used, find an expression for the voltage <span class='math'><i>V</i><sub>BB</sub> = <span class='frac'><span><i>V</i><sub>CC</sub><i>R</i><sub>2</sub></span><span><i>R</i><sub>1</sub> + <i>R</i><sub>2</sub></span></span></span> that will result in a voltage drop of <span class='math'><span class='frac'><span><i>V</i><sub>CC</sub></span><span>3</span></span></span> across <span class='math'><i>R</i><sub>E</sub></span>.</div><div><b>(c)</b> For <span class='math'><i>V</i><sub>CC</sub> = 5 V</span>, find the required values of <span class='math'><i>R</i><sub>1</sub></span>, <span class='math'><i>R</i><sub>2</sub></span>, and <span class='math'><i>R</i><sub>E</sub></span> to obtain <span class='math'><i>I</i><sub>E</sub> = 0.5 mA</span> and to satisfy the requirement for stability of <span class='math'><i>I</i><sub>E</sub></span> in (a).</div><div><b>(d)</b> Find <span class='math'><i>R</i><sub>C</sub></span> so that <span class='math'><i>V</i><sub>CE</sub> = 1.0 V</span> for <span class='math'>β</span> equal to its nominal value. Check your design by evaluating the resulting range of <span class='math'><i>I</i><sub>E</sub></span>.</div></div>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_54.webp",
          "caption": "參考課本原圖 Figure 6.54"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_111_prob.webp",
          "caption": "課本原題 Problem 6.111"
        },
        {
          "src": "./assets/electronics-ch6/p6_111_prob_2.webp",
          "caption": "課本原題 Problem 6.111（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_111_prob.webp",
          "caption": "課本原題 Problem 6.111"
        },
        {
          "src": "./assets/electronics-ch6/p6_111_prob_2.webp",
          "caption": "課本原題 Problem 6.111（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_54.webp",
          "caption": "參考課本原圖 Figure 6.54"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_111_sol.webp",
          "caption": "官方解答手冊 6.111"
        },
        {
          "src": "./assets/electronics-ch6/p6_111_sol_2.webp",
          "caption": "官方解答手冊 6.111（續 2）"
        }
      ],
      "zhTranslation": "請為標稱 <span class=\"math\"><i>β</i> = 100</span> 的 BJT 設計圖 6.54(a) 的偏壓電路：<br>(a) 求可保證在 <span class=\"math\"><i>β</i></span> 低至 <span class=\"math\">50</span> 且高至 <span class=\"math\">150</span> 時，<span class=\"math\"><i>I</i><sub>E</sub></span> 仍維持在標稱值 <span class=\"math\">±5%</span> 範圍內的最大比值 <span class=\"math\">(<i>R</i><sub>B</sub>/<i>R</i><sub>E</sub>)</span>。<br>(b) 若採用 (a) 所求得的電阻比值，推導可使 <span class=\"math\"><i>R</i><sub>E</sub></span> 上產生 <span class=\"math\"><i>V</i><sub>CC</sub>/3</span> 壓降的電壓 <span class=\"math\"><i>V</i><sub>BB</sub> ≡ <i>V</i><sub>CC</sub><i>R</i><sub>2</sub>/(<i>R</i><sub>1</sub> + <i>R</i><sub>2</sub>)</span> 表達式。<br>(c) 當 <span class=\"math\"><i>V</i><sub>CC</sub> = 5 V</span> 時，求使 <span class=\"math\"><i>I</i><sub>E</sub> = 0.5 mA</span> 並滿足 (a) 穩定度要求所需的 <span class=\"math\"><i>R</i><sub>1</sub></span>、<span class=\"math\"><i>R</i><sub>2</sub></span> 與 <span class=\"math\"><i>R</i><sub>E</sub></span> 值。<br>(d) 求使標稱 <span class=\"math\"><i>β</i></span> 下 <span class=\"math\"><i>V</i><sub>CE</sub> = 1.0 V</span> 的 <span class=\"math\"><i>R</i><sub>C</sub></span> 值，並藉由計算所得的 <span class=\"math\"><i>I</i><sub>E</sub></span> 範圍來驗證你的設計。",
      "zhHint": "先寫出 <span class=\"math\"><i>I</i><sub>E</sub> = (<i>V</i><sub>BB</sub> − <i>V</i><sub>BE</sub>) / [<i>R</i><sub>E</sub> + <i>R</i><sub>B</sub>/(<i>β</i> + 1)]</span>；由於 <span class=\"math\"><i>β</i></span> 下降造成的電流跌幅比 <span class=\"math\"><i>β</i></span> 上升造成的漲幅大，故由 <span class=\"math\"><i>I</i><sub>E</sub>|<sub><i>β</i>=50</sub> = 0.95 <i>I</i><sub>E</sub>|<sub><i>β</i>=100</sub></span> 決定最大 <span class=\"math\"><i>R</i><sub>B</sub>/<i>R</i><sub>E</sub></span>，再由 <span class=\"math\"><i>V</i><sub>BB</sub></span> 與 <span class=\"math\"><i>R</i><sub>B</sub></span> 聯立解出 <span class=\"math\"><i>R</i><sub>1</sub>, <i>R</i><sub>2</sub></span>。",
      "zhGuide": {
        "concept": "在四電阻偏壓電路中，射極電流受 <span class=\"math\"><i>β</i></span> 影響的敏感度完全取決於 <span class=\"math\">(<i>R</i><sub>B</sub>/<i>R</i><sub>E</sub>)/(<i>β</i> + 1)</span> 這一項；只要限制 <span class=\"math\"><i>R</i><sub>B</sub>/<i>R</i><sub>E</sub></span> 的上限，即可保證 <span class=\"math\"><i>I</i><sub>E</sub></span> 的變動落在指定百分比內。",
        "steps": [
          {
            "title": "步驟 1：求解 (a) 最大容許比值 R_B / R_E",
            "html": "射極電流公式為 <span class=\"math\"><i>I</i><sub>E</sub> = (<i>V</i><sub>BB</sub> − <i>V</i><sub>BE</sub>) / [<i>R</i><sub>E</sub> + <i>R</i><sub>B</sub>/(<i>β</i> + 1)]</span>。將 <span class=\"math\"><i>β</i> = 100</span>（標稱）、<span class=\"math\">150</span>（高）、<span class=\"math\">50</span>（低）代入，先限制下限 <span class=\"math\"><i>I</i><sub>E</sub>|<sub>low</sub> = 0.95 <i>I</i><sub>E</sub>|<sub>nominal</sub></span>：<span class=\"math-block\">0.95 = <span class=\"frac\"><span>1 + <span class=\"frac\"><span><i>R</i><sub>B</sub>/<i>R</i><sub>E</sub></span><span>101</span></span></span><span>1 + <span class=\"frac\"><span><i>R</i><sub>B</sub>/<i>R</i><sub>E</sub></span><span>51</span></span></span></span> ⇒ <span class=\"frac\"><span><i>R</i><sub>B</sub></span><span><i>R</i><sub>E</sub></span></span> = 5.73</span>檢驗 <span class=\"math\"><i>β</i> = 150</span>：<span class=\"math\"><i>I</i><sub>E</sub>|<sub>high</sub> = 1.02 <i>I</i><sub>E</sub>|<sub>nominal</sub></span>（僅高出 <span class=\"math\">2%</span>，在 <span class=\"math\">±5%</span> 內）。故最大容許比值為 <span class=\"math\"><i>R</i><sub>B</sub>/<i>R</i><sub>E</sub> = 5.73</span>。"
          },
          {
            "title": "步驟 2：求解 (b) V_BB 的表達式",
            "html": "令標稱值（<span class=\"math\"><i>β</i> = 100</span>）時 <span class=\"math\"><i>I</i><sub>E</sub><i>R</i><sub>E</sub> = <i>V</i><sub>CC</sub>/3</span>：<span class=\"math-block\"><span class=\"frac\"><span><i>V</i><sub>CC</sub></span><span>3</span></span> = <span class=\"frac\"><span><i>V</i><sub>BB</sub> − <i>V</i><sub>BE</sub></span><span>1 + <span class=\"frac\"><span>5.73</span><span>101</span></span></span></span> ⇒ <i>V</i><sub>BB</sub> = <i>V</i><sub>BE</sub> + 0.352<i>V</i><sub>CC</sub></span>"
          },
          {
            "title": "步驟 3：求解 (c) R_E、R_1 與 R_2（V_CC = 5 V, I_E = 0.5 mA）",
            "html": "代入 <span class=\"math\"><i>V</i><sub>CC</sub> = 5 V</span> 與 <span class=\"math\"><i>V</i><sub>BE</sub> = 0.7 V</span>：<span class=\"math-block\"><i>V</i><sub>BB</sub> = 0.7 + 0.352 × 5 = 2.46 V</span><span class=\"math-block\"><i>R</i><sub>E</sub> = <span class=\"frac\"><span><i>V</i><sub>CC</sub>/3</span><span><i>I</i><sub>E</sub></span></span> = <span class=\"frac\"><span>5/3</span><span>0.5</span></span> = 3.33 kΩ，<i>R</i><sub>B</sub> = 5.73 × <i>R</i><sub>E</sub> = 19.08 kΩ</span>由 <span class=\"math\"><i>V</i><sub>BB</sub> = <i>V</i><sub>CC</sub><i>R</i><sub>2</sub>/(<i>R</i><sub>1</sub> + <i>R</i><sub>2</sub>)</span> 及 <span class=\"math\"><i>R</i><sub>B</sub> = <i>R</i><sub>1</sub><i>R</i><sub>2</sub>/(<i>R</i><sub>1</sub> + <i>R</i><sub>2</sub>)</span> 可得 <span class=\"math\"><i>V</i><sub>BB</sub><i>R</i><sub>1</sub> = <i>V</i><sub>CC</sub><i>R</i><sub>B</sub></span>：<span class=\"math-block\">2.46<i>R</i><sub>1</sub> = 5 × 19.08 ⇒ <i>R</i><sub>1</sub> = 38.8 kΩ</span><span class=\"math-block\"><i>R</i><sub>2</sub> = <span class=\"frac\"><span>1</span><span><span class=\"frac\"><span>1</span><span><i>R</i><sub>B</sub></span></span> − <span class=\"frac\"><span>1</span><span><i>R</i><sub>1</sub></span></span></span></span> = 37.5 kΩ</span>"
          },
          {
            "title": "步驟 4：求解 (d) R_C 並驗算 I_E 範圍",
            "html": "官方解答手冊寫作 <span class=\"math\"><i>V</i><sub>CE</sub> = <i>V</i><sub>CC</sub> − <i>R</i><sub>C</sub><i>I</i><sub>C</sub></span>，代入 <span class=\"math\">1 = 5 − <i>R</i><sub>C</sub> × 0.99 × 0.5</span> 得 <span class=\"math\"><i>R</i><sub>C</sub> = 8.1 kΩ</span>。（註：嚴格來說應計入射極壓降 <span class=\"math\"><i>V</i><sub>E</sub> = <i>V</i><sub>CC</sub>/3 = 1.67 V</span>，即 <span class=\"math\"><i>V</i><sub>CE</sub> = 5 − <i>I</i><sub>C</sub><i>R</i><sub>C</sub> − 1.67 = 1.0 V</span>，此時 <span class=\"math\"><i>R</i><sub>C</sub> = 4.71 kΩ</span>。）<br>驗算設計：<span class=\"math\"><i>V</i><sub>BB</sub> = 5 × 37.5/(37.5+38.8) = 2.46 V</span>，<span class=\"math\"><i>R</i><sub>B</sub> = 37.5 ∥ 38.8 = 19.07 kΩ</span>，得：<span class=\"math-block\"><i>I</i><sub>E</sub>|<sub>nominal</sub> = 0.5 mA，<i>I</i><sub>E</sub>|<sub>low</sub> = 0.475 mA（−5%），<i>I</i><sub>E</sub>|<sub>high</sub> = 0.509 mA（+1.8%）</span>確實在 <span class=\"math\">±5%</span> 範圍內。"
          }
        ],
        "pitfalls": [
          "特別注意官方解答手冊在 (d) 小題漏寫了射極壓降 <span class=\"math\">−<i>V</i><sub>E</sub> = −1.67 V</span>，因而算出 <span class=\"math\"><i>R</i><sub>C</sub> = 8.1 kΩ</span>；考試時務必寫出完整迴路 <span class=\"math\"><i>V</i><sub>CC</sub> − <i>I</i><sub>C</sub><i>R</i><sub>C</sub> − <i>V</i><sub>CE</sub> − <i>V</i><sub>E</sub> = 0</span>（得 <span class=\"math\"><i>R</i><sub>C</sub> ≈ 4.71 kΩ</span>）。",
          "由於 <span class=\"math\">1/(<i>β</i> + 1)</span> 是非線性倒數，下限 <span class=\"math\"><i>β</i> = 50</span> 比上限 <span class=\"math\"><i>β</i> = 150</span> 更吃緊。"
        ],
        "finalAnswer": "(a) R_B/R_E = 5.73；(b) V_BB = V_BE + 0.352 V_CC；(c) R_E = 3.33 kΩ, R_1 = 38.8 kΩ, R_2 = 37.5 kΩ；(d) 官方手冊給 R_C = 8.1 kΩ（計入 V_E = 1.67 V 則為 4.71 kΩ）；I_E 範圍 0.475 mA 至 0.509 mA"
      }
    },
    {
      "id": "p6.112",
      "kind": "problem",
      "number": "6.112",
      "section": "6.4",
      "ready": true,
      "essential": false,
      "design": true,
      "difficulty": 1,
      "devices": [
        "BJT"
      ],
      "topics": [
        "雙電源射極偏壓設計",
        "集極最大訊號擺幅",
        "溫度對偏壓電流之影響"
      ],
      "keywords": "BJT dual supply ±3V RB=0 swing temperature drift -2mV/C beta 50 150 p6.112 雙電源偏壓 溫度漂移",
      "enProblem": "Utilizing ±3-V power supplies, it is required to design a version of the circuit in Fig. 6.55 in which the signal will be coupled to the emitter and <span class='math'><i>R</i><sub>B</sub></span> can be set to zero. Find values for <span class='math'><i>R</i><sub>E</sub></span> and <span class='math'><i>R</i><sub>C</sub></span> so that a dc emitter current of 0.4 mA is obtained and so that the gain is maximized while allowing ±1 V of signal swing at the collector. If temperature increases from the nominal value of 25°C to 125°C, estimate the percentage change in collector bias current. In addition to the −2 mV/°C change in <span class='math'><i>V</i><sub>BE</sub></span>, assume that transistor <span class='math'>β</span> changes over this temperature range from 50 to 150.",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_55.webp",
          "caption": "參考課本原圖 Figure 6.55"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_112_prob.webp",
          "caption": "課本原題 Problem 6.112"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_112_prob.webp",
          "caption": "課本原題 Problem 6.112"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_55.webp",
          "caption": "參考課本原圖 Figure 6.55"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_112_sol.webp",
          "caption": "官方解答手冊 6.112"
        },
        {
          "src": "./assets/electronics-ch6/p6_112_sol_2.webp",
          "caption": "官方解答手冊 6.112（續 2）"
        }
      ],
      "zhTranslation": "利用 <span class=\"math\">±3 V</span> 電源，將圖 6.55 電路改設計為訊號從射極耦合輸入的組態，因此可將 <span class=\"math\"><i>R</i><sub>B</sub></span> 設為零。求 <span class=\"math\"><i>R</i><sub>E</sub></span> 與 <span class=\"math\"><i>R</i><sub>C</sub></span> 值，使直流射極電流為 <span class=\"math\">0.4 mA</span>，且在集極容許 <span class=\"math\">±1 V</span> 訊號擺幅的條件下使增益最大化。若溫度從標稱的 <span class=\"math\">25°C</span> 上升至 <span class=\"math\">125°C</span>，估計集極偏壓電流的百分比變化；除 <span class=\"math\"><i>V</i><sub>BE</sub></span> 隨溫度以 <span class=\"math\">−2 mV/°C</span> 變化外，並假設電晶體的 <span class=\"math\"><i>β</i></span> 在此溫度範圍內從 <span class=\"math\">50</span> 變為 <span class=\"math\">150</span>。",
      "zhHint": "因 <span class=\"math\"><i>R</i><sub>B</sub> = 0</span>，<span class=\"math\"><i>V</i><sub>B</sub> = 0 V</span> 且 <span class=\"math\"><i>V</i><sub>E</sub> = −0.7 V</span>，可先求出 <span class=\"math\"><i>R</i><sub>E</sub></span>；為使增益（正比於 <span class=\"math\"><i>R</i><sub>C</sub></span>）最大，令集極負峰值剛好觸及飽和邊界 <span class=\"math\"><i>V</i><sub>E</sub> + <i>V</i><sub>CEsat</sub></span>（取 <span class=\"math\">0.3 V</span>）。最後分別計算 <span class=\"math\">Δ<i>V</i><sub>BE</sub></span> 引起的 <span class=\"math\"><i>I</i><sub>E</sub></span> 增加與 <span class=\"math\"><i>β</i></span> 升高引起的 <span class=\"math\"><i>α</i></span> 增加。",
      "zhGuide": {
        "concept": "當雙電源 BJT 電路之基極直接接地（<span class=\"math\"><i>R</i><sub>B</sub> = 0</span>）時，工作點電流幾乎不受 <span class=\"math\"><i>β</i></span> 影響；最大交流增益對應於選擇盡可能大的 <span class=\"math\"><i>R</i><sub>C</sub></span>，使靜態 <span class=\"math\"><i>V</i><sub>C</sub></span> 剛好比飽和邊界高出所需負擺幅。",
        "steps": [
          {
            "title": "步驟 1：求射極電阻 R_E",
            "html": "因基極接地（<span class=\"math\"><i>R</i><sub>B</sub> = 0</span>），<span class=\"math\"><i>V</i><sub>B</sub> = 0 V</span>，射極電壓 <span class=\"math\"><i>V</i><sub>E</sub> = −0.7 V</span>。故：<span class=\"math-block\"><i>R</i><sub>E</sub> = <span class=\"frac\"><span>−0.7 − (−3)</span><span>0.4</span></span> = 5.75 kΩ</span>"
          },
          {
            "title": "步驟 2：求最大化增益所需的 R_C",
            "html": "共基極放大器增益正比於 <span class=\"math\"><i>R</i><sub>C</sub></span>，為使 <span class=\"math\"><i>R</i><sub>C</sub></span> 最大化同時容許集極 <span class=\"math\">±1 V</span> 訊號擺幅，應選取可使最低瞬時集極電壓剛好不飽和的最小直流 <span class=\"math\"><i>V</i><sub>C</sub></span>：<span class=\"math-block\"><i>V</i><sub>C</sub> − 1 = <i>V</i><sub>E</sub> + <i>V</i><sub>CEsat</sub> = −0.7 + 0.3 = −0.4 V ⇒ <i>V</i><sub>C</sub> = 0.6 V</span>在標稱 <span class=\"math\">25°C</span>（<span class=\"math\"><i>β</i> = 50</span>）下，<span class=\"math\"><i>I</i><sub>C</sub> = (50/51) × 0.4 ≈ 0.39 mA</span>，故：<span class=\"math-block\"><i>R</i><sub>C</sub> = <span class=\"frac\"><span><i>V</i><sub>CC</sub> − <i>V</i><sub>C</sub></span><span><i>I</i><sub>C</sub></span></span> = <span class=\"frac\"><span>3 − 0.6</span><span>0.39</span></span> = 6.2 kΩ</span>"
          },
          {
            "title": "步驟 3：估算 25°C 至 125°C 的 I_C 百分比變化",
            "html": "溫度上升 <span class=\"math\">Δ<i>T</i> = 125 − 25 = 100°C</span> 時，<span class=\"math\"><i>V</i><sub>BE</sub></span> 下降 <span class=\"math\">2 mV/°C × 100 = 200 mV = 0.2 V</span>（即 <span class=\"math\"><i>V</i><sub>E</sub></span> 上升 <span class=\"math\">0.2 V</span> 至 <span class=\"math\">−0.5 V</span>）。因此 <span class=\"math\"><i>I</i><sub>E</sub></span> 增加：<span class=\"math-block\">Δ<i>I</i><sub>E</sub> = <span class=\"frac\"><span>0.2 V</span><span><i>R</i><sub>E</sub></span></span> = <span class=\"frac\"><span>0.2</span><span>5.75</span></span> = 0.035 mA ⇒ <i>I</i><sub>E</sub>(125°C) = 0.4 + 0.035 = 0.435 mA</span>此時 <span class=\"math\"><i>β</i></span> 增加至 <span class=\"math\">150</span>，集極電流成為：<span class=\"math-block\"><i>I</i><sub>C</sub>(125°C) = <span class=\"frac\"><span>150</span><span>151</span></span> × 0.435 mA = 0.432 mA</span>相較於 <span class=\"math\">25°C</span> 的 <span class=\"math\">0.39 mA</span>，變化量 <span class=\"math\">Δ<i>I</i><sub>C</sub> = 0.432 − 0.39 = 0.042 mA</span>，百分比增加為：<span class=\"math-block\"><span class=\"frac\"><span>Δ<i>I</i><sub>C</sub></span><span><i>I</i><sub>C</sub></span></span> × 100% = <span class=\"frac\"><span>0.042</span><span>0.39</span></span> × 100% = 10.8%</span>"
          }
        ],
        "pitfalls": [
          "務必檢查 <span class=\"math\"><i>V</i><sub>C</sub></span> 是否滿足「上擺」空間：<span class=\"math\"><i>V</i><sub>CC</sub> − <i>V</i><sub>C</sub> = 3 − 0.6 = 2.4 V > 1 V</span>，因此只有負擺幅（進入飽和）構成限制。",
          "計算高溫電流變化時要同時考慮 <span class=\"math\"><i>V</i><sub>BE</sub></span> 下降導致的 <span class=\"math\"><i>I</i><sub>E</sub></span> 上升，以及 <span class=\"math\"><i>β</i></span> 升高導致 <span class=\"math\"><i>α</i> = <i>β</i>/(<i>β</i>+1)</span> 略增（由 <span class=\"math\">0.980</span> 增至 <span class=\"math\">0.993</span>）。"
        ],
        "finalAnswer": "R_E = 5.75 kΩ, R_C = 6.2 kΩ；溫度由 25°C 升至 125°C 時，I_C 增加 10.8%"
      }
    },
    {
      "id": "p6.113",
      "kind": "problem",
      "number": "6.113",
      "section": "6.4",
      "ready": true,
      "essential": false,
      "design": true,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "集極至基極回授偏壓",
        "BJT 偏壓設計與擺幅",
        "β 變動分析"
      ],
      "keywords": "BJT collector-to-base feedback bias design 5% resistors swing beta 50 150 p6.113 集極至基極回授",
      "enProblem": "Using a 3-V power supply, design a version of the circuit of Fig. 6.56 to provide a dc emitter current of 0.5 mA and to allow a ±1-V signal swing at the collector. The BJT has a nominal <span class='math'>β = 100</span>. Use standard 5% resistor values (see Appendix J). If the actual BJT used has <span class='math'>β = 50</span>, what emitter current is obtained? Also, what is the allowable signal swing at the collector? Repeat for <span class='math'>β = 150</span>.",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_56.webp",
          "caption": "參考課本原圖 Figure 6.56"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_113_prob.webp",
          "caption": "課本原題 Problem 6.113"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_113_prob.webp",
          "caption": "課本原題 Problem 6.113"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_56.webp",
          "caption": "參考課本原圖 Figure 6.56"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_113_sol.webp",
          "caption": "官方解答手冊 6.113"
        },
        {
          "src": "./assets/electronics-ch6/p6_113_sol_2.webp",
          "caption": "官方解答手冊 6.113（續 2）"
        }
      ],
      "zhTranslation": "利用 <span class=\"math\">3 V</span> 電源，設計圖 6.56 所示電路的應用版本，以提供 <span class=\"math\">0.5 mA</span> 的直流射極電流，並在集極容許 <span class=\"math\">±1 V</span> 的訊號擺幅。BJT 的標稱 <span class=\"math\"><i>β</i> = 100</span>，請選用 <span class=\"math\">5%</span> 標準電阻值（參見附錄 J）。若實際使用的 BJT 其 <span class=\"math\"><i>β</i> = 50</span>，所得的射極電流為何？集極容許的訊號擺幅又為何？針對 <span class=\"math\"><i>β</i> = 150</span> 重複上述計算。",
      "zhHint": "由集極需容許 <span class=\"math\">±1 V</span> 擺幅決定 <span class=\"math\"><i>V</i><sub>C</sub> = <i>V</i><sub>CEsat</sub> + 1 = 1.3 V</span>，進而算出 <span class=\"math\"><i>R</i><sub>C</sub> = (<i>V</i><sub>CC</sub> − <i>V</i><sub>C</sub>)/<i>I</i><sub>E</sub></span> 與 <span class=\"math\"><i>R</i><sub>B</sub> = (<i>V</i><sub>C</sub> − <i>V</i><sub>BE</sub>)/<i>I</i><sub>B</sub></span>；改換 <span class=\"math\"><i>β</i></span> 後，以 <span class=\"math\"><i>I</i><sub>E</sub> = (<i>V</i><sub>CC</sub> − <i>V</i><sub>BE</sub>) / [<i>R</i><sub>C</sub> + <i>R</i><sub>B</sub>/(<i>β</i> + 1)]</span> 求解。",
      "zhGuide": {
        "concept": "集極至基極回授電阻 <span class=\"math\"><i>R</i><sub>B</sub></span> 透過 <span class=\"math\"><i>V</i><sub>C</sub></span> 牽動 <span class=\"math\"><i>I</i><sub>B</sub></span> 提供負回授：當 <span class=\"math\"><i>β</i></span> 變大欲使電流上升時，<span class=\"math\"><i>V</i><sub>C</sub></span> 下降導致 <span class=\"math\"><i>I</i><sub>B</sub></span> 減小，進而抑制 <span class=\"math\"><i>I</i><sub>E</sub></span> 的漂移。",
        "steps": [
          {
            "title": "步驟 1：依標稱 β = 100 設計 R_C 與 R_B",
            "html": "為容許集極負向 <span class=\"math\">1 V</span> 擺幅而不飽和，取最小所需直流集極電壓：<span class=\"math-block\"><i>V</i><sub>C</sub> = <i>V</i><sub>CEsat</sub> + 1 V = 0.3 + 1 = 1.3 V</span>流經 <span class=\"math\"><i>R</i><sub>C</sub></span> 的電流為 <span class=\"math\"><i>I</i><sub>C</sub> + <i>I</i><sub>B</sub> = <i>I</i><sub>E</sub> = 0.5 mA</span>，故：<span class=\"math-block\"><i>R</i><sub>C</sub> = <span class=\"frac\"><span>3 − 1.3</span><span>0.5</span></span> = 3.4 kΩ</span>又 <span class=\"math\"><i>I</i><sub>B</sub> = <i>I</i><sub>E</sub> / (<i>β</i> + 1) = 0.5 / 101 ≈ 0.005 mA</span>，由 <span class=\"math\"><i>V</i><sub>C</sub> = <i>V</i><sub>BE</sub> + <i>I</i><sub>B</sub><i>R</i><sub>B</sub></span> 得：<span class=\"math-block\">1.3 = 0.7 + 0.005<i>R</i><sub>B</sub> ⇒ <i>R</i><sub>B</sub> = 120 kΩ</span>選用 <span class=\"math\">5%</span> 標準電阻：<span class=\"math\"><i>R</i><sub>C</sub> = 3.3 kΩ</span>、<span class=\"math\"><i>R</i><sub>B</sub> = 120 kΩ</span>。"
          },
          {
            "title": "步驟 2：計算實際 β = 50 時的 I_E 與擺幅",
            "html": "代入射極電流公式：<span class=\"math-block\"><i>I</i><sub>E</sub> = <span class=\"frac\"><span><i>V</i><sub>CC</sub> − <i>V</i><sub>BE</sub></span><span><i>R</i><sub>C</sub> + <span class=\"frac\"><span><i>R</i><sub>B</sub></span><span><i>β</i> + 1</span></span></span></span> = <span class=\"frac\"><span>3 − 0.7</span><span>3.3 + <span class=\"frac\"><span>120</span><span>51</span></span></span></span> = 0.41 mA</span>此時 <span class=\"math\"><i>V</i><sub>C</sub> = 3 − 0.41 × 3.3 = 1.65 V</span>。集極負向容許擺幅為：<span class=\"math-block\"><i>V</i><sub>C</sub> − <i>V</i><sub>CEsat</sub> = 1.65 − 0.3 = 1.35 V</span>而正向距離電源尚有 <span class=\"math\">3 − 1.65 = 1.35 V</span>，故等幅雙向擺幅可達 <span class=\"math\">±1.35 V</span>。"
          },
          {
            "title": "步驟 3：計算實際 β = 150 時的 I_E 與擺幅",
            "html": "同理代入 <span class=\"math\"><i>β</i> = 150</span>：<span class=\"math-block\"><i>I</i><sub>E</sub> = <span class=\"frac\"><span>3 − 0.7</span><span>3.3 + <span class=\"frac\"><span>120</span><span>151</span></span></span></span> = 0.56 mA</span>此時 <span class=\"math\"><i>V</i><sub>C</sub> = 3 − 0.56 × 3.3 = 1.15 V</span>。集極負向容許擺幅為：<span class=\"math-block\"><i>V</i><sub>C</sub> − <i>V</i><sub>CEsat</sub> = 1.15 − 0.3 = 0.85 V</span>（正向空間 <span class=\"math\">3 − 1.15 = 1.85 V > 0.85 V</span>），故對稱容許訊號擺幅為 <span class=\"math\">±0.85 V</span>。"
          }
        ],
        "pitfalls": [
          "流經 <span class=\"math\"><i>R</i><sub>C</sub></span> 的電流是 <span class=\"math\"><i>I</i><sub>C</sub> + <i>I</i><sub>B</sub> = <i>I</i><sub>E</sub></span>，不是只有 <span class=\"math\"><i>I</i><sub>C</sub></span>！",
          "對稱訊號擺幅需同時取「負擺幅上限 <span class=\"math\"><i>V</i><sub>C</sub> − <i>V</i><sub>CEsat</sub></span>」與「正擺幅上限 <span class=\"math\"><i>V</i><sub>CC</sub> − <i>V</i><sub>C</sub></span>」兩者中的較小值。"
        ],
        "finalAnswer": "5% 標準電阻：R_C = 3.3 kΩ, R_B = 120 kΩ；β = 50 時 I_E = 0.41 mA, 擺幅 ±1.35 V；β = 150 時 I_E = 0.56 mA, 擺幅 ±0.85 V"
      }
    },
    {
      "id": "p6.114",
      "kind": "problem",
      "number": "6.114",
      "section": "6.4",
      "ready": true,
      "essential": false,
      "design": true,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "電流源負載高增益級偏壓",
        "集極至基極回授",
        "直流工作點設計"
      ],
      "keywords": "BJT current source load feedback RB biasing IC 1mA VC 1.5V beta 100 p6.114 電流源負載",
      "enProblem": "A circuit that can provide a very large voltage gain for a high-resistance load is shown in Fig. P6.114. Find the values of <span class=\"math\"><i>I</i></span> and <span class=\"math\"><i>R</i><sub>B</sub></span> to bias the BJT at <span class=\"math\"><i>I</i><sub>C</sub> = 1 mA</span> and <span class=\"math\"><i>V</i><sub>C</sub> = 1.5 V</span>. Let <span class=\"math\">β = 100</span>.",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_114.webp",
          "caption": "原題電路圖 Figure P6.114"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_57.webp",
          "caption": "參考課本原圖 Figure 6.57"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_114_prob.webp",
          "caption": "課本原題 Problem 6.114"
        },
        {
          "src": "./assets/electronics-ch6/p6_114_prob_2.webp",
          "caption": "課本原題 Problem 6.114（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_114_prob_3.webp",
          "caption": "課本原題 Problem 6.114（續 3）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_114_prob.webp",
          "caption": "課本原題 Problem 6.114"
        },
        {
          "src": "./assets/electronics-ch6/p6_114_prob_2.webp",
          "caption": "課本原題 Problem 6.114（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_114_prob_3.webp",
          "caption": "課本原題 Problem 6.114（續 3）"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_114.webp",
          "caption": "原題電路圖 Figure P6.114"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_57.webp",
          "caption": "參考課本原圖 Figure 6.57"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_114_sol.webp",
          "caption": "官方解答手冊 6.114"
        }
      ],
      "zhTranslation": "圖 P6.114 所示為一個可對高電阻負載提供極大電壓增益的電路。試求使 BJT 偏壓於 <span class=\"math\"><i>I</i><sub>C</sub> = 1 mA</span> 與 <span class=\"math\"><i>V</i><sub>C</sub> = 1.5 V</span> 所需的電流源 <span class=\"math\"><i>I</i></span> 與電阻 <span class=\"math\"><i>R</i><sub>B</sub></span> 值。令 <span class=\"math\"><i>β</i> = 100</span>。",
      "zhHint": "在集極節點列 KCL：<span class=\"math\"><i>I</i> = <i>I</i><sub>C</sub> + <i>I</i><sub>B</sub></span>；再利用 <span class=\"math\"><i>V</i><sub>C</sub> = <i>V</i><sub>BE</sub> + <i>I</i><sub>B</sub><i>R</i><sub>B</sub></span> 求出 <span class=\"math\"><i>R</i><sub>B</sub></span>。",
      "zhGuide": {
        "concept": "以定電流源 <span class=\"math\"><i>I</i></span> 取代傳統集極電阻 <span class=\"math\"><i>R</i><sub>C</sub></span> 作為主動負載時，直流偏壓仍透過 <span class=\"math\"><i>R</i><sub>B</sub></span> 供應基極電流並決定集極直流電壓 <span class=\"math\"><i>V</i><sub>C</sub></span>。",
        "steps": [
          {
            "title": "步驟 1：由集極節點 KCL 求電流源 I",
            "html": "在集極節點，電流源供應的電流 <span class=\"math\"><i>I</i></span> 分成兩路流入電晶體集極與回授電阻 <span class=\"math\"><i>R</i><sub>B</sub></span>：<span class=\"math-block\"><i>I</i> = <i>I</i><sub>C</sub> + <i>I</i><sub>B</sub> = <i>I</i><sub>C</sub>(1 + <span class=\"frac\"><span>1</span><span><i>β</i></span></span>) = 1 × (1 + <span class=\"frac\"><span>1</span><span>100</span></span>) = 1.01 mA</span>"
          },
          {
            "title": "步驟 2：求回授電阻 R_B",
            "html": "已知 <span class=\"math\"><i>I</i><sub>B</sub> = <i>I</i><sub>C</sub> / <i>β</i> = 1 / 100 = 0.01 mA</span> 且 <span class=\"math\"><i>V</i><sub>BE</sub> = 0.7 V</span>，由集極至射極（地）路徑得：<span class=\"math-block\"><i>V</i><sub>C</sub> = 1.5 V = <i>I</i><sub>B</sub><i>R</i><sub>B</sub> + <i>V</i><sub>BE</sub> = 0.01 × <i>R</i><sub>B</sub> + 0.7</span>解得：<span class=\"math-block\"><i>R</i><sub>B</sub> = <span class=\"frac\"><span>1.5 − 0.7</span><span>0.01</span></span> = 80 kΩ</span>"
          }
        ],
        "pitfalls": [
          "電流源 <span class=\"math\"><i>I</i></span> 等於射極電流 <span class=\"math\"><i>I</i><sub>E</sub> = <i>I</i><sub>C</sub> + <i>I</i><sub>B</sub> = 1.01 mA</span>，切勿漏掉 <span class=\"math\"><i>I</i><sub>B</sub></span> 而誤寫為 <span class=\"math\">1 mA</span>（在電流源主動負載下，些微電流誤差會使 <span class=\"math\"><i>V</i><sub>C</sub></span> 劇烈飄移）。"
        ],
        "finalAnswer": "I = 1.01 mA, R_B = 80 kΩ"
      }
    },
    {
      "id": "p6.115",
      "kind": "problem",
      "number": "6.115",
      "section": "6.4",
      "ready": true,
      "essential": false,
      "design": true,
      "difficulty": 1,
      "devices": [
        "BJT"
      ],
      "topics": [
        "V_BE 無關電流源設計",
        "電流鏡與二極體接法 BJT",
        "電路分析與推導"
      ],
      "keywords": "BJT current source independent of VBE diode-connected Q1 Q2 Q3 p6.115 與VBE無關之電流源",
      "enProblem": "In the circuit in Fig. P6.115, assuming all transistors to be identical with <span class='math'>β</span> infinite, derive an expression for the output current <span class='math'><i>I</i><sub>O</sub></span>, and show that by selecting <span class='math'><i>R</i><sub>1</sub> = <i>R</i><sub>2</sub></span> and keeping the currents in all junctions equal, the current <span class='math'><i>I</i><sub>O</sub></span> will be <span class='math'><i>I</i><sub>O</sub> = <span class='frac'><span><i>V</i><sub>CC</sub></span><span>2<i>R</i><sub>E</sub></span></span></span>, which is independent of <span class='math'><i>V</i><sub>BE</sub></span>. What must the relationship of <span class='math'><i>R</i><sub>E</sub></span> to <span class='math'><i>R</i><sub>1</sub></span> and <span class='math'><i>R</i><sub>2</sub></span> be? For <span class='math'><i>V</i><sub>CC</sub> = 10 V</span> and <span class='math'><i>V</i><sub>BE</sub> = 0.7 V</span>, design the circuit to obtain an output current of 0.5 mA. What is the lowest voltage that can be applied to the collector of <span class='math'><i>Q</i><sub>3</sub></span>?",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_115.webp",
          "caption": "原題電路圖 Figure P6.115"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_56.webp",
          "caption": "參考課本原圖 Figure 6.56"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_115_prob.webp",
          "caption": "課本原題 Problem 6.115"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_115_prob.webp",
          "caption": "課本原題 Problem 6.115"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_115.webp",
          "caption": "原題電路圖 Figure P6.115"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_56.webp",
          "caption": "參考課本原圖 Figure 6.56"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_115_sol.webp",
          "caption": "官方解答手冊 6.115"
        },
        {
          "src": "./assets/electronics-ch6/p6_115_sol_2.webp",
          "caption": "官方解答手冊 6.115（續 2）"
        }
      ],
      "zhTranslation": "對於圖 P6.115 的電路，假設所有電晶體完全相同且 <span class=\"math\"><i>β</i> = ∞</span>，推導輸出電流 <span class=\"math\"><i>I</i><sub>O</sub></span> 的表達式，並證明藉由選取 <span class=\"math\"><i>R</i><sub>1</sub> = <i>R</i><sub>2</sub></span> 且使所有接面電流相等時，輸出電流 <span class=\"math\"><i>I</i><sub>O</sub></span> 將為 <span class=\"math\"><i>I</i><sub>O</sub> = <i>V</i><sub>CC</sub> / (2<i>R</i><sub>E</sub>)</span>，與 <span class=\"math\"><i>V</i><sub>BE</sub></span> 無關。<span class=\"math\"><i>R</i><sub>E</sub></span> 與 <span class=\"math\"><i>R</i><sub>1</sub></span>、<span class=\"math\"><i>R</i><sub>2</sub></span> 之間必須滿足何種關係？當 <span class=\"math\"><i>V</i><sub>CC</sub> = 10 V</span> 且 <span class=\"math\"><i>V</i><sub>BE</sub> = 0.7 V</span> 時，設計該電路以獲得 <span class=\"math\">0.5 mA</span> 的輸出電流。可施加於 <span class=\"math\"><i>Q</i><sub>3</sub></span> 集極的最低電壓為何？",
      "zhHint": "因 <span class=\"math\"><i>β</i> = ∞</span>，各電晶體基極電流為零，左支路電流 <span class=\"math\"><i>I</i> = (<i>V</i><sub>CC</sub> − <i>V</i><sub>BE1</sub> − <i>V</i><sub>BE2</sub>)/(<i>R</i><sub>1</sub> + <i>R</i><sub>2</sub>)</span>；求出 <span class=\"math\"><i>V</i><sub>B</sub></span> 後減去 <span class=\"math\"><i>V</i><sub>BE3</sub></span> 即得 <span class=\"math\"><i>V</i><sub>E3</sub> = <i>I</i><sub>O</sub><i>R</i><sub>E</sub></span>。再令 <span class=\"math\"><i>I</i> = <i>I</i><sub>O</sub></span> 即可解出電阻關係。",
      "zhGuide": {
        "concept": "此電路利用兩個串聯的二極體接法電晶體 <span class=\"math\"><i>Q</i><sub>1</sub>, <i>Q</i><sub>2</sub></span> 與分壓電阻 <span class=\"math\"><i>R</i><sub>1</sub> = <i>R</i><sub>2</sub></span> 來產生 <span class=\"math\"><i>V</i><sub>B</sub> = <i>V</i><sub>CC</sub>/2 + <i>V</i><sub>BE</sub></span>，恰好抵消 <span class=\"math\"><i>Q</i><sub>3</sub></span> 的基-射極壓降，使輸出電流僅由 <span class=\"math\"><i>V</i><sub>CC</sub></span> 與 <span class=\"math\"><i>R</i><sub>E</sub></span> 決定而完全消除 <span class=\"math\"><i>V</i><sub>BE</sub></span> 溫度效應。",
        "steps": [
          {
            "title": "步驟 1：推導一般化的輸出電流 I_O 表達式",
            "html": "因 <span class=\"math\"><i>β</i> = ∞</span>，流入 <span class=\"math\"><i>Q</i><sub>3</sub></span> 基極與接點電流皆為零，左側支路電流 <span class=\"math\"><i>I</i></span> 為：<span class=\"math-block\"><i>I</i> = <span class=\"frac\"><span><i>V</i><sub>CC</sub> − <i>V</i><sub>BE1</sub> − <i>V</i><sub>BE2</sub></span><span><i>R</i><sub>1</sub> + <i>R</i><sub>2</sub></span></span></span><span class=\"math\"><i>Q</i><sub>1</sub></span> 集極（即 <span class=\"math\"><i>Q</i><sub>3</sub></span> 基極）電壓為 <span class=\"math\"><i>V</i><sub>B</sub> = <i>IR</i><sub>2</sub> + <i>V</i><sub>BE2</sub> + <i>V</i><sub>BE1</sub></span>，而 <span class=\"math\"><i>Q</i><sub>3</sub></span> 射極電壓為 <span class=\"math\"><i>V</i><sub>E3</sub> = <i>V</i><sub>B</sub> − <i>V</i><sub>BE3</sub></span>，故輸出電流為：<span class=\"math-block\"><i>I</i><sub>O</sub> = <span class=\"frac\"><span><i>V</i><sub>E3</sub></span><span><i>R</i><sub>E</sub></span></span> = <span class=\"frac\"><span>1</span><span><i>R</i><sub>E</sub></span></span>[(<i>V</i><sub>CC</sub> − <i>V</i><sub>BE1</sub> − <i>V</i><sub>BE2</sub>)<span class=\"frac\"><span><i>R</i><sub>2</sub></span><span><i>R</i><sub>1</sub> + <i>R</i><sub>2</sub></span></span> + <i>V</i><sub>BE1</sub> + <i>V</i><sub>BE2</sub> − <i>V</i><sub>BE3</sub>]</span>"
          },
          {
            "title": "步驟 2：證明 I_O = V_CC / (2R_E) 並求電阻關係",
            "html": "當 <span class=\"math\"><i>R</i><sub>1</sub> = <i>R</i><sub>2</sub></span> 且所有接面電流相等（即 <span class=\"math\"><i>I</i> = <i>I</i><sub>O</sub></span>）時，<span class=\"math\"><i>V</i><sub>BE1</sub> = <i>V</i><sub>BE2</sub> = <i>V</i><sub>BE3</sub> = <i>V</i><sub>BE</sub></span>，代入上式得：<span class=\"math-block\"><i>I</i><sub>O</sub> = <span class=\"frac\"><span>1</span><span><i>R</i><sub>E</sub></span></span>[(<i>V</i><sub>CC</sub> − 2<i>V</i><sub>BE</sub>) × <span class=\"frac\"><span>1</span><span>2</span></span> + <i>V</i><sub>BE</sub>] = <span class=\"frac\"><span><i>V</i><sub>CC</sub></span><span>2<i>R</i><sub>E</sub></span></span></span>由 <span class=\"math\"><i>I</i><sub>O</sub><i>R</i><sub>E</sub> = <i>V</i><sub>CC</sub>/2</span> 得 <span class=\"math\"><i>V</i><sub>B</sub> = <i>V</i><sub>CC</sub>/2 + <i>V</i><sub>BE</sub></span>，因此左支路電流亦為 <span class=\"math\"><i>I</i> = (<i>V</i><sub>B</sub> − 2<i>V</i><sub>BE</sub>)/<i>R</i><sub>2</sub> = (<i>V</i><sub>CC</sub>/2 − <i>V</i><sub>BE</sub>)/<i>R</i><sub>2</sub></span>。令 <span class=\"math\"><i>I</i> = <i>I</i><sub>O</sub></span>：<span class=\"math-block\"><span class=\"frac\"><span><i>V</i><sub>CC</sub></span><span>2<i>R</i><sub>E</sub></span></span> = <span class=\"frac\"><span><i>V</i><sub>CC</sub>/2 − <i>V</i><sub>BE</sub></span><span><i>R</i><sub>2</sub></span></span> ⇒ <i>R</i><sub>1</sub> = <i>R</i><sub>2</sub> = <i>R</i><sub>E</sub>(<span class=\"frac\"><span><i>V</i><sub>CC</sub> − 2<i>V</i><sub>BE</sub></span><span><i>V</i><sub>CC</sub></span></span>)</span>"
          },
          {
            "title": "步驟 3：元件數值設計與 Q_3 集極最低電壓",
            "html": "代入 <span class=\"math\"><i>V</i><sub>CC</sub> = 10 V</span>、<span class=\"math\"><i>V</i><sub>BE</sub> = 0.7 V</span> 與 <span class=\"math\"><i>I</i><sub>O</sub> = 0.5 mA</span>：<span class=\"math-block\">0.5 = <span class=\"frac\"><span>10</span><span>2<i>R</i><sub>E</sub></span></span> ⇒ <i>R</i><sub>E</sub> = 10 kΩ</span><span class=\"math-block\"><i>R</i><sub>1</sub> = <i>R</i><sub>2</sub> = 10 × (<span class=\"frac\"><span>10 − 1.4</span><span>10</span></span>) = 8.6 kΩ</span>關於題末所問（解答手冊漏列）：因 <span class=\"math\"><i>V</i><sub>E3</sub> = <i>I</i><sub>O</sub><i>R</i><sub>E</sub> = 5 V</span>（<span class=\"math\"><i>V</i><sub>B3</sub> = 5.7 V</span>），為使 <span class=\"math\"><i>Q</i><sub>3</sub></span> 保持線性工作不致飽和，其集極最低容許電壓為：<span class=\"math-block\"><i>V</i><sub>C3,min</sub> = <i>V</i><sub>E3</sub> + <i>V</i><sub>CEsat</sub> = 5 + 0.3 = 5.3 V</span>（若嚴格要求 <span class=\"math\"><i>V</i><sub>CB</sub> ≥ 0</span> 則為 <span class=\"math\"><i>V</i><sub>B3</sub> = 5.7 V</span>）。"
          }
        ],
        "pitfalls": [
          "解答手冊忘了回答題末「<span class=\"math\"><i>Q</i><sub>3</sub></span> 集極最低電壓為何」一問，考試時記得補上 <span class=\"math\"><i>V</i><sub>E3</sub> + <i>V</i><sub>CEsat</sub> = 5.3 V</span>（或 <span class=\"math\"><i>V</i><sub>CB</sub> ≥ 0</span> 之 <span class=\"math\">5.7 V</span>）。",
          "唯有當 <span class=\"math\"><i>I</i> = <i>I</i><sub>O</sub></span> 時三個電晶體的 <span class=\"math\"><i>V</i><sub>BE</sub></span> 才會完全相等而抵消，因此必須滿足 <span class=\"math\"><i>R</i><sub>1</sub> = <i>R</i><sub>2</sub> = <i>R</i><sub>E</sub>(<i>V</i><sub>CC</sub> − 2<i>V</i><sub>BE</sub>)/<i>V</i><sub>CC</sub></span>。"
        ],
        "finalAnswer": "I_O = V_CC/(2R_E)；R_1 = R_2 = R_E(V_CC − 2V_BE)/V_CC；設計值：R_E = 10 kΩ, R_1 = R_2 = 8.6 kΩ；Q_3 集極最低電壓為 5.3 V（取 V_CEsat = 0.3 V，若要求 V_CB ≥ 0 則為 5.7 V）"
      }
    },
    {
      "id": "p6.116",
      "kind": "problem",
      "number": "6.116",
      "section": "6.5",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "共源極(CS)放大器分析",
        "直流工作點與飽和限制",
        "源極退化電阻與線性擺幅"
      ],
      "keywords": "NMOS CS amplifier Fig 6.57 Rin Gv max input swing source degeneration Rs p6.116 共源極放大器",
      "enProblem": "The NMOS transistor in the CS amplifier shown in Fig. 6.57(a) has <span class='math'><i>V</i><sub>t</sub> = 0.75 V</span> and <span class='math'><i>V</i><sub>A</sub> = 50 V</span>. Also, <span class='math'><i>V</i><sub>DD</sub> = 5 V</span>, <span class='math'><i>R</i><sub>G1</sub> = 750 kΩ</span>, <span class='math'><i>R</i><sub>G2</sub> = 500 kΩ</span>, <span class='math'><i>R</i><sub>D</sub> = 10 kΩ</span>, <span class='math'><i>R</i><sub>S</sub> = 4 kΩ</span>, <span class='math'><i>R</i><sub>sig</sub> = 100 kΩ</span>, and <span class='math'><i>R</i><sub>L</sub> = 10 kΩ</span>.<div class='en-subparts'><div><b>(a)</b> Neglecting the Early effect, verify that the MOSFET is operating in saturation with <span class='math'><i>I</i><sub>D</sub> = 0.25 mA</span> and <span class='math'><i>V</i><sub>ov</sub> = 0.25 V</span>. What must the MOSFET’s <span class='math'><i>k</i><sub>n</sub></span> be? What is the voltage at the drain?</div><div><b>(b)</b> Find <span class='math'><i>R</i><sub>in</sub></span> and <span class='math'><i>G</i><sub>v</sub></span>.</div><div><b>(c)</b> If <span class='math'><i>v</i><sub>sig</sub></span> is a sinusoid with a peak amplitude <span class='math'><i>v̂</i><sub>sig</sub></span>, find the maximum allowable value of <span class='math'><i>v̂</i><sub>sig</sub></span> for which the transistor remains in saturation. What is the corresponding amplitude of the output voltage?</div><div><b>(d)</b> What is the value of resistance <span class='math'><i>R</i></span> that needs to be inserted in series with capacitor <span class='math'><i>C</i><sub>S</sub></span> in order to allow us to double the input signal <span class='math'><i>v̂</i><sub>sig</sub></span>? What output voltage now results?</div></div>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_57.webp",
          "caption": "參考課本原圖 Figure 6.57"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_116_prob.webp",
          "caption": "課本原題 Problem 6.116"
        },
        {
          "src": "./assets/electronics-ch6/p6_116_prob_2.webp",
          "caption": "課本原題 Problem 6.116（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_116_prob.webp",
          "caption": "課本原題 Problem 6.116"
        },
        {
          "src": "./assets/electronics-ch6/p6_116_prob_2.webp",
          "caption": "課本原題 Problem 6.116（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_57.webp",
          "caption": "參考課本原圖 Figure 6.57"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_116_sol.webp",
          "caption": "官方解答手冊 6.116"
        },
        {
          "src": "./assets/electronics-ch6/p6_116_sol_2.webp",
          "caption": "官方解答手冊 6.116（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_116_sol_3.webp",
          "caption": "官方解答手冊 6.116（續 3）"
        },
        {
          "src": "./assets/electronics-ch6/p6_116_sol_fig.webp",
          "caption": "官方解答附圖（Problem 6.116）"
        }
      ],
      "zhTranslation": "圖 6.57(a) 所示共源極（CS）放大器中的 NMOS 電晶體具有 <span class=\"math\"><i>V</i><sub>t</sub> = 0.75 V</span> 與 <span class=\"math\"><i>V</i><sub>A</sub> = 50 V</span>。其他參數為 <span class=\"math\"><i>V</i><sub>DD</sub> = 5 V</span>、<span class=\"math\"><i>R</i><sub>G1</sub> = 750 kΩ</span>、<span class=\"math\"><i>R</i><sub>G2</sub> = 500 kΩ</span>、<span class=\"math\"><i>R</i><sub>D</sub> = 10 kΩ</span>、<span class=\"math\"><i>R</i><sub>S</sub> = 4 kΩ</span>、<span class=\"math\"><i>R</i><sub>sig</sub> = 100 kΩ</span> 與 <span class=\"math\"><i>R</i><sub>L</sub> = 10 kΩ</span>。<br>(a) 忽略厄利效應，驗證 MOSFET 操作於飽和區且 <span class=\"math\"><i>I</i><sub>D</sub> = 0.25 mA</span>、<span class=\"math\"><i>V</i><sub>OV</sub> = 0.25 V</span>。MOSFET 的 <span class=\"math\"><i>k</i><sub>n</sub></span> 必須為多少？汲極的直流電壓為何？<br>(b) 求 <span class=\"math\"><i>R</i><sub>in</sub></span> 與總電壓增益 <span class=\"math\"><i>G</i><sub>v</sub></span>。<br>(c) 若 <span class=\"math\"><i>v</i><sub>sig</sub></span> 為峰值振幅 <span class=\"math\"><i>v̂</i><sub>sig</sub></span> 的正弦波，求能使電晶體維持在飽和區的最大容許 <span class=\"math\"><i>v̂</i><sub>sig</sub></span>，以及對應的輸出電壓振幅。<br>(d) 必須在與電容 <span class=\"math\"><i>C</i><sub>S</sub></span> 串聯處插入多大電阻 <span class=\"math\"><i>R</i></span>，才能使輸入訊號 <span class=\"math\"><i>v̂</i><sub>sig</sub></span> 加倍？此時輸出電壓振幅為何？",
      "zhHint": "(a) 由 <span class=\"math\"><i>V</i><sub>G</sub> = 2 V</span> 與 <span class=\"math\"><i>I</i><sub>D</sub> = 0.25 mA</span> 求 <span class=\"math\"><i>V</i><sub>S</sub></span>、<span class=\"math\"><i>V</i><sub>GS</sub></span> 及 <span class=\"math\"><i>V</i><sub>D</sub></span>；(b) <span class=\"math\"><i>G</i><sub>v</sub> = −[<i>R</i><sub>in</sub>/(<i>R</i><sub>in</sub> + <i>R</i><sub>sig</sub>)] <i>g</i><sub>m</sub>(<i>r</i><sub>o</sub> ∥ <i>R</i><sub>D</sub> ∥ <i>R</i><sub>L</sub>)</span>；(c) 負半週汲極電壓下降且閘極上升，令 <span class=\"math\"><i>v</i><sub>D,min</sub> = <i>v</i><sub>G,max</sub> − <i>V</i><sub>t</sub></span>；(d) 欲使 <span class=\"math\"><i>v̂</i><sub>gs</sub></span> 不變而 <span class=\"math\"><i>v̂</i><sub>sig</sub></span> 加倍，須有未旁路等效源極電阻 <span class=\"math\"><i>R</i><sub>s</sub> = 1/<i>g</i><sub>m</sub></span>。",
      "zhGuide": {
        "concept": "本題完整演練共源極放大器的四個核心步驟：直流偏壓驗證、小訊號 <span class=\"math\"><i>G</i><sub>v</sub></span> 計算、飽和邊界限制下的最大線性輸入擺幅，以及加入部分未旁路源極電阻（源極退化）以擴大輸入線性範圍。",
        "steps": [
          {
            "title": "步驟 1：求解 (a) 直流分析與 k_n",
            "html": "將所有電容視為直流開路，由分壓得閘極電壓：<span class=\"math-block\"><i>V</i><sub>G</sub> = 5 × <span class=\"frac\"><span>500</span><span>500 + 750</span></span> = +2 V</span>若 <span class=\"math\"><i>I</i><sub>D</sub> = 0.25 mA</span>，則 <span class=\"math\"><i>V</i><sub>S</sub> = 0.25 × 4 = +1 V</span>，<span class=\"math\"><i>V</i><sub>GS</sub> = 2 − 1 = 1 V</span>，<span class=\"math\"><i>V</i><sub>OV</sub> = 1 − 0.75 = 0.25 V</span>。汲極直流電壓為：<span class=\"math-block\"><i>V</i><sub>D</sub> = 5 − 0.25 × 10 = +2.5 V</span>因 <span class=\"math\"><i>V</i><sub>D</sub> = 2.5 V > <i>V</i><sub>S</sub> + <i>V</i><sub>OV</sub> = 1.25 V</span>（或 <span class=\"math\"><i>V</i><sub>G</sub> − <i>V</i><sub>t</sub> = 1.25 V</span>），確認操作於飽和區。由 <span class=\"math\"><i>I</i><sub>D</sub> = <span class=\"frac\"><span>1</span><span>2</span></span><i>k</i><sub>n</sub><i>V</i><sub>OV</sub><sup>2</sup></span> 得：<span class=\"math-block\">0.25 = <span class=\"frac\"><span>1</span><span>2</span></span><i>k</i><sub>n</sub> × 0.25<sup>2</sup> ⇒ <i>k</i><sub>n</sub> = 8 mA/V<sup>2</sup></span>"
          },
          {
            "title": "步驟 2：求解 (b) R_in 與 G_v",
            "html": "輸入電阻與小訊號參數為：<span class=\"math-block\"><i>R</i><sub>in</sub> = <i>R</i><sub>G1</sub> ∥ <i>R</i><sub>G2</sub> = 750 ∥ 500 = 300 kΩ</span><span class=\"math-block\"><i>g</i><sub>m</sub> = <span class=\"frac\"><span>2<i>I</i><sub>D</sub></span><span><i>V</i><sub>OV</sub></span></span> = <span class=\"frac\"><span>2 × 0.25</span><span>0.25</span></span> = 2 mA/V，<i>r</i><sub>o</sub> = <span class=\"frac\"><span><i>V</i><sub>A</sub></span><span><i>I</i><sub>D</sub></span></span> = <span class=\"frac\"><span>50</span><span>0.25</span></span> = 200 kΩ</span>總電壓增益為：<span class=\"math-block\"><i>G</i><sub>v</sub> = −<span class=\"frac\"><span><i>R</i><sub>in</sub></span><span><i>R</i><sub>in</sub> + <i>R</i><sub>sig</sub></span></span> <i>g</i><sub>m</sub>(<i>r</i><sub>o</sub> ∥ <i>R</i><sub>D</sub> ∥ <i>R</i><sub>L</sub>) = −<span class=\"frac\"><span>300</span><span>300 + 100</span></span> × 2 × (200 ∥ 10 ∥ 10) = −7.3 V/V</span>"
          },
          {
            "title": "步驟 3：求解 (c) 最大容許輸入振幅與輸出振幅",
            "html": "單級放大器內增益量值為 <span class=\"math\">|<i>A</i><sub>v</sub>| = <i>g</i><sub>m</sub>(<i>r</i><sub>o</sub> ∥ <i>R</i><sub>D</sub> ∥ <i>R</i><sub>L</sub>) = 9.8 V/V</span>。在輸入正峰值時，閘極升至 <span class=\"math\">2 + <i>v̂</i><sub>gs</sub></span>、汲極降至 <span class=\"math\">2.5 − |<i>A</i><sub>v</sub>|<i>v̂</i><sub>gs</sub></span>。為維持飽和區須滿足 <span class=\"math\"><i>v</i><sub>D,min</sub> ≥ <i>v</i><sub>G,max</sub> − <i>V</i><sub>t</sub></span>：<span class=\"math-block\">2.5 − 9.8<i>v̂</i><sub>gs</sub> ≥ 2 + <i>v̂</i><sub>gs</sub> − 0.75 ⇒ <i>v̂</i><sub>gs</sub> = <span class=\"frac\"><span>2.5 − 1.25</span><span>10.8</span></span> = 0.116 V</span>換算成輸入訊號源峰值：<span class=\"math-block\"><i>v̂</i><sub>sig</sub> = <i>v̂</i><sub>gs</sub>(<span class=\"frac\"><span>300 + 100</span><span>300</span></span>) = 0.154 V</span>對應的輸出電壓振幅為 <span class=\"math\"><i>v̂</i><sub>o</sub> = |<i>G</i><sub>v</sub>|<i>v̂</i><sub>sig</sub> = 7.3 × 0.154 = 1.13 V</span>。"
          },
          {
            "title": "步驟 4：求解 (d) 串聯電阻以加倍 v̂_sig",
            "html": "欲使 <span class=\"math\"><i>v̂</i><sub>sig</sub></span> 加倍（即 <span class=\"math\"><i>v̂</i><sub>g</sub></span> 加倍）而不離開飽和區，必須讓真正跨在閘-源極的 <span class=\"math\"><i>v̂</i><sub>gs</sub></span> 維持原值不變（即 <span class=\"math\"><i>v̂</i><sub>gs</sub> = <span class=\"frac\"><span>1</span><span>2</span></span><i>v̂</i><sub>g</sub></span>）。由分壓關係 <span class=\"math\"><i>v</i><sub>gs</sub> = <i>v</i><sub>g</sub> / (1 + <i>g</i><sub>m</sub><i>R</i><sub>s</sub>)</span> 可知，須使等效交流源極電阻 <span class=\"math\"><i>R</i><sub>s</sub> = 1/<i>g</i><sub>m</sub></span>：<span class=\"math-block\"><i>R</i><sub>s</sub> = <span class=\"frac\"><span>1</span><span>2 mA/V</span></span> = 500 Ω</span>因 <span class=\"math\"><i>v̂</i><sub>gs</sub></span> 不變，故輸出電壓振幅仍為 <span class=\"math\"><i>v̂</i><sub>o</sub> = 1.13 V</span>。（註：官方解答手冊直接以 <span class=\"math\"><i>R</i><sub>s</sub> = 500 Ω</span> 作答；若嚴格考慮串於 <span class=\"math\"><i>C</i><sub>S</sub></span> 的電阻 <span class=\"math\"><i>R</i></span> 在交流下與 <span class=\"math\"><i>R</i><sub>S</sub> = 4 kΩ</span> 並聯，則由 <span class=\"math\"><i>R</i> ∥ 4 kΩ = 500 Ω</span> 可得 <span class=\"math\"><i>R</i> = 571 Ω</span>。）"
          }
        ],
        "pitfalls": [
          "計算飽和區邊界時，務必使用 <span class=\"math\"><i>v</i><sub>D</sub> ≥ <i>v</i><sub>G</sub> − <i>V</i><sub>t</sub></span> 同時計入汲極下降與閘極上升（<span class=\"math\">10.8<i>v̂</i><sub>gs</sub></span>），切勿忘記閘極電壓也在上升。",
          "解答手冊在 (d) 小題寫 <span class=\"math\"><i>R</i><sub>s</sub> = 500 Ω</span>（此為等效交流源極電阻 <span class=\"math\"><i>R</i> ∥ <i>R</i><sub>S</sub></span>）；若題目精確指與 <span class=\"math\"><i>C</i><sub>S</sub></span> 串聯之電阻 <span class=\"math\"><i>R</i></span>，應由 <span class=\"math\"><i>R</i> ∥ 4 kΩ = 0.5 kΩ</span> 解得 <span class=\"math\">571 Ω</span>。"
        ],
        "finalAnswer": "(a) 確認飽和，k_n = 8 mA/V², V_D = +2.5 V；(b) R_in = 300 kΩ, G_v = −7.3 V/V；(c) v̂_sig = 0.154 V, v̂_o = 1.13 V；(d) 等效 R_s = 500 Ω（計入與 R_S = 4 kΩ 並聯則 R = 571 Ω），v̂_o = 1.13 V"
      }
    },
    {
      "id": "p6.117",
      "kind": "problem",
      "number": "6.117",
      "section": "6.5",
      "ready": true,
      "essential": true,
      "design": true,
      "difficulty": 1,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "三端通用MOSFET偏壓設計",
        "共源極/共汲極/共閘極組態切換",
        "小訊號增益與輸出入電阻"
      ],
      "keywords": "MOSFET universal amplifier CS CD CG Fig P6.117 gm ro source follower common gate p6.117 三組態放大器",
      "enProblem": "The MOSFET in the circuit of Fig. P6.117 has <span class='math'><i>V</i><sub>t</sub> = 0.8 V</span>, <span class='math'><i>k</i><sub>n</sub> = 5 mA/V<sup>2</sup></span>, and <span class='math'><i>V</i><sub>A</sub> = 40 V</span>.<div class='en-subparts'><div><b>(a)</b> Find the values of <span class='math'><i>R</i><sub>S</sub></span>, <span class='math'><i>R</i><sub>D</sub></span>, and <span class='math'><i>R</i><sub>G</sub></span> so that <span class='math'><i>I</i><sub>D</sub> = 0.4 mA</span>, the largest possible value for <span class='math'><i>R</i><sub>D</sub></span> is used while a maximum signal swing at the drain of ±0.8 V is possible, and the input resistance at the gate is 10 MΩ. Neglect the Early effect.</div><div><b>(b)</b> Find the values of <span class='math'><i>g</i><sub>m</sub></span> and <span class='math'><i>r</i><sub>o</sub></span> at the bias point.</div><div><b>(c)</b> If terminal Z is grounded, terminal X is connected to a signal source with a resistance of 1 MΩ, and terminal Y is connected to a load resistance of 10 kΩ, find the voltage gain from signal source to load.</div><div><b>(d)</b> If terminal Y is grounded, find the voltage gain from X to Z with Z open-circuited. What is the output resistance of the source follower?</div><div><b>(e)</b> If terminal X is grounded and terminal Z is connected to a current source delivering a signal current of 50 μA and having a resistance of 100 kΩ, find the voltage signal that can be measured at Y. For simplicity, neglect the effect of <span class='math'><i>r</i><sub>o</sub></span>.</div></div>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_117.webp",
          "caption": "原題電路圖 Figure P6.117"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_117_prob.webp",
          "caption": "課本原題 Problem 6.117"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_117_prob.webp",
          "caption": "課本原題 Problem 6.117"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_117.webp",
          "caption": "原題電路圖 Figure P6.117"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_117_sol.webp",
          "caption": "官方解答手冊 6.117"
        },
        {
          "src": "./assets/electronics-ch6/p6_117_sol_2.webp",
          "caption": "官方解答手冊 6.117（續 2）"
        }
      ],
      "zhTranslation": "圖 P6.117 電路中的 MOSFET 具有 <span class=\"math\"><i>V</i><sub>t</sub> = 0.8 V</span>、<span class=\"math\"><i>k</i><sub>n</sub> = 5 mA/V<sup>2</sup></span> 與 <span class=\"math\"><i>V</i><sub>A</sub> = 40 V</span>。<br>(a) 忽略厄利效應，求使 <span class=\"math\"><i>I</i><sub>D</sub> = 0.4 mA</span>、在汲極容許最大 <span class=\"math\">±0.8 V</span> 訊號擺幅下使用最大可能 <span class=\"math\"><i>R</i><sub>D</sub></span>，且閘極輸入電阻為 <span class=\"math\">10 MΩ</span> 所需的 <span class=\"math\"><i>R</i><sub>S</sub></span>、<span class=\"math\"><i>R</i><sub>D</sub></span> 與 <span class=\"math\"><i>R</i><sub>G</sub></span> 值。<br>(b) 求工作點處的 <span class=\"math\"><i>g</i><sub>m</sub></span> 與 <span class=\"math\"><i>r</i><sub>o</sub></span> 值。<br>(c) 若端點 Z 接地，端點 X 接至電阻為 <span class=\"math\">1 MΩ</span> 的訊號源，端點 Y 接至 <span class=\"math\">10 kΩ</span> 負載電阻，求訊號源至負載的電壓增益。<br>(d) 若端點 Y 接地，求 Z 端開路時由 X 至 Z 的電壓增益，以及源極隨耦器的輸出電阻。<br>(e) 若端點 X 接地，端點 Z 接至輸出 <span class=\"math\">50 μA</span> 訊號電流且內阻為 <span class=\"math\">100 kΩ</span> 的電流源，求在 Y 端可量得的電壓訊號（為簡化計算，忽略 <span class=\"math\"><i>r</i><sub>o</sub></span> 效應）。",
      "zhHint": "先決定直流偏壓元件（由 <span class=\"math\"><i>V</i><sub>G</sub> = 0</span> 與 <span class=\"math\"><i>V</i><sub>OV</sub></span> 求 <span class=\"math\"><i>V</i><sub>S</sub></span> 及 <span class=\"math\"><i>R</i><sub>S</sub></span>，由 <span class=\"math\"><i>V</i><sub>D,min</sub> = −<i>V</i><sub>t</sub></span> 求最大 <span class=\"math\"><i>R</i><sub>D</sub></span>）；接著辨識三種端點接法分別為：(c) CS 放大器、(d) CD 源極隨耦器、(e) CG 共閘極放大器。",
      "zhGuide": {
        "concept": "此經典題展示同一顆直流偏壓完整的 MOSFET 透過不同端點接地與輸出入配置，即可分別作為共源極（CS）、共汲極（CD / 源極隨耦器）與共閘極（CG）三種基本放大器。",
        "steps": [
          {
            "title": "步驟 1：求解 (a) 直流偏壓電阻 R_G、R_S、R_D",
            "html": "閘極輸入電阻直接為 <span class=\"math\"><i>R</i><sub>G</sub> = 10 MΩ</span>，且 <span class=\"math\"><i>V</i><sub>G</sub> = 0 V</span>。由飽和電流式：<span class=\"math-block\">0.4 = <span class=\"frac\"><span>1</span><span>2</span></span> × 5 × <i>V</i><sub>OV</sub><sup>2</sup> ⇒ <i>V</i><sub>OV</sub> = 0.4 V</span>故 <span class=\"math\"><i>V</i><sub>GS</sub> = 0.8 + 0.4 = 1.2 V</span>，得 <span class=\"math\"><i>V</i><sub>S</sub> = −<i>V</i><sub>GS</sub> = −1.2 V</span>：<span class=\"math-block\"><i>R</i><sub>S</sub> = <span class=\"frac\"><span>−1.2 − (−5)</span><span>0.4</span></span> = 9.5 kΩ</span>為保持在飽和區，汲極最低電壓須不低於 <span class=\"math\"><i>V</i><sub>G</sub> − <i>V</i><sub>t</sub> = 0 − 0.8 = −0.8 V</span>；欲容許 <span class=\"math\">−0.8 V</span> 擺幅並使 <span class=\"math\"><i>R</i><sub>D</sub></span> 最大，取靜態 <span class=\"math\"><i>V</i><sub>D</sub> = 0 V</span>：<span class=\"math-block\"><i>R</i><sub>D</sub> = <span class=\"frac\"><span>5 − 0</span><span>0.4</span></span> = 12.5 kΩ</span>"
          },
          {
            "title": "步驟 2：求解 (b) 小訊號參數 g_m 與 r_o",
            "html": "<span class=\"math-block\"><i>g</i><sub>m</sub> = <span class=\"frac\"><span>2<i>I</i><sub>D</sub></span><span><i>V</i><sub>OV</sub></span></span> = <span class=\"frac\"><span>2 × 0.4</span><span>0.4</span></span> = 2 mA/V，<i>r</i><sub>o</sub> = <span class=\"frac\"><span><i>V</i><sub>A</sub></span><span><i>I</i><sub>D</sub></span></span> = <span class=\"frac\"><span>40</span><span>0.4</span></span> = 100 kΩ</span>"
          },
          {
            "title": "步驟 3：求解 (c) Z 接地 — CS 共源極組態",
            "html": "X 為輸入、Y 為輸出，形成共源極放大器：<span class=\"math-block\"><i>G</i><sub>v</sub> = <span class=\"frac\"><span><i>v</i><sub>y</sub></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span><i>R</i><sub>G</sub></span><span><i>R</i><sub>G</sub> + <i>R</i><sub>sig</sub></span></span> × (−<i>g</i><sub>m</sub>)(<i>r</i><sub>o</sub> ∥ <i>R</i><sub>D</sub> ∥ <i>R</i><sub>L</sub>) = −<span class=\"frac\"><span>10</span><span>10 + 1</span></span> × 2 × (100 ∥ 12.5 ∥ 10) = −9.6 V/V</span>"
          },
          {
            "title": "步驟 4：求解 (d) Y 接地 — CD 源極隨耦器組態",
            "html": "X 為輸入、Z 為輸出，形成源極隨耦器，其空載電壓增益與輸出電阻為：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>z</sub></span><span><i>v</i><sub>x</sub></span></span> = <span class=\"frac\"><span><i>R</i><sub>S</sub> ∥ <i>r</i><sub>o</sub></span><span>(<i>R</i><sub>S</sub> ∥ <i>r</i><sub>o</sub>) + <span class=\"frac\"><span>1</span><span><i>g</i><sub>m</sub></span></span></span></span> = <span class=\"frac\"><span>9.5 ∥ 100</span><span>(9.5 ∥ 100) + 0.5</span></span> = 0.946 V/V</span><span class=\"math-block\"><i>R</i><sub>o</sub> = <i>R</i><sub>S</sub> ∥ <i>r</i><sub>o</sub> ∥ <span class=\"frac\"><span>1</span><span><i>g</i><sub>m</sub></span></span> = 9.5 ∥ 100 ∥ 0.5 = 473 Ω</span>"
          },
          {
            "title": "步驟 5：求解 (e) X 接地 — CG 共閘極組態（忽略 r_o）",
            "html": "Z 為輸入、Y 為輸出，形成共閘極放大器。從 Z 端看入電晶體源極的電阻為 <span class=\"math\">1/<i>g</i><sub>m</sub> = 0.5 kΩ</span>（忽略 <span class=\"math\"><i>r</i><sub>o</sub></span>），因此源-閘極訊號電壓為：<span class=\"math-block\"><i>v</i><sub>sg</sub> = <i>i</i><sub>sig</sub> × (<i>R</i><sub>sig</sub> ∥ <i>R</i><sub>S</sub> ∥ <span class=\"frac\"><span>1</span><span><i>g</i><sub>m</sub></span></span>) = 50 × 10<sup>−3</sup> mA × (100 ∥ 9.5 ∥ 0.5) kΩ = 0.024 V</span>（注意此時流向汲極的訊號電流使 <span class=\"math\"><i>v</i><sub>y</sub></span> 與 <span class=\"math\"><i>i</i><sub>sig</sub></span> 同相）：<span class=\"math-block\"><i>v</i><sub>y</sub> = (<i>g</i><sub>m</sub><i>R</i><sub>D</sub>)<i>v</i><sub>sg</sub> = (2 × 12.5) × 0.024 = 0.6 V</span>"
          }
        ],
        "pitfalls": [
          "確認 (a) 中 <span class=\"math\"><i>V</i><sub>D</sub> = 0 V</span> 的上擺空間：<span class=\"math\">+5 − 0 = +5 V > 0.8 V</span>，故僅負擺幅會受限於 <span class=\"math\"><i>V</i><sub>G</sub> − <i>V</i><sub>t</sub> = −0.8 V</span>。",
          "在 (d) 中因為 Y（汲極）交流接地，所以 <span class=\"math\"><i>r</i><sub>o</sub></span> 並聯在源極與地之間，必須計入 <span class=\"math\"><i>R</i><sub>S</sub> ∥ <i>r</i><sub>o</sub></span>。",
          "官方解答手冊在 (c) 式的 <span class=\"math\"><i>v</i><sub>y</sub>/<i>v</i><sub>sig</sub></span> 前多寫了一個負號，應以 <span class=\"math\"><i>G</i><sub>v</sub> = <i>v</i><sub>y</sub>/<i>v</i><sub>sig</sub> = −9.6 V/V</span> 為準。"
        ],
        "finalAnswer": "(a) R_S = 9.5 kΩ, R_D = 12.5 kΩ, R_G = 10 MΩ；(b) g_m = 2 mA/V, r_o = 100 kΩ；(c) G_v = −9.6 V/V；(d) v_z/v_x = 0.946 V/V, R_o = 473 Ω；(e) v_y = 0.6 V"
      }
    },
    {
      "id": "p6.118",
      "kind": "problem",
      "number": "6.118",
      "section": "6.5",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 1,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "源極隨耦器與共閘極串接",
        "兩級放大器級間負載效應",
        "輸入與輸出電阻"
      ],
      "keywords": "MOSFET source follower common gate cascade buffer Fig P6.118 源極隨耦器 共閘極 串接增益",
      "enProblem": "<div class='en-subparts'><div><b>(a)</b> The NMOS transistor in the source-follower circuit of Fig. P6.118(a) has <span class='math'><i>g</i><sub>m</sub> = 10 mA/V</span> and a large <span class='math'><i>r</i><sub>o</sub></span>. Find the open-circuit voltage gain and output resistance.</div><div><b>(b)</b> The NMOS transistor in the common-gate amplifier of Fig. P6.118(b) has <span class='math'><i>g</i><sub>m</sub> = 10 mA/V</span> and a large <span class='math'><i>r</i><sub>o</sub></span>. Find the input resistance and voltage gain.</div><div><b>(c)</b> If the output of the source follower in (a) is connected to the input of the common-gate amplifier in (b), use the results of (a) and (b) to obtain the overall voltage gain <span class='math'><span class='frac'><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>i</sub></span></span></span>.</div></div>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_118.webp",
          "caption": "原題電路圖 Figure P6.118"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_118_prob.webp",
          "caption": "課本原題 Problem 6.118"
        },
        {
          "src": "./assets/electronics-ch6/p6_118_prob_2.webp",
          "caption": "課本原題 Problem 6.118（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_118_prob.webp",
          "caption": "課本原題 Problem 6.118"
        },
        {
          "src": "./assets/electronics-ch6/p6_118_prob_2.webp",
          "caption": "課本原題 Problem 6.118（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_118.webp",
          "caption": "原題電路圖 Figure P6.118"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_118_sol.webp",
          "caption": "官方解答手冊 6.118"
        },
        {
          "src": "./assets/electronics-ch6/p6_118_sol_2.webp",
          "caption": "官方解答手冊 6.118（續 2）"
        }
      ],
      "zhTranslation": "(a) 圖 P6.118(a) 所示源極隨耦器電路中的 NMOS 電晶體具有 <span class=\"math\"><i>g</i><sub>m</sub> = 10 mA/V</span> 且 <span class=\"math\"><i>r</i><sub>o</sub></span> 很大，求開路電壓增益與輸出電阻。<br>(b) 圖 P6.118(b) 所示共閘極放大器中的 NMOS 電晶體具有 <span class=\"math\"><i>g</i><sub>m</sub> = 10 mA/V</span> 且 <span class=\"math\"><i>r</i><sub>o</sub></span> 很大，求輸入電阻與電壓增益。<br>(c) 若將 (a) 中源極隨耦器的輸出連接至 (b) 中共閘極放大器的輸入，利用 (a) 與 (b) 的結果求總電壓增益 <span class=\"math\"><i>v</i><sub>o</sub>/<i>v</i><sub>i</sub></span>。",
      "zhHint": "此題可視為差分對或疊接前級的雛形：先分別求出第一級（CD）的戴維寧等效（<span class=\"math\"><i>A</i><sub>vo</sub></span> 與 <span class=\"math\"><i>R</i><sub>o</sub></span>）及第二級（CG）的 <span class=\"math\"><i>R</i><sub>in</sub></span> 與增益，再於級間使用分壓公式相乘。",
      "zhGuide": {
        "concept": "將源極隨耦器（CD）串接共閘極（CG）放大器可同時提供極高輸入電阻與非反相電壓增益；由於兩級分別具有相近的輸出電阻與輸入電阻（約 <span class=\"math\">1/<i>g</i><sub>m</sub></span>），級間分壓會使訊號減半。",
        "steps": [
          {
            "title": "步驟 1：求解 (a) 源極隨耦器（CD）參數",
            "html": "忽略 <span class=\"math\"><i>r</i><sub>o</sub></span>（<span class=\"math\"><i>r</i><sub>o</sub> → ∞</span>），由圖 P6.118(a) 源極接有 <span class=\"math\">10 kΩ</span> 電阻，且 <span class=\"math\">1/<i>g</i><sub>m</sub> = 1/10 = 0.1 kΩ</span>：<span class=\"math-block\"><i>A</i><sub>vo</sub> ≡ <span class=\"frac\"><span><i>v</i><sub>o1</sub></span><span><i>v</i><sub>i</sub></span></span> = <span class=\"frac\"><span>10</span><span>10 + <span class=\"frac\"><span>1</span><span><i>g</i><sub>m</sub></span></span></span></span> = <span class=\"frac\"><span>10</span><span>10 + 0.1</span></span> = 0.99 V/V</span><span class=\"math-block\"><i>R</i><sub>o</sub> = <span class=\"frac\"><span>1</span><span><i>g</i><sub>m</sub></span></span> ∥ 10 kΩ = 0.1 ∥ 10 = 99 Ω</span>"
          },
          {
            "title": "步驟 2：求解 (b) 共閘極（CG）放大器參數",
            "html": "由圖 P6.118(b) 源極接有 <span class=\"math\">10 kΩ</span> 偏壓電阻，汲極負載為 <span class=\"math\">5 kΩ ∥ 2 kΩ</span>：<span class=\"math-block\"><i>R</i><sub>in</sub> = 10 kΩ ∥ <span class=\"frac\"><span>1</span><span><i>g</i><sub>m</sub></span></span> = 10 ∥ 0.1 = 99 Ω</span><span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>i2</sub></span></span> = <span class=\"frac\"><span>5 ∥ 2</span><span>1/<i>g</i><sub>m</sub></span></span> = 10 × (5 ∥ 2) = 14.3 V/V</span>"
          },
          {
            "title": "步驟 3：求解 (c) 兩級串接之總電壓增益 v_o / v_i",
            "html": "第一級等效為電壓源 <span class=\"math\"><i>A</i><sub>vo</sub><i>v</i><sub>i</sub></span> 串聯 <span class=\"math\"><i>R</i><sub>o</sub></span>，接到第二級輸入電阻 <span class=\"math\"><i>R</i><sub>in</sub></span>，故級間分壓為：<span class=\"math-block\"><i>v</i><sub>i2</sub> = (<i>A</i><sub>vo</sub><i>v</i><sub>i</sub>)<span class=\"frac\"><span><i>R</i><sub>in</sub></span><span><i>R</i><sub>in</sub> + <i>R</i><sub>o</sub></span></span> = 0.99<i>v</i><sub>i</sub> × <span class=\"frac\"><span>99</span><span>99 + 99</span></span> ≈ 0.5<i>v</i><sub>i</sub></span>代回第二級增益得總電壓增益：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>i</sub></span></span> = 14.3 × 0.5 = 7.15 V/V</span>（若不將 <span class=\"math\">0.99 × 0.5</span> 約為 <span class=\"math\">0.5</span>，精確值為 <span class=\"math\">7.08 V/V</span>。）"
          }
        ],
        "pitfalls": [
          "因為題目 (c) 要求用「(a) 輸出與 (b) 輸入」之 <span class=\"math\"><i>R</i><sub>o</sub></span> 與 <span class=\"math\"><i>R</i><sub>in</sub></span> 結合計算，兩個電阻剛好都是 <span class=\"math\">99 Ω</span>，造成 <span class=\"math\">1/2</span> 的級間衰減（即 CD-CG 串接之經典一半增益特性）。",
          "共閘極放大器是非反相的（<span class=\"math\">+14.3 V/V</span>），因此總增益為正值。"
        ],
        "finalAnswer": "(a) A_vo = 0.99 V/V, R_o = 99 Ω；(b) R_in = 99 Ω, v_o/v_i2 = 14.3 V/V；(c) v_o/v_i = 7.15 V/V"
      }
    },
    {
      "id": "p6.119",
      "kind": "problem",
      "number": "6.119",
      "section": "6.5",
      "ready": true,
      "essential": true,
      "design": true,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "共射極(CE)放大器設計",
        "5% 標準電阻選用",
        "負載與訊號源衰減考量"
      ],
      "keywords": "BJT CE amplifier design Fig 6.58 -40 V/V 15V 2mA 5% resistors p6.119 共射極放大器設計",
      "enProblem": "Using the topology of Fig. 6.58(a), design an amplifier to operate between a 2-kΩ source and a 2-kΩ load with a gain <span class='math'><span class='frac'><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span></span> of −40 V/V. The power supply available is 15 V. Use an emitter current of approximately 2 mA and a current of about one-tenth of that in the voltage divider that feeds the base, with the dc voltage at the base about one-third of the supply. The transistor available has <span class='math'>β = 100</span>. Use standard 5% resistors (see Appendix J).",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_58.webp",
          "caption": "參考課本原圖 Figure 6.58"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_119_prob.webp",
          "caption": "課本原題 Problem 6.119"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_119_prob.webp",
          "caption": "課本原題 Problem 6.119"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_58.webp",
          "caption": "參考課本原圖 Figure 6.58"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_119_sol.webp",
          "caption": "官方解答手冊 6.119"
        },
        {
          "src": "./assets/electronics-ch6/p6_119_sol_2.webp",
          "caption": "官方解答手冊 6.119（續 2）"
        }
      ],
      "zhTranslation": "使用圖 6.58(a) 的電路拓撲，設計一個操作於 <span class=\"math\">2 kΩ</span> 訊號源與 <span class=\"math\">2 kΩ</span> 負載之間的放大器，使總電壓增益 <span class=\"math\"><i>v</i><sub>o</sub>/<i>v</i><sub>sig</sub></span> 為 <span class=\"math\">−40 V/V</span>。可用電源電壓為 <span class=\"math\">15 V</span>。採用約 <span class=\"math\">2 mA</span> 的射極電流，流經基極分壓器的電流約為該電流的十分之一，且基極直流電壓約為電源電壓的三分之一。可用電晶體的 <span class=\"math\"><i>β</i> = 100</span>。請使用 <span class=\"math\">5%</span> 標準電阻（參見附錄 J）。",
      "zhHint": "先依 <span class=\"math\"><i>V</i><sub>B</sub> ≈ 5 V</span>、<span class=\"math\"><i>I</i><sub>E</sub> ≈ 2 mA</span> 及分壓電流 <span class=\"math\">0.2 mA</span> 設計 <span class=\"math\"><i>R</i><sub>E</sub>, <i>R</i><sub>B1</sub>, <i>R</i><sub>B2</sub></span> 並選取 <span class=\"math\">5%</span> 電阻；接著精算實際的 <span class=\"math\"><i>I</i><sub>C</sub>, <i>g</i><sub>m</sub>, <i>r</i><sub>π</sub></span> 與輸入分壓比 <span class=\"math\"><i>v</i><sub>π</sub>/<i>v</i><sub>sig</sub></span>，再反推出達成 <span class=\"math\">−40 V/V</span> 所需的 <span class=\"math\"><i>R</i><sub>C</sub></span>。",
      "zhGuide": {
        "concept": "設計 BJT 共射極放大器時，由於 <span class=\"math\"><i>r</i><sub>π</sub></span> 會載入訊號源 <span class=\"math\"><i>R</i><sub>sig</sub></span>，務必先確定偏壓電阻並算出實際工作點電流 <span class=\"math\"><i>I</i><sub>C</sub></span> 與輸入衰減比後，再選擇 <span class=\"math\"><i>R</i><sub>C</sub></span> 以精準符合總增益規格並檢查擺幅。",
        "steps": [
          {
            "title": "步驟 1：直流偏壓設計與 5% 標準電阻選用",
            "html": "令 <span class=\"math\"><i>V</i><sub>B</sub> = 15/3 = 5 V</span>，則 <span class=\"math\"><i>V</i><sub>E</sub> = 5 − 0.7 = 4.3 V</span>。目標 <span class=\"math\"><i>I</i><sub>E</sub> = 2 mA</span>：<span class=\"math-block\"><i>R</i><sub>E</sub> = <span class=\"frac\"><span>4.3</span><span>2</span></span> = 2.15 kΩ</span>取 <span class=\"math\"><i>I</i><sub>R2</sub> = 0.2 mA</span>，<span class=\"math\"><i>I</i><sub>B</sub> = 2/101 ≈ 0.02 mA</span>，則 <span class=\"math\"><i>I</i><sub>R1</sub> = 0.22 mA</span>：<span class=\"math-block\"><i>R</i><sub>B2</sub> = <span class=\"frac\"><span>5</span><span>0.2</span></span> = 25 kΩ，<i>R</i><sub>B1</sub> = <span class=\"frac\"><span>15 − 5</span><span>0.22</span></span> = 45.5 kΩ</span>選用 <span class=\"math\">5%</span> 電阻：<span class=\"math\"><i>R</i><sub>E</sub> = 2.2 kΩ</span>、<span class=\"math\"><i>R</i><sub>B1</sub> = 47 kΩ</span>、<span class=\"math\"><i>R</i><sub>B2</sub> = 24 kΩ</span>。"
          },
          {
            "title": "步驟 2：重算實際工作點與小訊號參數",
            "html": "計算實際 <span class=\"math\"><i>V</i><sub>BB</sub> = 15 × 24/(24 + 47) = 5.07 V</span>、<span class=\"math\"><i>R</i><sub>B</sub> = 47 ∥ 24 = 15.89 kΩ</span>：<span class=\"math-block\"><i>I</i><sub>E</sub> = <span class=\"frac\"><span>5.07 − 0.7</span><span>2.2 + <span class=\"frac\"><span>15.89</span><span>101</span></span></span></span> = 1.85 mA ⇒ <i>I</i><sub>C</sub> = 0.99 × 1.85 = 1.84 mA</span>由此求得小訊號參數與輸入衰減比：<span class=\"math-block\"><i>g</i><sub>m</sub> = <span class=\"frac\"><span>1.84</span><span>0.025</span></span> = 73.4 mA/V，<i>r</i><sub>π</sub> = <span class=\"frac\"><span>100</span><span>73.4</span></span> = 1.36 kΩ</span><span class=\"math-block\"><i>R</i><sub>in</sub> = 47 ∥ 24 ∥ 1.36 = 1.25 kΩ ⇒ <span class=\"frac\"><span><i>v</i><sub>π</sub></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span>1.25</span><span>1.25 + 2</span></span> = 0.385 V/V</span>"
          },
          {
            "title": "步驟 3：求集極電阻 R_C 並評估兩種 5% 電阻選擇",
            "html": "欲使 <span class=\"math\"><i>v</i><sub>o</sub>/<i>v</i><sub>sig</sub> = −40 V/V</span>，核心級增益須達 <span class=\"math\"><i>v</i><sub>o</sub>/<i>v</i><sub>π</sub> = −40/0.385 = −104 V/V</span>：<span class=\"math-block\">−104 = −73.4(<i>R</i><sub>C</sub> ∥ 2) ⇒ <i>R</i><sub>C</sub> ∥ 2 = 1.416 kΩ ⇒ <i>R</i><sub>C</sub> = 4.86 kΩ</span>可選用 <span class=\"math\">4.7 kΩ</span> 或 <span class=\"math\">5.1 kΩ</span>：<br>• 若選 <span class=\"math\"><i>R</i><sub>C</sub> = 4.7 kΩ</span>：<span class=\"math\"><i>v</i><sub>o</sub>/<i>v</i><sub>sig</sub> = −0.385 × 73.4 × (4.7 ∥ 2) = −39.6 V/V</span>，且 <span class=\"math\"><i>V</i><sub>C</sub> = 15 − 4.7 × 1.84 = 6.4 V</span>（因 <span class=\"math\"><i>V</i><sub>E</sub> ≈ 4.1 V</span>，容許約 <span class=\"math\">2 V</span> 負向擺幅）。<br>• 若選 <span class=\"math\"><i>R</i><sub>C</sub> = 5.1 kΩ</span>：<span class=\"math\"><i>v</i><sub>o</sub>/<i>v</i><sub>sig</sub> = −40.6 V/V</span>，且 <span class=\"math\"><i>V</i><sub>C</sub> = 15 − 5.1 × 1.84 = 5.6 V</span>（容許約 <span class=\"math\">1.2 V</span> 負向擺幅）。"
          }
        ],
        "pitfalls": [
          "選定 <span class=\"math\">5%</span> 電阻後，務必重新代入算出實際 <span class=\"math\"><i>I</i><sub>E</sub> = 1.85 mA</span> 與 <span class=\"math\"><i>I</i><sub>C</sub> = 1.84 mA</span>，若直接用原始目標 <span class=\"math\">2 mA</span> 會使 <span class=\"math\"><i>R</i><sub>C</sub></span> 估算出現誤差。",
          "記得檢查 <span class=\"math\"><i>V</i><sub>C</sub></span> 是否高於 <span class=\"math\"><i>V</i><sub>E</sub> + <i>V</i><sub>CEsat</sub></span>（約 <span class=\"math\">4.4 V</span>），確保有足夠的負訊號擺幅。"
        ],
        "finalAnswer": "R_E = 2.2 kΩ, R_B1 = 47 kΩ, R_B2 = 24 kΩ；R_C 可選 4.7 kΩ（得 G_v = −39.6 V/V, 負擺幅 ~2 V）或 5.1 kΩ（得 G_v = −40.6 V/V, 負擺幅 1.2 V）"
      }
    },
    {
      "id": "p6.120",
      "kind": "problem",
      "number": "6.120",
      "section": "6.5",
      "ready": true,
      "essential": true,
      "design": true,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "雙電源共射極放大器設計",
        "混合 π 小訊號等效電路",
        "總電壓增益計算"
      ],
      "keywords": "BJT CE amplifier Fig P6.120 ±3V small-signal equivalent circuit Gv p6.120 雙電源共射極",
      "enProblem": "In the circuit of Fig. P6.120, <span class=\"math\"><i>v</i><sub>sig</sub></span> is a small sine-wave signal with zero average. The transistor <span class=\"math\">β</span> is 100. <div class=\"en-subparts\"><div><b>(a)</b> Find the value of <span class=\"math\"><i>R</i><sub>E</sub></span> to establish a dc emitter current of about 0.2 mA.</div><div><b>(b)</b> Find <span class=\"math\"><i>R</i><sub>C</sub></span> to establish a dc collector voltage of about +0.5 V.</div><div><b>(c)</b> For <span class=\"math\"><i>R</i><sub>L</sub> = 10 kΩ</span>, draw the small-signal equivalent circuit of the amplifier and determine its overall voltage gain.</div></div>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_120.webp",
          "caption": "原題電路圖 Figure P6.120"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_120_prob.webp",
          "caption": "課本原題 Problem 6.120"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_120_prob.webp",
          "caption": "課本原題 Problem 6.120"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_120.webp",
          "caption": "原題電路圖 Figure P6.120"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_120_sol.webp",
          "caption": "官方解答手冊 6.120"
        },
        {
          "src": "./assets/electronics-ch6/p6_120_sol_fig.webp",
          "caption": "官方解答附圖（Problem 6.120）"
        }
      ],
      "zhTranslation": "在圖 P6.120 的電路中，<span class=\"math\"><i>v</i><sub>sig</sub></span> 為平均值為零的小弦波訊號，電晶體的 <span class=\"math\"><i>β</i> = 100</span>。<br>(a) 求建立約 <span class=\"math\">0.2 mA</span> 直流射極電流所需的 <span class=\"math\"><i>R</i><sub>E</sub></span> 值。<br>(b) 求建立約 <span class=\"math\">+0.5 V</span> 直流集極電壓所需的 <span class=\"math\"><i>R</i><sub>C</sub></span> 值。<br>(c) 當 <span class=\"math\"><i>R</i><sub>L</sub> = 10 kΩ</span> 時，繪出該放大器的小訊號等效電路並決定其總電壓增益。",
      "zhHint": "因訊號源平均值為零且與基極直接耦合，直流時須將 <span class=\"math\"><i>I</i><sub>B</sub><i>R</i><sub>sig</sub></span> 的壓降計入基-射極迴路：<span class=\"math\"><i>I</i><sub>B</sub><i>R</i><sub>sig</sub> + <i>V</i><sub>BE</sub> + <i>I</i><sub>E</sub><i>R</i><sub>E</sub> = 3 V</span>。小訊號時旁路電容將射極交流接地，簡化為標準共射極混合 <span class=\"math\">π</span> 模型。",
      "zhGuide": {
        "concept": "當訊號源直接耦合至 BJT 基極且無電容隔直時，訊號源內阻 <span class=\"math\"><i>R</i><sub>sig</sub></span> 亦承載直流基極電流 <span class=\"math\"><i>I</i><sub>B</sub></span>；小訊號分析時則因射極電容完全旁路，射極交流接地。",
        "steps": [
          {
            "title": "步驟 1：求解 (a) R_E",
            "html": "令訊號源直流平均值為零，對基-射極迴路列 KVL：<span class=\"math-block\"><i>I</i><sub>B</sub><i>R</i><sub>sig</sub> + <i>V</i><sub>BE</sub> + <i>I</i><sub>E</sub><i>R</i><sub>E</sub> = 3 ⇒ <span class=\"frac\"><span><i>I</i><sub>E</sub></span><span><i>β</i> + 1</span></span><i>R</i><sub>sig</sub> + <i>V</i><sub>BE</sub> + <i>I</i><sub>E</sub><i>R</i><sub>E</sub> = 3</span>代入 <span class=\"math\"><i>I</i><sub>E</sub> = 0.2 mA</span>、<span class=\"math\"><i>β</i> = 100</span>、<span class=\"math\"><i>R</i><sub>sig</sub> = 5 kΩ</span> 與 <span class=\"math\"><i>V</i><sub>BE</sub> = 0.7 V</span>：<span class=\"math-block\"><span class=\"frac\"><span>0.2</span><span>101</span></span> × 5 + 0.7 + 0.2<i>R</i><sub>E</sub> = 3 ⇒ <i>R</i><sub>E</sub> = 11.45 ≈ 11.5 kΩ</span>"
          },
          {
            "title": "步驟 2：求解 (b) R_C",
            "html": "取 <span class=\"math\"><i>I</i><sub>C</sub> = <i>αI</i><sub>E</sub> ≈ 0.2 mA</span>，欲得 <span class=\"math\"><i>V</i><sub>C</sub> = +0.5 V</span>：<span class=\"math-block\"><i>V</i><sub>C</sub> = 0.5 = 3 − 0.2<i>R</i><sub>C</sub> ⇒ <i>R</i><sub>C</sub> = 12.5 kΩ</span>"
          },
          {
            "title": "步驟 3：求解 (c) 小訊號等效電路與總電壓增益",
            "html": "在交流分析下，兩電源端與射極旁路電容皆接地，輸出耦合電容短路。小訊號等效電路為：輸入端由 <span class=\"math\"><i>v</i><sub>sig</sub></span> 串接 <span class=\"math\"><i>R</i><sub>sig</sub></span> 至 <span class=\"math\"><i>r</i><sub>π</sub></span> 接地（跨壓 <span class=\"math\"><i>v</i><sub>π</sub></span>）；輸出端為受控電流源 <span class=\"math\"><i>g</i><sub>m</sub><i>v</i><sub>π</sub></span> 向下接地，並聯 <span class=\"math\"><i>R</i><sub>C</sub></span> 與 <span class=\"math\"><i>R</i><sub>L</sub></span> 接地取得 <span class=\"math\"><i>v</i><sub>o</sub></span>。計算小訊號參數：<span class=\"math-block\"><i>g</i><sub>m</sub> = <span class=\"frac\"><span><i>I</i><sub>C</sub></span><span><i>V</i><sub>T</sub></span></span> = <span class=\"frac\"><span>0.2 mA</span><span>0.025 V</span></span> = 8 mA/V，<i>r</i><sub>π</sub> = <span class=\"frac\"><span><i>β</i></span><span><i>g</i><sub>m</sub></span></span> = <span class=\"frac\"><span>100</span><span>8</span></span> = 12.5 kΩ</span>總電壓增益為：<span class=\"math-block\"><i>G</i><sub>v</sub> = <span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = −<span class=\"frac\"><span><i>r</i><sub>π</sub></span><span><i>r</i><sub>π</sub> + <i>R</i><sub>sig</sub></span></span> × <i>g</i><sub>m</sub>(<i>R</i><sub>C</sub> ∥ <i>R</i><sub>L</sub>) = −<span class=\"frac\"><span>12.5</span><span>12.5 + 5</span></span> × 8 × (12.5 ∥ 10) = −31.7 V/V</span>"
          }
        ],
        "pitfalls": [
          "本題基極與訊號源間沒有耦合電容，因此直流 KVL 一定要加上 <span class=\"math\"><i>I</i><sub>B</sub><i>R</i><sub>sig</sub></span> 項（解答手冊為 <span class=\"math\">0.0099 V</span>，雖小但公式需完整寫出）。",
          "題目未給厄利電壓 <span class=\"math\"><i>V</i><sub>A</sub></span>，故忽略 <span class=\"math\"><i>r</i><sub>o</sub></span>（視為無窮大）。"
        ],
        "finalAnswer": "(a) R_E = 11.5 kΩ；(b) R_C = 12.5 kΩ；(c) G_v = −31.7 V/V"
      }
    },
    {
      "id": "p6.121",
      "kind": "problem",
      "number": "6.121",
      "section": "6.5",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "共射極 CE",
        "射極退化電阻",
        "小訊號線性度"
      ],
      "keywords": "6.121 BJT common-emitter CE emitter degeneration Rin gain linearity vbe 5 mV 共射極 射極退化電阻 輸入電阻 電壓增益",
      "enProblem": "In the circuit of Fig. P6.121, the BJT is biased with a constant-current source, and <span class=\"math\"><i>v</i><sub>sig</sub></span> is a small sine-wave signal. Find <span class=\"math\"><i>R</i><sub>in</sub></span> and the gain <span class=\"math\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span></span>. Assume <span class=\"math\">β = 100</span>. If the amplitude of the signal <span class=\"math\"><i>v</i><sub>be</sub></span> is to be limited to 5 mV, what is the largest signal at the input? What is the corresponding signal at the output?",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_121.webp",
          "caption": "原題電路圖 Figure P6.121"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_121_prob.webp",
          "caption": "課本原題 Problem 6.121"
        },
        {
          "src": "./assets/electronics-ch6/p6_121_prob_2.webp",
          "caption": "課本原題 Problem 6.121（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_121_prob_3.webp",
          "caption": "課本原題 Problem 6.121（續 3）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_121_prob.webp",
          "caption": "課本原題 Problem 6.121"
        },
        {
          "src": "./assets/electronics-ch6/p6_121_prob_2.webp",
          "caption": "課本原題 Problem 6.121（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_121_prob_3.webp",
          "caption": "課本原題 Problem 6.121（續 3）"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_121.webp",
          "caption": "原題電路圖 Figure P6.121"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_121_sol.webp",
          "caption": "官方解答手冊 6.121"
        }
      ],
      "zhTranslation": "在圖 P6.121 的電路中，BJT 以定電流源偏壓，且 <span class=\"math\"><i>v</i><sub>sig</sub></span> 為小振幅正弦波訊號。試求輸入電阻 <span class=\"math\"><i>R</i><sub>in</sub></span> 與整體電壓增益 <span class=\"math\"><i>v</i><sub>o</sub> / <i>v</i><sub>sig</sub></span>（假設 <span class=\"math\"><i>β</i> = 100</span>）。若限制訊號 <span class=\"math\"><i>v</i><sub>be</sub></span> 的振幅不超過 <span class=\"math\">5 mV</span>，輸入端所能承受的最大訊號振幅為何？對應的輸出訊號振幅又為何？",
      "zhHint": "先由直流電流源求出 <i>r</i><sub>e</sub> 與 <i>g</i><sub>m</sub>，再注意射極的 250 Ω 電阻未被旁路電容直接短路，會作為射極退化電阻 <i>R</i><sub>e</sub> 提高 <i>R</i><sub>in</sub> 與最大線性輸入擺幅。",
      "zhGuide": {
        "concept": "帶射極退化電阻（Emitter Degeneration）的共射極（CE）放大器：射極串聯未旁路電阻 <i>R</i><sub>e</sub> 會使輸入電阻放大為 (<i>β</i> + 1)(<i>r</i><sub>e</sub> + <i>R</i><sub>e</sub>)，並透過負回授放大容許的輸入擺幅（<i>v</i><sub>b</sub> 為 <i>v</i><sub>be</sub> 的 (<i>r</i><sub>e</sub> + <i>R</i><sub>e</sub>)/<i>r</i><sub>e</sub> 倍）。",
        "steps": [
          {
            "title": "步驟 1：求直流偏壓與小訊號參數",
            "html": "射極以定電流源偏壓，故直流射極電流 <span class=\"math\"><i>I</i><sub>E</sub> = 0.2 mA</span>，取室溫 <span class=\"math\"><i>V</i><sub>T</sub> = 25 mV</span>：<span class=\"math-block\"><i>r</i><sub>e</sub> = <span class=\"frac\"><span><i>V</i><sub>T</sub></span><span><i>I</i><sub>E</sub></span></span> = <span class=\"frac\"><span>25 mV</span><span>0.2 mA</span></span> = <b>125 Ω</b>&emsp;，&emsp;<i>g</i><sub>m</sub> = <span class=\"frac\"><span><i>I</i><sub>C</sub></span><span><i>V</i><sub>T</sub></span></span> ≈ <span class=\"frac\"><span>0.2 mA</span><span>0.025 V</span></span> = <b>8 mA/V</b></span>"
          },
          {
            "title": "步驟 2：求輸入電阻 <i>R</i><sub>in</sub> 與整體電壓增益 <i>G</i><sub>v</sub>",
            "html": "交流等效下，射極電阻為 <span class=\"math\"><i>R</i><sub>e</sub> = 250 Ω</span>（電流源開路、旁路電容短路），故：<span class=\"math-block\"><i>R</i><sub>in</sub> = 100 kΩ ∥ (<i>β</i> + 1)(<i>r</i><sub>e</sub> + <i>R</i><sub>e</sub>) = 100 ∥ [101 × (0.125 + 0.25)] = 100 ∥ 37.9 = <b>27.5 kΩ</b></span>由訊號源分壓至基極，再算基極到輸出增益（取 <span class=\"math\"><i>α</i> ≈ 1</span>）：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>b</sub></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span><i>R</i><sub>in</sub></span><span><i>R</i><sub>in</sub> + <i>R</i><sub>sig</sub></span></span> = <span class=\"frac\"><span>27.5</span><span>27.5 + 10</span></span> = <b>0.733 V/V</b></span><span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>b</sub></span></span> = −<i>α</i> <span class=\"frac\"><span>集極總交流電阻</span><span>射極總交流電阻</span></span> ≈ −<span class=\"frac\"><span>10 ∥ 10</span><span>0.125 + 0.25</span></span> = −<span class=\"frac\"><span>5</span><span>0.375</span></span> = <b>−13.33 V/V</b></span>因此整體電壓增益為：<span class=\"math-block\"><i>G</i><sub>v</sub> = <span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = −0.733 × 13.33 = <b>−9.8 V/V</b></span>"
          },
          {
            "title": "步驟 3：計算最大容許輸入與輸出訊號振幅",
            "html": "當 <span class=\"math\"><i>v̂</i><sub>be</sub> = 5 mV</span> 時，基極到地的訊號振幅因 <span class=\"math\"><i>r</i><sub>e</sub></span> 與 <span class=\"math\"><i>R</i><sub>e</sub></span> 分壓而放大：<span class=\"math-block\"><i>v̂</i><sub>b</sub> = <i>v̂</i><sub>be</sub> (<span class=\"frac\"><span><i>r</i><sub>e</sub> + <i>R</i><sub>e</sub></span><span><i>r</i><sub>e</sub></span></span>) = 5 × (<span class=\"frac\"><span>0.125 + 0.25</span><span>0.125</span></span>) = <b>15 mV</b></span>除以傳輸比 <span class=\"math\"><i>v</i><sub>b</sub> / <i>v</i><sub>sig</sub></span> 即得最大輸入訊號振幅，再乘上總增益得輸出振幅：<span class=\"math-block\"><i>v̂</i><sub>sig</sub> = <span class=\"frac\"><span>15 mV</span><span>0.733</span></span> = <b>20.5 mV</b>&emsp;，&emsp;<i>v̂</i><sub>o</sub> = |<i>G</i><sub>v</sub>|<i>v̂</i><sub>sig</sub> = 9.8 × 20.5 = <b>201 mV ≈ 0.2 V</b></span>"
          }
        ],
        "pitfalls": [
          "<b>別把射極電流源直接對地短路：</b> 直流電流源的交流等效是「開路」，所以射極交流路徑是經由旁路電容流過 250 Ω 電阻到地。",
          "<b>分清 <i>v̂</i><sub>be</sub>、<i>v̂</i><sub>b</sub> 與 <i>v̂</i><sub>sig</sub>：</b> 題目限制的是 BJT 內部的 <i>v̂</i><sub>be</sub> ≤ 5 mV，而不是輸入端 <i>v̂</i><sub>sig</sub> ≤ 5 mV。"
        ],
        "finalAnswer": "R_in = 27.5 kΩ, v_o/v_sig = −9.8 V/V, v̂_sig(max) = 20.5 mV, v̂_o = 201 mV (≈ 0.2 V)"
      }
    },
    {
      "id": "p6.122",
      "kind": "problem",
      "number": "6.122",
      "section": "6.5",
      "ready": true,
      "essential": true,
      "design": true,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "共基極 CB",
        "T 型等效模型",
        "輸入電阻與增益"
      ],
      "keywords": "6.122 BJT common-base CB T model Rin 50 ohm voltage gain 47.6 共基極 T模型 輸入電阻",
      "enProblem": "For the circuit in Fig. P6.122, find the input resistance <span class=\"math\"><i>R</i><sub>in</sub></span> and the voltage gain <span class=\"math\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span></span>. Assume that the source provides a small signal <span class=\"math\"><i>v</i><sub>sig</sub></span> and that <span class=\"math\">β = 100</span>.",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_122.webp",
          "caption": "原題電路圖 Figure P6.122"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_122_prob.webp",
          "caption": "課本原題 Problem 6.122"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_122_prob.webp",
          "caption": "課本原題 Problem 6.122"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_122.webp",
          "caption": "原題電路圖 Figure P6.122"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_122_sol.webp",
          "caption": "官方解答手冊 6.122"
        },
        {
          "src": "./assets/electronics-ch6/p6_122_sol_2.webp",
          "caption": "官方解答手冊 6.122（續 2）"
        }
      ],
      "zhTranslation": "針對圖 P6.122 中的電路，試求輸入電阻 <span class=\"math\"><i>R</i><sub>in</sub></span> 與電壓增益 <span class=\"math\"><i>v</i><sub>o</sub> / <i>v</i><sub>sig</sub></span>。假設訊號源提供小訊號 <span class=\"math\"><i>v</i><sub>sig</sub></span>，且 <span class=\"math\"><i>β</i> = 100</span>。",
      "zhHint": "觀察訊號由射極輸入、基極經大電容交流接地、集極輸出，此為共基極（CB）組態；以 BJT 的 T 型模型分析最直觀。",
      "zhGuide": {
        "concept": "共基極（CB）放大器具有極低的輸入電阻（<i>R</i><sub>in</sub> = <i>r</i><sub>e</sub>），常與 50 Ω 訊號源匹配；其非反相電壓增益取決於集極總並聯電阻與（<i>r</i><sub>e</sub> + <i>R</i><sub>sig</sub>）之比。",
        "steps": [
          {
            "title": "步驟 1：求直流電流與輸入電阻 <i>R</i><sub>in</sub>",
            "html": "直流下所有電容開路，基極流過的微小電流遠小於定電流源，故直流射極電流約為 <span class=\"math\"><i>I</i><sub>E</sub> = 0.5 mA</span>（<span class=\"math\"><i>I</i><sub>C</sub> = <i>αI</i><sub>E</sub> ≈ 0.5 mA</span>）：<span class=\"math-block\"><i>r</i><sub>e</sub> = <span class=\"frac\"><span><i>V</i><sub>T</sub></span><span><i>I</i><sub>E</sub></span></span> = <span class=\"frac\"><span>25 mV</span><span>0.5 mA</span></span> = <b>50 Ω</b></span>基極透過旁路電容交流接地，由射極往裡看之輸入電阻即為：<span class=\"math-block\"><i>R</i><sub>in</sub> = <i>r</i><sub>e</sub> = <b>50 Ω</b></span>"
          },
          {
            "title": "步驟 2：使用 T 型模型求電壓增益 <i>v</i><sub>o</sub> / <i>v</i><sub>sig</sub>",
            "html": "將電容短路、0.5 mA 直流電流源開路後，100 kΩ 與 5 kΩ 均並聯於集極與交流地之間。流過射極的交流電流 <span class=\"math\"><i>i</i><sub>e</sub></span>（定義流出射極為正）為：<span class=\"math-block\"><i>i</i><sub>e</sub> = <span class=\"frac\"><span>−<i>v</i><sub>sig</sub></span><span><i>r</i><sub>e</sub> + <i>R</i><sub>sig</sub></span></span> = <span class=\"frac\"><span>−<i>v</i><sub>sig</sub></span><span>50 + 50</span></span> = <span class=\"frac\"><span>−<i>v</i><sub>sig</sub></span><span>100 Ω</span></span> = <span class=\"frac\"><span>−<i>v</i><sub>sig</sub></span><span>0.1 kΩ</span></span></span>輸出節點電壓為：<span class=\"math-block\"><i>v</i><sub>o</sub> = −<i>αi</i><sub>e</sub>(5 kΩ ∥ 100 kΩ) = <i>α</i> <span class=\"frac\"><span><i>v</i><sub>sig</sub></span><span>0.1</span></span> (5 ∥ 100)</span>因此電壓增益為（<span class=\"math\"><i>α</i> = 100/101 ≈ 1</span>）：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = <i>α</i> <span class=\"frac\"><span>5 ∥ 100</span><span>0.1</span></span> ≈ <b>47.6 V/V</b></span>"
          }
        ],
        "pitfalls": [
          "<b>100 kΩ 電阻在交流時接在哪裡？</b> 因為基極已被旁路電容交流接地，100 kΩ 從集極接至交流地，所以與 5 kΩ 負載直接並聯，而非回授電阻。",
          "<b>CB 組態的增益正負號：</b> 訊號從射極進、集極出為「同相放大」，增益為正值（+47.6 V/V）。"
        ],
        "finalAnswer": "R_in = 50 Ω, v_o/v_sig ≈ 47.6 V/V"
      }
    },
    {
      "id": "p6.123",
      "kind": "problem",
      "number": "6.123",
      "section": "6.5",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "射極隨耦器 CC",
        "β 變異靈敏度",
        "輸入電阻與增益"
      ],
      "keywords": "6.123 BJT emitter follower CC beta 50 200 Rin voltage gain 射極隨耦器 共集極 β變化",
      "enProblem": "For the emitter-follower circuit shown in Fig. P6.123, the BJT used is specified to have <span class=\"math\">β</span> values in the range of 50 to 200 (a distressing situation for the circuit designer). For the two extreme values of <span class=\"math\">β</span> (<span class=\"math\">β = 50</span> and <span class=\"math\">β = 200</span>), find: <div class=\"en-subparts\"><div><b>(a)</b> <span class=\"math\"><i>I</i><sub>E</sub>, <i>V</i><sub>E</sub>,</span> and <span class=\"math\"><i>V</i><sub>B</sub></span></div><div><b>(b)</b> the input resistance <span class=\"math\"><i>R</i><sub>in</sub></span></div><div><b>(c)</b> the voltage gain <span class=\"math\"><i>v</i><sub>o</sub>/<i>v</i><sub>sig</sub></span></div></div>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_123.webp",
          "caption": "原題電路圖 Figure P6.123"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_123_prob.webp",
          "caption": "課本原題 Problem 6.123"
        },
        {
          "src": "./assets/electronics-ch6/p6_123_prob_2.webp",
          "caption": "課本原題 Problem 6.123（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_123_prob_3.webp",
          "caption": "課本原題 Problem 6.123（續 3）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_123_prob.webp",
          "caption": "課本原題 Problem 6.123"
        },
        {
          "src": "./assets/electronics-ch6/p6_123_prob_2.webp",
          "caption": "課本原題 Problem 6.123（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_123_prob_3.webp",
          "caption": "課本原題 Problem 6.123（續 3）"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_123.webp",
          "caption": "原題電路圖 Figure P6.123"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_123_sol.webp",
          "caption": "官方解答手冊 6.123"
        },
        {
          "src": "./assets/electronics-ch6/p6_123_sol_2.webp",
          "caption": "官方解答手冊 6.123（續 2）"
        }
      ],
      "zhTranslation": "在圖 P6.123 所示的射極隨耦器（Emitter Follower）電路中，所使用 BJT 的 <span class=\"math\"><i>β</i></span> 值規格範圍為 <span class=\"math\">50</span> 至 <span class=\"math\">200</span>（對電路設計者而言相當棘手的情況）。試分別針對兩個極端值（<span class=\"math\"><i>β</i> = 50</span> 與 <span class=\"math\"><i>β</i> = 200</span>）求：<br>(a) 直流電流 <span class=\"math\"><i>I</i><sub>E</sub></span> 及直流電壓 <span class=\"math\"><i>V</i><sub>E</sub></span>、<span class=\"math\"><i>V</i><sub>B</sub></span><br>(b) 輸入電阻 <span class=\"math\"><i>R</i><sub>in</sub></span><br>(c) 整體電壓增益 <span class=\"math\"><i>v</i><sub>o</sub> / <i>v</i><sub>sig</sub></span>",
      "zhHint": "此偏壓電路為單電阻 <i>R</i><sub>B</sub> 接至 +3 V，先用射極反射法求 <i>I</i><sub>E</sub> = (3 − 0.7) / [<i>R</i><sub>E</sub> + <i>R</i><sub>B</sub>/(<i>β</i> + 1)]，再依序計算各組 <i>r</i><sub>e</sub>、<i>R</i><sub>in</sub> 與增益。",
      "zhGuide": {
        "concept": "射極隨耦器（CC 組態）雖然電壓增益接近 1 且幾乎不受 <i>β</i> 影響，但若直流偏壓對 <i>β</i> 過於敏感（單電阻偏壓），會大幅改變 <i>I</i><sub>E</sub>、<i>r</i><sub>e</sub> 與輸入電阻 <i>R</i><sub>in</sub>。",
        "steps": [
          {
            "title": "步驟 1：(a) 計算 <i>β</i> = 50 與 <i>β</i> = 200 的直流偏壓",
            "html": "由基極迴路 <span class=\"math\">3 − <i>I</i><sub>B</sub>(100 kΩ) − 0.7 − <i>I</i><sub>E</sub>(1 kΩ) = 0</span> 且 <span class=\"math\"><i>I</i><sub>B</sub> = <i>I</i><sub>E</sub> / (<i>β</i> + 1)</span>，得：<span class=\"math-block\"><i>I</i><sub>E</sub> = <span class=\"frac\"><span>3 − 0.7</span><span>1 + <span class=\"frac\"><span>100</span><span><i>β</i> + 1</span></span></span></span></span>當 <span class=\"math\"><i>β</i> = 50</span> 時：<span class=\"math-block\"><i>I</i><sub>E</sub> = <span class=\"frac\"><span>2.3</span><span>1 + 100/51</span></span> = <b>0.78 mA</b>&emsp;，&emsp;<i>V</i><sub>E</sub> = <i>I</i><sub>E</sub><i>R</i><sub>E</sub> = <b>0.78 V</b>&emsp;，&emsp;<i>V</i><sub>B</sub> = <i>V</i><sub>E</sub> + 0.7 = <b>1.48 V</b></span>當 <span class=\"math\"><i>β</i> = 200</span> 時：<span class=\"math-block\"><i>I</i><sub>E</sub> = <span class=\"frac\"><span>2.3</span><span>1 + 100/201</span></span> = <b>1.54 mA</b>&emsp;，&emsp;<i>V</i><sub>E</sub> = <i>I</i><sub>E</sub><i>R</i><sub>E</sub> = <b>1.54 V</b>&emsp;，&emsp;<i>V</i><sub>B</sub> = <i>V</i><sub>E</sub> + 0.7 = <b>2.24 V</b></span>"
          },
          {
            "title": "步驟 2：(b) 計算兩種 <i>β</i> 值下的輸入電阻 <i>R</i><sub>in</sub>",
            "html": "射極交流總電阻為 <span class=\"math\">1 kΩ ∥ 1 kΩ = 0.5 kΩ = 500 Ω</span>，故：<span class=\"math-block\"><i>R</i><sub>in</sub> = 100 kΩ ∥ (<i>β</i> + 1)[<i>r</i><sub>e</sub> + (1 ∥ 1)] = 100 ∥ (<i>β</i> + 1)(<i>r</i><sub>e</sub> + 0.5)</span>當 <span class=\"math\"><i>β</i> = 50</span> 時：<span class=\"math-block\"><i>r</i><sub>e</sub> = <span class=\"frac\"><span>25 mV</span><span>0.78 mA</span></span> = 32.1 Ω&emsp;⇒&emsp;<i>R</i><sub>in</sub> = 100 ∥ [51 × (0.0321 + 0.5)] = <b>21.3 kΩ</b></span>當 <span class=\"math\"><i>β</i> = 200</span> 時：<span class=\"math-block\"><i>r</i><sub>e</sub> = <span class=\"frac\"><span>25 mV</span><span>1.54 mA</span></span> = 16.2 Ω&emsp;⇒&emsp;<i>R</i><sub>in</sub> = 100 ∥ [201 × (0.0162 + 0.5)] = <b>50.9 kΩ</b></span>"
          },
          {
            "title": "步驟 3：(c) 計算整體電壓增益 <i>v</i><sub>o</sub> / <i>v</i><sub>sig</sub>",
            "html": "利用分壓式 <span class=\"math\"><i>v</i><sub>b</sub> / <i>v</i><sub>sig</sub> = <i>R</i><sub>in</sub> / (<i>R</i><sub>in</sub> + <i>R</i><sub>sig</sub>)</span> 與 <span class=\"math\"><i>v</i><sub>o</sub> / <i>v</i><sub>b</sub> = 500 / (500 + <i>r</i><sub>e</sub>)</span>：<br>當 <span class=\"math\"><i>β</i> = 50</span> 時：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>b</sub></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span>21.3</span><span>21.3 + 10</span></span> = 0.68 V/V&emsp;，&emsp;<span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>b</sub></span></span> = <span class=\"frac\"><span>500</span><span>500 + 32.1</span></span> = 0.94 V/V&emsp;⇒&emsp;<span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = <b>0.64 V/V</b></span>當 <span class=\"math\"><i>β</i> = 200</span> 時：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>b</sub></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span>50.9</span><span>50.9 + 10</span></span> = 0.836 V/V&emsp;，&emsp;<span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>b</sub></span></span> = <span class=\"frac\"><span>500</span><span>500 + 16.2</span></span> = 0.969 V/V&emsp;⇒&emsp;<span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = <b>0.81 V/V</b></span>"
          }
        ],
        "pitfalls": [
          "<b>計算 <i>R</i><sub>in</sub> 時別漏掉偏壓電阻 100 kΩ：</b> 100 kΩ 的上端接 +3 V（交流地），因此必須與從基極看入的電阻 (<i>β</i> + 1)(<i>r</i><sub>e</sub> + 0.5 kΩ) 並聯。",
          "<b>單位一致性：</b> 在代入 <i>r</i><sub>e</sub> + 0.5 時，務必將 <i>r</i><sub>e</sub> 從 Ω 換算為 kΩ（32.1 Ω = 0.0321 kΩ）。"
        ],
        "finalAnswer": "β=50: I_E=0.78 mA, V_E=0.78 V, V_B=1.48 V, R_in=21.3 kΩ, v_o/v_sig=0.64 V/V; β=200: I_E=1.54 mA, V_E=1.54 V, V_B=2.24 V, R_in=50.9 kΩ, v_o/v_sig=0.81 V/V"
      }
    },
    {
      "id": "p6.124",
      "kind": "problem",
      "number": "6.124",
      "section": "6.5",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "共源極 CS",
        "整體電壓增益",
        "厄利效應 r_o"
      ],
      "keywords": "6.124 MOSFET common-source CS overall voltage gain Gv ro 50k RG 10M 共源極 整體電壓增益",
      "enProblem": "Calculate the overall voltage gain <span class=\"math\"><i>G</i><sub>v</sub></span> of a common-source amplifier for which <span class=\"math\"><i>g</i><sub>m</sub> = 5 mA/V</span>, <span class=\"math\"><i>r</i><sub>o</sub> = 50 kΩ</span>, <span class=\"math\"><i>R</i><sub>D</sub> = 10 kΩ</span>, and <span class=\"math\"><i>R</i><sub>G1</sub> ∥ <i>R</i><sub>G2</sub> = 10 MΩ</span>. The amplifier is fed from a signal source with a Thévenin resistance of 1 MΩ, and the amplifier output is coupled to a load resistance of 20 kΩ.",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_124_prob.webp",
          "caption": "課本原題 Problem 6.124"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_124_prob.webp",
          "caption": "課本原題 Problem 6.124"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_124_sol.webp",
          "caption": "官方解答手冊 6.124"
        }
      ],
      "zhTranslation": "計算一共源極（CS）放大器的整體電壓增益 <span class=\"math\"><i>G</i><sub>v</sub></span>，已知 <span class=\"math\"><i>g</i><sub>m</sub> = 5 mA/V</span>、<span class=\"math\"><i>r</i><sub>o</sub> = 50 kΩ</span>、<span class=\"math\"><i>R</i><sub>D</sub> = 10 kΩ</span> 及 <span class=\"math\"><i>R</i><sub>G1</sub> ∥ <i>R</i><sub>G2</sub> = 10 MΩ</span>。此放大器由戴維寧電阻為 <span class=\"math\">1 MΩ</span> 的訊號源驅動，並於輸出端耦合至 <span class=\"math\">20 kΩ</span> 的負載電阻。",
      "zhHint": "直接套用標準 CS 放大器含輸入分壓與輸出並聯等效電阻的總增益公式：<i>G</i><sub>v</sub> = −[<i>R</i><sub>in</sub> / (<i>R</i><sub>in</sub> + <i>R</i><sub>sig</sub>)] <i>g</i><sub>m</sub>(<i>R</i><sub>D</sub> ∥ <i>R</i><sub>L</sub> ∥ <i>r</i><sub>o</sub>)。",
      "zhGuide": {
        "concept": "離散式 MOSFET 共源極（CS）放大器的整體電壓增益由輸入端閘極偏壓電阻與訊號源內阻的分壓比，乘上汲極端 <i>R</i><sub>D</sub>、<i>R</i><sub>L</sub> 與 <i>r</i><sub>o</sub> 三者並聯的共源極增益共同決定。",
        "steps": [
          {
            "title": "步驟 1：寫出整體電壓增益公式並代入參數",
            "html": "參考課本 Fig. 6.57(c) 的 CS 放大器小訊號等效電路，其輸入電阻 <span class=\"math\"><i>R</i><sub>in</sub> = <i>R</i><sub>G</sub> = <i>R</i><sub>G1</sub> ∥ <i>R</i><sub>G2</sub> = 10 MΩ</span>，整體電壓增益為：<span class=\"math-block\"><i>G</i><sub>v</sub> = −<span class=\"frac\"><span><i>R</i><sub>in</sub></span><span><i>R</i><sub>in</sub> + <i>R</i><sub>sig</sub></span></span> <i>g</i><sub>m</sub>(<i>R</i><sub>D</sub> ∥ <i>R</i><sub>L</sub> ∥ <i>r</i><sub>o</sub>) = −<span class=\"frac\"><span><i>R</i><sub>G</sub></span><span><i>R</i><sub>G</sub> + <i>R</i><sub>sig</sub></span></span> <i>g</i><sub>m</sub>(<i>R</i><sub>D</sub> ∥ <i>R</i><sub>L</sub> ∥ <i>r</i><sub>o</sub>)</span>"
          },
          {
            "title": "步驟 2：計算數值結果",
            "html": "代入 <span class=\"math\"><i>R</i><sub>G</sub> = 10 MΩ</span>、<span class=\"math\"><i>R</i><sub>sig</sub> = 1 MΩ</span>、<span class=\"math\"><i>g</i><sub>m</sub> = 5 mA/V</span>、<span class=\"math\"><i>R</i><sub>D</sub> = 10 kΩ</span>、<span class=\"math\"><i>r</i><sub>o</sub> = 50 kΩ</span>、<span class=\"math\"><i>R</i><sub>L</sub> = 20 kΩ</span>：<span class=\"math-block\"><i>G</i><sub>v</sub> = −<span class=\"frac\"><span>10</span><span>10 + 1</span></span> × 5 × (10 ∥ 50 ∥ 20) = −<span class=\"frac\"><span>10</span><span>11</span></span> × 5 × 5.882 = <b>−26.7 V/V</b></span>"
          }
        ],
        "pitfalls": [
          "<b>別忘記輸入端的 10 MΩ 與 1 MΩ 分壓：</b> MOSFET 閘極電流雖為零，但偏壓分壓電阻 <i>R</i><sub>G1</sub> ∥ <i>R</i><sub>G2</sub> 仍會與高內阻訊號源 <i>R</i><sub>sig</sub> = 1 MΩ 形成 10/11 的衰減。",
          "<b>三電阻並聯計算：</b> 10 ∥ 50 ∥ 20 = 1 / (0.1 + 0.02 + 0.05) = 1 / 0.17 = 5.882 kΩ。"
        ],
        "finalAnswer": "G_v = −26.7 V/V"
      }
    },
    {
      "id": "p6.125",
      "kind": "problem",
      "number": "6.125",
      "section": "6.5",
      "ready": true,
      "essential": false,
      "design": true,
      "difficulty": 1,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "PMOS 共源極",
        "直流偏壓設計",
        "飽和區擺幅限制"
      ],
      "keywords": "6.125 PMOS CS amplifier RS RD saturation swing Vtp -0.75 VOV 0.25 共源極 飽和區 擺幅",
      "enProblem": "The PMOS transistor in the CS amplifier of Fig. P6.125 has <span class=\"math\"><i>V</i><sub>tp</sub> = −0.75 V</span> and a very large <span class=\"math\">|<i>V</i><sub>A</sub>|</span>. <div class=\"en-subparts\"><div><b>(a)</b> Select a value for <span class=\"math\"><i>R</i><sub>S</sub></span> to bias the transistor at <span class=\"math\"><i>I</i><sub>D</sub> = 0.5 mA</span> and <span class=\"math\">|<i>V</i><sub>ov</sub>| = 0.25 V</span>. Assume <span class=\"math\"><i>v</i><sub>sig</sub></span> to have a zero dc component.</div><div><b>(b)</b> Select a value for <span class=\"math\"><i>R</i><sub>D</sub></span> that results in <span class=\"math\"><i>G</i><sub>v</sub> = −12 V/V</span>.</div><div><b>(c)</b> Find the largest sinusoid <span class=\"math\"><i>v̂</i><sub>sig</sub></span> that the amplifier can handle while remaining in the saturation region. What is the corresponding signal at the output?</div><div><b>(d)</b> If, to obtain reasonably linear operation, <span class=\"math\"><i>v̂</i><sub>sig</sub></span> is limited to 50 mV, what value can <span class=\"math\"><i>R</i><sub>D</sub></span> be increased to while maintaining saturation-region operation? What is the new value of <span class=\"math\"><i>G</i><sub>v</sub></span>?</div></div>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_125.webp",
          "caption": "原題電路圖 Figure P6.125"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_125_prob.webp",
          "caption": "課本原題 Problem 6.125"
        },
        {
          "src": "./assets/electronics-ch6/p6_125_prob_2.webp",
          "caption": "課本原題 Problem 6.125（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_125_prob.webp",
          "caption": "課本原題 Problem 6.125"
        },
        {
          "src": "./assets/electronics-ch6/p6_125_prob_2.webp",
          "caption": "課本原題 Problem 6.125（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_125.webp",
          "caption": "原題電路圖 Figure P6.125"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_125_sol.webp",
          "caption": "官方解答手冊 6.125"
        },
        {
          "src": "./assets/electronics-ch6/p6_125_sol_2.webp",
          "caption": "官方解答手冊 6.125（續 2）"
        }
      ],
      "zhTranslation": "圖 P6.125 共源極（CS）放大器中的 PMOS 電晶體具有 <span class=\"math\"><i>V</i><sub>tp</sub> = −0.75 V</span>，且 <span class=\"math\">|<i>V</i><sub>A</sub>|</span> 極大（可忽略厄利效應）。<br>(a) 選擇一電阻值 <span class=\"math\"><i>R</i><sub>S</sub></span> 使電晶體偏壓於 <span class=\"math\"><i>I</i><sub>D</sub> = 0.5 mA</span> 與 <span class=\"math\">|<i>V</i><sub>OV</sub>| = 0.25 V</span>。假設 <span class=\"math\"><i>v</i><sub>sig</sub></span> 的直流平均值為零。<br>(b) 選擇一電阻值 <span class=\"math\"><i>R</i><sub>D</sub></span> 使整體電壓增益 <span class=\"math\"><i>G</i><sub>v</sub> = −12 V/V</span>。<br>(c) 試求放大器仍維持在飽和區操作時所能處理的最大正弦訊號振幅 <span class=\"math\"><i>v̂</i><sub>sig</sub></span>，並求對應的輸出訊號振幅。<br>(d) 若為了獲得合理的線性度而將 <span class=\"math\"><i>v̂</i><sub>sig</sub></span> 限制在 <span class=\"math\">50 mV</span>，則在維持飽和區操作的前提下，<span class=\"math\"><i>R</i><sub>D</sub></span> 最大可增加至多少？此時新的 <span class=\"math\"><i>G</i><sub>v</sub></span> 為何？",
      "zhHint": "PMOS 飽和條件為 <i>v</i><sub>D</sub> ≤ <i>v</i><sub>G</sub> + |<i>V</i><sub>tp</sub>|；當訊號達到負半周峰值 <i>v</i><sub>Gmin</sub> = −<i>v̂</i><sub>sig</sub> 時，輸出 <i>v</i><sub>D</sub> 會上升至最高點 <i>V</i><sub>D</sub> + |<i>G</i><sub>v</sub>|<i>v̂</i><sub>sig</sub>，兩者最容易在此點跨入線性區。",
      "zhGuide": {
        "concept": "PMOS 共源極放大器的偏壓與最大擺幅設計：極大 <i>|V</i><sub>A</sub>| 下 <i>G</i><sub>v</sub> = −<i>g</i><sub>m</sub><i>R</i><sub>D</sub>；進入線性區（三極體區）的極限發生在輸入 <i>v</i><sub>G</sub> 最低、輸出 <i>v</i><sub>D</sub> 最高之瞬間，須滿足 <i>v̂</i><sub>D</sub> ≤ <i>v̌</i><sub>G</sub> + |<i>V</i><sub>tp</sub>|。",
        "steps": [
          {
            "title": "步驟 1：(a) 設計源極電阻 <i>R</i><sub>S</sub>",
            "html": "由 <span class=\"math\">|<i>V</i><sub>OV</sub>| = 0.25 V</span> 可得 <span class=\"math\"><i>V</i><sub>SG</sub> = |<i>V</i><sub>tp</sub>| + |<i>V</i><sub>OV</sub>| = 0.75 + 0.25 = 1 V</span>。因閘極直流接地（<span class=\"math\"><i>V</i><sub>G</sub> = 0 V</span>），故 <span class=\"math\"><i>V</i><sub>S</sub> = <i>V</i><sub>SG</sub> = +1 V</span>：<span class=\"math-block\"><i>I</i><sub>D</sub> = <span class=\"frac\"><span>2.5 − 1</span><span><i>R</i><sub>S</sub></span></span> = 0.5 mA&emsp;⇒&emsp;<i>R</i><sub>S</sub> = <span class=\"frac\"><span>1.5</span><span>0.5</span></span> = <b>3 kΩ</b></span>"
          },
          {
            "title": "步驟 2：(b) 設計汲極電阻 <i>R</i><sub>D</sub>",
            "html": "電晶體轉導與無負載 CS 增益為：<span class=\"math-block\"><i>g</i><sub>m</sub> = <span class=\"frac\"><span>2<i>I</i><sub>D</sub></span><span>|<i>V</i><sub>OV</sub>|</span></span> = <span class=\"frac\"><span>2 × 0.5</span><span>0.25</span></span> = 4 mA/V</span><span class=\"math-block\"><i>G</i><sub>v</sub> = −<i>g</i><sub>m</sub><i>R</i><sub>D</sub>&emsp;⇒&emsp;−12 = −4<i>R</i><sub>D</sub>&emsp;⇒&emsp;<i>R</i><sub>D</sub> = <b>3 kΩ</b></span>"
          },
          {
            "title": "步驟 3：(c) 求維持飽和區的最大正弦輸入與輸出振幅",
            "html": "直流汲極電壓為 <span class=\"math\"><i>V</i><sub>D</sub> = −2.5 + <i>I</i><sub>D</sub><i>R</i><sub>D</sub> = −2.5 + 0.5 × 3 = −1 V</span>。當輸入正弦訊號降至負峰 <span class=\"math\"><i>v</i><sub>Gmin</sub> = −<i>v̂</i><sub>sig</sub></span> 時，汲極電壓升至最高點 <span class=\"math\"><i>v̂</i><sub>D</sub> = <i>V</i><sub>D</sub> + |<i>G</i><sub>v</sub>|<i>v̂</i><sub>sig</sub></span>。維持飽和區須滿足：<span class=\"math-block\"><i>v̂</i><sub>D</sub> ≤ <i>v̌</i><sub>G</sub> + |<i>V</i><sub>tp</sub>|&emsp;⇒&emsp;−1 + 12<i>v̂</i><sub>sig</sub> ≤ −<i>v̂</i><sub>sig</sub> + 0.75</span><span class=\"math-block\">13<i>v̂</i><sub>sig</sub> = 1.75&emsp;⇒&emsp;<i>v̂</i><sub>sig</sub> = <b>0.135 V (135 mV)</b>&emsp;，&emsp;<i>v̂</i><sub>d</sub> = |<i>G</i><sub>v</sub>|<i>v̂</i><sub>sig</sub> = 12 × 0.135 = <b>1.62 V</b></span>"
          },
          {
            "title": "步驟 4：(d) 當 <i>v̂</i><sub>sig</sub> = 50 mV 時的最大 <i>R</i><sub>D</sub> 與新增益",
            "html": "將 <span class=\"math\"><i>V</i><sub>D</sub> = −2.5 + 0.5<i>R</i><sub>D</sub></span> 與 <span class=\"math\">|<i>G</i><sub>v</sub>| = 4<i>R</i><sub>D</sub></span> 代入飽和邊界條件（<span class=\"math\"><i>v̂</i><sub>sig</sub> = 0.05 V</span>）：<span class=\"math-block\">−2.5 + 0.5<i>R</i><sub>D</sub> + 4<i>R</i><sub>D</sub> × 0.05 = −0.05 + 0.75</span><span class=\"math-block\">0.7<i>R</i><sub>D</sub> = 3.2&emsp;⇒&emsp;<i>R</i><sub>D</sub> ≈ <b>4.6 kΩ</b>&emsp;，&emsp;<i>G</i><sub>v</sub> = −<i>g</i><sub>m</sub><i>R</i><sub>D</sub> = −4 × 4.6 = <b>−18.4 V/V</b></span>"
          }
        ],
        "pitfalls": [
          "<b>PMOS 的飽和區方向別寫反：</b> NMOS 是 <i>v</i><sub>D</sub> ≥ <i>v</i><sub>G</sub> − <i>V</i><sub>tn</sub>，而 PMOS 則是 <i>v</i><sub>D</sub> ≤ <i>v</i><sub>G</sub> + |<i>V</i><sub>tp</sub>|（汲極不能比閘極高超過 |<i>V</i><sub>tp</sub>|）。",
          "<b>注意 <i>R</i><sub>D</sub> 同時影響直流與交流：</b> 第 (d) 小題提高 <i>R</i><sub>D</sub> 不只會增加交流擺幅 |<i>G</i><sub>v</sub>|<i>v̂</i><sub>sig</sub>，同時也會把靜態工作點 <i>V</i><sub>D</sub> 往上拉高。"
        ],
        "finalAnswer": "(a) R_S = 3 kΩ; (b) R_D = 3 kΩ; (c) v̂_sig = 0.135 V, v̂_d = 1.62 V; (d) R_D = 4.6 kΩ, G_v = −18.4 V/V"
      }
    },
    {
      "id": "p6.126",
      "kind": "problem",
      "number": "6.126",
      "section": "6.5",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "CS-CG 串級",
        "共閘極阻抗匹配",
        "同軸電纜終端"
      ],
      "keywords": "6.126 MOSFET CS CG coaxial cable 50 ohm termination gm2 20 mA/V RD 10k 共源極 共閘極 阻抗匹配",
      "enProblem": "Figure P6.126 shows a scheme for coupling and amplifying a high-frequency pulse signal. The circuit uses two MOSFETs whose bias details are not shown and a 50-Ω coaxial cable. Transistor <span class=\"math\"><i>Q</i><sub>1</sub></span> operates as a CS amplifier and <span class=\"math\"><i>Q</i><sub>2</sub></span> as a CG amplifier. For proper operation, transistor <span class=\"math\"><i>Q</i><sub>2</sub></span> is required to present a 50-Ω resistance to the cable. This situation is known as “proper termination” of the cable and ensures that there will be no signal reflection coming back on the cable. When the cable is properly terminated, its input resistance is 50 Ω. What must <span class=\"math\"><i>g</i><sub>m2</sub></span> be? If <span class=\"math\"><i>Q</i><sub>1</sub></span> is biased at the same point as <span class=\"math\"><i>Q</i><sub>2</sub></span>, what is the amplitude of the current pulses in the drain of <span class=\"math\"><i>Q</i><sub>1</sub></span>? What is the amplitude of the voltage pulses at the drain of <span class=\"math\"><i>Q</i><sub>1</sub></span>? What value of <span class=\"math\"><i>R</i><sub>D</sub></span> is required to provide 1-V pulses at the drain of <span class=\"math\"><i>Q</i><sub>2</sub></span>?",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_126.webp",
          "caption": "原題電路圖 Figure P6.126"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_126_prob.webp",
          "caption": "課本原題 Problem 6.126"
        },
        {
          "src": "./assets/electronics-ch6/p6_126_prob_2.webp",
          "caption": "課本原題 Problem 6.126（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_126_prob_3.webp",
          "caption": "課本原題 Problem 6.126（續 3）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_126_prob.webp",
          "caption": "課本原題 Problem 6.126"
        },
        {
          "src": "./assets/electronics-ch6/p6_126_prob_2.webp",
          "caption": "課本原題 Problem 6.126（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_126_prob_3.webp",
          "caption": "課本原題 Problem 6.126（續 3）"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_126.webp",
          "caption": "原題電路圖 Figure P6.126"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_126_sol.webp",
          "caption": "官方解答手冊 6.126"
        },
        {
          "src": "./assets/electronics-ch6/p6_126_sol_2.webp",
          "caption": "官方解答手冊 6.126（續 2）"
        }
      ],
      "zhTranslation": "圖 P6.126 顯示一種耦合並放大高頻脈波訊號的架構。此電路使用兩個 MOSFET（偏壓細節未繪出）以及一條 <span class=\"math\">50 Ω</span> 同軸電纜。電晶體 <span class=\"math\"><i>Q</i><sub>1</sub></span> 操作為共源極（CS）放大器，<span class=\"math\"><i>Q</i><sub>2</sub></span> 操作為共閘極（CG）放大器。為確保正常運作，電晶體 <span class=\"math\"><i>Q</i><sub>2</sub></span> 必須對電纜呈現 <span class=\"math\">50 Ω</span> 的輸入電阻，此即電纜的「適當終端匹配（Proper Termination）」，可避免訊號沿電纜反射回來。當電纜獲得適當終端匹配時，其輸入端電阻亦為 <span class=\"math\">50 Ω</span>。試求：<span class=\"math\"><i>g</i><sub>m2</sub></span> 必須為何？若 <span class=\"math\"><i>Q</i><sub>1</sub></span> 偏壓於與 <span class=\"math\"><i>Q</i><sub>2</sub></span> 相同的工作點，則 <span class=\"math\"><i>Q</i><sub>1</sub></span> 汲極電流脈波的振幅為何？<span class=\"math\"><i>Q</i><sub>1</sub></span> 汲極電壓脈波的振幅為何？欲在 <span class=\"math\"><i>Q</i><sub>2</sub></span> 汲極得到 <span class=\"math\">1 V</span> 的輸出脈波，電阻 <span class=\"math\"><i>R</i><sub>D</sub></span> 須為何值？",
      "zhHint": "忽略 <i>r</i><sub>o</sub> 時，共閘極級 <i>Q</i><sub>2</sub> 由源極看入的輸入電阻為 1/<i>g</i><sub>m2</sub>；先求出 <i>g</i><sub>m2</sub> = <i>g</i><sub>m1</sub>，再由圖中 5 mV 輸入脈波一路推算電流與電壓。",
      "zhGuide": {
        "concept": "利用共閘極（CG）組態的低輸入電阻 <i>R</i><sub>i2</sub> = 1/<i>g</i><sub>m2</sub> 作為 50 Ω 傳輸線的終端匹配負載，使 <i>Q</i><sub>1</sub> 的訊號電流無反射地全部傳送至 <i>Q</i><sub>2</sub> 的汲極電阻 <i>R</i><sub>D</sub> 上產生高增益輸出。",
        "steps": [
          {
            "title": "步驟 1：由終端匹配條件求 <i>g</i><sub>m2</sub>",
            "html": "共閘極（CG）放大器從源極看入之輸入電阻為 <span class=\"math\"><i>R</i><sub>i2</sub> = 1 / <i>g</i><sub>m2</sub></span>，欲匹配 50 Ω 同軸電纜：<span class=\"math-block\"><i>R</i><sub>i2</sub> = <span class=\"frac\"><span>1</span><span><i>g</i><sub>m2</sub></span></span> = 50 Ω&emsp;⇒&emsp;<i>g</i><sub>m2</sub> = <span class=\"frac\"><span>1</span><span>50</span></span> A/V = <b>20 mA/V</b></span>"
          },
          {
            "title": "步驟 2：求 <i>Q</i><sub>1</sub> 汲極電流脈波與電壓脈波振幅",
            "html": "因 <span class=\"math\"><i>Q</i><sub>1</sub></span> 與 <span class=\"math\"><i>Q</i><sub>2</sub></span> 偏壓於相同工作點，故 <span class=\"math\"><i>g</i><sub>m1</sub> = <i>g</i><sub>m2</sub> = 20 mA/V</span>。由圖 P6.126 可知輸入脈波振幅為 <span class=\"math\">5 mV</span>：<span class=\"math-block\"><i>i</i><sub>d1</sub> = <i>g</i><sub>m1</sub> × 5 mV = 20 × 0.005 = <b>0.1 mA</b></span>因同軸電纜適當終端匹配後對 <span class=\"math\"><i>Q</i><sub>1</sub></span> 汲極呈現 <span class=\"math\">50 Ω</span> 電阻，故 <span class=\"math\"><i>Q</i><sub>1</sub></span> 汲極電壓脈波振幅為：<span class=\"math-block\">|<i>v</i><sub>d1</sub>| = <i>i</i><sub>d1</sub> × 50 Ω = 0.1 mA × 50 Ω = <b>5 mV</b></span>"
          },
          {
            "title": "步驟 3：求輸出 1 V 脈波所需的 <i>R</i><sub>D</sub>",
            "html": "電流脈波 <span class=\"math\"><i>i</i><sub>d1</sub> = 0.1 mA</span> 經由電纜全部流入 <span class=\"math\"><i>Q</i><sub>2</sub></span> 源極並從汲極流出流過 <span class=\"math\"><i>R</i><sub>D</sub></span>，欲得 <span class=\"math\">1 V</span> 輸出脈波：<span class=\"math-block\"><i>v</i><sub>o</sub> = <i>i</i><sub>d1</sub><i>R</i><sub>D</sub> = 1 V&emsp;⇒&emsp;<i>R</i><sub>D</sub> = <span class=\"frac\"><span>1 V</span><span>0.1 mA</span></span> = <b>10 kΩ</b></span>"
          }
        ],
        "pitfalls": [
          "<b>看圖抓數值：</b> 題目文字未寫出輸入脈波幅度，必須從圖 P6.126 左下角讀取輸入脈波振幅為 5 mV。",
          "<b>為什麼 <i>Q</i><sub>1</sub> 汲極電壓與輸入相同都是 5 mV？</b> 因為 <i>Q</i><sub>1</sub> 跨導為 <i>g</i><sub>m1</sub> 而負載為 1/<i>g</i><sub>m2</sub> = 1/<i>g</i><sub>m1</sub>，所以第一級的電壓增益大小剛好是 −<i>g</i><sub>m1</sub>(1/<i>g</i><sub>m2</sub>) = −1 V/V。"
        ],
        "finalAnswer": "g_m2 = 20 mA/V, i_d1 = 0.1 mA, |v_d1| = 5 mV, R_D = 10 kΩ"
      }
    },
    {
      "id": "p6.127",
      "kind": "problem",
      "number": "6.127",
      "section": "6.5",
      "ready": true,
      "essential": false,
      "design": true,
      "difficulty": 1,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "並聯回授放大器",
        "分壓偏壓與 r_o",
        "小訊號推導"
      ],
      "keywords": "6.127 MOSFET shunt feedback inverting op amp VA 60 V gm ro gain -3.65 並聯回授 反相放大器 厄利效應",
      "enProblem": "The MOSFET in the amplifier circuit of Fig. P6.127 has <span class=\"math\"><i>V</i><sub>t</sub> = 0.6 V</span>, <span class=\"math\"><i>k</i><sub>n</sub> = 5 mA/V<sup>2</sup></span>, and <span class=\"math\"><i>V</i><sub>A</sub> = 60 V</span>. The signal <span class=\"math\"><i>v</i><sub>sig</sub></span> has a zero average. <div class=\"en-subparts\"><div><b>(a)</b> It is required to bias the transistor to operate at an overdrive voltage <span class=\"math\"><i>V</i><sub>OV</sub> = 0.2 V</span>. What must the dc voltage at the drain be? Calculate the dc drain current <span class=\"math\"><i>I</i><sub>D</sub></span> taking into account <span class=\"math\"><i>V</i><sub>A</sub></span>. Now, what value must the drain resistance <span class=\"math\"><i>R</i><sub>D</sub></span> have?</div><div><b>(b)</b> Calculate the values of <span class=\"math\"><i>g</i><sub>m</sub></span> and <span class=\"math\"><i>r</i><sub>o</sub></span> at the bias point established in (a).</div><div><b>(c)</b> Using the small-signal equivalent circuit of the amplifier, show that the voltage gain is given by <span class=\"math\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = −<span class=\"frac\"><span><span class=\"frac\"><span><i>R</i><sub>2</sub></span><span><i>R</i><sub>1</sub></span></span></span><span>1 + <span class=\"frac\"><span><i>R</i><sub>2</sub></span><span><i>R</i><sub>1</sub></span></span> + <span class=\"frac\"><span>1</span><span><i>g</i><sub>m</sub>(<i>R</i><sub>D</sub> ∥ <i>r</i><sub>o</sub> ∥ <i>R</i><sub>2</sub>)(1 − <span class=\"frac\"><span>1</span><span><i>g</i><sub>m</sub><i>R</i><sub>2</sub></span></span>)</span></span></span></span></span> and find the value of the gain.</div></div><p>P.S. This feedback amplifier and the gain expression should remind you of an op amp utilized in the inverting configuration. We will study feedback formally in Chapter 10.</p>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_127.webp",
          "caption": "原題電路圖 Figure P6.127"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_127_prob.webp",
          "caption": "課本原題 Problem 6.127"
        },
        {
          "src": "./assets/electronics-ch6/p6_127_prob_2.webp",
          "caption": "課本原題 Problem 6.127（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_127_prob.webp",
          "caption": "課本原題 Problem 6.127"
        },
        {
          "src": "./assets/electronics-ch6/p6_127_prob_2.webp",
          "caption": "課本原題 Problem 6.127（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_127.webp",
          "caption": "原題電路圖 Figure P6.127"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_127_sol.webp",
          "caption": "官方解答手冊 6.127"
        },
        {
          "src": "./assets/electronics-ch6/p6_127_sol_2.webp",
          "caption": "官方解答手冊 6.127（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_127_sol_3.webp",
          "caption": "官方解答手冊 6.127（續 3）"
        },
        {
          "src": "./assets/electronics-ch6/p6_127_sol_fig.webp",
          "caption": "官方解答附圖（Problem 6.127）"
        }
      ],
      "zhTranslation": "圖 P6.127 放大器電路中的 MOSFET 參數為 <span class=\"math\"><i>V</i><sub>t</sub> = 0.6 V</span>、<span class=\"math\"><i>k</i><sub>n</sub> = 5 mA/V<sup>2</sup></span> 與 <span class=\"math\"><i>V</i><sub>A</sub> = 60 V</span>，輸入訊號 <span class=\"math\"><i>v</i><sub>sig</sub></span> 的平均值為零。<br>(a) 要求將電晶體偏壓於過驅動電壓 <span class=\"math\"><i>V</i><sub>OV</sub> = 0.2 V</span>，試求汲極的直流電壓 <span class=\"math\"><i>V</i><sub>D</sub></span>、計入 <span class=\"math\"><i>V</i><sub>A</sub></span> 影響的直流汲極電流 <span class=\"math\"><i>I</i><sub>D</sub></span>，以及汲極電阻 <span class=\"math\"><i>R</i><sub>D</sub></span> 必須為何值？<br>(b) 計算在 (a) 所建立偏壓點下的 <span class=\"math\"><i>g</i><sub>m</sub></span> 與 <span class=\"math\"><i>r</i><sub>o</sub></span>。<br>(c) 利用放大器的小訊號等效電路，證明其電壓增益為：<br><span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = − <span class=\"frac\"><span><i>R</i><sub>2</sub> / <i>R</i><sub>1</sub></span><span>1 + <span class=\"frac\"><span>1 + <i>R</i><sub>2</sub> / <i>R</i><sub>1</sub></span><span><i>g</i><sub>m</sub>(<i>R</i><sub>D</sub> ∥ <i>r</i><sub>o</sub> ∥ <i>R</i><sub>2</sub>)(1 − 1/<i>g</i><sub>m</sub><i>R</i><sub>2</sub>)</span></span></span></span></span>並求出此增益的數值。",
      "zhHint": "直流時閘極電流為零，<i>R</i><sub>1</sub> 與 <i>R</i><sub>2</sub> 構成單純分壓器決定 <i>V</i><sub>D</sub>；交流推導可用節點法寫輸出電流方程式得 <i>v</i><sub>o</sub>(<i>v</i><sub>gs</sub>)，再以重疊定理寫出 <i>v</i><sub>gs</sub>(<i>v</i><sub>sig</sub>, <i>v</i><sub>o</sub>) 聯立消去 <i>v</i><sub>gs</sub>。",
      "zhGuide": {
        "concept": "此汲極至閘極的電阻回授結構即「並聯-並聯負回授反相放大器」，當開迴路增益 <i>A</i> 足夠大時，閉迴路增益逼近理想反相運算放大器的 −<i>R</i><sub>2</sub>/<i>R</i><sub>1</sub>。",
        "steps": [
          {
            "title": "步驟 1：(a) 求直流工作點 <i>V</i><sub>D</sub>、<i>I</i><sub>D</sub> 與 <i>R</i><sub>D</sub>",
            "html": "由 <span class=\"math\"><i>V</i><sub>GS</sub> = <i>V</i><sub>t</sub> + <i>V</i><sub>OV</sub> = 0.6 + 0.2 = 0.8 V</span> 及 <span class=\"math\"><i>R</i><sub>1</sub> = 0.5 MΩ</span>、<span class=\"math\"><i>R</i><sub>2</sub> = 2 MΩ</span> 分壓關係：<span class=\"math-block\"><i>V</i><sub>GS</sub> = <i>V</i><sub>D</sub> <span class=\"frac\"><span><i>R</i><sub>1</sub></span><span><i>R</i><sub>1</sub> + <i>R</i><sub>2</sub></span></span> = <i>V</i><sub>D</sub> <span class=\"frac\"><span>0.5</span><span>0.5 + 2</span></span>&emsp;⇒&emsp;<i>V</i><sub>D</sub> = 5<i>V</i><sub>GS</sub> = <b>4 V</b></span>計入 <span class=\"math\"><i>V</i><sub>A</sub> = 60 V</span>（此處 <span class=\"math\"><i>V</i><sub>DS</sub> = <i>V</i><sub>D</sub> = 4 V</span>）：<span class=\"math-block\"><i>I</i><sub>D</sub> = <span class=\"frac\"><span>1</span><span>2</span></span><i>k</i><sub>n</sub><i>V</i><sub>OV</sub><sup>2</sup>(1 + <span class=\"frac\"><span><i>V</i><sub>DS</sub></span><span><i>V</i><sub>A</sub></span></span>) = <span class=\"frac\"><span>1</span><span>2</span></span> × 5 × 0.2<sup>2</sup> × (1 + <span class=\"frac\"><span>4</span><span>60</span></span>) = <b>0.1066 mA ≈ 0.107 mA</b></span>分壓器支路電流 <span class=\"math\"><i>I</i> = 4 V / 2.5 MΩ = 0.0016 mA</span>，故流過 <span class=\"math\"><i>R</i><sub>D</sub></span> 之總電流約 <span class=\"math\">0.1066 + 0.0016 ≃ 0.108 mA</span>：<span class=\"math-block\"><i>R</i><sub>D</sub> = <span class=\"frac\"><span><i>V</i><sub>DD</sub> − <i>V</i><sub>D</sub></span><span>0.108 mA</span></span> = <span class=\"frac\"><span>10 − 4</span><span>0.108</span></span> = <b>55.6 kΩ</b></span>"
          },
          {
            "title": "步驟 2：(b) 求小訊號參數 <i>g</i><sub>m</sub> 與 <i>r</i><sub>o</sub>",
            "html": "注意因 <span class=\"math\"><i>I</i><sub>D</sub></span> 已含 (1 + <i>V</i><sub>DS</sub>/<i>V</i><sub>A</sub>) 因子，實務上使用 <span class=\"math\">2<i>I</i><sub>D</sub> / <i>V</i><sub>OV</sub></span> 計算：<span class=\"math-block\"><i>g</i><sub>m</sub> = <span class=\"frac\"><span>2<i>I</i><sub>D</sub></span><span><i>V</i><sub>OV</sub></span></span> = <span class=\"frac\"><span>2 × 0.107</span><span>0.2</span></span> = <b>1.07 mA/V</b>&emsp;，&emsp;<i>r</i><sub>o</sub> = <span class=\"frac\"><span><i>V</i><sub>A</sub></span><span><i>I</i><sub>D</sub></span></span> = <span class=\"frac\"><span>60</span><span>0.107</span></span> = <b>561 kΩ</b></span>"
          },
          {
            "title": "步驟 3：(c) 推導小訊號電壓增益並代入求值",
            "html": "對混合-<i>π</i> 等效電路之輸出節點列 KCL：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>R</i><sub>D</sub></span></span> + <span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>r</i><sub>o</sub></span></span> + <span class=\"frac\"><span><i>v</i><sub>o</sub> − <i>v</i><sub>gs</sub></span><span><i>R</i><sub>2</sub></span></span> + <i>g</i><sub>m</sub><i>v</i><sub>gs</sub> = 0&emsp;⇒&emsp;<i>v</i><sub>o</sub> = −<i>g</i><sub>m</sub>(<i>R</i><sub>D</sub> ∥ <i>r</i><sub>o</sub> ∥ <i>R</i><sub>2</sub>)(1 − <span class=\"frac\"><span>1</span><span><i>g</i><sub>m</sub><i>R</i><sub>2</sub></span></span>)<i>v</i><sub>gs</sub> = −<i>A</i><i>v</i><sub>gs</sub></span>利用重疊定理將 <span class=\"math\"><i>v</i><sub>gs</sub></span> 表為 <span class=\"math\"><i>v</i><sub>sig</sub></span> 與 <span class=\"math\"><i>v</i><sub>o</sub></span> 的線性組合：<span class=\"math-block\"><i>v</i><sub>gs</sub> = <i>v</i><sub>sig</sub> <span class=\"frac\"><span><i>R</i><sub>2</sub></span><span><i>R</i><sub>1</sub> + <i>R</i><sub>2</sub></span></span> + <i>v</i><sub>o</sub> <span class=\"frac\"><span><i>R</i><sub>1</sub></span><span><i>R</i><sub>1</sub> + <i>R</i><sub>2</sub></span></span></span>代回並整理得：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span>−<i>A</i> <span class=\"frac\"><span><i>R</i><sub>2</sub></span><span><i>R</i><sub>1</sub> + <i>R</i><sub>2</sub></span></span></span><span>1 + <i>A</i> <span class=\"frac\"><span><i>R</i><sub>1</sub></span><span><i>R</i><sub>1</sub> + <i>R</i><sub>2</sub></span></span></span></span> = −<span class=\"frac\"><span><i>R</i><sub>2</sub> / <i>R</i><sub>1</sub></span><span>1 + <span class=\"frac\"><span>1 + <i>R</i><sub>2</sub> / <i>R</i><sub>1</sub></span><span><i>g</i><sub>m</sub>(<i>R</i><sub>D</sub> ∥ <i>r</i><sub>o</sub> ∥ <i>R</i><sub>2</sub>)(1 − 1/<i>g</i><sub>m</sub><i>R</i><sub>2</sub>)</span></span></span></span></span>代入數值（<span class=\"math\"><i>R</i><sub>2</sub>/<i>R</i><sub>1</sub> = 2/0.5 = 4</span>）：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = −<span class=\"frac\"><span>4</span><span>1 + <span class=\"frac\"><span>5</span><span>1.07(55.6 ∥ 561 ∥ 2000)(1 − 1/(1.07 × 2000))</span></span></span></span> = −<span class=\"frac\"><span>4</span><span>1 + 5/52.8</span></span> = <b>−3.65 V/V</b></span>"
          }
        ],
        "pitfalls": [
          "<b>計算 <i>R</i><sub>D</sub> 時別忘了分壓器電流：</b> 雖然 1.6 μA 很小，但題目明確給出高阻值 <i>R</i><sub>1</sub>、<i>R</i><sub>2</sub>，官方解答將流經 <i>R</i><sub>D</sub> 的電流計為 0.1066 + 0.0016 = 0.108 mA。",
          "<b>重疊定理求 <i>v</i><sub>gs</sub> 是關鍵：</b> 因為閘極為斷路，<i>v</i><sub>gs</sub> 單純是 <i>v</i><sub>sig</sub> 與 <i>v</i><sub>o</sub> 透過 <i>R</i><sub>1</sub>、<i>R</i><sub>2</sub> 的分壓疊加，這能讓推導大幅簡化。"
        ],
        "finalAnswer": "(a) V_D = 4 V, I_D = 0.1066 mA (≈ 0.107 mA), R_D = 55.6 kΩ; (b) g_m = 1.07 mA/V, r_o = 561 kΩ; (c) v_o/v_sig = −3.65 V/V"
      }
    },
    {
      "id": "p6.128",
      "kind": "problem",
      "number": "6.128",
      "section": "6.5",
      "ready": true,
      "essential": false,
      "design": true,
      "difficulty": 1,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "CG 回授放大器",
        "T 型等效模型",
        "非反相組態"
      ],
      "keywords": "6.128 MOSFET CG feedback noninverting T model Rin 39.1k gain 1.95 共閘極 回授 非反相",
      "enProblem": "The MOSFET in the amplifier circuit of Fig. P6.128 has <span class=\"math\"><i>V</i><sub>t</sub> = 0.8 V</span> and <span class=\"math\"><i>k</i><sub>n</sub> = 3 mA/V<sup>2</sup></span>. We will assume that <span class=\"math\"><i>V</i><sub>A</sub></span> is sufficiently large so that we can ignore the Early effect. The input signal <span class=\"math\"><i>v</i><sub>sig</sub></span> has a zero average. <div class=\"en-subparts\"><div><b>(a)</b> It is required to bias the transistor to operate at an overdrive voltage <span class=\"math\"><i>V</i><sub>OV</sub> = 0.2 V</span>. What must the dc voltage at the drain be? Calculate the drain current <span class=\"math\"><i>I</i><sub>D</sub></span>. What value must <span class=\"math\"><i>R</i><sub>D</sub></span> have?</div><div><b>(b)</b> Calculate the value of <span class=\"math\"><i>g</i><sub>m</sub></span> at the bias point.</div><div><b>(c)</b> Use the small-signal equivalent circuit of the amplifier to show that <span class=\"math\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span>1 + <span class=\"frac\"><span><i>R</i><sub>f</sub></span><span><i>R</i><sub>1</sub></span></span></span><span>1 + <span class=\"frac\"><span>1 + <span class=\"frac\"><span><i>R</i><sub>f</sub></span><span><i>R</i><sub>1</sub></span></span></span><span><i>g</i><sub>m</sub><i>R</i>′<sub>D</sub></span></span></span></span></span> and <span class=\"math\"><i>R</i><sub>in</sub> = <span class=\"frac\"><span>1</span><span><i>g</i><sub>m</sub></span></span> (1 + <i>g</i><sub>m</sub><i>R</i>′<sub>D</sub><span class=\"frac\"><span><i>R</i><sub>1</sub></span><span><i>R</i><sub>1</sub> + <i>R</i><sub>f</sub></span></span>)</span> where <span class=\"math\"><i>R</i>′<sub>D</sub> = <i>R</i><sub>D</sub> ∥ (<i>R</i><sub>1</sub> + <i>R</i><sub>f</sub>)</span>.</div><div><b>(d)</b> Evaluate <span class=\"math\"><i>v</i><sub>o</sub>/<i>v</i><sub>sig</sub></span> and <span class=\"math\"><i>R</i><sub>in</sub></span>.</div></div><p>P.S. This feedback amplifier circuit and the gain formula should remind you of an op amp connected in the noninverting configuration. We will study feedback formally in Chapter 10.</p>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_128.webp",
          "caption": "原題電路圖 Figure P6.128"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_128_prob.webp",
          "caption": "課本原題 Problem 6.128"
        },
        {
          "src": "./assets/electronics-ch6/p6_128_prob_2.webp",
          "caption": "課本原題 Problem 6.128（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_128_prob.webp",
          "caption": "課本原題 Problem 6.128"
        },
        {
          "src": "./assets/electronics-ch6/p6_128_prob_2.webp",
          "caption": "課本原題 Problem 6.128（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_128.webp",
          "caption": "原題電路圖 Figure P6.128"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_128_sol.webp",
          "caption": "官方解答手冊 6.128"
        },
        {
          "src": "./assets/electronics-ch6/p6_128_sol_2.webp",
          "caption": "官方解答手冊 6.128（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_128_sol_3.webp",
          "caption": "官方解答手冊 6.128（續 3）"
        }
      ],
      "zhTranslation": "圖 P6.128 放大器電路中的 MOSFET 參數為 <span class=\"math\"><i>V</i><sub>t</sub> = 0.6 V</span>、<span class=\"math\"><i>k</i><sub>n</sub> = 5 mA/V<sup>2</sup></span>，假設 <span class=\"math\"><i>V</i><sub>A</sub></span> 足夠大以至於可忽略厄利效應，輸入訊號 <span class=\"math\"><i>v</i><sub>sig</sub></span> 的平均值為零。<br>(a) 要求將電晶體偏壓於過驅動電壓 <span class=\"math\"><i>V</i><sub>OV</sub> = 0.2 V</span>，試求汲極直流電壓 <span class=\"math\"><i>V</i><sub>D</sub></span>、直流汲極電流 <span class=\"math\"><i>I</i><sub>D</sub></span> 與 <span class=\"math\"><i>R</i><sub>D</sub></span> 的電阻值。<br>(b) 計算該偏壓點下的 <span class=\"math\"><i>g</i><sub>m</sub></span> 值。<br>(c) 利用放大器的小訊號等效電路證明：<br><span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span>1 + (<i>R</i><sub>2</sub> / <i>R</i><sub>1</sub>)</span><span>1 + <span class=\"frac\"><span>1 + <i>R</i><sub>2</sub> / <i>R</i><sub>1</sub></span><span><i>g</i><sub>m</sub><i>R</i>'<sub>D</sub></span></span></span></span>&emsp;與&emsp;<i>R</i><sub>in</sub> = <span class=\"frac\"><span>1</span><span><i>g</i><sub>m</sub></span></span>(1 + <i>g</i><sub>m</sub><i>R</i>'<sub>D</sub> <span class=\"frac\"><span><i>R</i><sub>1</sub></span><span><i>R</i><sub>1</sub> + <i>R</i><sub>2</sub></span></span>)</span>其中 <span class=\"math\"><i>R</i>'<sub>D</sub> = <i>R</i><sub>D</sub> ∥ (<i>R</i><sub>1</sub> + <i>R</i><sub>2</sub>)</span>。<br>(d) 評估 <span class=\"math\"><i>v</i><sub>o</sub> / <i>v</i><sub>sig</sub></span> 與 <span class=\"math\"><i>R</i><sub>in</sub></span> 的數值。",
      "zhHint": "訊號由源極輸入為 CG 架構；利用 T 型等效模型，令汲極電流為 <i>i</i>，則 <i>v</i><sub>o</sub> = <i>iR</i>'<sub>D</sub>，閘極電壓為 <i>v</i><sub>o</sub> 的分壓 <i>βv</i><sub>o</sub>，進而可寫出 <i>i</i> = (<i>v</i><sub>sig</sub> − <i>βv</i><sub>o</sub>)/(1/<i>g</i><sub>m</sub>)。",
      "zhGuide": {
        "concept": "將共閘極放大器的汲極分壓回授至閘極形成串聯-並聯負回授（類似非反相運算放大器），不僅將輸入電阻由 1/<i>g</i><sub>m</sub> 大幅提升，也使增益穩定在接近 1 + <i>R</i><sub>2</sub>/<i>R</i><sub>1</sub>。",
        "steps": [
          {
            "title": "步驟 1：(a) 與 (b) 求直流工作點與 <i>g</i><sub>m</sub>",
            "html": "由 <span class=\"math\"><i>V</i><sub>GS</sub> = <i>V</i><sub>t</sub> + <i>V</i><sub>OV</sub> = 0.6 + 0.2 = 0.8 V</span> 與 <span class=\"math\"><i>R</i><sub>1</sub> = <i>R</i><sub>2</sub> = 0.5 MΩ</span>：<span class=\"math-block\"><i>V</i><sub>GS</sub> = <span class=\"frac\"><span><i>R</i><sub>1</sub></span><span><i>R</i><sub>1</sub> + <i>R</i><sub>2</sub></span></span><i>V</i><sub>D</sub> = 0.5<i>V</i><sub>D</sub>&emsp;⇒&emsp;<i>V</i><sub>D</sub> = 2<i>V</i><sub>GS</sub> = <b>1.6 V</b></span>忽略厄利效應，直流電流與跨導為：<span class=\"math-block\"><i>I</i><sub>D</sub> = <span class=\"frac\"><span>1</span><span>2</span></span><i>k</i><sub>n</sub><i>V</i><sub>OV</sub><sup>2</sup> = <span class=\"frac\"><span>1</span><span>2</span></span> × 5 × 0.2<sup>2</sup> = <b>0.1 mA</b>&emsp;，&emsp;<i>g</i><sub>m</sub> = <span class=\"frac\"><span>2<i>I</i><sub>D</sub></span><span><i>V</i><sub>OV</sub></span></span> = <span class=\"frac\"><span>2 × 0.1</span><span>0.2</span></span> = <b>1 mA/V</b></span>分壓電阻電流 <span class=\"math\"><i>I</i><sub>divider</sub> = 1.6 V / 1 MΩ = 0.0016 mA</span>，總電流 <span class=\"math\"><i>I</i><sub>RD</sub> = 0.1 + 0.0016 ≈ 0.102 mA</span>：<span class=\"math-block\"><i>R</i><sub>D</sub> = <span class=\"frac\"><span><i>V</i><sub>DD</sub> − <i>V</i><sub>D</sub></span><span><i>I</i><sub>RD</sub></span></span> = <span class=\"frac\"><span>10 − 1.6</span><span>0.102</span></span> = <b>82.4 kΩ</b></span>"
          },
          {
            "title": "步驟 2：(c) 以 T 型模型推導增益與輸入電阻",
            "html": "由輸出節點知 <span class=\"math\"><i>v</i><sub>o</sub> = <i>i</i>[<i>R</i><sub>D</sub> ∥ (<i>R</i><sub>1</sub> + <i>R</i><sub>2</sub>)] = <i>iR</i>'<sub>D</sub></span>，且閘極分壓係數為 <span class=\"math\"><i>β</i><sub>f</sub> = <i>R</i><sub>1</sub> / (<i>R</i><sub>1</sub> + <i>R</i><sub>2</sub>)</span>（即閘極電壓為 <span class=\"math\"><i>β</i><sub>f</sub><i>v</i><sub>o</sub></span>）。跨過 <span class=\"math\">1/<i>g</i><sub>m</sub></span> 的電流 <span class=\"math\"><i>i</i></span> 為：<span class=\"math-block\"><i>i</i> = <span class=\"frac\"><span><i>v</i><sub>sig</sub> − <i>β</i><sub>f</sub><i>v</i><sub>o</sub></span><span>1 / <i>g</i><sub>m</sub></span></span> = <i>g</i><sub>m</sub><i>v</i><sub>sig</sub> − <i>β</i><sub>f</sub><i>g</i><sub>m</sub><i>v</i><sub>o</sub></span>代入 <span class=\"math\"><i>v</i><sub>o</sub> = <i>iR</i>'<sub>D</sub></span> 得：<span class=\"math-block\"><i>v</i><sub>o</sub> = (<i>g</i><sub>m</sub><i>v</i><sub>sig</sub> − <i>β</i><sub>f</sub><i>g</i><sub>m</sub><i>v</i><sub>o</sub>)<i>R</i>'<sub>D</sub>&emsp;⇒&emsp;<span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span><i>g</i><sub>m</sub><i>R</i>'<sub>D</sub></span><span>1 + <i>β</i><sub>f</sub><i>g</i><sub>m</sub><i>R</i>'<sub>D</sub></span></span> = <span class=\"frac\"><span>1 / <i>β</i><sub>f</sub></span><span>1 + <span class=\"frac\"><span>1 / <i>β</i><sub>f</sub></span><span><i>g</i><sub>m</sub><i>R</i>'<sub>D</sub></span></span></span></span> = <span class=\"frac\"><span>1 + (<i>R</i><sub>2</sub> / <i>R</i><sub>1</sub>)</span><span>1 + <span class=\"frac\"><span>1 + <i>R</i><sub>2</sub> / <i>R</i><sub>1</sub></span><span><i>g</i><sub>m</sub><i>R</i>'<sub>D</sub></span></span></span></span></span>由 <span class=\"math\"><i>R</i><sub>in</sub> = <i>v</i><sub>sig</sub> / <i>i</i> = (<i>v</i><sub>sig</sub> / <i>v</i><sub>o</sub>)<i>R</i>'<sub>D</sub></span>，代入增益倒數即得：<span class=\"math-block\"><i>R</i><sub>in</sub> = <i>R</i>'<sub>D</sub> [<span class=\"frac\"><span>1</span><span><i>g</i><sub>m</sub><i>R</i>'<sub>D</sub></span></span> + <span class=\"frac\"><span>1</span><span>1 + (<i>R</i><sub>2</sub> / <i>R</i><sub>1</sub>)</span></span>] = <span class=\"frac\"><span>1</span><span><i>g</i><sub>m</sub></span></span>(1 + <i>g</i><sub>m</sub><i>R</i>'<sub>D</sub> <span class=\"frac\"><span><i>R</i><sub>1</sub></span><span><i>R</i><sub>1</sub> + <i>R</i><sub>2</sub></span></span>)</span>"
          },
          {
            "title": "步驟 3：(d) 計算 <i>v</i><sub>o</sub> / <i>v</i><sub>sig</sub> 與 <i>R</i><sub>in</sub> 數值",
            "html": "計算 <span class=\"math\"><i>R</i>'<sub>D</sub> = 82.4 ∥ 1000 = 76.13 kΩ</span> 與 <span class=\"math\"><i>R</i><sub>2</sub> / <i>R</i><sub>1</sub> = 0.5 / 0.5 = 1</span>：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span>1 + 1</span><span>1 + <span class=\"frac\"><span>2</span><span>1 × 76.13</span></span></span></span> = <b>1.95 V/V</b></span><span class=\"math-block\"><i>R</i><sub>in</sub> = <span class=\"frac\"><span>1</span><span>1</span></span> [1 + 1 × 76.13 × <span class=\"frac\"><span>0.5</span><span>0.5 + 0.5</span></span>] = <b>39.1 kΩ</b></span>"
          }
        ],
        "pitfalls": [
          "<b>回授符號別和 BJT 電流增益混用：</b> 解答手冊中用 <i>β</i> 表示電壓回授比 <i>R</i><sub>1</sub>/(<i>R</i><sub>1</sub> + <i>R</i><sub>2</sub>)（MOSFET 無 BJT 的 <i>β</i>），推導時請看清楚定義以免混淆。",
          "<b>注意 T 型模型極性：</b> <i>i</i> 定義為「流入源極、向上流出汲極」，因此汲極端的壓降為 <i>v</i><sub>o</sub> = +<i>iR</i>'<sub>D</sub>。"
        ],
        "finalAnswer": "(a) V_D = 1.6 V, I_D = 0.1 mA, R_D = 82.4 kΩ; (b) g_m = 1 mA/V; (d) v_o/v_sig = 1.95 V/V, R_in = 39.1 kΩ"
      }
    },
    {
      "id": "p6.129",
      "kind": "problem",
      "number": "6.129",
      "section": "6.5",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "共射極 CE",
        "分壓偏壓",
        "混合-π 模型"
      ],
      "keywords": "6.129 BJT common-emitter CE voltage divider bias hybrid-pi Rin 1.18k gain -36.3 共射極 分壓偏壓 混合π模型",
      "enProblem": "For the common-emitter amplifier shown in Fig. P6.129, let <span class=\"math\"><i>V</i><sub>CC</sub> = 15 V</span>, <span class=\"math\"><i>R</i><sub>1</sub> = 27 kΩ</span>, <span class=\"math\"><i>R</i><sub>2</sub> = 15 kΩ</span>, <span class=\"math\"><i>R</i><sub>E</sub> = 2.4 kΩ</span>, and <span class=\"math\"><i>R</i><sub>C</sub> = 3.9 kΩ</span>. The transistor has <span class=\"math\">β = 100</span>. Calculate the dc bias current <span class=\"math\"><i>I</i><sub>C</sub></span>. If the amplifier operates between a source for which <span class=\"math\"><i>R</i><sub>sig</sub> = 2 kΩ</span> and a load of 2 kΩ, replace the transistor with its hybrid-π model, and find the values of <span class=\"math\"><i>R</i><sub>in</sub></span> and the overall voltage gain <span class=\"math\"><i>v</i><sub>o</sub>/<i>v</i><sub>sig</sub></span>.",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_129.webp",
          "caption": "原題電路圖 Figure P6.129"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_129_prob.webp",
          "caption": "課本原題 Problem 6.129"
        },
        {
          "src": "./assets/electronics-ch6/p6_129_prob_2.webp",
          "caption": "課本原題 Problem 6.129（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_129_prob.webp",
          "caption": "課本原題 Problem 6.129"
        },
        {
          "src": "./assets/electronics-ch6/p6_129_prob_2.webp",
          "caption": "課本原題 Problem 6.129（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_129.webp",
          "caption": "原題電路圖 Figure P6.129"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_129_sol.webp",
          "caption": "官方解答手冊 6.129"
        },
        {
          "src": "./assets/electronics-ch6/p6_129_sol_2.webp",
          "caption": "官方解答手冊 6.129（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_129_sol_fig.webp",
          "caption": "官方解答附圖（Problem 6.129）"
        }
      ],
      "zhTranslation": "對於圖 P6.129 所示的共射極放大器，令 <span class=\"math\"><i>V</i><sub>CC</sub> = 15 V</span>、<span class=\"math\"><i>R</i><sub>1</sub> = 27 kΩ</span>、<span class=\"math\"><i>R</i><sub>2</sub> = 15 kΩ</span>、<span class=\"math\"><i>R</i><sub>E</sub> = 2.4 kΩ</span> 及 <span class=\"math\"><i>R</i><sub>C</sub> = 3.9 kΩ</span>，電晶體的 <span class=\"math\"><i>β</i> = 100</span>。試計算直流偏壓電流 <span class=\"math\"><i>I</i><sub>C</sub></span>。若放大器工作於內阻 <span class=\"math\"><i>R</i><sub>sig</sub> = 2 kΩ</span> 的訊號源與 <span class=\"math\">2 kΩ</span> 的負載之間，請以混合-<i>π</i> 模型取代電晶體，並求輸入電阻 <span class=\"math\"><i>R</i><sub>in</sub></span> 及整體電壓增益 <span class=\"math\"><i>v</i><sub>o</sub> / <i>v</i><sub>sig</sub></span>。",
      "zhHint": "先用基極戴維寧等效求 <i>I</i><sub>C</sub>（含 <i>α</i> = 0.99 係數），求得 <i>g</i><sub>m</sub> 與 <i>r</i><sub>π</sub> 後，再套用含旁路電容的 CE 混合-<i>π</i> 模型計算 <i>R</i><sub>in</sub> = <i>R</i><sub>1</sub> ∥ <i>R</i><sub>2</sub> ∥ <i>r</i><sub>π</sub> 與兩級增益乘積。",
      "zhGuide": {
        "concept": "標準分壓偏壓、射極旁路之共射極（CE）離散放大器：完整的混合-<i>π</i> 小訊號分析步驟為「DC 求 <i>I</i><sub>C</sub> → 算 <i>g</i><sub>m</sub>, <i>r</i><sub>π</sub> → 算輸入分壓 <i>v</i><sub>π</sub>/<i>v</i><sub>sig</sub> → 算內增益 <i>v</i><sub>o</sub>/<i>v</i><sub>π</sub> → 相乘得總增益」。",
        "steps": [
          {
            "title": "步驟 1：求直流偏壓電流 <i>I</i><sub>C</sub>",
            "html": "將基極分壓網路轉為戴維寧等效（取 <span class=\"math\"><i>V</i><sub>BE</sub> = 0.7 V</span>、<span class=\"math\"><i>α</i> = 100/101 ≈ 0.99</span>）：<span class=\"math-block\"><i>V</i><sub>BB</sub> = <i>V</i><sub>CC</sub> <span class=\"frac\"><span><i>R</i><sub>2</sub></span><span><i>R</i><sub>1</sub> + <i>R</i><sub>2</sub></span></span> = 15 × <span class=\"frac\"><span>15</span><span>15 + 27</span></span> = 5.357 V&emsp;，&emsp;<i>R</i><sub>B</sub> = <i>R</i><sub>1</sub> ∥ <i>R</i><sub>2</sub> = 15 ∥ 27 = 9.643 kΩ</span>代入含 <i>α</i> 的集極電流公式：<span class=\"math-block\"><i>I</i><sub>C</sub> = <span class=\"frac\"><span><i>α</i>(<i>V</i><sub>BB</sub> − <i>V</i><sub>BE</sub>)</span><span><i>R</i><sub>E</sub> + <span class=\"frac\"><span><i>R</i><sub>B</sub></span><span><i>β</i> + 1</span></span></span></span> = <span class=\"frac\"><span>0.99(5.357 − 0.7)</span><span>2.4 + <span class=\"frac\"><span>9.643</span><span>101</span></span></span></span> = <b>1.85 mA</b></span>"
          },
          {
            "title": "步驟 2：求小訊號參數與輸入電阻 <i>R</i><sub>in</sub>",
            "html": "由 <span class=\"math\"><i>I</i><sub>C</sub> = 1.85 mA</span> 計算混合-<i>π</i> 模型參數：<span class=\"math-block\"><i>g</i><sub>m</sub> = <span class=\"frac\"><span><i>I</i><sub>C</sub></span><span><i>V</i><sub>T</sub></span></span> = <span class=\"frac\"><span>1.85 mA</span><span>0.025 V</span></span> = 74 mA/V&emsp;，&emsp;<i>r</i><sub>π</sub> = <span class=\"frac\"><span><i>β</i></span><span><i>g</i><sub>m</sub></span></span> = <span class=\"frac\"><span>100</span><span>74</span></span> = 1.35 kΩ</span>因射極被大電容交流接地，輸入電阻為：<span class=\"math-block\"><i>R</i><sub>in</sub> = <i>R</i><sub>1</sub> ∥ <i>R</i><sub>2</sub> ∥ <i>r</i><sub>π</sub> = <i>R</i><sub>B</sub> ∥ <i>r</i><sub>π</sub> = 9.643 ∥ 1.35 = <b>1.18 kΩ</b></span>"
          },
          {
            "title": "步驟 3：求整體電壓增益 <i>v</i><sub>o</sub> / <i>v</i><sub>sig</sub>",
            "html": "分別計算輸入分壓比與級間電壓增益：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>π</sub></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span><i>R</i><sub>in</sub></span><span><i>R</i><sub>in</sub> + <i>R</i><sub>sig</sub></span></span> = <span class=\"frac\"><span>1.18</span><span>1.18 + 2</span></span> = 0.371 V/V&emsp;，&emsp;<span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>π</sub></span></span> = −<i>g</i><sub>m</sub>(<i>R</i><sub>C</sub> ∥ <i>R</i><sub>L</sub>) = −74(3.9 ∥ 2) = −97.83 V/V</span>相乘即得整體電壓增益：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = −0.371 × 97.83 = <b>−36.3 V/V</b></span>"
          }
        ],
        "pitfalls": [
          "<b>注意圖 P6.129 的射極旁路電容：</b> <i>R</i><sub>E</sub> 兩端並聯了 ∞ 電容，代表交流訊號時射極直接接地，因此 <i>R</i><sub>in</sub> 不會包含 (<i>β</i> + 1)<i>R</i><sub>E</sub>。",
          "<b>訊號源內阻衰減甚大：</b> 由於 <i>r</i><sub>π</sub> 僅 1.35 kΩ，導致將近 63% 的訊號在輸入端 <i>R</i><sub>sig</sub> = 2 kΩ 上損失掉。"
        ],
        "finalAnswer": "I_C = 1.85 mA, R_in = 1.18 kΩ, v_o/v_sig = −36.3 V/V"
      }
    },
    {
      "id": "p6.130",
      "kind": "problem",
      "number": "6.130",
      "section": "6.5",
      "ready": true,
      "essential": false,
      "design": true,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "阻抗位準縮放",
        "CE 增益取捨",
        "負載效應"
      ],
      "keywords": "6.130 BJT CE scaling resistance 3x gain -27.5 Rin 3.5k impedance level 共射極 電阻放大 增益下降",
      "enProblem": "A designer, having examined the situation described in Problem 6.129 and estimating the available gain to be approximately −36.3 V/V, wants to explore the possibility of improvement by reducing the loading of the source by the amplifier input. As an experiment, the designer varies the resistance levels by a factor of approximately 3: <span class=\"math\"><i>R</i><sub>1</sub></span> to 82 kΩ, <span class=\"math\"><i>R</i><sub>2</sub></span> to 47 kΩ, <span class=\"math\"><i>R</i><sub>E</sub></span> to 7.2 kΩ, and <span class=\"math\"><i>R</i><sub>C</sub></span> to 12 kΩ (standard values of 5%-tolerance resistors). With <span class=\"math\"><i>V</i><sub>CC</sub> = 15 V</span>, <span class=\"math\"><i>R</i><sub>sig</sub> = 2 kΩ</span>, <span class=\"math\"><i>R</i><sub>L</sub> = 2 kΩ</span>, and <span class=\"math\">β = 100</span>, what does the gain become?",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_130_prob.webp",
          "caption": "課本原題 Problem 6.130"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_130_prob.webp",
          "caption": "課本原題 Problem 6.130"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_130_sol.webp",
          "caption": "官方解答手冊 6.130"
        },
        {
          "src": "./assets/electronics-ch6/p6_130_sol_2.webp",
          "caption": "官方解答手冊 6.130（續 2）"
        }
      ],
      "zhTranslation": "一位設計者檢視了習題 6.129 的情況（其增益約為 <span class=\"math\">−36.3 V/V</span>），希望藉由降低放大器輸入端對訊號源的負載效應來探討改善增益的可能性。作為實驗，設計者將各電阻位準放大約 <span class=\"math\">3</span> 倍：<span class=\"math\"><i>R</i><sub>1</sub></span> 改為 <span class=\"math\">82 kΩ</span>、<span class=\"math\"><i>R</i><sub>2</sub></span> 改為 <span class=\"math\">47 kΩ</span>、<span class=\"math\"><i>R</i><sub>E</sub></span> 改為 <span class=\"math\">7.2 kΩ</span>，以及 <span class=\"math\"><i>R</i><sub>C</sub></span> 改為 <span class=\"math\">12 kΩ</span>（皆為 5% 誤差標準電阻值）。若 <span class=\"math\"><i>V</i><sub>CC</sub> = 15 V</span>、<span class=\"math\"><i>R</i><sub>sig</sub> = 2 kΩ</span>、<span class=\"math\"><i>R</i><sub>L</sub> = 2 kΩ</span> 且 <span class=\"math\"><i>β</i> = 100</span>，新的整體增益會變成多少？請對此結果提出評論。",
      "zhHint": "以習題 6.129 相同的流程重算 <i>I</i><sub>C</sub>、<i>g</i><sub>m</sub>、<i>r</i><sub>π</sub> 與 <i>v</i><sub>o</sub>/<i>v</i><sub>sig</sub>；注意 <i>R</i><sub>L</sub> 仍然固定在 2 kΩ 並沒有跟著放大 3 倍！",
      "zhGuide": {
        "concept": "提高所有偏壓電阻位準雖能增加 <i>r</i><sub>π</sub> 與 <i>R</i><sub>in</sub>、改善輸入傳輸比 <i>v</i><sub>π</sub>/<i>v</i><sub>sig</sub>，但同時會使 <i>I</i><sub>C</sub> 與 <i>g</i><sub>m</sub> 呈比例下降；在外部負載 <i>R</i><sub>L</sub> 固定且較小時，輸出有效負載 <i>R</i><sub>C</sub> ∥ <i>R</i><sub>L</sub> 無法等比例放大，反而導致總增益大幅衰退。",
        "steps": [
          {
            "title": "步驟 1：重新計算直流電流 <i>I</i><sub>C</sub> 與小訊號參數",
            "html": "計算新的基極戴維寧等效：<span class=\"math-block\"><i>V</i><sub>BB</sub> = 15 × <span class=\"frac\"><span>47</span><span>47 + 82</span></span> = 5.465 V&emsp;，&emsp;<i>R</i><sub>B</sub> = 47 ∥ 82 = 29.88 kΩ</span><span class=\"math-block\"><i>I</i><sub>C</sub> = <span class=\"frac\"><span>0.99(5.465 − 0.7)</span><span>7.2 + <span class=\"frac\"><span>29.88</span><span>101</span></span></span></span> = <b>0.63 mA</b></span>進而得新轉導與輸入電阻參數：<span class=\"math-block\"><i>g</i><sub>m</sub> = <span class=\"frac\"><span>0.63</span><span>0.025</span></span> = 25.2 mA/V&emsp;，&emsp;<i>r</i><sub>π</sub> = <span class=\"frac\"><span>100</span><span>25.2</span></span> = <b>4 kΩ</b></span>"
          },
          {
            "title": "步驟 2：計算新的 <i>R</i><sub>in</sub> 與整體電壓增益 <i>v</i><sub>o</sub> / <i>v</i><sub>sig</sub>",
            "html": "<span class=\"math-block\"><i>R</i><sub>in</sub> = <i>R</i><sub>B</sub> ∥ <i>r</i><sub>π</sub> = 29.88 ∥ 4 = <b>3.5 kΩ</b></span><span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>π</sub></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span>3.5</span><span>3.5 + 2</span></span> = 0.636 V/V&emsp;，&emsp;<span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>π</sub></span></span> = −25.2(12 ∥ 2) = −43.2 V/V</span><span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = −0.636 × 43.2 = <b>−27.5 V/V</b></span>"
          },
          {
            "title": "步驟 3：結果評論",
            "html": "與習題 6.129 比較，提高電阻位準確實將訊號源至基極的傳輸比從 <b>0.371 V/V</b> 提升至 <b>0.636 V/V</b>；然而，因為 <i>I</i><sub>C</sub> 下降導致 <i>g</i><sub>m</sub> 相應縮減（74 → 25.2 mA/V），且輸出端受限於固定負載 <i>R</i><sub>L</sub> = 2 kΩ，使基極至集極的增益大幅跌落（97.83 → 43.2 V/V），最終總增益反而從 <b>36.3 V/V</b> 降為 <b>27.5 V/V</b>。因此，單純放大電阻位準並不是一個成功的策略！"
          }
        ],
        "pitfalls": [
          "<b>為何不能同時救回增益？</b> 因為 <i>R</i><sub>L</sub> = 2 kΩ 是外部給定的負載，就算把 <i>R</i><sub>C</sub> 加大到 12 kΩ，並聯後的 12 ∥ 2 = 1.71 kΩ 僅比原來的 3.9 ∥ 2 = 1.32 kΩ 大一點點，完全補不回 <i>g</i><sub>m</sub> 變成三分之一的損失。",
          "<b>若要維持高增益又減少負載效應：</b> 應在 CE 級前面或後面改用射極隨耦器（緩衝級），而非拉低偏壓電流。"
        ],
        "finalAnswer": "v_o/v_sig = −27.5 V/V（總增益反而較習題 6.129 的 −36.3 V/V 下降，並非成功策略）"
      }
    },
    {
      "id": "p6.131",
      "kind": "problem",
      "number": "6.131",
      "section": "6.5",
      "ready": true,
      "essential": false,
      "design": true,
      "difficulty": 1,
      "devices": [
        "BJT"
      ],
      "topics": [
        "CE 電路設計",
        "標準 5% 電阻",
        "擺幅與飽和分析"
      ],
      "keywords": "6.131 BJT CE design 5% resistor RB 91k RC 22k I 0.2 mA Avo -176 Gv -29.7 共射極設計 標準電阻",
      "enProblem": "The CE amplifier circuit of Fig. P6.131 is biased with a constant-current source <span class=\"math\"><i>I</i></span>. It is required to design the circuit (i.e., find values for <span class=\"math\"><i>I</i></span>, <span class=\"math\"><i>R</i><sub>B</sub></span>, and <span class=\"math\"><i>R</i><sub>C</sub></span>) to meet the following specifications: <div class=\"en-subparts\"><div><b>(a)</b> <span class=\"math\"><i>R</i><sub>in</sub> ≃ 10 kΩ</span>.</div><div><b>(b)</b> The dc voltage drop across <span class=\"math\"><i>R</i><sub>B</sub></span> is approximately 0.2 V.</div><div><b>(c)</b> The open-circuit voltage gain from base to collector is the maximum possible, consistent with the requirement that the collector voltage never fall by more than approximately 0.4 V below the base voltage with the signal between base and emitter being as high as 5 mV.</div></div>Assume that <span class=\"math\"><i>v</i><sub>sig</sub></span> is a sinusoidal source, the available supply <span class=\"math\"><i>V</i><sub>CC</sub> = 5 V</span>, and the transistor has <span class=\"math\">β = 100</span>. Use standard 5% resistance values, and specify the value of <span class=\"math\"><i>I</i></span> to one significant digit. What base-to-collector open-circuit voltage gain does your design provide? If <span class=\"math\"><i>R</i><sub>sig</sub> = <i>R</i><sub>L</sub> = 20 kΩ</span>, what is the overall voltage gain?",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_131.webp",
          "caption": "原題電路圖 Figure P6.131"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_131_prob.webp",
          "caption": "課本原題 Problem 6.131"
        },
        {
          "src": "./assets/electronics-ch6/p6_131_prob_2.webp",
          "caption": "課本原題 Problem 6.131（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_131_prob.webp",
          "caption": "課本原題 Problem 6.131"
        },
        {
          "src": "./assets/electronics-ch6/p6_131_prob_2.webp",
          "caption": "課本原題 Problem 6.131（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_131.webp",
          "caption": "原題電路圖 Figure P6.131"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_131_sol.webp",
          "caption": "官方解答手冊 6.131"
        },
        {
          "src": "./assets/electronics-ch6/p6_131_sol_2.webp",
          "caption": "官方解答手冊 6.131（續 2）"
        }
      ],
      "zhTranslation": "圖 P6.131 的共射極（CE）放大器電路以定電流源 <span class=\"math\"><i>I</i></span> 偏壓。試設計此電路（即求 <span class=\"math\"><i>I</i></span>、<span class=\"math\"><i>R</i><sub>B</sub></span> 與 <span class=\"math\"><i>R</i><sub>C</sub></span> 之值）以滿足以下規格：<br>(a) <span class=\"math\"><i>R</i><sub>in</sub> ≃ 10 kΩ</span>。<br>(b) 電阻 <span class=\"math\"><i>R</i><sub>B</sub></span> 上的直流壓降約為 <span class=\"math\">0.2 V</span>。<br>(c) 在基極與射極間訊號振幅高達 <span class=\"math\">5 mV</span> 時，集極電壓永遠不會低於基極電壓約 <span class=\"math\">0.4 V</span> 以上，在此條件下使基極至集極的開路電壓增益達到最大可能值。<br>假設 <span class=\"math\"><i>v</i><sub>sig</sub></span> 為正弦訊號源、可用電源 <span class=\"math\"><i>V</i><sub>CC</sub> = 5 V</span>，電晶體的 <span class=\"math\"><i>β</i> = 100</span>。請採用標準 5% 誤差電阻值，並將電流 <span class=\"math\"><i>I</i></span> 指定至一位有效數字。你的設計可提供多大的基極至集極開路電壓增益？若 <span class=\"math\"><i>R</i><sub>sig</sub> = <i>R</i><sub>L</sub> = 20 kΩ</span>，整體電壓增益為何？",
      "zhHint": "由 <i>I</i><sub>B</sub><i>R</i><sub>B</sub> = 0.2 V 與 <i>R</i><sub>B</sub> ∥ <i>r</i><sub>π</sub> = 10 kΩ 聯立可先解出 <i>R</i><sub>B</sub> 與 <i>I</i>；再由最差瞬間條件 <i>V</i><sub>C</sub> − |<i>A</i><sub>vo</sub>|×0.005 = <i>V</i><sub>B</sub> + 0.005 − 0.4 求最大 <i>R</i><sub>C</sub>，最後選用標準 5% 值重新驗算增益。",
      "zhGuide": {
        "concept": "工程設計題核心：先以規格方程式精確解出理想元件值（<i>R</i><sub>B</sub>, <i>I</i>, <i>R</i><sub>C</sub>），再依題意圓整至標準 5% E24 電阻數列（91 kΩ, 22 kΩ）與一位有效數字電流（0.2 mA），最後回頭驗算實際效能 <i>A</i><sub>vo</sub> 與 <i>G</i><sub>v</sub>。",
        "steps": [
          {
            "title": "步驟 1：由規格 (a)、(b) 聯立求解 <i>R</i><sub>B</sub> 與 <i>I</i>",
            "html": "由條件 (b)：<span class=\"math\"><i>I</i><sub>B</sub><i>R</i><sub>B</sub> = [<i>I</i> / (<i>β</i> + 1)]<i>R</i><sub>B</sub> = 0.2 V</span>，故得 <span class=\"math\"><i>IR</i><sub>B</sub> = 0.2 × 101</span> (1)。<br>由條件 (a)：<span class=\"math\"><i>R</i><sub>in</sub> = <i>R</i><sub>B</sub> ∥ <i>r</i><sub>π</sub> = 10 kΩ</span>，其中 <span class=\"math\"><i>r</i><sub>π</sub> = <i>V</i><sub>T</sub> / <i>I</i><sub>B</sub> = 0.025 × 101 / <i>I</i></span>，展開並聯式：<span class=\"math-block\"><span class=\"frac\"><span>0.025 × 101 <i>R</i><sub>B</sub></span><span><i>IR</i><sub>B</sub> + 0.025 × 101</span></span> = 10</span>將 (1) 式代入分母：<span class=\"math-block\"><span class=\"frac\"><span>0.025 × 101 <i>R</i><sub>B</sub></span><span>0.2 × 101 + 0.025 × 101</span></span> = <span class=\"frac\"><span>0.025<i>R</i><sub>B</sub></span><span>0.225</span></span> = 10&emsp;⇒&emsp;<i>R</i><sub>B</sub> = <b>90 kΩ</b>&emsp;，&emsp;<i>I</i> = <span class=\"frac\"><span>0.2 × 101</span><span>90</span></span> = <b>0.22 mA</b></span>"
          },
          {
            "title": "步驟 2：由規格 (c) 求最大 <i>R</i><sub>C</sub> 並圓整至標準值",
            "html": "當 <span class=\"math\"><i>v</i><sub>be</sub></span> 達到正峰 <span class=\"math\">+5 mV</span> 時，基極瞬時電壓升至 <span class=\"math\"><i>V</i><sub>B</sub> + 0.005</span>，集極瞬時電壓降至 <span class=\"math\"><i>V</i><sub>C</sub> − |<i>A</i><sub>vo</sub>| × 0.005</span>，極限邊界為：<span class=\"math-block\"><i>V</i><sub>C</sub> − |<i>A</i><sub>vo</sub>| × 0.005 = <i>V</i><sub>B</sub> + 0.005 − 0.4</span>代入 <span class=\"math\"><i>V</i><sub>C</sub> = 5 − 0.22<i>R</i><sub>C</sub></span>、<span class=\"math\">|<i>A</i><sub>vo</sub>| = <i>g</i><sub>m</sub><i>R</i><sub>C</sub> = (0.99 × 0.22 / 0.025)<i>R</i><sub>C</sub> = 8.7<i>R</i><sub>C</sub></span> 與 <span class=\"math\"><i>V</i><sub>B</sub> = −0.2 V</span>：<span class=\"math-block\">5 − 0.22<i>R</i><sub>C</sub> − 8.7<i>R</i><sub>C</sub> × 0.005 = −0.2 − 0.395&emsp;⇒&emsp;<i>R</i><sub>C</sub> = <b>21.2 kΩ</b></span>選用標準 5% 電阻（E24 系列）與一位有效數字電流：<span class=\"math-block\"><i>R</i><sub>B</sub> = <b>91 kΩ</b>&emsp;，&emsp;<i>R</i><sub>C</sub> = <b>22 kΩ</b>&emsp;，&emsp;<i>I</i> = <b>0.2 mA</b></span>"
          },
          {
            "title": "步驟 3：以最終選用值計算 <i>A</i><sub>vo</sub> 與 <i>G</i><sub>v</sub>",
            "html": "使用 <span class=\"math\"><i>I</i> = 0.2 mA</span>：<span class=\"math-block\"><i>g</i><sub>m</sub> = <span class=\"frac\"><span><i>αI</i></span><span><i>V</i><sub>T</sub></span></span> ≈ <span class=\"frac\"><span>0.2</span><span>0.025</span></span> = 8 mA/V&emsp;，&emsp;<i>A</i><sub>vo</sub> = −<i>g</i><sub>m</sub><i>R</i><sub>C</sub> = −8 × 22 = <b>−176 V/V</b></span><span class=\"math-block\"><i>r</i><sub>π</sub> = <span class=\"frac\"><span>100</span><span>8</span></span> = 12.5 kΩ&emsp;，&emsp;<i>R</i><sub>in</sub> = 91 ∥ 12.5 = 11 kΩ</span><span class=\"math-block\"><i>G</i><sub>v</sub> = −<span class=\"frac\"><span>11</span><span>20 + 11</span></span> × 8(22 ∥ 20) = <b>−29.7 V/V</b></span>"
          }
        ],
        "pitfalls": [
          "<b>別忘了 <i>V</i><sub>B</sub> 是負電位：</b> 因基極電流是「流入」基極，故 <i>V</i><sub>B</sub> = 0 − <i>I</i><sub>B</sub><i>R</i><sub>B</sub> = −0.2 V，而不是 +0.2 V。",
          "<b>注意開路增益 <i>A</i><sub>vo</sub> 與整體增益 <i>G</i><sub>v</sub> 的定義差別：</b> <i>A</i><sub>vo</sub> 是無訊號源內阻、無負載電阻下的基地對集極增益（−176 V/V）；接上 <i>R</i><sub>sig</sub> = <i>R</i><sub>L</sub> = 20 kΩ 後才得到整體增益 <i>G</i><sub>v</sub> = −29.7 V/V。"
        ],
        "finalAnswer": "I = 0.2 mA, R_B = 91 kΩ, R_C = 22 kΩ, A_vo = −176 V/V, G_v = −29.7 V/V"
      }
    },
    {
      "id": "p6.132",
      "kind": "problem",
      "number": "6.132",
      "section": "6.5",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 1,
      "devices": [
        "BJT"
      ],
      "topics": [
        "雙級串接 CE",
        "級間負載效應",
        "多級放大器"
      ],
      "keywords": "6.132 BJT cascade two-stage CE Rin1 Rin2 2.32k 1368.5 雙級串接 共射極 級間負載",
      "enProblem": "The amplifier of Fig. P6.132 consists of two identical common-emitter amplifiers connected in cascade. Observe that the input resistance of the second stage, <span class=\"math\"><i>R</i><sub>in2</sub></span>, constitutes the load resistance of the first stage. <div class=\"en-subparts\"><div><b>(a)</b> For <span class=\"math\"><i>V</i><sub>CC</sub> = 15 V</span>, <span class=\"math\"><i>R</i><sub>1</sub> = 100 kΩ</span>, <span class=\"math\"><i>R</i><sub>2</sub> = 47 kΩ</span>, <span class=\"math\"><i>R</i><sub>E</sub> = 3.9 kΩ</span>, <span class=\"math\"><i>R</i><sub>C</sub> = 6.8 kΩ</span>, and <span class=\"math\">β = 100</span>, determine the dc collector current and dc collector voltage of each transistor.</div><div><b>(b)</b> Draw the small-signal equivalent circuit of the entire amplifier and give the values of all its components.</div><div><b>(c)</b> Find <span class=\"math\"><i>R</i><sub>in1</sub></span> and <span class=\"math\"><span class=\"frac\"><span><i>v</i><sub>b1</sub></span><span><i>v</i><sub>sig</sub></span></span></span> for <span class=\"math\"><i>R</i><sub>sig</sub> = 5 kΩ</span>.</div><div><b>(d)</b> Find <span class=\"math\"><i>R</i><sub>in2</sub></span> and <span class=\"math\"><span class=\"frac\"><span><i>v</i><sub>b2</sub></span><span><i>v</i><sub>b1</sub></span></span></span>.</div><div><b>(e)</b> For <span class=\"math\"><i>R</i><sub>L</sub> = 2 kΩ</span>, find <span class=\"math\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>b2</sub></span></span></span>.</div><div><b>(f)</b> Find the overall voltage gain <span class=\"math\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span></span>.</div></div>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_132.webp",
          "caption": "原題電路圖 Figure P6.132"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_132_prob.webp",
          "caption": "課本原題 Problem 6.132"
        },
        {
          "src": "./assets/electronics-ch6/p6_132_prob_2.webp",
          "caption": "課本原題 Problem 6.132（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_132_prob.webp",
          "caption": "課本原題 Problem 6.132"
        },
        {
          "src": "./assets/electronics-ch6/p6_132_prob_2.webp",
          "caption": "課本原題 Problem 6.132（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_132.webp",
          "caption": "原題電路圖 Figure P6.132"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_132_sol.webp",
          "caption": "官方解答手冊 6.132"
        },
        {
          "src": "./assets/electronics-ch6/p6_132_sol_2.webp",
          "caption": "官方解答手冊 6.132（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_132_sol_fig.webp",
          "caption": "官方解答附圖（Problem 6.132）"
        }
      ],
      "zhTranslation": "圖 P6.132 的放大器由兩個完全相同的共射極放大器串接（Cascade）組成。注意第二級的輸入電阻 <span class=\"math\"><i>R</i><sub>in2</sub></span> 即構成第一級的負載電阻。<br>(a) 已知 <span class=\"math\"><i>V</i><sub>CC</sub> = 15 V</span>、<span class=\"math\"><i>R</i><sub>1</sub> = 100 kΩ</span>、<span class=\"math\"><i>R</i><sub>2</sub> = 47 kΩ</span>、<span class=\"math\"><i>R</i><sub>E</sub> = 3.9 kΩ</span>、<span class=\"math\"><i>R</i><sub>C</sub> = 6.8 kΩ</span> 與 <span class=\"math\"><i>β</i> = 100</span>，求每個電晶體的直流集極電流與直流集極電壓。<br>(b) 繪出整個放大器的小訊號等效電路，並標明所有元件數值。<br>(c) 當 <span class=\"math\"><i>R</i><sub>sig</sub> = 5 kΩ</span> 時，求 <span class=\"math\"><i>R</i><sub>in1</sub></span> 與 <span class=\"math\"><i>v</i><sub>b1</sub> / <i>v</i><sub>sig</sub></span>。<br>(d) 求 <span class=\"math\"><i>R</i><sub>in2</sub></span> 與 <span class=\"math\"><i>v</i><sub>b2</sub> / <i>v</i><sub>b1</sub></span>。<br>(e) 當 <span class=\"math\"><i>R</i><sub>L</sub> = 2 kΩ</span> 時，求 <span class=\"math\"><i>v</i><sub>o</sub> / <i>v</i><sub>b2</sub></span>。<br>(f) 求整體電壓增益 <span class=\"math\"><i>v</i><sub>o</sub> / <i>v</i><sub>sig</sub></span>。",
      "zhHint": "兩級之間以耦合電容隔離直流，故兩顆電晶體直流完全相同；分析交流時從後往前或由輸入往輸出逐級相乘，記得第一級的負載是 <i>R</i><sub>C</sub> ∥ <i>R</i><sub>in2</sub>。",
      "zhGuide": {
        "concept": "多級串接（Cascade）放大器分析關鍵：級間電容使各級直流獨立、交流耦合；前級的有效負載必須並聯後級的輸入電阻 <i>R</i><sub>in2</sub>，整體增益等於各級傳輸比與電壓增益的連乘積。",
        "steps": [
          {
            "title": "步驟 1：(a) 求兩級共同的直流工作點",
            "html": "因兩級電路對稱且經電容隔離：<span class=\"math-block\"><i>V</i><sub>BB</sub> = 15 × <span class=\"frac\"><span>47</span><span>100 + 47</span></span> = 4.8 V&emsp;，&emsp;<i>R</i><sub>B</sub> = 100 ∥ 47 = 32 kΩ</span><span class=\"math-block\"><i>I</i><sub>E</sub> = <span class=\"frac\"><span>4.8 − 0.7</span><span>3.9 + 32/101</span></span> = 0.97 mA ≃ <b>1 mA</b>&emsp;⇒&emsp;<i>I</i><sub>C</sub> = <i>αI</i><sub>E</sub> ≃ <b>1 mA</b></span><span class=\"math-block\"><i>V</i><sub>C</sub> = <i>V</i><sub>CC</sub> − <i>I</i><sub>C</sub><i>R</i><sub>C</sub> = 15 − 1 × 6.8 = <b>8.2 V</b></span>"
          },
          {
            "title": "步驟 2：(b) 小訊號等效電路元件數值",
            "html": "每一級電晶體的小訊號參數為：<span class=\"math-block\"><i>g</i><sub>m</sub> = <span class=\"frac\"><span><i>I</i><sub>C</sub></span><span><i>V</i><sub>T</sub></span></span> = <span class=\"frac\"><span>1 mA</span><span>25 mV</span></span> = <b>40 mA/V</b>&emsp;，&emsp;<i>r</i><sub>π</sub> = <span class=\"frac\"><span><i>β</i></span><span><i>g</i><sub>m</sub></span></span> = <span class=\"frac\"><span>100</span><span>40</span></span> = <b>2.5 kΩ</b></span>其餘串接等效電路元件為：<span class=\"math\"><i>R</i><sub>sig</sub> = 5 kΩ</span>、<span class=\"math\"><i>R</i><sub>1</sub> = 100 kΩ</span>、<span class=\"math\"><i>R</i><sub>2</sub> = 47 kΩ</span>、<span class=\"math\"><i>R</i><sub>C</sub> = 6.8 kΩ</span>、<span class=\"math\"><i>R</i><sub>L</sub> = 2 kΩ</span>。"
          },
          {
            "title": "步驟 3：(c)~(f) 逐級計算輸入電阻與電壓增益",
            "html": "(c) 第一級輸入電阻與輸入分壓比：<span class=\"math-block\"><i>R</i><sub>in1</sub> = <i>R</i><sub>1</sub> ∥ <i>R</i><sub>2</sub> ∥ <i>r</i><sub>π</sub> = 32 ∥ 2.5 = <b>2.32 kΩ</b>&emsp;，&emsp;<span class=\"frac\"><span><i>v</i><sub>b1</sub></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span>2.32</span><span>2.32 + 5</span></span> = <b>0.32 V/V</b></span>(d) 第二級輸入電阻與第一級增益（以 <i>R</i><sub>in2</sub> 為負載）：<span class=\"math-block\"><i>R</i><sub>in2</sub> = <i>R</i><sub>in1</sub> = <b>2.32 kΩ</b>&emsp;，&emsp;<span class=\"frac\"><span><i>v</i><sub>b2</sub></span><span><i>v</i><sub>b1</sub></span></span> = −<i>g</i><sub>m</sub>(<i>R</i><sub>C</sub> ∥ <i>R</i><sub>in2</sub>) = −40(6.8 ∥ 2.32) = <b>−69.2 V/V</b></span>(e) 第二級增益（以 <i>R</i><sub>L</sub> = 2 kΩ 為負載）：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>b2</sub></span></span> = −<i>g</i><sub>m</sub>(<i>R</i><sub>C</sub> ∥ <i>R</i><sub>L</sub>) = −40(6.8 ∥ 2) = <b>−61.8 V/V</b></span>(f) 整體電壓增益：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>b2</sub></span></span> × <span class=\"frac\"><span><i>v</i><sub>b2</sub></span><span><i>v</i><sub>b1</sub></span></span> × <span class=\"frac\"><span><i>v</i><sub>b1</sub></span><span><i>v</i><sub>sig</sub></span></span> = (−61.8) × (−69.2) × 0.32 = <b>1368.5 V/V</b></span>"
          }
        ],
        "pitfalls": [
          "<b>兩級反相變成同相：</b> 兩個反相的共射極串接後負負得正，整體電壓增益為正值（+1368.5 V/V）。",
          "<b>不可直接把兩級開路增益相乘：</b> 必須把第二級輸入電阻 <i>R</i><sub>in2</sub> = 2.32 kΩ 並聯在第一級集極，才能正確計入級間負載效應。"
        ],
        "finalAnswer": "(a) I_C ≈ 1 mA, V_C = 8.2 V; (b) g_m = 40 mA/V, r_π = 2.5 kΩ; (c) R_in1 = 2.32 kΩ, v_b1/v_sig = 0.32 V/V; (d) R_in2 = 2.32 kΩ, v_b2/v_b1 = −69.2 V/V; (e) v_o/v_b2 = −61.8 V/V; (f) v_o/v_sig = 1368.5 V/V"
      }
    },
    {
      "id": "p6.133",
      "kind": "problem",
      "number": "6.133",
      "section": "6.5",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "集極-基極回授",
        "射極電阻",
        "T 型等效模型"
      ],
      "keywords": "6.133 BJT collector feedback emitter resistor T model 0.495 mA -71.9 集極回授 射極電阻 T模型",
      "enProblem": "The BJT in the circuit of Fig. P6.133 has <span class=\"math\">β = 100</span>. <div class=\"en-subparts\"><div><b>(a)</b> Find the dc collector current and the dc voltage at the collector.</div><div><b>(b)</b> Replacing the transistor by its T model, draw the small-signal equivalent circuit of the amplifier. Analyze the resulting circuit to determine the voltage gain <span class=\"math\"><i>v</i><sub>o</sub>/<i>v</i><sub>i</sub></span>.</div></div>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_133.webp",
          "caption": "原題電路圖 Figure P6.133"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_133_prob.webp",
          "caption": "課本原題 Problem 6.133"
        },
        {
          "src": "./assets/electronics-ch6/p6_133_prob_2.webp",
          "caption": "課本原題 Problem 6.133（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_133_prob.webp",
          "caption": "課本原題 Problem 6.133"
        },
        {
          "src": "./assets/electronics-ch6/p6_133_prob_2.webp",
          "caption": "課本原題 Problem 6.133（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_133.webp",
          "caption": "原題電路圖 Figure P6.133"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_133_sol.webp",
          "caption": "官方解答手冊 6.133"
        },
        {
          "src": "./assets/electronics-ch6/p6_133_sol_2.webp",
          "caption": "官方解答手冊 6.133（續 2）"
        }
      ],
      "zhTranslation": "圖 P6.133 電路中的 BJT 具有 <span class=\"math\"><i>β</i> = 100</span>。<br>(a) 試求直流集極電流 <span class=\"math\"><i>I</i><sub>C</sub></span> 與集極的直流電壓 <span class=\"math\"><i>V</i><sub>C</sub></span>。<br>(b) 以 T 型模型取代電晶體，繪出該放大器的小訊號等效電路，並分析所得電路以求取電壓增益 <span class=\"math\"><i>v</i><sub>o</sub> / <i>v</i><sub>i</sub></span>。",
      "zhHint": "直流方面，集極上方的 0.5 mA 定電流源剛好全部流入 BJT 射極（<i>I</i><sub>E</sub> = 0.5 mA），由此直接算 <i>I</i><sub>B</sub>、<i>I</i><sub>C</sub> 與 <i>V</i><sub>C</sub>；交流方面，利用 T 型模型可直接求得射極電流 <i>i</i> = <i>v</i><sub>i</sub>/(<i>r</i><sub>e</sub> + <i>R</i><sub>e</sub>)，再列輸出節點 KCL。",
      "zhGuide": {
        "concept": "帶定電流源偏壓與 200 kΩ 集極-基極回授電阻的射極退化 CE 放大器：直流時基極電流與集極電流皆匯聚至射極並等於電流源；交流時 <i>v</i><sub>i</sub> 直接驅動基極與 200 kΩ 左端，形成前饋路徑與輸出回授。",
        "steps": [
          {
            "title": "步驟 1：(a) 求直流電流 <i>I</i><sub>C</sub> 與直流電壓 <i>V</i><sub>C</sub>",
            "html": "由於直流下耦合電容開路，0.5 mA 定電流源在集極節點分流為 <span class=\"math\"><i>I</i><sub>B</sub></span> 與 <span class=\"math\"><i>I</i><sub>C</sub></span>，最後又在射極重新匯合為 <span class=\"math\"><i>I</i><sub>E</sub> = 0.5 mA</span>：<span class=\"math-block\"><i>I</i><sub>B</sub> = <span class=\"frac\"><span>0.5 mA</span><span><i>β</i> + 1</span></span> = <span class=\"frac\"><span>0.5</span><span>101</span></span> ≈ 0.00495 mA (≈ 0.005 mA)&emsp;，&emsp;<i>I</i><sub>C</sub> = 0.5 − 0.005 = <b>0.495 mA</b></span>集極電壓由射極電阻壓降、<i>V</i><sub>BE</sub> 及 200 kΩ 回授電阻壓降相加而得（取 <span class=\"math\"><i>V</i><sub>BE</sub> = 0.7 V</span>）：<span class=\"math-block\"><i>V</i><sub>C</sub> = <i>I</i><sub>B</sub> × 200 kΩ + <i>I</i><sub>E</sub> × 0.2 kΩ + <i>V</i><sub>BE</sub> = 0.00495 × 200 + 0.5 × 0.2 + 0.7 = <b>1.79 V ≈ 1.8 V</b></span><small>（註：官方解答手冊中此行誤植為 1.18 V，正確四則運算為 1.0 + 0.1 + 0.7 = 1.8 V，以精確 <i>I</i><sub>B</sub> 算則為 1.79 V。）</small>"
          },
          {
            "title": "步驟 2：(b) 以 T 型模型推導電壓增益 <i>v</i><sub>o</sub> / <i>v</i><sub>i</sub>",
            "html": "計算 T 型模型參數（<span class=\"math\"><i>α</i> = 100/101 ≈ 0.99</span>）：<span class=\"math-block\"><i>g</i><sub>m</sub> = <span class=\"frac\"><span>0.495</span><span>0.025</span></span> ≈ 20 mA/V&emsp;，&emsp;<i>r</i><sub>e</sub> = <span class=\"frac\"><span><i>V</i><sub>T</sub></span><span><i>I</i><sub>E</sub></span></span> = <span class=\"frac\"><span>25 mV</span><span>0.5 mA</span></span> = 50 Ω</span>在 T 型小訊號等效電路中，基極直接接至電壓源 <span class=\"math\"><i>v</i><sub>i</sub></span>，故射極分支電流 <span class=\"math\"><i>i</i></span> 為：<span class=\"math-block\"><i>i</i> = <span class=\"frac\"><span><i>v</i><sub>i</sub></span><span><i>r</i><sub>e</sub> + <i>R</i><sub>e</sub></span></span> = <span class=\"frac\"><span><i>v</i><sub>i</sub></span><span>50 + 200</span></span> = <span class=\"frac\"><span><i>v</i><sub>i</sub></span><span>0.25 kΩ</span></span> = 4<i>v</i><sub>i</sub> (mA，<i>v</i><sub>i</sub> 單位為 V)</span>對輸出節點（集極）列 KCL（電阻單位為 kΩ）：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span>20</span></span> + <i>αi</i> + <span class=\"frac\"><span><i>v</i><sub>o</sub> − <i>v</i><sub>i</sub></span><span>200</span></span> = 0&emsp;⇒&emsp;<span class=\"frac\"><span><i>v</i><sub>o</sub></span><span>20</span></span> + 0.99 × 4<i>v</i><sub>i</sub> + <span class=\"frac\"><span><i>v</i><sub>o</sub></span><span>200</span></span> − <span class=\"frac\"><span><i>v</i><sub>i</sub></span><span>200</span></span> = 0</span>整理得：<span class=\"math-block\"><i>v</i><sub>o</sub>(<span class=\"frac\"><span>1</span><span>20</span></span> + <span class=\"frac\"><span>1</span><span>200</span></span>) = −<i>v</i><sub>i</sub>(4 × 0.99 − <span class=\"frac\"><span>1</span><span>200</span></span>)&emsp;⇒&emsp;<span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>i</sub></span></span> = <b>−71.9 V/V</b></span>"
          }
        ],
        "pitfalls": [
          "<b>官方手冊勘誤提醒：</b> 6.133(a) 官方手冊算式寫 0.005 × 200 + 0.5 × 0.2 + 0.7 卻印成 1.18 V，考試時務必自行核對得 1.8 V（或 1.79 V）。",
          "<b>別忽略 200 kΩ 的前饋電流：</b> 200 kΩ 跨接在輸出 <i>v</i><sub>o</sub> 與輸入 <i>v</i><sub>i</sub> 之間，在 KCL 中會產生 (<i>v</i><sub>o</sub> − <i>v</i><sub>i</sub>)/200 項。"
        ],
        "finalAnswer": "(a) I_C = 0.495 mA, V_C = 1.79 V (≈ 1.8 V; 官方手冊誤植為 1.18 V); (b) v_o/v_i = −71.9 V/V"
      }
    },
    {
      "id": "p6.134",
      "kind": "problem",
      "number": "6.134",
      "section": "6.5",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "PNP 射極隨耦器",
        "直接耦合",
        "電流增益與輸出電阻"
      ],
      "keywords": "6.134 PNP emitter follower direct coupled Rin 130.4k gain 0.55 current gain 62.9 Rout 789 ohm PNP 射極隨耦器 輸出電阻",
      "enProblem": "For the emitter follower in Fig. P6.134, the signal source is directly coupled to the transistor base. If the dc component of <span class=\"math\"><i>v</i><sub>sig</sub></span> is zero, find the dc emitter current. Assume <span class=\"math\">β = 100</span>. Neglecting <span class=\"math\"><i>r</i><sub>o</sub></span>, find <span class=\"math\"><i>R</i><sub>in</sub></span>, the voltage gain <span class=\"math\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span></span>, the current gain <span class=\"math\"><span class=\"frac\"><span><i>i</i><sub>o</sub></span><span><i>i</i><sub>i</sub></span></span></span>, and the output resistance <span class=\"math\"><i>R</i><sub>out</sub></span>.",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_134.webp",
          "caption": "原題電路圖 Figure P6.134"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_134_prob.webp",
          "caption": "課本原題 Problem 6.134"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_134_prob.webp",
          "caption": "課本原題 Problem 6.134"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_134.webp",
          "caption": "原題電路圖 Figure P6.134"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_134_sol.webp",
          "caption": "官方解答手冊 6.134"
        }
      ],
      "zhTranslation": "在圖 P6.134 的射極隨耦器中，訊號源直接耦合（Direct-coupled）至電晶體基極。若 <span class=\"math\"><i>v</i><sub>sig</sub></span> 的直流成分為零，試求直流射極電流。假設 <span class=\"math\"><i>β</i> = 100</span> 並忽略 <span class=\"math\"><i>r</i><sub>o</sub></span>，試求輸入電阻 <span class=\"math\"><i>R</i><sub>in</sub></span>、整體電壓增益 <span class=\"math\"><i>v</i><sub>o</sub> / <i>v</i><sub>sig</sub></span>、電流增益 <span class=\"math\"><i>i</i><sub>o</sub> / <i>i</i><sub>i</sub></span> 以及輸出電阻 <span class=\"math\"><i>R</i><sub>out</sub></span>。",
      "zhHint": "圖中為 PNP 電晶體，直流基極透過 100 kΩ 接至地（0 V），射極電流由 +3 V 經 3.3 kΩ 往下流，注意 <i>V</i><sub>EB</sub> = 0.7 V。小訊號時 PNP 與 NPN 公式完全相同。",
      "zhGuide": {
        "concept": "PNP 射極隨耦器（CC 組態）雖然直流電流方向與 NPN 相反，但小訊號等效模型完全一致；具有高輸入電阻、高電流增益、低輸出電阻及接近 1 的開路電壓增益。",
        "steps": [
          {
            "title": "步驟 1：求 PNP 電晶體之直流射極電流 <i>I</i><sub>E</sub>",
            "html": "直流下 <span class=\"math\"><i>v</i><sub>sig</sub> = 0</span>，故基極經 <span class=\"math\">100 kΩ</span> 接地。由射極迴路（<span class=\"math\"><i>V</i><sub>EB</sub> = 0.7 V</span>）：<span class=\"math-block\"><i>I</i><sub>E</sub> = <span class=\"frac\"><span>3 − 0.7</span><span>3.3 + <span class=\"frac\"><span>100</span><span><i>β</i> + 1</span></span></span></span> = <span class=\"frac\"><span>2.3</span><span>3.3 + 100/101</span></span> = <b>0.54 mA</b></span>進而得 <span class=\"math\"><i>r</i><sub>e</sub></span>：<span class=\"math-block\"><i>r</i><sub>e</sub> = <span class=\"frac\"><span><i>V</i><sub>T</sub></span><span><i>I</i><sub>E</sub></span></span> = <span class=\"frac\"><span>25 mV</span><span>0.54 mA</span></span> = <b>46.3 Ω</b></span>"
          },
          {
            "title": "步驟 2：求輸入電阻 <i>R</i><sub>in</sub> 與電壓增益 <i>v</i><sub>o</sub> / <i>v</i><sub>sig</sub>",
            "html": "從基極看入的輸入電阻（射極總交流負載為 <span class=\"math\">3.3 kΩ ∥ 2 kΩ = 1.245 kΩ</span>）：<span class=\"math-block\"><i>R</i><sub>in</sub> = (<i>β</i> + 1)[<i>r</i><sub>e</sub> + (3.3 ∥ 2)] = 101 × (0.0463 + 1.245) = <b>130.4 kΩ</b></span>由訊號源分壓至基極，再至射極輸出：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>b</sub></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span>130.4</span><span>130.4 + 100</span></span> = 0.566 V/V&emsp;，&emsp;<span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>b</sub></span></span> = <span class=\"frac\"><span>3.3 ∥ 2</span><span>(3.3 ∥ 2) + <i>r</i><sub>e</sub></span></span> = <span class=\"frac\"><span>1.245</span><span>1.245 + 0.0463</span></span> = 0.964 V/V</span><span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = 0.566 × 0.964 = <b>0.55 V/V</b></span>"
          },
          {
            "title": "步驟 3：求電流增益 <i>i</i><sub>o</sub> / <i>i</i><sub>i</sub> 與輸出電阻 <i>R</i><sub>out</sub>",
            "html": "已知 <span class=\"math\"><i>i</i><sub>o</sub> = <i>v</i><sub>o</sub> / 2 kΩ</span> 及 <span class=\"math\"><i>i</i><sub>i</sub> = <i>v</i><sub>b</sub> / <i>R</i><sub>in</sub> = <i>v</i><sub>b</sub> / 130.4 kΩ</span>，故：<span class=\"math-block\"><span class=\"frac\"><span><i>i</i><sub>o</sub></span><span><i>i</i><sub>i</sub></span></span> = <span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>b</sub></span></span> × <span class=\"frac\"><span>130.4</span><span>2</span></span> = 0.964 × 65.2 = <b>62.9 A/A</b></span>由輸出端（耦合電容左側）看入之輸出電阻，須將基極端 100 kΩ 除上 (<i>β</i> + 1) 反射至射極再與 3.3 kΩ 並聯：<span class=\"math-block\"><i>R</i><sub>out</sub> = 3.3 ∥ (<i>r</i><sub>e</sub> + <span class=\"frac\"><span>100</span><span><i>β</i> + 1</span></span>) = 3.3 ∥ (0.0463 + <span class=\"frac\"><span>100</span><span>101</span></span>) = <b>0.789 kΩ = 789 Ω</b></span>"
          }
        ],
        "pitfalls": [
          "<b>輸出電阻 <i>R</i><sub>out</sub> 的位置別看錯：</b> 箭頭在 2 kΩ 負載左方，因此 2 kΩ 不算在 <i>R</i><sub>out</sub> 裡面；但 3.3 kΩ 偏壓電阻在電容左邊，必須計入並聯。",
          "<b>直接耦合的影響：</b> 因為沒有輸入耦合電容，100 kΩ 會直接參與直流偏壓計算，使 <i>I</i><sub>E</sub> 明顯減少。"
        ],
        "finalAnswer": "I_E = 0.54 mA, R_in = 130.4 kΩ, v_o/v_sig = 0.55 V/V, i_o/i_i = 62.9 A/A, R_out = 789 Ω"
      }
    },
    {
      "id": "p6.135",
      "kind": "problem",
      "number": "6.135",
      "section": "6.5",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 2,
      "devices": [
        "BJT"
      ],
      "topics": [
        "自舉隨耦器",
        "輸入電阻倍增",
        "T 型等效模型"
      ],
      "keywords": "6.135 BJT bootstrapped follower CB Rin 148.3k 18.21k gain 0.93 0.64 自舉隨耦器 自舉電路",
      "enProblem": "For the circuit in Fig. P6.135, called a bootstrapped follower: <div class=\"en-subparts\"><div><b>(a)</b> Find the dc emitter current and <span class=\"math\"><i>g</i><sub>m</sub>, <i>r</i><sub>e</sub>,</span> and <span class=\"math\"><i>r</i><sub>π</sub></span>. Use <span class=\"math\">β = 100</span>.</div><div><b>(b)</b> Replace the BJT with its T model (neglecting <span class=\"math\"><i>r</i><sub>o</sub></span>), and analyze the circuit to determine the input resistance <span class=\"math\"><i>R</i><sub>in</sub></span> and the voltage gain <span class=\"math\"><i>v</i><sub>o</sub>/<i>v</i><sub>sig</sub></span>.</div><div><b>(c)</b> Repeat (b) for the case when capacitor <span class=\"math\"><i>C</i><sub>B</sub></span> is open-circuited. Compare the results with those obtained in (b) to find the advantages of bootstrapping.</div></div>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_135.webp",
          "caption": "原題電路圖 Figure P6.135"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_135_prob.webp",
          "caption": "課本原題 Problem 6.135"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_135_prob.webp",
          "caption": "課本原題 Problem 6.135"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_135.webp",
          "caption": "原題電路圖 Figure P6.135"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_135_sol.webp",
          "caption": "官方解答手冊 6.135"
        },
        {
          "src": "./assets/electronics-ch6/p6_135_sol_2.webp",
          "caption": "官方解答手冊 6.135（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_135_sol_3.webp",
          "caption": "官方解答手冊 6.135（續 3）"
        },
        {
          "src": "./assets/electronics-ch6/p6_135_sol_4.webp",
          "caption": "官方解答手冊 6.135（續 4）"
        }
      ],
      "zhTranslation": "圖 P6.135 的電路稱為「自舉隨耦器（Bootstrapped Follower）」。<br>(a) 試求直流射極電流 <span class=\"math\"><i>I</i><sub>E</sub></span> 與小訊號參數 <span class=\"math\"><i>g</i><sub>m</sub></span>、<span class=\"math\"><i>r</i><sub>e</sub></span> 與 <span class=\"math\"><i>r</i><sub>π</sub></span>。取 <span class=\"math\"><i>β</i> = 100</span>。<br>(b) 以 BJT 的 T 型模型取代電晶體（忽略 <span class=\"math\"><i>r</i><sub>o</sub></span>），分析電路以求得輸入電阻 <span class=\"math\"><i>R</i><sub>in</sub></span> 與整體電壓增益 <span class=\"math\"><i>v</i><sub>o</sub> / <i>v</i><sub>sig</sub></span>。<br>(c) 當電容 <span class=\"math\"><i>C</i><sub>B</sub></span> 開路時重複 (b) 小題的計算。比較此結果與 (b) 所求得的結果，以說明自舉（Bootstrapping）技術的優點。",
      "zhHint": "自舉電容 <i>C</i><sub>B</sub> 在交流時將 10 kΩ 基極偏壓電阻的下端接到輸出端 <i>v</i><sub>e</sub>（≈ <i>v</i><sub>b</sub>），使該電阻兩端幾乎沒有壓差（僅 <i>i</i><sub>e</sub><i>r</i><sub>e</sub>），大幅降低分流電流、進而暴增 <i>R</i><sub>in</sub>。",
      "zhGuide": {
        "concept": "自舉電路（Bootstrapping）利用正回授電容 <i>C</i><sub>B</sub> 讓偏壓電阻下端隨著射極輸出電壓一起升降，藉此極大化交流等效輸入電阻，顯著減少訊號源內阻造成的衰減。",
        "steps": [
          {
            "title": "步驟 1：(a) 直流分析與小訊號參數",
            "html": "直流下電容開路，+9 V 與兩個 20 kΩ 分壓電阻轉為戴維寧等效（4.5 V 與 10 kΩ），再串聯接至基極的 10 kΩ（合計 20 kΩ）：<span class=\"math-block\"><i>I</i><sub>E</sub> = <span class=\"frac\"><span>4.5 − 0.7</span><span>2 + 20/101</span></span> = <b>1.73 mA</b>&emsp;，&emsp;<i>I</i><sub>C</sub> = 0.99 × 1.73 = 1.71 mA</span><span class=\"math-block\"><i>g</i><sub>m</sub> = <span class=\"frac\"><span><i>I</i><sub>C</sub></span><span><i>V</i><sub>T</sub></span></span> = <b>68.4 mA/V</b>&emsp;，&emsp;<i>r</i><sub>e</sub> = <span class=\"frac\"><span>25 mV</span><span>1.73 mA</span></span> = <b>14.5 Ω</b>&emsp;，&emsp;<i>r</i><sub>π</sub> = 101 × 0.0145 = <b>1.46 kΩ</b></span>"
          },
          {
            "title": "步驟 2：(b) 接上自舉電容 <i>C</i><sub>B</sub>（交流短路）之分析",
            "html": "由 T 型等效電路，10 kΩ 偏壓電阻跨接在 <i>r</i><sub>e</sub> 兩端（流過向下電流為 <span class=\"math\"><i>i</i><sub>e</sub><i>r</i><sub>e</sub> / 10</span>，電阻單位 kΩ），與射極 2 kΩ 並聯的下端 10 kΩ 形成 <span class=\"math\">10 ∥ 2 kΩ</span>：<span class=\"math-block\"><i>v</i><sub>e</sub> = (<i>i</i><sub>e</sub> + <i>i</i><sub>e</sub> <span class=\"frac\"><span><i>r</i><sub>e</sub></span><span>10</span></span>)(10 ∥ 2)&emsp;，&emsp;<i>v</i><sub>b</sub> = <i>v</i><sub>e</sub> + <i>i</i><sub>e</sub><i>r</i><sub>e</sub>&emsp;，&emsp;<i>i</i><sub>i</sub> = <span class=\"frac\"><span><i>i</i><sub>e</sub></span><span><i>β</i> + 1</span></span> + <i>i</i><sub>e</sub> <span class=\"frac\"><span><i>r</i><sub>e</sub></span><span>10</span></span></span>輸入電阻為：<span class=\"math-block\"><i>R</i><sub>in</sub> = <span class=\"frac\"><span><i>v</i><sub>b</sub></span><span><i>i</i><sub>i</sub></span></span> = <span class=\"frac\"><span>(<i>β</i> + 1)(10 ∥ 2)(1 + <i>r</i><sub>e</sub>/10) + (<i>β</i> + 1)<i>r</i><sub>e</sub></span><span>1 + (<i>β</i> + 1)<i>r</i><sub>e</sub>/10</span></span> = <span class=\"frac\"><span>101 × 1.667 × 1.00145 + 1.4645</span><span>1 + 0.14645</span></span> = <b>148.3 kΩ</b></span>整體電壓增益為：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>b</sub></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span>148.3</span><span>148.3 + 10</span></span> = 0.937&emsp;，&emsp;<span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>b</sub></span></span> = <span class=\"frac\"><span>1.00145 × (10 ∥ 2)</span><span>1.00145 × (10 ∥ 2) + 0.0145</span></span> = 0.991 V/V</span><span class=\"math-block\"><i>G</i><sub>v</sub> = <span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = 0.937 × 0.991 = <b>0.93 V/V</b></span>"
          },
          {
            "title": "步驟 3：(c) 當 <i>C</i><sub>B</sub> 開路時之分析與比較",
            "html": "若 <i>C</i><sub>B</sub> 開路，原 10 kΩ + (20 ∥ 20) kΩ = 20 kΩ 直接對地並聯於輸入端：<span class=\"math-block\"><i>R</i><sub>in</sub> = 20 kΩ ∥ (<i>β</i> + 1)(<i>r</i><sub>e</sub> + 2) = 20 ∥ (101 × 2.0145) = <b>18.21 kΩ</b></span><span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>b</sub></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span>18.21</span><span>18.21 + 10</span></span> = 0.646 V/V&emsp;，&emsp;<span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>b</sub></span></span> = <span class=\"frac\"><span>2</span><span>2 + 0.0145</span></span> = 0.993 V/V&emsp;⇒&emsp;<i>G</i><sub>v</sub> = <b>0.64 V/V</b></span><b>比較結論：</b> 透過自舉技術，輸入電阻由 18.21 kΩ 暴增逾 8 倍至 148.3 kΩ，使整體電壓增益由 0.64 V/V 大幅提升至 0.93 V/V。"
          }
        ],
        "pitfalls": [
          "<b>小電阻並聯容易搞錯：</b> 當 <i>C</i><sub>B</sub> 短路時，原本與兩個 20 kΩ（並聯為 10 kΩ）交會的節點被接到射極輸出 <i>v</i><sub>e</sub>，因此對地呈現 (10 kΩ ∥ 2 kΩ) 的有效射極負載，而非單純 2 kΩ。",
          "<b><i>r</i><sub>e</sub> 單位換算：</b> 算 <i>r</i><sub>e</sub> / 10 時要記得 10 是 10 kΩ，所以 <i>r</i><sub>e</sub> = 0.0145 kΩ，比值為 0.00145。"
        ],
        "finalAnswer": "(a) I_E = 1.73 mA, g_m = 68.4 mA/V, r_e = 14.5 Ω, r_π = 1.46 kΩ; (b) R_in = 148.3 kΩ, v_o/v_sig = 0.93 V/V; (c) R_in = 18.21 kΩ, v_o/v_sig = 0.64 V/V（自舉大幅提高輸入電阻與整體增益）"
      }
    },
    {
      "id": "p6.136",
      "kind": "problem",
      "number": "6.136",
      "section": "6.5",
      "ready": true,
      "essential": false,
      "design": false,
      "difficulty": 1,
      "devices": [
        "BJT"
      ],
      "topics": [
        "雙級射極隨耦器",
        "達靈頓概念",
        "高輸入阻抗緩衝器"
      ],
      "keywords": "6.136 BJT two-stage emitter follower Darlington Rin 456k gain 0.814 雙級射極隨耦器 緩衝級",
      "enProblem": "For the follower circuit in Fig. P6.136, let transistor <span class=\"math\"><i>Q</i><sub>1</sub></span> have <span class=\"math\">β = 50</span> and transistor <span class=\"math\"><i>Q</i><sub>2</sub></span> have <span class=\"math\">β = 100</span>, and neglect the effect of <span class=\"math\"><i>r</i><sub>o</sub></span>. Use <span class=\"math\"><i>V</i><sub>BE</sub> = 0.7 V</span>. <div class=\"en-subparts\"><div><b>(a)</b> Find the emitter currents of <span class=\"math\"><i>Q</i><sub>1</sub></span> and <span class=\"math\"><i>Q</i><sub>2</sub></span>. Also, find the dc voltages <span class=\"math\"><i>V</i><sub>B1</sub></span> and <span class=\"math\"><i>V</i><sub>B2</sub></span>.</div><div><b>(b)</b> If a load resistance <span class=\"math\"><i>R</i><sub>L</sub> = 1 kΩ</span> is connected to the output terminal, find the voltage gain from the base to the emitter of <span class=\"math\"><i>Q</i><sub>2</sub></span>, <span class=\"math\"><span class=\"frac\"><span><i>v</i><sub>e2</sub></span><span><i>v</i><sub>b2</sub></span></span></span>, and find the input resistance <span class=\"math\"><i>R</i><sub>in2</sub></span> looking into the base of <span class=\"math\"><i>Q</i><sub>2</sub></span>. (Hint: Consider <span class=\"math\"><i>Q</i><sub>2</sub></span> as an emitter follower fed by a voltage <span class=\"math\"><i>v</i><sub>b2</sub></span> at its base.)</div><div><b>(c)</b> Replacing <span class=\"math\"><i>Q</i><sub>2</sub></span> with its input resistance <span class=\"math\"><i>R</i><sub>in2</sub></span> found in (b), analyze the circuit of emitter follower <span class=\"math\"><i>Q</i><sub>1</sub></span> to determine its input resistance <span class=\"math\"><i>R</i><sub>in</sub></span> and the gain from its base to its emitter, <span class=\"math\"><span class=\"frac\"><span><i>v</i><sub>e1</sub></span><span><i>v</i><sub>b1</sub></span></span></span>.</div><div><b>(d)</b> If the circuit is fed with a source having a 100-kΩ resistance, find the transmission to the base of <span class=\"math\"><i>Q</i><sub>1</sub></span>, <span class=\"math\"><span class=\"frac\"><span><i>v</i><sub>b1</sub></span><span><i>v</i><sub>sig</sub></span></span></span>.</div><div><b>(e)</b> Find the overall voltage gain <span class=\"math\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span></span>.</div></div>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/fig_p6_136.webp",
          "caption": "原題電路圖 Figure P6.136"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_136_prob.webp",
          "caption": "課本原題 Problem 6.136"
        },
        {
          "src": "./assets/electronics-ch6/p6_136_prob_2.webp",
          "caption": "課本原題 Problem 6.136（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_136_prob_3.webp",
          "caption": "課本原題 Problem 6.136（續 3）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_136_prob.webp",
          "caption": "課本原題 Problem 6.136"
        },
        {
          "src": "./assets/electronics-ch6/p6_136_prob_2.webp",
          "caption": "課本原題 Problem 6.136（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/p6_136_prob_3.webp",
          "caption": "課本原題 Problem 6.136（續 3）"
        },
        {
          "src": "./assets/electronics-ch6/fig_p6_136.webp",
          "caption": "原題電路圖 Figure P6.136"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_136_sol.webp",
          "caption": "官方解答手冊 6.136"
        },
        {
          "src": "./assets/electronics-ch6/p6_136_sol_2.webp",
          "caption": "官方解答手冊 6.136（續 2）"
        }
      ],
      "zhTranslation": "在圖 P6.136 的隨耦器電路中，令電晶體 <span class=\"math\"><i>Q</i><sub>1</sub></span> 的 <span class=\"math\"><i>β</i> = 50</span>，電晶體 <span class=\"math\"><i>Q</i><sub>2</sub></span> 的 <span class=\"math\"><i>β</i> = 100</span>，忽略 <span class=\"math\"><i>r</i><sub>o</sub></span> 的效應，並使用 <span class=\"math\"><i>V</i><sub>BE</sub> = 0.7 V</span>。<br>(a) 試求 <span class=\"math\"><i>Q</i><sub>1</sub></span> 與 <span class=\"math\"><i>Q</i><sub>2</sub></span> 的直流射極電流，並求直流電壓 <span class=\"math\"><i>V</i><sub>B1</sub></span> 與 <span class=\"math\"><i>V</i><sub>B2</sub></span>。<br>(b) 若於輸出端接上負載電阻 <span class=\"math\"><i>R</i><sub>L</sub> = 1 kΩ</span>，試求 <span class=\"math\"><i>Q</i><sub>2</sub></span> 基極至射極的電壓增益 <span class=\"math\"><i>v</i><sub>o</sub> / <i>v</i><sub>b2</sub></span>，以及從 <span class=\"math\"><i>Q</i><sub>2</sub></span> 基極看入的輸入電阻 <span class=\"math\"><i>R</i><sub>ib2</sub></span>。（提示：將 <span class=\"math\"><i>Q</i><sub>2</sub></span> 視為基極受電壓 <span class=\"math\"><i>v</i><sub>b2</sub></span> 驅動的射極隨耦器。）<br>(c) 以 (b) 求得的輸入電阻 <span class=\"math\"><i>R</i><sub>ib2</sub></span> 取代 <span class=\"math\"><i>Q</i><sub>2</sub></span>，分析射極隨耦器 <span class=\"math\"><i>Q</i><sub>1</sub></span> 的電路，求其輸入電阻 <span class=\"math\"><i>R</i><sub>in</sub></span> 及基極至射極的增益 <span class=\"math\"><i>v</i><sub>e1</sub> / <i>v</i><sub>b1</sub></span>。<br>(d) 若此電路以內阻為 <span class=\"math\">100 kΩ</span> 的訊號源驅動，試求傳遞至 <span class=\"math\"><i>Q</i><sub>1</sub></span> 基極的電壓傳輸比 <span class=\"math\"><i>v</i><sub>b1</sub> / <i>v</i><sub>sig</sub></span>。<br>(e) 求整體電壓增益 <span class=\"math\"><i>v</i><sub>o</sub> / <i>v</i><sub>sig</sub></span>。",
      "zhHint": "先由輸出級 <i>Q</i><sub>2</sub> 往前推算直流：<i>I</i><sub>E2</sub> = 5 mA 決定了 <i>I</i><sub>B2</sub> ≈ 50 μA，再加上 50 μA 電流源就是 <i>I</i><sub>E1</sub> = 0.1 mA。小訊號同樣由後級往前反射輸入電阻即可。",
      "zhGuide": {
        "concept": "串接雙級射極隨耦器（類達靈頓組態）將兩顆 BJT 的電流增益相乘，使從輸入端看入電晶體基極的阻抗高達 (<i>β</i><sub>1</sub> + 1)(<i>β</i><sub>2</sub> + 1)<i>R</i><sub>L</sub> 等級（數 MΩ），有效克服 100 kΩ 高內阻訊號源與 1 kΩ 重負載間的阻抗失配。",
        "steps": [
          {
            "title": "步驟 1：(a) 由後往前求直流電流與電壓",
            "html": "<i>Q</i><sub>2</sub> 射極接 5 mA 定電流源，故：<span class=\"math-block\"><i>I</i><sub>E2</sub> = <b>5 mA</b>&emsp;⇒&emsp;<i>I</i><sub>B2</sub> ≈ <span class=\"frac\"><span>5 mA</span><span>100</span></span> = 0.05 mA = 50 μA</span>由 <i>Q</i><sub>1</sub> 射極節點 KCL，其射極電流須同時提供 50 μA 偏壓電流源與 <i>I</i><sub>B2</sub>：<span class=\"math-block\"><i>I</i><sub>E1</sub> = 50 μA + 50 μA = 100 μA = <b>0.1 mA</b>&emsp;⇒&emsp;<i>I</i><sub>B1</sub> = <span class=\"frac\"><span>100 μA</span><span>51</span></span> ≈ 2 μA</span><i>Q</i><sub>1</sub> 基極偏壓分壓的戴維寧等效為 2.5 V 與 0.5 MΩ：<span class=\"math-block\"><i>V</i><sub>B1</sub> = 2.5 − 2 μA × 0.5 MΩ = <b>1.5 V</b>&emsp;，&emsp;<i>V</i><sub>B2</sub> = <i>V</i><sub>B1</sub> − 0.7 = <b>0.8 V</b></span>"
          },
          {
            "title": "步驟 2：(b) 分析第二級射極隨耦器 <i>Q</i><sub>2</sub>",
            "html": "求得 <span class=\"math\"><i>r</i><sub>e2</sub> = 25 mV / 5 mA = 5 Ω</span>：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>b2</sub></span></span> = <span class=\"frac\"><span><i>R</i><sub>L</sub></span><span><i>R</i><sub>L</sub> + <i>r</i><sub>e2</sub></span></span> = <span class=\"frac\"><span>1000</span><span>1000 + 5</span></span> = <b>0.995 V/V</b></span><span class=\"math-block\"><i>R</i><sub>ib2</sub> = (<i>β</i><sub>2</sub> + 1)(<i>r</i><sub>e2</sub> + <i>R</i><sub>L</sub>) = 101 × 1.005 = <b>101.5 kΩ</b></span>"
          },
          {
            "title": "步驟 3：(c)~(e) 分析第一級 <i>Q</i><sub>1</sub> 與整體電壓增益",
            "html": "(c) 求得 <span class=\"math\"><i>r</i><sub>e1</sub> = 25 mV / 0.1 mA = 250 Ω = 0.25 kΩ</span>：<span class=\"math-block\"><i>R</i><sub>in</sub> = 1 MΩ ∥ 1 MΩ ∥ (<i>β</i><sub>1</sub> + 1)(<i>r</i><sub>e1</sub> + <i>R</i><sub>ib2</sub>) = 0.5 MΩ ∥ [51 × (0.25 + 101.5)] kΩ = 0.5 MΩ ∥ 5.2 MΩ = <b>456 kΩ</b></span><span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>e1</sub></span><span><i>v</i><sub>b1</sub></span></span> = <span class=\"frac\"><span><i>R</i><sub>ib2</sub></span><span><i>R</i><sub>ib2</sub> + <i>r</i><sub>e1</sub></span></span> = <span class=\"frac\"><span>101.5</span><span>101.5 + 0.25</span></span> = <b>0.9975 V/V</b></span>(d) 加上 <span class=\"math\"><i>R</i><sub>sig</sub> = 100 kΩ</span> 的訊號源分壓：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>b1</sub></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span><i>R</i><sub>in</sub></span><span><i>R</i><sub>in</sub> + <i>R</i><sub>sig</sub></span></span> = <span class=\"frac\"><span>456</span><span>456 + 100</span></span> = <b>0.82 V/V</b></span>(e) 整體電壓增益（因 <i>Q</i><sub>1</sub> 射極直連 <i>Q</i><sub>2</sub> 基極，故 <i>v</i><sub>b2</sub> = <i>v</i><sub>e1</sub>）：<span class=\"math-block\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = 0.82 × 0.9975 × 0.995 = <b>0.814 V/V</b></span>"
          }
        ],
        "pitfalls": [
          "<b>計算 <i>V</i><sub>B1</sub> 時不可忽略基極電流壓降：</b> 雖僅有 2 μA，但 0.5 MΩ 偏壓電阻極大，乘起來會產生整整 1 V 的壓降（2.5 V → 1.5 V）！",
          "<b>別忘記輸入偏壓電阻 1 MΩ ∥ 1 MΩ：</b> 電晶體看入阻抗雖高達 5.2 MΩ，但實際放大器輸入電阻 <i>R</i><sub>in</sub> 會被偏壓電阻拉低至 456 kΩ。"
        ],
        "finalAnswer": "(a) I_E1 = 0.1 mA, I_E2 = 5 mA, V_B1 = 1.5 V, V_B2 = 0.8 V; (b) v_o/v_b2 = 0.995 V/V, R_ib2 = 101.5 kΩ; (c) R_in = 456 kΩ, v_e1/v_b1 = 0.9975 V/V; (d) v_b1/v_sig = 0.82 V/V; (e) v_o/v_sig = 0.814 V/V"
      }
    },
    {
      "id": "p6.137",
      "kind": "problem",
      "number": "6.137",
      "section": "6.5",
      "ready": true,
      "essential": false,
      "design": true,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "增益與頻寬權衡",
        "射極退化電阻",
        "3-dB 頻率"
      ],
      "keywords": "6.137 BJT CE midband gain 100 fL 100 Hz fH 500 kHz 2 MHz Re 75 ohm 25 Hz 25 V/V 頻寬 增益頻寬積",
      "enProblem": "A CE amplifier has a midband voltage gain of <span class=\"math\">|<i>A</i><sub>M</sub>| = 100 V/V</span>, a lower 3-dB frequency of <span class=\"math\"><i>f</i><sub>L</sub> = 100 Hz</span>, and a higher 3-dB frequency <span class=\"math\"><i>f</i><sub>H</sub> = 500 kHz</span>. In Chapter 9 we will learn that connecting a resistance <span class=\"math\"><i>R</i><sub>e</sub></span> in the emitter of the BJT results in lowering <span class=\"math\"><i>f</i><sub>L</sub></span> and raising <span class=\"math\"><i>f</i><sub>H</sub></span> by the factor <span class=\"math\">(1 + <i>g</i><sub>m</sub><i>R</i><sub>e</sub>)</span>. If the BJT is biased at <span class=\"math\"><i>I</i><sub>C</sub> = 1 mA</span>, find <span class=\"math\"><i>R</i><sub>e</sub></span> that will result in <span class=\"math\"><i>f</i><sub>H</sub></span> at least equal to 2 MHz. What will the new values of <span class=\"math\"><i>f</i><sub>L</sub></span> and <span class=\"math\"><i>A</i><sub>M</sub></span> be?",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/p6_137_prob.webp",
          "caption": "課本原題 Problem 6.137"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/p6_137_prob.webp",
          "caption": "課本原題 Problem 6.137"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/p6_137_sol.webp",
          "caption": "官方解答手冊 6.137"
        }
      ],
      "zhTranslation": "某共射極（CE）放大器具有中頻電壓增益 <span class=\"math\">|<i>A</i><sub>M</sub>| = 100 V/V</span>、下限 3-dB 頻率 <span class=\"math\"><i>f</i><sub>L</sub> = 100 Hz</span> 及上限 3-dB 頻率 <span class=\"math\"><i>f</i><sub>H</sub> = 500 kHz</span>。在第九章我們將學到，在 BJT 射極串接一電阻 <span class=\"math\"><i>R</i><sub>e</sub></span> 會使 <span class=\"math\"><i>f</i><sub>L</sub></span> 降低且使 <span class=\"math\"><i>f</i><sub>H</sub></span> 提高為原來的 <span class=\"math\">(1 + <i>g</i><sub>m</sub><i>R</i><sub>e</sub>)</span> 倍。若該 BJT 偏壓於 <span class=\"math\"><i>I</i><sub>C</sub> = 1 mA</span>，試求能使 <span class=\"math\"><i>f</i><sub>H</sub></span> 至少達到 <span class=\"math\">2 MHz</span> 的電阻值 <span class=\"math\"><i>R</i><sub>e</sub></span>。此時新的 <span class=\"math\"><i>f</i><sub>L</sub></span> 與 <span class=\"math\">|<i>A</i><sub>M</sub>|</span> 各為何值？",
      "zhHint": "由目標頻寬倍數 2 MHz / 500 kHz = 4 即可確定回授因子 (1 + <i>g</i><sub>m</sub><i>R</i><sub>e</sub>) = 4；利用 <i>g</i><sub>m</sub> = <i>I</i><sub>C</sub>/<i>V</i><sub>T</sub> 求出 <i>R</i><sub>e</sub>，並將原 <i>f</i><sub>L</sub> 與 |<i>A</i><sub>M</sub>| 同除以 4。",
      "zhGuide": {
        "concept": "負回授（此處為射極退化電阻 <i>R</i><sub>e</sub>）與增益-頻寬權衡：加入局部串聯負回授會以因子 (1 + <i>g</i><sub>m</sub><i>R</i><sub>e</sub>) 犧牲中頻增益，換取等比例拓寬的頻寬（<i>f</i><sub>H</sub> 升高、<i>f</i><sub>L</sub> 降低）。",
        "steps": [
          {
            "title": "步驟 1：由目標 <i>f</i><sub>H</sub> 求所需因子與 <i>R</i><sub>e</sub>",
            "html": "欲將上限 3-dB 頻率從 500 kHz 提升至 2 MHz，所需倍數為：<span class=\"math-block\"><span class=\"frac\"><span>2 MHz</span><span>500 kHz</span></span> = 4&emsp;⇒&emsp;1 + <i>g</i><sub>m</sub><i>R</i><sub>e</sub> = 4&emsp;⇒&emsp;<i>R</i><sub>e</sub> = <span class=\"frac\"><span>3</span><span><i>g</i><sub>m</sub></span></span></span>由 <span class=\"math\"><i>I</i><sub>C</sub> = 1 mA</span> 計算轉導：<span class=\"math-block\"><i>g</i><sub>m</sub> = <span class=\"frac\"><span><i>I</i><sub>C</sub></span><span><i>V</i><sub>T</sub></span></span> = <span class=\"frac\"><span>1 mA</span><span>0.025 V</span></span> = 40 mA/V = 0.04 A/V</span>代回求 <span class=\"math\"><i>R</i><sub>e</sub></span>：<span class=\"math-block\"><i>R</i><sub>e</sub> = <span class=\"frac\"><span>3</span><span>0.04</span></span> = <b>75 Ω</b></span>"
          },
          {
            "title": "步驟 2：求新的下限 3-dB 頻率 <i>f</i><sub>L</sub> 與中頻增益 |<i>A</i><sub>M</sub>|",
            "html": "因射極退化使 <span class=\"math\"><i>f</i><sub>L</sub></span> 與中頻增益皆以因子 <span class=\"math\">(1 + <i>g</i><sub>m</sub><i>R</i><sub>e</sub>) = 4</span> 下降：<span class=\"math-block\"><i>f</i><sub>L(new)</sub> = <span class=\"frac\"><span>100 Hz</span><span>1 + <i>g</i><sub>m</sub><i>R</i><sub>e</sub></span></span> = <span class=\"frac\"><span>100</span><span>4</span></span> = <b>25 Hz</b></span><span class=\"math-block\">|<i>A</i><sub>M(new)</sub>| = <span class=\"frac\"><span>100 V/V</span><span>1 + <i>g</i><sub>m</sub><i>R</i><sub>e</sub></span></span> = <span class=\"frac\"><span>100</span><span>4</span></span> = <b>25 V/V</b></span>"
          }
        ],
        "pitfalls": [
          "<b>別把 1 + <i>g</i><sub>m</sub><i>R</i><sub>e</sub> 誤算成 <i>g</i><sub>m</sub><i>R</i><sub>e</sub> = 4：</b> 因子「1 + <i>g</i><sub>m</sub><i>R</i><sub>e</sub> = 4」解出來是 <i>g</i><sub>m</sub><i>R</i><sub>e</sub> = 3，因此 <i>R</i><sub>e</sub> = 3 / 0.04 = 75 Ω（而非 100 Ω）。",
          "<b>增益頻寬積守恆：</b> 原先 |<i>A</i><sub>M</sub>| × <i>f</i><sub>H</sub> = 100 × 500 kHz = 50 MHz；調整後 25 × 2 MHz = 50 MHz，正好體現固定增益頻寬積的概念。"
        ],
        "finalAnswer": "R_e ≥ 75 Ω (取 75 Ω), f_L = 25 Hz, |A_M| = 25 V/V"
      }
    }
  ],
  "examples": [
    {
      "id": "ex6.1",
      "kind": "example",
      "number": "6.1",
      "section": "6.1",
      "ready": true,
      "essential": true,
      "design": true,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "MOSFET 放大器偏壓點",
        "小訊號電壓增益",
        "對稱輸出擺幅與飽和區限制"
      ],
      "keywords": "Example 6.1 MOSFET amplifier VTC bias point VOV ID VDS Av swing saturation",
      "enProblem": "Consider the amplifier circuit shown in Fig. 6.4(a). The transistor is specified to have <span class=\"math\"><i>V</i><sub>t</sub> = 0.4 V</span>, <span class=\"math\"><i>k</i>′<sub>n</sub> = 0.4 <span class=\"frac\"><span>mA</span><span>V<sup>2</sup></span></span></span>, <span class=\"math\"><span class=\"frac\"><span><i>W</i></span><span><i>L</i></span></span> = 10</span>, and <span class=\"math\">λ = 0</span>. Also, let <span class=\"math\"><i>V</i><sub>DD</sub> = 1.8 V</span>, <span class=\"math\"><i>R</i><sub>D</sub> = 17.5 kΩ</span>, and <span class=\"math\"><i>V</i><sub>GS</sub> = 0.6 V</span>.<div class=\"en-subparts\"><div><b>(a)</b> For <span class=\"math\"><i>v</i><sub>gs</sub> = 0</span> (and hence <span class=\"math\"><i>v</i><sub>ds</sub> = 0</span>), find <span class=\"math\"><i>V</i><sub>OV</sub></span>, <span class=\"math\"><i>I</i><sub>D</sub></span>, <span class=\"math\"><i>V</i><sub>DS</sub></span>, and <span class=\"math\"><i>A</i><sub>v</sub></span>.</div><div><b>(b)</b> Find the maximum symmetrical signal swing allowed at the drain? Hence, find the maximum allowable amplitude of a sinusoidal <span class=\"math\"><i>v</i><sub>gs</sub></span>.</div></div>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_4.webp",
          "caption": "參考課本原圖 Figure 6.4"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/ex6_1_prob.webp",
          "caption": "課本例題 Example 6.1"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/ex6_1_prob.webp",
          "caption": "課本例題 Example 6.1"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_4.webp",
          "caption": "參考課本原圖 Figure 6.4"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/ex6_1_sol.webp",
          "caption": "課本例題解答 Example 6.1（第 1 頁）"
        },
        {
          "src": "./assets/electronics-ch6/ex6_1_sol_2.webp",
          "caption": "課本例題解答 Example 6.1（第 2 頁）"
        },
        {
          "src": "./assets/electronics-ch6/ex6_1_sol_3.webp",
          "caption": "課本例題解答 Example 6.1（第 3 頁）"
        }
      ],
      "zhTranslation": "考慮 Fig. 6.4(a) 所示之 MOSFET 放大器電路。電晶體規格為 <span class=\"math\"><i>V</i><sub>t</sub> = 0.4 V</span>、<span class=\"math\"><i>k</i>'<sub>n</sub> = 0.4 mA/V<sup>2</sup></span>、<span class=\"math\"><i>W</i>/<i>L</i> = 10</span> 且 <span class=\"math\">λ = 0</span>；並令 <span class=\"math\"><i>V</i><sub>DD</sub> = 1.8 V</span>、<span class=\"math\"><i>R</i><sub>D</sub> = 17.5 kΩ</span>、<span class=\"math\"><i>V</i><sub>GS</sub> = 0.6 V</span>。<br>(a) 當 <span class=\"math\"><i>v</i><sub>gs</sub> = 0</span>（因此 <span class=\"math\"><i>v</i><sub>ds</sub> = 0</span>）時，求 <span class=\"math\"><i>V</i><sub>OV</sub></span>、<span class=\"math\"><i>I</i><sub>D</sub></span>、<span class=\"math\"><i>V</i><sub>DS</sub></span> 與電壓增益 <span class=\"math\"><i>A</i><sub>v</sub></span>。<br>(b) 汲極允許的最大對稱訊號擺幅為何？並據此求正弦波輸入訊號 <span class=\"math\"><i>v</i><sub>gs</sub></span> 的最大允許振幅。",
      "zhHint": "先由 V_GS − V_t 求出過驅動電壓 V_OV 並確認 MOSFET 工作於飽和區，再求增益 A_v；第 (b) 小題需同時檢查正負擺幅限制，並注意 v_DSmin ≥ v_GSmax − V_t 的嚴格飽和條件。",
      "zhGuide": {
        "concept": "在共源極基本放大器中，飽和區偏壓點 Q 決定了直流汲極電流、小訊號跨導與電壓增益；輸出訊號的最大不失真擺幅則受限於不能進入三極體區（v_DS ≥ v_OV）或截止區（v_DS ≤ V_DD）。",
        "steps": [
          {
            "title": "步驟 1：求直流偏壓點 Q（V_OV、I_D、V_DS）並驗證飽和區",
            "html": "由 <span class=\"math\"><i>V</i><sub>GS</sub> = 0.6 V</span> 與 <span class=\"math\"><i>V</i><sub>t</sub> = 0.4 V</span>，得過驅動電壓：<span class=\"math-block\"><i>V</i><sub>OV</sub> = <i>V</i><sub>GS</sub> − <i>V</i><sub>t</sub> = 0.6 − 0.4 = 0.2 V</span>假設電晶體操作於飽和區，汲極直流電流為：<span class=\"math-block\"><i>I</i><sub>D</sub> = <span class=\"frac\"><span>1</span><span>2</span></span><i>k</i>'<sub>n</sub>(<span class=\"frac\"><span><i>W</i></span><span><i>L</i></span></span>)<i>V</i><sub>OV</sub><sup>2</sup> = <span class=\"frac\"><span>1</span><span>2</span></span> × 0.4 × 10 × 0.2<sup>2</sup> = 0.08 mA</span>汲源極直流電壓為：<span class=\"math-block\"><i>V</i><sub>DS</sub> = <i>V</i><sub>DD</sub> − <i>R</i><sub>D</sub><i>I</i><sub>D</sub> = 1.8 − 17.5 × 0.08 = 0.4 V</span>由於 <span class=\"math\"><i>V</i><sub>DS</sub> = 0.4 V &gt; <i>V</i><sub>OV</sub> = 0.2 V</span>，確認電晶體確實操作於飽和區。"
          },
          {
            "title": "步驟 2：計算小訊號電壓增益 A_v",
            "html": "利用飽和區 MOSFET 放大器增益公式 (6.15)（其中 <span class=\"math\"><i>k</i><sub>n</sub> = <i>k</i>'<sub>n</sub>(<i>W</i>/<i>L</i>) = 4 mA/V<sup>2</sup></span>）：<span class=\"math-block\"><i>A</i><sub>v</sub> = −<i>k</i><sub>n</sub><i>V</i><sub>OV</sub><i>R</i><sub>D</sub> = −0.4 × 10 × 0.2 × 17.5 = −14 V/V</span>亦可用公式 (6.17) 驗證：<span class=\"math\"><i>A</i><sub>v</sub> = −<span class=\"frac\"><span><i>V</i><sub>DD</sub> − <i>V</i><sub>DS</sub></span><span><i>V</i><sub>OV</sub>/2</span></span> = −<span class=\"frac\"><span>1.8 − 0.4</span><span>0.1</span></span> = −14 V/V</span>。"
          },
          {
            "title": "步驟 3：求汲極最大對稱擺幅與輸入最大振幅",
            "html": "因為 <span class=\"math\"><i>V</i><sub>OV</sub> = 0.2 V</span> 且 <span class=\"math\"><i>V</i><sub>DS</sub> = 0.4 V</span>，汲極往負方向擺動最多只能下降 <span class=\"math\">0.4 − 0.2 = 0.2 V</span>；往正方向擺動 <span class=\"math\">+0.2 V</span> 時 <span class=\"math\"><i>v</i><sub>DS</sub> = 0.6 V &lt; <i>V</i><sub>DD</sub> = 1.8 V</span> 不會截止。因此汲極允許的最大對稱訊號擺幅為 <span class=\"math\">±0.2 V</span>。<br>若直接用線性增益近似計算輸入峰值：<span class=\"math-block\"><i>v̂</i><sub>gs</sub> = <span class=\"frac\"><span><i>v̂</i><sub>ds</sub></span><span>|<i>A</i><sub>v</sub>|</span></span> = <span class=\"frac\"><span>0.2 V</span><span>14</span></span> = 14.2 mV</span>由於 <span class=\"math\"><i>v̂</i><sub>gs</sub> ≪ <i>V</i><sub>OV</sub></span>，線性近似相當合理。然而若考慮在 <span class=\"math\"><i>v</i><sub>ds</sub></span> 負峰值處同時發生 <span class=\"math\"><i>v</i><sub>GS</sub></span> 正峰值（見 Fig. 6.5），嚴格飽和條件為 <span class=\"math\"><i>v</i><sub>DSmin</sub> ≥ <i>v</i><sub>GSmax</sub> − <i>V</i><sub>t</sub></span>：<span class=\"math-block\">0.4 − |<i>A</i><sub>v</sub>|<i>v̂</i><sub>gs</sub> ≥ 0.6 + <i>v̂</i><sub>gs</sub> − 0.4</span>解得：<span class=\"math-block\"><i>v̂</i><sub>gs</sub> ≤ <span class=\"frac\"><span>0.2</span><span>|<i>A</i><sub>v</sub>| + 1</span></span> = <span class=\"frac\"><span>0.2</span><span>15</span></span> = 13.3 mV</span>"
          }
        ],
        "pitfalls": [
          "計算飽和區邊界時，容易忘記閘極電壓同時上升 v̂_gs（會使過驅動電壓增加），導致線性估計（14.2 mV）略高於嚴格飽和上限（13.3 mV）。",
          "務必檢查單位一致：k'_n 為 mA/V² 時，R_D 用 kΩ 可直接相乘得無因次增益或 V。"
        ],
        "finalAnswer": "(a) V_OV = 0.2 V，I_D = 0.08 mA，V_DS = 0.4 V，A_v = −14 V/V；(b) 最大對稱擺幅 ±0.2 V；線性近似 v̂_gs ≈ 14.2 mV（嚴格飽和條件 v̂_gs ≤ 13.3 mV）"
      },
      "displayTitle": "Example 6.1",
      "subtitle": "MOSFET Amplifier VTC & Bias Point"
    },
    {
      "id": "ex6.2",
      "kind": "example",
      "number": "6.2",
      "section": "6.1",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "BJT 放大器偏壓與增益",
        "指數特性與大訊號擺幅",
        "飽和與截止邊界"
      ],
      "keywords": "Example 6.2 BJT amplifier VBE IC Av saturation cutoff swing VCE",
      "enProblem": "Consider an amplifier circuit using a BJT having <span class=\"math\"><i>I</i><sub>S</sub> = 10<sup>−15</sup> A</span>, a collector resistance <span class=\"math\"><i>R</i><sub>C</sub> = 6.8 kΩ</span>, and a power supply <span class=\"math\"><i>V</i><sub>CC</sub> = 10 V</span>.<div class=\"en-subparts\"><div><b>(a)</b> Determine the value of the bias voltage <span class=\"math\"><i>V</i><sub>BE</sub></span> required to operate the transistor at <span class=\"math\"><i>V</i><sub>CE</sub> = 3.2 V</span>. What is the corresponding value of <span class=\"math\"><i>I</i><sub>C</sub></span>?</div><div><b>(b)</b> Find the voltage gain <span class=\"math\"><i>A</i><sub>v</sub></span> at this bias point. If an input sine-wave signal of 5-mV peak amplitude is superimposed on <span class=\"math\"><i>V</i><sub>BE</sub></span>, find the amplitude of the output sine-wave signal (assume linear operation).</div><div><b>(c)</b> Find the positive increment in <span class=\"math\"><i>v</i><sub>BE</sub></span> (above <span class=\"math\"><i>V</i><sub>BE</sub></span>) that drives the transistor to the edge of saturation, where <span class=\"math\"><i>v</i><sub>CE</sub> = 0.3 V</span>.</div><div><b>(d)</b> Find the negative increment in <span class=\"math\"><i>v</i><sub>BE</sub></span> that drives the transistor to within 1% of cutoff (i.e., to <span class=\"math\"><i>v</i><sub>CE</sub> = 0.99<i>V</i><sub>CC</sub></span>).</div></div>",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ref_fig_6_6.webp",
          "caption": "參考課本原圖 Figure 6.6"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/ex6_2_prob.webp",
          "caption": "課本例題 Example 6.2"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/ex6_2_prob.webp",
          "caption": "課本例題 Example 6.2"
        },
        {
          "src": "./assets/electronics-ch6/ref_fig_6_6.webp",
          "caption": "參考課本原圖 Figure 6.6"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/ex6_2_sol.webp",
          "caption": "課本例題解答 Example 6.2（第 1 頁）"
        },
        {
          "src": "./assets/electronics-ch6/ex6_2_sol_2.webp",
          "caption": "課本例題解答 Example 6.2（第 2 頁）"
        }
      ],
      "zhTranslation": "考慮一個使用 BJT 的放大器電路（如 Fig. 6.6），電晶體 <span class=\"math\"><i>I</i><sub>S</sub> = 10<sup>−15</sup> A</span>，集極電阻 <span class=\"math\"><i>R</i><sub>C</sub> = 6.8 kΩ</span>，電源電壓 <span class=\"math\"><i>V</i><sub>CC</sub> = 10 V</span>。<br>(a) 求使電晶體工作於 <span class=\"math\"><i>V</i><sub>CE</sub> = 3.2 V</span> 所需的偏壓電壓 <span class=\"math\"><i>V</i><sub>BE</sub></span>，以及對應的集極電流 <span class=\"math\"><i>I</i><sub>C</sub></span>。<br>(b) 求此偏壓點下的電壓增益 <span class=\"math\"><i>A</i><sub>v</sub></span>。若在 <span class=\"math\"><i>V</i><sub>BE</sub></span> 上疊加一個峰值為 <span class=\"math\">5 mV</span> 的正弦波輸入訊號，求輸出正弦波訊號的振幅（假設為線性操作）。<br>(c) 求使電晶體被驅動至飽和區邊緣（<span class=\"math\"><i>v</i><sub>CE</sub> = 0.3 V</span>）時，<span class=\"math\"><i>v</i><sub>BE</sub></span> 所需的正增量（高於 <span class=\"math\"><i>V</i><sub>BE</sub></span> 的增加量）。<br>(d) 求使電晶體被驅動至距離截止區 <span class=\"math\">1%</span> 處（即 <span class=\"math\"><i>v</i><sub>CE</sub> = 0.99<i>V</i><sub>CC</sub></span>）時，<span class=\"math\"><i>v</i><sub>BE</sub></span> 所需的負增量。",
      "zhHint": "由 R_C 壓降求 I_C 與指數式求 V_BE；BJT 增益公式為 A_v = −(V_CC − V_CE)/V_T；大訊號增量直接利用 Δv_BE = V_T ln(i_C / I_C) 計算。",
      "zhGuide": {
        "concept": "BJT 共射極放大器的電壓增益正比於集極電阻直流壓降與熱電壓 V_T 的比值，通常遠大於 MOSFET；而其 i_C–v_BE 的指數特性會導致正向與負向驅動至飽和、截止所需的 Δv_BE 高度不對稱。",
        "steps": [
          {
            "title": "步驟 1：求直流集極電流 I_C 與基射極偏壓 V_BE",
            "html": "由集極迴路歐姆定律：<span class=\"math-block\"><i>I</i><sub>C</sub> = <span class=\"frac\"><span><i>V</i><sub>CC</sub> − <i>V</i><sub>CE</sub></span><span><i>R</i><sub>C</sub></span></span> = <span class=\"frac\"><span>10 − 3.2</span><span>6.8</span></span> = 1 mA</span>代入 <span class=\"math\"><i>I</i><sub>C</sub> = <i>I</i><sub>S</sub><i>e</i><sup><i>V</i><sub>BE</sub>/<i>V</i><sub>T</sub></sup></span>（取室溫 <span class=\"math\"><i>V</i><sub>T</sub> = 0.025 V</span>）：<span class=\"math-block\">1 × 10<sup>−3</sup> = 10<sup>−15</sup><i>e</i><sup><i>V</i><sub>BE</sub>/<i>V</i><sub>T</sub></sup></span>解得：<span class=\"math-block\"><i>V</i><sub>BE</sub> = <i>V</i><sub>T</sub> ln(10<sup>12</sup>) = 690.8 mV</span>"
          },
          {
            "title": "步驟 2：求小訊號電壓增益 A_v 與 5 mV 輸入之輸出振幅",
            "html": "由 BJT 放大器電壓增益公式 (6.22)：<span class=\"math-block\"><i>A</i><sub>v</sub> = −<span class=\"frac\"><span><i>V</i><sub>CC</sub> − <i>V</i><sub>CE</sub></span><span><i>V</i><sub>T</sub></span></span> = −<span class=\"frac\"><span>10 − 3.2</span><span>0.025</span></span> = −272 V/V</span>當疊加峰值 <span class=\"math\"><i>v̂</i><sub>be</sub> = 5 mV = 0.005 V</span> 的正弦波時，在線性假設下輸出振幅為：<span class=\"math-block\"><i>v̂</i><sub>ce</sub> = |<i>A</i><sub>v</sub>|<i>v̂</i><sub>be</sub> = 272 × 0.005 = 1.36 V</span>"
          },
          {
            "title": "步驟 3：求驅動至飽和邊緣（v_CE = 0.3 V）的 Δv_BE",
            "html": "當 <span class=\"math\"><i>v</i><sub>CE</sub> = 0.3 V</span> 時，集極電流升高為：<span class=\"math-block\"><i>i</i><sub>C</sub> = <span class=\"frac\"><span>10 − 0.3</span><span>6.8</span></span> = 1.426 mA</span>將 <span class=\"math\"><i>i</i><sub>C</sub></span> 從 <span class=\"math\">1 mA</span> 增至 <span class=\"math\">1.426 mA</span> 所需的 <span class=\"math\"><i>v</i><sub>BE</sub></span> 增量為：<span class=\"math-block\">Δ<i>v</i><sub>BE</sub> = <i>V</i><sub>T</sub> ln(<span class=\"frac\"><span>1.426</span><span>1</span></span>) = 9 mV</span>"
          },
          {
            "title": "步驟 4：求驅動至接近截止（v_CE = 0.99 V_CC）的 Δv_BE",
            "html": "當 <span class=\"math\"><i>v</i><sub>CE</sub> = 0.99<i>V</i><sub>CC</sub> = 9.9 V</span> 時，集極電流降至：<span class=\"math-block\"><i>i</i><sub>C</sub> = <span class=\"frac\"><span>10 − 9.9</span><span>6.8</span></span> = 0.0147 mA</span>將 <span class=\"math\"><i>i</i><sub>C</sub></span> 從 <span class=\"math\">1 mA</span> 降至 <span class=\"math\">0.0147 mA</span> 所需的 <span class=\"math\"><i>v</i><sub>BE</sub></span> 負增量為：<span class=\"math-block\">Δ<i>v</i><sub>BE</sub> = <i>V</i><sub>T</sub> ln(<span class=\"frac\"><span>0.0147</span><span>1</span></span>) = −105.5 mV</span>"
          }
        ],
        "pitfalls": [
          "計算第 (c)、(d) 小題的大訊號擺幅邊界時，不可再用小訊號線性增益 A_v 反推，必須回到 BJT 的指數電流關係 i_C = I_S e^(v_BE/V_T)。",
          "注意本題課本解答採用 V_T = 25 mV（0.025 V），與部分題目用 25.2 mV 或 25.8 mV 略有差異，計算時依課本 25 mV 為準。"
        ],
        "finalAnswer": "(a) V_BE = 690.8 mV，I_C = 1 mA；(b) A_v = −272 V/V，v̂_ce = 1.36 V；(c) Δv_BE = +9 mV；(d) Δv_BE = −105.5 mV"
      },
      "displayTitle": "Example 6.2",
      "subtitle": "BJT Amplifier Gain & Swing"
    },
    {
      "id": "ex6.3",
      "kind": "example",
      "number": "6.3",
      "section": "6.2",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "汲極至閘極回授偏壓",
        "混合π小訊號模型與米勒效應",
        "輸入電阻與最大輸入訊號"
      ],
      "keywords": "Example 6.3 drain-to-gate feedback RG Rin Av Miller effect saturation swing",
      "enProblem": "Figure 6.16(a) shows a discrete MOSFET amplifier biased with a drain-to-gate resistance <span class=\"math\"><i>R</i><sub>G</sub></span>. We will study this biasing arrangement in Section 6.4. The input signal <span class=\"math\"><i>v</i><sub>i</sub></span> is coupled to the gate via a large capacitor, and the output signal at the drain is coupled to the load resistance <span class=\"math\"><i>R</i><sub>L</sub></span> via another large capacitor. We want to analyze this amplifier circuit to determine its small-signal voltage gain, its input resistance, and the largest allowable input signal. The transistor has <span class=\"math\"><i>V</i><sub>t</sub> = 1.5 V</span>, <span class=\"math\"><i>k</i>′<sub>n</sub>(<i>W</i>/<i>L</i>) = 0.25 mA/V<sup>2</sup></span>, and <span class=\"math\"><i>V</i><sub>A</sub> = 50 V</span>. Assume that the coupling capacitors are large enough that they act as short circuits at the signal frequencies of interest.",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ex6_3_prob_2.webp",
          "caption": "課本例題 Example 6.3（續 2）"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/ex6_3_prob.webp",
          "caption": "課本例題 Example 6.3"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/ex6_3_prob.webp",
          "caption": "課本例題 Example 6.3"
        },
        {
          "src": "./assets/electronics-ch6/ex6_3_prob_2.webp",
          "caption": "課本例題 Example 6.3（續 2）"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/ex6_3_sol.webp",
          "caption": "課本例題解答 Example 6.3（第 1 頁）"
        },
        {
          "src": "./assets/electronics-ch6/ex6_3_sol_2.webp",
          "caption": "課本例題解答 Example 6.3（第 2 頁）"
        }
      ],
      "zhTranslation": "Fig. 6.16(a) 顯示一個使用汲極至閘極電阻 <span class=\"math\"><i>R</i><sub>G</sub> = 10 MΩ</span> 偏壓的離散式 MOSFET 放大器（<span class=\"math\"><i>V</i><sub>DD</sub> = +15 V</span>、<span class=\"math\"><i>R</i><sub>D</sub> = 10 kΩ</span>、<span class=\"math\"><i>R</i><sub>L</sub> = 10 kΩ</span>）。輸入訊號 <span class=\"math\"><i>v</i><sub>i</sub></span> 透過一大耦合電容耦合至閘極，汲極輸出訊號 <span class=\"math\"><i>v</i><sub>o</sub></span> 亦透過另一大耦合電容耦合至負載電阻 <span class=\"math\"><i>R</i><sub>L</sub></span>。電晶體參數為 <span class=\"math\"><i>V</i><sub>t</sub> = 1.5 V</span>、<span class=\"math\"><i>k</i>'<sub>n</sub>(<i>W</i>/<i>L</i>) = 0.25 mA/V<sup>2</sup></span> 與 <span class=\"math\"><i>V</i><sub>A</sub> = 50 V</span>。假設耦合電容在感興趣的訊號頻率下可視為短路，試分析此放大器電路，求其小訊號電壓增益、輸入電阻及最大允許輸入訊號。",
      "zhHint": "直流時 I_G = 0 故 V_GS = V_DS；小訊號時 R_G 跨接於輸入與輸出之間（會產生米勒效應降低 R_in），計算增益時記得將 r_o 並聯進等效負載 R'_L。",
      "zhGuide": {
        "concept": "汲極至閘極電阻 R_G 兼負直流自給偏壓與交流負回授路徑：直流因 I_G = 0 使 V_GS = V_DS 確保飽和，交流時 R_G 跨接於增益為 A_v 的輸出入兩端，透過米勒效應將輸入電阻降為 R_G / (1 + g_m R'_L)。",
        "steps": [
          {
            "title": "步驟 1：直流工作點分析（圖 6.16(b)）",
            "html": "令 <span class=\"math\"><i>v</i><sub>i</sub> = 0</span> 且耦合電容開路。因 <span class=\"math\"><i>I</i><sub>G</sub> = 0</span>，<span class=\"math\"><i>R</i><sub>G</sub></span> 上無直流壓降，故：<span class=\"math-block\"><i>V</i><sub>GS</sub> = <i>V</i><sub>DS</sub> = <i>V</i><sub>DD</sub> − <i>R</i><sub>D</sub><i>I</i><sub>D</sub></span>由於 <span class=\"math\"><i>V</i><sub>DS</sub> = <i>V</i><sub>GS</sub> &gt; <i>V</i><sub>GS</sub> − <i>V</i><sub>t</sub></span>，NMOS 必工作於飽和區。忽略通道長度調變對直流的影響：<span class=\"math-block\"><i>I</i><sub>D</sub> = <span class=\"frac\"><span>1</span><span>2</span></span><i>k</i><sub>n</sub>(<i>V</i><sub>GS</sub> − <i>V</i><sub>t</sub>)<sup>2</sup></span>代入 <span class=\"math\"><i>V</i><sub>DD</sub> = 15 V</span>、<span class=\"math\"><i>R</i><sub>D</sub> = 10 kΩ</span>、<span class=\"math\"><i>k</i><sub>n</sub> = 0.25 mA/V<sup>2</sup></span>、<span class=\"math\"><i>V</i><sub>t</sub> = 1.5 V</span> 解 <span class=\"math\"><i>I</i><sub>D</sub></span> 的二次方程式並捨去不合理根，得：<span class=\"math-block\"><i>I</i><sub>D</sub> = 1.06 mA，　<i>V</i><sub>GS</sub> = <i>V</i><sub>DS</sub> = 4.4 V，　<i>V</i><sub>OV</sub> = 4.4 − 1.5 = 2.9 V</span>"
          },
          {
            "title": "步驟 2：求小訊號模型參數 g_m 與 r_o",
            "html": "由直流工作點計算：<span class=\"math-block\"><i>g</i><sub>m</sub> = <i>k</i><sub>n</sub><i>V</i><sub>OV</sub> = 0.25 × 2.9 = 0.725 mA/V</span><span class=\"math-block\"><i>r</i><sub>o</sub> = <span class=\"frac\"><span><i>V</i><sub>A</sub></span><span><i>I</i><sub>D</sub></span></span> = <span class=\"frac\"><span>50</span><span>1.06</span></span> = 47 kΩ</span>"
          },
          {
            "title": "步驟 3：小訊號電壓增益 A_v 與輸入電阻 R_in（圖 6.16(c)(d)）",
            "html": "將直流電源 <span class=\"math\"><i>V</i><sub>DD</sub></span> 與耦合電容視為交流短路，並將三顆並聯電阻合併為等效負載 <span class=\"math\"><i>R</i>'<sub>L</sub></span>：<span class=\"math-block\"><i>R</i>'<sub>L</sub> = <i>R</i><sub>L</sub> ∥ <i>R</i><sub>D</sub> ∥ <i>r</i><sub>o</sub> = 10 ∥ 10 ∥ 47 = 4.52 kΩ</span>由圖 6.16(d) 得 <span class=\"math\"><i>v</i><sub>o</sub> = (<i>i</i><sub>i</sub> − <i>g</i><sub>m</sub><i>v</i><sub>gs</sub>)<i>R</i>'<sub>L</sub></span> 且 <span class=\"math\"><i>i</i><sub>i</sub> = (<i>v</i><sub>gs</sub> − <i>v</i><sub>o</sub>)/<i>R</i><sub>G</sub></span>（其中 <span class=\"math\"><i>v</i><sub>gs</sub> = <i>v</i><sub>i</sub></span>）。消去 <span class=\"math\"><i>i</i><sub>i</sub></span> 得：<span class=\"math-block\"><i>A</i><sub>v</sub> = −<i>g</i><sub>m</sub><i>R</i>'<sub>L</sub> <span class=\"frac\"><span>1 − 1/(<i>g</i><sub>m</sub><i>R</i><sub>G</sub>)</span><span>1 + (<i>R</i>'<sub>L</sub>/<i>R</i><sub>G</sub>)</span></span></span>因 <span class=\"math\"><i>R</i><sub>G</sub> = 10 MΩ</span> 很大（<span class=\"math\"><i>g</i><sub>m</sub><i>R</i><sub>G</sub> ≫ 1</span> 且 <span class=\"math\"><i>R</i>'<sub>L</sub>/<i>R</i><sub>G</sub> ≪ 1</span>），可近似為：<span class=\"math-block\"><i>A</i><sub>v</sub> ≈ −<i>g</i><sub>m</sub><i>R</i>'<sub>L</sub> = −0.725 × 4.52 = −3.3 V/V</span>將 <span class=\"math\"><i>v</i><sub>o</sub> = −<i>g</i><sub>m</sub><i>R</i>'<sub>L</sub><i>v</i><sub>gs</sub></span> 代入 <span class=\"math\"><i>i</i><sub>i</sub></span> 表達式，求得輸入電阻：<span class=\"math-block\"><i>R</i><sub>in</sub> = <span class=\"frac\"><span><i>R</i><sub>G</sub></span><span>1 + <i>g</i><sub>m</sub><i>R</i>'<sub>L</sub></span></span> = <span class=\"frac\"><span>10 MΩ</span><span>1 + 3.3</span></span> = 2.33 MΩ</span>"
          },
          {
            "title": "步驟 4：求最大允許輸入訊號峰值 v̂_i",
            "html": "為使電晶體始終維持於飽和區（<span class=\"math\"><i>v</i><sub>DS</sub> ≥ <i>v</i><sub>GS</sub> − <i>V</i><sub>t</sub></span>），在 <span class=\"math\"><i>v</i><sub>GS</sub></span> 最大而 <span class=\"math\"><i>v</i><sub>DS</sub></span> 最小處取等號：<span class=\"math-block\"><i>V</i><sub>DS</sub> − |<i>A</i><sub>v</sub>|<i>v̂</i><sub>i</sub> = <i>V</i><sub>GS</sub> + <i>v̂</i><sub>i</sub> − <i>V</i><sub>t</sub></span>因為 <span class=\"math\"><i>V</i><sub>DS</sub> = <i>V</i><sub>GS</sub></span>，兩側消去後得通用關係式：<span class=\"math-block\"><i>v̂</i><sub>i</sub> = <span class=\"frac\"><span><i>V</i><sub>t</sub></span><span>|<i>A</i><sub>v</sub>| + 1</span></span> = <span class=\"frac\"><span>1.5</span><span>3.3 + 1</span></span> = 0.35 V</span>因為 <span class=\"math\"><i>v̂</i><sub>i</sub> = 0.35 V ≪ 2<i>V</i><sub>OV</sub> = 5.8 V</span>，驗證了線性小訊號假設成立。"
          }
        ],
        "pitfalls": [
          "別把輸入電阻直接當成無窮大或 R_G！因為 R_G 跨接在閘極與汲極之間，必須除以米勒因子 (1 + |A_v|)。",
          "計算 R'_L 時不可漏掉 MOSFET 自身的輸出電阻 r_o（V_A = 50 V 並不是無窮大）。"
        ],
        "finalAnswer": "A_v = −3.3 V/V，R_in = 2.33 MΩ，最大允許輸入訊號 v̂_i = 0.35 V"
      },
      "displayTitle": "Example 6.3",
      "subtitle": "MOSFET Small-Signal Analysis"
    },
    {
      "id": "ex6.4",
      "kind": "example",
      "number": "6.4",
      "section": "6.2",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "共閘極（CG）組態",
        "T 等效電路模型",
        "輸入電阻與非反相增益"
      ],
      "keywords": "Example 6.4 common gate T model Rin 1/gm Av gm RD",
      "enProblem": "Figure 6.19(a) shows a MOSFET amplifier biased by a constant-current source <span class=\"math\"><i>I</i></span>. Assume that the values of <span class=\"math\"><i>I</i></span> and <span class=\"math\"><i>R</i><sub>D</sub></span> are such that the MOSFET operates in the saturation region. The input signal <span class=\"math\"><i>v</i><sub>i</sub></span> is coupled to the source terminal by a large capacitor <span class=\"math\"><i>C</i><sub>C1</sub></span>. Similarly, the output signal at the drain is taken through a large coupling capacitor <span class=\"math\"><i>C</i><sub>C2</sub></span>. Find the input resistance <span class=\"math\"><i>R</i><sub>in</sub></span> and the voltage gain <span class=\"math\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>i</sub></span></span></span>. Neglect channel-length modulation.",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ex6_4_prob_2.webp",
          "caption": "課本例題 Example 6.4（續 2）"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/ex6_4_prob.webp",
          "caption": "課本例題 Example 6.4"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/ex6_4_prob.webp",
          "caption": "課本例題 Example 6.4"
        },
        {
          "src": "./assets/electronics-ch6/ex6_4_prob_2.webp",
          "caption": "課本例題 Example 6.4（續 2）"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/ex6_4_sol.webp",
          "caption": "課本例題解答 Example 6.4"
        }
      ],
      "zhTranslation": "Fig. 6.19(a) 顯示一個由定電流源 <span class=\"math\"><i>I</i></span> 偏壓的 MOSFET 放大器（閘極接地，汲極經 <span class=\"math\"><i>R</i><sub>D</sub></span> 接至 <span class=\"math\"><i>V</i><sub>DD</sub></span>）。假設 <span class=\"math\"><i>I</i></span> 與 <span class=\"math\"><i>R</i><sub>D</sub></span> 的數值使 MOSFET 操作於飽和區。輸入訊號 <span class=\"math\"><i>v</i><sub>i</sub></span> 經由大電容 <span class=\"math\"><i>C</i><sub>C1</sub></span> 耦合至源極，而汲極的輸出訊號則經由另一大耦合電容 <span class=\"math\"><i>C</i><sub>C2</sub></span> 取出。試求輸入電阻 <span class=\"math\"><i>R</i><sub>in</sub></span> 與電壓增益 <span class=\"math\"><i>v</i><sub>o</sub>/<i>v</i><sub>i</sub></span>（忽略通道長度調變效應）。",
      "zhHint": "當閘極交流接地且訊號從源極輸入時，使用 MOSFET 的 T 等效模型（電阻 1/g_m 接在閘源極間）分析最直觀。",
      "zhGuide": {
        "concept": "共閘極（Common-Gate, CG）放大器的閘極為輸出與輸入端之共同參考地，其特徵為極低的輸入電阻（1/g_m）與正的（非反相）電壓增益（g_m R_D）。",
        "steps": [
          {
            "title": "步驟 1：建立小訊號 T 模型等效電路（圖 6.19(b)）",
            "html": "在交流小訊號分析中，直流電流源 <span class=\"math\"><i>I</i></span> 視為開路，直流電源 <span class=\"math\"><i>V</i><sub>DD</sub></span> 視為交流短路接地，大耦合電容 <span class=\"math\"><i>C</i><sub>C1</sub></span>、<span class=\"math\"><i>C</i><sub>C2</sub></span> 視為短路，並將 MOSFET 替換為忽略 <span class=\"math\"><i>r</i><sub>o</sub></span> 的 T 模型（如 Fig. 6.19(b)）。"
          },
          {
            "title": "步驟 2：求輸入電阻 R_in 與電壓增益 A_v",
            "html": "閘極 G 接地，電阻 <span class=\"math\">1/<i>g</i><sub>m</sub></span> 由 G 接至源極 S（電位為 <span class=\"math\"><i>v</i><sub>i</sub></span>），且往下電流 <span class=\"math\"><i>i</i> = −<i>v</i><sub>i</sub>/(1/<i>g</i><sub>m</sub>)</span>。因此從輸入端看入的電流為 <span class=\"math\">−<i>i</i></span>，輸入電阻為：<span class=\"math-block\"><i>R</i><sub>in</sub> = <span class=\"frac\"><span><i>v</i><sub>i</sub></span><span>−<i>i</i></span></span> = <span class=\"frac\"><span>1</span><span><i>g</i><sub>m</sub></span></span></span>在輸出端，受控電流源 <span class=\"math\">1 × <i>i</i></span> 抽離汲極節點電流，流經 <span class=\"math\"><i>R</i><sub>D</sub></span> 產生輸出電壓：<span class=\"math-block\"><i>v</i><sub>o</sub> = −<i>i</i><i>R</i><sub>D</sub> = (<span class=\"frac\"><span><i>v</i><sub>i</sub></span><span>1/<i>g</i><sub>m</sub></span></span>)<i>R</i><sub>D</sub> = <i>g</i><sub>m</sub><i>R</i><sub>D</sub><i>v</i><sub>i</sub></span>因此電壓增益為：<span class=\"math-block\"><i>A</i><sub>v</sub> ≡ <span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>i</sub></span></span> = <i>g</i><sub>m</sub><i>R</i><sub>D</sub></span>"
          }
        ],
        "pitfalls": [
          "共閘極放大器是非反相的（A_v = +g_m R_D），切勿與共源極放大器的負號（−g_m R_D）混淆。",
          "小訊號分析時，直流電流源 I 必須開路（而非短路），因此不會出現在輸入並聯電阻中。"
        ],
        "finalAnswer": "R_in = 1/g_m，A_v = v_o/v_i = g_m R_D"
      },
      "displayTitle": "Example 6.4",
      "subtitle": "BJT Small-Signal Hybrid-π Analysis"
    },
    {
      "id": "ex6.5",
      "kind": "example",
      "number": "6.5",
      "section": "6.3",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "BJT 五步驟小訊號分析",
        "混合π模型",
        "基極串聯電阻分壓"
      ],
      "keywords": "Example 6.5 BJT amplifier hybrid-pi five-step analysis Av",
      "enProblem": "We want to analyze the transistor amplifier shown in Fig. 6.29(a) to find its voltage gain <span class=\"math\"><span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>i</sub></span></span></span>. Assume <span class=\"math\">β = 100</span> and neglect the Early effect.",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ex6_5_prob_2.webp",
          "caption": "課本例題 Example 6.5（續 2）"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/ex6_5_prob.webp",
          "caption": "課本例題 Example 6.5"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/ex6_5_prob.webp",
          "caption": "課本例題 Example 6.5"
        },
        {
          "src": "./assets/electronics-ch6/ex6_5_prob_2.webp",
          "caption": "課本例題 Example 6.5（續 2）"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/ex6_5_sol.webp",
          "caption": "課本例題解答 Example 6.5（第 1 頁）"
        },
        {
          "src": "./assets/electronics-ch6/ex6_5_sol_2.webp",
          "caption": "課本例題解答 Example 6.5（第 2 頁）"
        }
      ],
      "zhTranslation": "試分析 Fig. 6.29(a) 所示之電晶體放大器（<span class=\"math\"><i>V</i><sub>CC</sub> = +10 V</span>、<span class=\"math\"><i>R</i><sub>C</sub> = 3 kΩ</span>、<span class=\"math\"><i>R</i><sub>BB</sub> = 100 kΩ</span>、<span class=\"math\"><i>V</i><sub>BB</sub> = 3 V</span>）以求電壓增益 <span class=\"math\"><i>v</i><sub>o</sub>/<i>v</i><sub>i</sub></span>。假設 <span class=\"math\">β = 100</span> 並忽略厄利效應（Early effect）。",
      "zhHint": "依循五步驟分析法：先令 v_i = 0 求直流 I_C 並驗證主動區，接著算 g_m、r_π，再將直流源短路並代換混合 π 模型，注意 v_be 與 v_i 的電阻分壓關係。",
      "zhGuide": {
        "concept": "系統化小訊號分析遵循五步驟：求直流工作點 → 計數小訊號參數（g_m, r_π, r_e）→ 直流電源歸零 → 代換小訊號模型 → 解線性電路求增益；其中輸入端會形成 r_π 與 R_BB 的分壓。",
        "steps": [
          {
            "title": "步驟 1：求靜態直流工作點（圖 6.29(b)）",
            "html": "令 <span class=\"math\"><i>v</i><sub>i</sub> = 0</span>，假設 BJT 處於主動區（<span class=\"math\"><i>V</i><sub>BE</sub> ≈ 0.7 V</span>）：<span class=\"math-block\"><i>I</i><sub>B</sub> = <span class=\"frac\"><span><i>V</i><sub>BB</sub> − <i>V</i><sub>BE</sub></span><span><i>R</i><sub>BB</sub></span></span> ≈ <span class=\"frac\"><span>3 − 0.7</span><span>100</span></span> = 0.023 mA</span><span class=\"math-block\"><i>I</i><sub>C</sub> = β<i>I</i><sub>B</sub> = 100 × 0.023 = 2.3 mA</span><span class=\"math-block\"><i>V</i><sub>C</sub> = <i>V</i><sub>CC</sub> − <i>I</i><sub>C</sub><i>R</i><sub>C</sub> = +10 − 2.3 × 3 = +3.1 V</span>因為 <span class=\"math\"><i>V</i><sub>B</sub> = +0.7 V &lt; <i>V</i><sub>C</sub> = +3.1 V</span>，電晶體確實工作於主動區。"
          },
          {
            "title": "步驟 2：計算小訊號模型參數",
            "html": "取 <span class=\"math\"><i>V</i><sub>T</sub> = 25 mV = 0.025 V</span>，且 <span class=\"math\">α = 100/101 ≈ 0.99</span>：<span class=\"math-block\"><i>r</i><sub>e</sub> = <span class=\"frac\"><span><i>V</i><sub>T</sub></span><span><i>I</i><sub>E</sub></span></span> = <span class=\"frac\"><span>25 mV</span><span>(2.3/0.99) mA</span></span> = 10.8 Ω</span><span class=\"math-block\"><i>g</i><sub>m</sub> = <span class=\"frac\"><span><i>I</i><sub>C</sub></span><span><i>V</i><sub>T</sub></span></span> = <span class=\"frac\"><span>2.3 mA</span><span>0.025 V</span></span> = 92 mA/V</span><span class=\"math-block\"><i>r</i><sub>π</sub> = <span class=\"frac\"><span>β</span><span><i>g</i><sub>m</sub></span></span> = <span class=\"frac\"><span>100</span><span>92</span></span> = 1.09 kΩ</span>"
          },
          {
            "title": "步驟 3–4：直流源短路並代換混合 π 模型（圖 6.29(c)(d)）",
            "html": "將直流電源 <span class=\"math\"><i>V</i><sub>BB</sub></span> 與 <span class=\"math\"><i>V</i><sub>CC</sub></span> 短路接地，再把 BJT 替換為忽略 <span class=\"math\"><i>r</i><sub>o</sub></span> 的混合 π 小訊號模型，得到圖 6.29(d)。"
          },
          {
            "title": "步驟 5：求解分壓與電壓增益 A_v",
            "html": "在輸入迴路中，<span class=\"math\"><i>v</i><sub>i</sub></span> 經由 <span class=\"math\"><i>R</i><sub>BB</sub></span> 與 <span class=\"math\"><i>r</i><sub>π</sub></span> 分壓得到 <span class=\"math\"><i>v</i><sub>be</sub></span>（式 6.81）：<span class=\"math-block\"><i>v</i><sub>be</sub> = <i>v</i><sub>i</sub> <span class=\"frac\"><span><i>r</i><sub>π</sub></span><span><i>r</i><sub>π</sub> + <i>R</i><sub>BB</sub></span></span> = <i>v</i><sub>i</sub> <span class=\"frac\"><span>1.09</span><span>101.09</span></span> = 0.011 <i>v</i><sub>i</sub></span>集極輸出電壓為：<span class=\"math-block\"><i>v</i><sub>o</sub> = −<i>g</i><sub>m</sub><i>v</i><sub>be</sub><i>R</i><sub>C</sub> = −92 × 0.011<i>v</i><sub>i</sub> × 3 = −3.04 <i>v</i><sub>i</sub></span>故電壓增益為（式 6.82）：<span class=\"math-block\"><i>A</i><sub>v</sub> = <span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>i</sub></span></span> = −3.04 V/V</span>"
          }
        ],
        "pitfalls": [
          "BJT 的基極輸入電阻 r_π 不是無窮大（此題僅 1.09 kΩ），當 R_BB = 100 kΩ 很大時會造成極大幅度的輸入訊號衰減（只剩 1.1%）。",
          "勿忘先驗證 V_C > V_B 以確認主動區假設成立。"
        ],
        "finalAnswer": "A_v = v_o/v_i = −3.04 V/V"
      },
      "displayTitle": "Example 6.5",
      "subtitle": "Common-Source (CS) Amplifier"
    },
    {
      "id": "ex6.6",
      "kind": "example",
      "number": "6.6",
      "section": "6.3",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "小訊號線性條件",
        "直流與交流訊號疊加",
        "放大器各節點波形"
      ],
      "keywords": "Example 6.6 waveforms iB vBE iC vC triangular linear limit",
      "enProblem": "To learn more about the way transistor amplifiers operate, we can consider the waveforms at various points in the circuit analyzed in the previous example. For this purpose assume that <span class=\"math\"><i>v</i><sub>i</sub></span> has a triangular waveform. First determine the maximum amplitude that <span class=\"math\"><i>v</i><sub>i</sub></span> is allowed to have. Then, with the amplitude of <span class=\"math\"><i>v</i><sub>i</sub></span> set to this value, give the waveforms of the total quantities <span class=\"math\"><i>i</i><sub>B</sub>(<i>t</i>)</span>, <span class=\"math\"><i>v</i><sub>BE</sub>(<i>t</i>)</span>, <span class=\"math\"><i>i</i><sub>C</sub>(<i>t</i>)</span>, and <span class=\"math\"><i>v</i><sub>C</sub>(<i>t</i>)</span>.",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/ex6_6_prob.webp",
          "caption": "課本例題 Example 6.6"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/ex6_6_prob.webp",
          "caption": "課本例題 Example 6.6"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/ex6_6_sol.webp",
          "caption": "課本例題解答 Example 6.6（第 1 頁）"
        },
        {
          "src": "./assets/electronics-ch6/ex6_6_sol_2.webp",
          "caption": "課本例題解答 Example 6.6（第 2 頁）"
        }
      ],
      "zhTranslation": "為了進一步了解電晶體放大器的運作方式，我們檢視前例（Example 6.5，Fig. 6.29）電路中各點的波形。假設輸入 <span class=\"math\"><i>v</i><sub>i</sub></span> 為三角波。首先決定 <span class=\"math\"><i>v</i><sub>i</sub></span> 所允許的最大振幅；接著將 <span class=\"math\"><i>v</i><sub>i</sub></span> 的振幅設為適當安全值，求並繪出總物理量 <span class=\"math\"><i>i</i><sub>B</sub>(<i>t</i>)</span>、<span class=\"math\"><i>v</i><sub>BE</sub>(<i>t</i>)</span>、<span class=\"math\"><i>i</i><sub>C</sub>(<i>t</i>)</span> 與 <span class=\"math\"><i>v</i><sub>C</sub>(<i>t</i>)</span> 的波形。",
      "zhHint": "BJT 小訊號線性近似要求 v̂_be ≤ 10 mV，藉此反推 v̂_i,max 並檢查集極是否仍維持在主動區；各總量波形皆等於「直流偏壓值」加上「小訊號波形」。",
      "zhGuide": {
        "concept": "任何節點的總訊號（大寫字母小寫下標，如 v_C）都是直流工作點（I_B, V_BE, I_C, V_C）與小訊號分量（i_b, v_be, i_c, v_o）的疊加；線性度由 v̂_be ≪ 2V_T（約 ≤ 10 mV）決定，同時輸出不能進入飽和或截止區。",
        "steps": [
          {
            "title": "步驟 1：求 v_i 的最大允許振幅並檢查主動區",
            "html": "小訊號近似要求 <span class=\"math\"><i>v̂</i><sub>be</sub> ≤ 10 mV</span>（峰對峰值 <span class=\"math\">20 mV</span>）。由 Example 6.5 的分壓式 (6.81) <span class=\"math\"><i>v</i><sub>be</sub> = 0.011 <i>v</i><sub>i</sub></span> 反推最大輸入峰值：<span class=\"math-block\"><i>v̂</i><sub>i</sub> = <span class=\"frac\"><span><i>v̂</i><sub>be</sub></span><span>0.011</span></span> = <span class=\"frac\"><span>10 mV</span><span>0.011</span></span> = 0.91 V</span>檢查當 <span class=\"math\"><i>v̂</i><sub>i</sub> = 0.91 V</span> 時電晶體是否仍於主動區：集極輸出訊號峰值為 <span class=\"math\"><i>v̂</i><sub>o</sub> = 0.91 × 3.04 = 2.77 V</span>，故集極最低電壓為 <span class=\"math\">3.1 − 2.77 = 0.33 V</span>（低於基極 <span class=\"math\">0.7 V</span> 不到 <span class=\"math\">0.4 V</span>，仍屬主動區）。為保留安全餘裕，後續波形分析選取較小的輸入振幅 <span class=\"math\"><i>v̂</i><sub>i</sub> = 0.8 V</span>。"
          },
          {
            "title": "步驟 2：計算 v̂_i = 0.8 V 時各交流分量與總量波形（圖 6.30）",
            "html": "利用圖 6.29(d) 小訊號等效電路計算各訊號三角波峰值，並分別疊加至直流偏壓值：<br>• <b>基極電流 <span class=\"math\"><i>i</i><sub>B</sub>(<i>t</i>)</span></b>：<span class=\"math\"><i>î</i><sub>b</sub> = <span class=\"frac\"><span><i>v̂</i><sub>i</sub></span><span><i>R</i><sub>BB</sub> + <i>r</i><sub>π</sub></span></span> = <span class=\"frac\"><span>0.8</span><span>100 + 1.09</span></span> = 0.008 mA</span>，疊加於 <span class=\"math\"><i>I</i><sub>B</sub> = 0.023 mA</span> 上（在 <span class=\"math\">0.015 ~ 0.031 mA</span> 間振盪，與 <span class=\"math\"><i>v</i><sub>i</sub></span> 同相）。<br>• <b>基射極電壓 <span class=\"math\"><i>v</i><sub>BE</sub>(<i>t</i>)</span></b>：<span class=\"math\"><i>v̂</i><sub>be</sub> = <i>v̂</i><sub>i</sub> <span class=\"frac\"><span><i>r</i><sub>π</sub></span><span><i>r</i><sub>π</sub> + <i>R</i><sub>BB</sub></span></span> = 0.8 × <span class=\"frac\"><span>1.09</span><span>101.09</span></span> = 8.6 mV</span>，疊加於 <span class=\"math\"><i>V</i><sub>BE</sub> ≈ 0.7 V</span> 上（與 <span class=\"math\"><i>v</i><sub>i</sub></span> 同相）。<br>• <b>集極電流 <span class=\"math\"><i>i</i><sub>C</sub>(<i>t</i>)</span></b>：<span class=\"math\"><i>î</i><sub>c</sub> = β<i>î</i><sub>b</sub> = 100 × 0.008 = 0.8 mA</span>，疊加於 <span class=\"math\"><i>I</i><sub>C</sub> = 2.3 mA</span> 上（在 <span class=\"math\">1.5 ~ 3.1 mA</span> 間振盪，與 <span class=\"math\"><i>v</i><sub>i</sub></span> 同相）。<br>• <b>集極電壓 <span class=\"math\"><i>v</i><sub>C</sub>(<i>t</i>)</span></b>：<span class=\"math\"><i>v̂</i><sub>o</sub> = 3.04 × 0.8 = 2.43 V</span>，疊加於 <span class=\"math\"><i>V</i><sub>C</sub> = 3.1 V</span> 上，且與 <span class=\"math\"><i>v</i><sub>i</sub></span> <b>相位相反（180° 反相）</b>，在 <span class=\"math\">0.67 ~ 5.53 V</span> 間振盪。"
          }
        ],
        "pitfalls": [
          "畫波形時最常出錯的是相位關係：i_B、v_BE、i_C 皆與輸入 v_i 同相，唯獨輸出電壓 v_C（由 v_o = −i_c R_C 決定）與 v_i 反相！",
          "雖然 v̂_i = 0.91 V 時仍未進入飽和，但實務與例題分析常取稍小安全值（此處取 0.8 V）以確保線性度與餘裕。"
        ],
        "finalAnswer": "最大允許輸入振幅 v̂_i,max = 0.91 V；選取 v̂_i = 0.8 V 時：i_B = 0.023 ± 0.008 mA（同相）、v_BE ≈ 0.7 V ± 8.6 mV（同相）、i_C = 2.3 ± 0.8 mA（同相）、v_C = 3.1 ∓ 2.43 V（反相，0.67 V ~ 5.53 V）"
      },
      "displayTitle": "Example 6.6",
      "subtitle": "CS Amplifier with Source Resistance"
    },
    {
      "id": "ex6.7",
      "kind": "example",
      "number": "6.7",
      "section": "6.3",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "PNP 共基極（CB）放大器",
        "T 模型小訊號分析",
        "同相高電壓增益與波形"
      ],
      "keywords": "Example 6.7 PNP common base CB T model re Av noninverting waveform",
      "enProblem": "We need to analyze the circuit of Fig. 6.31(a) to determine the voltage gain and the signal waveforms at various points. Capacitor <span class=\"math\"><i>C</i><sub>C1</sub></span> couples the signal <span class=\"math\"><i>v</i><sub>i</sub></span> to the emitter while blocking dc. In this way the dc bias established by <span class=\"math\"><i>V</i><sup>+</sup></span> and <span class=\"math\"><i>V</i><sup>−</sup></span> together with <span class=\"math\"><i>R</i><sub>E</sub></span> and <span class=\"math\"><i>R</i><sub>C</sub></span> will not be disturbed when the signal <span class=\"math\"><i>v</i><sub>i</sub></span> is connected.",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ex6_7_prob.webp",
          "caption": "課本例題 Example 6.7"
        }
      ],
      "rawProblemImages": [],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/ex6_7_prob.webp",
          "caption": "課本例題 Example 6.7"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/ex6_7_sol.webp",
          "caption": "課本例題解答 Example 6.7"
        }
      ],
      "zhTranslation": "分析 Fig. 6.31(a) 所示之 PNP BJT 共基極電路（<span class=\"math\"><i>V</i><sup>+</sup> = +10 V</span>、<span class=\"math\"><i>V</i><sup>−</sup> = −10 V</span>、<span class=\"math\"><i>R</i><sub>E</sub> = 10 kΩ</span>、<span class=\"math\"><i>R</i><sub>C</sub> = 5 kΩ</span>，基極接地），以求其電壓增益與各節點訊號波形。電容 <span class=\"math\"><i>C</i><sub>C1</sub></span> 將輸入訊號 <span class=\"math\"><i>v</i><sub>i</sub></span> 耦合至射極並阻隔直流，使 <span class=\"math\"><i>V</i><sup>+</sup></span>、<span class=\"math\"><i>V</i><sup>−</sup></span> 與 <span class=\"math\"><i>R</i><sub>E</sub></span>、<span class=\"math\"><i>R</i><sub>C</sub></span> 所建立的直流偏壓不受影響；另一大電容 <span class=\"math\"><i>C</i><sub>C2</sub></span> 將輸出訊號 <span class=\"math\"><i>v</i><sub>o</sub></span> 耦合至其他級。假設 <span class=\"math\"><i>C</i><sub>C1</sub></span> 與 <span class=\"math\"><i>C</i><sub>C2</sub></span> 在訊號頻率下均視為完美短路，並忽略厄利效應。",
      "zhHint": "共基極電路的基極接地，使用 BJT 的 T 模型（射極與接地基極間為電阻 r_e）比混合 π 模型更直接；注意射極輸入會得到正的（同相）電壓增益。",
      "zhGuide": {
        "concept": "共基極（CB）放大器將訊號輸入射極並從集極輸出，雖然輸入阻抗低（r_e），但提供極大的同相（非反相）電壓增益 α R_C / r_e；PNP 與 NPN 的小訊號模型與交流極性完全相同。",
        "steps": [
          {
            "title": "步驟 1：直流工作點分析（圖 6.31(b)）",
            "html": "移除 <span class=\"math\"><i>v</i><sub>i</sub></span> 並將耦合電容開路。因基極接地，主動區 PNP 射極直流電壓 <span class=\"math\"><i>V</i><sub>E</sub> ≈ +0.7 V</span>：<span class=\"math-block\"><i>I</i><sub>E</sub> = <span class=\"frac\"><span>+10 − <i>V</i><sub>E</sub></span><span><i>R</i><sub>E</sub></span></span> ≈ <span class=\"frac\"><span>10 − 0.7</span><span>10</span></span> = 0.93 mA</span>假設 <span class=\"math\">β = 100</span>（則 <span class=\"math\">α = 0.99</span>）：<span class=\"math-block\"><i>I</i><sub>C</sub> = 0.99<i>I</i><sub>E</sub> = 0.92 mA</span><span class=\"math-block\"><i>V</i><sub>C</sub> = −10 + <i>I</i><sub>C</sub><i>R</i><sub>C</sub> = −10 + 0.92 × 5 = −5.4 V</span>集極電位低於基極（<span class=\"math\">−5.4 V &lt; 0 V</span>），確認 PNP 操作於主動區。"
          },
          {
            "title": "步驟 2：計算小訊號參數",
            "html": "取 <span class=\"math\"><i>V</i><sub>T</sub> = 0.025 V</span>（課本於 <span class=\"math\"><i>r</i><sub>e</sub></span> 分母亦使用 <span class=\"math\">0.92 mA</span>）：<span class=\"math-block\"><i>g</i><sub>m</sub> = <span class=\"frac\"><span><i>I</i><sub>C</sub></span><span><i>V</i><sub>T</sub></span></span> = <span class=\"frac\"><span>0.92</span><span>0.025</span></span> = 36.8 mA/V，　<i>r</i><sub>e</sub> = <span class=\"frac\"><span><i>V</i><sub>T</sub></span><span><i>I</i><sub>E</sub></span></span> = <span class=\"frac\"><span>0.025</span><span>0.92</span></span> = 27.2 Ω</span><span class=\"math-block\"><i>r</i><sub>π</sub> = <span class=\"frac\"><span>β</span><span><i>g</i><sub>m</sub></span></span> = <span class=\"frac\"><span>100</span><span>36.8</span></span> = 2.72 kΩ</span>"
          },
          {
            "title": "步驟 3–4：直流源與電容短路並代換 T 模型（圖 6.31(c)(d)）",
            "html": "將 <span class=\"math\"><i>V</i><sup>+</sup></span>、<span class=\"math\"><i>V</i><sup>−</sup></span> 交流接地並短路 <span class=\"math\"><i>C</i><sub>C1</sub></span>、<span class=\"math\"><i>C</i><sub>C2</sub></span>。因基極接地，選用 T 模型（Fig. 6.27(b)）得圖 6.31(d)。"
          },
          {
            "title": "步驟 5：求電壓增益 A_v 與輸出波形（圖 6.32）",
            "html": "因 <span class=\"math\"><i>v</i><sub>i</sub></span> 直接強加於射極與地之間（<span class=\"math\"><i>R</i><sub>E</sub></span> 跨接於理想電壓源 <span class=\"math\"><i>v</i><sub>i</sub></span> 兩端不影響 <span class=\"math\"><i>v</i><sub>e</sub></span>），故 <span class=\"math\"><i>i</i><sub>e</sub> = −<i>v</i><sub>i</sub>/<i>r</i><sub>e</sub></span>，且 <span class=\"math\"><i>v</i><sub>o</sub> = −α<i>i</i><sub>e</sub><i>R</i><sub>C</sub> = <span class=\"frac\"><span>α<i>R</i><sub>C</sub></span><span><i>r</i><sub>e</sub></span></span><i>v</i><sub>i</sub></span>：<span class=\"math-block\"><i>A</i><sub>v</sub> = <span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>i</sub></span></span> = <span class=\"frac\"><span>α<i>R</i><sub>C</sub></span><span><i>r</i><sub>e</sub></span></span> = <span class=\"frac\"><span>0.99 × 5</span><span>0.0272</span></span> = +182 V/V</span>正增益表示輸出與輸入<b>同相</b>（這是共基極接法的特性，與使用 PNP 無關）。由圖 6.31(d) 可見 <span class=\"math\"><i>v</i><sub>eb</sub> = <i>v</i><sub>i</sub></span>，為滿足小訊號線性操作，輸入峰值應限於 <span class=\"math\"><i>v̂</i><sub>i</sub> ≈ 10 mV</span>，此時輸出正弦波峰值為：<span class=\"math-block\"><i>V̂</i><sub>o</sub> = 182 × 0.01 = 1.82 V</span>疊加於直流 <span class=\"math\"><i>V</i><sub>C</sub> = −5.4 V</span> 上（在 <span class=\"math\">−7.22 V ~ −3.58 V</span> 間同相振盪）。"
          }
        ],
        "pitfalls": [
          "不要誤以為 PNP 電晶體的小訊號模型電流方向不同就會改變增益正負號；此處得正增益是因為輸入加在射極（共基極組態）。",
          "因沒有射極訊號源內阻，R_E 直接跨在輸入電壓源 v_i 上，對理想電壓源驅動的電壓增益無影響。"
        ],
        "finalAnswer": "A_v = +182 V/V（同相非反相）；v̂_i = 10 mV 時輸出峰值 V̂_o = 1.82 V（疊加於 V_C = −5.4 V）"
      },
      "displayTitle": "Example 6.7",
      "subtitle": "Common-Base (CB) Amplifier"
    },
    {
      "id": "ex6.8",
      "kind": "example",
      "number": "6.8",
      "section": "6.3",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "共射極（CE）雙埠參數",
        "開路增益與負載總增益",
        "線性度限制與最大輸出"
      ],
      "keywords": "Example 6.8 CE amplifier Rin Ro Avo Av Gv vpi vsig vo",
      "enProblem": "A CE amplifier using a BJT with <span class=\"math\">β = 100</span> is biased at <span class=\"math\"><i>I</i><sub>C</sub> = 1 mA</span> and has a collector resistance <span class=\"math\"><i>R</i><sub>C</sub> = 5 kΩ</span>. Find <span class=\"math\"><i>R</i><sub>in</sub></span>, <span class=\"math\"><i>R</i><sub>o</sub></span>, and <span class=\"math\"><i>A</i><sub>vo</sub></span>. If the amplifier is fed with a signal source having a resistance of 5 kΩ, and a load resistance <span class=\"math\"><i>R</i><sub>L</sub> = 5 kΩ</span> is connected to the output terminal, find the resulting <span class=\"math\"><i>A</i><sub>v</sub></span> and <span class=\"math\"><i>G</i><sub>v</sub></span>. If <span class=\"math\"><i>v̂</i><sub>π</sub></span> is to be limited to 5 mV, what are the corresponding values of <span class=\"math\"><i>v̂</i><sub>sig</sub></span> and <span class=\"math\"><i>v̂</i><sub>o</sub></span> with the load connected?",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/ex6_8_prob.webp",
          "caption": "課本例題 Example 6.8"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/ex6_8_prob.webp",
          "caption": "課本例題 Example 6.8"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/ex6_8_sol.webp",
          "caption": "課本例題解答 Example 6.8（第 1 頁）"
        },
        {
          "src": "./assets/electronics-ch6/ex6_8_sol_2.webp",
          "caption": "課本例題解答 Example 6.8（第 2 頁）"
        }
      ],
      "zhTranslation": "一個使用 <span class=\"math\">β = 100</span> 的 BJT 共射極（CE）放大器，偏壓於 <span class=\"math\"><i>I</i><sub>C</sub> = 1 mA</span>，集極電阻為 <span class=\"math\"><i>R</i><sub>C</sub> = 5 kΩ</span>。試求 <span class=\"math\"><i>R</i><sub>in</sub></span>、<span class=\"math\"><i>R</i><sub>o</sub></span> 與無載電壓增益 <span class=\"math\"><i>A</i><sub>vo</sub></span>。若此放大器由內阻為 <span class=\"math\"><i>R</i><sub>sig</sub> = 5 kΩ</span> 的訊號源驅動，且輸出端接上負載電阻 <span class=\"math\"><i>R</i><sub>L</sub> = 5 kΩ</span>，求有載電壓增益 <span class=\"math\"><i>A</i><sub>v</sub></span> 與總電壓增益 <span class=\"math\"><i>G</i><sub>v</sub></span>。若 <span class=\"math\"><i>v̂</i><sub>π</sub></span> 必須限制在 <span class=\"math\">5 mV</span> 以內，在接上負載的情況下，對應的訊號源峰值 <span class=\"math\"><i>v̂</i><sub>sig</sub></span> 與輸出峰值 <span class=\"math\"><i>v̂</i><sub>o</sub></span> 各為何？",
      "zhHint": "區分三個增益定義：無載增益 A_vo、放大器本體有載增益 A_v = v_o/v_i、以及含訊號源內阻分壓的總增益 G_v = v_o/v_sig；輸入線性限制 v̂_π 直接對應 v̂_i。",
      "zhGuide": {
        "concept": "放大器雙埠參數（R_in, A_vo, R_o）一旦確定，接上任意訊號源內阻 R_sig 與負載 R_L 時，即可迅速用分壓關係求得 A_v 與總增益 G_v；沒有射極電阻的 CE 放大器其 v_π = v_i，因此輸入線性範圍受到限制。",
        "steps": [
          {
            "title": "步驟 1：求電晶體小訊號參數與 CE 雙埠參數（R_in、A_vo、R_o）",
            "html": "於 <span class=\"math\"><i>I</i><sub>C</sub> = 1 mA</span>（取 <span class=\"math\"><i>V</i><sub>T</sub> = 0.025 V</span>）：<span class=\"math-block\"><i>g</i><sub>m</sub> = <span class=\"frac\"><span><i>I</i><sub>C</sub></span><span><i>V</i><sub>T</sub></span></span> = <span class=\"frac\"><span>1 mA</span><span>0.025 V</span></span> = 40 mA/V，　<i>r</i><sub>π</sub> = <span class=\"frac\"><span>β</span><span><i>g</i><sub>m</sub></span></span> = <span class=\"frac\"><span>100</span><span>40 mA/V</span></span> = 2.5 kΩ</span>因此基本 CE 放大器（無 <span class=\"math\"><i>R</i><sub>e</sub></span>、忽略 <span class=\"math\"><i>r</i><sub>o</sub></span>）之特徵參數為：<span class=\"math-block\"><i>R</i><sub>in</sub> = <i>r</i><sub>π</sub> = 2.5 kΩ</span><span class=\"math-block\"><i>A</i><sub>vo</sub> = −<i>g</i><sub>m</sub><i>R</i><sub>C</sub> = −40 mA/V × 5 kΩ = −200 V/V</span><span class=\"math-block\"><i>R</i><sub>o</sub> = <i>R</i><sub>C</sub> = 5 kΩ</span>"
          },
          {
            "title": "步驟 2：求有載增益 A_v 與總電壓增益 G_v",
            "html": "接上 <span class=\"math\"><i>R</i><sub>L</sub> = 5 kΩ</span> 後，可用輸出分壓或並聯等效負載兩種方法求 <span class=\"math\"><i>A</i><sub>v</sub></span>：<span class=\"math-block\"><i>A</i><sub>v</sub> = <i>A</i><sub>vo</sub> <span class=\"frac\"><span><i>R</i><sub>L</sub></span><span><i>R</i><sub>L</sub> + <i>R</i><sub>o</sub></span></span> = −200 × <span class=\"frac\"><span>5</span><span>5 + 5</span></span> = −100 V/V</span>（或 <span class=\"math\"><i>A</i><sub>v</sub> = −<i>g</i><sub>m</sub>(<i>R</i><sub>C</sub> ∥ <i>R</i><sub>L</sub>) = −40(5 ∥ 5) = −100 V/V</span>）。<br>再計入輸入端 <span class=\"math\"><i>R</i><sub>sig</sub> = 5 kΩ</span> 的分壓，得總電壓增益：<span class=\"math-block\"><i>G</i><sub>v</sub> = <span class=\"frac\"><span><i>R</i><sub>in</sub></span><span><i>R</i><sub>in</sub> + <i>R</i><sub>sig</sub></span></span> <i>A</i><sub>v</sub> = <span class=\"frac\"><span>2.5</span><span>2.5 + 5</span></span> × (−100) = −33.3 V/V</span>"
          },
          {
            "title": "步驟 3：求 v̂_π = 5 mV 對應的 v̂_sig 與 v̂_o",
            "html": "無射極電阻時 <span class=\"math\"><i>v</i><sub>i</sub> = <i>v</i><sub>π</sub></span>，故由輸入分壓反向求得最大允許訊號源振幅：<span class=\"math-block\"><i>v̂</i><sub>sig</sub> = (<span class=\"frac\"><span><i>R</i><sub>in</sub> + <i>R</i><sub>sig</sub></span><span><i>R</i><sub>in</sub></span></span>)<i>v̂</i><sub>π</sub> = <span class=\"frac\"><span>2.5 + 5</span><span>2.5</span></span> × 5 = 15 mV</span>對應的輸出訊號振幅為：<span class=\"math-block\"><i>v̂</i><sub>o</sub> = |<i>G</i><sub>v</sub>|<i>v̂</i><sub>sig</sub> = 33.3 × 0.015 = 0.5 V</span>"
          }
        ],
        "pitfalls": [
          "計算 G_v 時務必同時計入輸入分壓 R_in/(R_in + R_sig) 與輸出負載分壓 R_L/(R_L + R_o)，不可漏掉任一端。",
          "無載增益 A_vo 僅在開路（無 R_L）時成立，題目求 v̂_o「with the load connected」時必須使用 G_v 而非 A_vo。"
        ],
        "finalAnswer": "R_in = 2.5 kΩ，R_o = 5 kΩ，A_vo = −200 V/V；A_v = −100 V/V，G_v = −33.3 V/V；v̂_sig = 15 mV，v̂_o = 0.5 V"
      },
      "displayTitle": "Example 6.8",
      "subtitle": "Common-Emitter (CE) Amplifier"
    },
    {
      "id": "ex6.9",
      "kind": "example",
      "number": "6.9",
      "section": "6.3",
      "ready": true,
      "essential": true,
      "design": false,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "含射極電阻 R_e 之 CE 放大器",
        "負回授提升輸入電阻",
        "增益與線性輸入範圍權衡"
      ],
      "keywords": "Example 6.9 CE amplifier emitter degeneration Re Rin Avo Av Gv trade-off",
      "enProblem": "For the CE amplifier specified in Example 6.8, what value of <span class=\"math\"><i>R</i><sub>e</sub></span> is needed to raise <span class=\"math\"><i>R</i><sub>in</sub></span> to a value four times that of <span class=\"math\"><i>R</i><sub>in</sub></span>? With <span class=\"math\"><i>R</i><sub>e</sub></span> included, find <span class=\"math\"><i>A</i><sub>vo</sub></span>, <span class=\"math\"><i>R</i><sub>o</sub></span>, <span class=\"math\"><i>A</i><sub>v</sub></span>, and <span class=\"math\"><i>G</i><sub>v</sub></span>. Also, if <span class=\"math\"><i>v̂</i><sub>π</sub></span> is limited to 5 mV, what are the corresponding values of <span class=\"math\"><i>v̂</i><sub>sig</sub></span> and <span class=\"math\"><i>v̂</i><sub>o</sub></span>?",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/ex6_9_prob.webp",
          "caption": "課本例題 Example 6.9"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/ex6_9_prob.webp",
          "caption": "課本例題 Example 6.9"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/ex6_9_sol.webp",
          "caption": "課本例題解答 Example 6.9（第 1 頁）"
        },
        {
          "src": "./assets/electronics-ch6/ex6_9_sol_2.webp",
          "caption": "課本例題解答 Example 6.9（第 2 頁）"
        }
      ],
      "zhTranslation": "針對 Example 6.8 所指定的 CE 放大器（<span class=\"math\">β = 100</span>、<span class=\"math\"><i>I</i><sub>C</sub> = 1 mA</span>、<span class=\"math\"><i>R</i><sub>C</sub> = 5 kΩ</span>、<span class=\"math\"><i>R</i><sub>sig</sub> = 5 kΩ</span>、<span class=\"math\"><i>R</i><sub>L</sub> = 5 kΩ</span>），在射極串聯電阻 <span class=\"math\"><i>R</i><sub>e</sub></span>，試問需要多大的 <span class=\"math\"><i>R</i><sub>e</sub></span> 才能將輸入電阻 <span class=\"math\"><i>R</i><sub>in</sub></span> 提高至 <span class=\"math\"><i>R</i><sub>sig</sub></span> 的 4 倍？加入 <span class=\"math\"><i>R</i><sub>e</sub></span> 後，求 <span class=\"math\"><i>A</i><sub>vo</sub></span>、<span class=\"math\"><i>R</i><sub>o</sub></span>、<span class=\"math\"><i>A</i><sub>v</sub></span> 與 <span class=\"math\"><i>G</i><sub>v</sub></span>。此外，若 <span class=\"math\"><i>v̂</i><sub>π</sub></span> 仍限制在 <span class=\"math\">5 mV</span>，對應的 <span class=\"math\"><i>v̂</i><sub>sig</sub></span> 與 <span class=\"math\"><i>v̂</i><sub>o</sub></span> 各為何？",
      "zhHint": "含射極電阻時，輸入電阻擴大為 (β+1)(r_e + R_e)，增益降至 −α R_C/(r_e + R_e)，同時 v_i 在 r_e 與 R_e 間分壓，使同樣 v̂_π 下可承受的 v̂_i 放大 (1 + R_e/r_e) 倍。",
      "zhGuide": {
        "concept": "射極退化電阻 R_e 提供局部負回授：它以降低放大器本體增益為代價，換取輸入電阻倍增（減少輸入端對訊號源的衰減）以及線性輸入訊號承受度等比例提升，因此總輸出不失真擺幅反而能維持不變。",
        "steps": [
          {
            "title": "步驟 1：由目標輸入電阻 R_in = 4 R_sig 反推射極電阻 R_e",
            "html": "目標 <span class=\"math\"><i>R</i><sub>in</sub> = 4<i>R</i><sub>sig</sub> = 4 × 5 = 20 kΩ</span>。利用含射極電阻之 CE 輸入電阻公式：<span class=\"math-block\"><i>R</i><sub>in</sub> = (β + 1)(<i>r</i><sub>e</sub> + <i>R</i><sub>e</sub>) ⇒ 20 kΩ = 101(<i>r</i><sub>e</sub> + <i>R</i><sub>e</sub>)</span>取 <span class=\"math\"><i>r</i><sub>e</sub> + <i>R</i><sub>e</sub> ≈ 200 Ω</span>。因 <span class=\"math\"><i>I</i><sub>C</sub> = 1 mA</span>，取 <span class=\"math\"><i>r</i><sub>e</sub> ≈ 25 Ω</span>，得：<span class=\"math-block\"><i>R</i><sub>e</sub> = 200 − 25 = 175 Ω</span>"
          },
          {
            "title": "步驟 2：求加入 R_e 後的 A_vo、R_o、A_v 與 G_v",
            "html": "忽略 <span class=\"math\"><i>r</i><sub>o</sub></span> 且取 <span class=\"math\">α ≈ 1</span>：<span class=\"math-block\"><i>A</i><sub>vo</sub> = −α <span class=\"frac\"><span><i>R</i><sub>C</sub></span><span><i>r</i><sub>e</sub> + <i>R</i><sub>e</sub></span></span> ≈ −<span class=\"frac\"><span>5000</span><span>25 + 175</span></span> = −25 V/V</span>輸出電阻維持不變：<span class=\"math-block\"><i>R</i><sub>o</sub> = <i>R</i><sub>C</sub> = 5 kΩ</span>接上 <span class=\"math\"><i>R</i><sub>L</sub> = 5 kΩ</span> 與 <span class=\"math\"><i>R</i><sub>sig</sub> = 5 kΩ</span> 後：<span class=\"math-block\"><i>A</i><sub>v</sub> = <i>A</i><sub>vo</sub> <span class=\"frac\"><span><i>R</i><sub>L</sub></span><span><i>R</i><sub>L</sub> + <i>R</i><sub>o</sub></span></span> = −25 × <span class=\"frac\"><span>5</span><span>5 + 5</span></span> = −12.5 V/V</span><span class=\"math-block\"><i>G</i><sub>v</sub> = <span class=\"frac\"><span><i>R</i><sub>in</sub></span><span><i>R</i><sub>in</sub> + <i>R</i><sub>sig</sub></span></span> <i>A</i><sub>v</sub> = <span class=\"frac\"><span>20</span><span>20 + 5</span></span> × (−12.5) = −10 V/V</span>"
          },
          {
            "title": "步驟 3：求 v̂_π = 5 mV 對應的 v̂_sig 與 v̂_o",
            "html": "輸入電壓 <span class=\"math\"><i>v</i><sub>i</sub></span> 在 <span class=\"math\"><i>r</i><sub>e</sub></span> 與 <span class=\"math\"><i>R</i><sub>e</sub></span> 之間分壓，故 <span class=\"math\"><i>v̂</i><sub>π</sub> = 5 mV</span> 對應之 <span class=\"math\"><i>v̂</i><sub>i</sub></span> 為：<span class=\"math-block\"><i>v̂</i><sub>i</sub> = <i>v̂</i><sub>π</sub> (<span class=\"frac\"><span><i>r</i><sub>e</sub> + <i>R</i><sub>e</sub></span><span><i>r</i><sub>e</sub></span></span>) = 5(1 + <span class=\"frac\"><span>175</span><span>25</span></span>) = 40 mV</span>再由輸入端分壓求訊號源峰值與輸出峰值：<span class=\"math-block\"><i>v̂</i><sub>sig</sub> = <i>v̂</i><sub>i</sub> <span class=\"frac\"><span><i>R</i><sub>in</sub> + <i>R</i><sub>sig</sub></span><span><i>R</i><sub>in</sub></span></span> = 40(1 + <span class=\"frac\"><span>5</span><span>20</span></span>) = 50 mV</span><span class=\"math-block\"><i>v̂</i><sub>o</sub> = <i>v̂</i><sub>sig</sub> × |<i>G</i><sub>v</sub>| = 50 mV × 10 = 500 mV = 0.5 V</span>可見雖然 <span class=\"math\">|<i>G</i><sub>v</sub>|</span> 降為原來的約三分之一，但在相同非線性失真條件（<span class=\"math\"><i>v̂</i><sub>π</sub> = 5 mV</span>）下，放大器仍能產生與 Example 6.8 一樣大的輸出訊號（<span class=\"math\">0.5 V</span>）。"
          }
        ],
        "pitfalls": [
          "計算 v̂_i 時別忘了 R_e 與 r_e 的分壓效果（v_i 變成了 v_π 的 (r_e + R_e)/r_e = 8 倍），不能再像無 R_e 時直接令 v_i = v_π。",
          "忽略 r_o 時，射極電阻 R_e 不改變 R_o（仍為 R_C）。"
        ],
        "finalAnswer": "R_e = 175 Ω；A_vo = −25 V/V，R_o = 5 kΩ，A_v = −12.5 V/V，G_v = −10 V/V；v̂_sig = 50 mV，v̂_o = 0.5 V"
      },
      "displayTitle": "Example 6.9",
      "subtitle": "CE Amplifier with Emitter Resistance"
    },
    {
      "id": "ex6.10",
      "kind": "example",
      "number": "6.10",
      "section": "6.3",
      "ready": true,
      "essential": true,
      "design": true,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "射極隨耦器（CC）緩衝級設計",
        "輸入與輸出電阻",
        "負載變動影響"
      ],
      "keywords": "Example 6.10 emitter follower CC buffer design IE beta Rout RL",
      "enProblem": "We need to design an emitter follower to implement the buffer amplifier of Fig. 6.47(a). Specify the required bias current <span class=\"math\"><i>I</i><sub>E</sub></span> and the minimum value the transistor <span class=\"math\">β</span> must have. Determine the maximum allowed value of <span class=\"math\"><i>v</i><sub>sig</sub></span> if <span class=\"math\"><i>v̂</i><sub>π</sub></span> is to be limited to 5 mV in order to obtain reasonably linear operation. With <span class=\"math\"><i>v</i><sub>sig</sub> = 200 mV</span>, find the signal voltage at the output if <span class=\"math\"><i>R</i><sub>L</sub></span> is changed to 2 kΩ, and to 0.5 kΩ.",
      "diagramImages": [
        {
          "src": "./assets/electronics-ch6/ex6_10_prob_3.webp",
          "caption": "課本例題 Example 6.10（續 3）"
        }
      ],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/ex6_10_prob.webp",
          "caption": "課本例題 Example 6.10"
        },
        {
          "src": "./assets/electronics-ch6/ex6_10_prob_2.webp",
          "caption": "課本例題 Example 6.10（續 2）"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/ex6_10_prob.webp",
          "caption": "課本例題 Example 6.10"
        },
        {
          "src": "./assets/electronics-ch6/ex6_10_prob_2.webp",
          "caption": "課本例題 Example 6.10（續 2）"
        },
        {
          "src": "./assets/electronics-ch6/ex6_10_prob_3.webp",
          "caption": "課本例題 Example 6.10（續 3）"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/ex6_10_sol.webp",
          "caption": "課本例題解答 Example 6.10（第 1 頁）"
        },
        {
          "src": "./assets/electronics-ch6/ex6_10_sol_2.webp",
          "caption": "課本例題解答 Example 6.10（第 2 頁）"
        }
      ],
      "zhTranslation": "我們需要設計一個射極隨耦器（Emitter Follower），以實現 Fig. 6.47(a) 所示的緩衝放大器（已知 <span class=\"math\"><i>R</i><sub>sig</sub> = 100 kΩ</span>、<span class=\"math\"><i>R</i><sub>in</sub> = 100 kΩ</span>、<span class=\"math\"><i>R</i><sub>o</sub> = 10 Ω</span>、<span class=\"math\"><i>R</i><sub>L</sub> = 1 kΩ</span>、<span class=\"math\"><i>v</i><sub>sig</sub> = 200 mV</span>）。試指定所需的偏壓電流 <span class=\"math\"><i>I</i><sub>E</sub></span> 與電晶體必須具備的最小 <span class=\"math\">β</span> 值。若為獲得合理線性操作而將 <span class=\"math\"><i>v</i><sub>π</sub></span> 限制在 <span class=\"math\">5 mV</span>，求 <span class=\"math\"><i>v</i><sub>sig</sub></span> 的最大允許值。又當 <span class=\"math\"><i>v</i><sub>sig</sub> = 200 mV</span> 時，若負載電阻 <span class=\"math\"><i>R</i><sub>L</sub></span> 改為 <span class=\"math\">2 kΩ</span> 及 <span class=\"math\">0.5 kΩ</span>，分別求輸出訊號電壓 <span class=\"math\"><i>v</i><sub>o</sub></span>。",
      "zhHint": "射極隨耦器輸出電阻 R_o = r_e 用來決定偏壓電流 I_E；由 R_in = (β+1)(r_e + R_L) 求最小 β；當 R_L 變動時，利用含 R_sig 的戴維寧輸出電阻 R_out = r_e + R_sig/(β+1) 計算負載分壓。",
      "zhGuide": {
        "concept": "共集極（射極隨耦器）具有高輸入電阻與低輸出電阻，適合作為高內阻訊號源與低阻負載間的緩衝器；但與單向（unilateral）放大器不同，其 R_in 取決於 R_L，而總輸出戴維寧電阻 R_out 也取決於 R_sig/(β + 1)。",
        "steps": [
          {
            "title": "步驟 1：求偏壓電流 I_E 與最小電流增益 β",
            "html": "射極隨耦器（不含 <span class=\"math\"><i>R</i><sub>sig</sub></span> 影響）的輸出電阻為 <span class=\"math\"><i>R</i><sub>o</sub> = <i>r</i><sub>e</sub></span>。為滿足 <span class=\"math\"><i>R</i><sub>o</sub> = 10 Ω</span>（取 <span class=\"math\"><i>V</i><sub>T</sub> = 25 mV</span>）：<span class=\"math-block\">10 Ω = <span class=\"frac\"><span><i>V</i><sub>T</sub></span><span><i>I</i><sub>E</sub></span></span> = <span class=\"frac\"><span>25 mV</span><span><i>I</i><sub>E</sub></span></span> ⇒ <i>I</i><sub>E</sub> = 2.5 mA</span>輸入電阻須達 <span class=\"math\"><i>R</i><sub>in</sub> = 100 kΩ</span>：<span class=\"math-block\"><i>R</i><sub>in</sub> = (β + 1)(<i>r</i><sub>e</sub> + <i>R</i><sub>L</sub>) ⇒ 100 = (β + 1)(0.01 + 1)</span>解得 <span class=\"math\">β<sub>min</sub> = 98</span>（若 <span class=\"math\">β</span> 更大更好）。"
          },
          {
            "title": "步驟 2：求 v_π 限制在 5 mV 時的最大允許 v_sig",
            "html": "由總電壓增益公式（取典型值 <span class=\"math\">β = 100</span>）：<span class=\"math-block\"><i>G</i><sub>v</sub> ≡ <span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>v</i><sub>sig</sub></span></span> = <span class=\"frac\"><span><i>R</i><sub>L</sub></span><span><i>R</i><sub>L</sub> + <i>r</i><sub>e</sub> + <i>R</i><sub>sig</sub>/(β + 1)</span></span> = <span class=\"frac\"><span>1</span><span>1 + 0.01 + 100/101</span></span> = 0.5 V/V</span>因此當 <span class=\"math\"><i>v</i><sub>sig</sub> = 200 mV</span> 時，輸出電壓 <span class=\"math\"><i>v</i><sub>o</sub> = 100 mV</span>。由於這 <span class=\"math\">100 mV</span> 跨在 <span class=\"math\"><i>R</i><sub>L</sub> = 1 kΩ</span> 上，射極電流即為 <span class=\"math\"><i>v</i><sub>o</sub>/<i>R</i><sub>L</sub></span>，故跨於基射極間的 <span class=\"math\"><i>v</i><sub>π</sub></span> 為：<span class=\"math-block\"><i>v</i><sub>π</sub> = <span class=\"frac\"><span><i>v</i><sub>o</sub></span><span><i>R</i><sub>L</sub></span></span> × <i>r</i><sub>e</sub> = <span class=\"frac\"><span>100</span><span>1000</span></span> × 10 = 1 mV</span>按線性比例，若允許 <span class=\"math\"><i>v̂</i><sub>π</sub> = 5 mV</span>，則 <span class=\"math\"><i>v</i><sub>sig</sub></span> 可放大 5 倍，即 <span class=\"math\"><i>v̂</i><sub>sig,max</sub> = 1 V</span>。"
          },
          {
            "title": "步驟 3：求 R_L 改為 2 kΩ 與 0.5 kΩ 時的輸出電壓 v_o",
            "html": "利用圖 6.46(a) 的輸出戴維寧等效電路，其中開路總增益 <span class=\"math\"><i>G</i><sub>vo</sub> = 1</span>，而含 <span class=\"math\"><i>R</i><sub>sig</sub></span> 反射之輸出電阻 <span class=\"math\"><i>R</i><sub>out</sub></span> 為：<span class=\"math-block\"><i>R</i><sub>out</sub> = <span class=\"frac\"><span><i>R</i><sub>sig</sub></span><span>β + 1</span></span> + <i>r</i><sub>e</sub> = <span class=\"frac\"><span>100</span><span>101</span></span> + 0.01 = 1 kΩ</span>利用分壓 <span class=\"math\"><i>v</i><sub>o</sub> = <i>v</i><sub>sig</sub> <span class=\"frac\"><span><i>R</i><sub>L</sub></span><span><i>R</i><sub>L</sub> + <i>R</i><sub>out</sub></span></span></span>，當 <span class=\"math\"><i>v</i><sub>sig</sub> = 200 mV</span>：<br>• <span class=\"math\"><i>R</i><sub>L</sub> = 2 kΩ</span> 時：<span class=\"math\"><i>v</i><sub>o</sub> = 200 mV × <span class=\"frac\"><span>2</span><span>2 + 1</span></span> = 133.3 mV</span>。<br>• <span class=\"math\"><i>R</i><sub>L</sub> = 0.5 kΩ</span> 時：<span class=\"math\"><i>v</i><sub>o</sub> = 200 mV × <span class=\"frac\"><span>0.5</span><span>0.5 + 1</span></span> = 66.7 mV</span>。"
          }
        ],
        "pitfalls": [
          "極易混淆 R_o（不含 R_sig，為 10 Ω）與 R_out（含 R_sig/(β+1)，此題為 1 kΩ）；當負載 R_L 變動時，必須使用 R_out 做分壓計算。",
          "算 v_π 時不要誤以為 v_π = v_i，射極隨耦器中絕大多數訊號電壓都落在 R_L 上，跨在基射極間的 v_π 非常小（此例僅 1 mV）。"
        ],
        "finalAnswer": "I_E = 2.5 mA，β_min = 98；v̂_sig,max = 1 V；R_L = 2 kΩ 時 v_o = 133.3 mV，R_L = 0.5 kΩ 時 v_o = 66.7 mV"
      },
      "displayTitle": "Example 6.10",
      "subtitle": "Emitter Follower (CC) Amplifier"
    },
    {
      "id": "ex6.11",
      "kind": "example",
      "number": "6.11",
      "section": "6.4",
      "ready": true,
      "essential": true,
      "design": true,
      "difficulty": 0,
      "devices": [
        "MOSFET"
      ],
      "topics": [
        "MOSFET 分壓與源極電阻偏壓設計",
        "負回授穩定直流電流",
        "V_t 變異敏感度分析"
      ],
      "keywords": "Example 6.11 MOSFET biasing voltage divider source resistor RS stability Vt variation",
      "enProblem": "We need to design the circuit of Fig. 6.50(c) to establish a dc drain current <span class=\"math\"><i>I</i><sub>D</sub> = 0.5 mA</span>. The MOSFET is specified to have <span class=\"math\"><i>V</i><sub>t</sub> = 1 V</span> and <span class=\"math\"><i>k</i>′<sub>n</sub><span class=\"frac\"><span><i>W</i></span><span><i>L</i></span></span> = 1 <span class=\"frac\"><span>mA</span><span>V<sup>2</sup></span></span></span>. For simplicity, neglect the Early effect (i.e., assume <span class=\"math\">λ = 0</span>). Use a power-supply <span class=\"math\"><i>V</i><sub>DD</sub> = 15 V</span>. Calculate the percentage change in the value of <span class=\"math\"><i>I</i><sub>D</sub></span> when the MOSFET is replaced with another unit having the same <span class=\"math\"><i>k</i>′<sub>n</sub><span class=\"frac\"><span><i>W</i></span><span><i>L</i></span></span></span> but <span class=\"math\"><i>V</i><sub>t</sub> = 1.5 V</span>.",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/ex6_11_prob.webp",
          "caption": "課本例題 Example 6.11"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/ex6_11_prob.webp",
          "caption": "課本例題 Example 6.11"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/ex6_11_sol.webp",
          "caption": "課本例題解答 Example 6.11（第 1 頁）"
        },
        {
          "src": "./assets/electronics-ch6/ex6_11_sol_2.webp",
          "caption": "課本例題解答 Example 6.11（第 2 頁）"
        }
      ],
      "zhTranslation": "試設計 Fig. 6.50(c) 之 MOSFET 分壓偏壓電路，使直流汲極電流達到 <span class=\"math\"><i>I</i><sub>D</sub> = 0.5 mA</span>。MOSFET 規格為 <span class=\"math\"><i>V</i><sub>t</sub> = 1 V</span>、<span class=\"math\"><i>k</i>'<sub>n</sub>(<i>W</i>/<i>L</i>) = 1 mA/V<sup>2</sup></span>，為簡化分析忽略厄利效應（即 <span class=\"math\">λ = 0</span>），電源電壓使用 <span class=\"math\"><i>V</i><sub>DD</sub> = 15 V</span>。接著計算當此 MOSFET 更換為另一顆具有相同 <span class=\"math\"><i>k</i>'<sub>n</sub>(<i>W</i>/<i>L</i>)</span> 但臨界電壓為 <span class=\"math\"><i>V</i><sub>t</sub> = 1.5 V</span> 的元件時，電流 <span class=\"math\"><i>I</i><sub>D</sub></span> 的百分比變化量。",
      "zhHint": "採用經典三分法設計準則：將 V_DD 平均分配給 R_D 壓降、V_DS 與 R_S 壓降（各約 V_DD/3）；元件更換時，利用聯立方程式 I_D = (1/2)k_n(V_GS − 1.5)² 與 V_G = V_GS + I_D R_S 求解新電流。",
      "zhGuide": {
        "concept": "單電源 MOSFET 偏壓常採用「三分電源準則」（V_DD/3 跨 R_D、V_DS、R_S）兼顧增益擺幅與穩定度；源極電阻 R_S 透過直流負回授抑制因製程 V_t 飄移所造成的 I_D 變動。",
        "steps": [
          {
            "title": "步驟 1：依三分電源準則決定 R_D 與 R_S",
            "html": "將 <span class=\"math\"><i>V</i><sub>DD</sub> = 15 V</span> 平均分配三等分，使 <span class=\"math\"><i>R</i><sub>D</sub></span> 壓降、<span class=\"math\"><i>V</i><sub>DS</sub></span> 與 <span class=\"math\"><i>R</i><sub>S</sub></span> 壓降各佔 <span class=\"math\">5 V</span>，即令 <span class=\"math\"><i>V</i><sub>D</sub> = +10 V</span> 且 <span class=\"math\"><i>V</i><sub>S</sub> = +5 V</span>。由目標電流 <span class=\"math\"><i>I</i><sub>D</sub> = 0.5 mA</span>：<span class=\"math-block\"><i>R</i><sub>D</sub> = <span class=\"frac\"><span><i>V</i><sub>DD</sub> − <i>V</i><sub>D</sub></span><span><i>I</i><sub>D</sub></span></span> = <span class=\"frac\"><span>15 − 10</span><span>0.5</span></span> = 10 kΩ</span><span class=\"math-block\"><i>R</i><sub>S</sub> = <span class=\"frac\"><span><i>V</i><sub>S</sub></span><span><i>I</i><sub>D</sub></span></span> = <span class=\"frac\"><span>5</span><span>0.5</span></span> = 10 kΩ</span>"
          },
          {
            "title": "步驟 2：求 V_GS 與閘極分壓電阻 R_G1、R_G2（圖 6.51）",
            "html": "由飽和電流公式求過驅動電壓 <span class=\"math\"><i>V</i><sub>OV</sub></span>：<span class=\"math-block\"><i>I</i><sub>D</sub> = <span class=\"frac\"><span>1</span><span>2</span></span><i>k</i>'<sub>n</sub>(<span class=\"frac\"><span><i>W</i></span><span><i>L</i></span></span>)<i>V</i><sub>OV</sub><sup>2</sup> ⇒ 0.5 = <span class=\"frac\"><span>1</span><span>2</span></span> × 1 × <i>V</i><sub>OV</sub><sup>2</sup> ⇒ <i>V</i><sub>OV</sub> = 1 V</span>故 <span class=\"math\"><i>V</i><sub>GS</sub> = <i>V</i><sub>t</sub> + <i>V</i><sub>OV</sub> = 1 + 1 = 2 V</span>，所需閘極偏壓為：<span class=\"math-block\"><i>V</i><sub>G</sub> = <i>V</i><sub>S</sub> + <i>V</i><sub>GS</sub> = 5 + 2 = 7 V</span>由於 <span class=\"math\"><i>I</i><sub>G</sub> = 0</span>，可選用兆歐級分壓電阻（圖 6.51）：<span class=\"math\"><i>R</i><sub>G1</sub> = 8 MΩ</span> 與 <span class=\"math\"><i>R</i><sub>G2</sub> = 7 MΩ</span>（確認 <span class=\"math\"><i>V</i><sub>G</sub> = 15 × <span class=\"frac\"><span>7</span><span>8 + 7</span></span> = 7 V</span>，且汲極允許向上擺幅 <span class=\"math\">+5 V</span> 至 <span class=\"math\"><i>V</i><sub>DD</sub></span>、向下擺幅 <span class=\"math\">4 V</span> 至 <span class=\"math\"><i>V</i><sub>G</sub> − <i>V</i><sub>t</sub> = 6 V</span>）。"
          },
          {
            "title": "步驟 3：計算 V_t 變為 1.5 V 時的 I_D 變化百分比",
            "html": "更換為 <span class=\"math\"><i>V</i><sub>t</sub> = 1.5 V</span> 的電晶體後，電路滿足聯立方程組 (6.138) 與 (6.139)：<span class=\"math-block\"><i>I</i><sub>D</sub> = <span class=\"frac\"><span>1</span><span>2</span></span> × 1 × (<i>V</i><sub>GS</sub> − 1.5)<sup>2</sup>，　7 = <i>V</i><sub>GS</sub> + 10<i>I</i><sub>D</sub></span>聯立求解（取 <span class=\"math\"><i>V</i><sub>GS</sub> &gt; 1.5 V</span> 之合理解），得：<span class=\"math-block\"><i>I</i><sub>D</sub> = 0.455 mA</span>因此電流變化量與百分比為：<span class=\"math-block\">Δ<i>I</i><sub>D</sub> = 0.455 − 0.5 = −0.045 mA，　變化百分比 = <span class=\"frac\"><span>−0.045</span><span>0.5</span></span> × 100% = −9%</span>"
          }
        ],
        "pitfalls": [
          "注意課本圖 6.51 原頁印刷在 R_S 式中分母誤植為 R_S（應為 I_D），計算時仍為 V_S / I_D = 5 / 0.5 = 10 kΩ。",
          "聯立解二次方程式會出現兩個根，務必檢查 V_GS > V_t = 1.5 V（對應 I_D ≤ 0.55 mA），否則另一根不具物理意義。"
        ],
        "finalAnswer": "R_D = 10 kΩ，R_S = 10 kΩ，R_G1 = 8 MΩ，R_G2 = 7 MΩ（V_G = 7 V）；V_t 變為 1.5 V 時 I_D = 0.455 mA，電流變化率為 −9%"
      },
      "displayTitle": "Example 6.11",
      "subtitle": "MOSFET Voltage-Divider Bias Design"
    },
    {
      "id": "ex6.12",
      "kind": "example",
      "number": "6.12",
      "section": "6.4",
      "ready": true,
      "essential": true,
      "design": true,
      "difficulty": 0,
      "devices": [
        "BJT"
      ],
      "topics": [
        "BJT 分壓與射極電阻偏壓設計",
        "有限基極電流補償",
        "戴維寧等效偏壓分析"
      ],
      "keywords": "Example 6.12 BJT classical biasing voltage divider emitter resistor RE base current compensation",
      "enProblem": "We want to design the bias circuit of the amplifier in Fig. 6.54(a) to establish a current <span class=\"math\"><i>I</i><sub>E</sub> = 1 mA</span> using a power supply <span class=\"math\"><i>V</i><sub>CC</sub> = +12 V</span>. The transistor is specified to have a nominal <span class=\"math\">β</span> value of 100.",
      "diagramImages": [],
      "rawProblemImages": [
        {
          "src": "./assets/electronics-ch6/ex6_12_prob.webp",
          "caption": "課本例題 Example 6.12"
        }
      ],
      "problemImages": [
        {
          "src": "./assets/electronics-ch6/ex6_12_prob.webp",
          "caption": "課本例題 Example 6.12"
        }
      ],
      "solutionImages": [
        {
          "src": "./assets/electronics-ch6/ex6_12_sol.webp",
          "caption": "課本例題解答 Example 6.12（第 1 頁）"
        },
        {
          "src": "./assets/electronics-ch6/ex6_12_sol_2.webp",
          "caption": "課本例題解答 Example 6.12（第 2 頁）"
        }
      ],
      "zhTranslation": "我們要設計 Fig. 6.54(a) 所示的 BJT 放大器偏壓電路，利用 <span class=\"math\"><i>V</i><sub>CC</sub> = +12 V</span> 的電源建立 <span class=\"math\"><i>I</i><sub>E</sub> = 1 mA</span> 的射極電流。電晶體的標稱電流增益為 <span class=\"math\">β = 100</span>。",
      "zhHint": "先依三分電源準則（V_B ≈ V_CC/3、I_C R_C ≈ V_CC/3）與分壓電流約為 0.1 I_E（或 I_E）進行初估，再以式 (6.143) 計入非零基極電流的影響並微調 R_E 補償之。",
      "zhGuide": {
        "concept": "BJT 單電源古典偏壓電路除須滿足三分電源擺幅準則外，因基極電流 I_B ≠ 0 會拉低實際射極電流，設計時須使分壓電流遠大於 I_B（即 R_B ≪ (β+1)R_E），或適度減小 R_E 來補償 R_B/(β+1) 項。",
        "steps": [
          {
            "title": "步驟 1：依三分電源準則決定初始 V_B、V_E 與 R_E",
            "html": "分配 <span class=\"math\">1/3 <i>V</i><sub>CC</sub></span> 給 <span class=\"math\"><i>R</i><sub>2</sub></span> 壓降、<span class=\"math\">1/3 <i>V</i><sub>CC</sub></span> 給 <span class=\"math\"><i>R</i><sub>C</sub></span> 壓降，並保留 <span class=\"math\">1/3 <i>V</i><sub>CC</sub></span> 作為集極負擺幅空間：<span class=\"math-block\"><i>V</i><sub>B</sub> = +4 V，　<i>V</i><sub>E</sub> = 4 − <i>V</i><sub>BE</sub> ≈ 3.3 V</span><span class=\"math-block\"><i>R</i><sub>E</sub> = <span class=\"frac\"><span><i>V</i><sub>E</sub></span><span><i>I</i><sub>E</sub></span></span> = <span class=\"frac\"><span>3.3 V</span><span>1 mA</span></span> = 3.3 kΩ</span>"
          },
          {
            "title": "步驟 2：選用分壓電流 0.1 I_E（設計一）並計入基極電流修正",
            "html": "選取分壓器電流為 <span class=\"math\">0.1<i>I</i><sub>E</sub> = 0.1 mA</span>，先忽略基極電流：<span class=\"math-block\"><i>R</i><sub>1</sub> + <i>R</i><sub>2</sub> = <span class=\"frac\"><span>12</span><span>0.1</span></span> = 120 kΩ，　<span class=\"frac\"><span><i>R</i><sub>2</sub></span><span><i>R</i><sub>1</sub> + <i>R</i><sub>2</sub></span></span> <i>V</i><sub>CC</sub> = 4 V ⇒ <i>R</i><sub>2</sub> = 40 kΩ，　<i>R</i><sub>1</sub> = 80 kΩ</span>接著使用含非零基極電流之精確式 (6.143) 驗算：<span class=\"math-block\"><i>I</i><sub>E</sub> = <span class=\"frac\"><span>4 − 0.7</span><span>3.3 kΩ + (80 ∥ 40 kΩ)/101</span></span> = 0.93 mA</span>結果明顯低於目標 <span class=\"math\">1 mA</span>。由分母可知，只要將 <span class=\"math\"><i>R</i><sub>E</sub></span> 從 <span class=\"math\">3.3 kΩ</span> 減去分母第二項的大小（約 <span class=\"math\">0.267 kΩ</span>），即改用 <span class=\"math\"><i>R</i><sub>E</sub> = 3 kΩ</span>，即可得 <span class=\"math\"><i>I</i><sub>E</sub> = 1.01 mA ≈ 1 mA</span>。"
          },
          {
            "title": "步驟 3：替代方案（設計二：分壓電流等於 I_E）與求 R_C",
            "html": "若可接受較高的電源耗流與較低的放大器輸入電阻，可改採分壓器電流等於 <span class=\"math\"><i>I</i><sub>E</sub> = 1 mA</span>，得 <span class=\"math\"><i>R</i><sub>1</sub> = 8 kΩ</span>、<span class=\"math\"><i>R</i><sub>2</sub> = 4 kΩ</span>（設計二）。此時保留原 <span class=\"math\"><i>R</i><sub>E</sub> = 3.3 kΩ</span> 即得：<span class=\"math-block\"><i>I</i><sub>E</sub> = <span class=\"frac\"><span>4 − 0.7</span><span>3.3 + 0.027</span></span> = 0.99 mA ≈ 1 mA</span>無須調整 <span class=\"math\"><i>R</i><sub>E</sub></span>。<br>最後，兩種設計皆取 <span class=\"math\"><i>I</i><sub>C</sub> = α<i>I</i><sub>E</sub> ≈ 0.99 × 1 ≈ 1 mA</span> 與 <span class=\"math\"><i>V</i><sub>C</sub> = 8 V</span>（保留 <span class=\"math\">4 V</span> 跨 <span class=\"math\"><i>R</i><sub>C</sub></span>）：<span class=\"math-block\"><i>R</i><sub>C</sub> = <span class=\"frac\"><span>12 − <i>V</i><sub>C</sub></span><span><i>I</i><sub>C</sub></span></span> = <span class=\"frac\"><span>12 − 8</span><span>1</span></span> = 4 kΩ</span>"
          }
        ],
        "pitfalls": [
          "計算 BJT 分壓偏壓時若直接忽略基極電流（且分壓電流僅取 0.1 I_E），實際 I_E 會偏低約 7%（僅 0.93 mA），必須用戴維寧等效電阻 R_B/(β+1) 修正。",
          "壓低 R_1、R_2 雖可提升偏壓穩定度，但若輸入訊號耦合至基極，會同時降低放大器輸入電阻並增加待機功耗。"
        ],
        "finalAnswer": "設計一（低耗流）：R_1 = 80 kΩ，R_2 = 40 kΩ，R_E = 3 kΩ，R_C = 4 kΩ（I_E = 1.01 mA）；設計二（高穩定度）：R_1 = 8 kΩ，R_2 = 4 kΩ，R_E = 3.3 kΩ，R_C = 4 kΩ（I_E = 0.99 mA）"
      },
      "displayTitle": "Example 6.12",
      "subtitle": "BJT Voltage-Divider Bias Design"
    }
  ],
  "formulaSheet": {
    "tabs": [
      {
        "id": "mos-params",
        "label": "MOSFET 小訊號參數",
        "note": "適用飽和區（Saturation）：v_DS ≥ v_GS − V_t = V_OV，預設 r_o = |V_A| / I_D = 1 / (λ I_D)",
        "cards": [
          {
            "title": "轉導 g_m 三種等價寫法（必背）",
            "rows": [
              [
                "已知 W/L 與 V_OV",
                "g_m = k_n' (W/L) V_OV"
              ],
              [
                "已知 W/L 與 I_D",
                "g_m = √(2 k_n' (W/L) I_D)"
              ],
              [
                "已知 I_D 與 V_OV（最常用於比例與直覺判斷）",
                "g_m = 2 I_D / V_OV"
              ]
            ]
          },
          {
            "title": "小訊號模型關鍵參數",
            "rows": [
              [
                "輸出電阻 r_o",
                "r_o = |V_A| / I_D = 1 / (λ I_D)"
              ],
              [
                "本質增益（Intrinsic Gain）A_0",
                "A_0 = g_m r_o = 2 |V_A| / V_OV"
              ],
              [
                "T 模型源極電阻",
                "1 / g_m（看入 Source 端，Gate 接地時）"
              ],
              [
                "R_in（從 Gate 看入）",
                "∞（低／中頻忽略寄生電容）"
              ]
            ]
          }
        ]
      },
      {
        "id": "bjt-params",
        "label": "BJT 小訊號參數",
        "note": "適用主動區（Active Mode）：室溫下通常取 V_T ≈ 25 mV，α = β / (β + 1)",
        "cards": [
          {
            "title": "Hybrid-π 與 T 模型核心參數",
            "rows": [
              [
                "轉導 g_m",
                "g_m = I_C / V_T（例：I_C = 1 mA → g_m = 40 mA/V）"
              ],
              [
                "基極輸入電阻 r_π",
                "r_π = β / g_m = V_T / I_B"
              ],
              [
                "射極電阻 r_e",
                "r_e = V_T / I_E = α / g_m ≈ 1 / g_m"
              ],
              [
                "換算關係",
                "r_π = (β + 1) r_e ， g_m r_π = β"
              ],
              [
                "輸出電阻 r_o",
                "r_o = |V_A| / I_C"
              ],
              [
                "本質增益 A_0",
                "A_0 = g_m r_o = |V_A| / V_T"
              ]
            ]
          },
          {
            "title": "射極含電阻 R_e 反射法則（Reflection Rule）",
            "rows": [
              [
                "從 Base 端看入總電阻",
                "R_ib = (β + 1)(r_e + R_e) = r_π + (β + 1) R_e"
              ],
              [
                "從 Emitter 端往 Base 看回",
                "R_ie = r_e + R_sig / (β + 1)"
              ]
            ]
          }
        ]
      },
      {
        "id": "mos-configs",
        "label": "MOSFET 四大組態總表 (Table 6.4)",
        "note": "符號約定：R_sig 為訊號源內阻，R_D 為汲極偏壓/負載電阻，R_L 為外接負載；總整體增益 G_v = [R_in / (R_in + R_sig)] · A_vo · [R_L / (R_L + R_o)]。",
        "table": {
          "headers": [
            "組態",
            "R_in",
            "無載增益 A_vo",
            "R_o（不含 R_L）",
            "整體增益 G_v（含 R_sig, R_L）"
          ],
          "rows": [
            [
              "Common-Source (CS)",
              "∞",
              "−g_m (R_D ∥ r_o)",
              "R_D ∥ r_o",
              "−g_m (R_D ∥ R_L ∥ r_o)"
            ],
            [
              "CS + R_s（源極退化，r_o→∞）",
              "∞",
              "−(g_m R_D) / (1 + g_m R_s)",
              "R_D",
              "−[g_m (R_D ∥ R_L)] / (1 + g_m R_s)"
            ],
            [
              "Common-Gate (CG，r_o→∞)",
              "1 / g_m",
              "g_m R_D",
              "R_D",
              "[1 / (1 + g_m R_sig)] · g_m (R_D ∥ R_L)"
            ],
            [
              "Source Follower (CD)",
              "∞",
              "r_o / (r_o + 1/g_m) ≈ 1",
              "(1 / g_m) ∥ r_o",
              "(R_L ∥ r_o) / [(R_L ∥ r_o) + 1/g_m]"
            ]
          ]
        }
      },
      {
        "id": "bjt-configs",
        "label": "BJT 四大組態總表 (Table 6.5)",
        "note": "當有射極退化電阻 R_e 時，可用反射法則或 T 模型快速計算；若考慮 r_o 且有 R_e，輸出電阻約為 R_o ≈ R_C ∥ [r_o (1 + g_m (R_e ∥ r_π))]。",
        "table": {
          "headers": [
            "組態",
            "R_in",
            "無載增益 A_vo",
            "R_o（不含 R_L）",
            "關鍵特性"
          ],
          "rows": [
            [
              "Common-Emitter (CE)",
              "r_π",
              "−g_m (R_C ∥ r_o)",
              "R_C ∥ r_o",
              "高電壓增益、反相、中等 R_in"
            ],
            [
              "CE + R_e（射極退化，r_o→∞）",
              "(β + 1)(r_e + R_e)",
              "−(α R_C) / (r_e + R_e) ≈ −g_m R_C / (1 + g_m R_e)",
              "R_C",
              "R_in 放大 (β+1) 倍、線性度提升"
            ],
            [
              "Common-Base (CB，r_o→∞)",
              "r_e",
              "g_m R_C",
              "R_C",
              "極低 R_in (r_e)、同相高增益、高頻極佳"
            ],
            [
              "Emitter Follower (CC)",
              "(β + 1)(r_e + R_L ∥ r_o)",
              "R_L' / (R_L' + r_e) ≈ 1",
              "r_e + R_sig / (β + 1)",
              "高 R_in、極低 R_o、電壓緩衝器"
            ]
          ]
        }
      },
      {
        "id": "bias-swing",
        "label": "偏壓與輸出擺幅公式",
        "note": "Section 6.1 & 6.4 考前最常考：最大增益、工作點擺幅與不失真條件。",
        "cards": [
          {
            "title": "Section 6.1 基本放大器增益與擺幅",
            "rows": [
              [
                "MOSFET V_DS 飽和邊界 (點 B)",
                "v_DS ≥ v_GS − V_t = V_OV"
              ],
              [
                "MOSFET 基本 CS 電壓增益",
                "A_v = −k_n V_OV R_D = −2(V_DD − V_DS) / V_OV"
              ],
              [
                "MOSFET 最大小訊號輸入條件",
                "v̂_gs ≪ 2 V_OV（小訊號線性近似）"
              ],
              [
                "BJT 基本 CE 電壓增益",
                "A_v = −I_C R_C / V_T = −(V_CC − V_CE) / V_T"
              ],
              [
                "BJT 主動區邊界",
                "V_CE ≥ V_CE,sat ≈ 0.3 V"
              ],
              [
                "BJT 小訊號線性輸入條件",
                "v̂_be ≪ V_T（通常要求 ≤ 5 mV ~ 10 mV）"
              ]
            ]
          },
          {
            "title": "Section 6.4 經典四電阻分壓偏壓設計準則",
            "rows": [
              [
                "BJT 射極穩定度法則",
                "V_E ≈ (1/3) V_CC ， V_CE ≈ (1/3) V_CC ， I_C R_C ≈ (1/3) V_CC"
              ],
              [
                "BJT 基極分壓電流條件",
                "R_B = R_1 ∥ R_2 ≪ (β + 1) R_E（通常取 I_div ≈ 0.1 I_E ~ I_E）"
              ],
              [
                "雙電源固定射極電流偏壓",
                "I_E = (V_EE − V_BE) / (R_E + R_B / (β + 1))"
              ]
            ]
          }
        ]
      }
    ]
  }
};
