/* DTS401TC AI Foundations - Question Bank (auto-verified, edit freely) */
/* Each question is self-contained: stem, 4 options with per-option EN/ZH rationales, */
/* step-by-step EN/ZH derivation, source label and topic tag. No external dependencies. */
window.QUIZ_DATA = {
  "meta": {
    "course": "DTS401TC · Fundamentals of Artificial Intelligence",
    "papers": [
      "2024/25 S1 Final",
      "2025/26 S1 Final",
      "2025/26 S1 Resit"
    ],
    "quizSize": 20,
    "pointsCorrect": 1,
    "pointsWrong": 0
  },
  "diagrams": {
    "g24": "<svg viewBox=\"0 0 460 290\" role=\"img\" aria-label=\"Campus search graph, 2024/25 Final\"><line x1=\"96.6\" y1=\"152.8\" x2=\"133.4\" y2=\"82.2\" class=\"g-edge\"/><text x=\"95.0\" y=\"115.0\" class=\"g-cost\">2</text><line x1=\"168.1\" y1=\"69.7\" x2=\"276.9\" y2=\"115.3\" class=\"g-edge\"/><text x=\"225.0\" y=\"75.0\" class=\"g-cost\">4</text><line x1=\"109.6\" y1=\"179.4\" x2=\"340.4\" y2=\"220.6\" class=\"g-edge\"/><text x=\"225.0\" y=\"188.0\" class=\"g-cost\">6</text><line x1=\"107.0\" y1=\"186.9\" x2=\"193.0\" y2=\"233.1\" class=\"g-edge\"/><text x=\"130.0\" y=\"235.0\" class=\"g-cost\">3</text><line x1=\"239.8\" y1=\"241.7\" x2=\"340.2\" y2=\"228.3\" class=\"g-edge\"/><text x=\"290.0\" y=\"255.0\" class=\"g-cost\">4</text><line x1=\"319.9\" y1=\"109.8\" x2=\"365.1\" y2=\"75.2\" class=\"g-edge\"/><text x=\"350.0\" y=\"75.0\" class=\"g-cost\">2</text><line x1=\"368.0\" y1=\"200.2\" x2=\"382.0\" y2=\"84.8\" class=\"g-edge\"/><text x=\"405.0\" y=\"145.0\" class=\"g-cost\">5</text><circle cx=\"85\" cy=\"175\" r=\"24\" class=\"g-node\"/><text x=\"85\" y=\"171\" class=\"g-label\">S</text><text x=\"85\" y=\"188\" class=\"g-sub\">h=6</text><circle cx=\"145\" cy=\"60\" r=\"24\" class=\"g-node\"/><text x=\"145\" y=\"56\" class=\"g-label\">A</text><text x=\"145\" y=\"73\" class=\"g-sub\">h=2</text><circle cx=\"215\" cy=\"245\" r=\"24\" class=\"g-node\"/><text x=\"215\" y=\"241\" class=\"g-label\">B</text><text x=\"215\" y=\"258\" class=\"g-sub\">h=5</text><circle cx=\"300\" cy=\"125\" r=\"24\" class=\"g-node\"/><text x=\"300\" y=\"121\" class=\"g-label\">C</text><text x=\"300\" y=\"138\" class=\"g-sub\">h=2</text><circle cx=\"365\" cy=\"225\" r=\"24\" class=\"g-node\"/><text x=\"365\" y=\"221\" class=\"g-label\">D</text><text x=\"365\" y=\"238\" class=\"g-sub\">h=1</text><circle cx=\"385\" cy=\"60\" r=\"24\" class=\"g-node\"/><text x=\"385\" y=\"56\" class=\"g-label\">E</text><text x=\"385\" y=\"73\" class=\"g-sub\">h=0</text></svg>",
    "g26": "<svg viewBox=\"0 0 480 290\" role=\"img\" aria-label=\"Campus search graph, 2025/26 Final\"><line x1=\"88.4\" y1=\"143.9\" x2=\"131.6\" y2=\"76.1\" class=\"g-edge\"/><text x=\"90.0\" y=\"105.0\" class=\"g-cost\">2</text><line x1=\"167.9\" y1=\"64.9\" x2=\"272.1\" y2=\"110.1\" class=\"g-edge\"/><text x=\"225.0\" y=\"70.0\" class=\"g-cost\">3</text><line x1=\"99.5\" y1=\"160.0\" x2=\"270.5\" y2=\"125.0\" class=\"g-edge\"/><text x=\"190.0\" y=\"150.0\" class=\"g-cost\">5</text><line x1=\"96.1\" y1=\"178.5\" x2=\"178.9\" y2=\"231.5\" class=\"g-edge\"/><text x=\"110.0\" y=\"230.0\" class=\"g-cost\">3</text><line x1=\"224.8\" y1=\"241.8\" x2=\"330.2\" y2=\"228.2\" class=\"g-edge\"/><text x=\"280.0\" y=\"255.0\" class=\"g-cost\">3</text><line x1=\"307.4\" y1=\"141.7\" x2=\"342.6\" y2=\"203.3\" class=\"g-edge\"/><text x=\"335.0\" y=\"175.0\" class=\"g-cost\">2</text><line x1=\"319.6\" y1=\"115.7\" x2=\"385.4\" y2=\"104.3\" class=\"g-edge\"/><text x=\"360.0\" y=\"85.0\" class=\"g-cost\">3</text><line x1=\"365.1\" y1=\"202.1\" x2=\"399.9\" y2=\"122.9\" class=\"g-edge\"/><text x=\"400.0\" y=\"170.0\" class=\"g-cost\">4</text><circle cx=\"75\" cy=\"165\" r=\"24\" class=\"g-node\"/><text x=\"75\" y=\"161\" class=\"g-label\">S</text><text x=\"75\" y=\"178\" class=\"g-sub\">h=5</text><circle cx=\"145\" cy=\"55\" r=\"24\" class=\"g-node\"/><text x=\"145\" y=\"51\" class=\"g-label\">A</text><text x=\"145\" y=\"68\" class=\"g-sub\">h=3</text><circle cx=\"200\" cy=\"245\" r=\"24\" class=\"g-node\"/><text x=\"200\" y=\"241\" class=\"g-label\">B</text><text x=\"200\" y=\"258\" class=\"g-sub\">h=4</text><circle cx=\"295\" cy=\"120\" r=\"24\" class=\"g-node\"/><text x=\"295\" y=\"116\" class=\"g-label\">C</text><text x=\"295\" y=\"133\" class=\"g-sub\">h=2</text><circle cx=\"355\" cy=\"225\" r=\"24\" class=\"g-node\"/><text x=\"355\" y=\"221\" class=\"g-label\">D</text><text x=\"355\" y=\"238\" class=\"g-sub\">h=1</text><circle cx=\"410\" cy=\"100\" r=\"24\" class=\"g-node\"/><text x=\"410\" y=\"96\" class=\"g-label\">E</text><text x=\"410\" y=\"113\" class=\"g-sub\">h=0</text></svg>",
    "gr26": "<svg viewBox=\"0 0 460 280\" role=\"img\" aria-label=\"Directed graph and adjacency lists\"><line x1=\"255.0\" y1=\"70.0\" x2=\"353.0\" y2=\"70.0\" class=\"g-edge\"/><polygon points=\"353.0,70.0 344.0,75.0 344.0,65.0\" class=\"g-arrow\"/><line x1=\"205.0\" y1=\"70.0\" x2=\"107.0\" y2=\"70.0\" class=\"g-edge\"/><polygon points=\"107.0,70.0 116.0,65.0 116.0,75.0\" class=\"g-arrow\"/><line x1=\"230.0\" y1=\"95.0\" x2=\"230.0\" y2=\"188.0\" class=\"g-edge\"/><polygon points=\"230.0,188.0 225.0,179.0 235.0,179.0\" class=\"g-arrow\"/><line x1=\"255.0\" y1=\"215.0\" x2=\"353.0\" y2=\"215.0\" class=\"g-edge\"/><polygon points=\"353.0,215.0 344.0,220.0 344.0,210.0\" class=\"g-arrow\"/><line x1=\"205.0\" y1=\"215.0\" x2=\"107.0\" y2=\"215.0\" class=\"g-edge\"/><polygon points=\"107.0,215.0 116.0,210.0 116.0,220.0\" class=\"g-arrow\"/><line x1=\"212.0\" y1=\"197.6\" x2=\"99.4\" y2=\"88.8\" class=\"g-edge\"/><polygon points=\"99.4,88.8 109.4,91.4 102.4,98.6\" class=\"g-arrow\"/><line x1=\"80.0\" y1=\"190.0\" x2=\"80.0\" y2=\"97.0\" class=\"g-edge\"/><polygon points=\"80.0,97.0 85.0,106.0 75.0,106.0\" class=\"g-arrow\"/><line x1=\"362.0\" y1=\"197.6\" x2=\"249.4\" y2=\"88.8\" class=\"g-edge\"/><polygon points=\"249.4,88.8 259.4,91.4 252.4,98.6\" class=\"g-arrow\"/><circle cx=\"230\" cy=\"70\" r=\"24\" class=\"g-node\"/><text x=\"230\" y=\"70\" class=\"g-label\">S</text><circle cx=\"380\" cy=\"70\" r=\"24\" class=\"g-node\"/><text x=\"380\" y=\"70\" class=\"g-label\">A</text><circle cx=\"80\" cy=\"215\" r=\"24\" class=\"g-node\"/><text x=\"80\" y=\"215\" class=\"g-label\">B</text><circle cx=\"230\" cy=\"215\" r=\"24\" class=\"g-node\"/><text x=\"230\" y=\"215\" class=\"g-label\">C</text><circle cx=\"80\" cy=\"70\" r=\"24\" class=\"g-node\"/><text x=\"80\" y=\"70\" class=\"g-label\">D</text><circle cx=\"380\" cy=\"215\" r=\"24\" class=\"g-node\"/><text x=\"380\" y=\"215\" class=\"g-label\">E</text></svg>",
    "bn24": "<svg viewBox=\"0 0 560 350\" role=\"img\" aria-label=\"Bayesian network with conditional probability tables\"><line x1=\"168.4\" y1=\"115.3\" x2=\"138.4\" y2=\"175.2\" class=\"g-edge\"/><polygon points=\"138.4,175.2 138.0,163.8 147.8,168.7\" class=\"g-arrow\"/><line x1=\"201.4\" y1=\"106.7\" x2=\"315.3\" y2=\"185.0\" class=\"g-edge\"/><polygon points=\"315.3,185.0 303.9,183.9 310.2,174.8\" class=\"g-arrow\"/><line x1=\"375.2\" y1=\"116.1\" x2=\"351.4\" y2=\"174.2\" class=\"g-edge\"/><polygon points=\"351.4,174.2 350.1,162.9 360.2,167.1\" class=\"g-arrow\"/><circle cx=\"180\" cy=\"92\" r=\"24\" class=\"g-node\"/><text x=\"180\" y=\"92\" class=\"g-label\">A</text><circle cx=\"385\" cy=\"92\" r=\"24\" class=\"g-node\"/><text x=\"385\" y=\"92\" class=\"g-label\">B</text><circle cx=\"125\" cy=\"202\" r=\"24\" class=\"g-node\"/><text x=\"125\" y=\"202\" class=\"g-label\">C</text><circle cx=\"340\" cy=\"202\" r=\"24\" class=\"g-node\"/><text x=\"340\" y=\"202\" class=\"g-label\">D</text><rect x=\"32\" y=\"18\" width=\"170\" height=\"39\" rx=\"8\" class=\"g-box\"/><text x=\"44\" y=\"43\" class=\"g-code\">P(A) = 0.1</text><rect x=\"368\" y=\"18\" width=\"170\" height=\"39\" rx=\"8\" class=\"g-box\"/><text x=\"380\" y=\"43\" class=\"g-code\">P(B) = 0.5</text><rect x=\"24\" y=\"246\" width=\"200\" height=\"60\" rx=\"8\" class=\"g-box\"/><text x=\"36\" y=\"271\" class=\"g-code\">P(C|A) = 0.7</text><text x=\"36\" y=\"292\" class=\"g-code\">P(C|¬A) = 0.2</text><rect x=\"286\" y=\"246\" width=\"252\" height=\"102\" rx=\"8\" class=\"g-box\"/><text x=\"298\" y=\"271\" class=\"g-code\">P(D|A,B) = 0.9</text><text x=\"298\" y=\"292\" class=\"g-code\">P(D|¬A,B) = 0.6</text><text x=\"298\" y=\"313\" class=\"g-code\">P(D|A,¬B) = 0.7</text><text x=\"298\" y=\"334\" class=\"g-code\">P(D|¬A,¬B) = 0.3</text></svg>",
    "bn26": "<svg viewBox=\"0 0 560 350\" role=\"img\" aria-label=\"Bayesian network with conditional probability tables\"><line x1=\"168.4\" y1=\"115.3\" x2=\"138.4\" y2=\"175.2\" class=\"g-edge\"/><polygon points=\"138.4,175.2 138.0,163.8 147.8,168.7\" class=\"g-arrow\"/><line x1=\"201.4\" y1=\"106.7\" x2=\"315.3\" y2=\"185.0\" class=\"g-edge\"/><polygon points=\"315.3,185.0 303.9,183.9 310.2,174.8\" class=\"g-arrow\"/><line x1=\"375.2\" y1=\"116.1\" x2=\"351.4\" y2=\"174.2\" class=\"g-edge\"/><polygon points=\"351.4,174.2 350.1,162.9 360.2,167.1\" class=\"g-arrow\"/><circle cx=\"180\" cy=\"92\" r=\"24\" class=\"g-node\"/><text x=\"180\" y=\"92\" class=\"g-label\">A</text><circle cx=\"385\" cy=\"92\" r=\"24\" class=\"g-node\"/><text x=\"385\" y=\"92\" class=\"g-label\">B</text><circle cx=\"125\" cy=\"202\" r=\"24\" class=\"g-node\"/><text x=\"125\" y=\"202\" class=\"g-label\">D</text><circle cx=\"340\" cy=\"202\" r=\"24\" class=\"g-node\"/><text x=\"340\" y=\"202\" class=\"g-label\">C</text><rect x=\"32\" y=\"18\" width=\"170\" height=\"39\" rx=\"8\" class=\"g-box\"/><text x=\"44\" y=\"43\" class=\"g-code\">P(A) = 0.2</text><rect x=\"368\" y=\"18\" width=\"170\" height=\"39\" rx=\"8\" class=\"g-box\"/><text x=\"380\" y=\"43\" class=\"g-code\">P(B) = 0.6</text><rect x=\"24\" y=\"246\" width=\"200\" height=\"60\" rx=\"8\" class=\"g-box\"/><text x=\"36\" y=\"271\" class=\"g-code\">P(D|A) = 0.7</text><text x=\"36\" y=\"292\" class=\"g-code\">P(D|¬A) = 0.5</text><rect x=\"286\" y=\"246\" width=\"252\" height=\"102\" rx=\"8\" class=\"g-box\"/><text x=\"298\" y=\"271\" class=\"g-code\">P(C|A,B) = 0.2</text><text x=\"298\" y=\"292\" class=\"g-code\">P(C|¬A,B) = 0.4</text><text x=\"298\" y=\"313\" class=\"g-code\">P(C|A,¬B) = 0.5</text><text x=\"298\" y=\"334\" class=\"g-code\">P(C|¬A,¬B) = 0.5</text></svg>",
    "bnr": "<svg viewBox=\"0 0 520 300\" role=\"img\" aria-label=\"Bayesian network with conditional probability tables\"><line x1=\"239.9\" y1=\"102.4\" x2=\"158.2\" y2=\"169.0\" class=\"g-edge\"/><polygon points=\"158.2,169.0 162.5,158.4 169.5,167.0\" class=\"g-arrow\"/><line x1=\"280.1\" y1=\"102.4\" x2=\"361.8\" y2=\"169.0\" class=\"g-edge\"/><polygon points=\"361.8,169.0 350.5,167.0 357.5,158.4\" class=\"g-arrow\"/><circle cx=\"260\" cy=\"86\" r=\"24\" class=\"g-node\"/><text x=\"260\" y=\"86\" class=\"g-label\">A</text><circle cx=\"135\" cy=\"188\" r=\"24\" class=\"g-node\"/><text x=\"135\" y=\"188\" class=\"g-label\">C</text><circle cx=\"385\" cy=\"188\" r=\"24\" class=\"g-node\"/><text x=\"385\" y=\"188\" class=\"g-label\">B</text><rect x=\"175\" y=\"14\" width=\"170\" height=\"39\" rx=\"8\" class=\"g-box\"/><text x=\"187\" y=\"39\" class=\"g-code\">P(A) = 0.2</text><rect x=\"30\" y=\"232\" width=\"200\" height=\"60\" rx=\"8\" class=\"g-box\"/><text x=\"42\" y=\"257\" class=\"g-code\">P(C|A) = 0.5</text><text x=\"42\" y=\"278\" class=\"g-code\">P(C|¬A) = 0.2</text><rect x=\"290\" y=\"232\" width=\"200\" height=\"60\" rx=\"8\" class=\"g-box\"/><text x=\"302\" y=\"257\" class=\"g-code\">P(B|A) = 0.3</text><text x=\"302\" y=\"278\" class=\"g-code\">P(B|¬A) = 0.2</text></svg>",
    "cnn24": "<svg viewBox=\"0 0 360 406\" role=\"img\" aria-label=\"CNN input matrix and 3 by 3 kernel\"><text x=\"24\" y=\"24\" class=\"g-formula\">S(i,j) = ΣΣ I[i+m−1, j+n−1] · K[m,n]</text><text x=\"38\" y=\"54\" class=\"g-code\">Input I  (5×5)</text><path d=\"M 32 66 H 24 V 236 H 32\" class=\"g-bracket\"/><path d=\"M 214 66 H 222 V 236 H 214\" class=\"g-bracket\"/><text x=\"55.0\" y=\"89.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"89.0\" y=\"89.1\" text-anchor=\"middle\" class=\"g-mat\">2</text><text x=\"123.0\" y=\"89.1\" text-anchor=\"middle\" class=\"g-mat\">3</text><text x=\"157.0\" y=\"89.1\" text-anchor=\"middle\" class=\"g-mat\">0</text><text x=\"191.0\" y=\"89.1\" text-anchor=\"middle\" class=\"g-mat\">-1</text><text x=\"55.0\" y=\"123.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"89.0\" y=\"123.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"123.0\" y=\"123.1\" text-anchor=\"middle\" class=\"g-mat\">2</text><text x=\"157.0\" y=\"123.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"191.0\" y=\"123.1\" text-anchor=\"middle\" class=\"g-mat\">0</text><text x=\"55.0\" y=\"157.1\" text-anchor=\"middle\" class=\"g-mat\">2</text><text x=\"89.0\" y=\"157.1\" text-anchor=\"middle\" class=\"g-mat\">2</text><text x=\"123.0\" y=\"157.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"157.0\" y=\"157.1\" text-anchor=\"middle\" class=\"g-mat\">-2</text><text x=\"191.0\" y=\"157.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"55.0\" y=\"191.1\" text-anchor=\"middle\" class=\"g-mat\">3</text><text x=\"89.0\" y=\"191.1\" text-anchor=\"middle\" class=\"g-mat\">-1</text><text x=\"123.0\" y=\"191.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"157.0\" y=\"191.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"191.0\" y=\"191.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"55.0\" y=\"225.1\" text-anchor=\"middle\" class=\"g-mat\">0</text><text x=\"89.0\" y=\"225.1\" text-anchor=\"middle\" class=\"g-mat\">2</text><text x=\"123.0\" y=\"225.1\" text-anchor=\"middle\" class=\"g-mat\">2</text><text x=\"157.0\" y=\"225.1\" text-anchor=\"middle\" class=\"g-mat\">2</text><text x=\"191.0\" y=\"225.1\" text-anchor=\"middle\" class=\"g-mat\">2</text><text x=\"38\" y=\"268\" class=\"g-code\">Kernel K  (3×3)</text><path d=\"M 32 280 H 24 V 382 H 32\" class=\"g-bracket\"/><path d=\"M 146 280 H 154 V 382 H 146\" class=\"g-bracket\"/><text x=\"55.0\" y=\"303.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"89.0\" y=\"303.1\" text-anchor=\"middle\" class=\"g-mat\">0</text><text x=\"123.0\" y=\"303.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"55.0\" y=\"337.1\" text-anchor=\"middle\" class=\"g-mat\">-1</text><text x=\"89.0\" y=\"337.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"123.0\" y=\"337.1\" text-anchor=\"middle\" class=\"g-mat\">2</text><text x=\"55.0\" y=\"371.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"89.0\" y=\"371.1\" text-anchor=\"middle\" class=\"g-mat\">2</text><text x=\"123.0\" y=\"371.1\" text-anchor=\"middle\" class=\"g-mat\">1</text></svg>",
    "cnn26": "<svg viewBox=\"0 0 360 406\" role=\"img\" aria-label=\"CNN input matrix and 3 by 3 kernel\"><text x=\"24\" y=\"24\" class=\"g-formula\">S(i,j) = ΣΣ I[i+m−1, j+n−1] · K[m,n]</text><text x=\"38\" y=\"54\" class=\"g-code\">Input I  (5×5)</text><path d=\"M 32 66 H 24 V 236 H 32\" class=\"g-bracket\"/><path d=\"M 214 66 H 222 V 236 H 214\" class=\"g-bracket\"/><text x=\"55.0\" y=\"89.1\" text-anchor=\"middle\" class=\"g-mat\">-1</text><text x=\"89.0\" y=\"89.1\" text-anchor=\"middle\" class=\"g-mat\">0</text><text x=\"123.0\" y=\"89.1\" text-anchor=\"middle\" class=\"g-mat\">3</text><text x=\"157.0\" y=\"89.1\" text-anchor=\"middle\" class=\"g-mat\">0</text><text x=\"191.0\" y=\"89.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"55.0\" y=\"123.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"89.0\" y=\"123.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"123.0\" y=\"123.1\" text-anchor=\"middle\" class=\"g-mat\">2</text><text x=\"157.0\" y=\"123.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"191.0\" y=\"123.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"55.0\" y=\"157.1\" text-anchor=\"middle\" class=\"g-mat\">3</text><text x=\"89.0\" y=\"157.1\" text-anchor=\"middle\" class=\"g-mat\">2</text><text x=\"123.0\" y=\"157.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"157.0\" y=\"157.1\" text-anchor=\"middle\" class=\"g-mat\">-3</text><text x=\"191.0\" y=\"157.1\" text-anchor=\"middle\" class=\"g-mat\">3</text><text x=\"55.0\" y=\"191.1\" text-anchor=\"middle\" class=\"g-mat\">4</text><text x=\"89.0\" y=\"191.1\" text-anchor=\"middle\" class=\"g-mat\">-3</text><text x=\"123.0\" y=\"191.1\" text-anchor=\"middle\" class=\"g-mat\">-1</text><text x=\"157.0\" y=\"191.1\" text-anchor=\"middle\" class=\"g-mat\">2</text><text x=\"191.0\" y=\"191.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"55.0\" y=\"225.1\" text-anchor=\"middle\" class=\"g-mat\">0</text><text x=\"89.0\" y=\"225.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"123.0\" y=\"225.1\" text-anchor=\"middle\" class=\"g-mat\">2</text><text x=\"157.0\" y=\"225.1\" text-anchor=\"middle\" class=\"g-mat\">-2</text><text x=\"191.0\" y=\"225.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"38\" y=\"268\" class=\"g-code\">Kernel K  (3×3)</text><path d=\"M 32 280 H 24 V 382 H 32\" class=\"g-bracket\"/><path d=\"M 146 280 H 154 V 382 H 146\" class=\"g-bracket\"/><text x=\"55.0\" y=\"303.1\" text-anchor=\"middle\" class=\"g-mat\">2</text><text x=\"89.0\" y=\"303.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"123.0\" y=\"303.1\" text-anchor=\"middle\" class=\"g-mat\">0</text><text x=\"55.0\" y=\"337.1\" text-anchor=\"middle\" class=\"g-mat\">-1</text><text x=\"89.0\" y=\"337.1\" text-anchor=\"middle\" class=\"g-mat\">2</text><text x=\"123.0\" y=\"337.1\" text-anchor=\"middle\" class=\"g-mat\">3</text><text x=\"55.0\" y=\"371.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"89.0\" y=\"371.1\" text-anchor=\"middle\" class=\"g-mat\">-1</text><text x=\"123.0\" y=\"371.1\" text-anchor=\"middle\" class=\"g-mat\">2</text></svg>",
    "cnnr": "<svg viewBox=\"0 0 360 406\" role=\"img\" aria-label=\"CNN input matrix and 3 by 3 kernel\"><text x=\"24\" y=\"24\" class=\"g-formula\">S(i,j) = ΣΣ I[i+m−1, j+n−1] · K[m,n]</text><text x=\"38\" y=\"54\" class=\"g-code\">Input I  (5×5)</text><path d=\"M 32 66 H 24 V 236 H 32\" class=\"g-bracket\"/><path d=\"M 214 66 H 222 V 236 H 214\" class=\"g-bracket\"/><text x=\"55.0\" y=\"89.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"89.0\" y=\"89.1\" text-anchor=\"middle\" class=\"g-mat\">2</text><text x=\"123.0\" y=\"89.1\" text-anchor=\"middle\" class=\"g-mat\">3</text><text x=\"157.0\" y=\"89.1\" text-anchor=\"middle\" class=\"g-mat\">0</text><text x=\"191.0\" y=\"89.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"55.0\" y=\"123.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"89.0\" y=\"123.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"123.0\" y=\"123.1\" text-anchor=\"middle\" class=\"g-mat\">2</text><text x=\"157.0\" y=\"123.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"191.0\" y=\"123.1\" text-anchor=\"middle\" class=\"g-mat\">0</text><text x=\"55.0\" y=\"157.1\" text-anchor=\"middle\" class=\"g-mat\">2</text><text x=\"89.0\" y=\"157.1\" text-anchor=\"middle\" class=\"g-mat\">2</text><text x=\"123.0\" y=\"157.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"157.0\" y=\"157.1\" text-anchor=\"middle\" class=\"g-mat\">-2</text><text x=\"191.0\" y=\"157.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"55.0\" y=\"191.1\" text-anchor=\"middle\" class=\"g-mat\">3</text><text x=\"89.0\" y=\"191.1\" text-anchor=\"middle\" class=\"g-mat\">-1</text><text x=\"123.0\" y=\"191.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"157.0\" y=\"191.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"191.0\" y=\"191.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"55.0\" y=\"225.1\" text-anchor=\"middle\" class=\"g-mat\">0</text><text x=\"89.0\" y=\"225.1\" text-anchor=\"middle\" class=\"g-mat\">2</text><text x=\"123.0\" y=\"225.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"157.0\" y=\"225.1\" text-anchor=\"middle\" class=\"g-mat\">2</text><text x=\"191.0\" y=\"225.1\" text-anchor=\"middle\" class=\"g-mat\">0</text><text x=\"38\" y=\"268\" class=\"g-code\">Kernel K  (3×3)</text><path d=\"M 32 280 H 24 V 382 H 32\" class=\"g-bracket\"/><path d=\"M 146 280 H 154 V 382 H 146\" class=\"g-bracket\"/><text x=\"55.0\" y=\"303.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"89.0\" y=\"303.1\" text-anchor=\"middle\" class=\"g-mat\">0</text><text x=\"123.0\" y=\"303.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"55.0\" y=\"337.1\" text-anchor=\"middle\" class=\"g-mat\">-1</text><text x=\"89.0\" y=\"337.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"123.0\" y=\"337.1\" text-anchor=\"middle\" class=\"g-mat\">3</text><text x=\"55.0\" y=\"371.1\" text-anchor=\"middle\" class=\"g-mat\">1</text><text x=\"89.0\" y=\"371.1\" text-anchor=\"middle\" class=\"g-mat\">2</text><text x=\"123.0\" y=\"371.1\" text-anchor=\"middle\" class=\"g-mat\">0</text></svg>",
    "grad24": "<svg viewBox=\"0 0 450 150\" role=\"img\" aria-label=\"Computation graph\"><text x=\"225.0\" y=\"22\" text-anchor=\"middle\" class=\"g-sub\">2024/25 Final Q4 — right-hand chain, dL/dout = 1.00</text><line x1=\"16\" y1=\"88\" x2=\"54\" y2=\"88\" class=\"g-edge\"/><text x=\"35.0\" y=\"68.0\" text-anchor=\"middle\" class=\"g-cost\">−3.00</text><line x1=\"106\" y1=\"88\" x2=\"159\" y2=\"88\" class=\"g-edge\"/><text x=\"132.5\" y=\"68.0\" text-anchor=\"middle\" class=\"g-cost\">0.05</text><line x1=\"211\" y1=\"88\" x2=\"264\" y2=\"88\" class=\"g-edge\"/><text x=\"237.5\" y=\"68.0\" text-anchor=\"middle\" class=\"g-cost\">1.05</text><line x1=\"316\" y1=\"88\" x2=\"369\" y2=\"88\" class=\"g-edge\"/><text x=\"342.5\" y=\"68.0\" text-anchor=\"middle\" class=\"g-cost\">0.95</text><line x1=\"225\" y1=\"32\" x2=\"185\" y2=\"59\" class=\"g-edge\"/><text x=\"205.0\" y=\"33.5\" text-anchor=\"middle\" class=\"g-cost\">+1.00</text><circle cx=\"80\" cy=\"88\" r=\"26\" class=\"g-node\"/><text x=\"80\" y=\"93\" text-anchor=\"middle\" class=\"g-label\">exp</text><circle cx=\"185\" cy=\"88\" r=\"26\" class=\"g-node\"/><text x=\"185\" y=\"93\" text-anchor=\"middle\" class=\"g-label\">+</text><circle cx=\"290\" cy=\"88\" r=\"26\" class=\"g-node\"/><text x=\"290\" y=\"93\" text-anchor=\"middle\" class=\"g-label\">1/x</text><circle cx=\"395\" cy=\"88\" r=\"26\" class=\"g-node\"/><text x=\"395\" y=\"93\" text-anchor=\"middle\" class=\"g-label\">out</text></svg>",
    "grad26": "<svg viewBox=\"0 0 785 150\" role=\"img\" aria-label=\"Computation graph\"><text x=\"392.5\" y=\"22\" text-anchor=\"middle\" class=\"g-sub\">2025/26 Final Q4 — forward values, dL/dout = 1.00</text><line x1=\"8\" y1=\"92\" x2=\"36\" y2=\"92\" class=\"g-edge\"/><text x=\"22.0\" y=\"72.0\" text-anchor=\"middle\" class=\"g-cost\">2.00</text><line x1=\"84\" y1=\"92\" x2=\"131\" y2=\"92\" class=\"g-edge\"/><text x=\"107.5\" y=\"72.0\" text-anchor=\"middle\" class=\"g-cost\">5.00</text><line x1=\"179\" y1=\"92\" x2=\"226\" y2=\"92\" class=\"g-edge\"/><text x=\"202.5\" y=\"72.0\" text-anchor=\"middle\" class=\"g-cost\">2.00</text><line x1=\"274\" y1=\"92\" x2=\"321\" y2=\"92\" class=\"g-edge\"/><text x=\"297.5\" y=\"72.0\" text-anchor=\"middle\" class=\"g-cost\">2.00</text><line x1=\"369\" y1=\"92\" x2=\"416\" y2=\"92\" class=\"g-edge\"/><text x=\"392.5\" y=\"72.0\" text-anchor=\"middle\" class=\"g-cost\">−2.00</text><line x1=\"464\" y1=\"92\" x2=\"511\" y2=\"92\" class=\"g-edge\"/><text x=\"487.5\" y=\"72.0\" text-anchor=\"middle\" class=\"g-cost\">0.14</text><line x1=\"559\" y1=\"92\" x2=\"606\" y2=\"92\" class=\"g-edge\"/><text x=\"582.5\" y=\"72.0\" text-anchor=\"middle\" class=\"g-cost\">−1.86</text><line x1=\"654\" y1=\"92\" x2=\"701\" y2=\"92\" class=\"g-edge\"/><text x=\"677.5\" y=\"72.0\" text-anchor=\"middle\" class=\"g-cost\">0.54</text><circle cx=\"60\" cy=\"92\" r=\"22\" class=\"g-node\"/><text x=\"60\" y=\"97\" text-anchor=\"middle\" class=\"g-label\">×</text><circle cx=\"155\" cy=\"92\" r=\"22\" class=\"g-node\"/><text x=\"155\" y=\"97\" text-anchor=\"middle\" class=\"g-label\">+</text><circle cx=\"250\" cy=\"92\" r=\"22\" class=\"g-node\"/><text x=\"250\" y=\"97\" text-anchor=\"middle\" class=\"g-label\">ReLU</text><circle cx=\"345\" cy=\"92\" r=\"22\" class=\"g-node\"/><text x=\"345\" y=\"97\" text-anchor=\"middle\" class=\"g-label\">×</text><circle cx=\"440\" cy=\"92\" r=\"22\" class=\"g-node\"/><text x=\"440\" y=\"97\" text-anchor=\"middle\" class=\"g-label\">exp</text><circle cx=\"535\" cy=\"92\" r=\"22\" class=\"g-node\"/><text x=\"535\" y=\"97\" text-anchor=\"middle\" class=\"g-label\">+</text><circle cx=\"630\" cy=\"92\" r=\"22\" class=\"g-node\"/><text x=\"630\" y=\"97\" text-anchor=\"middle\" class=\"g-label\">1/x</text><circle cx=\"725\" cy=\"92\" r=\"22\" class=\"g-node\"/><text x=\"725\" y=\"97\" text-anchor=\"middle\" class=\"g-label\">out</text></svg>",
    "gradr": "<svg viewBox=\"0 0 690 150\" role=\"img\" aria-label=\"Computation graph\"><text x=\"345.0\" y=\"22\" text-anchor=\"middle\" class=\"g-sub\">2025/26 Resit Q5 — forward values, dL/dout = 1.00</text><line x1=\"8\" y1=\"92\" x2=\"36\" y2=\"92\" class=\"g-edge\"/><text x=\"22.0\" y=\"72.0\" text-anchor=\"middle\" class=\"g-cost\">1.00</text><line x1=\"84\" y1=\"92\" x2=\"131\" y2=\"92\" class=\"g-edge\"/><text x=\"107.5\" y=\"72.0\" text-anchor=\"middle\" class=\"g-cost\">−2.00</text><line x1=\"179\" y1=\"92\" x2=\"226\" y2=\"92\" class=\"g-edge\"/><text x=\"202.5\" y=\"72.0\" text-anchor=\"middle\" class=\"g-cost\">1.00</text><line x1=\"274\" y1=\"92\" x2=\"321\" y2=\"92\" class=\"g-edge\"/><text x=\"297.5\" y=\"72.0\" text-anchor=\"middle\" class=\"g-cost\">1.00</text><line x1=\"369\" y1=\"92\" x2=\"416\" y2=\"92\" class=\"g-edge\"/><text x=\"392.5\" y=\"72.0\" text-anchor=\"middle\" class=\"g-cost\">−1.00</text><line x1=\"464\" y1=\"92\" x2=\"511\" y2=\"92\" class=\"g-edge\"/><text x=\"487.5\" y=\"72.0\" text-anchor=\"middle\" class=\"g-cost\">1.00</text><line x1=\"559\" y1=\"92\" x2=\"606\" y2=\"92\" class=\"g-edge\"/><text x=\"582.5\" y=\"72.0\" text-anchor=\"middle\" class=\"g-cost\">2.72</text><circle cx=\"60\" cy=\"92\" r=\"22\" class=\"g-node\"/><text x=\"60\" y=\"97\" text-anchor=\"middle\" class=\"g-label\">×</text><circle cx=\"155\" cy=\"92\" r=\"22\" class=\"g-node\"/><text x=\"155\" y=\"97\" text-anchor=\"middle\" class=\"g-label\">+</text><circle cx=\"250\" cy=\"92\" r=\"22\" class=\"g-node\"/><text x=\"250\" y=\"97\" text-anchor=\"middle\" class=\"g-label\">ReLU</text><circle cx=\"345\" cy=\"92\" r=\"22\" class=\"g-node\"/><text x=\"345\" y=\"97\" text-anchor=\"middle\" class=\"g-label\">+</text><circle cx=\"440\" cy=\"92\" r=\"22\" class=\"g-node\"/><text x=\"440\" y=\"97\" text-anchor=\"middle\" class=\"g-label\">×</text><circle cx=\"535\" cy=\"92\" r=\"22\" class=\"g-node\"/><text x=\"535\" y=\"97\" text-anchor=\"middle\" class=\"g-label\">exp</text><circle cx=\"630\" cy=\"92\" r=\"22\" class=\"g-node\"/><text x=\"630\" y=\"97\" text-anchor=\"middle\" class=\"g-label\">out</text></svg>"
  },
  "questions": [
    {
      "id": "g24-dfs-order",
      "source": "2024/25 Final · Q1(1)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "Using the graph shown and the rule that ties are broken alphabetically, what is the expansion order of depth-first search (DFS)? (Graph search expands each state at most once.)",
      "code": null,
      "diagram": "g24",
      "options": [
        {
          "text": "S, A, C, E",
          "correct": true,
          "why": {
            "en": "From S, A is first alphabetically; A leads to C; C then reaches E before D because E is generated from C and the goal is expanded next.",
            "zh": "从 S 出发先按字母序选 A，A 到 C，C 生成 E；按递归深度优先在 E 处到达目标，因此顺序为 S, A, C, E。"
          }
        },
        {
          "text": "S, A, B, D, E",
          "correct": false,
          "why": {
            "en": "This follows a breadth-first / alphabetical-frontier order rather than diving deepest first; A is expanded but then B is taken before A's child C.",
            "zh": "这个顺序先横向扩展 A、B、D，属于广度优先而非深度优先；深度优先应先沿 A 深入。"
          }
        },
        {
          "text": "S, A, C, D, B, E",
          "correct": false,
          "why": {
            "en": "This keeps expanding after reaching the goal E; graph search stops once the goal is expanded.",
            "zh": "到达目标 E 后仍继续展开其余节点；图搜索在目标展开时即停止。"
          }
        },
        {
          "text": "S, B, D, E",
          "correct": false,
          "why": {
            "en": "This skips A and C completely, ignoring the alphabetical tie-break at S where A < B < D.",
            "zh": "完全跳过了 A 和 C；在 S 处按字母序 A < B < D，应先选 A。"
          }
        }
      ],
      "steps": {
        "en": [
          "1. Expand S (frontier: A, B, D) → pick A (alphabetically first).",
          "2. Expand A → C is the only unvisited neighbour.",
          "3. Expand C → E (goal) is reached; stop.",
          "4. Expansion order: S, A, C, E."
        ],
        "zh": [
          "1. 展开 S（前沿 A、B、D）→ 按字母序选 A。",
          "2. 展开 A → 唯一未访问邻居为 C。",
          "3. 展开 C → 到达目标 E，停止。",
          "4. 展开顺序：S, A, C, E。"
        ]
      },
      "key": {
        "en": "depth-first search (DFS): S, A, C, E",
        "zh": "depth-first search (DFS) 的展开顺序：S, A, C, E"
      },
      "paper": "2024/25 Final",
      "stratum": "dfs",
      "level": "challenge"
    },
    {
      "id": "g24-dfs-path",
      "source": "2024/25 Final · Q1(1)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "Using the graph shown and alphabetical tie-breaking, which path does depth-first search (DFS) return?",
      "code": null,
      "diagram": "g24",
      "options": [
        {
          "text": "S → A → C → E",
          "correct": true,
          "why": {
            "en": "Parent pointers follow S→A, A→C, C→E, so the returned path is S → A → C → E.",
            "zh": "父节点链为 S→A、A→C、C→E，因此返回路径是 S → A → C → E。"
          }
        },
        {
          "text": "S → D → E",
          "correct": false,
          "why": {
            "en": "That is the greedy / shallowest path via D, not the DFS parent chain. Correct basis: Returned path: S → A → C → E (total cost 2 + 4 + 2 = 8).",
            "zh": "这是经 D 的最短/贪婪路径，不是 DFS 的父节点回溯路径。正确依据：返回路径 S → A → C → E（总代价 2 + 4 + 2 = 8）。"
          }
        },
        {
          "text": "S → B → D → E",
          "correct": false,
          "why": {
            "en": "That starts with B, which is never selected at S under alphabetical tie-breaking.",
            "zh": "以 B 开头；在 S 处按字母序先选 A，不会先走 B。"
          }
        },
        {
          "text": "S → A → C → D → E",
          "correct": false,
          "why": {
            "en": "That goes to D after C, which would happen only if the search did not stop at the goal E.",
            "zh": "经过 C 后又去了 D；到达目标 E 后搜索就停止了。"
          }
        }
      ],
      "steps": {
        "en": [
          "DFS expansion: S, A, C, E. Backtrack parents: E ← C ← A ← S.",
          "Returned path: S → A → C → E (total cost 2 + 4 + 2 = 8)."
        ],
        "zh": [
          "DFS 展开顺序为 S, A, C, E。沿父指针回溯：E ← C ← A ← S。",
          "返回路径 S → A → C → E（总代价 2 + 4 + 2 = 8）。"
        ]
      },
      "key": {
        "en": "depth-first search (DFS) path: S → A → C → E",
        "zh": "depth-first search (DFS) 返回路径：S → A → C → E"
      },
      "paper": "2024/25 Final",
      "stratum": "dfs",
      "level": "exam"
    },
    {
      "id": "g24-bfs-order",
      "source": "2024/25 Final · Q1(2)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "Using the graph shown and the rule that ties are broken alphabetically, what is the expansion order of breadth-first search (BFS)? (Graph search expands each state at most once.)",
      "code": null,
      "diagram": "g24",
      "options": [
        {
          "text": "S, A, B, D, C, E",
          "correct": true,
          "why": {
            "en": "BFS expands level by level with a FIFO queue: S, then its children A, B, D, then C (from A), then E (from D).",
            "zh": "BFS 用先进先出队列按层展开：S，再 S 的子节点 A、B、D，然后 C（来自 A），最后 E（来自 D）。"
          }
        },
        {
          "text": "S, A, C, E",
          "correct": false,
          "why": {
            "en": "That is the DFS order, diving down A → C → E before expanding B and D. Correct basis: Expand E (goal). Order: S, A, B, D, C, E.",
            "zh": "这是 DFS 顺序，先沿 A → C → E 深入，没有按层展开。正确依据：展开 E（目标）。顺序：S, A, B, D, C, E。"
          }
        },
        {
          "text": "S, A, B, C, D, E",
          "correct": false,
          "why": {
            "en": "That inserts C right after B, but C is discovered when A is expanded, so it joins the queue after D (which was already queued at S).",
            "zh": "C 在展开 A 时才入队，因此排在已经在 S 处入队的 D 之后，而不是紧接 B。"
          }
        },
        {
          "text": "S, D, E",
          "correct": false,
          "why": {
            "en": "That skips most nodes; BFS must expand all nodes at depth 1 before reaching E at depth 2.",
            "zh": "跳过了多数节点；E 在深度 2，BFS 必须先展开深度 1 的全部节点。"
          }
        }
      ],
      "steps": {
        "en": [
          "1. Expand S → enqueue A, B, D (alphabetical). Queue: [A, B, D].",
          "2. Expand A → enqueue C. Queue: [B, D, C].",
          "3. Expand B → D already known. Queue: [D, C].",
          "4. Expand D → enqueue E (cost 6+5=11). Queue: [C, E].",
          "5. Expand C → E already in frontier; first path to E came from D.",
          "6. Expand E (goal). Order: S, A, B, D, C, E."
        ],
        "zh": [
          "1. 展开 S → A、B、D 依次入队，队列 [A, B, D]。",
          "2. 展开 A → C 入队，队列 [B, D, C]。",
          "3. 展开 B → D 已在队列/已访问。",
          "4. 展开 D → E 入队（代价值 6+5=11），队列 [C, E]。",
          "5. 展开 C → E 已在队列中，E 的第一个父节点是 D。",
          "6. 展开 E（目标）。顺序：S, A, B, D, C, E。"
        ]
      },
      "key": {
        "en": "breadth-first search (BFS): S, A, B, D, C, E",
        "zh": "breadth-first search (BFS) 的展开顺序：S, A, B, D, C, E"
      },
      "paper": "2024/25 Final",
      "stratum": "bfs",
      "level": "challenge"
    },
    {
      "id": "g24-bfs-path",
      "source": "2024/25 Final · Q1(2)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "Using the graph shown and alphabetical tie-breaking, which path does breadth-first search (BFS) return?",
      "code": null,
      "diagram": "g24",
      "options": [
        {
          "text": "S → D → E",
          "correct": true,
          "why": {
            "en": "E is first discovered when D is expanded, so E's parent is D and D's parent is S: S → D → E.",
            "zh": "E 在展开 D 时被首次发现，因此 E 的父节点是 D、D 的父节点是 S，路径为 S → D → E。"
          }
        },
        {
          "text": "S → A → C → E",
          "correct": false,
          "why": {
            "en": "That is the DFS / cheapest path (cost 8); BFS is not cost-optimal and keeps the first-discovered parent chain.",
            "zh": "这是 DFS / 最低代价路径（代价 8）；BFS 不保证代价最优，它保留首次发现时的父指针。"
          }
        },
        {
          "text": "S → B → D → E",
          "correct": false,
          "why": {
            "en": "B is expanded before D, but B cannot reach E directly; B only reaches D, which is already in the queue with parent S.",
            "zh": "B 虽在 D 之前展开，但 B 只能到 D，而 D 的父节点已确定为 S，不会被改写。"
          }
        },
        {
          "text": "S → A → B → D → E",
          "correct": false,
          "why": {
            "en": "A and B are not on the parent chain of E; this sequence is not even a valid path in the graph.",
            "zh": "A、B 不在 E 的父链上，且这条序列也不是图中的合法路径。"
          }
        }
      ],
      "steps": {
        "en": [
          "BFS order: S, A, B, D, C, E. The first time E is generated is from D (parent[E] = D, parent[D] = S).",
          "Returned path: S → D → E (2 edges, cost 6 + 5 = 11). BFS minimises the number of edges, not edge cost."
        ],
        "zh": [
          "BFS 顺序为 S, A, B, D, C, E。E 首次由 D 生成（parent[E]=D，parent[D]=S）。",
          "返回路径 S → D → E（2 条边，代价 6+5=11）。BFS 最小化边数，不最小化边权之和。"
        ]
      },
      "key": {
        "en": "breadth-first search (BFS) path: S → D → E",
        "zh": "breadth-first search (BFS) 返回路径：S → D → E"
      },
      "paper": "2024/25 Final",
      "stratum": "bfs",
      "level": "exam"
    },
    {
      "id": "g24-greedy-order",
      "source": "2024/25 Final · Q1(3)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "Using the graph shown and the rule that ties are broken alphabetically, what is the expansion order of greedy best-first search? (Graph search expands each state at most once.)",
      "code": null,
      "diagram": "g24",
      "options": [
        {
          "text": "S, D, E",
          "correct": true,
          "why": {
            "en": "Greedy uses h only: from S, D has the lowest h (h(D)=1 < h(A)=2 < h(B)=5); from D, E has h(E)=0 and is expanded immediately.",
            "zh": "贪婪搜索只看 h：从 S 出发 h(D)=1 最小（小于 h(A)=2、h(B)=5）；从 D 出发 E 的 h(E)=0，立即展开 E。"
          }
        },
        {
          "text": "S, A, C, E",
          "correct": false,
          "why": {
            "en": "That is DFS: it expands A (h=2) before D (h=1), ignoring the smaller heuristic value.",
            "zh": "这是 DFS：展开了 h=2 的 A 而跳过 h=1 的 D，没有按最小 h 选择。"
          }
        },
        {
          "text": "S, A, D, E",
          "correct": false,
          "why": {
            "en": "That expands A before D, but h(A)=2 > h(D)=1, so D must win.",
            "zh": "先展开 A 不对，因为 h(A)=2 > h(D)=1，应选 D。"
          }
        },
        {
          "text": "S, B, D, E",
          "correct": false,
          "why": {
            "en": "That expands B (h=5), the worst heuristic value at S.",
            "zh": "先展开 B 更不对，h(B)=5 是 S 的三个后继中最大的。"
          }
        }
      ],
      "steps": {
        "en": [
          "1. Expand S; frontier h-values: A=2, B=5, D=1 → smallest is D.",
          "2. Expand D; neighbours include E with h(E)=0 → smallest is E.",
          "3. Expand E (goal). Order: S, D, E."
        ],
        "zh": [
          "1. 展开 S；前沿 h 值：A=2、B=5、D=1 → 选最小的 D。",
          "2. 展开 D；邻居 E 的 h(E)=0 → 最小，选 E。",
          "3. 展开 E（目标）。顺序：S, D, E。"
        ]
      },
      "key": {
        "en": "greedy best-first search: S, D, E",
        "zh": "greedy best-first search 的展开顺序：S, D, E"
      },
      "paper": "2024/25 Final",
      "stratum": "greedy",
      "level": "challenge"
    },
    {
      "id": "g24-greedy-path",
      "source": "2024/25 Final · Q1(3)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "Using the graph shown and alphabetical tie-breaking, which path does greedy best-first search return?",
      "code": null,
      "diagram": "g24",
      "options": [
        {
          "text": "S → D → E",
          "correct": true,
          "why": {
            "en": "Greedy selects S → D → E using only h, ignoring the high edge costs 6 and 5.",
            "zh": "贪婪搜索只按 h 值选择 S → D → E，完全忽略了 6 和 5 这两条较大的边代价。"
          }
        },
        {
          "text": "S → A → C → E",
          "correct": false,
          "why": {
            "en": "That is the low-cost path found by DFS/A*, but greedy ignores g and would pick D (h=1) over A (h=2).",
            "zh": "这是低代价路径，但贪婪搜索不看已走代价 g，在 S 处会选 h 更小的 D。"
          }
        },
        {
          "text": "S → B → D → E",
          "correct": false,
          "why": {
            "en": "B has h=5, so greedy never picks B at S.",
            "zh": "h(B)=5，贪婪搜索在 S 处不会选 B。"
          }
        },
        {
          "text": "S → D → B → E",
          "correct": false,
          "why": {
            "en": "B is a neighbour of D, but from D the goal E (h=0) beats B (h=5).",
            "zh": "从 D 出发 E 的 h=0 小于 B 的 h=5，不会绕到 B。"
          }
        }
      ],
      "steps": {
        "en": [
          "Expansion order S, D, E gives parent chain E ← D ← S, hence path S → D → E (cost 11).",
          "Greedy can be misled by a low h near the goal even when accumulated cost g is high."
        ],
        "zh": [
          "展开顺序 S, D, E 对应父链 E ← D ← S，即路径 S → D → E（代价 11）。",
          "即使已累计代价 g 很高，只要 h 看起来更接近目标，贪婪搜索也会被误导。"
        ]
      },
      "key": {
        "en": "greedy best-first search path: S → D → E",
        "zh": "greedy best-first search 返回路径：S → D → E"
      },
      "paper": "2024/25 Final",
      "stratum": "greedy",
      "level": "exam"
    },
    {
      "id": "g24-astar-order",
      "source": "2024/25 Final · Q1(4)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "Using the graph shown and the rule that ties are broken alphabetically, what is the expansion order of A* search? (Graph search expands each state at most once.)",
      "code": null,
      "diagram": "g24",
      "options": [
        {
          "text": "S, A, D, B, C, E",
          "correct": true,
          "why": {
            "en": "A* orders by f = g + h with alphabetical tie-breaking: after S pick A (f=4), then D (f=7) before the f=8 tie B/C (B before C), then C (f=8), then E (f=8 via C).",
            "zh": "A* 按 f = g + h 排序，同分按字母序：S 之后选 A(f=4)，再选 D(f=7)，然后处理 f=8 的 B/C（B 先于 C），最后 E(f=8)。"
          }
        },
        {
          "text": "S, A, B, D, C, E",
          "correct": false,
          "why": {
            "en": "This picks B (f=8) before D (f=7) immediately after A; A* must always expand the smallest f next, so D comes first.",
            "zh": "展开 A 后先选了 B(f=8) 而跳过 D(f=7)；A* 必须优先展开 f 最小的 D。"
          }
        },
        {
          "text": "S, A, C, D, B, E",
          "correct": false,
          "why": {
            "en": "This follows a DFS-like branch after A (C before D), ignoring that D has f=7 < f(C)=8.",
            "zh": "在 A 之后沿 DFS 走了 C，却忽略了 D 的 f=7 小于 C 的 f=8。"
          }
        },
        {
          "text": "S, D, E",
          "correct": false,
          "why": {
            "en": "That is greedy best-first order (h only), ignoring g. Correct basis: Expand C → E via C improves g from 11 to 8 (f=8). Pick E → goal. Order: S, A, D, B, C, E.",
            "zh": "这是只看 h 的贪婪顺序，忽略了已走代价 g。正确依据：展开 C：经 C 到 E 将 g 从 11 改进为 8 (f=8)。选 E → 到达目标。顺序：S, A, D, B, C, E。"
          }
        }
      ],
      "steps": {
        "en": [
          "1. S: g=0, f=h(S)=6. Expand S → A(g=2,f=4), B(g=3,f=8), D(g=6,f=7). Pick A (smallest f).",
          "2. Expand A → C(g=6,f=8). Frontier: D(7), B(8), C(8) → pick D (7).",
          "3. Expand D → E via D: g=11 (f=11); B via D costs 10 > 3, no update. Frontier: B(8), C(8), E(11); tie B/C → pick B.",
          "4. Expand B → no improvement. Pick C(f=8).",
          "5. Expand C → E via C improves g from 11 to 8 (f=8). Pick E → goal. Order: S, A, D, B, C, E."
        ],
        "zh": [
          "1. S：g=0，f=h(S)=6。展开 S 得 A(g=2,f=4)、B(g=3,f=8)、D(g=6,f=7)，选 f 最小的 A。",
          "2. 展开 A 得 C(g=6,f=8)。前沿 D(7)、B(8)、C(8) → 选 D(7)。",
          "3. 展开 D：经 D 到 E 为 g=11 (f=11)，经 D 到 B 代价 10 > 3 不更新。前沿 B(8)、C(8)、E(11)，B/C 同分按字母序选 B。",
          "4. 展开 B 无改进，选 C(f=8)。",
          "5. 展开 C：经 C 到 E 将 g 从 11 改进为 8 (f=8)。选 E → 到达目标。顺序：S, A, D, B, C, E。"
        ]
      },
      "key": {
        "en": "A* search: S, A, D, B, C, E",
        "zh": "A* search 的展开顺序：S, A, D, B, C, E"
      },
      "paper": "2024/25 Final",
      "stratum": "astar",
      "level": "challenge"
    },
    {
      "id": "g24-astar-path",
      "source": "2024/25 Final · Q1(4)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "Using the graph shown and alphabetical tie-breaking, which path does A* search return?",
      "code": null,
      "diagram": "g24",
      "options": [
        {
          "text": "S → A → C → E",
          "correct": true,
          "why": {
            "en": "C improves E's g-value from 11 to 8; the resulting parent chain is S → A → C → E with total cost 8.",
            "zh": "C 将 E 的 g 值从 11 改进为 8，最终父链为 S → A → C → E，总代价 8。"
          }
        },
        {
          "text": "S → D → E",
          "correct": false,
          "why": {
            "en": "That is the greedy / BFS path (cost 11), not the minimum-cost path that A* finds.",
            "zh": "这是贪婪 / BFS 路径（代价 11），不是 A* 找到的最小代价路径。"
          }
        },
        {
          "text": "S → B → D → E",
          "correct": false,
          "why": {
            "en": "That path costs 3+4+5=12 and is never selected because D is reached more cheaply directly from S.",
            "zh": "该路径代价 3+4+5=12，且 D 从 S 直接到达更便宜，不会这样走。"
          }
        },
        {
          "text": "S → A → C → D → E",
          "correct": false,
          "why": {
            "en": "E is reached directly from C; going C → D → E adds cost and never improves E's g-value.",
            "zh": "E 可直接由 C 到达；再绕 C → D → E 只会增加代价，不会改进 E 的 g 值。"
          }
        }
      ],
      "steps": {
        "en": [
          "Final parent chain: parent[E]=C, parent[C]=A, parent[A]=S.",
          "Path S → A → C → E has cost 2+4+2 = 8; the alternative S → D → E costs 6+5 = 11."
        ],
        "zh": [
          "最终父链：parent[E]=C，parent[C]=A，parent[A]=S。",
          "路径 S → A → C → E 代价 2+4+2=8；另一条 S → D → E 代价 6+5=11。"
        ]
      },
      "key": {
        "en": "A* search path: S → A → C → E",
        "zh": "A* search 返回路径：S → A → C → E"
      },
      "paper": "2024/25 Final",
      "stratum": "astar",
      "level": "exam"
    },
    {
      "id": "g24-tie-rule",
      "source": "2024/25 Final · Q1",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "In the 2024/25 campus graph, which statements about the successors of S and tie-breaking are correct? Select all that apply.",
      "code": null,
      "diagram": "g24",
      "options": [
        {
          "text": "S has exactly three direct successors: A (cost 2), B (cost 3) and D (cost 6).",
          "correct": true,
          "why": {
            "en": "Reading the edges out of S gives S→A=2, S→B=3 and S→D=6; C is not adjacent to S.",
            "zh": "从 S 发出的边为 S→A=2、S→B=3、S→D=6；C 与 S 不直接相连。"
          }
        },
        {
          "text": "Under the exam's alphabetical tie-breaking rule, DFS expands A first among S's successors.",
          "correct": true,
          "why": {
            "en": "A < B < D alphabetically, so with no heuristic DFS visits A first.",
            "zh": "按字母序 A < B < D，不使用启发式时 DFS 首先访问 A。"
          }
        },
        {
          "text": "C is also a direct successor of S, so four nodes are tied at S.",
          "correct": false,
          "why": {
            "en": "False: C is reached through A (or via D→E→C), not by a direct edge from S. Correct basis: A* uses f = g + h: A(4), B(8), D(7) → A also wins on f, no tie-break needed.",
            "zh": "错误：C 需经 A（或 D→E→C）到达，S 没有直连 C 的边。正确依据：A* 按 f=g+h：A(4)、B(8)、D(7) → 同样是 A 最小，无需动用平局规则。"
          }
        },
        {
          "text": "At S, A* breaks ties by smallest h, so it chooses D (h=1) before A (h=2).",
          "correct": false,
          "why": {
            "en": "False: A* orders by f = g + h, not h alone; f(A) = 2+2 = 4 < f(D) = 6+1 = 7.",
            "zh": "错误：A* 按 f=g+h 排序而非只看 h；f(A)=2+2=4 < f(D)=6+1=7。"
          }
        }
      ],
      "steps": {
        "en": [
          "From S the outgoing edges are S→A (2), S→B (3), S→D (6).",
          "DFS uses alphabetical order on successors → A, B, D → A first.",
          "A* uses f = g + h: A(4), B(8), D(7) → A also wins on f, no tie-break needed."
        ],
        "zh": [
          "S 的出边是 S→A(2)、S→B(3)、S→D(6)。",
          "DFS 对后继按字母序排序 → A、B、D → 先展开 A。",
          "A* 按 f=g+h：A(4)、B(8)、D(7) → 同样是 A 最小，无需动用平局规则。"
        ]
      },
      "key": {
        "en": "Successors of S are A, B, D; alphabetical DFS order starts with A, and A* also picks A because f(A)=4 is smallest.",
        "zh": "S 的后继是 A、B、D；字母序 DFS 先选 A，A* 也因 f(A)=4 最小而先选 A。"
      },
      "multi": true,
      "paper": "2024/25 Final",
      "stratum": "tie-rule",
      "level": "challenge"
    },
    {
      "id": "g24-h-values",
      "source": "2024/25 Final · Q1(3)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "In the campus graph, what is the heuristic value h(D) shown inside node D?",
      "code": null,
      "diagram": "g24",
      "options": [
        {
          "text": "1",
          "correct": true,
          "why": {
            "en": "The number shown below D in the diagram is h = 1.",
            "zh": "图中节点 D 下方标注的启发值为 h = 1。"
          }
        },
        {
          "text": "2",
          "correct": false,
          "why": {
            "en": "h = 2 belongs to nodes A and C, not D.",
            "zh": "h=2 是节点 A 和 C 的启发值，不是 D 的。"
          }
        },
        {
          "text": "5",
          "correct": false,
          "why": {
            "en": "5 is the edge cost between D and E, not a heuristic value.",
            "zh": "5 是 D–E 边的代价，不是启发值。"
          }
        },
        {
          "text": "3",
          "correct": false,
          "why": {
            "en": "h = 5 belongs to node B.",
            "zh": "h=5 属于节点 B。"
          }
        }
      ],
      "steps": {
        "en": [
          "The number shown below D in the diagram is h = 1."
        ],
        "zh": [
          "图中节点 D 下方标注的启发值为 h = 1。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "heuristic",
      "level": "exam"
    },
    {
      "id": "g24-edge-cost",
      "source": "2024/25 Final · Q1",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "In the campus graph, what is the edge cost from S directly to D?",
      "code": null,
      "diagram": "g24",
      "options": [
        {
          "text": "6",
          "correct": true,
          "why": {
            "en": "The direct edge S–D is labelled 6 (the time to walk directly from S to D).",
            "zh": "S 与 D 之间的直连边标注为 6（从 S 直接走到 D 所需时间）。"
          }
        },
        {
          "text": "5",
          "correct": false,
          "why": {
            "en": "5 is the cost of edge D–E.",
            "zh": "5 是 D–E 边的代价。"
          }
        },
        {
          "text": "4",
          "correct": false,
          "why": {
            "en": "4 is the cost of edge B–D.",
            "zh": "4 是 B–D 边的代价。"
          }
        },
        {
          "text": "2",
          "correct": false,
          "why": {
            "en": "2 is the cost of edge S–A (and of C–E).",
            "zh": "2 是 S–A 边（以及 C–E 边）的代价。"
          }
        }
      ],
      "steps": {
        "en": [
          "The direct edge S–D is labelled 6 (the time to walk directly from S to D)."
        ],
        "zh": [
          "S 与 D 之间的直连边标注为 6（从 S 直接走到 D 所需时间）。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "edge",
      "level": "exam"
    },
    {
      "id": "g24-greedy-first",
      "source": "2024/25 Final · Q1(3)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "Which state does greedy best-first search expand immediately after S in the campus graph?",
      "code": null,
      "diagram": "g24",
      "options": [
        {
          "text": "D",
          "correct": true,
          "why": {
            "en": "Greedy picks the frontier node with the smallest h: h(D)=1 < h(A)=2 < h(B)=5; C is not yet in the frontier.",
            "zh": "贪婪搜索选前沿中 h 最小的节点：h(D)=1 < h(A)=2 < h(B)=5；此时 C 还不在前沿。"
          }
        },
        {
          "text": "A",
          "correct": false,
          "why": {
            "en": "h(A)=2 is larger than h(D)=1.",
            "zh": "h(A)=2 大于 h(D)=1。"
          }
        },
        {
          "text": "B",
          "correct": false,
          "why": {
            "en": "h(B)=5 is the largest among S's successors.",
            "zh": "h(B)=5 在 S 的后继中最大。"
          }
        },
        {
          "text": "C",
          "correct": false,
          "why": {
            "en": "C is not a successor of S; it can only be reached after expanding A. Correct basis: Greedy picks the frontier node with the smallest h: h(D)=1 < h(A)=2 < h(B)=5; C is not yet in the frontier.",
            "zh": "C 不是 S 的后继，必须先展开 A 才能到达 C。正确依据：贪婪搜索选前沿中 h 最小的节点：h(D)=1 < h(A)=2 < h(B)=5；此时 C 还不在前沿。"
          }
        }
      ],
      "steps": {
        "en": [
          "Greedy picks the frontier node with the smallest h: h(D)=1 < h(A)=2 < h(B)=5; C is not yet in the frontier."
        ],
        "zh": [
          "贪婪搜索选前沿中 h 最小的节点：h(D)=1 < h(A)=2 < h(B)=5；此时 C 还不在前沿。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "greedy",
      "level": "exam"
    },
    {
      "id": "g24-astar-f-A",
      "source": "2024/25 Final · Q1(4)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "In A* on the campus graph, what is the f-value of node A when it is generated from S? (f = g + h)",
      "code": null,
      "diagram": "g24",
      "options": [
        {
          "text": "4",
          "correct": true,
          "why": {
            "en": "g(A) = cost(S,A) = 2 and h(A) = 2, so f(A) = 2 + 2 = 4.",
            "zh": "g(A) = cost(S,A) = 2，h(A) = 2，所以 f(A) = 2 + 2 = 4。"
          }
        },
        {
          "text": "2",
          "correct": false,
          "why": {
            "en": "2 is only g(A) (or h(A)), forgetting to add the other term.",
            "zh": "2 只是 g(A) 或 h(A)，漏加了另一项。"
          }
        },
        {
          "text": "6",
          "correct": false,
          "why": {
            "en": "6 is h(S) / g(C), not f(A).",
            "zh": "6 是 h(S) 或 g(C)，不是 f(A)。"
          }
        },
        {
          "text": "8",
          "correct": false,
          "why": {
            "en": "8 is f(B) and the initial f(C), not f(A).",
            "zh": "8 是 f(B) 或 C 初始的 f 值。"
          }
        }
      ],
      "steps": {
        "en": [
          "g(A) = 2 (edge S–A), h(A) = 2 (in the node).",
          "f(A) = g(A) + h(A) = 2 + 2 = 4."
        ],
        "zh": [
          "g(A)=2（边 S–A），h(A)=2（节点内标注）。",
          "f(A) = g(A) + h(A) = 2 + 2 = 4。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "astar",
      "level": "exam"
    },
    {
      "id": "g24-astar-f-D",
      "source": "2024/25 Final · Q1(4)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "In A* on the campus graph, what is the f-value of node D when generated directly from S?",
      "code": null,
      "diagram": "g24",
      "options": [
        {
          "text": "7",
          "correct": true,
          "why": {
            "en": "g(D) = cost(S,D) = 6 and h(D) = 1, so f(D) = 6 + 1 = 7.",
            "zh": "g(D) = cost(S,D) = 6，h(D) = 1，因此 f(D) = 6 + 1 = 7。"
          }
        },
        {
          "text": "6",
          "correct": false,
          "why": {
            "en": "6 is only g(D), missing h(D)=1.",
            "zh": "6 只是 g(D)，漏掉了 h(D)=1。"
          }
        },
        {
          "text": "1",
          "correct": false,
          "why": {
            "en": "1 is only h(D), missing the path cost g(D)=6.",
            "zh": "1 只是 h(D)，漏掉了路径代价 g(D)=6。"
          }
        },
        {
          "text": "11",
          "correct": false,
          "why": {
            "en": "11 is g(E) via D (6+5), not f(D).",
            "zh": "11 是经 D 到 E 的 g 值 (6+5)，不是 f(D)。"
          }
        }
      ],
      "steps": {
        "en": [
          "g(D) = 6, h(D) = 1 → f(D) = 7."
        ],
        "zh": [
          "g(D)=6，h(D)=1 → f(D)=7。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "astar",
      "level": "exam"
    },
    {
      "id": "g26-h-A",
      "source": "2025/26 Final · Q1(1)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "Read from the 2025/26 campus graph: what is the heuristic value h(A)?",
      "code": null,
      "diagram": "g26",
      "options": [
        {
          "text": "3",
          "correct": true,
          "why": {
            "en": "Node A is labelled h=3 in the diagram.",
            "zh": "图中节点 A 标注为 h=3。"
          }
        },
        {
          "text": "2",
          "correct": false,
          "why": {
            "en": "h=2 is node C.",
            "zh": "h=2 属于节点 C。"
          }
        },
        {
          "text": "4",
          "correct": false,
          "why": {
            "en": "h=4 is node B.",
            "zh": "h=4 属于节点 B。"
          }
        },
        {
          "text": "1",
          "correct": false,
          "why": {
            "en": "h=1 is node D.",
            "zh": "h=1 属于节点 D。"
          }
        }
      ],
      "steps": {
        "en": [
          "Node A is labelled h=3 in the diagram."
        ],
        "zh": [
          "图中节点 A 标注为 h=3。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "heuristic",
      "level": "exam"
    },
    {
      "id": "g26-h-B",
      "source": "2025/26 Final · Q1(1)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "Read from the 2025/26 campus graph: what is the heuristic value h(B)?",
      "code": null,
      "diagram": "g26",
      "options": [
        {
          "text": "4",
          "correct": true,
          "why": {
            "en": "Node B is labelled h=4 in the diagram.",
            "zh": "图中节点 B 标注为 h=4。"
          }
        },
        {
          "text": "3",
          "correct": false,
          "why": {
            "en": "h=3 is node A.",
            "zh": "h=3 属于节点 A。"
          }
        },
        {
          "text": "2",
          "correct": false,
          "why": {
            "en": "h=2 is node C.",
            "zh": "h=2 属于节点 C。"
          }
        },
        {
          "text": "5",
          "correct": false,
          "why": {
            "en": "5 is the edge cost S–C, not a heuristic.",
            "zh": "5 是 S–C 的边权，不是启发值。"
          }
        }
      ],
      "steps": {
        "en": [
          "Node B is labelled h=4 in the diagram."
        ],
        "zh": [
          "图中节点 B 标注为 h=4。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "heuristic",
      "level": "exam"
    },
    {
      "id": "g26-edge-CD",
      "source": "2025/26 Final · Q1(1)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "What is the edge cost between C and D in the 2025/26 campus graph?",
      "code": null,
      "diagram": "g26",
      "options": [
        {
          "text": "2",
          "correct": true,
          "why": {
            "en": "The edge C–D is labelled 2.",
            "zh": "C–D 边标注为 2。"
          }
        },
        {
          "text": "3",
          "correct": false,
          "why": {
            "en": "3 is the cost of A–C and C–E.",
            "zh": "3 是 A–C 与 C–E 的代价。"
          }
        },
        {
          "text": "4",
          "correct": false,
          "why": {
            "en": "4 is the cost of D–E.",
            "zh": "4 是 D–E 的代价。"
          }
        },
        {
          "text": "5",
          "correct": false,
          "why": {
            "en": "5 is the cost of S–C.",
            "zh": "5 是 S–C 的代价。"
          }
        }
      ],
      "steps": {
        "en": [
          "The edge C–D is labelled 2."
        ],
        "zh": [
          "C–D 边标注为 2。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "edge",
      "level": "exam"
    },
    {
      "id": "g26-dfs-second",
      "source": "2025/26 Final · Q1(1)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "Starting from S with alphabetical tie-breaking, which state is expanded second by DFS on the 2025/26 graph?",
      "code": null,
      "diagram": "g26",
      "options": [
        {
          "text": "A",
          "correct": true,
          "why": {
            "en": "S's successors are A, B, C; alphabetical order picks A first as the second expanded state after S.",
            "zh": "S 的后继是 A、B、C；按字母序，S 之后第二个展开的是 A。"
          }
        },
        {
          "text": "B",
          "correct": false,
          "why": {
            "en": "B comes after A alphabetically. Correct basis: S's successors are A, B, C; alphabetical order picks A first as the second expanded state after S.",
            "zh": "B 的字母序在 A 之后。正确依据：S 的后继是 A、B、C；按字母序，S 之后第二个展开的是 A。"
          }
        },
        {
          "text": "C",
          "correct": false,
          "why": {
            "en": "C is last alphabetically among S's successors. Correct basis: S's successors are A, B, C; alphabetical order picks A first as the second expanded state after S.",
            "zh": "C 在 S 的后继中字母序最靠后。正确依据：S 的后继是 A、B、C；按字母序，S 之后第二个展开的是 A。"
          }
        },
        {
          "text": "D",
          "correct": false,
          "why": {
            "en": "D is not adjacent to S; it is reached via B or C. Correct basis: S's successors are A, B, C; alphabetical order picks A first as the second expanded state after S.",
            "zh": "D 不是 S 的邻居，要经 B 或 C 到达。正确依据：S 的后继是 A、B、C；按字母序，S 之后第二个展开的是 A。"
          }
        }
      ],
      "steps": {
        "en": [
          "S's successors are A, B, C; alphabetical order picks A first as the second expanded state after S."
        ],
        "zh": [
          "S 的后继是 A、B、C；按字母序，S 之后第二个展开的是 A。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "dfs",
      "level": "exam"
    },
    {
      "id": "g26-greedy-first",
      "source": "2025/26 Final · Q1(2)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "On the 2025/26 graph, which successor of S does greedy best-first search choose first?",
      "code": null,
      "diagram": "g26",
      "options": [
        {
          "text": "C",
          "correct": true,
          "why": {
            "en": "Greedy minimises h only: S's successors are A (h=3), B (h=4) and C (h=2), so C wins. Note that 5 is the edge cost S–C, not h(C).",
            "zh": "贪婪搜索只比较 h：S 的后继为 A(h=3)、B(h=4)、C(h=2)，因此选 C。注意 5 是边 S–C 的代价，不是 h(C)。"
          }
        },
        {
          "text": "A",
          "correct": false,
          "why": {
            "en": "h(A)=3 > h(C)=2; greedy does not break ties by alphabet when h values differ.",
            "zh": "h(A)=3 大于 h(C)=2；h 不同时贪婪搜索不按字母序优先。"
          }
        },
        {
          "text": "B",
          "correct": false,
          "why": {
            "en": "h(B)=4 > h(C)=2.",
            "zh": "h(B)=4 大于 h(C)=2。"
          }
        },
        {
          "text": "D",
          "correct": false,
          "why": {
            "en": "D is not a successor of S (it is reached through B or C). Correct basis: Smallest h is C (h=2) — edge costs such as c(S,C)=5 are ignored by greedy search.",
            "zh": "D 不是 S 的直接后继（需经 B 或 C 到达）。正确依据：最小 h 为 C(h=2)；贪婪搜索忽略边代价（如 c(S,C)=5）。"
          }
        }
      ],
      "steps": {
        "en": [
          "Successors of S: A (h=3), B (h=4), C (h=2).",
          "Smallest h is C (h=2) — edge costs such as c(S,C)=5 are ignored by greedy search."
        ],
        "zh": [
          "S 的后继：A(h=3)、B(h=4)、C(h=2)。",
          "最小 h 为 C(h=2)；贪婪搜索忽略边代价（如 c(S,C)=5）。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "greedy",
      "level": "exam"
    },
    {
      "id": "g26-greedy-path",
      "source": "2025/26 Final · Q1(2)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "Using the 2025/26 graph and alphabetical tie-breaking, which path does greedy best-first search return?",
      "code": null,
      "diagram": "g26",
      "options": [
        {
          "text": "S → C → E",
          "correct": true,
          "why": {
            "en": "Greedy minimises h: from S, C (h=2) beats A (h=3) and B (h=4); from C, the goal E (h=0) beats D (h=1), giving S → C → E.",
            "zh": "贪婪搜索最小化 h：从 S 选 C(h=2)（优于 A 的 3、B 的 4）；从 C 选目标 E(h=0)（优于 D 的 1），得到 S → C → E。"
          }
        },
        {
          "text": "S → A → C → E",
          "correct": false,
          "why": {
            "en": "A has h=3 > h(C)=2, so greedy never expands A at the first step.",
            "zh": "A 的 h=3 大于 C 的 h=2，贪婪搜索第一步不会选 A。"
          }
        },
        {
          "text": "S → B → D → E",
          "correct": false,
          "why": {
            "en": "B has h=4 > h(C)=2, so B is never chosen at S.",
            "zh": "B 的 h=4 大于 C 的 h=2，在 S 处不会选 B。"
          }
        },
        {
          "text": "S → A → C → D → E",
          "correct": false,
          "why": {
            "en": "A is skipped at S; from C the goal E (h=0) is chosen immediately over D (h=1).",
            "zh": "S 处跳过 A；从 C 出发目标 E(h=0) 优于 D(h=1)，不会绕到 D。"
          }
        }
      ],
      "steps": {
        "en": [
          "1. Expand S → frontier A(h=3), B(h=4), C(h=2) → pick C (parent[C]=S).",
          "2. Expand C → E(h=0), D(h=1) → pick E (goal, parent[E]=C).",
          "3. Returned path: S → C → E (cost 5 + 3 = 8)."
        ],
        "zh": [
          "1. 展开 S → 前沿 A(h=3)、B(h=4)、C(h=2) → 选 C（parent[C]=S）。",
          "2. 展开 C → E(h=0)、D(h=1) → 选目标 E（parent[E]=C）。",
          "3. 返回路径：S → C → E（代价 5+3=8）。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "greedy",
      "level": "challenge"
    },
    {
      "id": "g26-astar-first",
      "source": "2025/26 Final · Q1(3)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "On the 2025/26 graph, which node does A* expand immediately after S? (f = g + h)",
      "code": null,
      "diagram": "g26",
      "options": [
        {
          "text": "A",
          "correct": true,
          "why": {
            "en": "f(A) = 2+3 = 5, f(B) = 3+4 = 7, f(C) = 5+2 = 7; A has the smallest f.",
            "zh": "f(A)=2+3=5，f(B)=3+4=7，f(C)=5+2=7；A 的 f 值最小。"
          }
        },
        {
          "text": "B",
          "correct": false,
          "why": {
            "en": "f(B)=7 > f(A)=5.",
            "zh": "f(B)=7 大于 f(A)=5。"
          }
        },
        {
          "text": "C",
          "correct": false,
          "why": {
            "en": "f(C)=7 > f(A)=5.",
            "zh": "f(C)=7 大于 f(A)=5。"
          }
        },
        {
          "text": "E",
          "correct": false,
          "why": {
            "en": "E is not reachable in one step from S. Correct basis: Smallest f is A.",
            "zh": "E 不能从 S 一步到达。正确依据：最小 f 为 A。"
          }
        }
      ],
      "steps": {
        "en": [
          "g(A)=2,h(A)=3 → f(A)=5; g(B)=3,h(B)=4 → f(B)=7; g(C)=5,h(C)=2 → f(C)=7.",
          "Smallest f is A."
        ],
        "zh": [
          "g(A)=2,h(A)=3 → f(A)=5；g(B)=3,h(B)=4 → f(B)=7；g(C)=5,h(C)=2 → f(C)=7。",
          "最小 f 为 A。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "astar",
      "level": "exam"
    },
    {
      "id": "g26-astar-tie",
      "source": "2025/26 Final · Q1(3)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "On the 2025/26 graph, A* generates B and C with f = 7. Under alphabetical tie-breaking, which is expanded first?",
      "code": null,
      "diagram": "g26",
      "options": [
        {
          "text": "B",
          "correct": true,
          "why": {
            "en": "Both B and C have f = 7; alphabetical tie-breaking selects B before C because B < C.",
            "zh": "B 和 C 的 f 都等于 7；按字母序平局规则，B < C，所以先展开 B。"
          }
        },
        {
          "text": "C",
          "correct": false,
          "why": {
            "en": "C loses the tie to B alphabetically. Correct basis: f(B) = 3+4 = 7, f(C) = 5+2 = 7. Tie-break: alphabetical order → B.",
            "zh": "按字母序 C 输给 B。正确依据：f(B)=3+4=7，f(C)=5+2=7。平局按字母序 → B。"
          }
        },
        {
          "text": "A",
          "correct": false,
          "why": {
            "en": "A was already expanded before B and C. Correct basis: f(B) = 3+4 = 7, f(C) = 5+2 = 7. Tie-break: alphabetical order → B.",
            "zh": "A 在此之前已经展开过。正确依据：f(B)=3+4=7，f(C)=5+2=7。平局按字母序 → B。"
          }
        },
        {
          "text": "D",
          "correct": false,
          "why": {
            "en": "D is not yet in the frontier at that point. Correct basis: f(B) = 3+4 = 7, f(C) = 5+2 = 7. Tie-break: alphabetical order → B.",
            "zh": "此时 D 尚未进入前沿。正确依据：f(B)=3+4=7，f(C)=5+2=7。平局按字母序 → B。"
          }
        }
      ],
      "steps": {
        "en": [
          "f(B) = 3+4 = 7, f(C) = 5+2 = 7. Tie-break: alphabetical order → B."
        ],
        "zh": [
          "f(B)=3+4=7，f(C)=5+2=7。平局按字母序 → B。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "astar",
      "level": "exam"
    },
    {
      "id": "g26-f-C-direct",
      "source": "2025/26 Final · Q1(3)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "When C is generated directly from S in the 2025/26 graph, what is its f-value?",
      "code": null,
      "diagram": "g26",
      "options": [
        {
          "text": "7",
          "correct": true,
          "why": {
            "en": "g(C) = cost(S,C) = 5 and h(C) = 2, so f(C) = 5 + 2 = 7.",
            "zh": "g(C) = cost(S,C) = 5，h(C) = 2，因此 f(C) = 5 + 2 = 7。"
          }
        },
        {
          "text": "5",
          "correct": false,
          "why": {
            "en": "5 is only g(C), or h(S).",
            "zh": "5 只是 g(C)（或 h(S)）。"
          }
        },
        {
          "text": "2",
          "correct": false,
          "why": {
            "en": "2 is only h(C).",
            "zh": "2 只是 h(C)。"
          }
        },
        {
          "text": "8",
          "correct": false,
          "why": {
            "en": "8 would come from adding h(A)=3 instead of h(C)=2.",
            "zh": "8 是错用 h(A)=3 相加得到的。"
          }
        }
      ],
      "steps": {
        "en": [
          "g(C)=5 (edge S–C), h(C)=2 → f(C)=7."
        ],
        "zh": [
          "g(C)=5（边 S–C），h(C)=2 → f(C)=7。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "f-",
      "level": "exam"
    },
    {
      "id": "g26-compare-optimality",
      "source": "2025/26 Final · Q1(4)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "In the 2025/26 comparison of DFS, greedy best-first search and A*, which statements are correct? Select all that apply.",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "A* with an admissible and consistent heuristic is complete and cost-optimal on a finite graph.",
          "correct": true,
          "why": {
            "en": "Admissibility guarantees an optimal path and consistency ensures graph search never needs to reopen a closed node.",
            "zh": "可采纳性保证最优路径，一致性保证图搜索无需重新展开已关闭节点。"
          }
        },
        {
          "text": "DFS with a visited set is complete on a finite graph, but it is not cost-optimal.",
          "correct": true,
          "why": {
            "en": "On a finite graph DFS eventually visits every reachable node, but the first path found may be very expensive.",
            "zh": "在有限图上 DFS 最终能访问所有可达节点（完备），但找到的第一条路径可能代价很高。"
          }
        },
        {
          "text": "Greedy best-first is guaranteed cost-optimal because it uses h.",
          "correct": false,
          "why": {
            "en": "False: greedy uses only h and ignores accumulated cost g, so it can be misled into a costly path.",
            "zh": "错误：贪婪只看 h、忽略累计代价 g，可能被误导到高代价路径。"
          }
        },
        {
          "text": "All three algorithms always return the same path on any graph.",
          "correct": false,
          "why": {
            "en": "False: on the 2025/26 graph, DFS returns S → A → C → D → E while greedy and A* return S → C → E.",
            "zh": "错误：在 2025/26 图中 DFS 返回 S → A → C → D → E，而贪婪与 A* 返回 S → C → E。"
          }
        }
      ],
      "steps": {
        "en": [
          "DFS (with visited set): complete on finite graphs, not cost-optimal.",
          "Greedy best-first: priorities by h only; no optimality guarantee.",
          "A*: priority f = g + h; with admissible + consistent h it is complete and cost-optimal.",
          "On G26 the resulting paths indeed differ: DFS S→A→C→D→E vs greedy/A* S→C→E."
        ],
        "zh": [
          "DFS（带 visited）：有限图上完备，但不保证代价最优。",
          "贪婪最佳优先：仅按 h 排序，无最优性保证。",
          "A*：按 f=g+h 排序；h 可采纳且一致时完备且代价最优。",
          "在 G26 上路径确实不同：DFS 为 S→A→C→D→E，贪婪与 A* 为 S→C→E。"
        ]
      },
      "key": {
        "en": "Only A* (with admissible + consistent h) guarantees cost optimality; DFS is complete but not optimal, greedy is neither.",
        "zh": "只有 A*（h 可采纳且一致）保证代价最优；DFS 完备但不最优，贪婪两者都不保证。"
      },
      "multi": true,
      "paper": "2025/26 Final",
      "stratum": "dfs",
      "level": "challenge"
    },
    {
      "id": "r26-adj-S",
      "source": "2025/26 Resit · Q1(1)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "Given the directed graph and adjacency lists: adj(S) = [A, C, D], adj(A) = [], adj(C) = [E, B], adj(B) = [D], adj(D) = [C], adj(E) = [S]. Which list is adj(S)?",
      "code": null,
      "diagram": "gr26",
      "options": [
        {
          "text": "[A, C, D]",
          "correct": true,
          "why": {
            "en": "Following outgoing arrows from S gives adj(S) = [A, C, D].",
            "zh": "沿 S 的出边可得 adj(S) = [A, C, D]。"
          }
        },
        {
          "text": "[A, B, C]",
          "correct": false,
          "why": {
            "en": "B is not directly reachable from S; it is reached via C. Correct basis: Outgoing edges from S: S → A, S → C, S → D.",
            "zh": "B 不是 S 的直接后继，需经 C 到达。正确依据：S 的出边：S → A、S → C、S → D。"
          }
        },
        {
          "text": "[C, D, E]",
          "correct": false,
          "why": {
            "en": "E is not directly reachable from S; it is reached via C. Correct basis: Outgoing edges from S: S → A, S → C, S → D.",
            "zh": "E 不是 S 的直接后继，需经 C 到达。正确依据：S 的出边：S → A、S → C、S → D。"
          }
        },
        {
          "text": "[A, C, E]",
          "correct": false,
          "why": {
            "en": "E is not a direct successor of S (the arrow between E and S points E → S). Correct basis: Outgoing edges from S: S → A, S → C, S → D.",
            "zh": "E 与 S 之间的箭头是 E → S，E 不是 S 的邻居。正确依据：S 的出边：S → A、S → C、S → D。"
          }
        }
      ],
      "steps": {
        "en": [
          "Outgoing edges from S: S → A, S → C, S → D."
        ],
        "zh": [
          "S 的出边：S → A、S → C、S → D。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "adj",
      "level": "exam"
    },
    {
      "id": "r26-dfs-visited-1",
      "source": "2025/26 Resit · Q1(1)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "Using DFS starting at S with neighbours taken in the listed order, what are the first three visited nodes? (adj(S) = [A, C, D], adj(A) = [], adj(C) = [E, B], adj(B) = [D], adj(D) = [C], adj(E) = [S].)",
      "code": null,
      "diagram": "gr26",
      "options": [
        {
          "text": "S, A, C",
          "correct": true,
          "why": {
            "en": "DFS takes A first from S; A is a dead end, so it backtracks and takes C next: S, A, C.",
            "zh": "DFS 从 S 先取 A；A 无出边（死胡同），回溯后取 C，因此前三个是 S, A, C。"
          }
        },
        {
          "text": "S, C, D",
          "correct": false,
          "why": {
            "en": "DFS follows the list order at S: A comes before C and D. Correct basis: Next successor of S is C → first three: S, A, C.",
            "zh": "DFS 按列表顺序，S 处 A 排在 C、D 前面。正确依据：S 的下一个后继是 C → 前三个：S, A, C。"
          }
        },
        {
          "text": "S, A, B",
          "correct": false,
          "why": {
            "en": "A is visited before C and must be fully explored (it has no successors) before C.",
            "zh": "A 必须先访问并探索完（它没有出边），才会轮到 C。"
          }
        },
        {
          "text": "S, D, C",
          "correct": false,
          "why": {
            "en": "D is the last entry in adj(S), not the second. Correct basis: Next successor of S is C → first three: S, A, C.",
            "zh": "D 在 adj(S) 中排在最后，不是第二个。正确依据：S 的下一个后继是 C → 前三个：S, A, C。"
          }
        }
      ],
      "steps": {
        "en": [
          "1. Visit S, push its successors in reverse order so A is popped first.",
          "2. Visit A; adj(A) = [] → backtrack.",
          "3. Next successor of S is C → first three: S, A, C."
        ],
        "zh": [
          "1. 访问 S，按逆序压栈使 A 先出栈。",
          "2. 访问 A；adj(A)=[] → 回溯。",
          "3. S 的下一个后继是 C → 前三个：S, A, C。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "dfs",
      "level": "challenge"
    },
    {
      "id": "r26-dfs-visited-all",
      "source": "2025/26 Resit · Q1(1)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "What is the complete DFS visited-node order starting at S, following the given adjacency-list order? (adj(S) = [A, C, D], adj(A) = [], adj(C) = [E, B], adj(B) = [D], adj(D) = [C], adj(E) = [S].)",
      "code": null,
      "diagram": "gr26",
      "options": [
        {
          "text": "S, A, C, E, B, D",
          "correct": true,
          "why": {
            "en": "From C, adj(C) = [E, B] so E is visited before B; E leads back to S (visited), then B leads to D (whose C is already visited).",
            "zh": "从 C 出发 adj(C)=[E, B]，先访问 E；E 回到已访问的 S，再访问 B，B 到 D（D 的 C 已访问）。"
          }
        },
        {
          "text": "S, A, C, B, D, E",
          "correct": false,
          "why": {
            "en": "adj(C) lists E before B, so E must be visited before B. Correct basis: Complete order: S, A, C, E, B, D.",
            "zh": "adj(C) 中 E 排在 B 前，因此 E 必须先于 B 访问。正确依据：完整顺序：S, A, C, E, B, D。"
          }
        },
        {
          "text": "S, A, C, D, B, E",
          "correct": false,
          "why": {
            "en": "When C is expanded, D is not yet in the frontier; E and B come first, and D is reached later through B.",
            "zh": "展开 C 时尚未到 D，先走 E、B，之后经 B 才到 D。"
          }
        },
        {
          "text": "S, C, E, B, D, A",
          "correct": false,
          "why": {
            "en": "DFS takes A (first in adj(S)) before C, and A is a dead end; no node is skipped.",
            "zh": "DFS 先访问 adj(S) 中的 A，A 是死胡同；所有可达节点都会被访问。"
          }
        }
      ],
      "steps": {
        "en": [
          "1. S → A (dead end) → backtrack to S → C.",
          "2. At C: adj(C) = [E, B] → E → S (already visited) → backtrack → B.",
          "3. At B: adj(B) = [D] → D → C (already visited).",
          "4. Complete order: S, A, C, E, B, D."
        ],
        "zh": [
          "1. S → A（死胡同）→ 回溯 → C。",
          "2. 在 C：adj(C)=[E, B] → E → S（已访问）→ 回溯 → B。",
          "3. 在 B：adj(B)=[D] → D → C（已访问）。",
          "4. 完整顺序：S, A, C, E, B, D。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "dfs",
      "level": "challenge"
    },
    {
      "id": "r26-dfs-path",
      "source": "2025/26 Resit · Q1(1)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "DFS from S follows the first unvisited successor at each step. Which path does it traverse from S to D? (adj(S) = [A, C, D], adj(A) = [], adj(C) = [E, B], adj(B) = [D], adj(D) = [C], adj(E) = [S].)",
      "code": null,
      "diagram": "gr26",
      "options": [
        {
          "text": "S → C → B → D",
          "correct": true,
          "why": {
            "en": "S's direct edge to D is not taken first (A < C < D); DFS goes S → C (after A dead-ends) → B → D.",
            "zh": "S 虽然有直连 D 的边，但按列表顺序 A、C 在 D 前；A 死路后走 S → C → B → D。"
          }
        },
        {
          "text": "S → D",
          "correct": false,
          "why": {
            "en": "That would ignore the list order at S (A and C come before D). Correct basis: The parent chain to D is D ← B ← C ← S, i.e. S → C → B → D.",
            "zh": "这忽略了 S 处的列表顺序（A、C 排在 D 之前）。正确依据：到 D 的父链为 D ← B ← C ← S，即 S → C → B → D。"
          }
        },
        {
          "text": "S → C → E → S → D",
          "correct": false,
          "why": {
            "en": "That repeats S (graph search never expands a state twice) and E's only successor is S.",
            "zh": "重复访问了 S（图搜索每个状态最多展开一次），而 E 的唯一后继就是 S。"
          }
        },
        {
          "text": "S → A → C → B → D",
          "correct": false,
          "why": {
            "en": "A has no outgoing edges, so A cannot lead to C. Correct basis: The parent chain to D is D ← B ← C ← S, i.e. S → C → B → D.",
            "zh": "A 没有出边，不可能从 A 走到 C。正确依据：到 D 的父链为 D ← B ← C ← S，即 S → C → B → D。"
          }
        }
      ],
      "steps": {
        "en": [
          "Graph-search DFS from S: S, A (dead end), C, E (back to visited S), B, D.",
          "The parent chain to D is D ← B ← C ← S, i.e. S → C → B → D."
        ],
        "zh": [
          "DFS 访问顺序：S, A（死路）, C, E（回到已访问的 S）, B, D。",
          "到 D 的父链为 D ← B ← C ← S，即 S → C → B → D。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "dfs",
      "level": "exam"
    },
    {
      "id": "r26-bfs-first-three",
      "source": "2025/26 Resit · Q1(2)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "Using BFS starting at S, what are the first three visited nodes? (adj(S) = [A, C, D], adj(A) = [], adj(C) = [E, B], adj(B) = [D], adj(D) = [C], adj(E) = [S].)",
      "code": null,
      "diagram": "gr26",
      "options": [
        {
          "text": "S, A, C",
          "correct": true,
          "why": {
            "en": "BFS first enqueues all of S's successors in order [A, C, D], so after S it visits A then C.",
            "zh": "BFS 先把 S 的全部后继按 [A, C, D] 入队，所以 S 之后依次访问 A、C。"
          }
        },
        {
          "text": "S, A, D",
          "correct": false,
          "why": {
            "en": "D is third in adj(S), so C is visited before D. Correct basis: Dequeue and visit C → first three: S, A, C.",
            "zh": "D 在 adj(S) 中排第三，C 在 D 之前被访问。正确依据：出队访问 C → 前三个：S, A, C。"
          }
        },
        {
          "text": "S, C, E",
          "correct": false,
          "why": {
            "en": "E is not a successor of S; it appears only after C is expanded. Correct basis: Dequeue and visit C → first three: S, A, C.",
            "zh": "E 不是 S 的后继，要展开 C 之后才出现。正确依据：出队访问 C → 前三个：S, A, C。"
          }
        },
        {
          "text": "S, A, B",
          "correct": false,
          "why": {
            "en": "B is not a successor of S; it appears only after C is expanded. Correct basis: Dequeue and visit C → first three: S, A, C.",
            "zh": "B 也不是 S 的后继，要展开 C 之后才出现。正确依据：出队访问 C → 前三个：S, A, C。"
          }
        }
      ],
      "steps": {
        "en": [
          "1. Visit S, enqueue A, C, D.",
          "2. Dequeue and visit A (no successors).",
          "3. Dequeue and visit C → first three: S, A, C."
        ],
        "zh": [
          "1. 访问 S，A、C、D 入队。",
          "2. 出队访问 A（无后继）。",
          "3. 出队访问 C → 前三个：S, A, C。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "bfs",
      "level": "challenge"
    },
    {
      "id": "r26-bfs-visited-all",
      "source": "2025/26 Resit · Q1(2)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "What is the complete BFS visited-node order starting at S? (adj(S) = [A, C, D], adj(A) = [], adj(C) = [E, B], adj(B) = [D], adj(D) = [C], adj(E) = [S].)",
      "code": null,
      "diagram": "gr26",
      "options": [
        {
          "text": "S, A, C, D, E, B",
          "correct": true,
          "why": {
            "en": "BFS queue: after S → [A,C,D]; after A → [C,D]; after C enqueues E,B → [D,E,B]; then D, E, B.",
            "zh": "BFS 队列：S 后 [A,C,D]；A 后 [C,D]；C 展开后 E、B 入队 → [D,E,B]；随后依次 D、E、B。"
          }
        },
        {
          "text": "S, A, C, E, B, D",
          "correct": false,
          "why": {
            "en": "That is the DFS order (it follows C → E → B before D), not the FIFO queue order.",
            "zh": "这是 DFS 顺序（沿 C → E → B 深入），不是先进先出队列顺序。"
          }
        },
        {
          "text": "S, A, C, D, B, E",
          "correct": false,
          "why": {
            "en": "B is enqueued from C after E, so E is visited before B. Correct basis: Complete order: S, A, C, D, E, B.",
            "zh": "B 在 C 展开时排在 E 之后入队，因此 E 先于 B 访问。正确依据：完整顺序：S, A, C, D, E, B。"
          }
        },
        {
          "text": "S, C, A, D, E, B",
          "correct": false,
          "why": {
            "en": "A is first in adj(S), so it is visited before C. Correct basis: Complete order: S, A, C, D, E, B.",
            "zh": "A 在 adj(S) 中排第一，先于 C 访问。正确依据：完整顺序：S, A, C, D, E, B。"
          }
        }
      ],
      "steps": {
        "en": [
          "Queue trace: [S] → visit S, enqueue A,C,D → [A,C,D].",
          "Visit A → [C,D]; visit C → enqueue E,B → [D,E,B];",
          "visit D (C visited), visit E (S visited), visit B (D visited).",
          "Complete order: S, A, C, D, E, B."
        ],
        "zh": [
          "队列变化：[S] → 访问 S，A、C、D 入队 → [A,C,D]。",
          "访问 A → [C,D]；访问 C → E、B 入队 → [D,E,B]；",
          "访问 D（C 已访问）、E（S 已访问）、B（D 已访问）。",
          "完整顺序：S, A, C, D, E, B。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "bfs",
      "level": "challenge"
    },
    {
      "id": "r26-bfs-path-to-B",
      "source": "2025/26 Resit · Q1(2)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "Following BFS parent pointers from S, what is the shortest path (fewest edges) to B? (adj(S) = [A, C, D], adj(A) = [], adj(C) = [E, B], adj(B) = [D], adj(D) = [C], adj(E) = [S].)",
      "code": null,
      "diagram": "gr26",
      "options": [
        {
          "text": "S → C → B",
          "correct": true,
          "why": {
            "en": "BFS discovers B when expanding C (parent[B] = C) and C was discovered from S, so S → C → B.",
            "zh": "BFS 在展开 C 时发现 B（parent[B]=C），而 C 的父节点是 S，故路径为 S → C → B。"
          }
        },
        {
          "text": "S → C → E → S → C → B",
          "correct": false,
          "why": {
            "en": "That repeats S and C; BFS graph search never revisits a state. Correct basis: BFS parents: parent[C]=S, parent[B]=C. Backtrack: B ← C ← S → S → C → B (2 edges).",
            "zh": "重复了 S 和 C；图搜索不会重复展开状态。正确依据：BFS 父指针：parent[C]=S，parent[B]=C。回溯得 S → C → B（2 条边）。"
          }
        },
        {
          "text": "S → D → C → B",
          "correct": false,
          "why": {
            "en": "S → D → C → B has 3 edges, but C is already reached directly from S in 1 edge.",
            "zh": "S → D → C → B 有 3 条边，而 C 从 S 出发 1 条边即可到达。"
          }
        },
        {
          "text": "S → A → C → B",
          "correct": false,
          "why": {
            "en": "A is a dead end; A cannot lead to C. Correct basis: BFS parents: parent[C]=S, parent[B]=C. Backtrack: B ← C ← S → S → C → B (2 edges).",
            "zh": "A 是死胡同，不可能从 A 到 C。正确依据：BFS 父指针：parent[C]=S，parent[B]=C。回溯得 S → C → B（2 条边）。"
          }
        }
      ],
      "steps": {
        "en": [
          "BFS parents: parent[C]=S, parent[B]=C. Backtrack: B ← C ← S → S → C → B (2 edges)."
        ],
        "zh": [
          "BFS 父指针：parent[C]=S，parent[B]=C。回溯得 S → C → B（2 条边）。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "bfs",
      "level": "exam"
    },
    {
      "id": "ext-dfs-structure",
      "source": "Extended",
      "topic": "Graph Search",
      "origin": "extended",
      "stem": "Which data structure does iterative depth-first search (DFS) typically use to hold the frontier?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "Stack (LIFO)",
          "correct": true,
          "why": {
            "en": "DFS goes deepest along the current branch first, which is naturally implemented with a LIFO stack (or recursion).",
            "zh": "DFS 优先沿当前分支向最深处推进，天然适合用后进先出（LIFO）栈（或递归）实现。"
          }
        },
        {
          "text": "Queue (FIFO)",
          "correct": false,
          "why": {
            "en": "A FIFO queue expands shallowest nodes first — that is BFS. Correct basis: DFS frontier: LIFO stack. BFS frontier: FIFO queue. A*: priority queue on f = g + h.",
            "zh": "FIFO 队列先展开最浅节点，那是 BFS。正确依据：DFS 前沿：LIFO 栈；BFS 前沿：FIFO 队列；A*：按 f = g + h 排序的优先队列。"
          }
        },
        {
          "text": "Priority queue by edge cost",
          "correct": false,
          "why": {
            "en": "Ordering by edge cost is Dijkstra / uniform-cost search, not DFS. Correct basis: DFS frontier: LIFO stack. BFS frontier: FIFO queue. A*: priority queue on f = g + h.",
            "zh": "按边代价排序是 Dijkstra / 一致代价搜索，不是 DFS。正确依据：DFS 前沿：LIFO 栈；BFS 前沿：FIFO 队列；A*：按 f = g + h 排序的优先队列。"
          }
        },
        {
          "text": "Hash set only",
          "correct": false,
          "why": {
            "en": "A visited set prevents repeats but cannot by itself order the frontier. Correct basis: DFS frontier: LIFO stack. BFS frontier: FIFO queue. A*: priority queue on f = g + h.",
            "zh": "已访问集合只用于去重，本身不能决定前沿顺序。正确依据：DFS 前沿：LIFO 栈；BFS 前沿：FIFO 队列；A*：按 f = g + h 排序的优先队列。"
          }
        }
      ],
      "steps": {
        "en": [
          "DFS frontier: LIFO stack. BFS frontier: FIFO queue. A*: priority queue on f = g + h."
        ],
        "zh": [
          "DFS 前沿：LIFO 栈；BFS 前沿：FIFO 队列；A*：按 f = g + h 排序的优先队列。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "dfs",
      "level": "foundation"
    },
    {
      "id": "ext-bfs-structure",
      "source": "Extended",
      "topic": "Graph Search",
      "origin": "extended",
      "stem": "Which data structure does breadth-first search (BFS) use for its frontier?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "Queue (FIFO)",
          "correct": true,
          "why": {
            "en": "BFS expands nodes in order of depth, so the oldest generated node is expanded next: FIFO queue.",
            "zh": "BFS 按深度由浅到深展开，先生成的节点先展开，因此使用先进先出（FIFO）队列。"
          }
        },
        {
          "text": "Stack (LIFO)",
          "correct": false,
          "why": {
            "en": "LIFO expands the most recently generated (deepest) node — that is DFS. Correct basis: BFS = FIFO queue → all nodes at depth d are expanded before depth d+1.",
            "zh": "LIFO 会先展开最新生成的（更深的）节点，那是 DFS。正确依据：BFS = FIFO 队列 → 深度 d 的所有节点都在深度 d+1 之前展开。"
          }
        },
        {
          "text": "Priority queue by h only",
          "correct": false,
          "why": {
            "en": "Priority by h alone is greedy best-first search. Correct basis: BFS = FIFO queue → all nodes at depth d are expanded before depth d+1.",
            "zh": "只按 h 排序是贪婪最佳优先搜索。正确依据：BFS = FIFO 队列 → 深度 d 的所有节点都在深度 d+1 之前展开。"
          }
        },
        {
          "text": "Binary search tree",
          "correct": false,
          "why": {
            "en": "A binary search tree is not a frontier policy for graph search. Correct basis: BFS = FIFO queue → all nodes at depth d are expanded before depth d+1.",
            "zh": "二叉搜索树不是图搜索的前沿策略。正确依据：BFS = FIFO 队列 → 深度 d 的所有节点都在深度 d+1 之前展开。"
          }
        }
      ],
      "steps": {
        "en": [
          "BFS = FIFO queue → all nodes at depth d are expanded before depth d+1."
        ],
        "zh": [
          "BFS = FIFO 队列 → 深度 d 的所有节点都在深度 d+1 之前展开。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "bfs",
      "level": "foundation"
    },
    {
      "id": "ext-bfs-shortest-edges",
      "source": "Extended",
      "topic": "Graph Search",
      "origin": "extended",
      "stem": "All edges in a graph have cost 1. What does BFS guarantee about the path it first finds to a goal?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "It has the fewest edges (shortest in steps).",
          "correct": true,
          "why": {
            "en": "BFS expands by depth, so the first time a goal is reached the path uses the minimum number of edges.",
            "zh": "BFS 按深度逐层扩展，第一次到达目标时的路径边数最少。"
          }
        },
        {
          "text": "It always has the lowest total cost for any edge weights.",
          "correct": false,
          "why": {
            "en": "With unequal edge costs, fewest edges does not mean lowest total cost; use A* or Dijkstra.",
            "zh": "当边权不等时，边数最少不等于总代价最小，需要用 A* 或 Dijkstra。"
          }
        },
        {
          "text": "It is always the path with the smallest sum of heuristic values.",
          "correct": false,
          "why": {
            "en": "BFS does not use heuristics at all. Correct basis: BFS with unit costs = shortest path in number of edges (and hence also minimum total cost).",
            "zh": "BFS 完全不使用启发式函数。正确依据：当所有边权为 1 时，边数最少即总代价最小。"
          }
        },
        {
          "text": "It must visit every node before reaching the goal.",
          "correct": false,
          "why": {
            "en": "BFS stops as soon as the goal is expanded; it need not visit every node. Correct basis: BFS with unit costs = shortest path in number of edges (and hence also minimum total cost).",
            "zh": "BFS 在目标展开时即停止，不必遍历所有节点。正确依据：当所有边权为 1 时，边数最少即总代价最小。"
          }
        }
      ],
      "steps": {
        "en": [
          "BFS with unit costs = shortest path in number of edges (and hence also minimum total cost)."
        ],
        "zh": [
          "当所有边权为 1 时，边数最少即总代价最小。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "bfs",
      "level": "foundation"
    },
    {
      "id": "ext-astar-f-def",
      "source": "Extended",
      "topic": "Graph Search",
      "origin": "extended",
      "stem": "In A* search, how is the priority f(n) of a frontier node n defined?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "f(n) = g(n) + h(n)",
          "correct": true,
          "why": {
            "en": "f(n) estimates the total cost of the cheapest solution through n: g(n) is the cost so far and h(n) estimates the remaining cost.",
            "zh": "f(n) 估计经过 n 的最优解总代价：g(n) 是已走代价，h(n) 是剩余代价的估计。"
          }
        },
        {
          "text": "f(n) = g(n) − h(n)",
          "correct": false,
          "why": {
            "en": "Subtracting h would reward nodes whose estimate is large, breaking the total-cost estimate.",
            "zh": "减去 h 会让估计值大的节点反而优先，破坏总代价估计。"
          }
        },
        {
          "text": "f(n) = h(n) only",
          "correct": false,
          "why": {
            "en": "Using h only is greedy best-first search. Correct basis: g(n): actual cost from start to n; h(n): estimated cost from n to goal; f(n)=g(n)+h(n).",
            "zh": "只用 h 是贪婪最佳优先搜索。正确依据：g(n)：起点到 n 的实际代价；h(n)：n 到目标的估计代价；f(n)=g(n)+h(n)。"
          }
        },
        {
          "text": "f(n) = g(n) only",
          "correct": false,
          "why": {
            "en": "Using g only is uniform-cost / Dijkstra search. Correct basis: g(n): actual cost from start to n; h(n): estimated cost from n to goal; f(n)=g(n)+h(n).",
            "zh": "只用 g 是一致代价 / Dijkstra 搜索。正确依据：g(n)：起点到 n 的实际代价；h(n)：n 到目标的估计代价；f(n)=g(n)+h(n)。"
          }
        }
      ],
      "steps": {
        "en": [
          "g(n): actual cost from start to n; h(n): estimated cost from n to goal; f(n)=g(n)+h(n)."
        ],
        "zh": [
          "g(n)：起点到 n 的实际代价；h(n)：n 到目标的估计代价；f(n)=g(n)+h(n)。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "astar",
      "level": "foundation"
    },
    {
      "id": "ext-admissible",
      "source": "Extended",
      "topic": "Graph Search",
      "origin": "extended",
      "stem": "What does it mean for a heuristic h to be admissible?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "h(n) never overestimates the true cost to the goal (h(n) ≤ h*(n)).",
          "correct": true,
          "why": {
            "en": "An admissible heuristic is optimistic: it is a lower bound on the true remaining cost, which lets A* avoid pruning the optimal path.",
            "zh": "可采纳启发式是「乐观」的：它是真实剩余代价的下界，因此 A* 不会误剪最优路径。"
          }
        },
        {
          "text": "h(n) is always exactly equal to h*(n).",
          "correct": false,
          "why": {
            "en": "Exact equality is far stronger than admissibility and rarely available. Correct basis: Admissible: 0 ≤ h(n) ≤ h*(n) for all n (with non-negative costs).",
            "zh": "完全相等比可采纳强得多，实际中几乎无法做到。正确依据：可采纳：对所有 n 有 0 ≤ h(n) ≤ h*(n)（代价非负）。"
          }
        },
        {
          "text": "h(n) never underestimates the true cost to the goal.",
          "correct": false,
          "why": {
            "en": "Never underestimating (overestimating) can cause A* to miss the optimal path.",
            "zh": "绝不高估（即总是高估）会导致 A* 漏掉最优路径。"
          }
        },
        {
          "text": "h(n) is always 0 for every node.",
          "correct": false,
          "why": {
            "en": "h(n) = 0 is trivially admissible (it turns A* into uniform-cost search), but admissibility does not require it.",
            "zh": "h(n)=0 只是可采纳的一个特例（此时 A* 退化为一致代价搜索），并非定义。"
          }
        }
      ],
      "steps": {
        "en": [
          "Admissible: 0 ≤ h(n) ≤ h*(n) for all n (with non-negative costs)."
        ],
        "zh": [
          "可采纳：对所有 n 有 0 ≤ h(n) ≤ h*(n)（代价非负）。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "heuristic",
      "level": "foundation"
    },
    {
      "id": "ext-consistent",
      "source": "Extended",
      "topic": "Graph Search",
      "origin": "extended",
      "stem": "Which inequality defines a consistent (monotonic) heuristic for an edge from n to n' with cost c(n,n')?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "h(n) ≤ c(n, n') + h(n')",
          "correct": true,
          "why": {
            "en": "Consistency is the triangle inequality: the estimated cost from n is at most the step cost plus the estimate at n'.",
            "zh": "一致性即三角不等式：从 n 出发的估计代价不超过一步代价加上 n' 的估计代价。"
          }
        },
        {
          "text": "h(n) ≥ c(n, n') + h(n')",
          "correct": false,
          "why": {
            "en": "The reverse inequality allows overestimation and does not define consistency.",
            "zh": "反向不等式允许高估，不是一致性的定义。"
          }
        },
        {
          "text": "h(n) = c(n, n') + h(n')",
          "correct": false,
          "why": {
            "en": "Exact equality is too strong; consistency is an inequality. Correct basis: Consistency: h(n) ≤ c(n,n') + h(n') for every edge; it implies admissibility when h(goal)=0.",
            "zh": "等式要求过强；一致性是不等式。正确依据：一致性：对每条边 h(n) ≤ c(n,n') + h(n')；当 h(goal)=0 时可推出可采纳性。"
          }
        },
        {
          "text": "h(n) + h(n') ≤ c(n, n')",
          "correct": false,
          "why": {
            "en": "This is neither the standard consistency nor admissibility condition. Correct basis: Consistency: h(n) ≤ c(n,n') + h(n') for every edge; it implies admissibility when h(goal)=0.",
            "zh": "这不是一致性或可采纳性的标准条件。正确依据：一致性：对每条边 h(n) ≤ c(n,n') + h(n')；当 h(goal)=0 时可推出可采纳性。"
          }
        }
      ],
      "steps": {
        "en": [
          "Consistency: h(n) ≤ c(n,n') + h(n') for every edge; it implies admissibility when h(goal)=0."
        ],
        "zh": [
          "一致性：对每条边 h(n) ≤ c(n,n') + h(n')；当 h(goal)=0 时可推出可采纳性。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "heuristic",
      "level": "foundation"
    },
    {
      "id": "ext-visited-once",
      "source": "Extended",
      "topic": "Graph Search",
      "origin": "extended",
      "stem": "The exam says 'in graph search, each state is expanded only once'. Why is a closed/visited set needed?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "To prevent cycles and repeated expansion of the same state.",
          "correct": true,
          "why": {
            "en": "A closed set records already-expanded states so cycles (like S → D → S) do not cause infinite or redundant work.",
            "zh": "已访问集记录已展开的状态，避免 S → D → S 这类环导致无限循环或重复展开。"
          }
        },
        {
          "text": "To make the heuristic admissible.",
          "correct": false,
          "why": {
            "en": "The visited set does not change the heuristic's values. Correct basis: Graph search = tree search + a closed list of expanded states; this guarantees termination on finite state spaces.",
            "zh": "已访问集不会改变启发式函数的值。正确依据：图搜索 = 树搜索 + 已扩展状态集合（closed list），从而在有限状态空间保证终止。"
          }
        },
        {
          "text": "To ensure the frontier is always sorted alphabetically.",
          "correct": false,
          "why": {
            "en": "Alphabetical tie-breaking is a separate rule. Correct basis: Graph search = tree search + a closed list of expanded states; this guarantees termination on finite state spaces.",
            "zh": "字母序平局规则是另一条独立规则。正确依据：图搜索 = 树搜索 + 已扩展状态集合（closed list），从而在有限状态空间保证终止。"
          }
        },
        {
          "text": "To convert an undirected graph into a directed graph.",
          "correct": false,
          "why": {
            "en": "It does not change edge directions. Correct basis: Graph search = tree search + a closed list of expanded states; this guarantees termination on finite state spaces.",
            "zh": "它不会把无向图变成有向图。正确依据：图搜索 = 树搜索 + 已扩展状态集合（closed list），从而在有限状态空间保证终止。"
          }
        }
      ],
      "steps": {
        "en": [
          "Graph search = tree search + a closed list of expanded states; this guarantees termination on finite state spaces."
        ],
        "zh": [
          "图搜索 = 树搜索 + 已扩展状态集合（closed list），从而在有限状态空间保证终止。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "other",
      "level": "foundation"
    },
    {
      "id": "ext-greedy-vs-astar",
      "source": "Extended",
      "topic": "Graph Search",
      "origin": "extended",
      "stem": "What is the key difference between greedy best-first search and A*?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "Greedy orders the frontier by h(n) alone; A* orders by g(n) + h(n).",
          "correct": true,
          "why": {
            "en": "Greedy ignores the cost already paid (g), while A* balances accumulated cost g with estimated remaining cost h.",
            "zh": "贪婪搜索忽略已付出的代价 g，而 A* 同时权衡已走代价 g 与剩余估计 h。"
          }
        },
        {
          "text": "Greedy uses a stack; A* uses a queue.",
          "correct": false,
          "why": {
            "en": "Both use priority-based frontiers, not stack vs queue. Correct basis: Greedy: priority = h(n). A*: priority = f(n) = g(n) + h(n).",
            "zh": "两者都基于优先前沿，不是栈与队列的区别。正确依据：贪婪：优先级 = h(n)；A*：优先级 = f(n) = g(n) + h(n)。"
          }
        },
        {
          "text": "Greedy guarantees the optimal path; A* does not.",
          "correct": false,
          "why": {
            "en": "It is the opposite: A* (with admissible h) is cost-optimal, greedy is not. Correct basis: Greedy: priority = h(n). A*: priority = f(n) = g(n) + h(n).",
            "zh": "恰好相反：A*（h 可采纳时）保证最优，贪婪不保证。正确依据：贪婪：优先级 = h(n)；A*：优先级 = f(n) = g(n) + h(n)。"
          }
        },
        {
          "text": "Greedy cannot use a heuristic; A* can.",
          "correct": false,
          "why": {
            "en": "Greedy best-first is defined by using a heuristic h. Correct basis: Greedy: priority = h(n). A*: priority = f(n) = g(n) + h(n).",
            "zh": "贪婪最佳优先正是以使用启发式 h 为核心。正确依据：贪婪：优先级 = h(n)；A*：优先级 = f(n) = g(n) + h(n)。"
          }
        }
      ],
      "steps": {
        "en": [
          "Greedy: priority = h(n). A*: priority = f(n) = g(n) + h(n)."
        ],
        "zh": [
          "贪婪：优先级 = h(n)；A*：优先级 = f(n) = g(n) + h(n)。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "greedy",
      "level": "foundation"
    },
    {
      "id": "ext-dfs-bfs-complete",
      "source": "Extended",
      "topic": "Graph Search",
      "origin": "extended",
      "stem": "On a finite graph with a visited set, which statement about DFS and BFS completeness is true?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "Both are complete: if a goal is reachable, both will eventually find it.",
          "correct": true,
          "why": {
            "en": "With a visited set preventing infinite cycles, both DFS and BFS explore every reachable state on a finite graph, so both are complete.",
            "zh": "在有限图上使用已访问集避免死循环后，DFS 与 BFS 都会遍历所有可达状态，因此二者都是完备的。"
          }
        },
        {
          "text": "Only BFS is complete; DFS can never be complete.",
          "correct": false,
          "why": {
            "en": "DFS is also complete on finite graphs once repeated states are avoided. Correct basis: Completeness: guaranteed to find a goal if one exists. Finite graph + visited set ⇒ DFS and BFS both complete.",
            "zh": "有限图上只要避免重复状态，DFS 也是完备的。正确依据：完备性：若解存在则必能找到。有限图 + 已访问集 ⇒ DFS 与 BFS 均完备。"
          }
        },
        {
          "text": "Only DFS is complete; BFS can loop forever.",
          "correct": false,
          "why": {
            "en": "BFS is complete and does not loop with a visited set. Correct basis: Completeness: guaranteed to find a goal if one exists. Finite graph + visited set ⇒ DFS and BFS both complete.",
            "zh": "BFS 配合已访问集不会死循环，且是完备的。正确依据：完备性：若解存在则必能找到。有限图 + 已访问集 ⇒ DFS 与 BFS 均完备。"
          }
        },
        {
          "text": "Neither is complete unless a heuristic is used.",
          "correct": false,
          "why": {
            "en": "Completeness does not require a heuristic; tree search without a visited set can fail on infinite/cyclic spaces.",
            "zh": "完备性不需要启发式；不带已访问集的树搜索才可能在环/无限空间失败。"
          }
        }
      ],
      "steps": {
        "en": [
          "Completeness: guaranteed to find a goal if one exists. Finite graph + visited set ⇒ DFS and BFS both complete."
        ],
        "zh": [
          "完备性：若解存在则必能找到。有限图 + 已访问集 ⇒ DFS 与 BFS 均完备。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "dfs",
      "level": "foundation"
    },
    {
      "id": "ext-astar-h-zero",
      "source": "Extended",
      "topic": "Graph Search",
      "origin": "extended",
      "stem": "If A* is run with h(n) = 0 for every node, which algorithm does it become equivalent to?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "Uniform-cost search (Dijkstra's algorithm)",
          "correct": true,
          "why": {
            "en": "With h = 0, f(n) = g(n), so the frontier is ordered purely by accumulated path cost — exactly uniform-cost / Dijkstra.",
            "zh": "当 h=0 时 f(n)=g(n)，前沿完全按累计路径代价排序，即一致代价 / Dijkstra 算法。"
          }
        },
        {
          "text": "Greedy best-first search",
          "correct": false,
          "why": {
            "en": "Greedy orders by h, which is 0 everywhere here, not by g.",
            "zh": "贪婪按 h 排序；此处 h 恒为 0，不是按 g 排序。"
          }
        },
        {
          "text": "Depth-first search",
          "correct": false,
          "why": {
            "en": "DFS orders by recency, not by g. Correct basis: f(n) = g(n) + 0 = g(n) → expand the node with smallest g(n) first = Dijkstra / uniform-cost search.",
            "zh": "DFS 按最近生成优先，不按 g。正确依据：f(n) = g(n) + 0 = g(n) → 优先展开 g 最小的节点 = Dijkstra / 一致代价搜索。"
          }
        },
        {
          "text": "Breadth-first search on any edge weights",
          "correct": false,
          "why": {
            "en": "BFS orders by depth; with unequal edge costs that differs from ordering by g.",
            "zh": "BFS 按深度排序；边权不等时与按 g 排序不同。"
          }
        }
      ],
      "steps": {
        "en": [
          "f(n) = g(n) + 0 = g(n) → expand the node with smallest g(n) first = Dijkstra / uniform-cost search."
        ],
        "zh": [
          "f(n) = g(n) + 0 = g(n) → 优先展开 g 最小的节点 = Dijkstra / 一致代价搜索。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "astar",
      "level": "foundation"
    },
    {
      "id": "ext-greedy-path-cost",
      "source": "Extended",
      "topic": "Graph Search",
      "origin": "extended",
      "stem": "A greedy best-first search returns a path. Which claim is safest?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "The path may be more expensive than the optimal path, because g is ignored.",
          "correct": true,
          "why": {
            "en": "Greedy only minimises estimated distance to the goal; ignoring g can lead to a costly detour.",
            "zh": "贪婪搜索只最小化到目标的估计距离；忽略 g 可能绕出一条高代价路径。"
          }
        },
        {
          "text": "The path is always the cheapest possible.",
          "correct": false,
          "why": {
            "en": "Cost-optimality is a property of A* with admissible h, not greedy. Correct basis: In the 2024/25 graph, greedy takes S → D → E with cost 11 while the optimal path S → A → C → E costs 8.",
            "zh": "代价最优是 A*（h 可采纳时）的性质，贪婪不具备。正确依据：以 2024/25 图为例，贪婪走 S → D → E 代价 11，而最优路径 S → A → C → E 仅 8。"
          }
        },
        {
          "text": "The path always has the fewest edges.",
          "correct": false,
          "why": {
            "en": "Fewest edges is guaranteed by BFS (unit costs), not greedy. Correct basis: In the 2024/25 graph, greedy takes S → D → E with cost 11 while the optimal path S → A → C → E costs 8.",
            "zh": "边数最少是 BFS（单位边权）的保证，不是贪婪的。正确依据：以 2024/25 图为例，贪婪走 S → D → E 代价 11，而最优路径 S → A → C → E 仅 8。"
          }
        },
        {
          "text": "The path never expands the goal node.",
          "correct": false,
          "why": {
            "en": "Greedy terminates when it expands the goal node, like the other graph searches.",
            "zh": "贪婪同样在展开目标节点时终止。"
          }
        }
      ],
      "steps": {
        "en": [
          "In the 2024/25 graph, greedy takes S → D → E with cost 11 while the optimal path S → A → C → E costs 8."
        ],
        "zh": [
          "以 2024/25 图为例，贪婪走 S → D → E 代价 11，而最优路径 S → A → C → E 仅 8。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "greedy",
      "level": "foundation"
    },
    {
      "id": "ext-bfs-parent",
      "source": "Extended",
      "topic": "Graph Search",
      "origin": "extended",
      "stem": "In BFS graph search, how is the returned path reconstructed after the goal is found?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "Follow parent pointers backwards from the goal to the start, then reverse.",
          "correct": true,
          "why": {
            "en": "Each node records the parent that first generated it; backtracking from the goal gives the path.",
            "zh": "每个节点记录首次生成它的父节点；从目标回溯即可得到路径。"
          }
        },
        {
          "text": "Re-run DFS from the goal to the start.",
          "correct": false,
          "why": {
            "en": "Re-running DFS would produce a different path and is unnecessary. Correct basis: Store parent[child] = node when first discovered; goal → parent[goal] → ... → start, then reverse.",
            "zh": "重新跑 DFS 会得到不同路径，而且完全没必要。正确依据：首次发现时记录 parent[child]=node；从 goal 沿父指针回到 start 再反转。"
          }
        },
        {
          "text": "Pick the neighbour of the goal with the smallest edge cost.",
          "correct": false,
          "why": {
            "en": "The smallest-cost neighbour ignores the BFS parent chain and may not even be the goal's BFS parent.",
            "zh": "选最小边权邻居忽略 BFS 父链，甚至可能不是目标的真实 BFS 父节点。"
          }
        },
        {
          "text": "Sort all expanded nodes alphabetically.",
          "correct": false,
          "why": {
            "en": "Sorting node names has nothing to do with path reconstruction. Correct basis: Store parent[child] = node when first discovered; goal → parent[goal] → ... → start, then reverse.",
            "zh": "按字母排序与路径重建无关。正确依据：首次发现时记录 parent[child]=node；从 goal 沿父指针回到 start 再反转。"
          }
        }
      ],
      "steps": {
        "en": [
          "Store parent[child] = node when first discovered; goal → parent[goal] → ... → start, then reverse."
        ],
        "zh": [
          "首次发现时记录 parent[child]=node；从 goal 沿父指针回到 start 再反转。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "bfs",
      "level": "foundation"
    },
    {
      "id": "ext-dfs-order-example",
      "source": "Extended",
      "topic": "Graph Search",
      "origin": "extended",
      "stem": "A tiny graph has adj(S) = [B, A] and adj(A) = [C], adj(B) = [C]. With DFS taking neighbours in listed order, which node is visited second?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "B",
          "correct": true,
          "why": {
            "en": "DFS takes the first entry of adj(S), which is B, so the visited order starts S, B.",
            "zh": "DFS 取 adj(S) 的第一项 B，因此访问顺序以 S, B 开头。"
          }
        },
        {
          "text": "A",
          "correct": false,
          "why": {
            "en": "A is second in adj(S), so it is visited after B has been fully explored. Correct basis: Order: visit S → first successor B (listed first) → then explore B's branch.",
            "zh": "A 在 adj(S) 中排第二，需等 B 分支探索完才轮到。正确依据：顺序：访问 S → 第一个后继 B（列表首项）→ 再深入 B 的分支。"
          }
        },
        {
          "text": "C",
          "correct": false,
          "why": {
            "en": "C is reached from B or A, so it cannot be second. Correct basis: Order: visit S → first successor B (listed first) → then explore B's branch.",
            "zh": "C 需经 B 或 A 到达，不可能第二个访问。正确依据：顺序：访问 S → 第一个后继 B（列表首项）→ 再深入 B 的分支。"
          }
        },
        {
          "text": "S",
          "correct": false,
          "why": {
            "en": "S is already visited first. Correct basis: Order: visit S → first successor B (listed first) → then explore B's branch.",
            "zh": "S 是第一个已访问的节点。正确依据：顺序：访问 S → 第一个后继 B（列表首项）→ 再深入 B 的分支。"
          }
        }
      ],
      "steps": {
        "en": [
          "Order: visit S → first successor B (listed first) → then explore B's branch."
        ],
        "zh": [
          "顺序：访问 S → 第一个后继 B（列表首项）→ 再深入 B 的分支。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "dfs",
      "level": "foundation"
    },
    {
      "id": "ext-bfs-order-example",
      "source": "Extended",
      "topic": "Graph Search",
      "origin": "extended",
      "stem": "A tiny graph has adj(S) = [B, A] and adj(A) = [C], adj(B) = [C]. With BFS taking neighbours in listed order, which node is visited third?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "A",
          "correct": true,
          "why": {
            "en": "BFS visits S, then enqueues B and A; C is enqueued only when B is expanded (behind A), so the third visited node is A.",
            "zh": "BFS 先访问 S，B、A 依次入队；访问 B 时 C 入队到末尾，因此第三个出队访问的是 A。"
          }
        },
        {
          "text": "C",
          "correct": false,
          "why": {
            "en": "C is enqueued only when B is expanded, so it goes behind A in the queue and is visited fourth.",
            "zh": "C 在展开 B 时才入队，排在 A 之后，因此第四个访问。"
          }
        },
        {
          "text": "B",
          "correct": false,
          "why": {
            "en": "B is visited second, not third. Correct basis: Queue: [S] → visit S, enqueue B, A → [B, A] → visit B, enqueue C → [A, C] → visit A (third).",
            "zh": "B 是第二个访问，不是第三个。正确依据：队列：[S] → 访问 S，B、A 入队 → [B, A] → 访问 B，C 入队 → [A, C] → 访问 A（第三个）。"
          }
        },
        {
          "text": "S",
          "correct": false,
          "why": {
            "en": "S is visited first. Correct basis: Queue: [S] → visit S, enqueue B, A → [B, A] → visit B, enqueue C → [A, C] → visit A (third).",
            "zh": "S 是第一个访问。正确依据：队列：[S] → 访问 S，B、A 入队 → [B, A] → 访问 B，C 入队 → [A, C] → 访问 A（第三个）。"
          }
        }
      ],
      "steps": {
        "en": [
          "Queue: [S] → visit S, enqueue B, A → [B, A] → visit B, enqueue C → [A, C] → visit A (third)."
        ],
        "zh": [
          "队列：[S] → 访问 S，B、A 入队 → [B, A] → 访问 B，C 入队 → [A, C] → 访问 A（第三个）。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "bfs",
      "level": "foundation"
    },
    {
      "id": "ext-goal-test-timing",
      "source": "Extended",
      "topic": "Graph Search",
      "origin": "extended",
      "stem": "In the graph-search formulation used in these exams, when is the goal test normally applied?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "When a state is selected for expansion (popped from the frontier).",
          "correct": true,
          "why": {
            "en": "In standard graph search, a state is tested for being the goal when it is popped/expanded, so its parent chain is fixed.",
            "zh": "标准图搜索在节点出队/被展开时进行目标测试，此时其父链已确定。"
          }
        },
        {
          "text": "Only when a state is first generated as a successor.",
          "correct": false,
          "why": {
            "en": "Testing on generation is an optional early-goal-test variant; the exam wording asks for the expansion order and path returned.",
            "zh": "生成时测试是可选的提前目标测试变体；题目按展开顺序定义搜索过程。"
          }
        },
        {
          "text": "Only after every node in the graph has been expanded.",
          "correct": false,
          "why": {
            "en": "Graph search stops as soon as the goal is expanded, not after exhausting the graph.",
            "zh": "图搜索在目标展开时即停止，不会遍历整张图。"
          }
        },
        {
          "text": "Before the start state is added to the frontier.",
          "correct": false,
          "why": {
            "en": "The start node may itself be the goal, so testing before starting would miss that case.",
            "zh": "起始节点本身可能就是目标，不能在开始前就排除它。"
          }
        }
      ],
      "steps": {
        "en": [
          "Loop: pop lowest-priority node from frontier → if it is the goal, return path → else expand and add unseen successors."
        ],
        "zh": [
          "循环：从前沿取出优先级最高的节点 → 若是目标则返回路径 → 否则展开并将未访问后继加入前沿。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "other",
      "level": "foundation"
    },
    {
      "id": "ext-heuristic-consistency-c24",
      "source": "Extended",
      "topic": "Graph Search",
      "origin": "extended",
      "stem": "In the 2024/25 graph, check the edge C → E (cost 2) with h(C) = 2 and h(E) = 0. Does it satisfy consistency h(n) ≤ c + h(n')?",
      "code": null,
      "diagram": "g24",
      "options": [
        {
          "text": "Yes, because 2 ≤ 2 + 0.",
          "correct": true,
          "why": {
            "en": "Consistency compares only heuristic values and the single-step cost: h(C)=2 ≤ c(C,E)+h(E)=2+0=2 holds with equality.",
            "zh": "一致性只比较启发值与单步代价：h(C)=2 ≤ c(C,E)+h(E)=2+0=2，等号成立即满足。"
          }
        },
        {
          "text": "No, because 2 > 2 + 0.",
          "correct": false,
          "why": {
            "en": "2 ≤ 2 is true, not false.",
            "zh": "2 ≤ 2 成立，不是不成立。"
          }
        },
        {
          "text": "No, because h(E) must equal the edge cost 2.",
          "correct": false,
          "why": {
            "en": "h(goal)=0 is standard; it need not equal an incoming edge cost.",
            "zh": "目标节点的 h=0 是常规设定，不必等于入边代价。"
          }
        },
        {
          "text": "The condition cannot be checked without knowing g(C).",
          "correct": false,
          "why": {
            "en": "Consistency is independent of g-values — that is the point of the local condition.",
            "zh": "一致性是局部条件，与 g 值无关。"
          }
        }
      ],
      "steps": {
        "en": [
          "c(C,E) + h(E) = 2 + 0 = 2; h(C) = 2 ≤ 2 ✓ (equality is allowed)."
        ],
        "zh": [
          "c(C,E)+h(E)=2+0=2；h(C)=2 ≤ 2 ✓（允许取等号）。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "heuristic",
      "level": "foundation"
    },
    {
      "id": "ext-heuristic-consistency-c24-b",
      "source": "Extended",
      "topic": "Graph Search",
      "origin": "extended",
      "stem": "In the 2024/25 graph, check the edge S → D (cost 6) with h(S) = 6 and h(D) = 1. Does consistency h(n) ≤ c + h(n') hold on this edge?",
      "code": null,
      "diagram": "g24",
      "options": [
        {
          "text": "Yes, because 6 ≤ 6 + 1 = 7.",
          "correct": true,
          "why": {
            "en": "Consistency needs h(S) ≤ c(S,D) + h(D); here 6 ≤ 6 + 1 = 7, so the condition holds.",
            "zh": "一致性要求 h(S) ≤ c(S,D) + h(D)；这里 6 ≤ 6 + 1 = 7，条件成立。"
          }
        },
        {
          "text": "No, because h(S) is larger than h(D).",
          "correct": false,
          "why": {
            "en": "Seeing h(S) > h(D) alone does not violate consistency; the step cost is added on the right-hand side (6 ≤ 7).",
            "zh": "仅凭 h(S) > h(D) 不能判定违反一致性，右侧还要加上单步代价（6 ≤ 7）。"
          }
        },
        {
          "text": "No, because h(S) must be 0 at the start state.",
          "correct": false,
          "why": {
            "en": "The start state's h need not be 0; only the goal normally has h(goal)=0.",
            "zh": "起始节点的 h 不必为 0；通常只有目标节点 h=0。"
          }
        },
        {
          "text": "Yes, because h(S) + h(D) equals the edge cost 6.",
          "correct": false,
          "why": {
            "en": "6 + 1 = 7 ≠ 6, so that equality is false (though the inequality still holds).",
            "zh": "6 + 1 = 7 ≠ 6，等式不成立（但不等式成立）。"
          }
        }
      ],
      "steps": {
        "en": [
          "h(S) = 6, c(S,D) = 6, h(D) = 1 → RHS = c + h(D) = 7 → 6 ≤ 7 holds."
        ],
        "zh": [
          "h(S)=6，c(S,D)=6，h(D)=1 → 右侧 = 7 → 6 ≤ 7 成立。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "heuristic",
      "level": "foundation"
    },
    {
      "id": "bn24-21-arcs-true",
      "source": "2024/25 Final · Q2.1(a)",
      "topic": "Bayesian Networks",
      "origin": "past",
      "stem": "Consider the factorisation P(A) P(B) P(C | A, B) P(D | C) P(E | B, C). Which set of directed arcs does this Bayesian network contain?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "A→C, B→C, C→D, B→E, C→E",
          "correct": true,
          "why": {
            "en": "Each conditional factor X | Parents lists the incoming arcs into X: C has parents {A,B}, D has {C}, E has {B,C}.",
            "zh": "每个条件因子 X | Parents 表示指向 X 的入边：C 的父母为 {A,B}，D 为 {C}，E 为 {B,C}；再加上根节点 P(A)、P(B)。"
          }
        },
        {
          "text": "A→C, B→C, B→D, C→E, D→E",
          "correct": false,
          "why": {
            "en": "P(D | C) means C→D, not B→D; and P(E | B, C) means B→E, not D→E.",
            "zh": "P(D | C) 表示 C→D 而非 B→D；P(E | B, C) 表示 B→E 而非 D→E。"
          }
        },
        {
          "text": "C→A, C→B, D→C, E→B, E→C",
          "correct": false,
          "why": {
            "en": "Arcs point from parents in the conditioning set to the child, not backwards.",
            "zh": "弧的方向是从条件集中的父母指向子节点，不能反向。"
          }
        },
        {
          "text": "A→C, B→C, C→D, C→E, D→E",
          "correct": false,
          "why": {
            "en": "The factor P(E | B, C) explicitly gives B→E; this option replaces it with D→E.",
            "zh": "P(E | B, C) 明确包含 B→E，该选项误换成 D→E。"
          }
        }
      ],
      "steps": {
        "en": [
          "Roots: A, B. P(C | A, B) ⇒ A→C, B→C. P(D | C) ⇒ C→D. P(E | B, C) ⇒ B→E, C→E."
        ],
        "zh": [
          "根节点 A、B；P(C|A,B) ⇒ A→C、B→C；P(D|C) ⇒ C→D；P(E|B,C) ⇒ B→E、C→E。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "arc",
      "level": "exam"
    },
    {
      "id": "bn24-21-statement",
      "source": "2024/25 Final · Q2.1(a)",
      "topic": "Bayesian Networks",
      "origin": "past",
      "stem": "For the factorisation P(A) P(B) P(C | A, B) P(D | C) P(E | B, C), which statements are correct? Select all that apply.",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "A and B are root nodes (they have no parents).",
          "correct": true,
          "why": {
            "en": "P(A) and P(B) are unconditional, so A and B have no incoming arcs.",
            "zh": "P(A)、P(B) 是无条件因子，因此 A、B 没有入边，是根节点。"
          }
        },
        {
          "text": "The arcs are A→C, B→C, C→D, B→E and C→E, with no other arcs.",
          "correct": true,
          "why": {
            "en": "Reading parents from each factor gives exactly those five arcs; the graph is acyclic.",
            "zh": "从各因子读出父母集恰好得到这五条弧，且图无环。"
          }
        },
        {
          "text": "There is an additional arc D→E because P(E | B, C) depends on D.",
          "correct": false,
          "why": {
            "en": "False: E's parents are B and C only; D does not appear in P(E | B, C). Correct basis: No arc enters A or B, so the graph is a DAG with exactly those 5 arcs.",
            "zh": "错误：E 的父母只有 B、C，P(E|B,C) 中不含 D。正确依据：没有边指回 A、B，因此该图是无环图，且恰好只有这 5 条弧。"
          }
        },
        {
          "text": "The graph contains a directed cycle A→C→B→A.",
          "correct": false,
          "why": {
            "en": "False: A and B are roots, so no arc points into A or B; all edges go forward to C, D, E.",
            "zh": "错误：A、B 是根节点，没有指向它们的边；所有边都朝向 C、D、E。"
          }
        }
      ],
      "steps": {
        "en": [
          "P(A), P(B) ⇒ roots A and B.",
          "P(C|A,B) ⇒ A→C, B→C; P(D|C) ⇒ C→D; P(E|B,C) ⇒ B→E, C→E.",
          "No arc enters A or B, so the graph is a DAG with exactly those 5 arcs."
        ],
        "zh": [
          "P(A)、P(B) ⇒ A、B 为根节点。",
          "P(C|A,B) ⇒ A→C、B→C；P(D|C) ⇒ C→D；P(E|B,C) ⇒ B→E、C→E。",
          "没有边指回 A、B，因此该图是无环图，且恰好只有这 5 条弧。"
        ]
      },
      "key": {
        "en": "Each conditional factor adds arcs from its conditioning variables to the conditioned variable; root factors P(A), P(B) have no parents.",
        "zh": "每个条件因子从条件变量向被条件变量连弧；根因子 P(A)、P(B) 没有父母。"
      },
      "multi": true,
      "paper": "2024/25 Final",
      "stratum": "factor",
      "level": "challenge"
    },
    {
      "id": "bn24-21-cycle",
      "source": "2024/25 Final · Q2.1(b)",
      "topic": "Bayesian Networks",
      "origin": "past",
      "stem": "For P(A | B) P(B | C) P(C | D) P(D | A), which statements are correct? Select all that apply.",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "The factors imply the arcs B→A, C→B, D→C and A→D.",
          "correct": true,
          "why": {
            "en": "P(X | Y) creates the arc Y→X, giving B→A, C→B, D→C and A→D.",
            "zh": "P(X|Y) 对应弧 Y→X，因此得到 B→A、C→B、D→C、A→D。"
          }
        },
        {
          "text": "These arcs form the directed cycle A→D→C→B→A, so the product is not a valid BN.",
          "correct": true,
          "why": {
            "en": "A BN must be a DAG; following A→D→C→B→A returns to A, so no DAG exists for this factorisation.",
            "zh": "BN 必须是有向无环图（DAG）；A→D→C→B→A 回到起点 A，故该乘积不是合法 BN。"
          }
        },
        {
          "text": "Every factor is a conditional probability, so the product is automatically a valid BN joint distribution.",
          "correct": false,
          "why": {
            "en": "False: one factor per variable is not enough — the implied graph must also be acyclic.",
            "zh": "错误：每个变量各有一个条件因子并不足够，所对应的图还必须无环。"
          }
        },
        {
          "text": "The graph is acyclic because each factor contains exactly two variables.",
          "correct": false,
          "why": {
            "en": "False: a four-node ring of two-variable factors still forms a directed cycle.",
            "zh": "错误：四个双变量因子首尾相接依然构成有向环。"
          }
        }
      ],
      "steps": {
        "en": [
          "P(A|B) ⇒ B→A; P(B|C) ⇒ C→B; P(C|D) ⇒ D→C; P(D|A) ⇒ A→D.",
          "Following the arcs: A → D → C → B → A, a directed cycle.",
          "A valid BN joint distribution requires a DAG, so this product is invalid."
        ],
        "zh": [
          "P(A|B) ⇒ B→A；P(B|C) ⇒ C→B；P(C|D) ⇒ D→C；P(D|A) ⇒ A→D。",
          "顺弧追踪得 A → D → C → B → A，构成有向环。",
          "合法 BN 的联合分布必须对应 DAG，因此该乘积非法。"
        ]
      },
      "key": {
        "en": "P(X|Y) means Y→X; always check the implied graph for cycles before calling a product a BN.",
        "zh": "P(X|Y) 表示 Y→X；判断因子乘积是否为 BN 前必须检查是否存在有向环。"
      },
      "multi": true,
      "paper": "2024/25 Final",
      "stratum": "cycle",
      "level": "challenge"
    },
    {
      "id": "bn24-c-prior",
      "source": "2024/25 Final · Q2.2(c)",
      "topic": "Bayesian Networks",
      "origin": "past",
      "stem": "In the 2024/25 Bayesian network, what is P(¬A)?",
      "code": null,
      "diagram": "bn24",
      "options": [
        {
          "text": "0.9",
          "correct": true,
          "why": {
            "en": "P(A) = 0.1, so the complement P(¬A) = 1 − 0.1 = 0.9.",
            "zh": "P(A) = 0.1，因此补事件 P(¬A) = 1 − 0.1 = 0.9。"
          }
        },
        {
          "text": "0.1",
          "correct": false,
          "why": {
            "en": "0.1 is P(A), not P(¬A).",
            "zh": "0.1 是 P(A)，不是 P(¬A)。"
          }
        },
        {
          "text": "0.5",
          "correct": false,
          "why": {
            "en": "0.5 is P(B).",
            "zh": "0.5 是 P(B)。"
          }
        },
        {
          "text": "0.2",
          "correct": false,
          "why": {
            "en": "0.2 is P(C | ¬A).",
            "zh": "0.2 是 P(C | ¬A)。"
          }
        }
      ],
      "steps": {
        "en": [
          "P(¬A) = 1 − P(A) = 1 − 0.1 = 0.9."
        ],
        "zh": [
          "P(¬A) = 1 − 0.1 = 0.9。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "prior",
      "level": "exam"
    },
    {
      "id": "bn24-c-D-factor",
      "source": "2024/25 Final · Q2.2(c)",
      "topic": "Bayesian Networks",
      "origin": "past",
      "stem": "For P(¬A, B, C, ¬D) in the 2024/25 network, which factor gives P(¬D | ¬A, B)?",
      "code": null,
      "diagram": "bn24",
      "options": [
        {
          "text": "1 − 0.6 = 0.4",
          "correct": true,
          "why": {
            "en": "P(D | ¬A, B) = 0.6, hence P(¬D | ¬A, B) = 1 − 0.6 = 0.4.",
            "zh": "P(D | ¬A, B) = 0.6，因此 P(¬D | ¬A, B) = 1 − 0.6 = 0.4。"
          }
        },
        {
          "text": "0.6",
          "correct": false,
          "why": {
            "en": "0.6 is P(D | ¬A, B), the probability of D, not ¬D.",
            "zh": "0.6 是 P(D|¬A,B)，即 D 为真的概率，不是 ¬D。"
          }
        },
        {
          "text": "1 − 0.9 = 0.1",
          "correct": false,
          "why": {
            "en": "0.1 = 1−0.9 uses the row for (A, B) instead of (¬A, B).",
            "zh": "0.1 = 1−0.9 用错了 (A,B) 行。"
          }
        },
        {
          "text": "1 − 0.7 = 0.3",
          "correct": false,
          "why": {
            "en": "0.3 = 1−0.7 uses the row for (A, ¬B) instead of (¬A, B).",
            "zh": "0.3 = 1−0.7 用错了 (A,¬B) 行。"
          }
        }
      ],
      "steps": {
        "en": [
          "The BN factorises as P(A)P(B)P(C|A)P(D|A,B).",
          "For (¬A, B): P(A)=0.1→P(¬A)=0.9, P(B)=0.5, P(C|¬A)=0.2, P(¬D|¬A,B)=1−0.6=0.4."
        ],
        "zh": [
          "联合分布分解为 P(A)P(B)P(C|A)P(D|A,B)。",
          "在 (¬A,B) 下：P(¬A)=0.9，P(B)=0.5，P(C|¬A)=0.2，P(¬D|¬A,B)=1−0.6=0.4。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "factor",
      "level": "exam"
    },
    {
      "id": "bn24-c-joint",
      "source": "2024/25 Final · Q2.2(c)",
      "topic": "Bayesian Networks",
      "origin": "past",
      "stem": "Compute P(¬A, B, C, ¬D) for the 2024/25 Bayesian network.",
      "code": null,
      "diagram": "bn24",
      "options": [
        {
          "text": "0.036",
          "correct": true,
          "why": {
            "en": "0.9 × 0.5 × 0.2 × 0.4 = 0.036.",
            "zh": "0.9 × 0.5 × 0.2 × 0.4 = 0.036。"
          }
        },
        {
          "text": "0.054",
          "correct": false,
          "why": {
            "en": "0.054 uses P(D|¬A,B)=0.6 instead of P(¬D|¬A,B)=0.4.",
            "zh": "0.054 错用了 P(D|¬A,B)=0.6，没有取 ¬D 的补概率 0.4。"
          }
        },
        {
          "text": "0.09",
          "correct": false,
          "why": {
            "en": "0.09 forgets the final factor P(¬D|¬A,B)=0.4.",
            "zh": "0.09 漏乘了最后的 P(¬D|¬A,B)=0.4。"
          }
        },
        {
          "text": "0.064",
          "correct": false,
          "why": {
            "en": "0.064 uses an incorrect C or D conditional probability.",
            "zh": "0.064 使用了错误的 C 或 D 条件概率。"
          }
        }
      ],
      "steps": {
        "en": [
          "P(¬A,B,C,¬D) = P(¬A) · P(B) · P(C|¬A) · P(¬D|¬A,B)",
          "= 0.9 × 0.5 × 0.2 × (1 − 0.6) = 0.9 × 0.5 × 0.2 × 0.4 = 0.036."
        ],
        "zh": [
          "P(¬A,B,C,¬D) = P(¬A)·P(B)·P(C|¬A)·P(¬D|¬A,B)",
          "= 0.9 × 0.5 × 0.2 × (1−0.6) = 0.036。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "joint",
      "level": "exam"
    },
    {
      "id": "bn24-d-numerator",
      "source": "2024/25 Final · Q2.2(d)",
      "topic": "Bayesian Networks",
      "origin": "past",
      "stem": "For P(A | B, C, D) in the 2024/25 network, what is the numerator P(A, B, C, D)?",
      "code": null,
      "diagram": "bn24",
      "options": [
        {
          "text": "0.0315",
          "correct": true,
          "why": {
            "en": "P(A,B,C,D) = P(A)P(B)P(C|A)P(D|A,B) = 0.1 × 0.5 × 0.7 × 0.9 = 0.0315.",
            "zh": "P(A,B,C,D) = 0.1 × 0.5 × 0.7 × 0.9 = 0.0315。"
          }
        },
        {
          "text": "0.054",
          "correct": false,
          "why": {
            "en": "0.054 is the competing term P(¬A,B,C,D) = 0.9×0.5×0.2×0.6.",
            "zh": "0.054 是另一项 P(¬A,B,C,D)=0.9×0.5×0.2×0.6。"
          }
        },
        {
          "text": "0.0855",
          "correct": false,
          "why": {
            "en": "0.0855 is the denominator P(B,C,D) = 0.0315 + 0.054.",
            "zh": "0.0855 是分母 P(B,C,D)=0.0315+0.054。"
          }
        },
        {
          "text": "0.031",
          "correct": false,
          "why": {
            "en": "0.031 is a rounding/truncation error; the exact product is 0.0315.",
            "zh": "0.031 是截位错误，精确乘积为 0.0315。"
          }
        }
      ],
      "steps": {
        "en": [
          "Numerator = P(A,B,C,D) = 0.1 × 0.5 × 0.7 × 0.9 = 0.0315."
        ],
        "zh": [
          "分子 = P(A,B,C,D) = 0.1 × 0.5 × 0.7 × 0.9 = 0.0315。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "numerator",
      "level": "exam"
    },
    {
      "id": "bn24-d-denominator",
      "source": "2024/25 Final · Q2.2(d)",
      "topic": "Bayesian Networks",
      "origin": "past",
      "stem": "For P(A | B, C, D) in the 2024/25 network, what is P(B, C, D) (the denominator)?",
      "code": null,
      "diagram": "bn24",
      "options": [
        {
          "text": "0.0855",
          "correct": true,
          "why": {
            "en": "P(B,C,D) = P(A,B,C,D) + P(¬A,B,C,D) = 0.0315 + 0.054 = 0.0855.",
            "zh": "P(B,C,D) = P(A,B,C,D) + P(¬A,B,C,D) = 0.0315 + 0.054 = 0.0855。"
          }
        },
        {
          "text": "0.0315",
          "correct": false,
          "why": {
            "en": "0.0315 is only the case A=true; the denominator must marginalise over A.",
            "zh": "0.0315 只涵盖 A 为真，分母需对 A 求和。"
          }
        },
        {
          "text": "0.054",
          "correct": false,
          "why": {
            "en": "0.054 is only the case A=false.",
            "zh": "0.054 只涵盖 A 为假。"
          }
        },
        {
          "text": "0.1",
          "correct": false,
          "why": {
            "en": "0.1 is the prior P(A), not P(B,C,D).",
            "zh": "0.1 是先验 P(A)，不是 P(B,C,D)。"
          }
        }
      ],
      "steps": {
        "en": [
          "Marginalise over the unobserved A: P(B,C,D) = P(A,B,C,D) + P(¬A,B,C,D).",
          "P(¬A,B,C,D) = 0.9 × 0.5 × 0.2 × 0.6 = 0.054.",
          "Denominator = 0.0315 + 0.054 = 0.0855."
        ],
        "zh": [
          "对未观测变量 A 边缘化：P(B,C,D) = P(A,B,C,D) + P(¬A,B,C,D)。",
          "P(¬A,B,C,D) = 0.9 × 0.5 × 0.2 × 0.6 = 0.054。",
          "分母 = 0.0315 + 0.054 = 0.0855。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "denominator",
      "level": "challenge"
    },
    {
      "id": "bn24-d-final",
      "source": "2024/25 Final · Q2.2(d)",
      "topic": "Bayesian Networks",
      "origin": "past",
      "stem": "Compute P(A | B, C, D) for the 2024/25 Bayesian network (to 3 decimal places).",
      "code": null,
      "diagram": "bn24",
      "options": [
        {
          "text": "0.368",
          "correct": true,
          "why": {
            "en": "0.0315 / 0.0855 ≈ 0.3684 → 0.368 (to 3 d.p.). Note that observing D=1 and C=1 lowers P(A) from 0.1 because ¬A explains them well.",
            "zh": "0.0315 / 0.0855 ≈ 0.3684 → 0.368（保留三位小数）。注意观测到 C=1、D=1 反而降低了 A 的后验，因为 ¬A 也能很好地解释它们（ explaining away）。"
          }
        },
        {
          "text": "0.583",
          "correct": false,
          "why": {
            "en": "0.583 ≈ 0.054/0.0926 is not the correct ratio of the two cases; the correct ratio is 0.0315/(0.0315+0.054).",
            "zh": "0.583 不是 0.0315 与 0.054 的正确归一化比例。"
          }
        },
        {
          "text": "0.632",
          "correct": false,
          "why": {
            "en": "0.632 is close to 1 − 0.368, i.e. P(¬A | B,C,D), not P(A | B,C,D).",
            "zh": "0.632 接近 1−0.368，即 P(¬A|B,C,D)，而非 P(A|B,C,D)。"
          }
        },
        {
          "text": "0.315",
          "correct": false,
          "why": {
            "en": "0.315 is just the numerator 0.0315 without dividing by 0.0855.",
            "zh": "0.315 只是分子 0.0315，忘记除以分母 0.0855。"
          }
        }
      ],
      "steps": {
        "en": [
          "P(A|B,C,D) = P(A,B,C,D) / P(B,C,D) = 0.0315 / 0.0855 ≈ 0.3684.",
          "Sanity check: P(¬A|B,C,D) = 0.054/0.0855 ≈ 0.6316, and 0.3684 + 0.6316 = 1."
        ],
        "zh": [
          "P(A|B,C,D) = 0.0315 / 0.0855 ≈ 0.3684。",
          "校验：P(¬A|B,C,D) = 0.054/0.0855 ≈ 0.6316，两者之和为 1。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "final",
      "level": "exam"
    },
    {
      "id": "bn26-21-valid",
      "source": "2025/26 Final · Q2.1",
      "topic": "Bayesian Networks",
      "origin": "past",
      "stem": "For P(C | A, B) P(D | B) P(A) P(B) P(E) P(A | C, D, E), which statements are correct? Select all that apply.",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "P(C|A,B) implies A→C and B→C, and P(D|B) implies B→D.",
          "correct": true,
          "why": {
            "en": "The conditioning variables in each factor are the parents of the conditioned variable.",
            "zh": "每个条件因子中的条件变量就是被条件变量的父母节点。"
          }
        },
        {
          "text": "A→C together with C→A forms a directed cycle, so the product cannot define a BN.",
          "correct": true,
          "why": {
            "en": "P(C|A,B) gives A→C while P(A|C,D,E) gives C→A (and D→A, E→A); the cycle A→C→A violates the DAG requirement.",
            "zh": "P(C|A,B) 给出 A→C，P(A|C,D,E) 给出 C→A（以及 D→A、E→A）；A→C→A 成环，违反 DAG 要求。"
          }
        },
        {
          "text": "The expression is a valid BN because P(E) makes E independent of all other variables.",
          "correct": false,
          "why": {
            "en": "False: E being a root does not remove the directed cycle between A and C. Correct basis: P(E) is a valid root prior; the cycle is the actual flaw.",
            "zh": "错误：E 是根节点并不能消除 A 与 C 之间的有向环。正确依据：P(E) 是合法的根节点先验，真正的问题是有向环。"
          }
        },
        {
          "text": "The root factor P(E) is invalid, because a root must be written as a conditional probability.",
          "correct": false,
          "why": {
            "en": "False: a root variable is correctly represented by its unconditional prior P(E).",
            "zh": "错误：根节点用无条件先验 P(E) 表示是完全正确的。"
          }
        }
      ],
      "steps": {
        "en": [
          "Arcs from the factors: A→C, B→C, B→D, C→A, D→A, E→A.",
          "A → C → A is a directed cycle ⇒ not a DAG ⇒ invalid Bayesian Network.",
          "P(E) is a valid root prior; the cycle is the actual flaw."
        ],
        "zh": [
          "由因子得弧：A→C、B→C、B→D、C→A、D→A、E→A。",
          "存在 A → C → A 有向环 ⇒ 非 DAG ⇒ 非法贝叶斯网络。",
          "P(E) 是合法的根节点先验，真正的问题是有向环。"
        ]
      },
      "key": {
        "en": "A BN factorisation must be acyclic; a root's unconditional factor P(E) is fine, but A→C and C→A cannot coexist.",
        "zh": "BN 因子图必须无环；根节点的 P(E) 合法，但 A→C 与 C→A 不能同时存在。"
      },
      "multi": true,
      "paper": "2025/26 Final",
      "stratum": "valid",
      "level": "challenge"
    },
    {
      "id": "bn26-c-prior",
      "source": "2025/26 Final · Q2.2(c)",
      "topic": "Bayesian Networks",
      "origin": "past",
      "stem": "In the 2025/26 Bayesian network, what is P(¬A) × P(¬B)?",
      "code": null,
      "diagram": "bn26",
      "options": [
        {
          "text": "0.32",
          "correct": true,
          "why": {
            "en": "P(A)=0.2 → P(¬A)=0.8; P(B)=0.6 → P(¬B)=0.4; 0.8 × 0.4 = 0.32.",
            "zh": "P(A)=0.2 ⇒ P(¬A)=0.8；P(B)=0.6 ⇒ P(¬B)=0.4；0.8 × 0.4 = 0.32。"
          }
        },
        {
          "text": "0.12",
          "correct": false,
          "why": {
            "en": "0.12 = 0.2 × 0.6 uses P(A) and P(B) instead of the negations.",
            "zh": "0.12 = 0.2×0.6 用了 P(A)、P(B) 而非补概率。"
          }
        },
        {
          "text": "0.48",
          "correct": false,
          "why": {
            "en": "0.48 = 0.8 × 0.6 uses ¬A but forgets to negate B.",
            "zh": "0.48 = 0.8×0.6 只对 A 取补，忘了对 B 取补。"
          }
        },
        {
          "text": "0.08",
          "correct": false,
          "why": {
            "en": "0.08 = 0.2 × 0.4 uses A but negates B.",
            "zh": "0.08 = 0.2×0.4 只对 B 取补，没对 A 取补。"
          }
        }
      ],
      "steps": {
        "en": [
          "P(¬A) = 1 − 0.2 = 0.8, P(¬B) = 1 − 0.6 = 0.4.",
          "P(¬A, ¬B) = 0.8 × 0.4 = 0.32 (A and B are independent roots)."
        ],
        "zh": [
          "P(¬A)=1−0.2=0.8，P(¬B)=1−0.6=0.4。",
          "P(¬A,¬B)=0.8×0.4=0.32（A、B 是独立根节点）。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "prior",
      "level": "exam"
    },
    {
      "id": "bn26-c-joint",
      "source": "2025/26 Final · Q2.2(c)",
      "topic": "Bayesian Networks",
      "origin": "past",
      "stem": "Compute P(¬A, ¬B, C, D) for the 2025/26 Bayesian network.",
      "code": null,
      "diagram": "bn26",
      "options": [
        {
          "text": "0.08",
          "correct": true,
          "why": {
            "en": "0.8 × 0.4 × P(C|¬A,¬B)=0.5 × P(D|¬A)=0.5 = 0.08.",
            "zh": "0.8 × 0.4 × P(C|¬A,¬B)=0.5 × P(D|¬A)=0.5 = 0.08。"
          }
        },
        {
          "text": "0.04",
          "correct": false,
          "why": {
            "en": "0.04 forgets one of the 0.5 factors (P(D|¬A) or P(C|¬A,¬B)).",
            "zh": "0.04 漏乘了一个 0.5 因子。"
          }
        },
        {
          "text": "0.032",
          "correct": false,
          "why": {
            "en": "0.032 uses P(C|¬A,B)=0.4 instead of P(C|¬A,¬B)=0.5.",
            "zh": "0.032 错用 P(C|¬A,B)=0.4，而本题 B 为假应取 0.5。"
          }
        },
        {
          "text": "0.112",
          "correct": false,
          "why": {
            "en": "0.112 does not match the product of the four required factors (0.8×0.4×0.5×0.5).",
            "zh": "0.112 与四个因子的乘积不符。"
          }
        }
      ],
      "steps": {
        "en": [
          "Joint: P(A)P(B)P(D|A)P(C|A,B).",
          "P(¬A,¬B,C,D) = 0.8 × 0.4 × 0.5 × 0.5 = 0.08."
        ],
        "zh": [
          "联合分解：P(A)P(B)P(D|A)P(C|A,B)。",
          "P(¬A,¬B,C,D) = 0.8 × 0.4 × 0.5 × 0.5 = 0.08。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "joint",
      "level": "exam"
    },
    {
      "id": "bn26-d-numerator",
      "source": "2025/26 Final · Q2.2(d)",
      "topic": "Bayesian Networks",
      "origin": "past",
      "stem": "For P(A | B, C, D) in the 2025/26 network, what is the numerator P(A, B, C, D)?",
      "code": null,
      "diagram": "bn26",
      "options": [
        {
          "text": "0.0168",
          "correct": true,
          "why": {
            "en": "0.2 × 0.6 × P(D|A)=0.7 × P(C|A,B)=0.2 = 0.0168.",
            "zh": "0.2 × 0.6 × P(D|A)=0.7 × P(C|A,B)=0.2 = 0.0168。"
          }
        },
        {
          "text": "0.096",
          "correct": false,
          "why": {
            "en": "0.096 is the competing term P(¬A,B,C,D) = 0.8×0.6×0.5×0.4.",
            "zh": "0.096 是另一项 P(¬A,B,C,D)=0.8×0.6×0.5×0.4。"
          }
        },
        {
          "text": "0.1128",
          "correct": false,
          "why": {
            "en": "0.1128 is the denominator P(B,C,D) = 0.0168 + 0.096.",
            "zh": "0.1128 是分母 P(B,C,D)=0.0168+0.096。"
          }
        },
        {
          "text": "0.0144",
          "correct": false,
          "why": {
            "en": "0.0144 comes from using P(D|¬A)=0.5 or another wrong row.",
            "zh": "0.0144 使用了错误的 D 条件概率行。"
          }
        }
      ],
      "steps": {
        "en": [
          "P(A,B,C,D) = P(A)P(B)P(D|A)P(C|A,B) = 0.2 × 0.6 × 0.7 × 0.2 = 0.0168."
        ],
        "zh": [
          "P(A,B,C,D) = 0.2 × 0.6 × 0.7 × 0.2 = 0.0168。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "numerator",
      "level": "exam"
    },
    {
      "id": "bn26-d-denominator",
      "source": "2025/26 Final · Q2.2(d)",
      "topic": "Bayesian Networks",
      "origin": "past",
      "stem": "For P(A | B, C, D) in the 2025/26 network, what is P(B, C, D)?",
      "code": null,
      "diagram": "bn26",
      "options": [
        {
          "text": "0.1128",
          "correct": true,
          "why": {
            "en": "P(B,C,D) = P(A,B,C,D) + P(¬A,B,C,D) = 0.0168 + 0.096 = 0.1128.",
            "zh": "P(B,C,D) = 0.0168 + 0.096 = 0.1128。"
          }
        },
        {
          "text": "0.0168",
          "correct": false,
          "why": {
            "en": "0.0168 is only the A=true term.",
            "zh": "0.0168 仅含 A 为真的情况。"
          }
        },
        {
          "text": "0.096",
          "correct": false,
          "why": {
            "en": "0.096 is only the A=false term (0.8×0.6×0.5×0.4).",
            "zh": "0.096 仅含 A 为假的情况（0.8×0.6×0.5×0.4）。"
          }
        },
        {
          "text": "0.06",
          "correct": false,
          "why": {
            "en": "0.06 is just P(B)=0.6 divided by 10; it ignores C and D.",
            "zh": "0.06 完全忽略了 C、D 的约束。"
          }
        }
      ],
      "steps": {
        "en": [
          "Marginalise A: P(A,B,C,D)=0.0168; P(¬A,B,C,D)=0.8×0.6×P(D|¬A)=0.5×P(C|¬A,B)=0.4 = 0.096.",
          "Denominator = 0.0168 + 0.096 = 0.1128."
        ],
        "zh": [
          "对 A 边缘化：P(A,B,C,D)=0.0168；P(¬A,B,C,D)=0.8×0.6×0.5×0.4=0.096。",
          "分母 = 0.0168 + 0.096 = 0.1128。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "denominator",
      "level": "exam"
    },
    {
      "id": "bn26-d-final",
      "source": "2025/26 Final · Q2.2(d)",
      "topic": "Bayesian Networks",
      "origin": "past",
      "stem": "Compute P(A | B, C, D) for the 2025/26 Bayesian network (to 3 decimal places).",
      "code": null,
      "diagram": "bn26",
      "options": [
        {
          "text": "0.149",
          "correct": true,
          "why": {
            "en": "0.0168 / 0.1128 ≈ 0.1489 → 0.149.",
            "zh": "0.0168 / 0.1128 ≈ 0.1489 → 0.149。"
          }
        },
        {
          "text": "0.851",
          "correct": false,
          "why": {
            "en": "0.851 ≈ 1 − 0.149 is P(¬A | B,C,D), the complement.",
            "zh": "0.851 ≈ 1−0.149 是 P(¬A|B,C,D)，取反了。"
          }
        },
        {
          "text": "0.175",
          "correct": false,
          "why": {
            "en": "0.175 is close to 0.0168/0.096 (wrong denominator).",
            "zh": "0.175 接近错用 0.0168/0.096 的结果。"
          }
        },
        {
          "text": "0.168",
          "correct": false,
          "why": {
            "en": "0.168 is just the numerator 0.0168 scaled by 10.",
            "zh": "0.168 没有除以正确分母。"
          }
        }
      ],
      "steps": {
        "en": [
          "P(A|B,C,D) = 0.0168 / 0.1128 ≈ 0.14894 → 0.149.",
          "Check: P(¬A|B,C,D) = 0.096/0.1128 ≈ 0.851; sum = 1."
        ],
        "zh": [
          "P(A|B,C,D) = 0.0168 / 0.1128 ≈ 0.14894 → 0.149。",
          "校验：0.096/0.1128 ≈ 0.851，两者之和为 1。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "final",
      "level": "exam"
    },
    {
      "id": "bnr-21-a",
      "source": "2025/26 Resit · Q2.1(a)",
      "topic": "Bayesian Networks",
      "origin": "past",
      "stem": "For P(A) P(B) P(C | A, B) P(D | C) P(A | C), which statements are correct? Select all that apply.",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "The implied arcs are A→C, B→C, C→D and C→A.",
          "correct": true,
          "why": {
            "en": "P(C|A,B) ⇒ A→C, B→C; P(D|C) ⇒ C→D; P(A|C) ⇒ C→A.",
            "zh": "P(C|A,B) ⇒ A→C、B→C；P(D|C) ⇒ C→D；P(A|C) ⇒ C→A。"
          }
        },
        {
          "text": "There is a directed cycle A→C→A, so the product is not a valid BN.",
          "correct": true,
          "why": {
            "en": "A→C and C→A together form a cycle; a Bayesian Network must be a DAG.",
            "zh": "A→C 与 C→A 构成有向环；贝叶斯网络必须是有向无环图。"
          }
        },
        {
          "text": "The implied arcs include B→D and D→A, as claimed in the exam statement.",
          "correct": false,
          "why": {
            "en": "False: B and D are not connected by any factor; P(D|C) only gives C→D. Correct basis: No factor produces B→D or D→A.",
            "zh": "错误：B 与 D 之间没有因子相连；P(D|C) 只给出 C→D。正确依据：没有任何因子产生 B→D 或 D→A。"
          }
        },
        {
          "text": "The product is a valid DAG because P(B) is a root factor.",
          "correct": false,
          "why": {
            "en": "False: a root factor P(B) does not remove the cycle A→C→A. Correct basis: No factor produces B→D or D→A.",
            "zh": "错误：根因子 P(B) 不能消除 A→C→A 的环。正确依据：没有任何因子产生 B→D 或 D→A。"
          }
        }
      ],
      "steps": {
        "en": [
          "P(C|A,B) ⇒ A→C, B→C; P(D|C) ⇒ C→D; P(A|C) ⇒ C→A.",
          "A → C → A is a directed cycle ⇒ not a DAG ⇒ invalid BN.",
          "No factor produces B→D or D→A."
        ],
        "zh": [
          "P(C|A,B) ⇒ A→C、B→C；P(D|C) ⇒ C→D；P(A|C) ⇒ C→A。",
          "存在 A → C → A 有向环 ⇒ 非 DAG ⇒ 非法 BN。",
          "没有任何因子产生 B→D 或 D→A。"
        ]
      },
      "key": {
        "en": "Read arcs from every factor first, then test acyclicity; A→C and C→A contradict the DAG requirement.",
        "zh": "先从所有因子读出弧，再检验无环性；A→C 与 C→A 违反 DAG 要求。"
      },
      "multi": true,
      "paper": "2025/26 Resit",
      "stratum": "other",
      "level": "challenge"
    },
    {
      "id": "bnr-21-b",
      "source": "2025/26 Resit · Q2.1(b)",
      "topic": "Bayesian Networks",
      "origin": "past",
      "stem": "For P(A | B) P(B | C) over four variables A, B, C and D, which statements are correct? Select all that apply.",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "There is no factor for D, so Σ_{A,B,C,D} P(A|B)P(B|C) = 4 ≠ 1.",
          "correct": true,
          "why": {
            "en": "A BN over A,B,C,D needs one factor per variable. Summing over A,B,C gives 2, and D's two unconstrained values double it to 4.",
            "zh": "四个变量的 BN 需要每个变量一个因子；对 A,B,C 求和得 2，D 的两个取值再乘 2，得 4 ≠ 1。"
          }
        },
        {
          "text": "The two factors imply the acyclic chain C→B→A.",
          "correct": true,
          "why": {
            "en": "P(B|C) gives C→B and P(A|B) gives B→A; there is no cycle, but D is still missing.",
            "zh": "P(B|C) 给出 C→B，P(A|B) 给出 B→A；链本身无环，但缺少 D 的因子。"
          }
        },
        {
          "text": "D can be omitted because it is independent of A, B and C, and the product still sums to 1.",
          "correct": false,
          "why": {
            "en": "False: independence still requires the root factor P(D) for the full joint to normalise to 1.",
            "zh": "错误：即使独立，也必须有根因子 P(D) 才能让完整联合分布归一化为 1。"
          }
        },
        {
          "text": "P(A|B)P(B|C) creates a directed cycle B→A→C→B.",
          "correct": false,
          "why": {
            "en": "False: the arcs are C→B and B→A, which form an acyclic chain; the actual problem is the missing D.",
            "zh": "错误：弧为 C→B 与 B→A，是无环链；真正的问题是漏掉变量 D。"
          }
        }
      ],
      "steps": {
        "en": [
          "A valid BN joint over A,B,C,D has one conditional factor per variable, including a factor for D.",
          "P(B|C) ⇒ C→B; P(A|B) ⇒ B→A, giving the chain C→B→A with no cycle.",
          "Σ_{A,B,C,D} P(A|B)P(B|C) = 2 × 2 = 4 ≠ 1, so it is not a normalised joint distribution."
        ],
        "zh": [
          "A,B,C,D 上的合法 BN 联合分布需每个变量各有一个条件因子，包含 D。",
          "P(B|C) ⇒ C→B，P(A|B) ⇒ B→A，构成无环链 C→B→A。",
          "Σ_{A,B,C,D} P(A|B)P(B|C) = 2 × 2 = 4 ≠ 1，未归一化。"
        ]
      },
      "key": {
        "en": "A BN factorisation must cover every variable AND be acyclic; omitting a root factor breaks normalisation even under independence.",
        "zh": "BN 因子乘积必须覆盖所有变量且无环；即使变量独立，漏掉根因子也会破坏归一化。"
      },
      "multi": true,
      "paper": "2025/26 Resit",
      "stratum": "other",
      "level": "challenge"
    },
    {
      "id": "bnr-c-joint",
      "source": "2025/26 Resit · Q2.2(c)",
      "topic": "Bayesian Networks",
      "origin": "past",
      "stem": "Compute P(¬A, B, C) for the 2025/26 Resit Bayesian network.",
      "code": null,
      "diagram": "bnr",
      "options": [
        {
          "text": "0.032",
          "correct": true,
          "why": {
            "en": "P(¬A) × P(B | ¬A) × P(C | ¬A) = 0.8 × 0.2 × 0.2 = 0.032.",
            "zh": "P(¬A) × P(B|¬A) × P(C|¬A) = 0.8 × 0.2 × 0.2 = 0.032。"
          }
        },
        {
          "text": "0.03",
          "correct": false,
          "why": {
            "en": "0.03 = 0.2 × 0.3 × 0.5 is P(A, B, C), the A=true case.",
            "zh": "0.03 = 0.2×0.3×0.5 是 P(A,B,C)（A 为真的情况）。"
          }
        },
        {
          "text": "0.062",
          "correct": false,
          "why": {
            "en": "0.062 = 0.03 + 0.032 is the denominator P(B,C).",
            "zh": "0.062 = 0.03+0.032 是分母 P(B,C)。"
          }
        },
        {
          "text": "0.048",
          "correct": false,
          "why": {
            "en": "0.048 uses P(C|A)=0.5 or P(B|A)=0.3 with ¬A.",
            "zh": "0.048 在 ¬A 情况下错用了 A 的 CPT 行。"
          }
        }
      ],
      "steps": {
        "en": [
          "The chain is A → B, A → C, so B ⫫ C | A and P(A,B,C) = P(A)P(B|A)P(C|A).",
          "P(¬A,B,C) = 0.8 × 0.2 × 0.2 = 0.032."
        ],
        "zh": [
          "网络为 A → B、A → C，故给定 A 时 B 与 C 条件独立，P(A,B,C)=P(A)P(B|A)P(C|A)。",
          "P(¬A,B,C) = 0.8 × 0.2 × 0.2 = 0.032。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "joint",
      "level": "exam"
    },
    {
      "id": "bnr-d-numerator",
      "source": "2025/26 Resit · Q2.2(d)",
      "topic": "Bayesian Networks",
      "origin": "past",
      "stem": "For P(A | B, C) in the 2025/26 Resit network, what is P(A, B, C)?",
      "code": null,
      "diagram": "bnr",
      "options": [
        {
          "text": "0.03",
          "correct": true,
          "why": {
            "en": "0.2 × 0.3 × 0.5 = 0.03.",
            "zh": "0.2 × 0.3 × 0.5 = 0.03。"
          }
        },
        {
          "text": "0.032",
          "correct": false,
          "why": {
            "en": "0.032 is P(¬A, B, C) = 0.8×0.2×0.2.",
            "zh": "0.032 是 P(¬A,B,C)=0.8×0.2×0.2。"
          }
        },
        {
          "text": "0.062",
          "correct": false,
          "why": {
            "en": "0.062 is P(B,C) = 0.03 + 0.032.",
            "zh": "0.062 是 P(B,C)=0.03+0.032。"
          }
        },
        {
          "text": "0.02",
          "correct": false,
          "why": {
            "en": "0.02 forgets the P(C|A) factor or uses a wrong CPT entry.",
            "zh": "0.02 漏乘 P(C|A) 或用错 CPT 数值。"
          }
        }
      ],
      "steps": {
        "en": [
          "P(A,B,C) = P(A)P(B|A)P(C|A) = 0.2 × 0.3 × 0.5 = 0.03."
        ],
        "zh": [
          "P(A,B,C) = 0.2 × 0.3 × 0.5 = 0.03。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "numerator",
      "level": "exam"
    },
    {
      "id": "bnr-d-final",
      "source": "2025/26 Resit · Q2.2(d)",
      "topic": "Bayesian Networks",
      "origin": "past",
      "stem": "Compute P(A | B, C) for the 2025/26 Resit Bayesian network (to 3 decimal places).",
      "code": null,
      "diagram": "bnr",
      "options": [
        {
          "text": "0.484",
          "correct": true,
          "why": {
            "en": "0.03 / (0.03 + 0.032) = 0.03 / 0.062 ≈ 0.4839 → 0.484.",
            "zh": "0.03 / (0.03 + 0.032) = 0.03 / 0.062 ≈ 0.4839 → 0.484。"
          }
        },
        {
          "text": "0.516",
          "correct": false,
          "why": {
            "en": "0.516 ≈ 1 − 0.484 is P(¬A | B,C), not P(A | B,C).",
            "zh": "0.516 ≈ 1−0.484 是 P(¬A|B,C)，取反了。"
          }
        },
        {
          "text": "0.3",
          "correct": false,
          "why": {
            "en": "0.3 is the prior P(A) or P(B|A), ignoring the evidence B=1, C=1.",
            "zh": "0.3 是先验 P(A) 或 P(B|A)，没有利用证据 B=1、C=1。"
          }
        },
        {
          "text": "0.5",
          "correct": false,
          "why": {
            "en": "0.5 is P(C|A), not the posterior.",
            "zh": "0.5 是 P(C|A)，不是后验概率。"
          }
        }
      ],
      "steps": {
        "en": [
          "P(A|B,C) = P(A,B,C) / [P(A,B,C) + P(¬A,B,C)] = 0.03 / (0.03 + 0.032) ≈ 0.4839."
        ],
        "zh": [
          "P(A|B,C) = P(A,B,C)/[P(A,B,C)+P(¬A,B,C)] = 0.03/0.062 ≈ 0.4839。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "final",
      "level": "exam"
    },
    {
      "id": "ext-bn-parents",
      "source": "Extended",
      "topic": "Bayesian Networks",
      "origin": "extended",
      "stem": "In a Bayesian network, what do the parents of a node X represent in the factorisation?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "The variables appearing on the right-hand side of P(X | ·), i.e. direct causes/conditions of X.",
          "correct": true,
          "why": {
            "en": "In P(X | Parents(X)), the conditioning variables are exactly X's parents, and arcs point from each parent into X.",
            "zh": "在 P(X | Parents(X)) 中，条件集就是 X 的父母节点，弧由父母指向 X。"
          }
        },
        {
          "text": "All variables that appear anywhere earlier in the ordering.",
          "correct": false,
          "why": {
            "en": "Non-parent ancestors are conditionally independent of X given the parents. Correct basis: BN joint: P(X₁,…,Xₙ) = Πᵢ P(Xᵢ | Parents(Xᵢ)); each factor's conditioning set = incoming arcs.",
            "zh": "给定父母节点后，X 与其他祖先条件独立。正确依据：BN 联合分布 = Πᵢ P(Xᵢ | Parents(Xᵢ))；每个因子的条件集就是该节点的入边来源。"
          }
        },
        {
          "text": "The variables that X points to with outgoing arrows.",
          "correct": false,
          "why": {
            "en": "Those are X's children, not parents. Correct basis: BN joint: P(X₁,…,Xₙ) = Πᵢ P(Xᵢ | Parents(Xᵢ)); each factor's conditioning set = incoming arcs.",
            "zh": "那是 X 的子节点，不是父母。正确依据：BN 联合分布 = Πᵢ P(Xᵢ | Parents(Xᵢ))；每个因子的条件集就是该节点的入边来源。"
          }
        },
        {
          "text": "Only the root nodes of the graph.",
          "correct": false,
          "why": {
            "en": "Parents are not necessarily roots; most nodes have parents that themselves have parents.",
            "zh": "父母不一定是根节点，父母本身也可以有父母。"
          }
        }
      ],
      "steps": {
        "en": [
          "BN joint: P(X₁,…,Xₙ) = Πᵢ P(Xᵢ | Parents(Xᵢ)); each factor's conditioning set = incoming arcs."
        ],
        "zh": [
          "BN 联合分布 = Πᵢ P(Xᵢ | Parents(Xᵢ))；每个因子的条件集就是该节点的入边来源。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "factor",
      "level": "foundation"
    },
    {
      "id": "ext-bn-dag",
      "source": "Extended",
      "topic": "Bayesian Networks",
      "origin": "extended",
      "stem": "Which property must the graph of a Bayesian network always satisfy?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "It must be a directed acyclic graph (DAG).",
          "correct": true,
          "why": {
            "en": "Bayesian networks use directed edges for conditional dependence and must contain no directed cycles so the factorised product defines a valid joint distribution.",
            "zh": "贝叶斯网络用有向边表示条件依赖，且不能存在有向环，这样因子乘积才能定义合法的联合分布。"
          }
        },
        {
          "text": "It must be fully connected (an edge between every pair of nodes).",
          "correct": false,
          "why": {
            "en": "Sparse graphs with missing edges are the norm — missing edges encode independence.",
            "zh": "稀疏图（缺边）才是常态，缺边正表示条件独立。"
          }
        },
        {
          "text": "It must be undirected.",
          "correct": false,
          "why": {
            "en": "Undirected graphical models are Markov random fields, not Bayesian networks.",
            "zh": "无向图模型是马尔可夫随机场，不是贝叶斯网络。"
          }
        },
        {
          "text": "Every node must have exactly two parents.",
          "correct": false,
          "why": {
            "en": "Nodes may have 0, 1, 2 or more parents.",
            "zh": "节点的父母数可以是 0、1、2 或更多。"
          }
        }
      ],
      "steps": {
        "en": [
          "Directed + no directed cycles = DAG. Acyclic ordering allows writing one conditional factor per variable."
        ],
        "zh": [
          "有向 + 无有向环 = DAG。存在拓扑序，因此可为每个变量写一个条件因子。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "other",
      "level": "foundation"
    },
    {
      "id": "ext-bn-cpt-sum",
      "source": "Extended",
      "topic": "Bayesian Networks",
      "origin": "extended",
      "stem": "For a Boolean variable C with Boolean parent A, what must hold for each row of the CPT P(C | A)?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "P(C = true | A) + P(C = false | A) = 1 for every value of A.",
          "correct": true,
          "why": {
            "en": "A conditional probability distribution must sum to 1 over the values of C for each fixed parent configuration.",
            "zh": "对每个固定的父母取值，条件概率分布必须在该节点的所有取值上求和为 1。"
          }
        },
        {
          "text": "P(C | A = true) + P(C | A = false) = 1.",
          "correct": false,
          "why": {
            "en": "Summing over parent values for a fixed C does not give 1 in general.",
            "zh": "固定 C 对父母取值求和一般不等于 1。"
          }
        },
        {
          "text": "All four entries must be equal.",
          "correct": false,
          "why": {
            "en": "CPT rows can be arbitrary probabilities summing to 1.",
            "zh": "各行只需归一化，不必相等。"
          }
        },
        {
          "text": "P(C | A) must be greater than 0.5.",
          "correct": false,
          "why": {
            "en": "There is no requirement that probabilities exceed 0.5.",
            "zh": "条件概率可以小于 0.5。"
          }
        }
      ],
      "steps": {
        "en": [
          "Check in the 2024/25 network: P(C|A)=0.7 and P(C|¬A)=0.2; the implied P(¬C|A)=0.3, P(¬C|¬A)=0.8."
        ],
        "zh": [
          "以 2024/25 网络为例：P(C|A)=0.7、P(C|¬A)=0.2；相应 P(¬C|A)=0.3、P(¬C|¬A)=0.8。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "cpt",
      "level": "foundation"
    },
    {
      "id": "ext-bn-chain-rule",
      "source": "Extended",
      "topic": "Bayesian Networks",
      "origin": "extended",
      "stem": "By the chain rule of probability, which expression is always equal to P(A, B, C) with no independence assumptions?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "P(A) P(B | A) P(C | A, B)",
          "correct": true,
          "why": {
            "en": "The chain rule conditions each variable on all previously listed variables; no independence is assumed.",
            "zh": "概率链规则让每个变量条件于它之前的所有变量，不需要任何独立性假设。"
          }
        },
        {
          "text": "P(A) P(B) P(C)",
          "correct": false,
          "why": {
            "en": "That assumes A, B, C are mutually independent. Correct basis: Chain rule: P(A,B,C) = P(A) P(B|A) P(C|A,B). A BN drops some conditioning variables using independence encoded by missing arcs.",
            "zh": "这假设了 A、B、C 相互独立。正确依据：链规则：P(A,B,C)=P(A)P(B|A)P(C|A,B)。BN 利用缺边所表达的独立性省略部分条件变量。"
          }
        },
        {
          "text": "P(A | B) P(B | C) P(C)",
          "correct": false,
          "why": {
            "en": "That conditions on future / wrong variables and is not the chain rule. Correct basis: Chain rule: P(A,B,C) = P(A) P(B|A) P(C|A,B). A BN drops some conditioning variables using independence encoded by missing arcs.",
            "zh": "条件集错乱，不是链规则。正确依据：链规则：P(A,B,C)=P(A)P(B|A)P(C|A,B)。BN 利用缺边所表达的独立性省略部分条件变量。"
          }
        },
        {
          "text": "P(A) P(B | C) P(C | A)",
          "correct": false,
          "why": {
            "en": "That omits required conditioning sets (B should be conditioned on A, C on A,B).",
            "zh": "缺少必要的条件变量（B 应条件于 A，C 应条件于 A,B）。"
          }
        }
      ],
      "steps": {
        "en": [
          "Chain rule: P(A,B,C) = P(A) P(B|A) P(C|A,B). A BN drops some conditioning variables using independence encoded by missing arcs."
        ],
        "zh": [
          "链规则：P(A,B,C)=P(A)P(B|A)P(C|A,B)。BN 利用缺边所表达的独立性省略部分条件变量。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "other",
      "level": "foundation"
    },
    {
      "id": "ext-bn-factor-to-arc",
      "source": "Extended",
      "topic": "Bayesian Networks",
      "origin": "extended",
      "stem": "If a joint distribution factorises as P(A) P(B) P(C | A, B), which arcs are present?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "A → C and B → C",
          "correct": true,
          "why": {
            "en": "The conditioning variables {A, B} are the parents of C, so arcs go from A and B into C.",
            "zh": "条件集 {A,B} 是 C 的父母，因此弧由 A、B 指向 C。"
          }
        },
        {
          "text": "C → A and C → B",
          "correct": false,
          "why": {
            "en": "This reverses parent/child direction. Correct basis: P(A), P(B) ⇒ A and B are roots; P(C|A,B) ⇒ parents(C) = {A,B}.",
            "zh": "把父母与子节点方向弄反了。正确依据：P(A)、P(B) ⇒ A、B 为根；P(C|A,B) ⇒ parents(C)={A,B}。"
          }
        },
        {
          "text": "A → B and B → C",
          "correct": false,
          "why": {
            "en": "There is no factor P(B | A), so A → B is not implied. Correct basis: P(A), P(B) ⇒ A and B are roots; P(C|A,B) ⇒ parents(C) = {A,B}.",
            "zh": "没有 P(B|A) 因子，因此不包含 A→B。正确依据：P(A)、P(B) ⇒ A、B 为根；P(C|A,B) ⇒ parents(C)={A,B}。"
          }
        },
        {
          "text": "Only A → C",
          "correct": false,
          "why": {
            "en": "P(C | A, B) has two conditioning variables, so both A→C and B→C are required.",
            "zh": "P(C|A,B) 有两个条件变量，A→C 与 B→C 都必须存在。"
          }
        }
      ],
      "steps": {
        "en": [
          "P(A), P(B) ⇒ A and B are roots; P(C|A,B) ⇒ parents(C) = {A,B}."
        ],
        "zh": [
          "P(A)、P(B) ⇒ A、B 为根；P(C|A,B) ⇒ parents(C)={A,B}。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "arc",
      "level": "foundation"
    },
    {
      "id": "ext-bn-independent-roots",
      "source": "Extended",
      "topic": "Bayesian Networks",
      "origin": "extended",
      "stem": "In the 2025/26 Resit network (P(A)=0.2, A → B, A → C), are B and C independent unconditionally?",
      "code": null,
      "diagram": "bnr",
      "options": [
        {
          "text": "No — both depend on the common cause A, so observing B gives information about A and hence about C.",
          "correct": true,
          "why": {
            "en": "B and C are conditionally independent given A (B ⫫ C | A), but they are marginally dependent through their common parent A.",
            "zh": "给定 A 时 B 与 C 条件独立（B ⫫ C | A），但作为共同原因 A 的两个子节点，它们在边缘上并不独立。"
          }
        },
        {
          "text": "Yes — there is no direct edge between B and C.",
          "correct": false,
          "why": {
            "en": "A missing direct edge does not imply unconditional independence; the shared parent A creates a connected path B ← A → C.",
            "zh": "没有直接边不等于边缘独立；共同父母 A 形成通路 B ← A → C。"
          }
        },
        {
          "text": "Yes — because P(B|A) and P(C|A) are both less than 0.5.",
          "correct": false,
          "why": {
            "en": "The numerical values of the CPTs do not create or remove the dependence; the graph structure does.",
            "zh": "依赖由结构决定，与 CPT 数值是否小于 0.5 无关。"
          }
        },
        {
          "text": "No — because B and C have a direct edge between them.",
          "correct": false,
          "why": {
            "en": "There is no direct edge between B and C; the dependence is indirect via A. Correct basis: This is why P(A|B,C) needs BOTH P(B|A)P(C|A) and P(B|¬A)P(C|¬A).",
            "zh": "B 与 C 之间没有直接边，依赖是通过 A 间接产生的。正确依据：这正是求 P(A|B,C) 时必须同时计算 A 与 ¬A 两项的原因。"
          }
        }
      ],
      "steps": {
        "en": [
          "Common-cause structure B ← A → C: unobserved A makes B and C dependent; conditioning on A blocks the path.",
          "This is why P(A|B,C) needs BOTH P(B|A)P(C|A) and P(B|¬A)P(C|¬A)."
        ],
        "zh": [
          "共同原因结构 B ← A → C：A 未观测时 B、C 相关；给定 A 后通路被阻断。",
          "这正是求 P(A|B,C) 时必须同时计算 A 与 ¬A 两项的原因。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "conditional",
      "level": "foundation"
    },
    {
      "id": "ext-bn-cond-indep",
      "source": "Extended",
      "topic": "Bayesian Networks",
      "origin": "extended",
      "stem": "In the 2025/26 Resit network (A → B, A → C), which independence statement is true?",
      "code": null,
      "diagram": "bnr",
      "options": [
        {
          "text": "B ⫫ C | A (B and C are conditionally independent given A)",
          "correct": true,
          "why": {
            "en": "Conditioning on the common parent A blocks the path B ← A → C, so B and C become independent given A.",
            "zh": "以共同父母 A 为条件会阻断通路 B ← A → C，因此给定 A 时 B 与 C 独立。"
          }
        },
        {
          "text": "B ⫫ C unconditionally",
          "correct": false,
          "why": {
            "en": "Without conditioning on A, the path is open, so B and C are dependent. Correct basis: Local Markov property / d-separation: B ← A → C is blocked when A is observed.",
            "zh": "不给定 A 时通路畅通，B 与 C 相关。正确依据：局部马尔可夫性质 / d-分离：当 A 被观测时，B ← A → C 被阻断。"
          }
        },
        {
          "text": "A ⫫ B | C",
          "correct": false,
          "why": {
            "en": "A is a direct parent of B; conditioning on the child C does not make A and B independent (and C is a collider-free descendant).",
            "zh": "A 是 B 的直接父母，以子节点 C 为条件不会使 A、B 独立。"
          }
        },
        {
          "text": "A ⫫ C | B",
          "correct": false,
          "why": {
            "en": "A is a direct parent of C; observing sibling B does not block their direct link.",
            "zh": "A 是 C 的直接父母，观测兄弟节点 B 不会阻断直接因果边。"
          }
        }
      ],
      "steps": {
        "en": [
          "Local Markov property / d-separation: B ← A → C is blocked when A is observed."
        ],
        "zh": [
          "局部马尔可夫性质 / d-分离：当 A 被观测时，B ← A → C 被阻断。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "other",
      "level": "foundation"
    },
    {
      "id": "ext-bn-topological",
      "source": "Extended",
      "topic": "Bayesian Networks",
      "origin": "extended",
      "stem": "For the factorisation P(A) P(B) P(C|A,B) P(D|C) P(E|B,C), which of the following is a valid topological order of the variables?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "A, B, C, D, E",
          "correct": true,
          "why": {
            "en": "Arcs are A,B → C → D and B,C → E, so A and B can come first, then C, then D and E.",
            "zh": "弧为 A,B → C → D 与 B,C → E，因此 A、B 在前，随后 C，再是 D、E。"
          }
        },
        {
          "text": "C, A, B, D, E",
          "correct": false,
          "why": {
            "en": "C has parents A and B, so C cannot appear before them. Correct basis: Every parent must appear before its children in a topological order; A,B → C → {D,E}.",
            "zh": "C 的父母是 A、B，不能排在它们之前。正确依据：拓扑序要求父母先于子女；A,B → C → {D,E}，所以 A,B,C,D,E 合法。"
          }
        },
        {
          "text": "E, C, B, A, D",
          "correct": false,
          "why": {
            "en": "E has parents B and C, so E cannot be first. Correct basis: Every parent must appear before its children in a topological order; A,B → C → {D,E}.",
            "zh": "E 的父母是 B、C，不能排在最前。正确依据：拓扑序要求父母先于子女；A,B → C → {D,E}，所以 A,B,C,D,E 合法。"
          }
        },
        {
          "text": "A, C, B, D, E",
          "correct": false,
          "why": {
            "en": "C has parent B, so C cannot precede B. Correct basis: Every parent must appear before its children in a topological order; A,B → C → {D,E}.",
            "zh": "C 的父母包含 B，不能先于 B。正确依据：拓扑序要求父母先于子女；A,B → C → {D,E}，所以 A,B,C,D,E 合法。"
          }
        }
      ],
      "steps": {
        "en": [
          "Every parent must appear before its children in a topological order; A,B → C → {D,E}."
        ],
        "zh": [
          "拓扑序要求父母先于子女；A,B → C → {D,E}，所以 A,B,C,D,E 合法。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "valid",
      "level": "foundation"
    },
    {
      "id": "ext-bn-complement-factor",
      "source": "Extended",
      "topic": "Bayesian Networks",
      "origin": "extended",
      "stem": "A CPT gives P(D | A, B) = 0.9. What is P(¬D | A, B)?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "0.1",
          "correct": true,
          "why": {
            "en": "For a Boolean variable, P(¬D | A, B) = 1 − P(D | A, B) = 1 − 0.9 = 0.1.",
            "zh": "布尔变量满足 P(¬D|A,B) = 1 − P(D|A,B) = 1 − 0.9 = 0.1。"
          }
        },
        {
          "text": "0.9",
          "correct": false,
          "why": {
            "en": "0.9 is P(D|A,B), not its complement.",
            "zh": "0.9 是 P(D|A,B)，不是补概率。"
          }
        },
        {
          "text": "0.8",
          "correct": false,
          "why": {
            "en": "0.8 would correspond to P(D|A,B)=0.2.",
            "zh": "0.8 对应的是 P(D|A,B)=0.2 的情形。"
          }
        },
        {
          "text": "0.01",
          "correct": false,
          "why": {
            "en": "0.01 is 0.1², not a complement.",
            "zh": "0.01 是 0.1 的平方，不是补概率。"
          }
        }
      ],
      "steps": {
        "en": [
          "Complement rule for conditionals with the same conditioning set: P(¬d | e) = 1 − P(d | e)."
        ],
        "zh": [
          "相同条件集下的补事件规则：P(¬d|e) = 1 − P(d|e)。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "factor",
      "level": "foundation"
    },
    {
      "id": "ext-bn-cond-formula",
      "source": "Extended",
      "topic": "Bayesian Networks",
      "origin": "extended",
      "stem": "Which formula correctly computes P(A | B, C)?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "P(A, B, C) / P(B, C)",
          "correct": true,
          "why": {
            "en": "By definition of conditional probability, P(A | E) = P(A, E) / P(E); here E = (B, C).",
            "zh": "按条件概率定义，P(A|E)=P(A,E)/P(E)，此处 E=(B,C)。"
          }
        },
        {
          "text": "P(B, C) / P(A, B, C)",
          "correct": false,
          "why": {
            "en": "That is the reciprocal, i.e. P(B,C | A). Correct basis: P(A|B,C) = P(A,B,C)/P(B,C), where P(B,C) = Σ_A P(A,B,C).",
            "zh": "这是倒数，即 P(B,C|A)。正确依据：P(A|B,C)=P(A,B,C)/P(B,C)，其中 P(B,C)=Σ_A P(A,B,C)。"
          }
        },
        {
          "text": "P(A, B, C) / P(A)",
          "correct": false,
          "why": {
            "en": "Dividing by P(A) gives P(B,C | A) only if rearranged incorrectly; it is not P(A|B,C).",
            "zh": "除以 P(A) 不是 P(A|B,C)。"
          }
        },
        {
          "text": "P(A|B) · P(A|C)",
          "correct": false,
          "why": {
            "en": "Multiplying P(A|B)P(A|C) is not generally valid — it would assume B and C are independent given A and is still unnormalised.",
            "zh": "P(A|B)P(A|C) 一般不成立，也未归一化。"
          }
        }
      ],
      "steps": {
        "en": [
          "P(A|B,C) = P(A,B,C)/P(B,C), where P(B,C) = Σ_A P(A,B,C)."
        ],
        "zh": [
          "P(A|B,C)=P(A,B,C)/P(B,C)，其中 P(B,C)=Σ_A P(A,B,C)。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "other",
      "level": "foundation"
    },
    {
      "id": "ext-bn-marginalise",
      "source": "Extended",
      "topic": "Bayesian Networks",
      "origin": "extended",
      "stem": "Why does computing P(A | B, C, D) in a 4-variable Boolean BN require adding P(A,B,C,D) and P(¬A,B,C,D)?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "Because the denominator P(B,C,D) is obtained by marginalising (summing) over the unobserved variable A.",
          "correct": true,
          "why": {
            "en": "P(B,C,D) = Σ_A P(A,B,C,D) = P(A,B,C,D) + P(¬A,B,C,D); conditional probability then normalises the numerator by this sum.",
            "zh": "P(B,C,D) = Σ_A P(A,B,C,D) = P(A,B,C,D) + P(¬A,B,C,D)，再用它归一化分子得到条件概率。"
          }
        },
        {
          "text": "Because A must be set to true and false alternately as two separate answers.",
          "correct": false,
          "why": {
            "en": "A is unobserved, so we sum over its possible values; we do not return two answers.",
            "zh": "A 未被观测，需对它的取值求和，而不是返回两个答案。"
          }
        },
        {
          "text": "Because Bayesian networks cannot compute conditional probabilities directly.",
          "correct": false,
          "why": {
            "en": "BNs are specifically designed to compute conditional probabilities via factor products.",
            "zh": "BN 正是通过因子乘积来计算条件概率的。"
          }
        },
        {
          "text": "Because the two joint probabilities must be multiplied to get the denominator.",
          "correct": false,
          "why": {
            "en": "Marginalisation is addition over hidden variables, not multiplication. Correct basis: P(A | E) = P(A, E) / P(E), with P(E) = Σ_A P(A, E). For Boolean A there are exactly two terms.",
            "zh": "边缘化是对隐变量求和，不是相乘。正确依据：P(A|E)=P(A,E)/P(E)，而 P(E)=Σ_A P(A,E)；布尔变量 A 恰好两项。"
          }
        }
      ],
      "steps": {
        "en": [
          "P(A | E) = P(A, E) / P(E), with P(E) = Σ_A P(A, E). For Boolean A there are exactly two terms."
        ],
        "zh": [
          "P(A|E)=P(A,E)/P(E)，而 P(E)=Σ_A P(A,E)；布尔变量 A 恰好两项。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "marginal",
      "level": "foundation"
    },
    {
      "id": "ext-bn-num-factors",
      "source": "Extended",
      "topic": "Bayesian Networks",
      "origin": "extended",
      "stem": "A Bayesian network over 5 Boolean variables has each variable with at most 2 parents. How many conditional probability factors does its joint distribution factorise into?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "5 — one factor P(Xᵢ | Parents(Xᵢ)) per variable.",
          "correct": true,
          "why": {
            "en": "A BN factorises into exactly one conditional factor per variable (roots have priors P(Xᵢ)), so 5 variables ⇒ 5 factors.",
            "zh": "BN 对每个变量恰好有一个条件因子（根节点为先验 P(Xᵢ)），因此 5 个变量 ⇒ 5 个因子。"
          }
        },
        {
          "text": "32 — one factor for every joint assignment.",
          "correct": false,
          "why": {
            "en": "32 is the number of entries in the full joint table, not the number of factors.",
            "zh": "32 是完全联合分布的条目数，不是因子个数。"
          }
        },
        {
          "text": "10 — one factor per edge.",
          "correct": false,
          "why": {
            "en": "Edges are not factors; parent sets determine each single factor's conditioning variables.",
            "zh": "边不是因子；每个因子由该节点的父母集决定。"
          }
        },
        {
          "text": "4 — only the non-root variables have factors.",
          "correct": false,
          "why": {
            "en": "Root variables also have a factor: their prior P(Xᵢ). Correct basis: P(X₁,…,X₅) = Πᵢ₌₁⁵ P(Xᵢ | Parents(Xᵢ)) → 5 factors (some are priors with empty parent set).",
            "zh": "根节点也有因子，即先验 P(Xᵢ)。正确依据：P(X₁,…,X₅) = Πᵢ₌₁⁵ P(Xᵢ|Parents(Xᵢ)) → 5 个因子（根节点为空条件集的先验）。"
          }
        }
      ],
      "steps": {
        "en": [
          "P(X₁,…,X₅) = Πᵢ₌₁⁵ P(Xᵢ | Parents(Xᵢ)) → 5 factors (some are priors with empty parent set)."
        ],
        "zh": [
          "P(X₁,…,X₅) = Πᵢ₌₁⁵ P(Xᵢ|Parents(Xᵢ)) → 5 个因子（根节点为空条件集的先验）。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "factor",
      "level": "foundation"
    },
    {
      "id": "ext-bn-prior-check",
      "source": "Extended",
      "topic": "Bayesian Networks",
      "origin": "extended",
      "stem": "In the 2024/25 network, P(C | A) = 0.7 and P(C | ¬A) = 0.2 with P(A) = 0.1. What is the prior probability P(C)?",
      "code": null,
      "diagram": "bn24",
      "options": [
        {
          "text": "0.25",
          "correct": true,
          "why": {
            "en": "By total probability: P(C) = P(A)P(C|A) + P(¬A)P(C|¬A) = 0.1×0.7 + 0.9×0.2 = 0.07 + 0.18 = 0.25.",
            "zh": "全概率公式：P(C) = 0.1×0.7 + 0.9×0.2 = 0.07 + 0.18 = 0.25。"
          }
        },
        {
          "text": "0.45",
          "correct": false,
          "why": {
            "en": "0.45 = 0.7 + 0.2 − 0.45 simply adds the two CPT entries without weighting by P(A), P(¬A).",
            "zh": "0.45 直接把两行 CPT 相加，没有用 P(A)、P(¬A) 加权。"
          }
        },
        {
          "text": "0.09",
          "correct": false,
          "why": {
            "en": "0.09 = 0.9 × 0.2 uses only the ¬A branch.",
            "zh": "0.09 只算了 ¬A 分支。"
          }
        },
        {
          "text": "0.7",
          "correct": false,
          "why": {
            "en": "0.7 is just P(C|A), ignoring the ¬A branch.",
            "zh": "0.7 只是 P(C|A)，忽略了 ¬A 分支。"
          }
        }
      ],
      "steps": {
        "en": [
          "Total probability: P(C) = Σ_A P(A)P(C|A) = 0.1×0.7 + 0.9×0.2 = 0.25."
        ],
        "zh": [
          "全概率公式：P(C)=Σ_A P(A)P(C|A)=0.07+0.18=0.25。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "prior",
      "level": "foundation"
    },
    {
      "id": "ext-bn-prior-BD",
      "source": "Extended",
      "topic": "Bayesian Networks",
      "origin": "extended",
      "stem": "In the 2024/25 network, given P(B)=0.5 and P(D|A,B)=0.9, P(D|¬A,B)=0.6, what is P(D | B)?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "0.63",
          "correct": true,
          "why": {
            "en": "Marginalise A within the fixed condition B: P(D|B) = P(A)P(D|A,B) + P(¬A)P(D|¬A,B) = 0.1×0.9 + 0.9×0.6 = 0.09 + 0.54 = 0.63.",
            "zh": "在固定 B 下对 A 边缘化：P(D|B) = 0.1×0.9 + 0.9×0.6 = 0.09 + 0.54 = 0.63。"
          }
        },
        {
          "text": "0.75",
          "correct": false,
          "why": {
            "en": "0.75 averages 0.9 and 0.6 equally, ignoring the very unequal priors P(A)=0.1 and P(¬A)=0.9.",
            "zh": "0.75 把 0.9 和 0.6 等权平均，忽略了悬殊的先验 P(A)=0.1 与 P(¬A)=0.9。"
          }
        },
        {
          "text": "0.8",
          "correct": false,
          "why": {
            "en": "0.8 would require P(A)≈0.4 rather than 0.1.",
            "zh": "0.8 相当于错用 P(A)≈0.4。"
          }
        },
        {
          "text": "0.6",
          "correct": false,
          "why": {
            "en": "0.6 is only P(D|¬A,B), ignoring the A branch.",
            "zh": "0.6 只是 P(D|¬A,B)，忽略了 A 分支。"
          }
        }
      ],
      "steps": {
        "en": [
          "P(D|B) = P(A)P(D|A,B) + P(¬A)P(D|¬A,B) = 0.1×0.9 + 0.9×0.6 = 0.63."
        ],
        "zh": [
          "P(D|B) = 0.1×0.9 + 0.9×0.6 = 0.63。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "prior",
      "level": "foundation"
    },
    {
      "id": "dl24-vanish-def",
      "source": "2024/25 Final · Q3(a)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "What is gradient vanishing in a deep neural network?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "Gradients become extremely small as they are back-propagated through many layers, so early-layer weights barely update.",
          "correct": true,
          "why": {
            "en": "Repeated multiplication by derivatives smaller than 1 (e.g. sigmoid' ≤ 0.25) shrinks the gradient exponentially with depth.",
            "zh": "反向传播中连续乘以小于 1 的导数（如 sigmoid 导数最大 0.25），梯度随层数指数级衰减，导致靠前层的权重几乎不更新。"
          }
        },
        {
          "text": "Gradients grow exponentially and overflow to NaN during back-propagation.",
          "correct": false,
          "why": {
            "en": "That describes gradient explosion, the opposite phenomenon. Correct basis: Result: early layers learn extremely slowly or not at all.",
            "zh": "那是梯度爆炸，与梯度消失相反。正确依据：结果：浅层（靠输入侧）几乎学不到东西。"
          }
        },
        {
          "text": "The loss becomes exactly zero after one epoch.",
          "correct": false,
          "why": {
            "en": "Zero loss is not required for vanishing gradients; only the gradient magnitude tends to 0.",
            "zh": "梯度消失只需梯度趋近 0，并不要求损失恰好为 0。"
          }
        },
        {
          "text": "Weights in later layers are always larger than weights in earlier layers.",
          "correct": false,
          "why": {
            "en": "Weight magnitude is not the definition; the issue is the size of ∂L/∂w. Correct basis: Result: early layers learn extremely slowly or not at all.",
            "zh": "问题在于 ∂L/∂w 的大小，而不是权重本身的数值大小。正确依据：结果：浅层（靠输入侧）几乎学不到东西。"
          }
        }
      ],
      "steps": {
        "en": [
          "Chain rule multiplies local derivatives across layers: if most |∂a/∂z| < 1, the product → 0.",
          "Result: early layers learn extremely slowly or not at all."
        ],
        "zh": [
          "链式法则逐层相乘局部导数：若多数 |∂a/∂z| < 1，乘积 → 0。",
          "结果：浅层（靠输入侧）几乎学不到东西。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "vanish",
      "level": "exam"
    },
    {
      "id": "dl24-explode-def",
      "source": "2024/25 Final · Q3(a)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "What is gradient explosion?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "Gradients grow extremely large during back-propagation, causing unstable or NaN weight updates.",
          "correct": true,
          "why": {
            "en": "When local derivatives (or weights in recurrent unrolling) exceed 1, repeated multiplication makes gradients blow up exponentially, producing huge updates or overflow.",
            "zh": "当局部导数（或循环网络展开时的权重）大于 1，反复相乘会使梯度指数级增大，造成更新过大、震荡甚至 NaN。"
          }
        },
        {
          "text": "Gradients shrink to zero before reaching early layers.",
          "correct": false,
          "why": {
            "en": "That is gradient vanishing. Correct basis: Chain rule product of >1 factors → |∂L/∂w| → ∞; parameters jump wildly or become NaN.",
            "zh": "那是梯度消失。正确依据：链式法则中多个大于 1 的因子连乘 → |∂L/∂w| → ∞；参数剧烈跳变或出现 NaN。"
          }
        },
        {
          "text": "The activation function has no derivative anywhere.",
          "correct": false,
          "why": {
            "en": "Standard activations used in these exams are differentiable almost everywhere.",
            "zh": "本课程的激活函数几乎处处可导。"
          }
        },
        {
          "text": "The optimiser skips batches with small loss.",
          "correct": false,
          "why": {
            "en": "Optimisers do not skip batches based on small loss in this context. Correct basis: Chain rule product of >1 factors → |∂L/∂w| → ∞; parameters jump wildly or become NaN.",
            "zh": "优化器不会因为损失小就跳过批次。正确依据：链式法则中多个大于 1 的因子连乘 → |∂L/∂w| → ∞；参数剧烈跳变或出现 NaN。"
          }
        }
      ],
      "steps": {
        "en": [
          "Chain rule product of >1 factors → |∂L/∂w| → ∞; parameters jump wildly or become NaN."
        ],
        "zh": [
          "链式法则中多个大于 1 的因子连乘 → |∂L/∂w| → ∞；参数剧烈跳变或出现 NaN。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "explod",
      "level": "exam"
    },
    {
      "id": "dl24-vanish-fix",
      "source": "2024/25 Final · Q3(a)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "In the 2024/25 question on gradient vanishing / explosion, which of the following are standard remedies? Select all that apply.",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "Use ReLU-family activations (e.g. ReLU / Leaky ReLU) instead of sigmoid in hidden layers.",
          "correct": true,
          "why": {
            "en": "ReLU's derivative is 1 for positive inputs, avoiding sigmoid's saturating maximum derivative of 0.25.",
            "zh": "ReLU 在正区间导数为 1，避免 sigmoid 最大仅 0.25 的饱和导数。"
          }
        },
        {
          "text": "Use careful weight initialisation (He / Xavier) and gradient clipping / normalisation layers.",
          "correct": true,
          "why": {
            "en": "He/Xavier initialisation keeps activation scales stable; clipping and Batch/LayerNorm bound gradient magnitude.",
            "zh": "He/Xavier 初始化保持尺度稳定；梯度裁剪与归一化层限制梯度幅度。"
          }
        },
        {
          "text": "Use residual (skip) connections in deep networks.",
          "correct": true,
          "why": {
            "en": "Skip connections give gradients a short direct path backwards, reducing repeated multiplication by small Jacobians.",
            "zh": "残差连接为梯度提供直接的回传通路，减少反复乘以小雅可比因子。"
          }
        },
        {
          "text": "Use sigmoid in every layer and raise the learning rate to 10.",
          "correct": false,
          "why": {
            "en": "False: sigmoid saturates and worsens vanishing, and a huge learning rate destabilises training.",
            "zh": "错误：sigmoid 更易饱和，会加剧梯度消失；过大学习率会让训练更不稳定。"
          }
        }
      ],
      "steps": {
        "en": [
          "Vanishing/exploding gradients come from repeated multiplication through layers.",
          "Fixes: non-saturating activations (ReLU/Leaky ReLU), residual connections, He/Xavier initialisation, Batch/LayerNorm, gradient clipping.",
          "Sigmoid saturation + learning rate 10 makes the problem worse, not better."
        ],
        "zh": [
          "梯度消失/爆炸源于多层连乘。",
          "对策：非饱和激活（ReLU/Leaky ReLU）、残差连接、He/Xavier 初始化、Batch/LayerNorm、梯度裁剪。",
          "全用 sigmoid 且把学习率调到 10 只会让问题更严重。"
        ]
      },
      "key": {
        "en": "Non-saturating activations, residual paths, sound initialisation and clipping/normalisation all stabilise gradient flow.",
        "zh": "非饱和激活、残差通路、合理初始化与裁剪/归一化都能稳定梯度传播。"
      },
      "multi": true,
      "paper": "2024/25 Final",
      "stratum": "vanish",
      "level": "challenge"
    },
    {
      "id": "dl24-sigmoid-disadvantage",
      "source": "2024/25 Final · Q3(b)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "What is the main disadvantage of the sigmoid activation in deep networks?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "Its derivative is at most 0.25 and vanishes in the saturated tails, which slows learning and causes vanishing gradients; outputs are also not zero-centred.",
          "correct": true,
          "why": {
            "en": "σ'(z) = σ(z)(1−σ(z)) ≤ 0.25, so deep chains of sigmoid shrink gradients; outputs in (0,1) also shift the mean positive, slowing convergence.",
            "zh": "σ'(z)=σ(z)(1−σ(z)) ≤ 0.25，多层连乘迅速衰减；且输出在 (0,1) 不以 0 为中心，会使后续层输入均值偏正。"
          }
        },
        {
          "text": "It outputs negative values only.",
          "correct": false,
          "why": {
            "en": "Sigmoid outputs lie in (0,1), never negative.",
            "zh": "sigmoid 输出范围是 (0,1)，不会为负。"
          }
        },
        {
          "text": "It is not differentiable anywhere.",
          "correct": false,
          "why": {
            "en": "Sigmoid is smoothly differentiable everywhere. Correct basis: σ'(z) = σ(z)(1−σ(z)) ≤ 0.25, so deep chains of sigmoid shrink gradients; outputs in (0,1) also shift the mean positive, slowing convergence.",
            "zh": "sigmoid 处处光滑可导。正确依据：σ'(z)=σ(z)(1−σ(z)) ≤ 0.25，多层连乘迅速衰减；且输出在 (0,1) 不以 0 为中心，会使后续层输入均值偏正。"
          }
        },
        {
          "text": "It always produces gradients larger than 1.",
          "correct": false,
          "why": {
            "en": "Its derivative never exceeds 0.25, so it cannot produce >1 gradients.",
            "zh": "其导数最大 0.25，不可能大于 1。"
          }
        }
      ],
      "steps": {
        "en": [
          "σ'(z) = σ(z)(1−σ(z)) ≤ 0.25, so deep chains of sigmoid shrink gradients; outputs in (0,1) also shift the mean positive, slowing convergence."
        ],
        "zh": [
          "σ'(z)=σ(z)(1−σ(z)) ≤ 0.25，多层连乘迅速衰减；且输出在 (0,1) 不以 0 为中心，会使后续层输入均值偏正。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "sigmoid",
      "level": "exam"
    },
    {
      "id": "dl24-tanh-disadvantage",
      "source": "2024/25 Final · Q3(b)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "Tanh is zero-centred unlike sigmoid, yet it still has a key drawback. What is it?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "It still saturates at both tails with derivative approaching 0, so deep networks suffer vanishing gradients.",
          "correct": true,
          "why": {
            "en": "tanh'(z) = 1 − tanh²(z) ≤ 1, and tends to 0 for large |z|; saturation still kills gradients in deep stacks even though tanh fixes the zero-centring issue.",
            "zh": "tanh'(z)=1−tanh²(z) ≤ 1，当 |z| 较大时趋近 0；虽然解决了零均值问题，但饱和区仍会导致深层梯度消失。"
          }
        },
        {
          "text": "Its output range is (0, 1) only.",
          "correct": false,
          "why": {
            "en": "tanh maps to (−1, 1), not (0, 1).",
            "zh": "tanh 的值域是 (−1,1)，不是 (0,1)。"
          }
        },
        {
          "text": "It is discontinuous at z = 0.",
          "correct": false,
          "why": {
            "en": "tanh is continuous and smooth everywhere, including z = 0 (where its derivative is 1).",
            "zh": "tanh 处处连续光滑，z=0 处导数为 1。"
          }
        },
        {
          "text": "Its derivative is always exactly 1.",
          "correct": false,
          "why": {
            "en": "tanh'(z) = 1 − tanh²(z) varies between 0 and 1; it is 1 only at z = 0.",
            "zh": "tanh'(z)=1−tanh²(z) 在 0 到 1 之间，仅在 z=0 等于 1。"
          }
        }
      ],
      "steps": {
        "en": [
          "tanh'(z) = 1 − tanh²(z) ≤ 1, and tends to 0 for large |z|; saturation still kills gradients in deep stacks even though tanh fixes the zero-centring issue."
        ],
        "zh": [
          "tanh'(z)=1−tanh²(z) ≤ 1，当 |z| 较大时趋近 0；虽然解决了零均值问题，但饱和区仍会导致深层梯度消失。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "sigmoid",
      "level": "exam"
    },
    {
      "id": "dl24-relu-advantage",
      "source": "2024/25 Final · Q3(b)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "Why is ReLU generally preferred over sigmoid/tanh in hidden layers of deep networks?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "For z > 0 its derivative is a constant 1 (no saturation), so gradients flow well and computation is cheap.",
          "correct": true,
          "why": {
            "en": "ReLU(z) = max(0, z) has derivative 1 for z > 0 (and 0 for z < 0), avoiding the vanishing derivative of sigmoid/tanh in positive activations and requiring only a threshold operation.",
            "zh": "ReLU(z)=max(0,z) 在 z>0 时导数恒为 1（z<0 时为 0），避免正区饱和，计算只需阈值比较，非常高效。"
          }
        },
        {
          "text": "Its derivative is larger than 1 for all positive z, amplifying signal.",
          "correct": false,
          "why": {
            "en": "The positive derivative is exactly 1, not >1 (it does not amplify).",
            "zh": "正半轴导数恰为 1，不会放大。"
          }
        },
        {
          "text": "It maps every input into the bounded interval (−1, 1).",
          "correct": false,
          "why": {
            "en": "ReLU is unbounded above; bounded (−1,1) is tanh.",
            "zh": "ReLU 上无界；(−1,1) 是 tanh 的值域。"
          }
        },
        {
          "text": "It makes the network linear, avoiding local minima entirely.",
          "correct": false,
          "why": {
            "en": "A stack of ReLU layers is still highly non-linear; it does not eliminate local minima.",
            "zh": "多层 ReLU 仍是非线性的，也不能消除局部极小值。"
          }
        }
      ],
      "steps": {
        "en": [
          "ReLU'(z) = 1 if z > 0 else 0 (subgradient 0 at z=0); sigmoid' ≤ 0.25; tanh' ≤ 1 with saturation."
        ],
        "zh": [
          "ReLU'(z) = 1 (z>0)，0 (z<0)；sigmoid' ≤ 0.25，tanh' 在两端饱和趋 0。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "relu",
      "level": "exam"
    },
    {
      "id": "dl24-nonlinear-necessary",
      "source": "2024/25 Final · Q3(c)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "Why are non-linear activation functions necessary in a deep neural network?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "Without them, any stack of linear layers collapses into a single linear transformation, so the network cannot model non-linear decision boundaries.",
          "correct": true,
          "why": {
            "en": "W₂(W₁x + b₁) + b₂ = (W₂W₁)x + (W₂b₁ + b₂) — composition of linear maps is linear; non-linearity gives universal approximation power.",
            "zh": "W₂(W₁x+b₁)+b₂ = (W₂W₁)x + (W₂b₁+b₂)，线性层的复合仍是线性变换；加入非线性才能拟合复杂边界（万能逼近）。"
          }
        },
        {
          "text": "Because gradient descent only works on non-linear loss functions.",
          "correct": false,
          "why": {
            "en": "Gradient descent works on differentiable linear losses too (e.g. linear regression).",
            "zh": "线性回归等线性损失同样可用梯度下降。"
          }
        },
        {
          "text": "Because weights must stay non-negative during training.",
          "correct": false,
          "why": {
            "en": "Weights can be negative; activation choice does not enforce sign constraints.",
            "zh": "权重允许为负，激活函数不限制权重符号。"
          }
        },
        {
          "text": "Because linear layers cannot be differentiated.",
          "correct": false,
          "why": {
            "en": "Linear layers are trivially differentiable — that is not the issue. Correct basis: Non-linear activations let networks approximate arbitrary continuous functions on compact domains.",
            "zh": "线性层非常容易求导，这不是原因。正确依据：非线性激活赋予网络逼近复杂函数的能力。"
          }
        }
      ],
      "steps": {
        "en": [
          "Without non-linearity, depth adds no representational power: a deep linear net = one linear layer.",
          "Non-linear activations let networks approximate arbitrary continuous functions on compact domains."
        ],
        "zh": [
          "缺少非线性时，深度不增加表达能力：多层线性网络 = 单层线性网络。",
          "非线性激活赋予网络逼近复杂函数的能力。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "nonlinear",
      "level": "exam"
    },
    {
      "id": "dl26-pytorch-mode",
      "source": "2025/26 Final · Q3.1(a)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "The 2025/26 `train(epoch)` function below contains mistakes. Which statements about fixing it are correct? Select all that apply.",
      "code": "def train(epoch):\n    model.eval()\n    for batch_idx, (data, target) in enumerate(train_loader):\n        output = model(data)\n        loss = criterion(output, target)\n        loss.backward()\n        optimizer.step()",
      "diagram": null,
      "options": [
        {
          "text": "Replace `model.eval()` with `model.train()` at the start of the epoch.",
          "correct": true,
          "why": {
            "en": "Training mode enables Dropout and lets BatchNorm use current batch statistics.",
            "zh": "训练模式会启用 Dropout，并让 BatchNorm 使用当前批次统计量。"
          }
        },
        {
          "text": "Add `optimizer.zero_grad()` before `loss.backward()`.",
          "correct": true,
          "why": {
            "en": "PyTorch accumulates gradients into `.grad` by default, so old gradients must be cleared each iteration.",
            "zh": "PyTorch 默认累加 `.grad`，每轮迭代前必须清零历史梯度。"
          }
        },
        {
          "text": "Wrap the forward pass in `torch.no_grad()` to speed up training.",
          "correct": false,
          "why": {
            "en": "False: `torch.no_grad()` disables autograd, so `loss.backward()` cannot compute parameter gradients.",
            "zh": "错误：`torch.no_grad()` 会关闭 autograd，`loss.backward()` 无法计算参数梯度。"
          }
        },
        {
          "text": "Move `optimizer.step()` before `loss.backward()` and remove it afterwards.",
          "correct": false,
          "why": {
            "en": "False: `optimizer.step()` must use the freshly computed gradients from `loss.backward()`.",
            "zh": "错误：`optimizer.step()` 必须使用 `loss.backward()` 刚算出的梯度。"
          }
        }
      ],
      "steps": {
        "en": [
          "Error 1: `model.eval()` puts the model in inference mode; use `model.train()`.",
          "Error 2: missing `optimizer.zero_grad()` before `loss.backward()` causes gradient accumulation.",
          "Correct order: `model.train()` → forward → `loss` → `optimizer.zero_grad()` → `loss.backward()` → `optimizer.step()`."
        ],
        "zh": [
          "错误 1：`model.eval()` 是推理模式，应改为 `model.train()`。",
          "错误 2：`loss.backward()` 前缺少 `optimizer.zero_grad()`，会导致梯度累加。",
          "正确顺序：`model.train()` → 前向 → `loss` → `optimizer.zero_grad()` → `loss.backward()` → `optimizer.step()`。"
        ]
      },
      "key": {
        "en": "The two bugs in this loop are `model.eval()` instead of `model.train()` and a missing `optimizer.zero_grad()`.",
        "zh": "这段循环的两处错误是 `model.eval()` 应为 `model.train()`，以及遗漏 `optimizer.zero_grad()`。"
      },
      "multi": true,
      "paper": "2025/26 Final",
      "stratum": "pytorch",
      "level": "challenge"
    },
    {
      "id": "dl26-pytorch-zerograd",
      "source": "2025/26 Final · Q3.1(a)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "Besides the mode error, what line is missing between `loss = criterion(...)` and `loss.backward()` in the 2025/26 training loop?",
      "code": "def train(epoch):\n    model.eval()\n    for batch_idx, (data, target) in enumerate(train_loader):\n        output = model(data)\n        loss = criterion(output, target)\n        loss.backward()\n        optimizer.step()",
      "diagram": null,
      "options": [
        {
          "text": "`optimizer.zero_grad()` — to clear accumulated gradients from the previous iteration.",
          "correct": true,
          "why": {
            "en": "PyTorch accumulates gradients into `.grad` by default; without `zero_grad()`, gradients from all previous batches are summed into the current update.",
            "zh": "PyTorch 默认累加 `.grad`；若不调用 `zero_grad()`，历史批次的梯度会不断累加到当前更新中。"
          }
        },
        {
          "text": "`model.eval()` — to freeze BatchNorm.",
          "correct": false,
          "why": {
            "en": "`model.eval()` is the mistake to remove, not to add. Correct basis: Correct loop: model.train() → output = model(data) → loss = criterion(...) → optimizer.zero_grad() → loss.backward() → optimizer.step().",
            "zh": "`model.eval()` 正是应删去的错误调用。正确依据：正确循环：model.train() → 前向 → 计算 loss → optimizer.zero_grad() → loss.backward() → optimizer.step()。"
          }
        },
        {
          "text": "`optimizer.step()` — placed before backward.",
          "correct": false,
          "why": {
            "en": "`optimizer.step()` is already present after `loss.backward()`; moving it before backward would use stale gradients.",
            "zh": "`optimizer.step()` 已在 backward 之后；放到 backward 之前会用旧梯度更新。"
          }
        },
        {
          "text": "`loss.detach()` — to detach the computation graph.",
          "correct": false,
          "why": {
            "en": "`loss.detach()` would remove the graph needed by `loss.backward()`. Correct basis: Correct loop: model.train() → output = model(data) → loss = criterion(...) → optimizer.zero_grad() → loss.backward() → optimizer.step().",
            "zh": "`loss.detach()` 会切断反向传播所需的计算图。正确依据：正确循环：model.train() → 前向 → 计算 loss → optimizer.zero_grad() → loss.backward() → optimizer.step()。"
          }
        }
      ],
      "steps": {
        "en": [
          "Correct loop: model.train() → output = model(data) → loss = criterion(...) → optimizer.zero_grad() → loss.backward() → optimizer.step()."
        ],
        "zh": [
          "正确循环：model.train() → 前向 → 计算 loss → optimizer.zero_grad() → loss.backward() → optimizer.step()。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "pytorch",
      "level": "challenge"
    },
    {
      "id": "dl26-impact-eval",
      "source": "2025/26 Final · Q3.1(b)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "What are the effects of leaving `model.eval()` during training in the 2025/26 loop? Select all that apply.",
      "code": "def train(epoch):\n    model.eval()\n    for batch_idx, (data, target) in enumerate(train_loader):\n        output = model(data)\n        loss = criterion(output, target)\n        loss.backward()\n        optimizer.step()",
      "diagram": null,
      "options": [
        {
          "text": "Dropout stays disabled, so its regularisation effect is lost.",
          "correct": true,
          "why": {
            "en": "`eval()` turns off stochastic training-only layers such as Dropout.",
            "zh": "`eval()` 会关闭 Dropout 等仅训练期启用的随机层。"
          }
        },
        {
          "text": "BatchNorm uses frozen running statistics instead of the current batch's mean and variance.",
          "correct": true,
          "why": {
            "en": "In eval mode BatchNorm stops updating and using batch statistics, causing a train/eval mismatch.",
            "zh": "评估模式下 BatchNorm 不再更新/使用批次统计量，造成训练与评估行为不一致。"
          }
        },
        {
          "text": "Gradients are not computed at all, so the weights never change.",
          "correct": false,
          "why": {
            "en": "False: autograd is still active; only `torch.no_grad()` disables gradient tracking.",
            "zh": "错误：autograd 仍然工作，只有 `torch.no_grad()` 才会关闭梯度记录。"
          }
        },
        {
          "text": "The optimiser's learning rate automatically becomes zero.",
          "correct": false,
          "why": {
            "en": "False: the learning rate is controlled by the optimiser, not by `model.eval()`.",
            "zh": "错误：学习率由优化器决定，与 `model.eval()` 无关。"
          }
        }
      ],
      "steps": {
        "en": [
          "`model.eval()` switches Dropout off and freezes BatchNorm running mean/variance.",
          "Training therefore loses Dropout regularisation and does not normalise with batch statistics.",
          "Autograd and the learning rate are unaffected by `eval()`."
        ],
        "zh": [
          "`model.eval()` 关闭 Dropout 并冻结 BatchNorm 的运行均值/方差。",
          "训练期因此失去正则化，且不使用当前批次统计量归一化。",
          "autograd 与学习率均不受 `eval()` 影响。"
        ]
      },
      "key": {
        "en": "`eval()` affects Dropout and BatchNorm behaviour only — not autograd or the learning rate.",
        "zh": "`eval()` 只影响 Dropout 与 BatchNorm 的行为，不影响 autograd 或学习率。"
      },
      "multi": true,
      "paper": "2025/26 Final",
      "stratum": "eval",
      "level": "challenge"
    },
    {
      "id": "dl26-impact-nograd",
      "source": "2025/26 Final · Q3.1(b)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "What happens if `optimizer.zero_grad()` is omitted in the training loop?",
      "code": "def train(epoch):\n    model.eval()\n    for batch_idx, (data, target) in enumerate(train_loader):\n        output = model(data)\n        loss = criterion(output, target)\n        loss.backward()\n        optimizer.step()",
      "diagram": null,
      "options": [
        {
          "text": "Gradients accumulate across batches, so parameter updates reflect a growing sum of stale gradients and training becomes unstable or diverges.",
          "correct": true,
          "why": {
            "en": "PyTorch adds new gradients to existing `.grad` tensors; clearing them each iteration ensures `loss.backward()` computes the gradient of the current batch only.",
            "zh": "PyTorch 会把新梯度累加到已有 `.grad` 上；每轮清零才能保证 `loss.backward()` 只反映当前批次。"
          }
        },
        {
          "text": "The model stays permanently in evaluation mode.",
          "correct": false,
          "why": {
            "en": "Mode is controlled by `train()`/`eval()`, not `zero_grad()`. Correct basis: Without zero_grad: grad_t = Σ_{k≤t} ∇L_k instead of ∇L_t → effective step size grows with iteration count → oscillation/divergence.",
            "zh": "模式由 `train()`/`eval()` 控制，与 `zero_grad()` 无关。正确依据：不清零：grad_t = Σ_{k≤t} ∇L_k，而非 ∇L_t → 有效步长随迭代增长 → 震荡或发散。"
          }
        },
        {
          "text": "Each batch's gradient is silently divided by the batch size.",
          "correct": false,
          "why": {
            "en": "No automatic division occurs. Correct basis: Without zero_grad: grad_t = Σ_{k≤t} ∇L_k instead of ∇L_t → effective step size grows with iteration count → oscillation/divergence.",
            "zh": "不会自动除以 batch size。正确依据：不清零：grad_t = Σ_{k≤t} ∇L_k，而非 ∇L_t → 有效步长随迭代增长 → 震荡或发散。"
          }
        },
        {
          "text": "The loss function stops being differentiable.",
          "correct": false,
          "why": {
            "en": "Differentiability of the loss is unaffected. Correct basis: Without zero_grad: grad_t = Σ_{k≤t} ∇L_k instead of ∇L_t → effective step size grows with iteration count → oscillation/divergence.",
            "zh": "损失函数的可导性不受影响。正确依据：不清零：grad_t = Σ_{k≤t} ∇L_k，而非 ∇L_t → 有效步长随迭代增长 → 震荡或发散。"
          }
        }
      ],
      "steps": {
        "en": [
          "Without zero_grad: grad_t = Σ_{k≤t} ∇L_k instead of ∇L_t → effective step size grows with iteration count → oscillation/divergence."
        ],
        "zh": [
          "不清零：grad_t = Σ_{k≤t} ∇L_k，而非 ∇L_t → 有效步长随迭代增长 → 震荡或发散。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "optim",
      "level": "challenge"
    },
    {
      "id": "dl26-relu-vs-sigmoid",
      "source": "2025/26 Final · Q3.2(a)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "Give one reason why ReLU is more commonly used than sigmoid in modern deep networks.",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "ReLU does not saturate for positive inputs (constant gradient 1), avoiding vanishing gradients in deep layers.",
          "correct": true,
          "why": {
            "en": "For z > 0, ReLU'(z) = 1 rather than sigmoid' ≤ 0.25, so gradients propagate through many layers without exponential decay (and ReLU is cheap to compute).",
            "zh": "z>0 时 ReLU 导数恒为 1，而 sigmoid 导数 ≤ 0.25，因此梯度不会随深度指数衰减；此外 ReLU 计算更省。"
          }
        },
        {
          "text": "ReLU always keeps gradients bounded below 0.25.",
          "correct": false,
          "why": {
            "en": "0.25 is the maximum derivative of sigmoid, not a lower bound for ReLU.",
            "zh": "0.25 是 sigmoid 导数的上界，不是 ReLU 的下界。"
          }
        },
        {
          "text": "ReLU outputs values strictly between 0 and 1.",
          "correct": false,
          "why": {
            "en": "That describes sigmoid's (0,1) output, not ReLU's [0, ∞).",
            "zh": "输出 (0,1) 是 sigmoid 的特征；ReLU 值域是 [0,∞)。"
          }
        },
        {
          "text": "ReLU eliminates the need for an optimiser.",
          "correct": false,
          "why": {
            "en": "An optimiser is still required to update weights. Correct basis: Two common reasons: (1) no positive-side saturation → mitigates vanishing gradients; (2) sparse activation & cheap max(0,z) computation.",
            "zh": "仍然需要优化器来更新权重。正确依据：两个常见理由：(1) 正半轴不饱和，缓解梯度消失；(2) 稀疏激活且 max(0,z) 计算简单。"
          }
        }
      ],
      "steps": {
        "en": [
          "Two common reasons: (1) no positive-side saturation → mitigates vanishing gradients; (2) sparse activation & cheap max(0,z) computation."
        ],
        "zh": [
          "两个常见理由：(1) 正半轴不饱和，缓解梯度消失；(2) 稀疏激活且 max(0,z) 计算简单。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "relu",
      "level": "exam"
    },
    {
      "id": "dl26-optimizer-role",
      "source": "2025/26 Final · Q3.2(b)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "What is the role of an optimiser in training a neural network?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "It updates model parameters using the gradients of the loss (e.g. SGD, Adam) to minimise the loss.",
          "correct": true,
          "why": {
            "en": "An optimiser decides how to move parameters in parameter space given ∇L — for example a fixed step (SGD) or adaptive per-parameter steps (Adam).",
            "zh": "优化器根据 ∇L 决定如何更新参数：如 SGD 用固定步长，Adam 为每个参数自适应调整步长，从而最小化损失。"
          }
        },
        {
          "text": "It computes the forward-pass activations of each layer.",
          "correct": false,
          "why": {
            "en": "Forward activations come from the model's layers. Correct basis: Optimiser: θ ← θ − η·(update direction derived from ∇L). Common examples: SGD (with momentum), Adam, RMSprop.",
            "zh": "前向激活由网络层计算。正确依据：优化器：θ ← θ − η·(由 ∇L 得到的更新方向)。常见例子：SGD（带动量）、Adam、RMSprop。"
          }
        },
        {
          "text": "It loads and shuffles the dataset into mini-batches.",
          "correct": false,
          "why": {
            "en": "Data loading/shuffling is done by the DataLoader. Correct basis: Optimiser: θ ← θ − η·(update direction derived from ∇L). Common examples: SGD (with momentum), Adam, RMSprop.",
            "zh": "数据加载与打乱由 DataLoader 完成。正确依据：优化器：θ ← θ − η·(由 ∇L 得到的更新方向)。常见例子：SGD（带动量）、Adam、RMSprop。"
          }
        },
        {
          "text": "It evaluates the final model on the test set.",
          "correct": false,
          "why": {
            "en": "Test evaluation does not update parameters. Correct basis: Optimiser: θ ← θ − η·(update direction derived from ∇L). Common examples: SGD (with momentum), Adam, RMSprop.",
            "zh": "测试评估不更新参数。正确依据：优化器：θ ← θ − η·(由 ∇L 得到的更新方向)。常见例子：SGD（带动量）、Adam、RMSprop。"
          }
        }
      ],
      "steps": {
        "en": [
          "Optimiser: θ ← θ − η·(update direction derived from ∇L). Common examples: SGD (with momentum), Adam, RMSprop."
        ],
        "zh": [
          "优化器：θ ← θ − η·(由 ∇L 得到的更新方向)。常见例子：SGD（带动量）、Adam、RMSprop。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "optim",
      "level": "exam"
    },
    {
      "id": "dl26-sgd-vs-adam",
      "source": "2025/26 Final · Q3.2(b)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "What is one key difference between SGD and Adam?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "SGD uses a single learning rate for all parameters (optionally with momentum), whereas Adam adapts the step size per parameter using estimates of first and second moments of gradients.",
          "correct": true,
          "why": {
            "en": "Adam maintains running averages of gradients (momentum, first moment) and squared gradients (second moment) and normalises per parameter, while vanilla SGD applies the same η·g to every parameter.",
            "zh": "Adam 维护梯度的一阶矩（动量）与二阶矩（梯度平方）滑动平均，对每个参数分别归一化步长；普通 SGD 对所有参数使用同一 η·g。"
          }
        },
        {
          "text": "SGD never uses gradients; Adam does.",
          "correct": false,
          "why": {
            "en": "Both are gradient-based optimisers. Correct basis: SGD: θ ← θ − η∇L (or with momentum). Adam: per-parameter adaptive step using m̂/(√v̂ + ε), combining momentum and RMSProp.",
            "zh": "两者都是基于梯度的优化器。正确依据：SGD：θ ← θ − η∇L（可加动量）；Adam：利用 m̂/(√v̂+ε) 为每个参数自适应缩放步长，兼具动量与 RMSProp。"
          }
        },
        {
          "text": "Adam is always guaranteed to find the global minimum; SGD is not.",
          "correct": false,
          "why": {
            "en": "Neither guarantees a global optimum on non-convex deep networks. Correct basis: SGD: θ ← θ − η∇L (or with momentum). Adam: per-parameter adaptive step using m̂/(√v̂ + ε), combining momentum and RMSProp.",
            "zh": "在非凸深度网络上二者都不保证全局最优。正确依据：SGD：θ ← θ − η∇L（可加动量）；Adam：利用 m̂/(√v̂+ε) 为每个参数自适应缩放步长，兼具动量与 RMSProp。"
          }
        },
        {
          "text": "SGD can only be used with ReLU, Adam only with sigmoid.",
          "correct": false,
          "why": {
            "en": "Optimiser choice is independent of activation function. Correct basis: SGD: θ ← θ − η∇L (or with momentum). Adam: per-parameter adaptive step using m̂/(√v̂ + ε), combining momentum and RMSProp.",
            "zh": "优化器与激活函数的选择相互独立。正确依据：SGD：θ ← θ − η∇L（可加动量）；Adam：利用 m̂/(√v̂+ε) 为每个参数自适应缩放步长，兼具动量与 RMSProp。"
          }
        }
      ],
      "steps": {
        "en": [
          "SGD: θ ← θ − η∇L (or with momentum). Adam: per-parameter adaptive step using m̂/(√v̂ + ε), combining momentum and RMSProp."
        ],
        "zh": [
          "SGD：θ ← θ − η∇L（可加动量）；Adam：利用 m̂/(√v̂+ε) 为每个参数自适应缩放步长，兼具动量与 RMSProp。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "sgd",
      "level": "exam"
    },
    {
      "id": "dlr-recursion-blank",
      "source": "2025/26 Resit · Q3.1(a)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "In this recursive function, what fills the blank so that it sums the elements of `lst`?",
      "code": "def my_sum(lst):\n    # Base case: if the list is empty, return 0\n    if not lst:\n        return 0\n    else:\n        # Recursive case: fill in the missing code here\n        return lst[0] + ________  # Fill in the blank",
      "diagram": null,
      "options": [
        {
          "text": "`my_sum(lst[1:])`",
          "correct": true,
          "why": {
            "en": "The recursive step adds the first element to the sum of the remaining list: `lst[0] + my_sum(lst[1:])`, moving toward the empty-list base case.",
            "zh": "递归步把首元素与剩余列表的和相加：`lst[0] + my_sum(lst[1:])`，逐步逼近空列表的基准情形。"
          }
        },
        {
          "text": "`my_sum(lst)`",
          "correct": false,
          "why": {
            "en": "`my_sum(lst)` repeats the same call forever (infinite recursion). Correct basis: Recursive case: `return lst[0] + my_sum(lst[1:])` reduces the problem size by one element each call.",
            "zh": "`my_sum(lst)` 参数不变，会无限递归。正确依据：递归情形：`return lst[0] + my_sum(lst[1:])`，每次问题规模减 1。"
          }
        },
        {
          "text": "`lst[1:]`",
          "correct": false,
          "why": {
            "en": "`lst[1:]` is a list, so `number + list` raises a TypeError.",
            "zh": "`lst[1:]` 是列表，`数字 + 列表` 会抛出 TypeError。"
          }
        },
        {
          "text": "`my_sum(lst[0])`",
          "correct": false,
          "why": {
            "en": "`lst[0]` is a number, not a list, so `my_sum(lst[0])` fails on indexing/iteration.",
            "zh": "`lst[0]` 是数字而非列表，传给 `my_sum` 会出错。"
          }
        }
      ],
      "steps": {
        "en": [
          "Base case: `if not lst: return 0` stops the recursion.",
          "Recursive case: `return lst[0] + my_sum(lst[1:])` reduces the problem size by one element each call."
        ],
        "zh": [
          "基准情形：`if not lst: return 0` 终止递归。",
          "递归情形：`return lst[0] + my_sum(lst[1:])`，每次问题规模减 1。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "recursion",
      "level": "challenge"
    },
    {
      "id": "dlr-recursion-role",
      "source": "2025/26 Resit · Q3.1(b)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "What is the role of recursion in `my_sum`?",
      "code": "def my_sum(lst):\n    # Base case: if the list is empty, return 0\n    if not lst:\n        return 0\n    else:\n        # Recursive case: fill in the missing code here\n        return lst[0] + ________  # Fill in the blank",
      "diagram": null,
      "options": [
        {
          "text": "It breaks the sum into a base case (empty list → 0) plus a smaller subproblem (sum of the rest of the list), reducing list length until the base case is reached.",
          "correct": true,
          "why": {
            "en": "A recursive solution needs a base case to terminate and a recursive call on a strictly smaller input; here each call shortens the list by one.",
            "zh": "递归解法必须有终止的基准情形，并对更小的输入做递归调用；这里每次调用列表长度减 1。"
          }
        },
        {
          "text": "It stores all elements in a hash table to avoid repeated work.",
          "correct": false,
          "why": {
            "en": "No hash table is used. Correct basis: Each recursive call must move strictly toward the base case to avoid infinite recursion.",
            "zh": "没有使用哈希表。正确依据：每次递归必须逼近基准情形，否则会无限递归。"
          }
        },
        {
          "text": "It loops with a while statement over indices from the end.",
          "correct": false,
          "why": {
            "en": "There is no while loop; recursion replaces explicit iteration. Correct basis: Each recursive call must move strictly toward the base case to avoid infinite recursion.",
            "zh": "函数中没有 while 循环，而是用递归代替显式迭代。正确依据：每次递归必须逼近基准情形，否则会无限递归。"
          }
        },
        {
          "text": "It makes the function run in O(1) time regardless of list length.",
          "correct": false,
          "why": {
            "en": "Each element is visited once with slicing, so time is O(n²) due to copies, not O(1).",
            "zh": "切片会复制列表，时间复杂度为 O(n²)，不是 O(1)。"
          }
        }
      ],
      "steps": {
        "en": [
          "Base case: empty list returns 0. Recursive case: lst[0] + my_sum(lst[1:]).",
          "Each recursive call must move strictly toward the base case to avoid infinite recursion."
        ],
        "zh": [
          "基准情形：空列表返回 0；递归情形：首元素 + 剩余列表的和。",
          "每次递归必须逼近基准情形，否则会无限递归。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "recursion",
      "level": "challenge"
    },
    {
      "id": "dlr-pytorch-mistake",
      "source": "2025/26 Resit · Q3.2(a)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "The Resit training loop calls `model.train()`, computes loss, `loss.backward()` and `optimizer.step()`, but omits one line. Which line must be added?",
      "code": "def train(epoch):\n    model.train()\n    for batch_idx, (data, target) in enumerate(train_loader):\n        output = model(data)\n        loss = criterion(output, target)\n        loss.backward()\n        optimizer.step()",
      "diagram": null,
      "options": [
        {
          "text": "`optimizer.zero_grad()` before `loss.backward()`",
          "correct": true,
          "why": {
            "en": "Gradients accumulate by default in PyTorch, so `optimizer.zero_grad()` must clear old `.grad` values before each `backward()`.",
            "zh": "PyTorch 默认累加梯度，因此每轮 `backward()` 之前都要用 `optimizer.zero_grad()` 清零旧梯度。"
          }
        },
        {
          "text": "`model.eval()` after `optimizer.step()`",
          "correct": false,
          "why": {
            "en": "`model.eval()` would put the model in inference mode during training. Correct basis: Correct: model.train() → forward → loss → optimizer.zero_grad() → loss.backward() → optimizer.step().",
            "zh": "训练中调用 `model.eval()` 会切到评估模式。正确依据：正确流程：model.train() → 前向 → loss → optimizer.zero_grad() → loss.backward() → optimizer.step()。"
          }
        },
        {
          "text": "`loss.detach()` before `loss.backward()`",
          "correct": false,
          "why": {
            "en": "Detaching the loss would break back-propagation. Correct basis: Correct: model.train() → forward → loss → optimizer.zero_grad() → loss.backward() → optimizer.step().",
            "zh": "detach loss 会切断反向传播。正确依据：正确流程：model.train() → 前向 → loss → optimizer.zero_grad() → loss.backward() → optimizer.step()。"
          }
        },
        {
          "text": "`optimizer.step()` twice per batch",
          "correct": false,
          "why": {
            "en": "Stepping twice does not fix gradient accumulation and corrupts the update schedule.",
            "zh": "每批 step 两次既不能解决梯度累加，也会破坏更新节奏。"
          }
        }
      ],
      "steps": {
        "en": [
          "Correct: model.train() → forward → loss → optimizer.zero_grad() → loss.backward() → optimizer.step()."
        ],
        "zh": [
          "正确流程：model.train() → 前向 → loss → optimizer.zero_grad() → loss.backward() → optimizer.step()。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "pytorch",
      "level": "challenge"
    },
    {
      "id": "dlr-pytorch-consequence",
      "source": "2025/26 Resit · Q3.2(b)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "What is the likely consequence of the missing line in the Resit training loop?",
      "code": "def train(epoch):\n    model.train()\n    for batch_idx, (data, target) in enumerate(train_loader):\n        output = model(data)\n        loss = criterion(output, target)\n        loss.backward()\n        optimizer.step()",
      "diagram": null,
      "options": [
        {
          "text": "Gradients from previous iterations accumulate, making updates too large and causing unstable training or divergence.",
          "correct": true,
          "why": {
            "en": "Because `.grad` persists across batches, the optimiser steps using the sum of many past gradients, effectively increasing the learning rate with every batch.",
            "zh": "`.grad` 在批次之间持续保留，优化器用多个历史梯度之和更新，等效学习率随迭代不断增大，训练不稳定甚至发散。"
          }
        },
        {
          "text": "Nothing changes — PyTorch automatically resets `.grad` each batch.",
          "correct": false,
          "why": {
            "en": "PyTorch deliberately accumulates gradients; `zero_grad()` is required. Correct basis: Without clearing, g_t = ∇L_t + ∇L_{t−1} + … + ∇L₁, so step sizes grow and the optimiser overshoots minima.",
            "zh": "PyTorch 刻意保留梯度累加，必须显式 `zero_grad()`。正确依据：不清零时 g_t = ∇L_t + … + ∇L₁，步长不断变大，容易越过极小值。"
          }
        },
        {
          "text": "The model switches to evaluation mode automatically.",
          "correct": false,
          "why": {
            "en": "Mode only changes via `train()`/`eval()`. Correct basis: Without clearing, g_t = ∇L_t + ∇L_{t−1} + … + ∇L₁, so step sizes grow and the optimiser overshoots minima.",
            "zh": "模式只能通过 `train()`/`eval()` 切换。正确依据：不清零时 g_t = ∇L_t + … + ∇L₁，步长不断变大，容易越过极小值。"
          }
        },
        {
          "text": "The loss gradient becomes exactly zero.",
          "correct": false,
          "why": {
            "en": "Gradients grow rather than vanish here. Correct basis: Without clearing, g_t = ∇L_t + ∇L_{t−1} + … + ∇L₁, so step sizes grow and the optimiser overshoots minima.",
            "zh": "此处梯度是越累越大，而非归零。正确依据：不清零时 g_t = ∇L_t + … + ∇L₁，步长不断变大，容易越过极小值。"
          }
        }
      ],
      "steps": {
        "en": [
          "Without clearing, g_t = ∇L_t + ∇L_{t−1} + … + ∇L₁, so step sizes grow and the optimiser overshoots minima."
        ],
        "zh": [
          "不清零时 g_t = ∇L_t + … + ∇L₁，步长不断变大，容易越过极小值。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "pytorch",
      "level": "challenge"
    },
    {
      "id": "dlr-local-min",
      "source": "2025/26 Resit · Q4(a)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "What is a local minimum in an error/loss landscape?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "A point where the loss is lower than at all nearby points, but not necessarily the lowest point overall (the global minimum).",
          "correct": true,
          "why": {
            "en": "Local minimum: L(θ*) ≤ L(θ) for θ in a neighbourhood of θ*, whereas a global minimum satisfies this for all θ in the whole space.",
            "zh": "局部极小值指在某邻域内损失最低（L(θ*) ≤ L(θ)），但未必是整个参数空间的最低点（全局极小值）。"
          }
        },
        {
          "text": "The lowest loss value achievable anywhere in the entire parameter space.",
          "correct": false,
          "why": {
            "en": "That is the definition of the global minimum. Correct basis: Local: lowest in a neighbourhood. Global: lowest everywhere. Non-convex deep networks have many local minima and saddle points.",
            "zh": "那是全局极小值的定义。正确依据：局部：邻域内最低；全局：全域最低。非凸深度网络存在大量局部极小值与鞍点。"
          }
        },
        {
          "text": "A point where the loss gradient is undefined.",
          "correct": false,
          "why": {
            "en": "At a differentiable local minimum the gradient is zero (defined), not undefined.",
            "zh": "可导的局部极小值处梯度为零（有定义），不是无定义。"
          }
        },
        {
          "text": "A training batch with the smallest number of samples.",
          "correct": false,
          "why": {
            "en": "Batch size is unrelated to the loss landscape. Correct basis: Local: lowest in a neighbourhood. Global: lowest everywhere. Non-convex deep networks have many local minima and saddle points.",
            "zh": "批次大小与损失曲面的极值无关。正确依据：局部：邻域内最低；全局：全域最低。非凸深度网络存在大量局部极小值与鞍点。"
          }
        }
      ],
      "steps": {
        "en": [
          "Local: lowest in a neighbourhood. Global: lowest everywhere. Non-convex deep networks have many local minima and saddle points."
        ],
        "zh": [
          "局部：邻域内最低；全局：全域最低。非凸深度网络存在大量局部极小值与鞍点。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "local-min",
      "level": "exam"
    },
    {
      "id": "dlr-local-min-problem",
      "source": "2025/26 Resit · Q4(a)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "Why are local minima problematic for gradient-based training?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "Gradient descent has zero gradient at a minimum and cannot escape on its own, so it can get stuck at a suboptimal loss higher than the global minimum.",
          "correct": true,
          "why": {
            "en": "With ∇L ≈ 0 at a local minimum, pure gradient descent stops there even though a better solution may exist elsewhere in the non-convex landscape.",
            "zh": "在局部极小值处 ∇L ≈ 0，纯梯度下降会停在原地，尽管非凸空间中别处可能有更好的解。"
          }
        },
        {
          "text": "Because they make the loss function non-differentiable everywhere.",
          "correct": false,
          "why": {
            "en": "Local minima are differentiable stationary points, not non-differentiable regions.",
            "zh": "局部极小值是可导的驻点，不是不可导区域。"
          }
        },
        {
          "text": "Because they always cause gradients to explode to infinity.",
          "correct": false,
          "why": {
            "en": "Exploding gradients are a separate phenomenon. Correct basis: At a local minimum ∇L = 0 ⇒ θ stops changing ⇒ training converges to a possibly suboptimal solution.",
            "zh": "梯度爆炸是另一种现象。正确依据：局部极小值处 ∇L=0 ⇒ 参数不再更新 ⇒ 可能收敛到较差的解。"
          }
        },
        {
          "text": "Because they prevent the data loader from shuffling batches.",
          "correct": false,
          "why": {
            "en": "Data loading is independent of the optimiser's landscape. Correct basis: At a local minimum ∇L = 0 ⇒ θ stops changing ⇒ training converges to a possibly suboptimal solution.",
            "zh": "数据打乱与损失曲面无关。正确依据：局部极小值处 ∇L=0 ⇒ 参数不再更新 ⇒ 可能收敛到较差的解。"
          }
        }
      ],
      "steps": {
        "en": [
          "At a local minimum ∇L = 0 ⇒ θ stops changing ⇒ training converges to a possibly suboptimal solution."
        ],
        "zh": [
          "局部极小值处 ∇L=0 ⇒ 参数不再更新 ⇒ 可能收敛到较差的解。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "local-min",
      "level": "exam"
    },
    {
      "id": "dlr-local-min-escape",
      "source": "2025/26 Resit · Q4(a)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "In the 2025/26 Resit question on local minima, which strategies help escape local minima or poor stationary points? Select all that apply.",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "Use stochastic mini-batch gradients (SGD).",
          "correct": true,
          "why": {
            "en": "Mini-batch noise perturbs the trajectory and can push it out of shallow minima or saddle points.",
            "zh": "小批量梯度的随机噪声能扰动轨迹，有助于跳出浅极小值或鞍点。"
          }
        },
        {
          "text": "Add momentum or use a learning-rate schedule / restarts.",
          "correct": true,
          "why": {
            "en": "Momentum carries updates over small barriers; restarts or a suitable LR schedule give a fresh chance to explore.",
            "zh": "动量可越过小势垒；学习率重启或调度提供重新探索的机会。"
          }
        },
        {
          "text": "Decrease the learning rate to 0 after the first batch and remove all randomness.",
          "correct": false,
          "why": {
            "en": "False: a zero learning rate freezes parameters and removing noise makes escape harder.",
            "zh": "错误：学习率归零会冻结参数，去掉随机性更难跳出。"
          }
        },
        {
          "text": "Set all weights to exactly zero before every epoch.",
          "correct": false,
          "why": {
            "en": "False: zeroing weights destroys learned features each epoch and breaks symmetry breaking.",
            "zh": "错误：每轮权重清零会毁掉已学特征，并破坏对称性破缺。"
          }
        }
      ],
      "steps": {
        "en": [
          "SGD mini-batch noise perturbs the search away from shallow minima.",
          "Momentum and learning-rate schedules/restarts help cross small barriers.",
          "Zero LR or repeatedly zeroing all weights cannot help optimisation."
        ],
        "zh": [
          "SGD 小批量噪声使搜索轨迹偏离浅极小值。",
          "动量与学习率调度/重启有助于越过小势垒。",
          "学习率归零或每轮清零权重都不能帮助优化。"
        ]
      },
      "key": {
        "en": "Noise (SGD) and momentum / LR restarts help escape; freezing the step size or zeroing weights does not.",
        "zh": "随机噪声（SGD）与动量/学习率重启有助跳出；冻结步长或清零权重无益。"
      },
      "multi": true,
      "paper": "2025/26 Resit",
      "stratum": "local-min",
      "level": "challenge"
    },
    {
      "id": "dlr-sgd-def",
      "source": "2025/26 Resit · Q4(b)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "What is stochastic gradient descent (SGD)?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "Gradient descent that estimates the gradient using one sample or a mini-batch instead of the full dataset at each step.",
          "correct": true,
          "why": {
            "en": "SGD replaces ∇L over all N examples with ∇L_i (or a mini-batch average), giving a noisy but much cheaper gradient estimate per update.",
            "zh": "SGD 用单个样本或小批量平均梯度代替全数据集梯度，每次更新更便宜，且带有噪声。"
          }
        },
        {
          "text": "Gradient descent that always uses the entire dataset for every single update.",
          "correct": false,
          "why": {
            "en": "Using the full dataset every step is vanilla/batch gradient descent. Correct basis: Batch GD: θ ← θ − η·(1/N)Σᵢ∇Lᵢ(θ). SGD (mini-batch B): θ ← θ − η·(1/|B|)Σ_{i∈B}∇Lᵢ(θ).",
            "zh": "每次用全数据集是批量（vanilla）梯度下降。正确依据：批量梯度下降：θ ← θ − η·(1/N)Σ∇Lᵢ；SGD：θ ← θ − η·(1/|B|)Σ_{i∈B}∇Lᵢ。"
          }
        },
        {
          "text": "A method that computes gradients without a loss function.",
          "correct": false,
          "why": {
            "en": "SGD still needs a differentiable loss. Correct basis: Batch GD: θ ← θ − η·(1/N)Σᵢ∇Lᵢ(θ). SGD (mini-batch B): θ ← θ − η·(1/|B|)Σ_{i∈B}∇Lᵢ(θ).",
            "zh": "SGD 仍需要可导的损失函数。正确依据：批量梯度下降：θ ← θ − η·(1/N)Σ∇Lᵢ；SGD：θ ← θ − η·(1/|B|)Σ_{i∈B}∇Lᵢ。"
          }
        },
        {
          "text": "An optimiser that requires no learning rate.",
          "correct": false,
          "why": {
            "en": "SGD still has a learning rate η. Correct basis: Batch GD: θ ← θ − η·(1/N)Σᵢ∇Lᵢ(θ). SGD (mini-batch B): θ ← θ − η·(1/|B|)Σ_{i∈B}∇Lᵢ(θ).",
            "zh": "SGD 仍需要学习率 η。正确依据：批量梯度下降：θ ← θ − η·(1/N)Σ∇Lᵢ；SGD：θ ← θ − η·(1/|B|)Σ_{i∈B}∇Lᵢ。"
          }
        }
      ],
      "steps": {
        "en": [
          "Batch GD: θ ← θ − η·(1/N)Σᵢ∇Lᵢ(θ). SGD (mini-batch B): θ ← θ − η·(1/|B|)Σ_{i∈B}∇Lᵢ(θ)."
        ],
        "zh": [
          "批量梯度下降：θ ← θ − η·(1/N)Σ∇Lᵢ；SGD：θ ← θ − η·(1/|B|)Σ_{i∈B}∇Lᵢ。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "sgd",
      "level": "exam"
    },
    {
      "id": "dlr-sgd-vs-gd",
      "source": "2025/26 Resit · Q4(b)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "Why is SGD generally preferred over vanilla (full-batch) gradient descent for large datasets?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "Each update is much cheaper and the noisy gradient can help escape shallow local minima / saddle points, allowing more updates in the same time.",
          "correct": true,
          "why": {
            "en": "Full-batch GD must scan the whole dataset for every step; SGD performs many cheap, noisy updates per epoch and its stochasticity acts as implicit regularisation and an escape mechanism.",
            "zh": "全批量 GD 每走一步都要扫完整个数据集；SGD 每轮能做多次廉价更新，随机噪声还有隐式正则化与跳出鞍点的作用。"
          }
        },
        {
          "text": "Because it always finds the exact global minimum in one step.",
          "correct": false,
          "why": {
            "en": "No optimiser guarantees a global minimum in one step on non-convex problems.",
            "zh": "非凸问题上没有优化器能保证一步到全局最优。"
          }
        },
        {
          "text": "Because it needs no learning-rate tuning whatsoever.",
          "correct": false,
          "why": {
            "en": "SGD still requires choosing a learning rate (and often a schedule). Correct basis: Cost per update: O(N) for full-batch vs O(|B|) for mini-batch SGD; noise helps leave shallow minima/saddles.",
            "zh": "SGD 仍需设置学习率（常配合学习率调度）。正确依据：单步开销：全批量 O(N)，小批量 SGD O(|B|)；噪声有助于离开浅极小值与鞍点。"
          }
        },
        {
          "text": "Because it never uses any training examples twice.",
          "correct": false,
          "why": {
            "en": "Multiple epochs reuse examples. Correct basis: Cost per update: O(N) for full-batch vs O(|B|) for mini-batch SGD; noise helps leave shallow minima/saddles.",
            "zh": "多轮训练会多次使用样本。正确依据：单步开销：全批量 O(N)，小批量 SGD O(|B|)；噪声有助于离开浅极小值与鞍点。"
          }
        }
      ],
      "steps": {
        "en": [
          "Cost per update: O(N) for full-batch vs O(|B|) for mini-batch SGD; noise helps leave shallow minima/saddles."
        ],
        "zh": [
          "单步开销：全批量 O(N)，小批量 SGD O(|B|)；噪声有助于离开浅极小值与鞍点。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "sgd",
      "level": "exam"
    },
    {
      "id": "ext-dl-sigmoid-deriv",
      "source": "Extended",
      "topic": "Deep Learning Fundamentals",
      "origin": "extended",
      "stem": "What is the maximum value of the sigmoid derivative σ'(z)?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "0.25",
          "correct": true,
          "why": {
            "en": "σ'(z) = σ(z)(1 − σ(z)) is maximised when σ(z) = 0.5 (at z = 0), giving 0.5 × 0.5 = 0.25.",
            "zh": "σ'(z)=σ(z)(1−σ(z)) 在 σ(z)=0.5（即 z=0）时最大，为 0.5×0.5=0.25。"
          }
        },
        {
          "text": "1",
          "correct": false,
          "why": {
            "en": "1 is the maximum derivative of ReLU (for z>0) and tanh at z=0, not sigmoid.",
            "zh": "1 是 ReLU 正半轴及 tanh 在 0 处的导数，不是 sigmoid 的最大导数。"
          }
        },
        {
          "text": "0.5",
          "correct": false,
          "why": {
            "en": "0.5 is σ(0), the sigmoid value at 0, not its derivative.",
            "zh": "0.5 是 σ(0) 的函数值，不是导数。"
          }
        },
        {
          "text": "2",
          "correct": false,
          "why": {
            "en": "2 is impossible for a sigmoid derivative.",
            "zh": "sigmoid 导数不可能达到 2。"
          }
        }
      ],
      "steps": {
        "en": [
          "σ'(z) = σ(z)(1−σ(z)); with u = σ(z) ∈ (0,1), u(1−u) ≤ 1/4."
        ],
        "zh": [
          "令 u=σ(z)∈(0,1)，则 σ'(z)=u(1−u) ≤ 1/4，等号在 u=0.5 取得。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "sigmoid",
      "level": "foundation"
    },
    {
      "id": "ext-dl-tanh-deriv",
      "source": "Extended",
      "topic": "Deep Learning Fundamentals",
      "origin": "extended",
      "stem": "What is tanh'(0)?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "1",
          "correct": true,
          "why": {
            "en": "tanh'(z) = 1 − tanh²(z), and tanh(0) = 0, so tanh'(0) = 1 − 0 = 1.",
            "zh": "tanh'(z)=1−tanh²(z)，且 tanh(0)=0，因此 tanh'(0)=1。"
          }
        },
        {
          "text": "0",
          "correct": false,
          "why": {
            "en": "0 is the derivative of tanh only in the saturated limit |z| → ∞.",
            "zh": "0 只在 |z|→∞ 的饱和极限处成立。"
          }
        },
        {
          "text": "0.25",
          "correct": false,
          "why": {
            "en": "0.25 is the maximum of sigmoid's derivative.",
            "zh": "0.25 是 sigmoid 导数的最大值。"
          }
        },
        {
          "text": "−1",
          "correct": false,
          "why": {
            "en": "tanh is increasing, so its derivative at 0 is positive.",
            "zh": "tanh 单调递增，0 处导数为正。"
          }
        }
      ],
      "steps": {
        "en": [
          "tanh(0)=0 ⇒ tanh'(0)=1−0²=1; tanh'(z)→0 as |z|→∞."
        ],
        "zh": [
          "tanh(0)=0 ⇒ tanh'(0)=1；当 |z|→∞ 时导数趋近 0。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "tanh",
      "level": "foundation"
    },
    {
      "id": "ext-dl-relu-deriv",
      "source": "Extended",
      "topic": "Deep Learning Fundamentals",
      "origin": "extended",
      "stem": "What is the derivative of ReLU(z) = max(0, z) for z < 0?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "0",
          "correct": true,
          "why": {
            "en": "For negative inputs ReLU outputs a constant 0, so its slope (and gradient passed back) is 0 — the 'dying ReLU' region.",
            "zh": "z<0 时 ReLU 恒为 0，斜率为 0，反向传播梯度也为 0（即「死神经元」区）。"
          }
        },
        {
          "text": "1",
          "correct": false,
          "why": {
            "en": "1 is the derivative on the positive branch z > 0.",
            "zh": "1 是 z>0 正半轴的导数。"
          }
        },
        {
          "text": "0.25",
          "correct": false,
          "why": {
            "en": "0.25 relates to sigmoid, not ReLU.",
            "zh": "0.25 属于 sigmoid，不是 ReLU。"
          }
        },
        {
          "text": "z",
          "correct": false,
          "why": {
            "en": "The derivative of a piecewise-linear function is a constant on each branch, not z.",
            "zh": "分段线性函数每段的导数是常数，不是 z。"
          }
        }
      ],
      "steps": {
        "en": [
          "ReLU'(z) = 1 for z > 0, 0 for z < 0 (subgradient 0 at z = 0)."
        ],
        "zh": [
          "ReLU'(z) = 1（z>0），0（z<0）；z=0 处常用次梯度 0。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "relu",
      "level": "foundation"
    },
    {
      "id": "ext-dl-dead-relu",
      "source": "Extended",
      "topic": "Deep Learning Fundamentals",
      "origin": "extended",
      "stem": "What is the 'dying ReLU' problem?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "A ReLU unit stuck in the z < 0 region always outputs 0 and receives zero gradient, so it may never recover during training.",
          "correct": true,
          "why": {
            "en": "When ReLU'(z) = 0, both the forward activation and the backward gradient are 0; if updates never push z positive, that neuron stops learning permanently.",
            "zh": "当 ReLU'(z)=0 时，前向输出与反向梯度均为 0；若参数更新始终无法把 z 推回正值，该神经元就不再学习。"
          }
        },
        {
          "text": "A ReLU unit whose output grows without bound for negative inputs.",
          "correct": false,
          "why": {
            "en": "ReLU outputs 0, not unbounded values, for z < 0.",
            "zh": "z<0 时 ReLU 输出恒为 0，不会发散。"
          }
        },
        {
          "text": "A ReLU unit that has no bias term.",
          "correct": false,
          "why": {
            "en": "Bias presence does not define dying ReLU, though careful initialisation helps avoid it.",
            "zh": "是否有偏置不是定义；合理初始化可缓解该问题。"
          }
        },
        {
          "text": "A ReLU unit that can only be used in the output layer.",
          "correct": false,
          "why": {
            "en": "ReLU is typically a hidden-layer activation; dying ReLU is not an output-layer restriction.",
            "zh": "ReLU 通常用于隐藏层，与输出层限制无关。"
          }
        }
      ],
      "steps": {
        "en": [
          "Mitigations: Leaky ReLU / Parametric ReLU / ELU (non-zero negative slope), careful initialisation, lower learning rate."
        ],
        "zh": [
          "缓解方法：Leaky ReLU / PReLU / ELU（负半轴保留小斜率）、合理初始化、较小学习率。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "relu",
      "level": "foundation"
    },
    {
      "id": "ext-dl-grad-clip",
      "source": "Extended",
      "topic": "Deep Learning Fundamentals",
      "origin": "extended",
      "stem": "How does gradient clipping help with gradient explosion?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "It caps the norm (or element values) of gradients before the optimiser step, preventing huge destructive parameter updates.",
          "correct": true,
          "why": {
            "en": "Clipping rescales the gradient vector when ‖g‖ exceeds a threshold τ: g ← τ·g/‖g‖, bounding the step size without changing the gradient direction.",
            "zh": "当 ‖g‖ 超过阈值 τ 时，裁剪将其缩放为 g ← τ·g/‖g‖，限制步长而不改变梯度方向。"
          }
        },
        {
          "text": "It multiplies all gradients by the learning rate before back-propagation.",
          "correct": false,
          "why": {
            "en": "Multiplying by the learning rate is what the optimiser already does; clipping caps magnitude.",
            "zh": "乘学习率是优化器本身的动作；裁剪是限制梯度幅度。"
          }
        },
        {
          "text": "It replaces the loss function with mean squared error.",
          "correct": false,
          "why": {
            "en": "The loss depends on the task, not on clipping. Correct basis: Common forms: value clipping (clip each component to [−τ, τ]) or norm clipping (g ← g·min(1, τ/‖g‖)).",
            "zh": "损失函数由任务决定，与裁剪无关。正确依据：常见形式：按值裁剪到 [−τ,τ]，或按范数裁剪 g ← g·min(1, τ/‖g‖)。"
          }
        },
        {
          "text": "It removes all non-linear activations from the network.",
          "correct": false,
          "why": {
            "en": "Removing activations would destroy non-linearity. Correct basis: Common forms: value clipping (clip each component to [−τ, τ]) or norm clipping (g ← g·min(1, τ/‖g‖)).",
            "zh": "去掉激活会破坏非线性。正确依据：常见形式：按值裁剪到 [−τ,τ]，或按范数裁剪 g ← g·min(1, τ/‖g‖)。"
          }
        }
      ],
      "steps": {
        "en": [
          "Common forms: value clipping (clip each component to [−τ, τ]) or norm clipping (g ← g·min(1, τ/‖g‖))."
        ],
        "zh": [
          "常见形式：按值裁剪到 [−τ,τ]，或按范数裁剪 g ← g·min(1, τ/‖g‖)。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "other",
      "level": "foundation"
    },
    {
      "id": "ext-dl-batchnorm",
      "source": "Extended",
      "topic": "Deep Learning Fundamentals",
      "origin": "extended",
      "stem": "What is a main benefit of Batch Normalisation during training?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "It normalises layer inputs across the mini-batch, stabilising activation/gradient scales and allowing faster training with larger learning rates.",
          "correct": true,
          "why": {
            "en": "BatchNorm standardises each feature using batch mean/variance (plus learnable γ, β), reducing internal covariate shift and smoothing the optimisation landscape.",
            "zh": "BatchNorm 用批次均值/方差标准化各特征（配可学习 γ、β），减小内部协变量偏移，使优化更平稳、可用更大学习率。"
          }
        },
        {
          "text": "It guarantees the global minimum is found in one epoch.",
          "correct": false,
          "why": {
            "en": "No method guarantees a global minimum in one epoch. Correct basis: Train mode: uses current batch statistics and updates running mean/variance; eval mode: uses the frozen running statistics.",
            "zh": "没有方法能保证一个 epoch 找到全局最优。正确依据：训练模式：使用当前批次统计并更新运行均值/方差；评估模式：使用冻结的运行统计量。"
          }
        },
        {
          "text": "It removes the need for a differentiable loss function.",
          "correct": false,
          "why": {
            "en": "A differentiable loss is still essential. Correct basis: Train mode: uses current batch statistics and updates running mean/variance; eval mode: uses the frozen running statistics.",
            "zh": "可导损失仍是必需的。正确依据：训练模式：使用当前批次统计并更新运行均值/方差；评估模式：使用冻结的运行统计量。"
          }
        },
        {
          "text": "It increases the number of parameters by one per input feature only.",
          "correct": false,
          "why": {
            "en": "BatchNorm has learnable scale/shift parameters per feature, but its role is normalisation, not parameter-counting.",
            "zh": "γ、β 是可学习的缩放/平移参数，核心作用是归一化。"
          }
        }
      ],
      "steps": {
        "en": [
          "Train mode: uses current batch statistics and updates running mean/variance; eval mode: uses the frozen running statistics."
        ],
        "zh": [
          "训练模式：使用当前批次统计并更新运行均值/方差；评估模式：使用冻结的运行统计量。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "batchnorm",
      "level": "foundation"
    },
    {
      "id": "ext-dl-residual",
      "source": "Extended",
      "topic": "Deep Learning Fundamentals",
      "origin": "extended",
      "stem": "How do residual (skip) connections help very deep networks train?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "They provide an identity gradient path y = F(x) + x, so gradients can flow backwards directly to earlier layers and vanish less.",
          "correct": true,
          "why": {
            "en": "Because ∂y/∂x = ∂F/∂x + 1, the '+1' identity term gives gradients a shortcut through many layers, mitigating vanishing gradients and degradation.",
            "zh": "由于 ∂y/∂x = ∂F/∂x + 1，恒等项 '+1' 为梯度提供直达通道，显著缓解深层梯度消失与退化问题。"
          }
        },
        {
          "text": "They double the number of layers without adding any parameters.",
          "correct": false,
          "why": {
            "en": "Skip connections add no new parameters, but they do not 'double the layers' as an automatic mechanism.",
            "zh": "残差连接本身不新增参数，但「层数翻倍」不是它的作用机制。"
          }
        },
        {
          "text": "They replace all convolutions with pooling.",
          "correct": false,
          "why": {
            "en": "They are independent of pooling/convolution choices. Correct basis: Residual block: y = F(x) + x ⇒ ∂L/∂x = (∂L/∂y)(I + ∂F/∂x), so gradient includes a direct identity term.",
            "zh": "与池化/卷积的替换无关。正确依据：残差块 y = F(x) + x ⇒ ∂L/∂x = (∂L/∂y)(I + ∂F/∂x)，含直接恒等梯度通路。"
          }
        },
        {
          "text": "They force every activation to be sigmoid.",
          "correct": false,
          "why": {
            "en": "Residual networks commonly use ReLU, not sigmoid. Correct basis: Residual block: y = F(x) + x ⇒ ∂L/∂x = (∂L/∂y)(I + ∂F/∂x), so gradient includes a direct identity term.",
            "zh": "残差网络常用 ReLU，而非强制 sigmoid。正确依据：残差块 y = F(x) + x ⇒ ∂L/∂x = (∂L/∂y)(I + ∂F/∂x)，含直接恒等梯度通路。"
          }
        }
      ],
      "steps": {
        "en": [
          "Residual block: y = F(x) + x ⇒ ∂L/∂x = (∂L/∂y)(I + ∂F/∂x), so gradient includes a direct identity term."
        ],
        "zh": [
          "残差块 y = F(x) + x ⇒ ∂L/∂x = (∂L/∂y)(I + ∂F/∂x)，含直接恒等梯度通路。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "other",
      "level": "foundation"
    },
    {
      "id": "ext-dl-init",
      "source": "Extended",
      "topic": "Deep Learning Fundamentals",
      "origin": "extended",
      "stem": "Why does proper weight initialisation (e.g. Xavier / He) matter in deep networks?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "It keeps forward activations and backward gradients at a stable scale, reducing the risk of vanishing or exploding signals.",
          "correct": true,
          "why": {
            "en": "Too-small initial weights shrink activations/gradients layer by layer; too-large ones blow them up. Xavier suits tanh/sigmoid, He suits ReLU.",
            "zh": "初始权重过小会让激活与梯度逐层衰减，过大则逐层放大；Xavier 适合 tanh/sigmoid，He 适合 ReLU。"
          }
        },
        {
          "text": "It makes the optimisation problem convex.",
          "correct": false,
          "why": {
            "en": "Initialisation does not make a non-convex deep network convex. Correct basis: Variance-preserving init: Xavier ≈ 1/n_in (linear/tanh); He ≈ 2/n_in (ReLU).",
            "zh": "初始化不会让非凸深度网络变凸。正确依据：保持方差的初始化：Xavier ≈ 1/n_in（tanh/线性）；He ≈ 2/n_in（ReLU）。"
          }
        },
        {
          "text": "It removes the need to compute gradients.",
          "correct": false,
          "why": {
            "en": "Gradients are still required. Correct basis: Variance-preserving init: Xavier ≈ 1/n_in (linear/tanh); He ≈ 2/n_in (ReLU).",
            "zh": "仍需计算梯度。正确依据：保持方差的初始化：Xavier ≈ 1/n_in（tanh/线性）；He ≈ 2/n_in（ReLU）。"
          }
        },
        {
          "text": "It guarantees zero training loss after the first step.",
          "correct": false,
          "why": {
            "en": "No initialisation guarantees zero loss in one step. Correct basis: Variance-preserving init: Xavier ≈ 1/n_in (linear/tanh); He ≈ 2/n_in (ReLU).",
            "zh": "没有任何初始化能保证一步损失归零。正确依据：保持方差的初始化：Xavier ≈ 1/n_in（tanh/线性）；He ≈ 2/n_in（ReLU）。"
          }
        }
      ],
      "steps": {
        "en": [
          "Variance-preserving init: Xavier ≈ 1/n_in (linear/tanh); He ≈ 2/n_in (ReLU)."
        ],
        "zh": [
          "保持方差的初始化：Xavier ≈ 1/n_in（tanh/线性）；He ≈ 2/n_in（ReLU）。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "other",
      "level": "foundation"
    },
    {
      "id": "ext-dl-model-eval",
      "source": "Extended",
      "topic": "Deep Learning Fundamentals",
      "origin": "extended",
      "stem": "Which layer behaviours differ between `model.train()` and `model.eval()` in PyTorch?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "Dropout and Batch Normalisation behave differently; matrix multiplications/convolutions are unchanged.",
          "correct": true,
          "why": {
            "en": "Dropout is active only in train mode, and BatchNorm uses batch statistics in train mode vs running statistics in eval mode; deterministic layers behave the same.",
            "zh": "Dropout 仅在 train 模式生效；BatchNorm 在 train 模式用批次统计，在 eval 模式用运行统计；普通线性/卷积层行为不变。"
          }
        },
        {
          "text": "Convolutions are disabled in eval mode.",
          "correct": false,
          "why": {
            "en": "Convolutions run in both modes. Correct basis: Always call model.train() before training and model.eval() (with torch.no_grad()) for evaluation/testing.",
            "zh": "卷积在两种模式下都正常运行。正确依据：训练前调用 model.train()，评估/测试时调用 model.eval()（通常配合 torch.no_grad()）。"
          }
        },
        {
          "text": "Linear layers stop computing gradients in eval mode.",
          "correct": false,
          "why": {
            "en": "Linear layers still run (eval mode does not by itself disable autograd). Correct basis: Always call model.train() before training and model.eval() (with torch.no_grad()) for evaluation/testing.",
            "zh": "线性层仍会执行（eval 本身不关闭 autograd）。正确依据：训练前调用 model.train()，评估/测试时调用 model.eval()（通常配合 torch.no_grad()）。"
          }
        },
        {
          "text": "Only the optimiser changes; the model is identical.",
          "correct": false,
          "why": {
            "en": "The model's behaviour genuinely changes via Dropout/BatchNorm. Correct basis: Always call model.train() before training and model.eval() (with torch.no_grad()) for evaluation/testing.",
            "zh": "Dropout/BatchNorm 使模型在两种模式下的行为确实不同。正确依据：训练前调用 model.train()，评估/测试时调用 model.eval()（通常配合 torch.no_grad()）。"
          }
        }
      ],
      "steps": {
        "en": [
          "Always call model.train() before training and model.eval() (with torch.no_grad()) for evaluation/testing."
        ],
        "zh": [
          "训练前调用 model.train()，评估/测试时调用 model.eval()（通常配合 torch.no_grad()）。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "pytorch",
      "level": "foundation"
    },
    {
      "id": "ext-dl-lr-too-large",
      "source": "Extended",
      "topic": "Deep Learning Fundamentals",
      "origin": "extended",
      "stem": "What typically happens if the learning rate is set far too large?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "Parameter updates overshoot minima and the loss oscillates or diverges (possibly to NaN).",
          "correct": true,
          "why": {
            "en": "The update θ ← θ − η∇L scales with η; an oversized η jumps past the basin of attraction, causing oscillation or divergence.",
            "zh": "更新量 θ ← θ − η∇L 与 η 成正比；η 过大会一步跳出极小值所在的吸引域，造成震荡或发散。"
          }
        },
        {
          "text": "Training converges more smoothly and always reaches the global optimum.",
          "correct": false,
          "why": {
            "en": "A huge learning rate destabilises rather than improves convergence. Correct basis: Too small η ⇒ slow convergence / stuck; too large η ⇒ oscillation or divergence. Hence LR schedules and adaptive optimisers.",
            "zh": "学习率过大会破坏收敛，不会更稳。正确依据：η 太小收敛慢或卡住，太大则震荡发散；因此需要学习率调度和自适应优化器。"
          }
        },
        {
          "text": "Gradients become exactly zero everywhere.",
          "correct": false,
          "why": {
            "en": "It affects step size, not whether gradients are zero. Correct basis: Too small η ⇒ slow convergence / stuck; too large η ⇒ oscillation or divergence. Hence LR schedules and adaptive optimisers.",
            "zh": "学习率影响步长，不决定梯度是否为零。正确依据：η 太小收敛慢或卡住，太大则震荡发散；因此需要学习率调度和自适应优化器。"
          }
        },
        {
          "text": "The number of model parameters decreases.",
          "correct": false,
          "why": {
            "en": "Learning rate does not change the parameter count. Correct basis: Too small η ⇒ slow convergence / stuck; too large η ⇒ oscillation or divergence. Hence LR schedules and adaptive optimisers.",
            "zh": "学习率不会改变参数数量。正确依据：η 太小收敛慢或卡住，太大则震荡发散；因此需要学习率调度和自适应优化器。"
          }
        }
      ],
      "steps": {
        "en": [
          "Too small η ⇒ slow convergence / stuck; too large η ⇒ oscillation or divergence. Hence LR schedules and adaptive optimisers."
        ],
        "zh": [
          "η 太小收敛慢或卡住，太大则震荡发散；因此需要学习率调度和自适应优化器。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "other",
      "level": "foundation"
    },
    {
      "id": "ext-dl-momentum",
      "source": "Extended",
      "topic": "Deep Learning Fundamentals",
      "origin": "extended",
      "stem": "What does adding momentum to SGD do?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "It accumulates a exponentially decaying average of past gradients, helping the update keep moving in consistent directions and roll over small barriers.",
          "correct": true,
          "why": {
            "en": "Momentum v_t = βv_{t−1} + ∇L_t damps oscillation in steep directions and accelerates along shallow consistent directions, aiding escape from shallow local minima.",
            "zh": "动量 v_t = βv_{t−1} + ∇L_t 抑制陡峭方向的震荡、沿一致方向加速，并有助于越过浅的局部势垒。"
          }
        },
        {
          "text": "It resets all gradients to zero after every batch.",
          "correct": false,
          "why": {
            "en": "zero_grad resets gradients; momentum accumulates them in a smoothed velocity.",
            "zh": "清零梯度是 zero_grad 的工作；动量是对速度做平滑累加。"
          }
        },
        {
          "text": "It guarantees the loss is convex.",
          "correct": false,
          "why": {
            "en": "It does not change the loss landscape's convexity. Correct basis: v_t = βv_{t−1} + g_t; θ ← θ − ηv_t (typical β ≈ 0.9).",
            "zh": "不会改变损失函数的凸性。正确依据：v_t = βv_{t−1} + g_t；θ ← θ − ηv_t（β 常取 0.9）。"
          }
        },
        {
          "text": "It removes the need for back-propagation.",
          "correct": false,
          "why": {
            "en": "Back-propagation is still how ∇L_t is obtained. Correct basis: v_t = βv_{t−1} + g_t; θ ← θ − ηv_t (typical β ≈ 0.9).",
            "zh": "仍需要反向传播来得到 ∇L_t。正确依据：v_t = βv_{t−1} + g_t；θ ← θ − ηv_t（β 常取 0.9）。"
          }
        }
      ],
      "steps": {
        "en": [
          "v_t = βv_{t−1} + g_t; θ ← θ − ηv_t (typical β ≈ 0.9)."
        ],
        "zh": [
          "v_t = βv_{t−1} + g_t；θ ← θ − ηv_t（β 常取 0.9）。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "sgd",
      "level": "foundation"
    },
    {
      "id": "ext-dl-recursion-base",
      "source": "Extended",
      "topic": "Deep Learning Fundamentals",
      "origin": "extended",
      "stem": "Why must a recursive Python function have a base case?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "To stop the chain of recursive calls; without it the recursion never terminates and raises RecursionError.",
          "correct": true,
          "why": {
            "en": "The base case (`if not lst: return 0` in `my_sum`) is the simplest input solved directly; every recursive call must reduce the input toward it.",
            "zh": "基准情形（如 `my_sum` 中的 `if not lst: return 0`）直接解决最简单输入；每次递归调用都必须向其逼近。"
          }
        },
        {
          "text": "To allocate memory for the call stack in advance.",
          "correct": false,
          "why": {
            "en": "Stack frames are created automatically by Python, not pre-allocated by a base case.",
            "zh": "栈帧由 Python 自动创建，无需基准情形预分配。"
          }
        },
        {
          "text": "To convert the function into an iterative loop automatically.",
          "correct": false,
          "why": {
            "en": "Recursion is not automatically converted into a loop. Correct basis: Base case stops recursion; recursive case must make progress toward it, otherwise infinite recursion → RecursionError.",
            "zh": "递归不会自动转为循环。正确依据：基准情形终止递归；递归情形必须向其推进，否则无限递归 → RecursionError。"
          }
        },
        {
          "text": "To make the function run faster than an equivalent loop.",
          "correct": false,
          "why": {
            "en": "Recursion is usually not faster than iteration in Python due to function-call overhead.",
            "zh": "Python 中函数调用开销使递归通常不比循环快。"
          }
        }
      ],
      "steps": {
        "en": [
          "Base case stops recursion; recursive case must make progress toward it, otherwise infinite recursion → RecursionError."
        ],
        "zh": [
          "基准情形终止递归；递归情形必须向其推进，否则无限递归 → RecursionError。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "recursion",
      "level": "foundation"
    },
    {
      "id": "ext-dl-weight-decay",
      "source": "Extended",
      "topic": "Deep Learning Fundamentals",
      "origin": "extended",
      "stem": "What is the purpose of L2 weight decay (regularisation) during training?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "It penalises large weights to reduce overfitting and encourage simpler functions.",
          "correct": true,
          "why": {
            "en": "Adding λ‖θ‖² to the loss shrinks weights toward zero, discouraging complex fits to training noise and improving generalisation.",
            "zh": "在损失中加入 λ‖θ‖² 会促使权重趋近 0，抑制对训练噪声的过拟合，提升泛化能力。"
          }
        },
        {
          "text": "It guarantees a globally optimal solution.",
          "correct": false,
          "why": {
            "en": "No regulariser guarantees global optimality on non-convex problems. Correct basis: L2: L_reg = L + λ‖θ‖² ⇒ gradient adds 2λθ; update multiplies weights by (1 − 2λη) before the gradient step.",
            "zh": "非凸问题上正则化不保证全局最优。正确依据：L2：L_reg = L + λ‖θ‖² ⇒ 梯度增加 2λθ；更新时权重先按 (1−2λη) 收缩。"
          }
        },
        {
          "text": "It eliminates the need for a validation set.",
          "correct": false,
          "why": {
            "en": "A validation set is still needed to tune hyperparameters and detect overfitting.",
            "zh": "仍需要验证集来调参与监控过拟合。"
          }
        },
        {
          "text": "It makes gradients explode on purpose.",
          "correct": false,
          "why": {
            "en": "Weight decay shrinks weights; it does not amplify gradients. Correct basis: L2: L_reg = L + λ‖θ‖² ⇒ gradient adds 2λθ; update multiplies weights by (1 − 2λη) before the gradient step.",
            "zh": "权重衰减是缩小权重，不是放大梯度。正确依据：L2：L_reg = L + λ‖θ‖² ⇒ 梯度增加 2λθ；更新时权重先按 (1−2λη) 收缩。"
          }
        }
      ],
      "steps": {
        "en": [
          "L2: L_reg = L + λ‖θ‖² ⇒ gradient adds 2λθ; update multiplies weights by (1 − 2λη) before the gradient step."
        ],
        "zh": [
          "L2：L_reg = L + λ‖θ‖² ⇒ 梯度增加 2λθ；更新时权重先按 (1−2λη) 收缩。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "other",
      "level": "foundation"
    },
    {
      "id": "bp24-upstream",
      "source": "2024/25 Final · Q4",
      "topic": "Backpropagation",
      "origin": "past",
      "stem": "In the 2024/25 computation graph, the gradient of the loss with respect to the final output (0.95) is given as 1.00. What does this value represent?",
      "code": null,
      "diagram": "grad24",
      "options": [
        {
          "text": "dL/dy = 1 at the output y, which is the starting (upstream) gradient for back-propagation.",
          "correct": true,
          "why": {
            "en": "The exam states 'the gradient of the output with respect to the loss is given as one', i.e. ∂L/∂y = 1.00; backprop multiplies this upstream gradient by local derivatives going leftwards.",
            "zh": "题目给出的 1.00 是输出关于损失的梯度 ∂L/∂y = 1，作为反向传播的起点（上游梯度），向左逐层乘以局部导数。"
          }
        },
        {
          "text": "The forward activation of the final node.",
          "correct": false,
          "why": {
            "en": "0.95 is the final forward activation; 1.00 is written underneath it as the gradient.",
            "zh": "0.95 是前向输出值；1.00 标注在其下方，表示梯度。"
          }
        },
        {
          "text": "The derivative of the loss with respect to the input x0.",
          "correct": false,
          "why": {
            "en": "∂L/∂x0 requires chaining through all intermediate nodes; it is not 1.00.",
            "zh": "∂L/∂x0 需经整条链式法则求得，不等于 1.00。"
          }
        },
        {
          "text": "The learning rate used for the update.",
          "correct": false,
          "why": {
            "en": "The learning rate is not shown on the graph. Correct basis: Then apply the chain rule node by node from right to left.",
            "zh": "图中没有给出学习率。正确依据：随后从右向左对每个节点应用链式法则。"
          }
        }
      ],
      "steps": {
        "en": [
          "Upstream gradient at the output node: ŷ = ∂L/∂y = 1.00.",
          "Then apply the chain rule node by node from right to left."
        ],
        "zh": [
          "输出节点的上游梯度 ∂L/∂y = 1.00。",
          "随后从右向左对每个节点应用链式法则。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "gradient",
      "level": "exam"
    },
    {
      "id": "bp24-inv-deriv",
      "source": "2024/25 Final · Q4",
      "topic": "Backpropagation",
      "origin": "past",
      "stem": "The last operation in the 2024/25 graph is `1/x`, with input 1.05 and output 0.95. What is the local derivative d(1/x)/dx at x = 1.05?",
      "code": null,
      "diagram": "grad24",
      "options": [
        {
          "text": "−1 / (1.05)² ≈ −0.907",
          "correct": true,
          "why": {
            "en": "d(x⁻¹)/dx = −x⁻², so at x = 1.05 the derivative is −1/(1.05)² ≈ −0.907 (negative: the reciprocal is decreasing).",
            "zh": "d(x⁻¹)/dx = −x⁻²，因此在 x=1.05 处导数为 −1/(1.05)² ≈ −0.907（负号表示倒数函数递减）。"
          }
        },
        {
          "text": "+1 / (1.05)² ≈ +0.907",
          "correct": false,
          "why": {
            "en": "The derivative of 1/x carries a minus sign.",
            "zh": "1/x 的导数带负号。"
          }
        },
        {
          "text": "1 / 1.05 ≈ 0.952",
          "correct": false,
          "why": {
            "en": "1/1.05 is the forward output 0.952, not the derivative.",
            "zh": "1/1.05 是前向输出 0.952，不是导数。"
          }
        },
        {
          "text": "−1.05",
          "correct": false,
          "why": {
            "en": "−1.05 is −x, not −1/x².",
            "zh": "−1.05 是 −x，不是 −1/x²。"
          }
        }
      ],
      "steps": {
        "en": [
          "d(1/x)/dx = −1/x²; at x = 1.05: −1/1.1025 ≈ −0.9070.",
          "Backprop passes ∂L/∂(1.05) = 1.00 × (−0.907) ≈ −0.907 to the '+1.00' node."
        ],
        "zh": [
          "d(1/x)/dx = −1/x²；x=1.05 时约 −0.9070。",
          "反向传播传给 '+1.00' 节点的梯度为 1.00 × (−0.907) ≈ −0.907。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "deriv",
      "level": "exam"
    },
    {
      "id": "bp24-add-unchanged",
      "source": "2024/25 Final · Q4",
      "topic": "Backpropagation",
      "origin": "past",
      "stem": "At the '+ 1.00' node in the 2024/25 graph (1.05 = 0.05 + 1.00), how is the upstream gradient passed backwards?",
      "code": null,
      "diagram": "grad24",
      "options": [
        {
          "text": "Unchanged to the 0.05 branch: ∂L/∂(0.05) = ∂L/∂(1.05), because ∂(a + c)/∂a = 1.",
          "correct": true,
          "why": {
            "en": "For an addition node z = a + b, ∂z/∂a = ∂z/∂b = 1, so the gradient is copied to every input branch regardless of the numeric values.",
            "zh": "加法节点 z = a + b 满足 ∂z/∂a = ∂z/∂b = 1，因此梯度原样复制到每个输入分支，与分支上的数值无关。"
          }
        },
        {
          "text": "Multiplied by 1.00 (the added constant).",
          "correct": false,
          "why": {
            "en": "The added constant 1.00 does not scale the gradient — addition's derivative with respect to a is 1.",
            "zh": "加数 1.00 不会缩放梯度；加法对 a 的导数是 1。"
          }
        },
        {
          "text": "Multiplied by 0.05.",
          "correct": false,
          "why": {
            "en": "0.05 is the input value, not a derivative.",
            "zh": "0.05 是输入值，不是导数。"
          }
        },
        {
          "text": "Set to zero because the constant 1.00 has no gradient.",
          "correct": false,
          "why": {
            "en": "The constant has zero derivative with respect to parameters, but the other branch a still receives the full upstream gradient.",
            "zh": "常数对参数的导数为 0，但另一输入分支 a 仍获得完整上游梯度。"
          }
        }
      ],
      "steps": {
        "en": [
          "z = a + 1.00 ⇒ ∂z/∂a = 1 ⇒ g_a = g_z · 1 = g_z."
        ],
        "zh": [
          "z = a + 1.00 ⇒ ∂z/∂a = 1 ⇒ g_a = g_z。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "add",
      "level": "exam"
    },
    {
      "id": "bp24-exp-deriv",
      "source": "2024/25 Final · Q4",
      "topic": "Backpropagation",
      "origin": "past",
      "stem": "At the `exp` node in the 2024/25 graph (input −3.00, output 0.05), what is the local derivative d(exp(u))/du?",
      "code": null,
      "diagram": "grad24",
      "options": [
        {
          "text": "exp(−3.00) ≈ 0.05 — the derivative equals the node's own forward output.",
          "correct": true,
          "why": {
            "en": "d(eᵘ)/du = eᵘ, so at u = −3.00 the derivative is e⁻³ ≈ 0.0498 ≈ 0.05.",
            "zh": "d(eᵘ)/du = eᵘ，因此在 u = −3.00 处导数恰为该节点的前向输出 e⁻³ ≈ 0.0498 ≈ 0.05。"
          }
        },
        {
          "text": "−3.00",
          "correct": false,
          "why": {
            "en": "−3.00 is the input value u, not its exponential derivative.",
            "zh": "−3.00 是输入 u 的值，不是 exp 的导数。"
          }
        },
        {
          "text": "1 / 0.05 = 20",
          "correct": false,
          "why": {
            "en": "1/0.05 is the derivative of 1/x, not of exp.",
            "zh": "1/0.05 是 1/x 的导数，不是 exp 的。"
          }
        },
        {
          "text": "0",
          "correct": false,
          "why": {
            "en": "exp never has zero derivative.",
            "zh": "exp 的导数永不为 0。"
          }
        }
      ],
      "steps": {
        "en": [
          "d(eᵘ)/du = eᵘ = 0.05 (at u = −3). Backprop multiplies upstream gradient by 0.05."
        ],
        "zh": [
          "d(eᵘ)/du = eᵘ = 0.05（u=−3）；反向传播乘以 0.05。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "deriv",
      "level": "exam"
    },
    {
      "id": "bp26-relu-grad",
      "source": "2025/26 Final · Q4",
      "topic": "Backpropagation",
      "origin": "past",
      "stem": "In the 2025/26 computation graph, ReLU receives 2.00 and outputs 2.00. What gradient does ReLU pass backwards?",
      "code": null,
      "diagram": "grad26",
      "options": [
        {
          "text": "It passes the upstream gradient unchanged, because 2.00 > 0 gives ReLU' = 1.",
          "correct": true,
          "why": {
            "en": "ReLU'(z) = 1 for z > 0; since 2.00 > 0, the node is on the linear branch and does not scale the gradient.",
            "zh": "ReLU'(z) = 1（z>0）；由于 2.00 > 0，节点处于线性段，梯度原样通过。"
          }
        },
        {
          "text": "It multiplies the upstream gradient by 2.00.",
          "correct": false,
          "why": {
            "en": "The input value 2.00 is not a multiplicative derivative; ReLU's positive slope is 1.",
            "zh": "输入值 2.00 不是导数的乘数；ReLU 正半轴斜率为 1。"
          }
        },
        {
          "text": "It sets the gradient to 0.",
          "correct": false,
          "why": {
            "en": "Gradient is 0 only for z < 0 (dead ReLU).",
            "zh": "只有 z<0 时梯度为 0。"
          }
        },
        {
          "text": "It multiplies by the sigmoid derivative 2(1−2) = −2.",
          "correct": false,
          "why": {
            "en": "This graph uses ReLU, not sigmoid. Correct basis: ReLU(z) = max(0,z) ⇒ ReLU'(2.00) = 1 ⇒ g_in = g_out × 1.",
            "zh": "该计算图使用的是 ReLU，不是 sigmoid。正确依据：ReLU(2.00)=2.00 ⇒ ReLU'(2.00)=1 ⇒ g_in = g_out。"
          }
        }
      ],
      "steps": {
        "en": [
          "ReLU(z) = max(0,z) ⇒ ReLU'(2.00) = 1 ⇒ g_in = g_out × 1."
        ],
        "zh": [
          "ReLU(2.00)=2.00 ⇒ ReLU'(2.00)=1 ⇒ g_in = g_out。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "relu",
      "level": "exam"
    },
    {
      "id": "bp26-add-branches",
      "source": "2025/26 Final · Q4",
      "topic": "Backpropagation",
      "origin": "past",
      "stem": "In the 2025/26 computation graph, z = (w0·x0 + w1·x1) + w2 = 5.00 + (−3.00) = 2.00. Which statements about backpropagation through this '+' node are correct? Select all that apply.",
      "code": null,
      "diagram": "grad26",
      "options": [
        {
          "text": "The same upstream gradient is copied to BOTH the 5.00 sum and the w2 branch.",
          "correct": true,
          "why": {
            "en": "For z = a + w2, ∂z/∂a = 1 and ∂z/∂w2 = 1, so both branches receive g_z.",
            "zh": "对 z = a + w2，∂z/∂a = 1、∂z/∂w2 = 1，两条分支都收到 g_z。"
          }
        },
        {
          "text": "The gradient routing does not depend on the magnitudes 5.00 and −3.00.",
          "correct": true,
          "why": {
            "en": "Addition's local derivative is 1 on each input regardless of the forward values.",
            "zh": "加法对各输入的局部导数恒为 1，与前向数值大小无关。"
          }
        },
        {
          "text": "The gradient goes only to the 5.00 branch because 5 > |−3|.",
          "correct": false,
          "why": {
            "en": "False: magnitude comparison is irrelevant at an addition node; both branches get the gradient.",
            "zh": "错误：加法节点不比较分支大小，两条分支都会收到梯度。"
          }
        },
        {
          "text": "The w2 branch multiplies the upstream gradient by −3.00.",
          "correct": false,
          "why": {
            "en": "False: multiplying by the other factor happens at a × node; at '+' the local derivative is 1.",
            "zh": "错误：乘以另一个因子发生在 × 节点；加法节点的局部导数是 1。"
          }
        }
      ],
      "steps": {
        "en": [
          "For z = a + w2: ∂z/∂a = 1 and ∂z/∂w2 = 1 ⇒ g_a = g_w2 = g_z.",
          "The branch values 5.00 and −3.00 do not affect this distribution.",
          "Inputs to the earlier '+' (w0·x0 and w1·x1) each receive g_a = g_z."
        ],
        "zh": [
          "对 z = a + w2：∂z/∂a = 1，∂z/∂w2 = 1 ⇒ g_a = g_w2 = g_z。",
          "分支值 5.00 与 −3.00 不影响梯度分配。",
          "前一个 '+' 的两条输入（w0·x0 与 w1·x1）各自收到 g_a = g_z。"
        ]
      },
      "key": {
        "en": "Addition copies the upstream gradient unchanged to every incoming branch (local derivative 1).",
        "zh": "加法节点把上游梯度原样复制给每条入边（局部导数为 1）。"
      },
      "multi": true,
      "paper": "2025/26 Final",
      "stratum": "add",
      "level": "challenge"
    },
    {
      "id": "bp26-multiply-swap",
      "source": "2025/26 Final · Q4",
      "topic": "Backpropagation",
      "origin": "past",
      "stem": "At a multiplication node p = w0 · x0 = 1.00 × 2.00 = 2.00 in the 2025/26 graph, how are ∂L/∂w0 and ∂L/∂x0 computed from the incoming gradient g?",
      "code": null,
      "diagram": "grad26",
      "options": [
        {
          "text": "∂L/∂w0 = g · x0 = 2g and ∂L/∂x0 = g · w0 = g — each input is scaled by the OTHER input's value.",
          "correct": true,
          "why": {
            "en": "For p = ab, ∂p/∂a = b and ∂p/∂b = a, so backprop multiplies the incoming gradient by the other factor ('multiply swap').",
            "zh": "对 p = a·b，∂p/∂a = b、∂p/∂b = a，因此反向传播时每个输入都乘以「另一个」因子（乘法交换律技巧）。"
          }
        },
        {
          "text": "∂L/∂w0 = g · w0 and ∂L/∂x0 = g · x0.",
          "correct": false,
          "why": {
            "en": "Scaling by its own value confuses the derivative of a² with that of a·b. Correct basis: So g_w0 = 2g, g_x0 = 1g.",
            "zh": "乘以自身是把 a² 的导数和 a·b 混淆了。正确依据：所以 g_w0 = 2g，g_x0 = g。"
          }
        },
        {
          "text": "Both are just g, because multiplication's derivative is 1.",
          "correct": false,
          "why": {
            "en": "Multiplication scales by the opposite operand, not by 1.",
            "zh": "乘法节点要乘以对端操作数，不是 1。"
          }
        },
        {
          "text": "∂L/∂w0 = g · x0² and ∂L/∂x0 = g · w0².",
          "correct": false,
          "why": {
            "en": "Squaring the other operand is not the derivative of a product. Correct basis: So g_w0 = 2g, g_x0 = 1g.",
            "zh": "平方另一个操作数不是乘积的导数。正确依据：所以 g_w0 = 2g，g_x0 = g。"
          }
        }
      ],
      "steps": {
        "en": [
          "p = w0·x0 ⇒ ∂p/∂w0 = x0 = 2.00, ∂p/∂x0 = w0 = 1.00.",
          "So g_w0 = 2g, g_x0 = 1g."
        ],
        "zh": [
          "p = w0·x0 ⇒ ∂p/∂w0 = x0 = 2，∂p/∂x0 = w0 = 1。",
          "所以 g_w0 = 2g，g_x0 = g。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "multiply",
      "level": "exam"
    },
    {
      "id": "bp26-sign-through-exp",
      "source": "2025/26 Final · Q4",
      "topic": "Backpropagation",
      "origin": "past",
      "stem": "In the 2025/26 graph, the chain near the output is `exp(−2.00) = 0.14 → + (−2.00) = −1.86 → 1/x = 0.54` with g_out = 1.00. What is the sign of the gradient reaching the input of `exp` (−2.00)?",
      "code": null,
      "diagram": "grad26",
      "options": [
        {
          "text": "Negative — the 1/x derivative −1/(−1.86)² is negative, addition preserves it, and exp' = 0.14 > 0 preserves that negative sign.",
          "correct": true,
          "why": {
            "en": "g at 1/x input = 1 × (−1/(−1.86)²) < 0; +(−2) copies it; exp'(−2)=e⁻²>0 keeps it negative.",
            "zh": "1/x 输入处梯度 = 1 × (−1/(−1.86)²) < 0；加 (−2) 原样传递；exp'(−2)=e⁻² > 0 保持负号。"
          }
        },
        {
          "text": "Positive — exp and reciprocal derivatives are both always positive.",
          "correct": false,
          "why": {
            "en": "d(1/x)/dx = −1/x² is always negative.",
            "zh": "d(1/x)/dx = −1/x² 恒为负。"
          }
        },
        {
          "text": "Zero — ReLU blocks the gradient.",
          "correct": false,
          "why": {
            "en": "ReLU is far to the left and here has positive slope 1, so it does not zero the gradient.",
            "zh": "ReLU 在更左侧且此时斜率为 1，不会截断梯度。"
          }
        },
        {
          "text": "Positive — the two negative numbers cancel out.",
          "correct": false,
          "why": {
            "en": "Multiplication of a negative number by positive numbers stays negative; nothing cancels it.",
            "zh": "负数乘正数仍为负，没有抵消。"
          }
        }
      ],
      "steps": {
        "en": [
          "g_(1/x input) = 1.00 × (−1/(−1.86)²) ≈ −0.289.",
          "g_(exp input) = −0.289 × e⁻² ≈ −0.289 × 0.1353 ≈ −0.0391 (negative)."
        ],
        "zh": [
          "1/x 输入处梯度 ≈ −0.289。",
          "exp 输入处梯度 ≈ −0.289 × 0.1353 ≈ −0.0391（负）。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "exp",
      "level": "exam"
    },
    {
      "id": "bp26-numeric-w0",
      "source": "2025/26 Final · Q4",
      "topic": "Backpropagation",
      "origin": "past",
      "stem": "Using g ≈ −0.0391 arriving at the first '+' node (5.00 + (−3.00) = 2.00) in the 2025/26 graph, what is ∂L/∂w0 approximately? (w0 = 1.00, x0 = 2.00)",
      "code": null,
      "diagram": "grad26",
      "options": [
        {
          "text": "≈ −0.078 (g × x0 = −0.0391 × 2.00)",
          "correct": true,
          "why": {
            "en": "Addition copies g = −0.0391 to the 2.00 branch; through p = w0·x0, ∂p/∂w0 = x0 = 2.00, so ∂L/∂w0 ≈ −0.0391 × 2 = −0.0782.",
            "zh": "加法把 g = −0.0391 复制到 2.00 分支；经 p = w0·x0，∂p/∂w0 = x0 = 2，故 ∂L/∂w0 ≈ −0.0391×2 = −0.0782。"
          }
        },
        {
          "text": "≈ +0.078",
          "correct": false,
          "why": {
            "en": "+0.078 ignores the negative sign of the upstream gradient.",
            "zh": "+0.078 忽略了上游梯度的负号。"
          }
        },
        {
          "text": "≈ +0.039",
          "correct": false,
          "why": {
            "en": "≈ +0.039 forgets to multiply by x0 = 2.00 (and drops the sign).",
            "zh": "≈ +0.039 漏乘 x0=2，还丢了负号。"
          }
        },
        {
          "text": "≈ −0.039",
          "correct": false,
          "why": {
            "en": "≈ −0.039 forgets the factor x0 = 2.00.",
            "zh": "≈ −0.039 漏乘 x0=2。"
          }
        }
      ],
      "steps": {
        "en": [
          "g = −0.0391 at p = w0·x0. ∂L/∂w0 = g · x0 = −0.0391 × 2.00 ≈ −0.0782."
        ],
        "zh": [
          "g = −0.0391，∂L/∂w0 = g·x0 = −0.0391×2 ≈ −0.0782。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "numeric",
      "level": "exam"
    },
    {
      "id": "bp26r-exp-grad",
      "source": "2025/26 Resit · Q5",
      "topic": "Backpropagation",
      "origin": "past",
      "stem": "In the 2025/26 Resit computation graph, `exp(1.00) = 2.72` feeds the output with dL/dout = 1.00. What is the gradient arriving at the input of `exp`?",
      "code": null,
      "diagram": "gradr",
      "options": [
        {
          "text": "2.72 — because d(exp(u))/du = exp(u) = 2.72.",
          "correct": true,
          "why": {
            "en": "d(eᵘ)/du = eᵘ, so g = 1.00 × e¹ = 2.72 (positive).",
            "zh": "d(eᵘ)/du = eᵘ，故 g = 1.00 × e¹ = 2.72（正值）。"
          }
        },
        {
          "text": "1.00",
          "correct": false,
          "why": {
            "en": "1.00 would ignore the exp layer's local derivative.",
            "zh": "1.00 忽略了 exp 层的局部导数。"
          }
        },
        {
          "text": "0.37",
          "correct": false,
          "why": {
            "en": "0.37 ≈ 1/2.72 is the derivative of ln or 1/x, not exp.",
            "zh": "0.37 ≈ 1/2.72 是 ln 或 1/x 的导数，不是 exp 的。"
          }
        },
        {
          "text": "−2.72",
          "correct": false,
          "why": {
            "en": "exp's derivative is positive, so the sign does not flip here. Correct basis: g before exp = g_out × exp(1.00) = 1.00 × 2.72 = 2.72.",
            "zh": "exp 导数为正，此处不翻转符号。正确依据：exp 输入处梯度 = 1.00 × exp(1.00) = 2.72。"
          }
        }
      ],
      "steps": {
        "en": [
          "g before exp = g_out × exp(1.00) = 1.00 × 2.72 = 2.72."
        ],
        "zh": [
          "exp 输入处梯度 = 1.00 × exp(1.00) = 2.72。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "exp",
      "level": "exam"
    },
    {
      "id": "bp26r-mult-neg",
      "source": "2025/26 Resit · Q5",
      "topic": "Backpropagation",
      "origin": "past",
      "stem": "Immediately left of `exp` in the Resit graph is a '×' node with two inputs −1.00 and −1.00, producing 1.00 before `exp(1.00) = 2.72`. What is the gradient on the left branch of that '×' node?",
      "code": null,
      "diagram": "gradr",
      "options": [
        {
          "text": "−2.72 — the incoming 2.72 is multiplied by the other factor −1.00.",
          "correct": true,
          "why": {
            "en": "For p = a · (−1.00), ∂p/∂a = −1.00, so the gradient flips sign: 2.72 × (−1.00) = −2.72.",
            "zh": "对 p = a · (−1.00)，∂p/∂a = −1.00，因此梯度变号：2.72 × (−1.00) = −2.72。"
          }
        },
        {
          "text": "+2.72",
          "correct": false,
          "why": {
            "en": "Multiplying by −1 flips the sign; it cannot stay +2.72.",
            "zh": "乘以 −1 必翻转符号，不可能仍为 +2.72。"
          }
        },
        {
          "text": "−1.00",
          "correct": false,
          "why": {
            "en": "−1.00 is the multiplicative factor, not the resulting gradient (which is 2.72 × −1).",
            "zh": "−1.00 是乘数，不是梯度本身（应乘 2.72）。"
          }
        },
        {
          "text": "+1.00",
          "correct": false,
          "why": {
            "en": "+1.00 would come from treating ×(−1) as an addition.",
            "zh": "+1.00 是把 ×(−1) 当成加法的结果。"
          }
        }
      ],
      "steps": {
        "en": [
          "p = a × (−1.00) ⇒ ∂p/∂a = −1.00 ⇒ g_a = 2.72 × (−1.00) = −2.72."
        ],
        "zh": [
          "p = a × (−1.00) ⇒ ∂p/∂a = −1.00 ⇒ g_a = −2.72。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "exp",
      "level": "exam"
    },
    {
      "id": "bp26r-relu-and-add",
      "source": "2025/26 Resit · Q5",
      "topic": "Backpropagation",
      "origin": "past",
      "stem": "In the Resit graph, ReLU receives 1.00 and outputs 1.00, and the gradient arriving at its output from the right is −2.72. What is the gradient at the output of the '+' node immediately before ReLU?",
      "code": null,
      "diagram": "gradr",
      "options": [
        {
          "text": "−2.72 — ReLU'(1.00) = 1 (positive branch) and the '+' immediately before it copies the gradient unchanged.",
          "correct": true,
          "why": {
            "en": "Going backwards: ReLU at input 1.00 > 0 has derivative 1, leaving −2.72 unchanged; the '+' immediately before ReLU has derivative 1, so its output gradient is also −2.72.",
            "zh": "反向传播：输入 1.00>0 的 ReLU 导数为 1，−2.72 不变；它前面的 '+' 节点导数也是 1，故该 '+' 的输出梯度仍为 −2.72。"
          }
        },
        {
          "text": "+2.72",
          "correct": false,
          "why": {
            "en": "ReLU at a positive input has derivative +1, not −1; the negative sign came from multiplying by −1.00 earlier.",
            "zh": "ReLU 在正输入处导数为 +1 而非 −1；负号来自前面乘 −1.00。"
          }
        },
        {
          "text": "0",
          "correct": false,
          "why": {
            "en": "ReLU gradient is 0 only for negative inputs; here the input is 1.00 > 0.",
            "zh": "ReLU 仅在输入为负时梯度为 0；此处输入 1.00>0。"
          }
        },
        {
          "text": "−1.00",
          "correct": false,
          "why": {
            "en": "−1.00 is the multiplicative factor earlier, not the accumulated gradient.",
            "zh": "−1.00 是前面的乘数，不是累积梯度。"
          }
        }
      ],
      "steps": {
        "en": [
          "g = −2.72 → through ReLU(1.00>0) (×1) → −2.72 → through '+' (×1) → −2.72."
        ],
        "zh": [
          "−2.72 → 经 ReLU(1>0) (×1) → −2.72 → 经 '+' (×1) → −2.72。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "relu",
      "level": "exam"
    },
    {
      "id": "bp26r-dLdw0",
      "source": "2025/26 Resit · Q5",
      "topic": "Backpropagation",
      "origin": "past",
      "stem": "In the Resit graph, the first multiply node is p0 = w0 · x0 = 2.00 × (−1.00) = −2.00. If the gradient arriving at p0 is −2.72, what is ∂L/∂w0?",
      "code": null,
      "diagram": "gradr",
      "options": [
        {
          "text": "+2.72",
          "correct": true,
          "why": {
            "en": "∂p0/∂w0 = x0 = −1.00, so ∂L/∂w0 = (−2.72) × (−1.00) = +2.72.",
            "zh": "∂p0/∂w0 = x0 = −1.00，因此 ∂L/∂w0 = (−2.72) × (−1.00) = +2.72。"
          }
        },
        {
          "text": "−2.72",
          "correct": false,
          "why": {
            "en": "−2.72 forgets that x0 = −1.00 flips the sign.",
            "zh": "−2.72 忽略了 x0 = −1.00 带来的符号翻转。"
          }
        },
        {
          "text": "−5.44",
          "correct": false,
          "why": {
            "en": "−5.44 = (−2.72) × 2.00 is ∂L/∂x0 (using w0 = 2), not ∂L/∂w0.",
            "zh": "−5.44 = (−2.72)×2 是 ∂L/∂x0（乘 w0=2），不是 ∂L/∂w0。"
          }
        },
        {
          "text": "+5.44",
          "correct": false,
          "why": {
            "en": "+5.44 uses the wrong factor and sign.",
            "zh": "+5.44 因子与符号都错。"
          }
        }
      ],
      "steps": {
        "en": [
          "p0 = w0·x0 ⇒ ∂L/∂w0 = g · x0 = (−2.72)(−1.00) = +2.72.",
          "Similarly ∂L/∂x0 = g · w0 = (−2.72)(2.00) = −5.44."
        ],
        "zh": [
          "p0 = w0·x0 ⇒ ∂L/∂w0 = g·x0 = (−2.72)(−1) = +2.72。",
          "同理 ∂L/∂x0 = g·w0 = (−2.72)(2) = −5.44。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "multiply",
      "level": "exam"
    },
    {
      "id": "bp26r-dLdw1",
      "source": "2025/26 Resit · Q5",
      "topic": "Backpropagation",
      "origin": "past",
      "stem": "In the Resit graph, the second multiply node is p1 = w1 · x1 = 1.00 × 3.00 = 3.00. If the gradient arriving at p1 is −2.72, what is ∂L/∂w1?",
      "code": null,
      "diagram": "gradr",
      "options": [
        {
          "text": "−8.16",
          "correct": true,
          "why": {
            "en": "∂p1/∂w1 = x1 = 3.00, so ∂L/∂w1 = (−2.72) × 3.00 = −8.16.",
            "zh": "∂p1/∂w1 = x1 = 3.00，因此 ∂L/∂w1 = (−2.72) × 3.00 = −8.16。"
          }
        },
        {
          "text": "+8.16",
          "correct": false,
          "why": {
            "en": "+8.16 drops the negative sign of the upstream gradient.",
            "zh": "+8.16 丢掉了上游梯度的负号。"
          }
        },
        {
          "text": "−2.72",
          "correct": false,
          "why": {
            "en": "−2.72 forgets to multiply by x1 = 3.00.",
            "zh": "−2.72 漏乘 x1 = 3.00。"
          }
        },
        {
          "text": "−0.91",
          "correct": false,
          "why": {
            "en": "−0.91 ≈ −2.72/3 divides instead of multiplying by x1.",
            "zh": "−0.91 ≈ −2.72/3 把乘 x1 错做成除 x1。"
          }
        }
      ],
      "steps": {
        "en": [
          "p1 = w1·x1 ⇒ ∂L/∂w1 = g · x1 = (−2.72)(3.00) = −8.16. (∂L/∂x1 from this branch = g · w1 = −2.72.)"
        ],
        "zh": [
          "p1 = w1·x1 ⇒ ∂L/∂w1 = g·x1 = −8.16（该分支上 ∂L/∂x1 = g·w1 = −2.72）。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "multiply",
      "level": "exam"
    },
    {
      "id": "ext-bp-chain-rule",
      "source": "Extended",
      "topic": "Backpropagation",
      "origin": "extended",
      "stem": "In back-propagation, how does the chain rule compute the gradient with respect to an earlier variable?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "Multiply the upstream gradient by the local derivative of each operation along the path from the output back to that variable.",
          "correct": true,
          "why": {
            "en": "If y = f(g(x)), then dy/dx = f'(g(x))·g'(x); for long computation graphs this product extends over every node on the path (summing over multiple paths).",
            "zh": "若 y = f(g(x))，则 dy/dx = f'(g(x))·g'(x)；在计算图中就是沿路径把各节点的局部导数依次相乘（多路径时求和）。"
          }
        },
        {
          "text": "Add the local derivatives of all downstream nodes.",
          "correct": false,
          "why": {
            "en": "Chain rule multiplies, not adds, local derivatives along a path. Correct basis: g_upstream → × local derivative at each node → g_target; when several paths exist, sum their contributions.",
            "zh": "链式法则沿路径是相乘而不是相加。正确依据：上游梯度沿路径逐节点乘局部导数；多条路径的贡献相加。"
          }
        },
        {
          "text": "Divide the loss by the number of layers.",
          "correct": false,
          "why": {
            "en": "Layer count does not determine the derivative. Correct basis: g_upstream → × local derivative at each node → g_target; when several paths exist, sum their contributions.",
            "zh": "梯度与层数相除没有依据。正确依据：上游梯度沿路径逐节点乘局部导数；多条路径的贡献相加。"
          }
        },
        {
          "text": "Copy the forward activation value directly as the gradient.",
          "correct": false,
          "why": {
            "en": "A forward activation is a value, not a derivative. Correct basis: g_upstream → × local derivative at each node → g_target; when several paths exist, sum their contributions.",
            "zh": "前向激活值不是导数。正确依据：上游梯度沿路径逐节点乘局部导数；多条路径的贡献相加。"
          }
        }
      ],
      "steps": {
        "en": [
          "g_upstream → × local derivative at each node → g_target; when several paths exist, sum their contributions."
        ],
        "zh": [
          "上游梯度沿路径逐节点乘局部导数；多条路径的贡献相加。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "gradient",
      "level": "foundation"
    },
    {
      "id": "ext-bp-add-rule",
      "source": "Extended",
      "topic": "Backpropagation",
      "origin": "extended",
      "stem": "If z = a + b and the upstream gradient at z is g, what are the gradients with respect to a and b?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "Both are g (the gradient is copied unchanged to each branch).",
          "correct": true,
          "why": {
            "en": "∂z/∂a = 1 and ∂z/∂b = 1, so g_a = g_b = g.",
            "zh": "∂z/∂a = 1，∂z/∂b = 1，所以 g_a = g_b = g。"
          }
        },
        {
          "text": "g·a and g·b",
          "correct": false,
          "why": {
            "en": "Scaling by branch values happens at multiplication nodes, not addition. Correct basis: z = a + b ⇒ ∂z/∂a = ∂z/∂b = 1 ⇒ backprop copies g to both inputs.",
            "zh": "按分支值缩放是乘法节点的规则，不是加法。正确依据：z = a + b ⇒ ∂z/∂a = ∂z/∂b = 1 ⇒ g 原样复制给两个输入。"
          }
        },
        {
          "text": "g + a and g + b",
          "correct": false,
          "why": {
            "en": "Adding branch values to the gradient confuses values with derivatives. Correct basis: z = a + b ⇒ ∂z/∂a = ∂z/∂b = 1 ⇒ backprop copies g to both inputs.",
            "zh": "把分支数值与梯度相加混淆了值与导数。正确依据：z = a + b ⇒ ∂z/∂a = ∂z/∂b = 1 ⇒ g 原样复制给两个输入。"
          }
        },
        {
          "text": "0 and 0",
          "correct": false,
          "why": {
            "en": "Addition transmits gradient, it does not block it. Correct basis: z = a + b ⇒ ∂z/∂a = ∂z/∂b = 1 ⇒ backprop copies g to both inputs.",
            "zh": "加法节点会传递梯度，不会截断。正确依据：z = a + b ⇒ ∂z/∂a = ∂z/∂b = 1 ⇒ g 原样复制给两个输入。"
          }
        }
      ],
      "steps": {
        "en": [
          "z = a + b ⇒ ∂z/∂a = ∂z/∂b = 1 ⇒ backprop copies g to both inputs."
        ],
        "zh": [
          "z = a + b ⇒ ∂z/∂a = ∂z/∂b = 1 ⇒ g 原样复制给两个输入。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "add",
      "level": "foundation"
    },
    {
      "id": "ext-bp-mul-rule",
      "source": "Extended",
      "topic": "Backpropagation",
      "origin": "extended",
      "stem": "If z = a · b and the upstream gradient at z is g, what are ∂L/∂a and ∂L/∂b?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "∂L/∂a = g · b and ∂L/∂b = g · a.",
          "correct": true,
          "why": {
            "en": "∂z/∂a = b and ∂z/∂b = a — the gradient is multiplied by the OTHER operand ('multiply swap').",
            "zh": "∂z/∂a = b、∂z/∂b = a —— 梯度乘以「对端」操作数（乘法交换技巧）。"
          }
        },
        {
          "text": "∂L/∂a = g · a and ∂L/∂b = g · b.",
          "correct": false,
          "why": {
            "en": "That would be the derivative of a² or b², not of a·b. Correct basis: z = ab ⇒ ∂z/∂a = b, ∂z/∂b = a ⇒ swap operands when back-propagating.",
            "zh": "那是 a² 或 b² 的导数，不是 a·b 的。正确依据：z = ab ⇒ ∂z/∂a = b，∂z/∂b = a ⇒ 反向传播时交换操作数相乘。"
          }
        },
        {
          "text": "∂L/∂a = ∂L/∂b = g.",
          "correct": false,
          "why": {
            "en": "Only addition copies g unchanged. Correct basis: z = ab ⇒ ∂z/∂a = b, ∂z/∂b = a ⇒ swap operands when back-propagating.",
            "zh": "只有加法节点才原样复制 g。正确依据：z = ab ⇒ ∂z/∂a = b，∂z/∂b = a ⇒ 反向传播时交换操作数相乘。"
          }
        },
        {
          "text": "∂L/∂a = g / b and ∂L/∂b = g / a.",
          "correct": false,
          "why": {
            "en": "Division would be the inverse operation, not the derivative of a product. Correct basis: z = ab ⇒ ∂z/∂a = b, ∂z/∂b = a ⇒ swap operands when back-propagating.",
            "zh": "除法是逆运算，不是乘积的导数。正确依据：z = ab ⇒ ∂z/∂a = b，∂z/∂b = a ⇒ 反向传播时交换操作数相乘。"
          }
        }
      ],
      "steps": {
        "en": [
          "z = ab ⇒ ∂z/∂a = b, ∂z/∂b = a ⇒ swap operands when back-propagating."
        ],
        "zh": [
          "z = ab ⇒ ∂z/∂a = b，∂z/∂b = a ⇒ 反向传播时交换操作数相乘。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "gradient",
      "level": "foundation"
    },
    {
      "id": "ext-bp-exp-rule",
      "source": "Extended",
      "topic": "Backpropagation",
      "origin": "extended",
      "stem": "For z = eᵘ, how does backprop transform the upstream gradient g_z into g_u?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "g_u = g_z · eᵘ (multiply by the node's own output).",
          "correct": true,
          "why": {
            "en": "d(eᵘ)/du = eᵘ, so multiply the incoming gradient by the forward output of the exp node.",
            "zh": "d(eᵘ)/du = eᵘ，因此把上游梯度乘以 exp 节点的前向输出。"
          }
        },
        {
          "text": "g_u = g_z / eᵘ",
          "correct": false,
          "why": {
            "en": "Division corresponds to ln or 1/x derivatives, not exp.",
            "zh": "除以 eᵘ 是 ln 或 1/x 的导数规则，不是 exp。"
          }
        },
        {
          "text": "g_u = g_z · u",
          "correct": false,
          "why": {
            "en": "u is the input value, not the derivative of exp. Correct basis: z = eᵘ ⇒ ∂z/∂u = eᵘ = z ⇒ g_u = g_z · z.",
            "zh": "u 是输入值，不是 exp 的导数。正确依据：z = eᵘ ⇒ ∂z/∂u = eᵘ = z ⇒ g_u = g_z·z。"
          }
        },
        {
          "text": "g_u = g_z · e^(−u)",
          "correct": false,
          "why": {
            "en": "e^(−u) is the derivative of −eᵘ or reciprocal-like expressions, not eᵘ. Correct basis: z = eᵘ ⇒ ∂z/∂u = eᵘ = z ⇒ g_u = g_z · z.",
            "zh": "e^(−u) 不是 eᵘ 的导数。正确依据：z = eᵘ ⇒ ∂z/∂u = eᵘ = z ⇒ g_u = g_z·z。"
          }
        }
      ],
      "steps": {
        "en": [
          "z = eᵘ ⇒ ∂z/∂u = eᵘ = z ⇒ g_u = g_z · z."
        ],
        "zh": [
          "z = eᵘ ⇒ ∂z/∂u = eᵘ = z ⇒ g_u = g_z·z。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "exp",
      "level": "foundation"
    },
    {
      "id": "ext-bp-inv-rule",
      "source": "Extended",
      "topic": "Backpropagation",
      "origin": "extended",
      "stem": "For z = 1/u, how does backprop transform the upstream gradient g_z into g_u?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "g_u = g_z · (−1/u²) — the sign flips and magnitude uses the reciprocal squared.",
          "correct": true,
          "why": {
            "en": "d(u⁻¹)/du = −u⁻², so g_u = −g_z/u².",
            "zh": "d(u⁻¹)/du = −u⁻²，因此 g_u = −g_z/u²，符号翻转。"
          }
        },
        {
          "text": "g_u = g_z · (1/u²)",
          "correct": false,
          "why": {
            "en": "The minus sign is essential: 1/u is decreasing for u > 0.",
            "zh": "负号不可省略：u>0 时 1/u 单调递减。"
          }
        },
        {
          "text": "g_u = g_z · (1/u)",
          "correct": false,
          "why": {
            "en": "1/u is the forward output, not the derivative.",
            "zh": "1/u 是前向输出，不是导数。"
          }
        },
        {
          "text": "g_u = g_z · ln(u)",
          "correct": false,
          "why": {
            "en": "ln(u) is the antiderivative of 1/u, not related to 1/u's derivative.",
            "zh": "ln(u) 是 1/u 的原函数，不是 1/u 的导数。"
          }
        }
      ],
      "steps": {
        "en": [
          "z = 1/u ⇒ ∂z/∂u = −1/u² ⇒ g_u = −g_z/u²."
        ],
        "zh": [
          "z = 1/u ⇒ ∂z/∂u = −1/u² ⇒ g_u = −g_z/u²。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "inv",
      "level": "foundation"
    },
    {
      "id": "ext-bp-relu-zero",
      "source": "Extended",
      "topic": "Backpropagation",
      "origin": "extended",
      "stem": "If ReLU's input is −1.00 and the upstream gradient is 2.72, what gradient does ReLU pass back?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "0 — ReLU'(z) = 0 for z < 0, blocking the gradient on this path.",
          "correct": true,
          "why": {
            "en": "On the negative branch ReLU(z) = 0 is constant, so its derivative is 0 and g_in = 2.72 × 0 = 0.",
            "zh": "负半轴 ReLU(z)=0 为常数，导数为 0，故 g_in = 2.72 × 0 = 0。"
          }
        },
        {
          "text": "2.72",
          "correct": false,
          "why": {
            "en": "2.72 would ignore ReLU's zero negative slope.",
            "zh": "2.72 忽略了 ReLU 负半轴斜率为 0。"
          }
        },
        {
          "text": "−2.72",
          "correct": false,
          "why": {
            "en": "−2.72 would also require a nonzero (negative) derivative.",
            "zh": "−2.72 同样要求存在非零负斜率。"
          }
        },
        {
          "text": "1.00",
          "correct": false,
          "why": {
            "en": "1.00 is not a derivative of ReLU anywhere.",
            "zh": "1.00 不是 ReLU 任何区间的导数。"
          }
        }
      ],
      "steps": {
        "en": [
          "ReLU'(z) = 1 if z > 0 else 0. At z = −1, g_in = g_out × 0 = 0 (dead ReLU)."
        ],
        "zh": [
          "ReLU'(−1) = 0 ⇒ g_in = 0（该神经元在此路径上「死亡」）。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "relu",
      "level": "foundation"
    },
    {
      "id": "ext-bp-multiple-paths",
      "source": "Extended",
      "topic": "Backpropagation",
      "origin": "extended",
      "stem": "A variable x feeds two branches of a computation graph that later merge into the loss. How is ∂L/∂x obtained?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "Sum the gradient contributions arriving along all paths from the loss back to x.",
          "correct": true,
          "why": {
            "en": "The multivariate chain rule sums over all computational paths: ∂L/∂x = Σ_paths Π_(nodes on path) local derivatives.",
            "zh": "多元链式法则对所有计算路径求和：∂L/∂x = Σ_路径 Π_(路径节点局部导数)。"
          }
        },
        {
          "text": "Take only the gradient along the shortest path.",
          "correct": false,
          "why": {
            "en": "Ignoring a path would miss part of x's effect on the loss. Correct basis: Multivariable chain rule: ∂L/∂x = Σ_{paths p from L to x} ∏_{nodes n∈p} ∂n/∂(prev).",
            "zh": "忽略任一路径都会漏掉 x 对损失的部分影响。正确依据：多元链式法则：∂L/∂x = Σ_{所有路径} ∏_{路径上各节点的局部导数}。"
          }
        },
        {
          "text": "Multiply the two path gradients together.",
          "correct": false,
          "why": {
            "en": "Paths represent additive contributions, not multiplicative factors. Correct basis: Multivariable chain rule: ∂L/∂x = Σ_{paths p from L to x} ∏_{nodes n∈p} ∂n/∂(prev).",
            "zh": "不同路径的贡献是相加，不是相乘。正确依据：多元链式法则：∂L/∂x = Σ_{所有路径} ∏_{路径上各节点的局部导数}。"
          }
        },
        {
          "text": "Take the maximum of the path gradients.",
          "correct": false,
          "why": {
            "en": "There is no max-rule in differentiation. Correct basis: Multivariable chain rule: ∂L/∂x = Σ_{paths p from L to x} ∏_{nodes n∈p} ∂n/∂(prev).",
            "zh": "微分中不存在取最大值的规则。正确依据：多元链式法则：∂L/∂x = Σ_{所有路径} ∏_{路径上各节点的局部导数}。"
          }
        }
      ],
      "steps": {
        "en": [
          "Multivariable chain rule: ∂L/∂x = Σ_{paths p from L to x} ∏_{nodes n∈p} ∂n/∂(prev)."
        ],
        "zh": [
          "多元链式法则：∂L/∂x = Σ_{所有路径} ∏_{路径上各节点的局部导数}。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "other",
      "level": "foundation"
    },
    {
      "id": "ext-bp-sigmoid-local",
      "source": "Extended",
      "topic": "Backpropagation",
      "origin": "extended",
      "stem": "For a sigmoid node with forward output a = 0.8 and upstream gradient g, what is the gradient at its input?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "g · 0.8 · (1 − 0.8) = 0.16g",
          "correct": true,
          "why": {
            "en": "σ'(z) = σ(z)(1 − σ(z)) = a(1 − a); with a = 0.8 this gives 0.8 × 0.2 = 0.16.",
            "zh": "σ'(z) = σ(z)(1−σ(z)) = a(1−a)；a=0.8 时为 0.8×0.2=0.16。"
          }
        },
        {
          "text": "g · 0.8",
          "correct": false,
          "why": {
            "en": "0.8 is the output a, missing the (1−a) factor.",
            "zh": "0.8 只是 a，漏了 (1−a)。"
          }
        },
        {
          "text": "g · 0.2",
          "correct": false,
          "why": {
            "en": "0.2 is (1−a), missing the a factor.",
            "zh": "0.2 只是 (1−a)，漏了 a。"
          }
        },
        {
          "text": "g · 1",
          "correct": false,
          "why": {
            "en": "A sigmoid node does not pass gradient unchanged; its slope ≤ 0.25.",
            "zh": "sigmoid 节点不会原样透传梯度，其斜率 ≤ 0.25。"
          }
        }
      ],
      "steps": {
        "en": [
          "σ'(z) = a(1−a) = 0.8 × 0.2 = 0.16 ⇒ g_in = 0.16 g."
        ],
        "zh": [
          "σ'(z) = a(1−a) = 0.16 ⇒ g_in = 0.16g。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "gradient",
      "level": "foundation"
    },
    {
      "id": "ext-bp-why-backprop",
      "source": "Extended",
      "topic": "Backpropagation",
      "origin": "extended",
      "stem": "Why is back-propagation much more efficient than computing every parameter's gradient from scratch separately?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "It reuses already-computed downstream gradients and shares intermediate results via the chain rule, giving roughly one backward pass per forward pass.",
          "correct": true,
          "why": {
            "en": "Backprop applies dynamic programming on the computation graph: each node's gradient is computed once from its successors and reused by all predecessors.",
            "zh": "反向传播本质上是计算图上的动态规划：每个节点的梯度只计算一次（由后继节点得到），并被所有前驱复用，因此代价与一次前向传播同阶。"
          }
        },
        {
          "text": "Because it computes gradients without any multiplication.",
          "correct": false,
          "why": {
            "en": "Backprop is built on local derivative multiplications. Correct basis: Forward pass computes activations once; backward pass computes each node's ∂L/∂node once → O(graph size) instead of O(parameters × graph size).",
            "zh": "反向传播正是靠局部导数相乘。正确依据：前向算一次激活、反向每个节点梯度算一次 → O(图规模)，而非对每个参数单独重算。"
          }
        },
        {
          "text": "Because it only updates the final layer's weights.",
          "correct": false,
          "why": {
            "en": "It updates every parameter that participates in the graph, not just the final layer.",
            "zh": "它更新图中所有参与计算的参数，而非仅最后一层。"
          }
        },
        {
          "text": "Because it replaces gradient descent with random search.",
          "correct": false,
          "why": {
            "en": "Backprop supplies exact gradients to gradient-based optimisers, not random search.",
            "zh": "反向传播为梯度优化器提供精确梯度，不是随机搜索。"
          }
        }
      ],
      "steps": {
        "en": [
          "Forward pass computes activations once; backward pass computes each node's ∂L/∂node once → O(graph size) instead of O(parameters × graph size)."
        ],
        "zh": [
          "前向算一次激活、反向每个节点梯度算一次 → O(图规模)，而非对每个参数单独重算。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "gradient",
      "level": "foundation"
    },
    {
      "id": "ext-bp-constant-node",
      "source": "Extended",
      "topic": "Backpropagation",
      "origin": "extended",
      "stem": "If z = a + c where c is a constant independent of any parameter, what is ∂z/∂c and how does it affect the gradient flowing to a?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "∂z/∂c = 0 (no parameter update for c), but ∂z/∂a = 1 so a still receives the full upstream gradient.",
          "correct": true,
          "why": {
            "en": "A constant has zero derivative with respect to trainable parameters, yet adding it does not block gradient flow to the variable branch a.",
            "zh": "常数对可训练参数的导数为 0（无需更新），但加常数不影响变量分支 a 的梯度（∂z/∂a=1）。"
          }
        },
        {
          "text": "Both ∂z/∂c and ∂z/∂a are 0.",
          "correct": false,
          "why": {
            "en": "Setting ∂z/∂a = 0 would incorrectly block gradient through addition.",
            "zh": "令 ∂z/∂a=0 会错误地截断加法分支的梯度。"
          }
        },
        {
          "text": "∂z/∂c = c and ∂z/∂a = a.",
          "correct": false,
          "why": {
            "en": "Values are not derivatives. Correct basis: z = a + c ⇒ ∂z/∂a = 1, ∂z/∂c = 0 (if c is constant); g_a = g_z.",
            "zh": "把数值当成导数了。正确依据：z = a + c ⇒ ∂z/∂a = 1，∂z/∂c = 0（c 为常数），g_a = g_z。"
          }
        },
        {
          "text": "The entire gradient becomes 1.",
          "correct": false,
          "why": {
            "en": "The gradient passing to a equals the upstream gradient g, not a fixed 1 unless g = 1.",
            "zh": "传给 a 的梯度是上游梯度 g，只有当 g=1 时才等于 1。"
          }
        }
      ],
      "steps": {
        "en": [
          "z = a + c ⇒ ∂z/∂a = 1, ∂z/∂c = 0 (if c is constant); g_a = g_z."
        ],
        "zh": [
          "z = a + c ⇒ ∂z/∂a = 1，∂z/∂c = 0（c 为常数），g_a = g_z。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "gradient",
      "level": "foundation"
    },
    {
      "id": "ext-bp-grad-shape",
      "source": "Extended",
      "topic": "Backpropagation",
      "origin": "extended",
      "stem": "In a neural network, why must the gradient ∂L/∂w have the same shape as w?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "Because gradient descent performs an element-wise update w ← w − η·∂L/∂w, so each parameter needs its own partial derivative.",
          "correct": true,
          "why": {
            "en": "Each individual weight wᵢ is updated by its own partial derivative ∂L/∂wᵢ; hence the gradient tensor mirrors the parameter tensor's shape.",
            "zh": "每个权重 wᵢ 都按自己的偏导 ∂L/∂wᵢ 更新：wᵢ ← wᵢ − η·∂L/∂wᵢ，因此梯度张量必须与参数张量同形。"
          }
        },
        {
          "text": "Because gradients are always scalar constants equal to 1.",
          "correct": false,
          "why": {
            "en": "Gradients are generally not all 1.",
            "zh": "梯度一般不是全为 1 的标量。"
          }
        },
        {
          "text": "Because PyTorch stores weights and gradients in the same memory address.",
          "correct": false,
          "why": {
            "en": "They are separate tensors, not the same memory. Correct basis: θ_i ← θ_i − η (∂L/∂θ_i) for every parameter i ⇒ ∂L/∂θ has the same shape as θ.",
            "zh": "权重与梯度是两个不同的张量。正确依据：对每个参数 i：θ_i ← θ_i − η·∂L/∂θ_i ⇒ ∂L/∂θ 与 θ 同形。"
          }
        },
        {
          "text": "Because the loss is always a vector of the same shape as w.",
          "correct": false,
          "why": {
            "en": "The loss L is a scalar; its gradient w.r.t. a tensor matches that tensor's shape.",
            "zh": "损失 L 是标量，对张量求导得到的梯度与该张量同形。"
          }
        }
      ],
      "steps": {
        "en": [
          "θ_i ← θ_i − η (∂L/∂θ_i) for every parameter i ⇒ ∂L/∂θ has the same shape as θ."
        ],
        "zh": [
          "对每个参数 i：θ_i ← θ_i − η·∂L/∂θ_i ⇒ ∂L/∂θ 与 θ 同形。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "gradient",
      "level": "foundation"
    },
    {
      "id": "cnn24-dim-pad",
      "source": "2024/25 Final · Q5(a)",
      "topic": "CNN & Convolution",
      "origin": "past",
      "stem": "For the 2024/25 convolution (5×5 input I, 3×3 kernel K, stride 1, padding 1 pixel of zeros), which statements are correct? Select all that apply.",
      "code": null,
      "diagram": "cnn24",
      "options": [
        {
          "text": "The output feature map is 5 × 5.",
          "correct": true,
          "why": {
            "en": "(n + 2p − k)/s + 1 = (5 + 2×1 − 3)/1 + 1 = 5 in each dimension.",
            "zh": "每维输出 = (5 + 2×1 − 3)/1 + 1 = 5，故输出为 5×5。"
          }
        },
        {
          "text": "Padding 1 surrounds the 5×5 input with a border of zeros, giving an effective 7×7 grid.",
          "correct": true,
          "why": {
            "en": "One zero on each side adds 2 rows and 2 columns: 5 + 2 = 7.",
            "zh": "四周各补一圈 0，增加 2 行 2 列：5 + 2 = 7。"
          }
        },
        {
          "text": "The 3×3 kernel has 9 learnable weights (excluding any bias).",
          "correct": true,
          "why": {
            "en": "A single 3×3 kernel contains 3 × 3 = 9 weight parameters.",
            "zh": "单个 3×3 卷积核包含 3×3 = 9 个可学习权重。"
          }
        },
        {
          "text": "The output feature map is 3 × 3 because padding does not change output size.",
          "correct": false,
          "why": {
            "en": "False: padding does change output size. 3×3 is the result with stride 1 and NO padding: (5−3)+1 = 3.",
            "zh": "错误：填充会改变输出尺寸；3×3 是无填充（stride 1）的结果 (5−3)+1=3。"
          }
        }
      ],
      "steps": {
        "en": [
          "Output size formula: (n + 2p − k)/s + 1.",
          "n=5, k=3, s=1, p=1 ⇒ (5+2−3)+1 = 5 → 5×5.",
          "Padding 1 adds a zero border (effective 7×7); the 3×3 kernel has 9 weights."
        ],
        "zh": [
          "输出尺寸公式：(n + 2p − k)/s + 1。",
          "代入 n=5, k=3, s=1, p=1 得 5 → 5×5。",
          "填充 1 圈 0（等效 7×7）；3×3 卷积核有 9 个权重。"
        ]
      },
      "key": {
        "en": "Padding 1 keeps the output at 5×5 when k=3, s=1; without padding the output would be 3×3.",
        "zh": "k=3、s=1 时填充 1 圈使输出保持 5×5；无填充时输出为 3×3。"
      },
      "multi": true,
      "paper": "2024/25 Final",
      "stratum": "dim",
      "level": "challenge"
    },
    {
      "id": "cnn24-dim-nopad",
      "source": "2024/25 Final · Q5(b)",
      "topic": "CNN & Convolution",
      "origin": "past",
      "stem": "For the 2024/25 convolution with stride 1 and NO padding, what are the output dimensions?",
      "code": null,
      "diagram": "cnn24",
      "options": [
        {
          "text": "3 × 3",
          "correct": true,
          "why": {
            "en": "(5 + 0 − 3)/1 + 1 = 3 → 3×3; the output shrinks by kernel size minus 1 (2) in each dimension.",
            "zh": "(5 + 0 − 3)/1 + 1 = 3 → 3×3；每个维度缩小 核尺寸−1 = 2。"
          }
        },
        {
          "text": "5 × 5",
          "correct": false,
          "why": {
            "en": "5×5 requires padding 1 pixel, which is excluded here.",
            "zh": "5×5 是加 1 像素填充的结果，本题无填充。"
          }
        },
        {
          "text": "4 × 4",
          "correct": false,
          "why": {
            "en": "4×4 is not produced by a 3×3 kernel on 5×5 with stride 1.",
            "zh": "3×3 核在 5×5 输入上无填充不会得到 4×4。"
          }
        },
        {
          "text": "2 × 2",
          "correct": false,
          "why": {
            "en": "2×2 would need a 4×4 kernel (5−4+1=2).",
            "zh": "2×2 需要 4×4 的核。"
          }
        }
      ],
      "steps": {
        "en": [
          "No padding: p = 0 → (5 − 3)/1 + 1 = 3 → 3×3."
        ],
        "zh": [
          "无填充：p=0 → (5−3)/1+1 = 3 → 3×3。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "dim",
      "level": "exam"
    },
    {
      "id": "cnn24-kernel-size",
      "source": "2024/25 Final · Q5",
      "topic": "CNN & Convolution",
      "origin": "past",
      "stem": "How many learnable parameters does the single 3×3 kernel K in the 2024/25 question have (excluding bias)?",
      "code": null,
      "diagram": "cnn24",
      "options": [
        {
          "text": "9",
          "correct": true,
          "why": {
            "en": "A 3×3 kernel has 3 × 3 = 9 weights; the 5×5 input's 25 values are data, not parameters.",
            "zh": "3×3 卷积核有 3×3 = 9 个权重；5×5 输入的 25 个数是数据而非参数。"
          }
        },
        {
          "text": "25",
          "correct": false,
          "why": {
            "en": "25 is the number of input pixels, not kernel weights.",
            "zh": "25 是输入像素数，不是核参数。"
          }
        },
        {
          "text": "3",
          "correct": false,
          "why": {
            "en": "3 counts rows (or columns) only, ignoring the 2-D kernel.",
            "zh": "3 只数了单边长度，忽略了二维核。"
          }
        },
        {
          "text": "15",
          "correct": false,
          "why": {
            "en": "15 is not 3×3.",
            "zh": "15 ≠ 3×3。"
          }
        }
      ],
      "steps": {
        "en": [
          "Kernel K is 3×3 → 9 weights (plus 1 optional bias = 10 parameters if bias is used)."
        ],
        "zh": [
          "K 为 3×3 → 9 个权重（若含偏置则再加 1 个，共 10 个）。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "kernel",
      "level": "exam"
    },
    {
      "id": "cnn24-pad-00",
      "source": "2024/25 Final · Q5(a)",
      "topic": "CNN & Convolution",
      "origin": "past",
      "stem": "In the 2024/25 Final convolution, using input I and kernel K shown, with stride 1 and padding 1, what is the output value S(0,0) at row 0, column 0 (0-indexed)? Use S(i,j) = Σ_m Σ_n I[i+m−1, j+n−1]·K[m,n] with zero padding where needed.",
      "code": null,
      "diagram": "cnn24",
      "options": [
        {
          "text": "8",
          "correct": true,
          "why": {
            "en": "The 9-term aligned sum is 8: 0·K[0,0] (pad) + 0·K[0,1] (pad) + 0·K[0,2] (pad) + 0·K[1,0] (pad) + 1×1 + 2×2 + 0·K[2,0] (pad) + 1×2 + 1×1.",
            "zh": "逐项对齐相乘再求和得 8：0·K[0,0] (pad) + 0·K[0,1] (pad) + 0·K[0,2] (pad) + 0·K[1,0] (pad) + 1×1 + 2×2 + 0·K[2,0] (pad) + 1×2 + 1×1。"
          }
        },
        {
          "text": "15",
          "correct": false,
          "why": {
            "en": "This value comes from using padded windows or a mis-aligned input patch — check which 3×3 window is centred at this output position.",
            "zh": "该结果来自错误地加了填充或窗口错位——请核对以该输出位置为中心的 3×3 窗口。"
          }
        },
        {
          "text": "7",
          "correct": false,
          "why": {
            "en": "Check every one of the 9 products and the zero-padded boundary (padded cells contribute 0·K, not the kernel value).",
            "zh": "请检查全部 9 个乘积及零填充边界（填充格贡献 0·K，而不是核的值）。"
          }
        },
        {
          "text": "10",
          "correct": false,
          "why": {
            "en": "A small sign or arithmetic slip: recompute each product K[m,n]·I[r−1+m,c−1+n] carefully, keeping minus signs.",
            "zh": "存在符号或计算误差：逐项重算 I[r−1+m,c−1+n]·K[m,n]，注意保留负号。"
          }
        }
      ],
      "steps": {
        "en": [
          "Output position (row 0, column 0) uses the 3×3 input patch centred at I[0,0], aligned with K (cross-correlation sum as defined on the paper).",
          "S(0,0) = 0·K[0,0] (pad) + 0·K[0,1] (pad) + 0·K[0,2] (pad) + 0·K[1,0] (pad) + 1×1 + 2×2 + 0·K[2,0] (pad) + 1×2 + 1×1 = 8.",
          "Mode: padding 1; zero padding = 1 pixel around the input."
        ],
        "zh": [
          "输出位置（第 0 行、第 0 列）取以 I[0,0] 为中心的 3×3 输入窗口，与核 K 逐元素相乘后求和（按试卷给出的互相关公式）。",
          "S(0,0) = 0·K[0,0] (pad) + 0·K[0,1] (pad) + 0·K[0,2] (pad) + 0·K[1,0] (pad) + 1×1 + 2×2 + 0·K[2,0] (pad) + 1×2 + 1×1 = 8。",
          "设置：padding 1；输入四周零填充 = 1 像素。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "pad",
      "level": "challenge"
    },
    {
      "id": "cnn24-pad-01",
      "source": "2024/25 Final · Q5(a)",
      "topic": "CNN & Convolution",
      "origin": "past",
      "stem": "In the 2024/25 Final convolution, using input I and kernel K shown, with stride 1 and padding 1, what is the output value S(0,1) at row 0, column 1 (0-indexed)? Use S(i,j) = Σ_m Σ_n I[i+m−1, j+n−1]·K[m,n] with zero padding where needed.",
      "code": null,
      "diagram": "cnn24",
      "options": [
        {
          "text": "12",
          "correct": true,
          "why": {
            "en": "The 9-term aligned sum is 12: 0·K[0,0] (pad) + 0·K[0,1] (pad) + 0·K[0,2] (pad) + 1×-1 + 2×1 + 3×2 + 1×1 + 1×2 + 2×1.",
            "zh": "逐项对齐相乘再求和得 12：0·K[0,0] (pad) + 0·K[0,1] (pad) + 0·K[0,2] (pad) + 1×-1 + 2×1 + 3×2 + 1×1 + 1×2 + 2×1。"
          }
        },
        {
          "text": "7",
          "correct": false,
          "why": {
            "en": "This value comes from using padded windows or a mis-aligned input patch — check which 3×3 window is centred at this output position.",
            "zh": "该结果来自错误地加了填充或窗口错位——请核对以该输出位置为中心的 3×3 窗口。"
          }
        },
        {
          "text": "10",
          "correct": false,
          "why": {
            "en": "Check every one of the 9 products and the zero-padded boundary (padded cells contribute 0·K, not the kernel value).",
            "zh": "请检查全部 9 个乘积及零填充边界（填充格贡献 0·K，而不是核的值）。"
          }
        },
        {
          "text": "14",
          "correct": false,
          "why": {
            "en": "A small sign or arithmetic slip: recompute each product K[m,n]·I[r−1+m,c−1+n] carefully, keeping minus signs.",
            "zh": "存在符号或计算误差：逐项重算 I[r−1+m,c−1+n]·K[m,n]，注意保留负号。"
          }
        }
      ],
      "steps": {
        "en": [
          "Output position (row 0, column 1) uses the 3×3 input patch centred at I[0,1], aligned with K (cross-correlation sum as defined on the paper).",
          "S(0,1) = 0·K[0,0] (pad) + 0·K[0,1] (pad) + 0·K[0,2] (pad) + 1×-1 + 2×1 + 3×2 + 1×1 + 1×2 + 2×1 = 12.",
          "Mode: padding 1; zero padding = 1 pixel around the input."
        ],
        "zh": [
          "输出位置（第 0 行、第 1 列）取以 I[0,1] 为中心的 3×3 输入窗口，与核 K 逐元素相乘后求和（按试卷给出的互相关公式）。",
          "S(0,1) = 0·K[0,0] (pad) + 0·K[0,1] (pad) + 0·K[0,2] (pad) + 1×-1 + 2×1 + 3×2 + 1×1 + 1×2 + 2×1 = 12。",
          "设置：padding 1；输入四周零填充 = 1 像素。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "pad",
      "level": "challenge"
    },
    {
      "id": "cnn24-pad-22",
      "source": "2024/25 Final · Q5(a)",
      "topic": "CNN & Convolution",
      "origin": "past",
      "stem": "In the 2024/25 Final convolution, using input I and kernel K shown, with stride 1 and padding 1, what is the output value S(2,2) at row 2, column 2 (0-indexed)? Use S(i,j) = Σ_m Σ_n I[i+m−1, j+n−1]·K[m,n] with zero padding where needed.",
      "code": null,
      "diagram": "cnn24",
      "options": [
        {
          "text": "-1",
          "correct": true,
          "why": {
            "en": "The 9-term aligned sum is -1: 1×1 + 2×0 + 1×1 + 2×-1 + 1×1 + -2×2 + -1×1 + 1×2 + 1×1.",
            "zh": "逐项对齐相乘再求和得 -1：1×1 + 2×0 + 1×1 + 2×-1 + 1×1 + -2×2 + -1×1 + 1×2 + 1×1。"
          }
        },
        {
          "text": "12",
          "correct": false,
          "why": {
            "en": "This value comes from using padded windows or a mis-aligned input patch — check which 3×3 window is centred at this output position.",
            "zh": "该结果来自错误地加了填充或窗口错位——请核对以该输出位置为中心的 3×3 窗口。"
          }
        },
        {
          "text": "-2",
          "correct": false,
          "why": {
            "en": "Check every one of the 9 products and the zero-padded boundary (padded cells contribute 0·K, not the kernel value).",
            "zh": "请检查全部 9 个乘积及零填充边界（填充格贡献 0·K，而不是核的值）。"
          }
        },
        {
          "text": "-3",
          "correct": false,
          "why": {
            "en": "A small sign or arithmetic slip: recompute each product K[m,n]·I[r−1+m,c−1+n] carefully, keeping minus signs.",
            "zh": "存在符号或计算误差：逐项重算 I[r−1+m,c−1+n]·K[m,n]，注意保留负号。"
          }
        }
      ],
      "steps": {
        "en": [
          "Output position (row 2, column 2) uses the 3×3 input patch centred at I[2,2], aligned with K (cross-correlation sum as defined on the paper).",
          "S(2,2) = 1×1 + 2×0 + 1×1 + 2×-1 + 1×1 + -2×2 + -1×1 + 1×2 + 1×1 = -1.",
          "Mode: padding 1; zero padding = 1 pixel around the input."
        ],
        "zh": [
          "输出位置（第 2 行、第 2 列）取以 I[2,2] 为中心的 3×3 输入窗口，与核 K 逐元素相乘后求和（按试卷给出的互相关公式）。",
          "S(2,2) = 1×1 + 2×0 + 1×1 + 2×-1 + 1×1 + -2×2 + -1×1 + 1×2 + 1×1 = -1。",
          "设置：padding 1；输入四周零填充 = 1 像素。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "pad",
      "level": "challenge"
    },
    {
      "id": "cnn24-pad-44",
      "source": "2024/25 Final · Q5(a)",
      "topic": "CNN & Convolution",
      "origin": "past",
      "stem": "In the 2024/25 Final convolution, using input I and kernel K shown, with stride 1 and padding 1, what is the output value S(4,4) at row 4, column 4 (0-indexed)? Use S(i,j) = Σ_m Σ_n I[i+m−1, j+n−1]·K[m,n] with zero padding where needed.",
      "code": null,
      "diagram": "cnn24",
      "options": [
        {
          "text": "1",
          "correct": true,
          "why": {
            "en": "The 9-term aligned sum is 1: 1×1 + 1×0 + 0·K[0,2] (pad) + 2×-1 + 2×1 + 0·K[1,2] (pad) + 0·K[2,0] (pad) + 0·K[2,1] (pad) + 0·K[2,2] (pad).",
            "zh": "逐项对齐相乘再求和得 1：1×1 + 1×0 + 0·K[0,2] (pad) + 2×-1 + 2×1 + 0·K[1,2] (pad) + 0·K[2,0] (pad) + 0·K[2,1] (pad) + 0·K[2,2] (pad)。"
          }
        },
        {
          "text": "2",
          "correct": false,
          "why": {
            "en": "This value comes from using padded windows or a mis-aligned input patch — check which 3×3 window is centred at this output position.",
            "zh": "该结果来自错误地加了填充或窗口错位——请核对以该输出位置为中心的 3×3 窗口。"
          }
        },
        {
          "text": "-1",
          "correct": false,
          "why": {
            "en": "Check every one of the 9 products and the zero-padded boundary (padded cells contribute 0·K, not the kernel value).",
            "zh": "请检查全部 9 个乘积及零填充边界（填充格贡献 0·K，而不是核的值）。"
          }
        },
        {
          "text": "3",
          "correct": false,
          "why": {
            "en": "A small sign or arithmetic slip: recompute each product K[m,n]·I[r−1+m,c−1+n] carefully, keeping minus signs.",
            "zh": "存在符号或计算误差：逐项重算 I[r−1+m,c−1+n]·K[m,n]，注意保留负号。"
          }
        }
      ],
      "steps": {
        "en": [
          "Output position (row 4, column 4) uses the 3×3 input patch centred at I[4,4], aligned with K (cross-correlation sum as defined on the paper).",
          "S(4,4) = 1×1 + 1×0 + 0·K[0,2] (pad) + 2×-1 + 2×1 + 0·K[1,2] (pad) + 0·K[2,0] (pad) + 0·K[2,1] (pad) + 0·K[2,2] (pad) = 1.",
          "Mode: padding 1; zero padding = 1 pixel around the input."
        ],
        "zh": [
          "输出位置（第 4 行、第 4 列）取以 I[4,4] 为中心的 3×3 输入窗口，与核 K 逐元素相乘后求和（按试卷给出的互相关公式）。",
          "S(4,4) = 1×1 + 1×0 + 0·K[0,2] (pad) + 2×-1 + 2×1 + 0·K[1,2] (pad) + 0·K[2,0] (pad) + 0·K[2,1] (pad) + 0·K[2,2] (pad) = 1。",
          "设置：padding 1；输入四周零填充 = 1 像素。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "pad",
      "level": "challenge"
    },
    {
      "id": "cnn24-nopad-00",
      "source": "2024/25 Final · Q5(b)",
      "topic": "CNN & Convolution",
      "origin": "past",
      "stem": "In the 2024/25 Final convolution, using input I and kernel K shown, with stride 1 and no padding, what is the output value S(0,0) at row 0, column 0 (0-indexed)? Use S(i,j) = Σ_{m,n=0..2} I[i+m, j+n]·K[m,n] (0-indexed, no padding).",
      "code": null,
      "diagram": "cnn24",
      "options": [
        {
          "text": "15",
          "correct": true,
          "why": {
            "en": "The 9-term aligned sum is 15: 1×1 + 2×0 + 3×1 + 1×-1 + 1×1 + 2×2 + 2×1 + 2×2 + 1×1.",
            "zh": "逐项对齐相乘再求和得 15：1×1 + 2×0 + 3×1 + 1×-1 + 1×1 + 2×2 + 2×1 + 2×2 + 1×1。"
          }
        },
        {
          "text": "8",
          "correct": false,
          "why": {
            "en": "This value comes from centring a 3×3 window on I[r,c] (i.e. padding 1) instead of taking the no-padding top-left patch starting at I[r,c].",
            "zh": "该结果来自把 3×3 窗口以 I[r,c] 为中心（相当于加 1 圈填充），而本题无填充时窗口左上角就是 I[r,c]。"
          }
        },
        {
          "text": "14",
          "correct": false,
          "why": {
            "en": "Check all 9 products of the patch I[r..r+2, c..c+2] with K; there are no padded zero terms when padding = 0.",
            "zh": "请核对 I[r..r+2, c..c+2] 与 K 的全部 9 个乘积；padding=0 时没有补零项。"
          }
        },
        {
          "text": "17",
          "correct": false,
          "why": {
            "en": "A small sign or arithmetic slip: recompute each product I[r+m,c+n]·K[m,n] carefully, keeping minus signs.",
            "zh": "存在符号或计算误差：逐项重算 I[r+m,c+n]·K[m,n]，注意保留负号。"
          }
        }
      ],
      "steps": {
        "en": [
          "Output position (row 0, column 0) uses the 3×3 input patch with top-left corner I[0,0], aligned with K (cross-correlation sum as defined on the paper).",
          "S(0,0) = 1×1 + 2×0 + 3×1 + 1×-1 + 1×1 + 2×2 + 2×1 + 2×2 + 1×1 = 15.",
          "Mode: no padding; zero padding = 0 pixel around the input."
        ],
        "zh": [
          "输出位置（第 0 行、第 0 列）取左上角为 I[0,0] 的 3×3 输入窗口，与核 K 逐元素相乘后求和（按试卷给出的互相关公式）。",
          "S(0,0) = 1×1 + 2×0 + 3×1 + 1×-1 + 1×1 + 2×2 + 2×1 + 2×2 + 1×1 = 15。",
          "设置：no padding；输入四周零填充 = 0 像素。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "nopad",
      "level": "challenge"
    },
    {
      "id": "cnn24-nopad-12",
      "source": "2024/25 Final · Q5(b)",
      "topic": "CNN & Convolution",
      "origin": "past",
      "stem": "In the 2024/25 Final convolution, using input I and kernel K shown, with stride 1 and no padding, what is the output value S(1,2) at row 1, column 2 (0-indexed)? Use S(i,j) = Σ_{m,n=0..2} I[i+m, j+n]·K[m,n] (0-indexed, no padding).",
      "code": null,
      "diagram": "cnn24",
      "options": [
        {
          "text": "5",
          "correct": true,
          "why": {
            "en": "The 9-term aligned sum is 5: 2×1 + 1×0 + 0×1 + 1×-1 + -2×1 + 1×2 + 1×1 + 1×2 + 1×1.",
            "zh": "逐项对齐相乘再求和得 5：2×1 + 1×0 + 0×1 + 1×-1 + -2×1 + 1×2 + 1×1 + 1×2 + 1×1。"
          }
        },
        {
          "text": "7",
          "correct": false,
          "why": {
            "en": "This value comes from centring a 3×3 window on I[r,c] (i.e. padding 1) instead of taking the no-padding top-left patch starting at I[r,c].",
            "zh": "该结果来自把 3×3 窗口以 I[r,c] 为中心（相当于加 1 圈填充），而本题无填充时窗口左上角就是 I[r,c]。"
          }
        },
        {
          "text": "8",
          "correct": false,
          "why": {
            "en": "Check all 9 products of the patch I[r..r+2, c..c+2] with K; there are no padded zero terms when padding = 0.",
            "zh": "请核对 I[r..r+2, c..c+2] 与 K 的全部 9 个乘积；padding=0 时没有补零项。"
          }
        },
        {
          "text": "2",
          "correct": false,
          "why": {
            "en": "A small sign or arithmetic slip: recompute each product I[r+m,c+n]·K[m,n] carefully, keeping minus signs.",
            "zh": "存在符号或计算误差：逐项重算 I[r+m,c+n]·K[m,n]，注意保留负号。"
          }
        }
      ],
      "steps": {
        "en": [
          "Output position (row 1, column 2) uses the 3×3 input patch with top-left corner I[1,2], aligned with K (cross-correlation sum as defined on the paper).",
          "S(1,2) = 2×1 + 1×0 + 0×1 + 1×-1 + -2×1 + 1×2 + 1×1 + 1×2 + 1×1 = 5.",
          "Mode: no padding; zero padding = 0 pixel around the input."
        ],
        "zh": [
          "输出位置（第 1 行、第 2 列）取左上角为 I[1,2] 的 3×3 输入窗口，与核 K 逐元素相乘后求和（按试卷给出的互相关公式）。",
          "S(1,2) = 2×1 + 1×0 + 0×1 + 1×-1 + -2×1 + 1×2 + 1×1 + 1×2 + 1×1 = 5。",
          "设置：no padding；输入四周零填充 = 0 像素。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "nopad",
      "level": "challenge"
    },
    {
      "id": "cnn24-nopad-22",
      "source": "2024/25 Final · Q5(b)",
      "topic": "CNN & Convolution",
      "origin": "past",
      "stem": "In the 2024/25 Final convolution, using input I and kernel K shown, with stride 1 and no padding, what is the output value S(2,2) at row 2, column 2 (0-indexed)? Use S(i,j) = Σ_{m,n=0..2} I[i+m, j+n]·K[m,n] (0-indexed, no padding).",
      "code": null,
      "diagram": "cnn24",
      "options": [
        {
          "text": "12",
          "correct": true,
          "why": {
            "en": "The 9-term aligned sum is 12: 1×1 + -2×0 + 1×1 + 1×-1 + 1×1 + 1×2 + 2×1 + 2×2 + 2×1.",
            "zh": "逐项对齐相乘再求和得 12：1×1 + -2×0 + 1×1 + 1×-1 + 1×1 + 1×2 + 2×1 + 2×2 + 2×1。"
          }
        },
        {
          "text": "-1",
          "correct": false,
          "why": {
            "en": "This value comes from centring a 3×3 window on I[r,c] (i.e. padding 1) instead of taking the no-padding top-left patch starting at I[r,c].",
            "zh": "该结果来自把 3×3 窗口以 I[r,c] 为中心（相当于加 1 圈填充），而本题无填充时窗口左上角就是 I[r,c]。"
          }
        },
        {
          "text": "11",
          "correct": false,
          "why": {
            "en": "Check all 9 products of the patch I[r..r+2, c..c+2] with K; there are no padded zero terms when padding = 0.",
            "zh": "请核对 I[r..r+2, c..c+2] 与 K 的全部 9 个乘积；padding=0 时没有补零项。"
          }
        },
        {
          "text": "14",
          "correct": false,
          "why": {
            "en": "A small sign or arithmetic slip: recompute each product I[r+m,c+n]·K[m,n] carefully, keeping minus signs.",
            "zh": "存在符号或计算误差：逐项重算 I[r+m,c+n]·K[m,n]，注意保留负号。"
          }
        }
      ],
      "steps": {
        "en": [
          "Output position (row 2, column 2) uses the 3×3 input patch with top-left corner I[2,2], aligned with K (cross-correlation sum as defined on the paper).",
          "S(2,2) = 1×1 + -2×0 + 1×1 + 1×-1 + 1×1 + 1×2 + 2×1 + 2×2 + 2×1 = 12.",
          "Mode: no padding; zero padding = 0 pixel around the input."
        ],
        "zh": [
          "输出位置（第 2 行、第 2 列）取左上角为 I[2,2] 的 3×3 输入窗口，与核 K 逐元素相乘后求和（按试卷给出的互相关公式）。",
          "S(2,2) = 1×1 + -2×0 + 1×1 + 1×-1 + 1×1 + 1×2 + 2×1 + 2×2 + 2×1 = 12。",
          "设置：no padding；输入四周零填充 = 0 像素。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "nopad",
      "level": "challenge"
    },
    {
      "id": "cnn26-dim-pad",
      "source": "2025/26 Final · Q5(a)",
      "topic": "CNN & Convolution",
      "origin": "past",
      "stem": "For the 2025/26 convolution (5×5 input, 3×3 kernel, stride 1, padding 1), what are the output dimensions?",
      "code": null,
      "diagram": "cnn26",
      "options": [
        {
          "text": "5 × 5",
          "correct": true,
          "why": {
            "en": "(5 + 2×1 − 3)/1 + 1 = 5 → 5×5, preserving the spatial size.",
            "zh": "(5 + 2 − 3)/1 + 1 = 5 → 5×5，保持空间尺寸不变。"
          }
        },
        {
          "text": "3 × 3",
          "correct": false,
          "why": {
            "en": "3×3 is the no-padding output size.",
            "zh": "3×3 是无填充时的输出尺寸。"
          }
        },
        {
          "text": "4 × 4",
          "correct": false,
          "why": {
            "en": "4×4 cannot arise from these dimensions.",
            "zh": "4×4 无法由这些参数得到。"
          }
        },
        {
          "text": "7 × 7",
          "correct": false,
          "why": {
            "en": "7×7 would require padding 3, not 1.",
            "zh": "7×7 需要填充 3 像素。"
          }
        }
      ],
      "steps": {
        "en": [
          "(n + 2p − k)/s + 1 = (5 + 2 − 3)/1 + 1 = 5."
        ],
        "zh": [
          "(5+2−3)/1+1 = 5 → 5×5。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "dim",
      "level": "exam"
    },
    {
      "id": "cnn26-dim-nopad",
      "source": "2025/26 Final · Q5(b)",
      "topic": "CNN & Convolution",
      "origin": "past",
      "stem": "For the 2025/26 convolution with stride 1 and no padding, what are the output dimensions?",
      "code": null,
      "diagram": "cnn26",
      "options": [
        {
          "text": "3 × 3",
          "correct": true,
          "why": {
            "en": "(5 − 3)/1 + 1 = 3 → 3×3.",
            "zh": "(5 − 3)/1 + 1 = 3 → 3×3。"
          }
        },
        {
          "text": "5 × 5",
          "correct": false,
          "why": {
            "en": "5×5 needs p = 1.",
            "zh": "5×5 需要 p=1。"
          }
        },
        {
          "text": "4 × 4",
          "correct": false,
          "why": {
            "en": "4×4 is not possible here.",
            "zh": "4×4 不可能。"
          }
        },
        {
          "text": "2 × 2",
          "correct": false,
          "why": {
            "en": "2×2 would need a 4×4 kernel.",
            "zh": "2×2 需要 4×4 的核。"
          }
        }
      ],
      "steps": {
        "en": [
          "(5 + 0 − 3)/1 + 1 = 3."
        ],
        "zh": [
          "(5−3)/1+1=3。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "dim",
      "level": "exam"
    },
    {
      "id": "cnn26-pad-00",
      "source": "2025/26 Final · Q5(a)",
      "topic": "CNN & Convolution",
      "origin": "past",
      "stem": "In the 2025/26 Final convolution, using input I and kernel K shown, with stride 1 and padding 1, what is the output value S(0,0) at row 0, column 0 (0-indexed)? Use S(i,j) = Σ_m Σ_n I[i+m−1, j+n−1]·K[m,n] with zero padding where needed.",
      "code": null,
      "diagram": "cnn26",
      "options": [
        {
          "text": "-1",
          "correct": true,
          "why": {
            "en": "The 9-term aligned sum is -1: 0·K[0,0] (pad) + 0·K[0,1] (pad) + 0·K[0,2] (pad) + 0·K[1,0] (pad) + -1×2 + 0×3 + 0·K[2,0] (pad) + 1×-1 + 1×2.",
            "zh": "逐项对齐相乘再求和得 -1：0·K[0,0] (pad) + 0·K[0,1] (pad) + 0·K[0,2] (pad) + 0·K[1,0] (pad) + -1×2 + 0×3 + 0·K[2,0] (pad) + 1×-1 + 1×2。"
          }
        },
        {
          "text": "8",
          "correct": false,
          "why": {
            "en": "This value comes from using padded windows or a mis-aligned input patch — check which 3×3 window is centred at this output position.",
            "zh": "该结果来自错误地加了填充或窗口错位——请核对以该输出位置为中心的 3×3 窗口。"
          }
        },
        {
          "text": "1",
          "correct": false,
          "why": {
            "en": "Check every one of the 9 products and the zero-padded boundary (padded cells contribute 0·K, not the kernel value).",
            "zh": "请检查全部 9 个乘积及零填充边界（填充格贡献 0·K，而不是核的值）。"
          }
        },
        {
          "text": "-3",
          "correct": false,
          "why": {
            "en": "A small sign or arithmetic slip: recompute each product K[m,n]·I[r−1+m,c−1+n] carefully, keeping minus signs.",
            "zh": "存在符号或计算误差：逐项重算 I[r−1+m,c−1+n]·K[m,n]，注意保留负号。"
          }
        }
      ],
      "steps": {
        "en": [
          "Output position (row 0, column 0) uses the 3×3 input patch centred at I[0,0], aligned with K (cross-correlation sum as defined on the paper).",
          "S(0,0) = 0·K[0,0] (pad) + 0·K[0,1] (pad) + 0·K[0,2] (pad) + 0·K[1,0] (pad) + -1×2 + 0×3 + 0·K[2,0] (pad) + 1×-1 + 1×2 = -1.",
          "Mode: padding 1; zero padding = 1 pixel around the input."
        ],
        "zh": [
          "输出位置（第 0 行、第 0 列）取以 I[0,0] 为中心的 3×3 输入窗口，与核 K 逐元素相乘后求和（按试卷给出的互相关公式）。",
          "S(0,0) = 0·K[0,0] (pad) + 0·K[0,1] (pad) + 0·K[0,2] (pad) + 0·K[1,0] (pad) + -1×2 + 0×3 + 0·K[2,0] (pad) + 1×-1 + 1×2 = -1。",
          "设置：padding 1；输入四周零填充 = 1 像素。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "pad",
      "level": "challenge"
    },
    {
      "id": "cnn26-pad-02",
      "source": "2025/26 Final · Q5(a)",
      "topic": "CNN & Convolution",
      "origin": "past",
      "stem": "In the 2025/26 Final convolution, using input I and kernel K shown, with stride 1 and padding 1, what is the output value S(0,2) at row 0, column 2 (0-indexed)? Use S(i,j) = Σ_m Σ_n I[i+m−1, j+n−1]·K[m,n] with zero padding where needed.",
      "code": null,
      "diagram": "cnn26",
      "options": [
        {
          "text": "7",
          "correct": true,
          "why": {
            "en": "The 9-term aligned sum is 7: 0·K[0,0] (pad) + 0·K[0,1] (pad) + 0·K[0,2] (pad) + 0×-1 + 3×2 + 0×3 + 1×1 + 2×-1 + 1×2.",
            "zh": "逐项对齐相乘再求和得 7：0·K[0,0] (pad) + 0·K[0,1] (pad) + 0·K[0,2] (pad) + 0×-1 + 3×2 + 0×3 + 1×1 + 2×-1 + 1×2。"
          }
        },
        {
          "text": "19",
          "correct": false,
          "why": {
            "en": "This value comes from using padded windows or a mis-aligned input patch — check which 3×3 window is centred at this output position.",
            "zh": "该结果来自错误地加了填充或窗口错位——请核对以该输出位置为中心的 3×3 窗口。"
          }
        },
        {
          "text": "1",
          "correct": false,
          "why": {
            "en": "Check every one of the 9 products and the zero-padded boundary (padded cells contribute 0·K, not the kernel value).",
            "zh": "请检查全部 9 个乘积及零填充边界（填充格贡献 0·K，而不是核的值）。"
          }
        },
        {
          "text": "9",
          "correct": false,
          "why": {
            "en": "A small sign or arithmetic slip: recompute each product K[m,n]·I[r−1+m,c−1+n] carefully, keeping minus signs.",
            "zh": "存在符号或计算误差：逐项重算 I[r−1+m,c−1+n]·K[m,n]，注意保留负号。"
          }
        }
      ],
      "steps": {
        "en": [
          "Output position (row 0, column 2) uses the 3×3 input patch centred at I[0,2], aligned with K (cross-correlation sum as defined on the paper).",
          "S(0,2) = 0·K[0,0] (pad) + 0·K[0,1] (pad) + 0·K[0,2] (pad) + 0×-1 + 3×2 + 0×3 + 1×1 + 2×-1 + 1×2 = 7.",
          "Mode: padding 1; zero padding = 1 pixel around the input."
        ],
        "zh": [
          "输出位置（第 0 行、第 2 列）取以 I[0,2] 为中心的 3×3 输入窗口，与核 K 逐元素相乘后求和（按试卷给出的互相关公式）。",
          "S(0,2) = 0·K[0,0] (pad) + 0·K[0,1] (pad) + 0·K[0,2] (pad) + 0×-1 + 3×2 + 0×3 + 1×1 + 2×-1 + 1×2 = 7。",
          "设置：padding 1；输入四周零填充 = 1 像素。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "pad",
      "level": "challenge"
    },
    {
      "id": "cnn26-pad-22",
      "source": "2025/26 Final · Q5(a)",
      "topic": "CNN & Convolution",
      "origin": "past",
      "stem": "In the 2025/26 Final convolution, using input I and kernel K shown, with stride 1 and padding 1, what is the output value S(2,2) at row 2, column 2 (0-indexed)? Use S(i,j) = Σ_m Σ_n I[i+m−1, j+n−1]·K[m,n] with zero padding where needed.",
      "code": null,
      "diagram": "cnn26",
      "options": [
        {
          "text": "-3",
          "correct": true,
          "why": {
            "en": "The 9-term aligned sum is -3: 1×2 + 2×1 + 1×0 + 2×-1 + 1×2 + -3×3 + -3×1 + -1×-1 + 2×2.",
            "zh": "逐项对齐相乘再求和得 -3：1×2 + 2×1 + 1×0 + 2×-1 + 1×2 + -3×3 + -3×1 + -1×-1 + 2×2。"
          }
        },
        {
          "text": "13",
          "correct": false,
          "why": {
            "en": "This value comes from using padded windows or a mis-aligned input patch — check which 3×3 window is centred at this output position.",
            "zh": "该结果来自错误地加了填充或窗口错位——请核对以该输出位置为中心的 3×3 窗口。"
          }
        },
        {
          "text": "-5",
          "correct": false,
          "why": {
            "en": "Check every one of the 9 products and the zero-padded boundary (padded cells contribute 0·K, not the kernel value).",
            "zh": "请检查全部 9 个乘积及零填充边界（填充格贡献 0·K，而不是核的值）。"
          }
        },
        {
          "text": "0",
          "correct": false,
          "why": {
            "en": "A small sign or arithmetic slip: recompute each product K[m,n]·I[r−1+m,c−1+n] carefully, keeping minus signs.",
            "zh": "存在符号或计算误差：逐项重算 I[r−1+m,c−1+n]·K[m,n]，注意保留负号。"
          }
        }
      ],
      "steps": {
        "en": [
          "Output position (row 2, column 2) uses the 3×3 input patch centred at I[2,2], aligned with K (cross-correlation sum as defined on the paper).",
          "S(2,2) = 1×2 + 2×1 + 1×0 + 2×-1 + 1×2 + -3×3 + -3×1 + -1×-1 + 2×2 = -3.",
          "Mode: padding 1; zero padding = 1 pixel around the input."
        ],
        "zh": [
          "输出位置（第 2 行、第 2 列）取以 I[2,2] 为中心的 3×3 输入窗口，与核 K 逐元素相乘后求和（按试卷给出的互相关公式）。",
          "S(2,2) = 1×2 + 2×1 + 1×0 + 2×-1 + 1×2 + -3×3 + -3×1 + -1×-1 + 2×2 = -3。",
          "设置：padding 1；输入四周零填充 = 1 像素。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "pad",
      "level": "challenge"
    },
    {
      "id": "cnn26-pad-34",
      "source": "2025/26 Final · Q5(a)",
      "topic": "CNN & Convolution",
      "origin": "past",
      "stem": "In the 2025/26 Final convolution, using input I and kernel K shown, with stride 1 and padding 1, what is the output value S(3,4) at row 3, column 4 (0-indexed)? Use S(i,j) = Σ_m Σ_n I[i+m−1, j+n−1]·K[m,n] with zero padding where needed.",
      "code": null,
      "diagram": "cnn26",
      "options": [
        {
          "text": "-6",
          "correct": true,
          "why": {
            "en": "The 9-term aligned sum is -6: -3×2 + 3×1 + 0·K[0,2] (pad) + 2×-1 + 1×2 + 0·K[1,2] (pad) + -2×1 + 1×-1 + 0·K[2,2] (pad).",
            "zh": "逐项对齐相乘再求和得 -6：-3×2 + 3×1 + 0·K[0,2] (pad) + 2×-1 + 1×2 + 0·K[1,2] (pad) + -2×1 + 1×-1 + 0·K[2,2] (pad)。"
          }
        },
        {
          "text": "1",
          "correct": false,
          "why": {
            "en": "This value comes from using padded windows or a mis-aligned input patch — check which 3×3 window is centred at this output position.",
            "zh": "该结果来自错误地加了填充或窗口错位——请核对以该输出位置为中心的 3×3 窗口。"
          }
        },
        {
          "text": "-8",
          "correct": false,
          "why": {
            "en": "Check every one of the 9 products and the zero-padded boundary (padded cells contribute 0·K, not the kernel value).",
            "zh": "请检查全部 9 个乘积及零填充边界（填充格贡献 0·K，而不是核的值）。"
          }
        },
        {
          "text": "-3",
          "correct": false,
          "why": {
            "en": "A small sign or arithmetic slip: recompute each product K[m,n]·I[r−1+m,c−1+n] carefully, keeping minus signs.",
            "zh": "存在符号或计算误差：逐项重算 I[r−1+m,c−1+n]·K[m,n]，注意保留负号。"
          }
        }
      ],
      "steps": {
        "en": [
          "Output position (row 3, column 4) uses the 3×3 input patch centred at I[3,4], aligned with K (cross-correlation sum as defined on the paper).",
          "S(3,4) = -3×2 + 3×1 + 0·K[0,2] (pad) + 2×-1 + 1×2 + 0·K[1,2] (pad) + -2×1 + 1×-1 + 0·K[2,2] (pad) = -6.",
          "Mode: padding 1; zero padding = 1 pixel around the input."
        ],
        "zh": [
          "输出位置（第 3 行、第 4 列）取以 I[3,4] 为中心的 3×3 输入窗口，与核 K 逐元素相乘后求和（按试卷给出的互相关公式）。",
          "S(3,4) = -3×2 + 3×1 + 0·K[0,2] (pad) + 2×-1 + 1×2 + 0·K[1,2] (pad) + -2×1 + 1×-1 + 0·K[2,2] (pad) = -6。",
          "设置：padding 1；输入四周零填充 = 1 像素。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "pad",
      "level": "challenge"
    },
    {
      "id": "cnn26-nopad-00",
      "source": "2025/26 Final · Q5(b)",
      "topic": "CNN & Convolution",
      "origin": "past",
      "stem": "In the 2025/26 Final convolution, using input I and kernel K shown, with stride 1 and no padding, what is the output value S(0,0) at row 0, column 0 (0-indexed)? Use S(i,j) = Σ_{m,n=0..2} I[i+m, j+n]·K[m,n] (0-indexed, no padding).",
      "code": null,
      "diagram": "cnn26",
      "options": [
        {
          "text": "8",
          "correct": true,
          "why": {
            "en": "The 9-term aligned sum is 8: -1×2 + 0×1 + 3×0 + 1×-1 + 1×2 + 2×3 + 3×1 + 2×-1 + 1×2.",
            "zh": "逐项对齐相乘再求和得 8：-1×2 + 0×1 + 3×0 + 1×-1 + 1×2 + 2×3 + 3×1 + 2×-1 + 1×2。"
          }
        },
        {
          "text": "-1",
          "correct": false,
          "why": {
            "en": "This value comes from centring a 3×3 window on I[r,c] (i.e. padding 1) instead of taking the no-padding top-left patch starting at I[r,c].",
            "zh": "该结果来自把 3×3 窗口以 I[r,c] 为中心（相当于加 1 圈填充），而本题无填充时窗口左上角就是 I[r,c]。"
          }
        },
        {
          "text": "6",
          "correct": false,
          "why": {
            "en": "Check all 9 products of the patch I[r..r+2, c..c+2] with K; there are no padded zero terms when padding = 0.",
            "zh": "请核对 I[r..r+2, c..c+2] 与 K 的全部 9 个乘积；padding=0 时没有补零项。"
          }
        },
        {
          "text": "10",
          "correct": false,
          "why": {
            "en": "A small sign or arithmetic slip: recompute each product I[r+m,c+n]·K[m,n] carefully, keeping minus signs.",
            "zh": "存在符号或计算误差：逐项重算 I[r+m,c+n]·K[m,n]，注意保留负号。"
          }
        }
      ],
      "steps": {
        "en": [
          "Output position (row 0, column 0) uses the 3×3 input patch with top-left corner I[0,0], aligned with K (cross-correlation sum as defined on the paper).",
          "S(0,0) = -1×2 + 0×1 + 3×0 + 1×-1 + 1×2 + 2×3 + 3×1 + 2×-1 + 1×2 = 8.",
          "Mode: no padding; zero padding = 0 pixel around the input."
        ],
        "zh": [
          "输出位置（第 0 行、第 0 列）取左上角为 I[0,0] 的 3×3 输入窗口，与核 K 逐元素相乘后求和（按试卷给出的互相关公式）。",
          "S(0,0) = -1×2 + 0×1 + 3×0 + 1×-1 + 1×2 + 2×3 + 3×1 + 2×-1 + 1×2 = 8。",
          "设置：no padding；输入四周零填充 = 0 像素。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "nopad",
      "level": "challenge"
    },
    {
      "id": "cnn26-nopad-11",
      "source": "2025/26 Final · Q5(b)",
      "topic": "CNN & Convolution",
      "origin": "past",
      "stem": "In the 2025/26 Final convolution, using input I and kernel K shown, with stride 1 and no padding, what is the output value S(1,1) at row 1, column 1 (0-indexed)? Use S(i,j) = Σ_{m,n=0..2} I[i+m, j+n]·K[m,n] (0-indexed, no padding).",
      "code": null,
      "diagram": "cnn26",
      "options": [
        {
          "text": "-3",
          "correct": true,
          "why": {
            "en": "The 9-term aligned sum is -3: 1×2 + 2×1 + 1×0 + 2×-1 + 1×2 + -3×3 + -3×1 + -1×-1 + 2×2.",
            "zh": "逐项对齐相乘再求和得 -3：1×2 + 2×1 + 1×0 + 2×-1 + 1×2 + -3×3 + -3×1 + -1×-1 + 2×2。"
          }
        },
        {
          "text": "8",
          "correct": false,
          "why": {
            "en": "This value comes from centring a 3×3 window on I[r,c] (i.e. padding 1) instead of taking the no-padding top-left patch starting at I[r,c].",
            "zh": "该结果来自把 3×3 窗口以 I[r,c] 为中心（相当于加 1 圈填充），而本题无填充时窗口左上角就是 I[r,c]。"
          }
        },
        {
          "text": "-5",
          "correct": false,
          "why": {
            "en": "Check all 9 products of the patch I[r..r+2, c..c+2] with K; there are no padded zero terms when padding = 0.",
            "zh": "请核对 I[r..r+2, c..c+2] 与 K 的全部 9 个乘积；padding=0 时没有补零项。"
          }
        },
        {
          "text": "0",
          "correct": false,
          "why": {
            "en": "A small sign or arithmetic slip: recompute each product I[r+m,c+n]·K[m,n] carefully, keeping minus signs.",
            "zh": "存在符号或计算误差：逐项重算 I[r+m,c+n]·K[m,n]，注意保留负号。"
          }
        }
      ],
      "steps": {
        "en": [
          "Output position (row 1, column 1) uses the 3×3 input patch with top-left corner I[1,1], aligned with K (cross-correlation sum as defined on the paper).",
          "S(1,1) = 1×2 + 2×1 + 1×0 + 2×-1 + 1×2 + -3×3 + -3×1 + -1×-1 + 2×2 = -3.",
          "Mode: no padding; zero padding = 0 pixel around the input."
        ],
        "zh": [
          "输出位置（第 1 行、第 1 列）取左上角为 I[1,1] 的 3×3 输入窗口，与核 K 逐元素相乘后求和（按试卷给出的互相关公式）。",
          "S(1,1) = 1×2 + 2×1 + 1×0 + 2×-1 + 1×2 + -3×3 + -3×1 + -1×-1 + 2×2 = -3。",
          "设置：no padding；输入四周零填充 = 0 像素。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "nopad",
      "level": "challenge"
    },
    {
      "id": "cnn26-nopad-22",
      "source": "2025/26 Final · Q5(b)",
      "topic": "CNN & Convolution",
      "origin": "past",
      "stem": "In the 2025/26 Final convolution, using input I and kernel K shown, with stride 1 and no padding, what is the output value S(2,2) at row 2, column 2 (0-indexed)? Use S(i,j) = Σ_{m,n=0..2} I[i+m, j+n]·K[m,n] (0-indexed, no padding).",
      "code": null,
      "diagram": "cnn26",
      "options": [
        {
          "text": "13",
          "correct": true,
          "why": {
            "en": "The 9-term aligned sum is 13: 1×2 + -3×1 + 3×0 + -1×-1 + 2×2 + 1×3 + 2×1 + -2×-1 + 1×2.",
            "zh": "逐项对齐相乘再求和得 13：1×2 + -3×1 + 3×0 + -1×-1 + 2×2 + 1×3 + 2×1 + -2×-1 + 1×2。"
          }
        },
        {
          "text": "-3",
          "correct": false,
          "why": {
            "en": "This value comes from centring a 3×3 window on I[r,c] (i.e. padding 1) instead of taking the no-padding top-left patch starting at I[r,c].",
            "zh": "该结果来自把 3×3 窗口以 I[r,c] 为中心（相当于加 1 圈填充），而本题无填充时窗口左上角就是 I[r,c]。"
          }
        },
        {
          "text": "9",
          "correct": false,
          "why": {
            "en": "Check all 9 products of the patch I[r..r+2, c..c+2] with K; there are no padded zero terms when padding = 0.",
            "zh": "请核对 I[r..r+2, c..c+2] 与 K 的全部 9 个乘积；padding=0 时没有补零项。"
          }
        },
        {
          "text": "15",
          "correct": false,
          "why": {
            "en": "A small sign or arithmetic slip: recompute each product I[r+m,c+n]·K[m,n] carefully, keeping minus signs.",
            "zh": "存在符号或计算误差：逐项重算 I[r+m,c+n]·K[m,n]，注意保留负号。"
          }
        }
      ],
      "steps": {
        "en": [
          "Output position (row 2, column 2) uses the 3×3 input patch with top-left corner I[2,2], aligned with K (cross-correlation sum as defined on the paper).",
          "S(2,2) = 1×2 + -3×1 + 3×0 + -1×-1 + 2×2 + 1×3 + 2×1 + -2×-1 + 1×2 = 13.",
          "Mode: no padding; zero padding = 0 pixel around the input."
        ],
        "zh": [
          "输出位置（第 2 行、第 2 列）取左上角为 I[2,2] 的 3×3 输入窗口，与核 K 逐元素相乘后求和（按试卷给出的互相关公式）。",
          "S(2,2) = 1×2 + -3×1 + 3×0 + -1×-1 + 2×2 + 1×3 + 2×1 + -2×-1 + 1×2 = 13。",
          "设置：no padding；输入四周零填充 = 0 像素。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "nopad",
      "level": "challenge"
    },
    {
      "id": "cnnr-dim-nopad",
      "source": "2025/26 Resit · Q6",
      "topic": "CNN & Convolution",
      "origin": "past",
      "stem": "For the 2025/26 Resit convolution (5×5 input I, 3×3 kernel K, stride 1, NO padding), what are the output dimensions?",
      "code": null,
      "diagram": "cnnr",
      "options": [
        {
          "text": "3 × 3",
          "correct": true,
          "why": {
            "en": "(5 − 3)/1 + 1 = 3 → 3×3, reduced by k − 1 = 2 in both dimensions.",
            "zh": "(5 − 3)/1 + 1 = 3 → 3×3，两个维度各缩小 k−1=2。"
          }
        },
        {
          "text": "5 × 5",
          "correct": false,
          "why": {
            "en": "5×5 would require 1 pixel of zero padding, which the paper explicitly excludes.",
            "zh": "5×5 需要 1 像素零填充，而题目明确不填充。"
          }
        },
        {
          "text": "4 × 4",
          "correct": false,
          "why": {
            "en": "4×4 does not follow from (n−k)+1.",
            "zh": "4×4 不符合 (n−k)+1。"
          }
        },
        {
          "text": "2 × 2",
          "correct": false,
          "why": {
            "en": "2×2 would need a 4×4 kernel.",
            "zh": "2×2 需要 4×4 的核。"
          }
        }
      ],
      "steps": {
        "en": [
          "Output = (5 − 3 + 2×0)/1 + 1 = 3 in each dimension → 3×3."
        ],
        "zh": [
          "每维输出 = (5−3)/1+1 = 3 → 3×3。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "dim",
      "level": "exam"
    },
    {
      "id": "cnnr-nopad-00",
      "source": "2025/26 Resit · Q6",
      "topic": "CNN & Convolution",
      "origin": "past",
      "stem": "In the 2025/26 Resit convolution, using input I and kernel K shown, with stride 1 and no padding, what is the output value S(0,0) at row 0, column 0 (0-indexed)? Use S(i,j) = Σ_{m,n=0..2} I[i+m, j+n]·K[m,n] (0-indexed, no padding).",
      "code": null,
      "diagram": "cnnr",
      "options": [
        {
          "text": "16",
          "correct": true,
          "why": {
            "en": "The 9-term aligned sum is 16: 1×1 + 2×0 + 3×1 + 1×-1 + 1×1 + 2×3 + 2×1 + 2×2 + 1×0.",
            "zh": "逐项对齐相乘再求和得 16：1×1 + 2×0 + 3×1 + 1×-1 + 1×1 + 2×3 + 2×1 + 2×2 + 1×0。"
          }
        },
        {
          "text": "9",
          "correct": false,
          "why": {
            "en": "This value comes from centring a 3×3 window on I[r,c] (i.e. padding 1) instead of taking the no-padding top-left patch starting at I[r,c].",
            "zh": "该结果来自把 3×3 窗口以 I[r,c] 为中心（相当于加 1 圈填充），而本题无填充时窗口左上角就是 I[r,c]。"
          }
        },
        {
          "text": "15",
          "correct": false,
          "why": {
            "en": "Check all 9 products of the patch I[r..r+2, c..c+2] with K; there are no padded zero terms when padding = 0.",
            "zh": "请核对 I[r..r+2, c..c+2] 与 K 的全部 9 个乘积；padding=0 时没有补零项。"
          }
        },
        {
          "text": "18",
          "correct": false,
          "why": {
            "en": "A small sign or arithmetic slip: recompute each product I[r+m,c+n]·K[m,n] carefully, keeping minus signs.",
            "zh": "存在符号或计算误差：逐项重算 I[r+m,c+n]·K[m,n]，注意保留负号。"
          }
        }
      ],
      "steps": {
        "en": [
          "Output position (row 0, column 0) uses the 3×3 input patch with top-left corner I[0,0], aligned with K (cross-correlation sum as defined on the paper).",
          "S(0,0) = 1×1 + 2×0 + 3×1 + 1×-1 + 1×1 + 2×3 + 2×1 + 2×2 + 1×0 = 16.",
          "Mode: no padding; zero padding = 0 pixel around the input."
        ],
        "zh": [
          "输出位置（第 0 行、第 0 列）取左上角为 I[0,0] 的 3×3 输入窗口，与核 K 逐元素相乘后求和（按试卷给出的互相关公式）。",
          "S(0,0) = 1×1 + 2×0 + 3×1 + 1×-1 + 1×1 + 2×3 + 2×1 + 2×2 + 1×0 = 16。",
          "设置：no padding；输入四周零填充 = 0 像素。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "nopad",
      "level": "challenge"
    },
    {
      "id": "cnnr-nopad-01",
      "source": "2025/26 Resit · Q6",
      "topic": "CNN & Convolution",
      "origin": "past",
      "stem": "In the 2025/26 Resit convolution, using input I and kernel K shown, with stride 1 and no padding, what is the output value S(0,1) at row 0, column 1 (0-indexed)? Use S(i,j) = Σ_{m,n=0..2} I[i+m, j+n]·K[m,n] (0-indexed, no padding).",
      "code": null,
      "diagram": "cnnr",
      "options": [
        {
          "text": "10",
          "correct": true,
          "why": {
            "en": "The 9-term aligned sum is 10: 2×1 + 3×0 + 0×1 + 1×-1 + 2×1 + 1×3 + 2×1 + 1×2 + -2×0.",
            "zh": "逐项对齐相乘再求和得 10：2×1 + 3×0 + 0×1 + 1×-1 + 2×1 + 1×3 + 2×1 + 1×2 + -2×0。"
          }
        },
        {
          "text": "13",
          "correct": false,
          "why": {
            "en": "This value comes from centring a 3×3 window on I[r,c] (i.e. padding 1) instead of taking the no-padding top-left patch starting at I[r,c].",
            "zh": "该结果来自把 3×3 窗口以 I[r,c] 为中心（相当于加 1 圈填充），而本题无填充时窗口左上角就是 I[r,c]。"
          }
        },
        {
          "text": "8",
          "correct": false,
          "why": {
            "en": "Check all 9 products of the patch I[r..r+2, c..c+2] with K; there are no padded zero terms when padding = 0.",
            "zh": "请核对 I[r..r+2, c..c+2] 与 K 的全部 9 个乘积；padding=0 时没有补零项。"
          }
        },
        {
          "text": "12",
          "correct": false,
          "why": {
            "en": "A small sign or arithmetic slip: recompute each product I[r+m,c+n]·K[m,n] carefully, keeping minus signs.",
            "zh": "存在符号或计算误差：逐项重算 I[r+m,c+n]·K[m,n]，注意保留负号。"
          }
        }
      ],
      "steps": {
        "en": [
          "Output position (row 0, column 1) uses the 3×3 input patch with top-left corner I[0,1], aligned with K (cross-correlation sum as defined on the paper).",
          "S(0,1) = 2×1 + 3×0 + 0×1 + 1×-1 + 2×1 + 1×3 + 2×1 + 1×2 + -2×0 = 10.",
          "Mode: no padding; zero padding = 0 pixel around the input."
        ],
        "zh": [
          "输出位置（第 0 行、第 1 列）取左上角为 I[0,1] 的 3×3 输入窗口，与核 K 逐元素相乘后求和（按试卷给出的互相关公式）。",
          "S(0,1) = 2×1 + 3×0 + 0×1 + 1×-1 + 2×1 + 1×3 + 2×1 + 1×2 + -2×0 = 10。",
          "设置：no padding；输入四周零填充 = 0 像素。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "nopad",
      "level": "challenge"
    },
    {
      "id": "cnnr-nopad-10",
      "source": "2025/26 Resit · Q6",
      "topic": "CNN & Convolution",
      "origin": "past",
      "stem": "In the 2025/26 Resit convolution, using input I and kernel K shown, with stride 1 and no padding, what is the output value S(1,0) at row 1, column 0 (0-indexed)? Use S(i,j) = Σ_{m,n=0..2} I[i+m, j+n]·K[m,n] (0-indexed, no padding).",
      "code": null,
      "diagram": "cnnr",
      "options": [
        {
          "text": "7",
          "correct": true,
          "why": {
            "en": "The 9-term aligned sum is 7: 1×1 + 1×0 + 2×1 + 2×-1 + 2×1 + 1×3 + 3×1 + -1×2 + 1×0.",
            "zh": "逐项对齐相乘再求和得 7：1×1 + 1×0 + 2×1 + 2×-1 + 2×1 + 1×3 + 3×1 + -1×2 + 1×0。"
          }
        },
        {
          "text": "10",
          "correct": false,
          "why": {
            "en": "This value comes from centring a 3×3 window on I[r,c] (i.e. padding 1) instead of taking the no-padding top-left patch starting at I[r,c].",
            "zh": "该结果来自把 3×3 窗口以 I[r,c] 为中心（相当于加 1 圈填充），而本题无填充时窗口左上角就是 I[r,c]。"
          }
        },
        {
          "text": "5",
          "correct": false,
          "why": {
            "en": "Check all 9 products of the patch I[r..r+2, c..c+2] with K; there are no padded zero terms when padding = 0.",
            "zh": "请核对 I[r..r+2, c..c+2] 与 K 的全部 9 个乘积；padding=0 时没有补零项。"
          }
        },
        {
          "text": "9",
          "correct": false,
          "why": {
            "en": "A small sign or arithmetic slip: recompute each product I[r+m,c+n]·K[m,n] carefully, keeping minus signs.",
            "zh": "存在符号或计算误差：逐项重算 I[r+m,c+n]·K[m,n]，注意保留负号。"
          }
        }
      ],
      "steps": {
        "en": [
          "Output position (row 1, column 0) uses the 3×3 input patch with top-left corner I[1,0], aligned with K (cross-correlation sum as defined on the paper).",
          "S(1,0) = 1×1 + 1×0 + 2×1 + 2×-1 + 2×1 + 1×3 + 3×1 + -1×2 + 1×0 = 7.",
          "Mode: no padding; zero padding = 0 pixel around the input."
        ],
        "zh": [
          "输出位置（第 1 行、第 0 列）取左上角为 I[1,0] 的 3×3 输入窗口，与核 K 逐元素相乘后求和（按试卷给出的互相关公式）。",
          "S(1,0) = 1×1 + 1×0 + 2×1 + 2×-1 + 2×1 + 1×3 + 3×1 + -1×2 + 1×0 = 7。",
          "设置：no padding；输入四周零填充 = 0 像素。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "nopad",
      "level": "challenge"
    },
    {
      "id": "cnnr-nopad-11",
      "source": "2025/26 Resit · Q6",
      "topic": "CNN & Convolution",
      "origin": "past",
      "stem": "In the 2025/26 Resit convolution, using input I and kernel K shown, with stride 1 and no padding, what is the output value S(1,1) at row 1, column 1 (0-indexed)? Use S(i,j) = Σ_{m,n=0..2} I[i+m, j+n]·K[m,n] (0-indexed, no padding).",
      "code": null,
      "diagram": "cnnr",
      "options": [
        {
          "text": "-4",
          "correct": true,
          "why": {
            "en": "The 9-term aligned sum is -4: 1×1 + 2×0 + 1×1 + 2×-1 + 1×1 + -2×3 + -1×1 + 1×2 + 1×0.",
            "zh": "逐项对齐相乘再求和得 -4：1×1 + 2×0 + 1×1 + 2×-1 + 1×1 + -2×3 + -1×1 + 1×2 + 1×0。"
          }
        },
        {
          "text": "16",
          "correct": false,
          "why": {
            "en": "This value comes from centring a 3×3 window on I[r,c] (i.e. padding 1) instead of taking the no-padding top-left patch starting at I[r,c].",
            "zh": "该结果来自把 3×3 窗口以 I[r,c] 为中心（相当于加 1 圈填充），而本题无填充时窗口左上角就是 I[r,c]。"
          }
        },
        {
          "text": "-5",
          "correct": false,
          "why": {
            "en": "Check all 9 products of the patch I[r..r+2, c..c+2] with K; there are no padded zero terms when padding = 0.",
            "zh": "请核对 I[r..r+2, c..c+2] 与 K 的全部 9 个乘积；padding=0 时没有补零项。"
          }
        },
        {
          "text": "-6",
          "correct": false,
          "why": {
            "en": "A small sign or arithmetic slip: recompute each product I[r+m,c+n]·K[m,n] carefully, keeping minus signs.",
            "zh": "存在符号或计算误差：逐项重算 I[r+m,c+n]·K[m,n]，注意保留负号。"
          }
        }
      ],
      "steps": {
        "en": [
          "Output position (row 1, column 1) uses the 3×3 input patch with top-left corner I[1,1], aligned with K (cross-correlation sum as defined on the paper).",
          "S(1,1) = 1×1 + 2×0 + 1×1 + 2×-1 + 1×1 + -2×3 + -1×1 + 1×2 + 1×0 = -4.",
          "Mode: no padding; zero padding = 0 pixel around the input."
        ],
        "zh": [
          "输出位置（第 1 行、第 1 列）取左上角为 I[1,1] 的 3×3 输入窗口，与核 K 逐元素相乘后求和（按试卷给出的互相关公式）。",
          "S(1,1) = 1×1 + 2×0 + 1×1 + 2×-1 + 1×1 + -2×3 + -1×1 + 1×2 + 1×0 = -4。",
          "设置：no padding；输入四周零填充 = 0 像素。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "nopad",
      "level": "challenge"
    },
    {
      "id": "cnnr-nopad-22",
      "source": "2025/26 Resit · Q6",
      "topic": "CNN & Convolution",
      "origin": "past",
      "stem": "In the 2025/26 Resit convolution, using input I and kernel K shown, with stride 1 and no padding, what is the output value S(2,2) at row 2, column 2 (0-indexed)? Use S(i,j) = Σ_{m,n=0..2} I[i+m, j+n]·K[m,n] (0-indexed, no padding).",
      "code": null,
      "diagram": "cnnr",
      "options": [
        {
          "text": "10",
          "correct": true,
          "why": {
            "en": "The 9-term aligned sum is 10: 1×1 + -2×0 + 1×1 + 1×-1 + 1×1 + 1×3 + 1×1 + 2×2 + 0×0.",
            "zh": "逐项对齐相乘再求和得 10：1×1 + -2×0 + 1×1 + 1×-1 + 1×1 + 1×3 + 1×1 + 2×2 + 0×0。"
          }
        },
        {
          "text": "-4",
          "correct": false,
          "why": {
            "en": "This value comes from centring a 3×3 window on I[r,c] (i.e. padding 1) instead of taking the no-padding top-left patch starting at I[r,c].",
            "zh": "该结果来自把 3×3 窗口以 I[r,c] 为中心（相当于加 1 圈填充），而本题无填充时窗口左上角就是 I[r,c]。"
          }
        },
        {
          "text": "9",
          "correct": false,
          "why": {
            "en": "Check all 9 products of the patch I[r..r+2, c..c+2] with K; there are no padded zero terms when padding = 0.",
            "zh": "请核对 I[r..r+2, c..c+2] 与 K 的全部 9 个乘积；padding=0 时没有补零项。"
          }
        },
        {
          "text": "12",
          "correct": false,
          "why": {
            "en": "A small sign or arithmetic slip: recompute each product I[r+m,c+n]·K[m,n] carefully, keeping minus signs.",
            "zh": "存在符号或计算误差：逐项重算 I[r+m,c+n]·K[m,n]，注意保留负号。"
          }
        }
      ],
      "steps": {
        "en": [
          "Output position (row 2, column 2) uses the 3×3 input patch with top-left corner I[2,2], aligned with K (cross-correlation sum as defined on the paper).",
          "S(2,2) = 1×1 + -2×0 + 1×1 + 1×-1 + 1×1 + 1×3 + 1×1 + 2×2 + 0×0 = 10.",
          "Mode: no padding; zero padding = 0 pixel around the input."
        ],
        "zh": [
          "输出位置（第 2 行、第 2 列）取左上角为 I[2,2] 的 3×3 输入窗口，与核 K 逐元素相乘后求和（按试卷给出的互相关公式）。",
          "S(2,2) = 1×1 + -2×0 + 1×1 + 1×-1 + 1×1 + 1×3 + 1×1 + 2×2 + 0×0 = 10。",
          "设置：no padding；输入四周零填充 = 0 像素。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "nopad",
      "level": "challenge"
    },
    {
      "id": "ext-cnn-formula",
      "source": "Extended",
      "topic": "CNN & Convolution",
      "origin": "extended",
      "stem": "For an n×n input, k×k kernel, padding p and stride s (with no dilation), what is the output size per dimension?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "⌊(n + 2p − k)/s⌋ + 1",
          "correct": true,
          "why": {
            "en": "Padding enlarges the effective input to n + 2p; the k-sized window then slides in steps of s, yielding ⌊(n + 2p − k)/s⌋ + 1 positions.",
            "zh": "填充后有效输入为 n+2p；大小为 k 的窗口以步长 s 滑动，位置数为 ⌊(n+2p−k)/s⌋+1。"
          }
        },
        {
          "text": "⌊(n − 2p − k)/s⌋ + 1",
          "correct": false,
          "why": {
            "en": "Subtracting 2p reverses the effect of padding (padding increases, not decreases, the input).",
            "zh": "减去 2p 把填充的作用弄反了（填充会增大有效输入）。"
          }
        },
        {
          "text": "n + 2p − k + s",
          "correct": false,
          "why": {
            "en": "Adding s and omitting the division by s does not give the number of sliding positions.",
            "zh": "加 s 且没有除以 s，不是滑动窗口的位置数。"
          }
        },
        {
          "text": "⌊(n + k)/s⌋ − 2p",
          "correct": false,
          "why": {
            "en": "The kernel size and padding signs are wrong. Correct basis: Example from the papers: n=5, k=3, s=1, p=1 → (5+2−3)/1+1 = 5; p=0 → 3.",
            "zh": "核与填充的符号都错。正确依据：以试卷为例：n=5, k=3, s=1, p=1 → 5；p=0 → 3。"
          }
        }
      ],
      "steps": {
        "en": [
          "Example from the papers: n=5, k=3, s=1, p=1 → (5+2−3)/1+1 = 5; p=0 → 3."
        ],
        "zh": [
          "以试卷为例：n=5, k=3, s=1, p=1 → 5；p=0 → 3。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "dim",
      "level": "foundation"
    },
    {
      "id": "ext-cnn-padding-purpose",
      "source": "Extended",
      "topic": "CNN & Convolution",
      "origin": "extended",
      "stem": "Why do the exam questions add a 1-pixel border of zeros around the input?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "To keep the output the same spatial size as the input and allow the kernel to also cover border pixels.",
          "correct": true,
          "why": {
            "en": "Zero padding lets the 3×3 window fit at corner/edge positions while preserving n×n output dimensions; zeros contribute nothing to the dot product.",
            "zh": "零填充使 3×3 窗口也能对齐边角像素，同时保持输出为 n×n；0 对点积没有贡献。"
          }
        },
        {
          "text": "To increase the number of learnable kernel parameters.",
          "correct": false,
          "why": {
            "en": "Padding changes the input, not the kernel's parameter count. Correct basis: With p = (k−1)/2 = 1 for k = 3 and s = 1, output size equals input size (same convolution).",
            "zh": "填充改变的是输入，不会增加卷积核的参数量。正确依据：k=3、s=1 时取 p=(k−1)/2=1，即可实现 same convolution（输出与输入同尺寸）。"
          }
        },
        {
          "text": "To make all input values positive before multiplying.",
          "correct": false,
          "why": {
            "en": "Zeros are neutral additive elements; they do not turn negatives positive.",
            "zh": "0 是加法的单位元，不会把负值变正。"
          }
        },
        {
          "text": "To reduce the kernel from 3×3 to 2×2.",
          "correct": false,
          "why": {
            "en": "The kernel stays 3×3.",
            "zh": "卷积核仍是 3×3。"
          }
        }
      ],
      "steps": {
        "en": [
          "With p = (k−1)/2 = 1 for k = 3 and s = 1, output size equals input size (same convolution)."
        ],
        "zh": [
          "k=3、s=1 时取 p=(k−1)/2=1，即可实现 same convolution（输出与输入同尺寸）。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "pad",
      "level": "foundation"
    },
    {
      "id": "ext-cnn-window-size",
      "source": "Extended",
      "topic": "CNN & Convolution",
      "origin": "extended",
      "stem": "In the exam formula S(i,j) = Σ_m Σ_n I[i+m, j+n]·K(m,n) with m,n ∈ {−1,0,1}, how many input values multiply the kernel per output cell?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "9 — one for each of the 3×3 kernel positions.",
          "correct": true,
          "why": {
            "en": "A 3×3 kernel (m,n ∈ {−1,0,1}) performs a 9-term element-wise product and sum for each output position.",
            "zh": "3×3 卷积核（m,n ∈ {−1,0,1}）对每个输出位置做 9 项逐元素相乘再求和。"
          }
        },
        {
          "text": "25 — the entire 5×5 input.",
          "correct": false,
          "why": {
            "en": "Only the 3×3 window is used, not the whole 5×5 input.",
            "zh": "只用 3×3 窗口，不是整个 5×5 输入。"
          }
        },
        {
          "text": "3 — one per kernel row.",
          "correct": false,
          "why": {
            "en": "Each of the 3 rows contributes 3 products, so 9 in total.",
            "zh": "3 行各贡献 3 项，共 9 项。"
          }
        },
        {
          "text": "6 — only non-padded cells.",
          "correct": false,
          "why": {
            "en": "The number of terms is always 9; padded cells simply contribute 0.",
            "zh": "项数恒为 9；填充格只是贡献 0。"
          }
        }
      ],
      "steps": {
        "en": [
          "3×3 = 9 kernel weights; each output cell = sum of 9 products (plus optional bias)."
        ],
        "zh": [
          "3×3 = 9 个核权重；每个输出格 = 9 个乘积之和（可选加偏置）。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "kernel",
      "level": "foundation"
    },
    {
      "id": "ext-cnn-pad-zero-term",
      "source": "Extended",
      "topic": "CNN & Convolution",
      "origin": "extended",
      "stem": "When a 3×3 window falls partly outside the input with zero padding, what value does an out-of-bounds input cell contribute to the sum?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "0 (so its product 0·K[m,n] = 0, regardless of the kernel weight).",
          "correct": true,
          "why": {
            "en": "Zero padding defines out-of-bounds input entries as 0; hence their product with any kernel entry is 0.",
            "zh": "零填充把越界输入定义为 0，因此它与任何核权重的乘积都为 0。"
          }
        },
        {
          "text": "The nearest input pixel's value.",
          "correct": false,
          "why": {
            "en": "That is border replication / clamping padding, not zero padding. Correct basis: Using S(i,j) = Σ_{m,n=0..2} I'[i+m−1, j+n−1]·K[m,n] with p=1, the window for S(0,0) has 5 padded cells contributing 0; only the four in-bounds products I[0,0]·K[1,1], I[0,1]·K[1,2], I[1,0]·K[2,1] and I[1,1]·K[2,2] survive.",
            "zh": "那是边界复制/夹取填充，不是零填充。正确依据：按本题约定 S(i,j) = Σ_{m,n=0..2} I'[i+m−1, j+n−1]·K[m,n]，p=1 时 S(0,0) 的窗口有 5 个填充格贡献 0，只有 I[0,0]·K[1,1]、I[0,1]·K[1,2]、I[1,0]·K[2,1]、I[1,1]·K[2,2] 这 4 项非零。"
          }
        },
        {
          "text": "1 (so the kernel weight is added).",
          "correct": false,
          "why": {
            "en": "That would be constant-one padding.",
            "zh": "那是常数 1 填充。"
          }
        },
        {
          "text": "The average of the input matrix.",
          "correct": false,
          "why": {
            "en": "No averaging is involved. Correct basis: Using S(i,j) = Σ_{m,n=0..2} I'[i+m−1, j+n−1]·K[m,n] with p=1, the window for S(0,0) has 5 padded cells contributing 0; only the four in-bounds products I[0,0]·K[1,1], I[0,1]·K[1,2], I[1,0]·K[2,1] and I[1,1]·K[2,2] survive.",
            "zh": "不涉及求平均。正确依据：按本题约定 S(i,j) = Σ_{m,n=0..2} I'[i+m−1, j+n−1]·K[m,n]，p=1 时 S(0,0) 的窗口有 5 个填充格贡献 0，只有 I[0,0]·K[1,1]、I[0,1]·K[1,2]、I[1,0]·K[2,1]、I[1,1]·K[2,2] 这 4 项非零。"
          }
        }
      ],
      "steps": {
        "en": [
          "Using S(i,j) = Σ_{m,n=0..2} I'[i+m−1, j+n−1]·K[m,n] with p=1, the window for S(0,0) has 5 padded cells contributing 0; only the four in-bounds products I[0,0]·K[1,1], I[0,1]·K[1,2], I[1,0]·K[2,1] and I[1,1]·K[2,2] survive."
        ],
        "zh": [
          "按本题约定 S(i,j) = Σ_{m,n=0..2} I'[i+m−1, j+n−1]·K[m,n]，p=1 时 S(0,0) 的窗口有 5 个填充格贡献 0，只有 I[0,0]·K[1,1]、I[0,1]·K[1,2]、I[1,0]·K[2,1]、I[1,1]·K[2,2] 这 4 项非零。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "pad",
      "level": "foundation"
    },
    {
      "id": "ext-cnn-stride-effect",
      "source": "Extended",
      "topic": "CNN & Convolution",
      "origin": "extended",
      "stem": "Keeping n = 5, k = 3 and p = 1, what happens to the output size if stride is increased from 1 to 2?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "It shrinks from 5×5 to 3×3: ⌊(5+2−3)/2⌋ + 1 = 3.",
          "correct": true,
          "why": {
            "en": "Larger stride skips positions: (5 + 2 − 3)/2 + 1 = 2 + 1 = 3 → 3×3.",
            "zh": "步长增大使窗口跳过部分位置：(5+2−3)/2+1 = 3 → 3×3。"
          }
        },
        {
          "text": "It stays 5×5 because padding is unchanged.",
          "correct": false,
          "why": {
            "en": "Stride also affects output size, not only padding. Correct basis: s = 1 → 4/1 + 1 = 5; s = 2 → 4/2 + 1 = 3.",
            "zh": "步长同样影响输出尺寸，并非只有填充决定。正确依据：s=1 → 4/1+1=5；s=2 → 4/2+1=3。"
          }
        },
        {
          "text": "It grows to 6×6.",
          "correct": false,
          "why": {
            "en": "Increasing stride never enlarges the output. Correct basis: s = 1 → 4/1 + 1 = 5; s = 2 → 4/2 + 1 = 3.",
            "zh": "增大步长不会让输出变大。正确依据：s=1 → 4/1+1=5；s=2 → 4/2+1=3。"
          }
        },
        {
          "text": "It becomes 2×2.",
          "correct": false,
          "why": {
            "en": "2×2 would need ⌊4/2⌋+1 = 3, not 2.",
            "zh": "⌊4/2⌋+1 = 3，不是 2。"
          }
        }
      ],
      "steps": {
        "en": [
          "s = 1 → 4/1 + 1 = 5; s = 2 → 4/2 + 1 = 3."
        ],
        "zh": [
          "s=1 → 4/1+1=5；s=2 → 4/2+1=3。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "stride",
      "level": "foundation"
    },
    {
      "id": "ext-cnn-correlation-vs-conv",
      "source": "Extended",
      "topic": "CNN & Convolution",
      "origin": "extended",
      "stem": "The papers define S(i,j) = Σ_m Σ_n I[i+m, j+n]·K[m,n] (with m,n centred at 0). Strictly speaking, is this mathematical convolution or cross-correlation?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "Cross-correlation — true convolution would flip the kernel (use K[−m, −n]).",
          "correct": true,
          "why": {
            "en": "In signal processing, convolution flips one operand; deep learning libraries usually skip the flip and actually compute cross-correlation, as these exam formulas do.",
            "zh": "信号处理中真正的卷积需要翻转核；深度学习框架通常不翻转，实际计算的是互相关，本试卷公式即如此。"
          }
        },
        {
          "text": "True convolution, because the kernel is always flipped in deep learning.",
          "correct": false,
          "why": {
            "en": "The formula shows no flip of K, so it is not strict convolution. Correct basis: ML terminology commonly calls cross-correlation 'convolution'.",
            "zh": "公式未对 K 翻转，因此不是严格卷积。正确依据：机器学习中习惯把互相关统称为「卷积」。"
          }
        },
        {
          "text": "Neither — it is a dot product with no spatial meaning.",
          "correct": false,
          "why": {
            "en": "It is precisely a spatially localised dot product (cross-correlation) that extracts features.",
            "zh": "它正是带空间局部性的点积（互相关），用于提取特征。"
          }
        },
        {
          "text": "True convolution, because a 3×3 kernel is symmetric.",
          "correct": false,
          "why": {
            "en": "The K in these exams is not symmetric (e.g. [[1,0,1],[-1,1,2],[1,2,1]]), so the distinction matters.",
            "zh": "试卷中的 K 并不对称，翻转与否确实有区别。"
          }
        }
      ],
      "steps": {
        "en": [
          "Convolution: (I * K)(i,j) = Σ I[i−m, j−n]K[m,n]; cross-correlation uses I[i+m, j+n]K[m,n].",
          "ML terminology commonly calls cross-correlation 'convolution'."
        ],
        "zh": [
          "严格卷积：Σ I[i−m,j−n]K[m,n]；互相关：Σ I[i+m,j+n]K[m,n]。",
          "机器学习中习惯把互相关统称为「卷积」。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "other",
      "level": "foundation"
    },
    {
      "id": "ext-cnn-easy-cell",
      "source": "Extended",
      "topic": "CNN & Convolution",
      "origin": "extended",
      "stem": "A tiny 3×3 input I = [[1,0,2],[3,1,0],[0,2,1]] and kernel K = [[1,0],[0,−1]] are convolved with stride 1 and no padding. What is S(0,0)? (All S(i,j) coordinates are 0-indexed.)",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "0",
          "correct": true,
          "why": {
            "en": "The top-left 2×2 patch is [[1,0],[3,1]]; S(0,0) = 1×1 + 0×0 + 3×0 + 1×(−1) = 1 − 1 = 0.",
            "zh": "左上角 2×2 窗口为 [[1,0],[3,1]]；S(0,0)=1×1+0×0+3×0+1×(−1)=1−1=0。"
          }
        },
        {
          "text": "1",
          "correct": false,
          "why": {
            "en": "1 is just I[0,0]·K[0,0], forgetting the −1 term.",
            "zh": "1 只算了 I[0,0]·K[0,0]，漏掉 −1 项。"
          }
        },
        {
          "text": "−1",
          "correct": false,
          "why": {
            "en": "−1 is the last term alone, missing I[0,0]·K[0,0]=1.",
            "zh": "−1 只算了最后一项，漏掉 I[0,0]·K[0,0]=1。"
          }
        },
        {
          "text": "3",
          "correct": false,
          "why": {
            "en": "3 is the input value I[1,0], not a dot product.",
            "zh": "3 是输入值 I[1,0]，不是点积结果。"
          }
        }
      ],
      "steps": {
        "en": [
          "2×2 kernel on 3×3 input with s=1,p=0 gives 2×2 output.",
          "S(0,0) = 1·1 + 0·0 + 3·0 + 1·(−1) = 0."
        ],
        "zh": [
          "3×3 输入配 2×2 核、s=1、无填充，输出为 2×2。",
          "S(0,0)=1·1+0·0+3·0+1·(−1)=0。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "pad",
      "level": "foundation"
    },
    {
      "id": "ext-cnn-easy-cell2",
      "source": "Extended",
      "topic": "CNN & Convolution",
      "origin": "extended",
      "stem": "Using the same I = [[1,0,2],[3,1,0],[0,2,1]] and K = [[1,0],[0,−1]] (stride 1, no padding), what is S(1,1)? (All S(i,j) coordinates are 0-indexed.)",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "0",
          "correct": true,
          "why": {
            "en": "The 2×2 patch at (1,1) is [[1,0],[2,1]]; S(1,1) = 1×1 + 0×0 + 2×0 + 1×(−1) = 1 − 1 = 0.",
            "zh": "（1,1）处的 2×2 窗口为 [[1,0],[2,1]]；S(1,1) = 1×1 + 0×0 + 2×0 + 1×(−1) = 1 − 1 = 0。"
          }
        },
        {
          "text": "1",
          "correct": false,
          "why": {
            "en": "1 keeps only I[1,1]·K[0,0] and drops the −1 term.",
            "zh": "1 只保留 I[1,1]·K[0,0]，漏掉 −1 项。"
          }
        },
        {
          "text": "−1",
          "correct": false,
          "why": {
            "en": "−1 keeps only the negative term and drops I[1,1]·K[0,0] = +1.",
            "zh": "−1 只保留负项，漏掉 I[1,1]·K[0,0] = +1。"
          }
        },
        {
          "text": "−3",
          "correct": false,
          "why": {
            "en": "−3 confuses the patch with I[1,0] = 3 and a sign error.",
            "zh": "−3 误把 I[1,0]=3 带入且符号出错。"
          }
        }
      ],
      "steps": {
        "en": [
          "Patch at (1,1): rows 1–2, cols 1–2 = [[1,0],[2,1]].",
          "S(1,1) = 1·1 + 0·0 + 2·0 + 1·(−1) = 0."
        ],
        "zh": [
          "(1,1) 处的 2×2 窗口为 [[1,0],[2,1]]。",
          "S(1,1) = 1·1 + 0·0 + 2·0 + 1·(−1) = 0。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "pad",
      "level": "foundation"
    },
    {
      "id": "ext-cnn-full-out-size",
      "source": "Extended",
      "topic": "CNN & Convolution",
      "origin": "extended",
      "stem": "How many output values in total does a 5×5 input with a 3×3 kernel and stride 1, padding 1 produce?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "25",
          "correct": true,
          "why": {
            "en": "5×5 output = 25 values (one per spatial position), for a single kernel/channel.",
            "zh": "输出为 5×5，共 25 个值（单通道、单卷积核）。"
          }
        },
        {
          "text": "9",
          "correct": false,
          "why": {
            "en": "9 is the size of the no-padding 3×3 output.",
            "zh": "9 是无填充 3×3 输出的元素总数。"
          }
        },
        {
          "text": "16",
          "correct": false,
          "why": {
            "en": "16 = 4×4 does not match this configuration.",
            "zh": "16 = 4×4 与该配置不符。"
          }
        },
        {
          "text": "5",
          "correct": false,
          "why": {
            "en": "5 is the side length, not the total number of outputs.",
            "zh": "5 只是边长，不是输出总数。"
          }
        }
      ],
      "steps": {
        "en": [
          "Output = 5×5 = 25 values; no-padding would be 3×3 = 9 values."
        ],
        "zh": [
          "有填充输出 5×5=25 个值；无填充为 3×3=9 个值。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "pad",
      "level": "foundation"
    },
    {
      "id": "ext-cnn-multiply-count",
      "source": "Extended",
      "topic": "CNN & Convolution",
      "origin": "extended",
      "stem": "For a 5×5 input and 3×3 kernel with stride 1 and no padding, how many kernel-weight multiplications are performed in total (ignoring bias)?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "81",
          "correct": true,
          "why": {
            "en": "There are 3×3 = 9 output positions, each requiring 3×3 = 9 multiplications → 9 × 9 = 81.",
            "zh": "输出为 3×3 共 9 个位置，每位置需 3×3=9 次乘法 → 共 81 次。"
          }
        },
        {
          "text": "25",
          "correct": false,
          "why": {
            "en": "25 is the number of input pixels.",
            "zh": "25 是输入像素数。"
          }
        },
        {
          "text": "45",
          "correct": false,
          "why": {
            "en": "45 = 5×9 confuses input side length with output positions.",
            "zh": "45 = 5×9 把输入边长当成输出位置数。"
          }
        },
        {
          "text": "225",
          "correct": false,
          "why": {
            "en": "225 = 25×9 would correspond to 25 output positions (i.e. with padding 1).",
            "zh": "225 = 25×9 对应有填充时的 25 个输出位置。"
          }
        }
      ],
      "steps": {
        "en": [
          "No padding: 9 output cells × 9 weights = 81 multiplications (with padding 1: 25 × 9 = 225)."
        ],
        "zh": [
          "无填充：9 个输出格 × 9 个权重 = 81 次乘法（有填充：25×9=225）。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "pad",
      "level": "foundation"
    },
    {
      "id": "ext-cnn-pad-vs-nopad",
      "source": "Extended",
      "topic": "CNN & Convolution",
      "origin": "extended",
      "stem": "Using the padded-convolution convention S(i,j) = Σ_{m,n=0..2} I'[i+m−1, j+n−1]·K[m,n] with one pixel of zero padding, which input element multiplies the centre kernel weight K[1,1] at output S(0,0) in the 2024/25 problem? (All S(i,j) coordinates are 0-indexed.)",
      "code": null,
      "diagram": "cnn24",
      "options": [
        {
          "text": "I[0,0] · K[1,1]",
          "correct": true,
          "why": {
            "en": "With p = 1, I'[1,1] = I[0,0] sits at the centre of the 3×3 window for S(0,0), so it pairs with K[1,1] = 1. The four non-zero terms are I[0,0]·K[1,1] + I[0,1]·K[1,2] + I[1,0]·K[2,1] + I[1,1]·K[2,2] = 8.",
            "zh": "有填充时，S(0,0) 的 3×3 窗口中心是 I'[1,1] = I[0,0]，与核中心 K[1,1]=1 相乘；4 个非零项为 I[0,0]·K[1,1] + I[0,1]·K[1,2] + I[1,0]·K[2,1] + I[1,1]·K[2,2] = 8。"
          }
        },
        {
          "text": "I[0,0] · K[0,0]",
          "correct": false,
          "why": {
            "en": "K[0,0] pairs with I'[0,0], which is a padded zero (0·K[0,0]).",
            "zh": "K[0,0] 与 I'[0,0]（填充 0）相乘，即 0·K[0,0]。"
          }
        },
        {
          "text": "I[2,2] · K[1,1]",
          "correct": false,
          "why": {
            "en": "I[2,2] is not inside the 3×3 window I'[0..2,0..2] used for S(0,0).",
            "zh": "I[2,2] 不在 S(0,0) 所用的窗口 I'[0..2,0..2] 内。"
          }
        },
        {
          "text": "I[0,0] · K[2,2]",
          "correct": false,
          "why": {
            "en": "K[2,2] pairs with I'[2,2] = I[1,1] at S(0,0), not with I[0,0].",
            "zh": "S(0,0) 中 K[2,2] 对齐的是 I'[2,2] = I[1,1]，不是 I[0,0]。"
          }
        }
      ],
      "steps": {
        "en": [
          "Padded input: I'[r,c] = 0 outside 1..5, otherwise I[r−1,c−1]. For S(0,0) the window is I'[0..2,0..2], whose centre I'[1,1] = I[0,0] pairs with K[1,1]."
        ],
        "zh": [
          "填充矩阵 I'[r,c] 在 1..5 外为 0，其余等于 I[r−1,c−1]；S(0,0) 的窗口为 I'[0..2,0..2]，中心 I'[1,1] = I[0,0] 与 K[1,1] 对齐。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "nopad",
      "level": "foundation"
    },
    {
      "id": "ext2-g-dfs-neighbor-order",
      "source": "Extended",
      "topic": "Graph Search",
      "origin": "extended",
      "stem": "A graph has adj(S) = [C, A, B]. In DFS following the listed order, which neighbour of S is explored first?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "C",
          "correct": true,
          "why": {
            "en": "DFS following a given adjacency-list order takes the first listed neighbour (C), even if it is not alphabetically smallest.",
            "zh": "按给定邻接表顺序做 DFS 时取列表首项 C，即使它不是字母序最小的。"
          }
        },
        {
          "text": "A",
          "correct": false,
          "why": {
            "en": "A is alphabetically smaller, but the list order takes priority here. Correct basis: DFS following a given adjacency-list order takes the first listed neighbour (C), even if it is not alphabetically smallest.",
            "zh": "A 的字母序更小，但本题按邻接表顺序而非字母序。正确依据：按给定邻接表顺序做 DFS 时取列表首项 C，即使它不是字母序最小的。"
          }
        },
        {
          "text": "B",
          "correct": false,
          "why": {
            "en": "B is last in the list. Correct basis: DFS following a given adjacency-list order takes the first listed neighbour (C), even if it is not alphabetically smallest.",
            "zh": "B 在列表最后。正确依据：按给定邻接表顺序做 DFS 时取列表首项 C，即使它不是字母序最小的。"
          }
        },
        {
          "text": "The alphabetically smallest, A",
          "correct": false,
          "why": {
            "en": "Alphabetical tie-breaking applies only when the exam specifies it, not to a list-order traversal.",
            "zh": "字母序平局规则只在题目明确规定时使用。"
          }
        }
      ],
      "steps": {
        "en": [
          "DFS following a given adjacency-list order takes the first listed neighbour (C), even if it is not alphabetically smallest."
        ],
        "zh": [
          "按给定邻接表顺序做 DFS 时取列表首项 C，即使它不是字母序最小的。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "dfs",
      "level": "exam"
    },
    {
      "id": "ext2-g-bfs-neighbor-order",
      "source": "Extended",
      "topic": "Graph Search",
      "origin": "extended",
      "stem": "A graph has adj(S) = [C, A, B]. In BFS following the listed order, which neighbour of S is visited immediately after S?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "C",
          "correct": true,
          "why": {
            "en": "BFS enqueues S's neighbours in the given order, so C (first in adj(S)) is dequeued and visited first after S.",
            "zh": "BFS 按给定顺序把 S 的邻居入队，因此 adj(S) 首项 C 在 S 之后第一个出队访问。"
          }
        },
        {
          "text": "A",
          "correct": false,
          "why": {
            "en": "A is second in the list. Correct basis: BFS enqueues S's neighbours in the given order, so C (first in adj(S)) is dequeued and visited first after S.",
            "zh": "A 排第二。正确依据：BFS 按给定顺序把 S 的邻居入队，因此 adj(S) 首项 C 在 S 之后第一个出队访问。"
          }
        },
        {
          "text": "B",
          "correct": false,
          "why": {
            "en": "B is third in the list. Correct basis: BFS enqueues S's neighbours in the given order, so C (first in adj(S)) is dequeued and visited first after S.",
            "zh": "B 排第三。正确依据：BFS 按给定顺序把 S 的邻居入队，因此 adj(S) 首项 C 在 S 之后第一个出队访问。"
          }
        },
        {
          "text": "The goal node",
          "correct": false,
          "why": {
            "en": "The goal may be deeper; BFS visits all depth-1 nodes first.",
            "zh": "目标可能在更深层，BFS 先访问深度 1 的节点。"
          }
        }
      ],
      "steps": {
        "en": [
          "BFS enqueues S's neighbours in the given order, so C (first in adj(S)) is dequeued and visited first after S."
        ],
        "zh": [
          "BFS 按给定顺序把 S 的邻居入队，因此 adj(S) 首项 C 在 S 之后第一个出队访问。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "bfs",
      "level": "exam"
    },
    {
      "id": "ext2-g-uniform-cost",
      "source": "Extended",
      "topic": "Graph Search",
      "origin": "extended",
      "stem": "Which search algorithm expands the frontier node with the smallest accumulated path cost g(n), ignoring any heuristic?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "Uniform-cost search (Dijkstra)",
          "correct": true,
          "why": {
            "en": "Uniform-cost / Dijkstra orders solely by g(n); with non-negative edge costs it is cost-optimal.",
            "zh": "一致代价搜索（Dijkstra）只按 g(n) 排序；边权非负时保证代价最优。"
          }
        },
        {
          "text": "Greedy best-first search",
          "correct": false,
          "why": {
            "en": "Greedy orders by h(n) alone, ignoring accumulated cost g. Correct basis: Priority = g(n) ⇒ Dijkstra / uniform-cost search = A* with h ≡ 0.",
            "zh": "贪婪只按 h(n) 排序，忽略累计代价 g。正确依据：优先级 = g(n) ⇒ Dijkstra / 一致代价搜索 = h≡0 的 A*。"
          }
        },
        {
          "text": "Depth-first search",
          "correct": false,
          "why": {
            "en": "DFS orders by recency/depth, not by g. Correct basis: Priority = g(n) ⇒ Dijkstra / uniform-cost search = A* with h ≡ 0.",
            "zh": "DFS 按最近/深度排序，不按 g。正确依据：优先级 = g(n) ⇒ Dijkstra / 一致代价搜索 = h≡0 的 A*。"
          }
        },
        {
          "text": "Breadth-first search",
          "correct": false,
          "why": {
            "en": "BFS orders by number of edges (depth), which differs from g when edge costs vary.",
            "zh": "BFS 按边数（深度）排序；边权不等时与按 g 排序不同。"
          }
        }
      ],
      "steps": {
        "en": [
          "Priority = g(n) ⇒ Dijkstra / uniform-cost search = A* with h ≡ 0."
        ],
        "zh": [
          "优先级 = g(n) ⇒ Dijkstra / 一致代价搜索 = h≡0 的 A*。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "heuristic",
      "level": "exam"
    },
    {
      "id": "ext2-g-astar-optimal",
      "source": "Extended",
      "topic": "Graph Search",
      "origin": "extended",
      "stem": "For A* graph search to guarantee an optimal (minimum-cost) solution, the heuristic h must be:",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "Admissible (never overestimate the true remaining cost); with graph search, consistent is the usual sufficient condition.",
          "correct": true,
          "why": {
            "en": "Admissibility (h ≤ h*) prevents A* from pruning the optimal path; consistency (triangle inequality) additionally ensures each node is first expanded along an optimal path in graph search.",
            "zh": "可采纳性（h ≤ h*）保证不会剪掉最优路径；一致性（三角不等式）保证图搜索中每个节点首次展开即走最优路径。"
          }
        },
        {
          "text": "As large as possible to reach the goal fastest.",
          "correct": false,
          "why": {
            "en": "An overestimating (inadmissible) heuristic can make A* return a suboptimal path quickly.",
            "zh": "高估（不可采纳）可能让 A* 快速返回非最优路径。"
          }
        },
        {
          "text": "Exactly equal to the edge cost of every step.",
          "correct": false,
          "why": {
            "en": "h need not equal step costs; it estimates the total remaining cost. Correct basis: Admissible: h(n) ≤ h*(n). Consistent: h(n) ≤ c(n,n') + h(n'). Consistency ⇒ admissibility when h(goal)=0.",
            "zh": "h 估计的是剩余总代价，不必等于单步边权。正确依据：可采纳：h(n) ≤ h*(n)；一致：h(n) ≤ c(n,n')+h(n')。h(goal)=0 时一致性 ⇒ 可采纳。"
          }
        },
        {
          "text": "Negative for at least one node.",
          "correct": false,
          "why": {
            "en": "Negative heuristics are not required and break typical non-negativity assumptions.",
            "zh": "不需要负启发值，且通常假设代价非负。"
          }
        }
      ],
      "steps": {
        "en": [
          "Admissible: h(n) ≤ h*(n). Consistent: h(n) ≤ c(n,n') + h(n'). Consistency ⇒ admissibility when h(goal)=0."
        ],
        "zh": [
          "可采纳：h(n) ≤ h*(n)；一致：h(n) ≤ c(n,n')+h(n')。h(goal)=0 时一致性 ⇒ 可采纳。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "astar",
      "level": "exam"
    },
    {
      "id": "ext2-g-greedy-bad-h",
      "source": "Extended",
      "topic": "Graph Search",
      "origin": "extended",
      "stem": "Why can greedy best-first search fail to find the cheapest path even when a good heuristic is available?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "It ignores accumulated path cost g, so a low-h node reached by an expensive route can be expanded first and lock in a costly path.",
          "correct": true,
          "why": {
            "en": "Greedy ranks by h alone; once a low-h branch is followed, the high g already spent is never reconsidered.",
            "zh": "贪婪只按 h 排序；一旦沿低 h 分支走下去，已花费的高 g 不会回头重算。"
          }
        },
        {
          "text": "Because it never uses any heuristic at all.",
          "correct": false,
          "why": {
            "en": "Greedy is defined by using h. Correct basis: Priority = h(n), no g(n) term ⇒ no recovery from an expensive prefix.",
            "zh": "贪婪正是以使用 h 为定义。正确依据：优先级只有 h(n)，没有 g(n) ⇒ 昂贵的已走前缀无法被纠正。"
          }
        },
        {
          "text": "Because it always expands the deepest node first.",
          "correct": false,
          "why": {
            "en": "That is DFS, not greedy. Correct basis: Priority = h(n), no g(n) term ⇒ no recovery from an expensive prefix.",
            "zh": "那是 DFS，不是贪婪。正确依据：优先级只有 h(n)，没有 g(n) ⇒ 昂贵的已走前缀无法被纠正。"
          }
        },
        {
          "text": "Because it refuses to expand the goal node.",
          "correct": false,
          "why": {
            "en": "Greedy terminates when the goal is expanded. Correct basis: Priority = h(n), no g(n) term ⇒ no recovery from an expensive prefix.",
            "zh": "贪婪在展开目标节点时终止。正确依据：优先级只有 h(n)，没有 g(n) ⇒ 昂贵的已走前缀无法被纠正。"
          }
        }
      ],
      "steps": {
        "en": [
          "Priority = h(n), no g(n) term ⇒ no recovery from an expensive prefix."
        ],
        "zh": [
          "优先级只有 h(n)，没有 g(n) ⇒ 昂贵的已走前缀无法被纠正。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "greedy",
      "level": "exam"
    },
    {
      "id": "ext2-g-dfs-path-not-optimal",
      "source": "Extended",
      "topic": "Graph Search",
      "origin": "extended",
      "stem": "On a weighted graph, what kind of guarantee does graph-search DFS give about the path it returns?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "It returns the first path found under its exploration order; it is not guaranteed to be the cheapest path.",
          "correct": true,
          "why": {
            "en": "DFS commits to the first branch that reaches the goal; neither cost nor edge count is optimised.",
            "zh": "DFS 沿首个到达目标的分支返回路径，既不保证代价最小，也不保证边数最少。"
          }
        },
        {
          "text": "It always returns the minimum-cost path.",
          "correct": false,
          "why": {
            "en": "Cost-optimality needs A*/Dijkstra with appropriate conditions. Correct basis: DFS: complete on finite graphs with a visited set, but neither cost-optimal nor shortest in edges.",
            "zh": "代价最优需要 A*/Dijkstra 及相应条件。正确依据：DFS：有限图 + 已访问集下完备，但既不保证代价最优，也不保证边数最少。"
          }
        },
        {
          "text": "It always returns the path with the fewest edges.",
          "correct": false,
          "why": {
            "en": "Fewest edges is BFS's guarantee (unit costs). Correct basis: DFS: complete on finite graphs with a visited set, but neither cost-optimal nor shortest in edges.",
            "zh": "边数最少是 BFS 的保证（单位边权）。正确依据：DFS：有限图 + 已访问集下完备，但既不保证代价最优，也不保证边数最少。"
          }
        },
        {
          "text": "It returns every possible path to the goal.",
          "correct": false,
          "why": {
            "en": "Graph search stops at the first goal expansion. Correct basis: DFS: complete on finite graphs with a visited set, but neither cost-optimal nor shortest in edges.",
            "zh": "图搜索在首次展开目标时停止。正确依据：DFS：有限图 + 已访问集下完备，但既不保证代价最优，也不保证边数最少。"
          }
        }
      ],
      "steps": {
        "en": [
          "DFS: complete on finite graphs with a visited set, but neither cost-optimal nor shortest in edges."
        ],
        "zh": [
          "DFS：有限图 + 已访问集下完备，但既不保证代价最优，也不保证边数最少。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "dfs",
      "level": "exam"
    },
    {
      "id": "ext2-g-fvalue-simple",
      "source": "Extended",
      "topic": "Graph Search",
      "origin": "extended",
      "stem": "A node n has g(n) = 4 and h(n) = 3. Another node m has g(m) = 5 and h(m) = 1. Under A* (smallest f first, no tie), which is expanded first?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "m, because f(m) = 6 < f(n) = 7.",
          "correct": true,
          "why": {
            "en": "f(n) = g(n) + h(n) = 4 + 3 = 7 and f(m) = 5 + 1 = 6; A* expands the smallest f, so m first.",
            "zh": "正确计算：f(n)=4+3=7，f(m)=5+1=6，因此 f 较小的 m 先展开。"
          }
        },
        {
          "text": "n, because g(n) is smaller.",
          "correct": false,
          "why": {
            "en": "g(n)=4 < g(m)=5, but A* uses f = g + h, not g alone.",
            "zh": "虽然 g(n)=4 < g(m)=5，但 A* 按 f=g+h 而非 g 排序。"
          }
        },
        {
          "text": "Both are expanded simultaneously.",
          "correct": false,
          "why": {
            "en": "A* expands one frontier node at a time. Correct basis: f(n) = 4+3 = 7; f(m) = 5+1 = 6 → expand m first.",
            "zh": "A* 每次只展开一个节点。正确依据：f(n)=7，f(m)=6 → 先展开 m。"
          }
        },
        {
          "text": "Neither — A* ignores f.",
          "correct": false,
          "why": {
            "en": "A* is defined by ordering on f(n). Correct basis: f(n) = 4+3 = 7; f(m) = 5+1 = 6 → expand m first.",
            "zh": "A* 正是按 f(n) 排序。正确依据：f(n)=7，f(m)=6 → 先展开 m。"
          }
        }
      ],
      "steps": {
        "en": [
          "f(n) = 4+3 = 7; f(m) = 5+1 = 6 → expand m first."
        ],
        "zh": [
          "f(n)=7，f(m)=6 → 先展开 m。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "astar",
      "level": "exam"
    },
    {
      "id": "ext2-g-visited-cycle",
      "source": "Extended",
      "topic": "Graph Search",
      "origin": "extended",
      "stem": "A directed graph has edges S→A, A→S and S→G. With a visited set, DFS starting at S will:",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "Terminate after expanding S, A and G, never expanding S twice.",
          "correct": true,
          "why": {
            "en": "The visited set marks S as expanded before exploring A, so the back-edge A→S is ignored and the search continues to G.",
            "zh": "已访问集在探索 A 之前就把 S 标记为已展开，因此回边 A→S 被忽略，随后继续到达 G。"
          }
        },
        {
          "text": "Loop S→A→S→A forever.",
          "correct": false,
          "why": {
            "en": "A visited set prevents infinite cycles on finite graphs. Correct basis: Graph search = tree search + closed set; each state expanded at most once ⇒ terminates on finite graphs.",
            "zh": "已访问集避免有限图上的死循环。正确依据：图搜索 = 树搜索 + 已访问集；每状态最多展开一次 ⇒ 有限图必然终止。"
          }
        },
        {
          "text": "Skip A entirely because of the cycle.",
          "correct": false,
          "why": {
            "en": "A is reached from S first (or per list order) and expanded once. Correct basis: Graph search = tree search + closed set; each state expanded at most once ⇒ terminates on finite graphs.",
            "zh": "A 是 S 的后继，会被展开一次。正确依据：图搜索 = 树搜索 + 已访问集；每状态最多展开一次 ⇒ 有限图必然终止。"
          }
        },
        {
          "text": "Fail to reach G.",
          "correct": false,
          "why": {
            "en": "G is a successor of S, so it is reached. Correct basis: Graph search = tree search + closed set; each state expanded at most once ⇒ terminates on finite graphs.",
            "zh": "G 是 S 的后继，会被访问到。正确依据：图搜索 = 树搜索 + 已访问集；每状态最多展开一次 ⇒ 有限图必然终止。"
          }
        }
      ],
      "steps": {
        "en": [
          "Graph search = tree search + closed set; each state expanded at most once ⇒ terminates on finite graphs."
        ],
        "zh": [
          "图搜索 = 树搜索 + 已访问集；每状态最多展开一次 ⇒ 有限图必然终止。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "dfs",
      "level": "exam"
    },
    {
      "id": "ext2-bn-root",
      "source": "Extended",
      "topic": "Bayesian Networks",
      "origin": "extended",
      "stem": "In a Bayesian network, a node with no incoming arcs is called a:",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "Root node, and its factor is a prior probability P(X).",
          "correct": true,
          "why": {
            "en": "No incoming arcs ⇒ no parents ⇒ P(X | Parents(X)) = P(X), a prior factor.",
            "zh": "无入边 ⇒ 无父母 ⇒ P(X|Parents(X)) = P(X)，即先验因子。"
          }
        },
        {
          "text": "Leaf node, and its factor must be conditional on all other variables.",
          "correct": false,
          "why": {
            "en": "A leaf has no outgoing arcs, which is different from no incoming arcs. Correct basis: Factor for a root: P(X), which sums to 1 over the values of X.",
            "zh": "叶子是指无出边，与无入边不同。正确依据：根节点的因子为先验 P(X)，在其取值上和为 1。"
          }
        },
        {
          "text": "Cycle node.",
          "correct": false,
          "why": {
            "en": "BNs cannot contain cycles. Correct basis: Factor for a root: P(X), which sums to 1 over the values of X.",
            "zh": "BN 不允许有环。正确依据：根节点的因子为先验 P(X)，在其取值上和为 1。"
          }
        },
        {
          "text": "Collider node by definition.",
          "correct": false,
          "why": {
            "en": "A collider needs at least two incoming arcs into the same node. Correct basis: Factor for a root: P(X), which sums to 1 over the values of X.",
            "zh": "对撞（collider）需要至少两条入边汇入同一节点。正确依据：根节点的因子为先验 P(X)，在其取值上和为 1。"
          }
        }
      ],
      "steps": {
        "en": [
          "Factor for a root: P(X), which sums to 1 over the values of X."
        ],
        "zh": [
          "根节点的因子为先验 P(X)，在其取值上和为 1。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "arc",
      "level": "exam"
    },
    {
      "id": "ext2-bn-child-factor",
      "source": "Extended",
      "topic": "Bayesian Networks",
      "origin": "extended",
      "stem": "If node D has parents A and B in a Bayesian network, which factor appears in the joint distribution?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "P(D | A, B)",
          "correct": true,
          "why": {
            "en": "Every node contributes one conditional factor given its own parents: P(D | Parents(D)) = P(D | A, B).",
            "zh": "每个节点贡献一个以自身父母为条件的因子：P(D | Parents(D)) = P(D | A, B)。"
          }
        },
        {
          "text": "P(A, B | D)",
          "correct": false,
          "why": {
            "en": "That reverses the edge direction (it would imply D→A, D→B). Correct basis: Joint = Π_X P(X | Parents(X)); parents(D)={A,B} ⇒ P(D|A,B).",
            "zh": "这颠倒了边方向（意味着 D→A、D→B）。正确依据：联合分布 = Π_X P(X|Parents(X))；parents(D)={A,B} ⇒ P(D|A,B)。"
          }
        },
        {
          "text": "P(D)",
          "correct": false,
          "why": {
            "en": "P(D) ignores the parents A and B. Correct basis: Joint = Π_X P(X | Parents(X)); parents(D)={A,B} ⇒ P(D|A,B).",
            "zh": "P(D) 忽略了父母 A、B。正确依据：联合分布 = Π_X P(X|Parents(X))；parents(D)={A,B} ⇒ P(D|A,B)。"
          }
        },
        {
          "text": "P(A | D) P(B | D)",
          "correct": false,
          "why": {
            "en": "That would also reverse the arrows. Correct basis: Joint = Π_X P(X | Parents(X)); parents(D)={A,B} ⇒ P(D|A,B).",
            "zh": "同样把箭头方向弄反了。正确依据：联合分布 = Π_X P(X|Parents(X))；parents(D)={A,B} ⇒ P(D|A,B)。"
          }
        }
      ],
      "steps": {
        "en": [
          "Joint = Π_X P(X | Parents(X)); parents(D)={A,B} ⇒ P(D|A,B)."
        ],
        "zh": [
          "联合分布 = Π_X P(X|Parents(X))；parents(D)={A,B} ⇒ P(D|A,B)。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "factor",
      "level": "exam"
    },
    {
      "id": "ext2-bn-cycle-check",
      "source": "Extended",
      "topic": "Bayesian Networks",
      "origin": "extended",
      "stem": "The factorisation is P(A) P(B | A) P(C | B) P(A | C). Why is it NOT a valid Bayesian network?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "A → B → C → A forms a directed cycle (not a DAG).",
          "correct": true,
          "why": {
            "en": "Reading the factors gives A→B, B→C and C→A, forming a directed cycle; a BN must be acyclic.",
            "zh": "由因子读出 A→B、B→C、C→A，构成有向环；BN 必须无环。"
          }
        },
        {
          "text": "Because A appears first as a prior P(A).",
          "correct": false,
          "why": {
            "en": "A prior root factor is completely normal. Correct basis: Arcs: A→B, B→C, C→A ⇒ cycle ⇒ invalid DAG.",
            "zh": "根节点的先验因子完全合法。正确依据：弧：A→B、B→C、C→A ⇒ 有环 ⇒ 非法 DAG。"
          }
        },
        {
          "text": "Because C has only one parent.",
          "correct": false,
          "why": {
            "en": "Having one parent is fine. Correct basis: Arcs: A→B, B→C, C→A ⇒ cycle ⇒ invalid DAG.",
            "zh": "只有一个父母没有问题。正确依据：弧：A→B、B→C、C→A ⇒ 有环 ⇒ 非法 DAG。"
          }
        },
        {
          "text": "Because there are 4 factors for 3 variables.",
          "correct": false,
          "why": {
            "en": "We can ignore the count — the cycle alone invalidates it (in fact the 4th factor is redundant/conflicting with P(A)).",
            "zh": "关键是有向环，与因子个数无关。"
          }
        }
      ],
      "steps": {
        "en": [
          "Arcs: A→B, B→C, C→A ⇒ cycle ⇒ invalid DAG."
        ],
        "zh": [
          "弧：A→B、B→C、C→A ⇒ 有环 ⇒ 非法 DAG。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "cycle",
      "level": "exam"
    },
    {
      "id": "ext2-bn-cpt-complement",
      "source": "Extended",
      "topic": "Bayesian Networks",
      "origin": "extended",
      "stem": "In the 2025/26 Resit network, P(C | A) = 0.5. What is P(¬C | A)?",
      "code": null,
      "diagram": "bnr",
      "options": [
        {
          "text": "0.5",
          "correct": true,
          "why": {
            "en": "Given the same conditioning event A, P(¬C | A) = 1 − P(C | A) = 1 − 0.5 = 0.5.",
            "zh": "在同一条件 A 下，P(¬C|A) = 1 − P(C|A) = 1 − 0.5 = 0.5。"
          }
        },
        {
          "text": "0.8",
          "correct": false,
          "why": {
            "en": "0.8 = P(C | ¬A), a different conditioning event.",
            "zh": "0.8 = P(C|¬A)，条件不同。"
          }
        },
        {
          "text": "0.2",
          "correct": false,
          "why": {
            "en": "0.2 = P(C | ¬A), not the complement of P(C | A).",
            "zh": "0.2 = P(C|¬A)，不是 P(C|A) 的补。"
          }
        },
        {
          "text": "0.3",
          "correct": false,
          "why": {
            "en": "0.3 = P(B | A), a different variable.",
            "zh": "0.3 = P(B|A)，属于另一个变量。"
          }
        }
      ],
      "steps": {
        "en": [
          "P(C|A) + P(¬C|A) = 1 ⇒ 1 − 0.5 = 0.5."
        ],
        "zh": [
          "P(C|A)+P(¬C|A)=1 ⇒ 0.5。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "cpt",
      "level": "exam"
    },
    {
      "id": "ext2-bn-simple-joint",
      "source": "Extended",
      "topic": "Bayesian Networks",
      "origin": "extended",
      "stem": "In the 2025/26 Resit network, compute P(A, ¬B, ¬C).",
      "code": null,
      "diagram": "bnr",
      "options": [
        {
          "text": "0.07",
          "correct": true,
          "why": {
            "en": "P(A)P(¬B|A)P(¬C|A) = 0.2 × (1−0.3) × (1−0.5) = 0.2 × 0.7 × 0.5 = 0.07.",
            "zh": "正确计算：P(A)P(¬B|A)P(¬C|A) = 0.2 × 0.7 × 0.5 = 0.07。"
          }
        },
        {
          "text": "0.032",
          "correct": false,
          "why": {
            "en": "0.032 is P(¬A,B,C), a different assignment.",
            "zh": "0.032 是 P(¬A,B,C)，另一组赋值。"
          }
        },
        {
          "text": "0.03",
          "correct": false,
          "why": {
            "en": "0.03 is P(A,B,C), a different assignment.",
            "zh": "0.03 是 P(A,B,C)，另一组赋值。"
          }
        },
        {
          "text": "0.112",
          "correct": false,
          "why": {
            "en": "0.112 is a sum of several assignments, not this single joint.",
            "zh": "0.112 是多项之和，不是这一项联合概率。"
          }
        }
      ],
      "steps": {
        "en": [
          "P(A,¬B,¬C) = P(A) · P(¬B|A) · P(¬C|A) = 0.2 × 0.7 × 0.5 = 0.07."
        ],
        "zh": [
          "P(A,¬B,¬C) = 0.2 × 0.7 × 0.5 = 0.07。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "joint",
      "level": "exam"
    },
    {
      "id": "ext2-bn-simple-joint2",
      "source": "Extended",
      "topic": "Bayesian Networks",
      "origin": "extended",
      "stem": "In the 2025/26 Final network, what is P(A, B)? (P(A)=0.2, P(B)=0.6, A and B are roots)",
      "code": null,
      "diagram": "bn26",
      "options": [
        {
          "text": "0.12",
          "correct": true,
          "why": {
            "en": "A and B are independent roots, so P(A,B) = P(A)P(B) = 0.2 × 0.6 = 0.12.",
            "zh": "A、B 是独立根节点，故 P(A,B) = 0.2 × 0.6 = 0.12。"
          }
        },
        {
          "text": "0.8",
          "correct": false,
          "why": {
            "en": "0.8 = P(A)+P(B), not a joint probability.",
            "zh": "0.8 = P(A)+P(B)，不是联合概率。"
          }
        },
        {
          "text": "0.4",
          "correct": false,
          "why": {
            "en": "0.4 is unrelated to 0.2×0.6.",
            "zh": "0.4 与 0.2×0.6 无关。"
          }
        },
        {
          "text": "0.32",
          "correct": false,
          "why": {
            "en": "0.32 = P(¬A,¬B).",
            "zh": "0.32 = P(¬A,¬B)。"
          }
        }
      ],
      "steps": {
        "en": [
          "Independent roots: P(A,B) = 0.2 × 0.6 = 0.12."
        ],
        "zh": [
          "独立根节点：P(A,B) = 0.2×0.6 = 0.12。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "joint",
      "level": "exam"
    },
    {
      "id": "ext2-bn-cond-lookup",
      "source": "Extended",
      "topic": "Bayesian Networks",
      "origin": "extended",
      "stem": "In the 2024/25 network, what is P(D | A, ¬B)?",
      "code": null,
      "diagram": "bn24",
      "options": [
        {
          "text": "0.7",
          "correct": true,
          "why": {
            "en": "From the CPT shown next to D: P(D | A, ¬B) = 0.7.",
            "zh": "D 的 CPT 中直接给出 P(D | A, ¬B) = 0.7。"
          }
        },
        {
          "text": "0.9",
          "correct": false,
          "why": {
            "en": "0.9 is P(D | A, B).",
            "zh": "0.9 是 P(D|A,B)。"
          }
        },
        {
          "text": "0.6",
          "correct": false,
          "why": {
            "en": "0.6 is P(D | ¬A, B).",
            "zh": "0.6 是 P(D|¬A,B)。"
          }
        },
        {
          "text": "0.3",
          "correct": false,
          "why": {
            "en": "0.3 is P(D | ¬A, ¬B).",
            "zh": "0.3 是 P(D|¬A,¬B)。"
          }
        }
      ],
      "steps": {
        "en": [
          "Read the row matching A=true, B=false in the CPT for D."
        ],
        "zh": [
          "在 D 的条件概率表中读取 A 真、B 假对应的那一行。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "other",
      "level": "exam"
    },
    {
      "id": "ext2-bn-cond-lookup2",
      "source": "Extended",
      "topic": "Bayesian Networks",
      "origin": "extended",
      "stem": "In the 2025/26 Final network, what is P(C | ¬A, B)?",
      "code": null,
      "diagram": "bn26",
      "options": [
        {
          "text": "0.4",
          "correct": true,
          "why": {
            "en": "From the CPT for C: P(C | ¬A, B) = 0.4.",
            "zh": "C 的条件概率表中 P(C | ¬A, B) = 0.4。"
          }
        },
        {
          "text": "0.2",
          "correct": false,
          "why": {
            "en": "0.2 is P(C | A, B).",
            "zh": "0.2 是 P(C|A,B)。"
          }
        },
        {
          "text": "0.5",
          "correct": false,
          "why": {
            "en": "0.5 is P(C | A, ¬B) or P(C | ¬A, ¬B).",
            "zh": "0.5 是 P(C|A,¬B) 或 P(C|¬A,¬B)。"
          }
        },
        {
          "text": "0.6",
          "correct": false,
          "why": {
            "en": "0.6 is P(B).",
            "zh": "0.6 是 P(B)。"
          }
        }
      ],
      "steps": {
        "en": [
          "Read the row A=false, B=true in C's CPT."
        ],
        "zh": [
          "在 C 的 CPT 中读取 A 假、B 真那一行。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "final",
      "level": "exam"
    },
    {
      "id": "ext2-bn-marginal",
      "source": "Extended",
      "topic": "Bayesian Networks",
      "origin": "extended",
      "stem": "In the 2024/25 network, what is P(¬C | A)?",
      "code": null,
      "diagram": "bn24",
      "options": [
        {
          "text": "0.3",
          "correct": true,
          "why": {
            "en": "P(C | A) = 0.7, so P(¬C | A) = 1 − 0.7 = 0.3.",
            "zh": "P(C|A)=0.7 ⇒ P(¬C|A)=1−0.7=0.3。"
          }
        },
        {
          "text": "0.7",
          "correct": false,
          "why": {
            "en": "0.7 is P(C | A).",
            "zh": "0.7 是 P(C|A)。"
          }
        },
        {
          "text": "0.2",
          "correct": false,
          "why": {
            "en": "0.2 is P(C | ¬A).",
            "zh": "0.2 是 P(C|¬A)。"
          }
        },
        {
          "text": "0.8",
          "correct": false,
          "why": {
            "en": "0.8 = 1 − 0.2 is P(¬C | ¬A).",
            "zh": "0.8=1−0.2 是 P(¬C|¬A)。"
          }
        }
      ],
      "steps": {
        "en": [
          "Same conditioning set A: complement rule ⇒ 1 − 0.7 = 0.3."
        ],
        "zh": [
          "同一条件 A 下取补：1 − 0.7 = 0.3。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "marginal",
      "level": "exam"
    },
    {
      "id": "ext2-bn-normalise",
      "source": "Extended",
      "topic": "Bayesian Networks",
      "origin": "extended",
      "stem": "Given evidence E, the unnormalised joint weights for A=true and A=false are w(A, E) = P(A)·P(E|A) = 0.03 and w(¬A, E) = P(¬A)·P(E|¬A) = 0.06. What is P(A | E)?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "1/3 ≈ 0.333",
          "correct": true,
          "why": {
            "en": "Normalise by their sum: 0.03 / (0.03 + 0.06) = 0.03/0.09 = 1/3.",
            "zh": "除以两者之和归一化：0.03 / (0.03 + 0.06) = 1/3。"
          }
        },
        {
          "text": "0.5",
          "correct": false,
          "why": {
            "en": "0.5 would ignore the unequal weights (it assumes w(A,E) = w(¬A,E)).",
            "zh": "0.5 忽略了两个权重不相等（相当于假设两者都是 0.045）。"
          }
        },
        {
          "text": "0.03",
          "correct": false,
          "why": {
            "en": "0.03 is the unnormalised joint weight w(A,E) = P(A,E), not yet divided by P(E) = 0.09.",
            "zh": "0.03 只是未归一化的联合权重 w(A,E)=P(A,E)，还没除以 P(E)=0.09。"
          }
        },
        {
          "text": "2/3 ≈ 0.667",
          "correct": false,
          "why": {
            "en": "2/3 ≈ 0.667 = 0.06/0.09 is P(¬A | E), the complement.",
            "zh": "2/3 ≈ 0.667 = 0.06/0.09 是 P(¬A|E)，取反了。"
          }
        }
      ],
      "steps": {
        "en": [
          "The priors are already inside these weights: w(A,E) = P(A)P(E|A) = 0.03 and w(¬A,E) = P(¬A)P(E|¬A) = 0.06, so no separate P(A) or P(¬A) is needed.",
          "P(E) = w(A,E) + w(¬A,E) = 0.03 + 0.06 = 0.09 (the normalising constant).",
          "P(A|E) = w(A,E) / P(E) = 0.03 / 0.09 = 1/3 ≈ 0.333."
        ],
        "zh": [
          "先验已经乘进权重里了：w(A,E)=P(A)P(E|A)=0.03，w(¬A,E)=P(¬A)P(E|¬A)=0.06，因此不需要另外知道 P(A) 或 P(¬A)。",
          "P(E)=w(A,E)+w(¬A,E)=0.03+0.06=0.09（归一化常数）。",
          "P(A|E)=w(A,E)/P(E)=0.03/0.09=1/3≈0.333。"
        ]
      },
      "key": {
        "en": "Unnormalised joint weights already contain P(A)·P(E|A); divide w(A,E) by their sum P(E) — no separate P(A) or P(¬A) is required.",
        "zh": "未归一化联合权重已包含 P(A)·P(E|A)，无需另求 P(A) 或 P(¬A)；用 w(A,E) 除以两者之和 P(E) 即可。"
      },
      "paper": "Extended",
      "stratum": "joint",
      "level": "challenge"
    },
    {
      "id": "ext2-bn-d-sep-chain",
      "source": "Extended",
      "topic": "Bayesian Networks",
      "origin": "extended",
      "stem": "In a chain A → B → C, are A and C independent when B is NOT observed?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "No — information flows along the chain A → B → C, so A and C are dependent.",
          "correct": true,
          "why": {
            "en": "An unobserved non-collider node on a directed path leaves the path open, so A and C are marginally dependent; conditioning on B closes it (A ⫫ C | B).",
            "zh": "链上未被观测的非对撞节点 B 不会阻断通路，因此 A、C 边缘相关；以 B 为条件后通路被阻断（A ⫫ C | B）。"
          }
        },
        {
          "text": "Yes — there is no direct edge A → C.",
          "correct": false,
          "why": {
            "en": "A missing direct edge does not remove indirect dependence. Correct basis: Chain A → B → C: open if B unobserved (dependent); blocked if B observed (A ⫫ C | B).",
            "zh": "没有直接边不代表没有间接依赖。正确依据：链 A → B → C：B 未观测时通路开放（相关）；B 被观测时阻断（A ⫫ C | B）。"
          }
        },
        {
          "text": "Yes — B blocks the path automatically.",
          "correct": false,
          "why": {
            "en": "B blocks the path only when it is observed. Correct basis: Chain A → B → C: open if B unobserved (dependent); blocked if B observed (A ⫫ C | B).",
            "zh": "只有观测到 B 时才会阻断通路。正确依据：链 A → B → C：B 未观测时通路开放（相关）；B 被观测时阻断（A ⫫ C | B）。"
          }
        },
        {
          "text": "Only if P(B) = 0.5.",
          "correct": false,
          "why": {
            "en": "Independence is structural, not determined by P(B)=0.5.",
            "zh": "独立性与 P(B) 是否等于 0.5 无关。"
          }
        }
      ],
      "steps": {
        "en": [
          "Chain A → B → C: open if B unobserved (dependent); blocked if B observed (A ⫫ C | B)."
        ],
        "zh": [
          "链 A → B → C：B 未观测时通路开放（相关）；B 被观测时阻断（A ⫫ C | B）。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "d-sep",
      "level": "exam"
    },
    {
      "id": "ext2-dl-sigmoid-output",
      "source": "Extended",
      "topic": "Deep Learning Fundamentals",
      "origin": "extended",
      "stem": "What is the output range of the sigmoid activation function?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "(0, 1)",
          "correct": true,
          "why": {
            "en": "σ(z) = 1/(1 + e^(−z)) maps any real z strictly into (0, 1), which makes it convenient for probabilities/binary gates.",
            "zh": "σ(z)=1/(1+e^(−z)) 把任意实数映射到 (0,1)，常用于概率输出或二元门控。"
          }
        },
        {
          "text": "(−1, 1)",
          "correct": false,
          "why": {
            "en": "(−1,1) is tanh's range.",
            "zh": "(−1,1) 是 tanh 的值域。"
          }
        },
        {
          "text": "[0, ∞)",
          "correct": false,
          "why": {
            "en": "[0,∞) is ReLU's range.",
            "zh": "[0,∞) 是 ReLU 的值域。"
          }
        },
        {
          "text": "(−∞, ∞)",
          "correct": false,
          "why": {
            "en": "Linear (identity) activation has range (−∞,∞). Correct basis: σ(z) = 1/(1 + e^(−z)) maps any real z strictly into (0, 1), which makes it convenient for probabilities/binary gates.",
            "zh": "恒等（线性）激活的值域才是 (−∞,∞)。正确依据：σ(z)=1/(1+e^(−z)) 把任意实数映射到 (0,1)，常用于概率输出或二元门控。"
          }
        }
      ],
      "steps": {
        "en": [
          "σ(z) = 1/(1 + e^(−z)) maps any real z strictly into (0, 1), which makes it convenient for probabilities/binary gates."
        ],
        "zh": [
          "σ(z)=1/(1+e^(−z)) 把任意实数映射到 (0,1)，常用于概率输出或二元门控。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "sigmoid",
      "level": "exam"
    },
    {
      "id": "ext2-dl-tanh-output",
      "source": "Extended",
      "topic": "Deep Learning Fundamentals",
      "origin": "extended",
      "stem": "What is the output range of tanh?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "(−1, 1)",
          "correct": true,
          "why": {
            "en": "tanh(z) = (eᶻ − e^(−z))/(eᶻ + e^(−z)) maps ℝ into (−1, 1) and is zero-centred (tanh(0)=0).",
            "zh": "tanh(z) 的值域为 (−1,1)，且以 0 为中心（tanh(0)=0）。"
          }
        },
        {
          "text": "(0, 1)",
          "correct": false,
          "why": {
            "en": "(0,1) is sigmoid.",
            "zh": "(0,1) 是 sigmoid。"
          }
        },
        {
          "text": "[0, ∞)",
          "correct": false,
          "why": {
            "en": "[0,∞) is ReLU.",
            "zh": "[0,∞) 是 ReLU。"
          }
        },
        {
          "text": "(0, ∞)",
          "correct": false,
          "why": {
            "en": "tanh can be negative. Correct basis: tanh(z) = (eᶻ − e^(−z))/(eᶻ + e^(−z)) maps ℝ into (−1, 1) and is zero-centred (tanh(0)=0).",
            "zh": "tanh 可以取负值。正确依据：tanh(z) 的值域为 (−1,1)，且以 0 为中心（tanh(0)=0）。"
          }
        }
      ],
      "steps": {
        "en": [
          "tanh(z) = (eᶻ − e^(−z))/(eᶻ + e^(−z)) maps ℝ into (−1, 1) and is zero-centred (tanh(0)=0)."
        ],
        "zh": [
          "tanh(z) 的值域为 (−1,1)，且以 0 为中心（tanh(0)=0）。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "tanh",
      "level": "exam"
    },
    {
      "id": "ext2-dl-relu-output",
      "source": "Extended",
      "topic": "Deep Learning Fundamentals",
      "origin": "extended",
      "stem": "What is the output range of ReLU(z) = max(0, z)?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "[0, ∞)",
          "correct": true,
          "why": {
            "en": "ReLU clamps negative inputs to 0 and leaves positive inputs unchanged, so outputs are non-negative and unbounded above.",
            "zh": "ReLU 把负输入截断为 0、正输入原样输出，因此值域为 [0,∞)。"
          }
        },
        {
          "text": "(0, 1)",
          "correct": false,
          "why": {
            "en": "(0,1) is sigmoid.",
            "zh": "(0,1) 是 sigmoid。"
          }
        },
        {
          "text": "(−1, 1)",
          "correct": false,
          "why": {
            "en": "(−1,1) is tanh.",
            "zh": "(−1,1) 是 tanh。"
          }
        },
        {
          "text": "(−∞, ∞)",
          "correct": false,
          "why": {
            "en": "ReLU never outputs negative values. Correct basis: ReLU clamps negative inputs to 0 and leaves positive inputs unchanged, so outputs are non-negative and unbounded above.",
            "zh": "ReLU 不会输出负值。正确依据：ReLU 把负输入截断为 0、正输入原样输出，因此值域为 [0,∞)。"
          }
        }
      ],
      "steps": {
        "en": [
          "ReLU clamps negative inputs to 0 and leaves positive inputs unchanged, so outputs are non-negative and unbounded above."
        ],
        "zh": [
          "ReLU 把负输入截断为 0、正输入原样输出，因此值域为 [0,∞)。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "relu",
      "level": "exam"
    },
    {
      "id": "ext2-dl-backprop-purpose",
      "source": "Extended",
      "topic": "Deep Learning Fundamentals",
      "origin": "extended",
      "stem": "What is the main purpose of back-propagation in training a neural network?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "To efficiently compute gradients of the loss with respect to all model parameters.",
          "correct": true,
          "why": {
            "en": "Backprop applies the chain rule backwards through the computation graph to obtain ∂L/∂θ for every parameter, which the optimiser then uses.",
            "zh": "反向传播沿计算图反向应用链式法则，高效求出每个参数的 ∂L/∂θ，供优化器更新。"
          }
        },
        {
          "text": "To shuffle the training dataset before each epoch.",
          "correct": false,
          "why": {
            "en": "Shuffling is the DataLoader's job. Correct basis: Backprop applies the chain rule backwards through the computation graph to obtain ∂L/∂θ for every parameter, which the optimiser then uses.",
            "zh": "打乱数据由 DataLoader 完成。正确依据：反向传播沿计算图反向应用链式法则，高效求出每个参数的 ∂L/∂θ，供优化器更新。"
          }
        },
        {
          "text": "To choose the number of layers in the network.",
          "correct": false,
          "why": {
            "en": "Architecture choice is a design decision. Correct basis: Backprop applies the chain rule backwards through the computation graph to obtain ∂L/∂θ for every parameter, which the optimiser then uses.",
            "zh": "层数由设计者决定。正确依据：反向传播沿计算图反向应用链式法则，高效求出每个参数的 ∂L/∂θ，供优化器更新。"
          }
        },
        {
          "text": "To store the model weights on disk.",
          "correct": false,
          "why": {
            "en": "Saving weights is serialisation, not backprop. Correct basis: Backprop applies the chain rule backwards through the computation graph to obtain ∂L/∂θ for every parameter, which the optimiser then uses.",
            "zh": "保存权重是序列化，不是反向传播。正确依据：反向传播沿计算图反向应用链式法则，高效求出每个参数的 ∂L/∂θ，供优化器更新。"
          }
        }
      ],
      "steps": {
        "en": [
          "Backprop applies the chain rule backwards through the computation graph to obtain ∂L/∂θ for every parameter, which the optimiser then uses."
        ],
        "zh": [
          "反向传播沿计算图反向应用链式法则，高效求出每个参数的 ∂L/∂θ，供优化器更新。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "other",
      "level": "exam"
    },
    {
      "id": "ext2-dl-loss-vs-acc",
      "source": "Extended",
      "topic": "Deep Learning Fundamentals",
      "origin": "extended",
      "stem": "During training, why does a differentiable loss function matter for gradient descent?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "Because its gradient tells the optimiser the direction and magnitude in which to change the parameters to reduce the loss.",
          "correct": true,
          "why": {
            "en": "Gradient-based optimisers need ∂L/∂θ; if L is differentiable w.r.t. θ, the chain rule provides that signal.",
            "zh": "基于梯度的优化器需要 ∂L/∂θ；损失对参数可导才能用链式法则给出更新信号。"
          }
        },
        {
          "text": "Because the loss must be an integer.",
          "correct": false,
          "why": {
            "en": "Loss values are real numbers, not integers. Correct basis: Gradient-based optimisers need ∂L/∂θ; if L is differentiable w.r.t. θ, the chain rule provides that signal.",
            "zh": "损失是实数，不要求是整数。正确依据：基于梯度的优化器需要 ∂L/∂θ；损失对参数可导才能用链式法则给出更新信号。"
          }
        },
        {
          "text": "Because a differentiable loss guarantees the model has no local minima.",
          "correct": false,
          "why": {
            "en": "Differentiability does not remove local minima. Correct basis: Gradient-based optimisers need ∂L/∂θ; if L is differentiable w.r.t. θ, the chain rule provides that signal.",
            "zh": "可导不等于没有局部极小值。正确依据：基于梯度的优化器需要 ∂L/∂θ；损失对参数可导才能用链式法则给出更新信号。"
          }
        },
        {
          "text": "Because training stops as soon as the loss is differentiable.",
          "correct": false,
          "why": {
            "en": "Differentiability is a prerequisite, not a stopping condition. Correct basis: Gradient-based optimisers need ∂L/∂θ; if L is differentiable w.r.t. θ, the chain rule provides that signal.",
            "zh": "可导是训练前提，不是终止条件。正确依据：基于梯度的优化器需要 ∂L/∂θ；损失对参数可导才能用链式法则给出更新信号。"
          }
        }
      ],
      "steps": {
        "en": [
          "Gradient-based optimisers need ∂L/∂θ; if L is differentiable w.r.t. θ, the chain rule provides that signal."
        ],
        "zh": [
          "基于梯度的优化器需要 ∂L/∂θ；损失对参数可导才能用链式法则给出更新信号。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "other",
      "level": "exam"
    },
    {
      "id": "ext2-dl-overfit",
      "source": "Extended",
      "topic": "Deep Learning Fundamentals",
      "origin": "extended",
      "stem": "What is overfitting?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "The model fits the training data (and its noise) very well but generalises poorly to unseen test data.",
          "correct": true,
          "why": {
            "en": "Overfitting: training error low, validation/test error high; remedies include more data, regularisation, dropout, early stopping and data augmentation.",
            "zh": "过拟合：训练误差很低而验证/测试误差高；对策有更多数据、正则化、Dropout、早停、数据增强。"
          }
        },
        {
          "text": "The model has too few parameters to fit the training data.",
          "correct": false,
          "why": {
            "en": "Too few parameters causes underfitting. Correct basis: Overfitting: training error low, validation/test error high; remedies include more data, regularisation, dropout, early stopping and data augmentation.",
            "zh": "参数太少导致欠拟合。正确依据：过拟合：训练误差很低而验证/测试误差高；对策有更多数据、正则化、Dropout、早停、数据增强。"
          }
        },
        {
          "text": "The model achieves zero gradient on every batch.",
          "correct": false,
          "why": {
            "en": "Zero gradient is not the definition of overfitting. Correct basis: Overfitting: training error low, validation/test error high; remedies include more data, regularisation, dropout, early stopping and data augmentation.",
            "zh": "梯度为零不是过拟合的定义。正确依据：过拟合：训练误差很低而验证/测试误差高；对策有更多数据、正则化、Dropout、早停、数据增强。"
          }
        },
        {
          "text": "The model is trained with too few epochs.",
          "correct": false,
          "why": {
            "en": "Too few epochs typically causes underfitting. Correct basis: Overfitting: training error low, validation/test error high; remedies include more data, regularisation, dropout, early stopping and data augmentation.",
            "zh": "训练轮数太少通常导致欠拟合。正确依据：过拟合：训练误差很低而验证/测试误差高；对策有更多数据、正则化、Dropout、早停、数据增强。"
          }
        }
      ],
      "steps": {
        "en": [
          "Overfitting: training error low, validation/test error high; remedies include more data, regularisation, dropout, early stopping and data augmentation."
        ],
        "zh": [
          "过拟合：训练误差很低而验证/测试误差高；对策有更多数据、正则化、Dropout、早停、数据增强。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "other",
      "level": "exam"
    },
    {
      "id": "ext2-dl-early-stop",
      "source": "Extended",
      "topic": "Deep Learning Fundamentals",
      "origin": "extended",
      "stem": "How does early stopping help prevent overfitting?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "It stops training when validation loss stops improving, before the model starts memorising training noise.",
          "correct": true,
          "why": {
            "en": "Monitoring a held-out validation set lets training halt near the point of best generalisation.",
            "zh": "监控留出验证集，在泛化能力最佳处停止训练，避免继续 Memorize 训练噪声。"
          }
        },
        {
          "text": "It reduces the number of parameters by deleting layers.",
          "correct": false,
          "why": {
            "en": "Early stopping does not change the architecture. Correct basis: Monitoring a held-out validation set lets training halt near the point of best generalisation.",
            "zh": "早停不改变网络结构。正确依据：监控留出验证集，在泛化能力最佳处停止训练，避免继续 Memorize 训练噪声。"
          }
        },
        {
          "text": "It forces the learning rate to increase over time.",
          "correct": false,
          "why": {
            "en": "It does not raise the learning rate. Correct basis: Monitoring a held-out validation set lets training halt near the point of best generalisation.",
            "zh": "不会提高学习率。正确依据：监控留出验证集，在泛化能力最佳处停止训练，避免继续 Memorize 训练噪声。"
          }
        },
        {
          "text": "It replaces the training set with the test set.",
          "correct": false,
          "why": {
            "en": "The test set must never be used for training or early-stopping decisions. Correct basis: Monitoring a held-out validation set lets training halt near the point of best generalisation.",
            "zh": "测试集绝不能用于训练或早停决策。正确依据：监控留出验证集，在泛化能力最佳处停止训练，避免继续 Memorize 训练噪声。"
          }
        }
      ],
      "steps": {
        "en": [
          "Monitoring a held-out validation set lets training halt near the point of best generalisation."
        ],
        "zh": [
          "监控留出验证集，在泛化能力最佳处停止训练，避免继续 Memorize 训练噪声。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "other",
      "level": "exam"
    },
    {
      "id": "ext2-dl-zerograd-why",
      "source": "Extended",
      "topic": "Deep Learning Fundamentals",
      "origin": "extended",
      "stem": "In PyTorch, why are gradients stored on `.grad` and not automatically wiped after `optimizer.step()`?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "Because PyTorch accumulates gradients by default (useful for gradient accumulation), so `optimizer.zero_grad()` must be called explicitly each iteration.",
          "correct": true,
          "why": {
            "en": "Accumulation supports use cases like summing gradients over several mini-batches; for standard training you clear `.grad` before each `backward()`.",
            "zh": "累加设计便于多批次梯度累积；标准训练中需在每次 `backward()` 前显式清零 `.grad`。"
          }
        },
        {
          "text": "Because `optimizer.step()` only computes gradients and never uses them.",
          "correct": false,
          "why": {
            "en": "step() applies the stored gradients to update parameters. Correct basis: Accumulation supports use cases like summing gradients over several mini-batches; for standard training you clear `.grad` before each `backward()`.",
            "zh": "step() 会用已存梯度更新参数。正确依据：累加设计便于多批次梯度累积；标准训练中需在每次 `backward()` 前显式清零 `.grad`。"
          }
        },
        {
          "text": "Because `.grad` stores forward activations, not gradients.",
          "correct": false,
          "why": {
            "en": "`.grad` stores gradients; activations are kept in the computation graph. Correct basis: Accumulation supports use cases like summing gradients over several mini-batches; for standard training you clear `.grad` before each `backward()`.",
            "zh": "`.grad` 存的是梯度，激活值在计算图中。正确依据：累加设计便于多批次梯度累积；标准训练中需在每次 `backward()` 前显式清零 `.grad`。"
          }
        },
        {
          "text": "Because PyTorch resets them only when the model is in eval mode.",
          "correct": false,
          "why": {
            "en": "eval mode does not clear `.grad`. Correct basis: Accumulation supports use cases like summing gradients over several mini-batches; for standard training you clear `.grad` before each `backward()`.",
            "zh": "eval 模式不会清零 `.grad`。正确依据：累加设计便于多批次梯度累积；标准训练中需在每次 `backward()` 前显式清零 `.grad`。"
          }
        }
      ],
      "steps": {
        "en": [
          "Accumulation supports use cases like summing gradients over several mini-batches; for standard training you clear `.grad` before each `backward()`."
        ],
        "zh": [
          "累加设计便于多批次梯度累积；标准训练中需在每次 `backward()` 前显式清零 `.grad`。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "pytorch",
      "level": "exam"
    },
    {
      "id": "ext2-bp-add-const",
      "source": "Extended",
      "topic": "Backpropagation",
      "origin": "extended",
      "stem": "If z = a + 5 (constant 5) and g_z = 3, what is g_a?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "3",
          "correct": true,
          "why": {
            "en": "∂z/∂a = 1, so g_a = g_z × 1 = 3; the constant 5 is not a multiplier.",
            "zh": "∂z/∂a = 1，故 g_a = 3 × 1 = 3；常数 5 不是乘数。"
          }
        },
        {
          "text": "15",
          "correct": false,
          "why": {
            "en": "15 = 3×5 wrongly multiplies by the added constant.",
            "zh": "15 = 3×5 错把加数当乘数。"
          }
        },
        {
          "text": "0",
          "correct": false,
          "why": {
            "en": "0 would block the gradient through addition.",
            "zh": "0 会错误截断加法的梯度。"
          }
        },
        {
          "text": "8",
          "correct": false,
          "why": {
            "en": "8 = 3+5 confuses the forward value with backprop.",
            "zh": "8 = 3+5 混淆了前向值与反向传播。"
          }
        }
      ],
      "steps": {
        "en": [
          "∂z/∂a = 1, so g_a = g_z × 1 = 3; the constant 5 is not a multiplier."
        ],
        "zh": [
          "∂z/∂a = 1，故 g_a = 3 × 1 = 3；常数 5 不是乘数。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "add",
      "level": "exam"
    },
    {
      "id": "ext2-bp-mul-const",
      "source": "Extended",
      "topic": "Backpropagation",
      "origin": "extended",
      "stem": "If z = 5·a and g_z = 3, what is g_a?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "15",
          "correct": true,
          "why": {
            "en": "∂z/∂a = 5, so g_a = 3 × 5 = 15.",
            "zh": "∂z/∂a = 5，故 g_a = 3 × 5 = 15。"
          }
        },
        {
          "text": "3",
          "correct": false,
          "why": {
            "en": "3 ignores the multiplicative factor 5.",
            "zh": "3 忽略了乘数 5。"
          }
        },
        {
          "text": "0.6",
          "correct": false,
          "why": {
            "en": "0.6 = 3/5 divides instead of multiplying.",
            "zh": "0.6 = 3/5 把乘法错做成除法。"
          }
        },
        {
          "text": "8",
          "correct": false,
          "why": {
            "en": "8 = 3+5 confuses multiplication with addition.",
            "zh": "8 = 3+5 混淆了乘法与加法。"
          }
        }
      ],
      "steps": {
        "en": [
          "∂z/∂a = 5, so g_a = 3 × 5 = 15."
        ],
        "zh": [
          "∂z/∂a = 5，故 g_a = 3 × 5 = 15。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "other",
      "level": "exam"
    },
    {
      "id": "ext2-bp-square",
      "source": "Extended",
      "topic": "Backpropagation",
      "origin": "extended",
      "stem": "If z = a² and g_z = 4 at a = 3, what is g_a?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "24",
          "correct": true,
          "why": {
            "en": "dz/da = 2a = 6, so g_a = 4 × 6 = 24.",
            "zh": "dz/da = 2a = 6，故 g_a = 4 × 6 = 24。"
          }
        },
        {
          "text": "12",
          "correct": false,
          "why": {
            "en": "12 = 4×3 forgets the factor 2 in 2a.",
            "zh": "12 = 4×3 漏掉 2a 中的 2。"
          }
        },
        {
          "text": "4",
          "correct": false,
          "why": {
            "en": "4 ignores the local derivative entirely.",
            "zh": "4 完全忽略了局部导数。"
          }
        },
        {
          "text": "36",
          "correct": false,
          "why": {
            "en": "36 = 4×9 incorrectly uses a² instead of 2a.",
            "zh": "36 = 4×9 错用 a² 代替 2a。"
          }
        }
      ],
      "steps": {
        "en": [
          "dz/da = 2a = 6, so g_a = 4 × 6 = 24."
        ],
        "zh": [
          "dz/da = 2a = 6，故 g_a = 4 × 6 = 24。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "other",
      "level": "exam"
    },
    {
      "id": "ext2-bp-relu-pos",
      "source": "Extended",
      "topic": "Backpropagation",
      "origin": "extended",
      "stem": "If z = ReLU(a) with a = 4 and g_z = −2, what is g_a?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "−2",
          "correct": true,
          "why": {
            "en": "Since a = 4 > 0, ReLU'(4) = 1, so g_a = −2 × 1 = −2 (the sign is preserved).",
            "zh": "a=4>0 ⇒ ReLU'(4)=1 ⇒ g_a = −2 × 1 = −2（符号保持）。"
          }
        },
        {
          "text": "0",
          "correct": false,
          "why": {
            "en": "0 would apply the negative-branch derivative to a positive input.",
            "zh": "0 把负半轴导数误用于正输入。"
          }
        },
        {
          "text": "+2",
          "correct": false,
          "why": {
            "en": "+2 flips the sign without cause.",
            "zh": "+2 无故翻转符号。"
          }
        },
        {
          "text": "−8",
          "correct": false,
          "why": {
            "en": "−8 = −2×4 multiplies by the input value, not ReLU's slope 1.",
            "zh": "−8 = −2×4 错把输入值当斜率。"
          }
        }
      ],
      "steps": {
        "en": [
          "Since a = 4 > 0, ReLU'(4) = 1, so g_a = −2 × 1 = −2 (the sign is preserved)."
        ],
        "zh": [
          "a=4>0 ⇒ ReLU'(4)=1 ⇒ g_a = −2 × 1 = −2（符号保持）。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "relu",
      "level": "exam"
    },
    {
      "id": "ext2-bp-order",
      "source": "Extended",
      "topic": "Backpropagation",
      "origin": "extended",
      "stem": "In the chain a → b → c → L, which order computes gradients during back-propagation?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "Start from ∂L/∂c and move backwards: ∂L/∂c → ∂L/∂b → ∂L/∂a.",
          "correct": true,
          "why": {
            "en": "Backprop starts with the upstream gradient at the output and repeatedly applies the chain rule backwards, reusing each node's gradient for its predecessors.",
            "zh": "反向传播从输出端的 ∂L/∂c 开始，依次向左应用链式法则，并将已算出的梯度供前驱节点复用。"
          }
        },
        {
          "text": "Start at ∂L/∂a and move forwards to ∂L/∂c.",
          "correct": false,
          "why": {
            "en": "Forward order cannot compute ∂L/∂a without downstream derivatives. Correct basis: Backprop starts with the upstream gradient at the output and repeatedly applies the chain rule backwards, reusing each node's gradient for its predecessors.",
            "zh": "按前向顺序无法在缺少下游导数时求 ∂L/∂a。正确依据：反向传播从输出端的 ∂L/∂c 开始，依次向左应用链式法则，并将已算出的梯度供前驱节点复用。"
          }
        },
        {
          "text": "Compute all forward activations again for each parameter.",
          "correct": false,
          "why": {
            "en": "Efficiency comes from computing each gradient once, not re-running forwards.",
            "zh": "高效性来自每个梯度只算一次，而非重复前向。"
          }
        },
        {
          "text": "Only compute ∂L/∂c, since earlier gradients are not needed.",
          "correct": false,
          "why": {
            "en": "Updating parameters requires gradients for all layers. Correct basis: Backprop starts with the upstream gradient at the output and repeatedly applies the chain rule backwards, reusing each node's gradient for its predecessors.",
            "zh": "更新所有层参数需要各层梯度。正确依据：反向传播从输出端的 ∂L/∂c 开始，依次向左应用链式法则，并将已算出的梯度供前驱节点复用。"
          }
        }
      ],
      "steps": {
        "en": [
          "Backprop starts with the upstream gradient at the output and repeatedly applies the chain rule backwards, reusing each node's gradient for its predecessors."
        ],
        "zh": [
          "反向传播从输出端的 ∂L/∂c 开始，依次向左应用链式法则，并将已算出的梯度供前驱节点复用。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "gradient",
      "level": "exam"
    },
    {
      "id": "ext2-cnn-pad-corner",
      "source": "Extended",
      "topic": "CNN & Convolution",
      "origin": "extended",
      "stem": "With a 5×5 input, 3×3 kernel, stride 1 and padding 1, which input element aligns with the CENTRE weight K[1,1] at output S(0,0)? (All S(i,j) coordinates are 0-indexed.)",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "I[0,0]",
          "correct": true,
          "why": {
            "en": "The centre of the 3×3 window at S(0,0) is input coordinate (0,0), so K[1,1] multiplies I[0,0].",
            "zh": "S(0,0) 的 3×3 窗口中心对应输入坐标 (0,0)，因此 K[1,1] 与 I[0,0] 相乘。"
          }
        },
        {
          "text": "I[1,1]",
          "correct": false,
          "why": {
            "en": "I[1,1] is the centre of output S(1,1)'s window.",
            "zh": "I[1,1] 是 S(1,1) 窗口的中心。"
          }
        },
        {
          "text": "I[2,2]",
          "correct": false,
          "why": {
            "en": "I[2,2] is the centre of output S(2,2)'s window.",
            "zh": "I[2,2] 是 S(2,2) 窗口的中心。"
          }
        },
        {
          "text": "0 (a padded cell)",
          "correct": false,
          "why": {
            "en": "The padded cells are the 8 neighbours around I[0,0], not its centre.",
            "zh": "填充格是 I[0,0] 周围的 8 格，不是中心。"
          }
        }
      ],
      "steps": {
        "en": [
          "With p=1, padded input I'[i,j] = I[i−1,j−1]; the window centre of output (0,0) is I'[1,1] = I[0,0]."
        ],
        "zh": [
          "填充后 I'[i,j]=I[i−1,j−1]；输出 (0,0) 的窗口中心 I'[1,1]=I[0,0]。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "pad",
      "level": "exam"
    },
    {
      "id": "ext2-cnn-nopad-corner",
      "source": "Extended",
      "topic": "CNN & Convolution",
      "origin": "extended",
      "stem": "With a 5×5 input, 3×3 kernel, stride 1 and NO padding, which input 3×3 patch is used for output S(0,0)? (All S(i,j) coordinates are 0-indexed.)",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "Rows 0–2, columns 0–2 of I",
          "correct": true,
          "why": {
            "en": "Without padding, the top-left output cell uses the top-left 3×3 patch of the input.",
            "zh": "无填充时，左上角输出格 S(0,0) 对应输入的左上角 3×3 子矩阵。"
          }
        },
        {
          "text": "Rows 1–3, columns 1–3 of I",
          "correct": false,
          "why": {
            "en": "That patch is centred at I[2,2], which is output S(1,1)'s window.",
            "zh": "以 I[2,2] 为中心，那是 S(1,1) 的窗口。"
          }
        },
        {
          "text": "Only I[0,0]",
          "correct": false,
          "why": {
            "en": "A single input pixel cannot form a 3×3 dot product.",
            "zh": "单个像素无法与 3×3 核做点积。"
          }
        },
        {
          "text": "Rows 0–2, columns 2–4 of I",
          "correct": false,
          "why": {
            "en": "That patch corresponds to output S(0,2), not S(0,0).",
            "zh": "那是 S(0,2) 对应的窗口。"
          }
        }
      ],
      "steps": {
        "en": [
          "Without padding, the top-left output cell uses the top-left 3×3 patch of the input."
        ],
        "zh": [
          "无填充时，左上角输出格 S(0,0) 对应输入的左上角 3×3 子矩阵。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "nopad",
      "level": "exam"
    },
    {
      "id": "ext2-cnn-kernel-entry",
      "source": "Extended",
      "topic": "CNN & Convolution",
      "origin": "extended",
      "stem": "In S(i,j) = Σ_m Σ_n I[i+m, j+n]·K[m,n] with m,n ∈ {−1,0,1}, which input value multiplies K[−1,−1]?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "I[i−1, j−1]",
          "correct": true,
          "why": {
            "en": "The indices of I match the kernel indices (m,n), so K[−1,−1] pairs with I[i−1,j−1].",
            "zh": "输入的下标与核下标 (m,n) 一一对应，故 K[−1,−1] 与 I[i−1,j−1] 相乘。"
          }
        },
        {
          "text": "I[i+1, j+1]",
          "correct": false,
          "why": {
            "en": "That pairs with K[+1,+1].",
            "zh": "它与 K[+1,+1] 配对。"
          }
        },
        {
          "text": "I[i, j]",
          "correct": false,
          "why": {
            "en": "I[i,j] pairs with the centre K[0,0].",
            "zh": "I[i,j] 与中心 K[0,0] 配对。"
          }
        },
        {
          "text": "I[i−1, j+1]",
          "correct": false,
          "why": {
            "en": "That pairs with K[−1,+1].",
            "zh": "它与 K[−1,+1] 配对。"
          }
        }
      ],
      "steps": {
        "en": [
          "The indices of I match the kernel indices (m,n), so K[−1,−1] pairs with I[i−1,j−1]."
        ],
        "zh": [
          "输入的下标与核下标 (m,n) 一一对应，故 K[−1,−1] 与 I[i−1,j−1] 相乘。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "kernel",
      "level": "exam"
    },
    {
      "id": "ext2-cnn-bias",
      "source": "Extended",
      "topic": "CNN & Convolution",
      "origin": "extended",
      "stem": "In a CNN layer with one 3×3 kernel and a bias term, how many learnable parameters does the layer have?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "10",
          "correct": true,
          "why": {
            "en": "3×3 = 9 kernel weights plus 1 scalar bias = 10 parameters.",
            "zh": "3×3 = 9 个核权重 + 1 个标量偏置 = 10 个参数。"
          }
        },
        {
          "text": "9",
          "correct": false,
          "why": {
            "en": "9 counts only the weights, omitting the bias.",
            "zh": "9 只算了权重，漏了偏置。"
          }
        },
        {
          "text": "25",
          "correct": false,
          "why": {
            "en": "25 is the number of input pixels, not parameters.",
            "zh": "25 是输入像素数，不是参数。"
          }
        },
        {
          "text": "1",
          "correct": false,
          "why": {
            "en": "1 counts only the bias.",
            "zh": "1 只算了偏置。"
          }
        }
      ],
      "steps": {
        "en": [
          "3×3 = 9 kernel weights plus 1 scalar bias = 10 parameters."
        ],
        "zh": [
          "3×3 = 9 个核权重 + 1 个标量偏置 = 10 个参数。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "kernel",
      "level": "exam"
    },
    {
      "id": "ext2-cnn-output-channel",
      "source": "Extended",
      "topic": "CNN & Convolution",
      "origin": "extended",
      "stem": "If a convolutional layer has 8 different 3×3 kernels applied to the same input, how many output feature maps (channels) does it produce?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "8",
          "correct": true,
          "why": {
            "en": "Each kernel produces one feature map, so 8 kernels ⇒ 8 output channels.",
            "zh": "每个卷积核生成一个特征图，8 个核 ⇒ 8 个输出通道。"
          }
        },
        {
          "text": "1",
          "correct": false,
          "why": {
            "en": "1 kernel gives 1 feature map, not 8 kernels.",
            "zh": "1 个核才对应 1 张特征图。"
          }
        },
        {
          "text": "3",
          "correct": false,
          "why": {
            "en": "3 is the kernel height/width, not the number of kernels.",
            "zh": "3 是核的边长，不是核的数量。"
          }
        },
        {
          "text": "9",
          "correct": false,
          "why": {
            "en": "9 is the number of weights per kernel.",
            "zh": "9 是每个核的权重数。"
          }
        }
      ],
      "steps": {
        "en": [
          "Each kernel produces one feature map, so 8 kernels ⇒ 8 output channels."
        ],
        "zh": [
          "每个卷积核生成一个特征图，8 个核 ⇒ 8 个输出通道。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "kernel",
      "level": "exam"
    },
    {
      "id": "multi-g24-f-values",
      "source": "2024/25 Final · Q1(3)-(4)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "In the 2024/25 campus graph, which A* f-values (f = g + h) are correct? Select all that apply.",
      "code": null,
      "diagram": "g24",
      "options": [
        {
          "text": "f(A) = 4 when A is generated directly from S.",
          "correct": true,
          "why": {
            "en": "g(A) = 2 and h(A) = 2, so f(A) = 2 + 2 = 4.",
            "zh": "g(A)=2，h(A)=2，故 f(A)=2+2=4。"
          }
        },
        {
          "text": "f(D) = 7 when D is generated directly from S.",
          "correct": true,
          "why": {
            "en": "g(D) = 6 and h(D) = 1, so f(D) = 6 + 1 = 7.",
            "zh": "g(D)=6，h(D)=1，故 f(D)=6+1=7。"
          }
        },
        {
          "text": "f(C) = 8 when C is generated from A.",
          "correct": true,
          "why": {
            "en": "g(C) = 2 + 4 = 6 and h(C) = 2, so f(C) = 6 + 2 = 8.",
            "zh": "g(C)=2+4=6，h(C)=2，故 f(C)=6+2=8。"
          }
        },
        {
          "text": "f(B) = 6 when B is generated directly from S.",
          "correct": false,
          "why": {
            "en": "False: g(B) = 3 and h(B) = 5, so f(B) = 8, not 6.",
            "zh": "错误：g(B)=3，h(B)=5，故 f(B)=8 而非 6。"
          }
        }
      ],
      "steps": {
        "en": [
          "Always compute f = g + h for the specific path used to generate the node.",
          "A: 2+2=4; D: 6+1=7; B: 3+5=8; C via A: (2+4)+2=8."
        ],
        "zh": [
          "必须对生成该节点的具体路径计算 f = g + h。",
          "A：2+2=4；D：6+1=7；B：3+5=8；经 A 到 C：(2+4)+2=8。"
        ]
      },
      "key": {
        "en": "f = g(path so far) + h(node); use the actual accumulated edge costs, not a single edge.",
        "zh": "f = 已走路径代价 g + 节点启发值 h；g 要用累计边权，不能只看一条边。"
      },
      "multi": true,
      "paper": "2024/25 Final",
      "stratum": "astar",
      "level": "challenge"
    },
    {
      "id": "multi-g26-f-values",
      "source": "2025/26 Final · Q1(3)-(4)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "In the 2025/26 campus graph, which A* f-values (f = g + h) are correct? Select all that apply.",
      "code": null,
      "diagram": "g26",
      "options": [
        {
          "text": "f(A) = 5 when A is generated directly from S.",
          "correct": true,
          "why": {
            "en": "g(A) = 2 and h(A) = 3, so f(A) = 2 + 3 = 5.",
            "zh": "g(A)=2，h(A)=3，故 f(A)=2+3=5。"
          }
        },
        {
          "text": "f(B) = 7 when B is generated directly from S.",
          "correct": true,
          "why": {
            "en": "g(B) = 3 and h(B) = 4, so f(B) = 3 + 4 = 7.",
            "zh": "g(B)=3，h(B)=4，故 f(B)=3+4=7。"
          }
        },
        {
          "text": "f(C) = 7 when C is generated directly from S.",
          "correct": true,
          "why": {
            "en": "g(C) = 5 (edge S–C) and h(C) = 2, so f(C) = 5 + 2 = 7.",
            "zh": "g(C)=5（边 S–C），h(C)=2，故 f(C)=5+2=7。"
          }
        },
        {
          "text": "f(C) = 5 when C is generated via A.",
          "correct": false,
          "why": {
            "en": "False: via A, g(C) = 2 + 3 = 5 and h(C) = 2, so f(C) = 7, not 5 (5 is only g).",
            "zh": "错误：经 A 时 g(C)=2+3=5，h(C)=2，故 f(C)=7 而非 5（5 只是 g）。"
          }
        }
      ],
      "steps": {
        "en": [
          "h values on G26: A=3, B=4, C=2, D=1, E=0, S=5.",
          "Direct from S: f(A)=2+3=5, f(B)=3+4=7, f(C)=5+2=7.",
          "Via A→C: g(C)=2+3=5, so f(C)=5+2=7."
        ],
        "zh": [
          "G26 的 h 值：A=3、B=4、C=2、D=1、E=0、S=5。",
          "从 S 直接生成：f(A)=2+3=5，f(B)=3+4=7，f(C)=5+2=7。",
          "经 A→C：g(C)=2+3=5，故 f(C)=5+2=7。"
        ]
      },
      "key": {
        "en": "Do not confuse g(C)=5 with f(C)=g+h=7; h(C)=2 must be added.",
        "zh": "别把 g(C)=5 当作 f(C)；还必须加上 h(C)=2 才得到 7。"
      },
      "multi": true,
      "paper": "2025/26 Final",
      "stratum": "astar",
      "level": "challenge"
    },
    {
      "id": "multi-r26-dfs-bfs",
      "source": "2025/26 Resit · Q1(2)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "For the 2025/26 Resit directed graph with adj(S)=[A,C,D], adj(A)=[], adj(C)=[E,B], adj(B)=[D], adj(D)=[C], adj(E)=[S], which statements are correct? Select all that apply.",
      "code": null,
      "diagram": "gr26",
      "options": [
        {
          "text": "DFS from S visits S, A, C, E, B, D in that order.",
          "correct": true,
          "why": {
            "en": "S→A (dead end) → backtrack to C → C→E (E→S already visited) → C→B → B→D.",
            "zh": "S→A（死路）→回退到 C→E（E→S 已访问）→C→B→D。"
          }
        },
        {
          "text": "BFS from S visits S, A, C, D, E, B in that order.",
          "correct": true,
          "why": {
            "en": "Queue: S → enqueue A,C,D; pop A; pop C → enqueue E,B; pop D (C visited); pop E; pop B.",
            "zh": "队列：S 入队 A,C,D；出 A；出 C 入队 E,B；出 D（C 已访问）；出 E；出 B。"
          }
        },
        {
          "text": "DFS from S visits S, A, C, B, D, E in that order.",
          "correct": false,
          "why": {
            "en": "False: C's neighbours are listed [E, B], so E is explored before B. Correct basis: BFS parent of D is S, so the shortest path to D is the single edge S → D.",
            "zh": "错误：C 的邻居顺序是 [E, B]，因此先访问 E 再访问 B。正确依据：D 的 BFS 父节点是 S，故到 D 的最短路就是直连边 S → D。"
          }
        },
        {
          "text": "The shortest path (fewest edges) from S to D found by BFS is S → C → B → D.",
          "correct": false,
          "why": {
            "en": "False: S → D is a direct edge (1 edge), so BFS finds S → D immediately.",
            "zh": "错误：S → D 是直连边（1 条边），BFS 直接得到 S → D。"
          }
        }
      ],
      "steps": {
        "en": [
          "Follow the listed adjacency order for DFS: S, A, C, E, B, D.",
          "BFS expands level by level: S, then A/C/D, then E/B → S, A, C, D, E, B.",
          "BFS parent of D is S, so the shortest path to D is the single edge S → D."
        ],
        "zh": [
          "DFS 严格按给定邻居顺序：S, A, C, E, B, D。",
          "BFS 按层扩展：S，然后 A/C/D，再 E/B → S, A, C, D, E, B。",
          "D 的 BFS 父节点是 S，故到 D 的最短路就是直连边 S → D。"
        ]
      },
      "key": {
        "en": "DFS follows the first unvisited neighbour recursively; BFS uses a FIFO queue and gives fewest-edge paths.",
        "zh": "DFS 递归优先走第一个未访问邻居；BFS 用先进先出队列，得到边数最少的路径。"
      },
      "multi": true,
      "paper": "2025/26 Resit",
      "stratum": "dfs",
      "level": "challenge"
    },
    {
      "id": "multi-bn24-cpt",
      "source": "2024/25 Final · Q2.2",
      "topic": "Bayesian Networks",
      "origin": "past",
      "stem": "Which probability values from the 2024/25 Bayesian network are correct? Select all that apply.",
      "code": null,
      "diagram": "bn24",
      "options": [
        {
          "text": "P(A) = 0.1",
          "correct": true,
          "why": {
            "en": "The root prior shown for A is 0.1.",
            "zh": "图中 A 的根节点先验为 0.1。"
          }
        },
        {
          "text": "P(C | A) = 0.7",
          "correct": true,
          "why": {
            "en": "The CPT for C gives P(C | A) = 0.7.",
            "zh": "C 的条件概率表给出 P(C | A) = 0.7。"
          }
        },
        {
          "text": "P(D | A, B) = 0.9",
          "correct": true,
          "why": {
            "en": "The CPT for D gives P(D | A, B) = 0.9.",
            "zh": "D 的条件概率表给出 P(D | A, B) = 0.9。"
          }
        },
        {
          "text": "P(C | ¬A) = 0.7",
          "correct": false,
          "why": {
            "en": "False: the C CPT gives P(C | ¬A) = 0.2; 0.7 is P(C | A).",
            "zh": "错误：C 的 CPT 中 P(C | ¬A) = 0.2；0.7 是 P(C | A)。"
          }
        }
      ],
      "steps": {
        "en": [
          "Read each entry directly from the diagram's priors and CPTs.",
          "P(A)=0.1, P(B)=0.5; P(C|A)=0.7, P(C|¬A)=0.2;",
          "P(D|A,B)=0.9, P(D|¬A,B)=0.6, P(D|A,¬B)=0.7, P(D|¬A,¬B)=0.3."
        ],
        "zh": [
          "直接从图中的先验与 CPT 读取。",
          "P(A)=0.1，P(B)=0.5；P(C|A)=0.7，P(C|¬A)=0.2；",
          "P(D|A,B)=0.9，P(D|¬A,B)=0.6，P(D|A,¬B)=0.7，P(D|¬A,¬B)=0.3。"
        ]
      },
      "key": {
        "en": "Always match the exact conditioning case in the CPT (A vs ¬A, B vs ¬B).",
        "zh": "读 CPT 时一定要对准具体条件组合（A 与 ¬A、B 与 ¬B）。"
      },
      "multi": true,
      "paper": "2024/25 Final",
      "stratum": "cpt",
      "level": "challenge"
    },
    {
      "id": "multi-bn26-cpt",
      "source": "2025/26 Final · Q2.2",
      "topic": "Bayesian Networks",
      "origin": "past",
      "stem": "Which probability values from the 2025/26 Bayesian network are correct? Select all that apply.",
      "code": null,
      "diagram": "bn26",
      "options": [
        {
          "text": "P(A) = 0.2 and P(B) = 0.6",
          "correct": true,
          "why": {
            "en": "The root priors in the diagram are P(A) = 0.2 and P(B) = 0.6.",
            "zh": "图中根节点先验为 P(A)=0.2、P(B)=0.6。"
          }
        },
        {
          "text": "P(D | A) = 0.7 and P(D | ¬A) = 0.5",
          "correct": true,
          "why": {
            "en": "The D CPT gives 0.7 when A is true and 0.5 when A is false.",
            "zh": "D 的 CPT 给出 A 为真时 0.7、A 为假时 0.5。"
          }
        },
        {
          "text": "P(C | A, B) = 0.2",
          "correct": true,
          "why": {
            "en": "The C CPT row for A=true, B=true is 0.2.",
            "zh": "C 的 CPT 中 A 真、B 真对应的行是 0.2。"
          }
        },
        {
          "text": "P(C | A, ¬B) = 0.2",
          "correct": false,
          "why": {
            "en": "False: P(C | A, ¬B) = 0.5 in the C CPT; 0.2 is P(C | A, B).",
            "zh": "错误：C 的 CPT 中 P(C | A, ¬B) = 0.5；0.2 对应 P(C | A, B)。"
          }
        }
      ],
      "steps": {
        "en": [
          "Root priors: P(A)=0.2, P(B)=0.6.",
          "D's CPT: P(D|A)=0.7, P(D|¬A)=0.5.",
          "C's CPT: P(C|A,B)=0.2, P(C|¬A,B)=0.4, P(C|A,¬B)=0.5, P(C|¬A,¬B)=0.5."
        ],
        "zh": [
          "根先验：P(A)=0.2，P(B)=0.6。",
          "D 的 CPT：P(D|A)=0.7，P(D|¬A)=0.5。",
          "C 的 CPT：P(C|A,B)=0.2，P(C|¬A,B)=0.4，P(C|A,¬B)=0.5，P(C|¬A,¬B)=0.5。"
        ]
      },
      "key": {
        "en": "Match every CPT row to its exact parent assignment; changing B changes P(C | A, B).",
        "zh": "CPT 每一行都要对应准确的父节点取值；B 改变时 P(C | A, B) 也会改变。"
      },
      "multi": true,
      "paper": "2025/26 Final",
      "stratum": "cpt",
      "level": "challenge"
    },
    {
      "id": "multi-bp24-chain",
      "source": "2024/25 Final · Q4",
      "topic": "Backpropagation",
      "origin": "past",
      "stem": "In the 2024/25 computation graph (`exp(−3.00) = 0.05 → + 1.00 = 1.05 → 1/x = 0.95 → out`, with dL/dout = 1.00), which statements are correct? Select all that apply.",
      "code": null,
      "diagram": "grad24",
      "options": [
        {
          "text": "At `exp`, d(exp(u))/du = exp(−3.00) ≈ 0.05.",
          "correct": true,
          "why": {
            "en": "The derivative of exp is exp itself, equal to the node's forward output 0.05.",
            "zh": "exp 的导数等于自身前向输出，即 exp(−3.00) ≈ 0.05。"
          }
        },
        {
          "text": "At `1/x` with x = 1.05, the local derivative is −1/(1.05)² ≈ −0.907.",
          "correct": true,
          "why": {
            "en": "d(1/x)/dx = −1/x², so at x = 1.05 it is −1/(1.05)² ≈ −0.907.",
            "zh": "d(1/x)/dx = −1/x²，代入 x = 1.05 得 −1/(1.05)² ≈ −0.907。"
          }
        },
        {
          "text": "The `+ 1.00` node copies the upstream gradient unchanged to both inputs.",
          "correct": true,
          "why": {
            "en": "∂(a + 1.00)/∂a = 1, so addition does not scale the gradient.",
            "zh": "∂(a + 1.00)/∂a = 1，加法不改变梯度大小。"
          }
        },
        {
          "text": "The `1/x` node flips the gradient's sign but keeps its magnitude ≈ 1.00.",
          "correct": false,
          "why": {
            "en": "False: the magnitude is scaled by 1/(1.05)² ≈ 0.907, not 1.00.",
            "zh": "错误：梯度幅度还要乘 1/(1.05)² ≈ 0.907，并非保持 1.00。"
          }
        }
      ],
      "steps": {
        "en": [
          "Forward values: exp(−3.00)=0.05, +1.00=1.05, 1/1.05≈0.95.",
          "Local derivatives: exp' = 0.05; (a+1)' = 1; (1/x)' = −1/(1.05)² ≈ −0.907.",
          "dL/d(exp output) = 1.00 × (−0.907) × 1 ≈ −0.907; dL/d(exp input) = −0.907 × 0.05 ≈ −0.045."
        ],
        "zh": [
          "前向值：exp(−3.00)=0.05，+1.00=1.05，1/1.05≈0.95。",
          "局部导数：exp'=0.05；(a+1)'=1；(1/x)'=−1/(1.05)²≈−0.907。",
          "dL/d(exp 输出)=1.00×(−0.907)×1≈−0.907；dL/d(exp 输入)=−0.907×0.05≈−0.045。"
        ]
      },
      "key": {
        "en": "exp' = exp(u), (1/x)' = −1/x², and '+' passes gradients through with factor 1.",
        "zh": "exp'=exp(u)、(1/x)'=−1/x²，加法节点以系数 1 原样传递梯度。"
      },
      "multi": true,
      "paper": "2024/25 Final",
      "stratum": "exp",
      "level": "challenge"
    },
    {
      "id": "multi-bp26r-chain",
      "source": "2025/26 Resit · Q5",
      "topic": "Backpropagation",
      "origin": "past",
      "stem": "In the 2025/26 Resit computation graph (`ReLU(1.00)=1.00 → + → −1.00 → ×(−1.00) = 1.00 → exp(1.00) = 2.72 → out`, dL/dout = 1.00), which statements are correct? Select all that apply.",
      "code": null,
      "diagram": "gradr",
      "options": [
        {
          "text": "At `exp`, dL/d(input) = 2.72 because exp'(1.00) = 2.72.",
          "correct": true,
          "why": {
            "en": "Upstream 1.00 × exp'(1.00) = 1.00 × 2.72 = 2.72.",
            "zh": "上游 1.00 × exp'(1.00) = 1.00 × 2.72 = 2.72。"
          }
        },
        {
          "text": "At the `×` node with inputs −1.00 and −1.00, each input receives −2.72.",
          "correct": true,
          "why": {
            "en": "A multiplication node scales the upstream gradient by the OTHER factor: 2.72 × (−1.00) = −2.72 on each branch.",
            "zh": "乘法节点用「另一因子」缩放上游梯度：每条分支为 2.72 × (−1.00) = −2.72。"
          }
        },
        {
          "text": "At ReLU with input 1.00 > 0, the local derivative is 1, so the gradient passes through unchanged.",
          "correct": true,
          "why": {
            "en": "ReLU is active for positive input, so its local derivative is 1 and −2.72 flows back unchanged.",
            "zh": "输入 1.00 > 0 时 ReLU 处于激活区，局部导数为 1，−2.72 原样回传。"
          }
        },
        {
          "text": "The `+` node before `×` multiplies the upstream gradient by −1.00 to give +2.72.",
          "correct": false,
          "why": {
            "en": "False: '+' copies −2.72 to both inputs (local derivative 1); multiplication by −1.00 happens at the × node.",
            "zh": "错误：'+' 以系数 1 把 −2.72 复制给两条入边；乘 −1.00 发生在 × 节点。"
          }
        }
      ],
      "steps": {
        "en": [
          "exp node: 1.00 × exp'(1.00) = 2.72.",
          "× node (inputs −1.00, −1.00): each branch gets 2.72 × (−1.00) = −2.72.",
          "The '+' before × copies −2.72; ReLU'(1.00) = 1, so ReLU passes −2.72 back."
        ],
        "zh": [
          "exp 节点：1.00 × exp'(1.00) = 2.72。",
          "× 节点（两输入 −1.00、−1.00）：每支为 2.72 × (−1.00) = −2.72。",
          "× 前的 '+' 复制 −2.72；ReLU'(1.00)=1，故 ReLU 原样回传 −2.72。"
        ]
      },
      "key": {
        "en": "At ×, gradient = upstream × other factor; at + it is copied; exp' = exp(u); ReLU'(positive) = 1.",
        "zh": "× 节点＝上游梯度 × 另一因子；+ 节点复制；exp'=exp(u)；ReLU 正区间导数为 1。"
      },
      "multi": true,
      "paper": "2025/26 Resit",
      "stratum": "relu",
      "level": "challenge"
    },
    {
      "id": "multi-cnn24-cells",
      "source": "2024/25 Final · Q5(a)",
      "topic": "CNN & Convolution",
      "origin": "past",
      "stem": "Using the 2024/25 input I and kernel K with stride 1 and padding 1, which output values of the padded feature map are correct? Select all that apply. (All S(i,j) coordinates are 0-indexed.)",
      "code": null,
      "diagram": "cnn24",
      "options": [
        {
          "text": "S(0, 0) = 8",
          "correct": true,
          "why": {
            "en": "Summing the 9 padded products at (0,0) gives 8.",
            "zh": "在 (0,0) 处 9 项乘积之和为 8。"
          }
        },
        {
          "text": "S(1, 1) = 15",
          "correct": true,
          "why": {
            "en": "The central window's correlation value is 15.",
            "zh": "中心窗口的相关和为 15。"
          }
        },
        {
          "text": "S(2, 2) = −1",
          "correct": true,
          "why": {
            "en": "The window at (2,2) gives −1.",
            "zh": "(2,2) 处的窗口结果为 −1。"
          }
        },
        {
          "text": "S(0, 1) = 7",
          "correct": false,
          "why": {
            "en": "False: S(0, 1) = 12; 7 is S(0, 2) in the 5×5 padded output.",
            "zh": "错误：S(0, 1) = 12；7 是填充输出中的 S(0, 2)。"
          }
        }
      ],
      "steps": {
        "en": [
          "The 5×5 padded output (row by row) is:",
          "[8, 12, 7, −1, 0]; [11, 15, 7, −1, −1]; [12, 7, −1, 5, 7];",
          "[5, 7, 12, 12, 4]; [3, 10, 4, 6, 1]."
        ],
        "zh": [
          "5×5 填充输出逐行为：",
          "[8, 12, 7, −1, 0]；[11, 15, 7, −1, −1]；[12, 7, −1, 5, 7]；",
          "[5, 7, 12, 12, 4]；[3, 10, 4, 6, 1]。"
        ]
      },
      "key": {
        "en": "With padding 1, positions near the border include zero terms for cells outside the original 5×5 input.",
        "zh": "填充 1 时，靠近边界的窗口对越界部分按 0 相乘。"
      },
      "multi": true,
      "paper": "2024/25 Final",
      "stratum": "pad",
      "level": "challenge"
    },
    {
      "id": "multi-cnn26-cells",
      "source": "2025/26 Final · Q5(a)",
      "topic": "CNN & Convolution",
      "origin": "past",
      "stem": "Using the 2025/26 input I and kernel K with stride 1 and padding 1, which output values of the padded feature map are correct? Select all that apply. (All S(i,j) coordinates are 0-indexed.)",
      "code": null,
      "diagram": "cnn26",
      "options": [
        {
          "text": "S(0, 0) = −1",
          "correct": true,
          "why": {
            "en": "The top-left padded window gives −1.",
            "zh": "左上角填充窗口结果为 −1。"
          }
        },
        {
          "text": "S(1, 3) = 19",
          "correct": true,
          "why": {
            "en": "The window at row 1, column 3 gives 19.",
            "zh": "第 1 行第 3 列窗口结果为 19。"
          }
        },
        {
          "text": "S(4, 4) = 9",
          "correct": true,
          "why": {
            "en": "The bottom-right padded window gives 9.",
            "zh": "右下角填充窗口结果为 9。"
          }
        },
        {
          "text": "S(0, 1) = 7",
          "correct": false,
          "why": {
            "en": "False: S(0, 1) = 14; 7 is S(0, 2).",
            "zh": "错误：S(0, 1) = 14；7 是 S(0, 2)。"
          }
        }
      ],
      "steps": {
        "en": [
          "The 5×5 padded output (row by row) is:",
          "[−1, 14, 7, 3, 2]; [5, 8, 4, 19, −4]; [3, 12, −3, 6, 13];",
          "[4, −2, 7, 13, −6]; [7, 13, −10, −3, 9]."
        ],
        "zh": [
          "5×5 填充输出逐行为：",
          "[−1, 14, 7, 3, 2]；[5, 8, 4, 19, −4]；[3, 12, −3, 6, 13]；",
          "[4, −2, 7, 13, −6]；[7, 13, −10, −3, 9]。"
        ]
      },
      "key": {
        "en": "Always line up the 3×3 kernel with the correct padded window before summing products.",
        "zh": "求和前务必将 3×3 卷积核与正确的填充窗口对齐。"
      },
      "multi": true,
      "paper": "2025/26 Final",
      "stratum": "pad",
      "level": "challenge"
    },
    {
      "id": "multi-cnnr-cells",
      "source": "2025/26 Resit · Q6(a)",
      "topic": "CNN & Convolution",
      "origin": "past",
      "stem": "Using the 2025/26 Resit input I and kernel K with stride 1 and NO padding, which output values of the 3×3 feature map are correct? Select all that apply. (All S(i,j) coordinates are 0-indexed.)",
      "code": null,
      "diagram": "cnnr",
      "options": [
        {
          "text": "S(0, 0) = 16",
          "correct": true,
          "why": {
            "en": "The top-left 3×3 patch I[0..2, 0..2] gives 16 (not 9, which is the padded map's S(0,0)).",
            "zh": "左上角 3×3 窗口 I[0..2, 0..2] 的结果为 16（9 是加填充后的 S(0,0)）。"
          }
        },
        {
          "text": "S(1, 1) = −4",
          "correct": true,
          "why": {
            "en": "The central no-pad patch I[1..3, 1..3] gives −4.",
            "zh": "无填充中心窗口 I[1..3, 1..3] 的结果为 −4。"
          }
        },
        {
          "text": "S(2, 2) = 10",
          "correct": true,
          "why": {
            "en": "The bottom-right no-pad patch I[2..4, 2..4] gives 10.",
            "zh": "右下角无填充窗口 I[2..4, 2..4] 的结果为 10。"
          }
        },
        {
          "text": "S(1, 2) = 9",
          "correct": false,
          "why": {
            "en": "False: S(1, 2) = 5; 9 is the no-pad S(2, 1) (and the padded map's S(0, 0)).",
            "zh": "错误：S(1, 2) = 5；9 是无填充的 S(2, 1)（也是填充输出的 S(0, 0)）。"
          }
        }
      ],
      "steps": {
        "en": [
          "With stride 1 and NO padding, each output (r,c) uses the 3×3 patch I[r..r+2, c..c+2] (no zero-padded terms); the 3×3 output is:",
          "[16, 10, 0]; [7, −4, 5]; [6, 9, 10].",
          "It is exactly the [1:4, 1:4] submatrix of the padded 5×5 output."
        ],
        "zh": [
          "stride 1、无填充时，输出 (r,c) 对应窗口 I[r..r+2, c..c+2]（没有补零项），3×3 输出为：",
          "[16, 10, 0]；[7, −4, 5]；[6, 9, 10]。",
          "它恰好是填充后 5×5 输出的 [1:4, 1:4] 子矩阵。"
        ]
      },
      "key": {
        "en": "Resit Q6 asks for NO padding: output is 3×3 with top-left window I[0..2,0..2] giving 16, and K's middle-left entry is 3 — do not confuse it with the padded 5×5 map.",
        "zh": "Resit Q6 要求无填充：输出为 3×3，左上角窗口 I[0..2,0..2] 得 16；K 的左中元素为 3，不要与填充后的 5×5 输出混淆。"
      },
      "multi": true,
      "paper": "2025/26 Resit",
      "stratum": "pad",
      "level": "challenge"
    },
    {
      "id": "multi-ext-g24-paths",
      "source": "Extended",
      "topic": "Graph Search",
      "origin": "extended",
      "stem": "Using the 2024/25 campus graph with alphabetical tie-breaking, which paths returned by the search algorithms are correct? Select all that apply.",
      "code": null,
      "diagram": "g24",
      "options": [
        {
          "text": "DFS returns S → A → C → E.",
          "correct": true,
          "why": {
            "en": "DFS follows S→A→C→E and reaches the goal E first.",
            "zh": "DFS 沿 S→A→C→E 首先到达目标 E。"
          }
        },
        {
          "text": "BFS returns S → D → E.",
          "correct": true,
          "why": {
            "en": "BFS reaches E via D with 2 edges (cost 6+5=11); the path through A and C has 3 edges.",
            "zh": "BFS 经 D 用 2 条边到达 E（代价 6+5=11），而经 A、C 需要 3 条边。"
          }
        },
        {
          "text": "A* returns S → A → C → E.",
          "correct": true,
          "why": {
            "en": "A* expands S, A, D, B, C, E and reaches E through C with total cost 2+4+2=8.",
            "zh": "A* 展开顺序 S, A, D, B, C, E，经 C 到达 E，总代价 2+4+2=8。"
          }
        },
        {
          "text": "Greedy best-first returns S → A → C → E.",
          "correct": false,
          "why": {
            "en": "False: greedy uses h only and picks D (h=1) first, giving S → D → E.",
            "zh": "错误：贪婪只看 h，先选 D(h=1)，返回 S → D → E。"
          }
        }
      ],
      "steps": {
        "en": [
          "DFS: S, A, C, E → path S → A → C → E.",
          "BFS: S, A, B, D, C, E; E's BFS parent is D → path S → D → E.",
          "Greedy: S, D, E → S → D → E; A*: S, A, D, B, C, E → S → A → C → E."
        ],
        "zh": [
          "DFS：S, A, C, E → 路径 S → A → C → E。",
          "BFS：S, A, B, D, C, E；E 的父节点为 D → 路径 S → D → E。",
          "贪婪：S, D, E → S → D → E；A*：S, A, D, B, C, E → S → A → C → E。"
        ]
      },
      "key": {
        "en": "On G24, DFS and A* find S→A→C→E (cost 8), while BFS and greedy return the 2-edge path S→D→E (cost 11).",
        "zh": "G24 上 DFS 与 A* 得 S→A→C→E（代价 8），BFS 与贪婪得 2 条边的 S→D→E（代价 11）。"
      },
      "multi": true,
      "paper": "Extended",
      "stratum": "other",
      "level": "challenge"
    },
    {
      "id": "multi-ext-g26-paths",
      "source": "Extended",
      "topic": "Graph Search",
      "origin": "extended",
      "stem": "Using the 2025/26 campus graph with alphabetical tie-breaking, which paths returned by the search algorithms are correct? Select all that apply.",
      "code": null,
      "diagram": "g26",
      "options": [
        {
          "text": "DFS returns S → A → C → D → E.",
          "correct": true,
          "why": {
            "en": "DFS goes S→A→C→D→E (D's neighbours include E, reached before backtracking).",
            "zh": "DFS 走 S→A→C→D→E（在 D 处先到 E）。"
          }
        },
        {
          "text": "BFS returns S → C → E.",
          "correct": true,
          "why": {
            "en": "C is generated at depth 1 from S (cost 5), and E is generated from C at depth 2 → 2 edges.",
            "zh": "C 在深度 1 由 S 生成（代价 5），E 由 C 在深度 2 生成 → 共 2 条边。"
          }
        },
        {
          "text": "A* returns S → C → E.",
          "correct": true,
          "why": {
            "en": "A* reaches E via C with cost 5+3=8, matching greedy's path on this graph.",
            "zh": "A* 经 C 到达 E，代价 5+3=8，与贪婪路径相同。"
          }
        },
        {
          "text": "Greedy best-first returns S → A → C → E.",
          "correct": false,
          "why": {
            "en": "False: greedy picks C (h=2) immediately after S and returns S → C → E.",
            "zh": "错误：贪婪在 S 后直接选 h=2 的 C，返回 S → C → E。"
          }
        }
      ],
      "steps": {
        "en": [
          "DFS expansion: S, A, C, D, B, E → path S → A → C → D → E.",
          "BFS expansion: S, A, B, C, D, E; E's parent is C → path S → C → E.",
          "Greedy and A* both return S → C → E (cost 5+3=8)."
        ],
        "zh": [
          "DFS 展开：S, A, C, D, B, E → 路径 S → A → C → D → E。",
          "BFS 展开：S, A, B, C, D, E；E 的父节点是 C → 路径 S → C → E。",
          "贪婪与 A* 都返回 S → C → E（代价 5+3=8）。"
        ]
      },
      "key": {
        "en": "On G26, BFS/greedy/A* all return S→C→E, whereas DFS takes the longer route S→A→C→D→E.",
        "zh": "G26 上 BFS/贪婪/A* 都返回 S→C→E，而 DFS 走更长的 S→A→C→D→E。"
      },
      "multi": true,
      "paper": "Extended",
      "stratum": "other",
      "level": "challenge"
    },
    {
      "id": "multi-ext-bn24-dsep",
      "source": "Extended",
      "topic": "Bayesian Networks",
      "origin": "extended",
      "stem": "The 2024/25 BN has edges A→C, A→D and B→D. Which independence statements are correct? Select all that apply.",
      "code": null,
      "diagram": "bn24",
      "options": [
        {
          "text": "A and B are marginally independent (A ⫫ B).",
          "correct": true,
          "why": {
            "en": "The only undirected path between A and B is A→D←B, a collider with D unobserved, which blocks the path.",
            "zh": "A 与 B 之间唯一通路是 A→D←B，D 未被观测时对撞点阻断通路。"
          }
        },
        {
          "text": "Observing D (the collider) makes A and B dependent.",
          "correct": true,
          "why": {
            "en": "Conditioning on a collider opens A→D←B, so information flows between A and B.",
            "zh": "以对撞点 D 为条件会打开 A→D←B，使 A、B 产生依赖。"
          }
        },
        {
          "text": "A and C are dependent because of the direct edge A→C.",
          "correct": true,
          "why": {
            "en": "A direct edge is always an unblocked path, so A and C cannot be independent.",
            "zh": "直连边始终是一条未被阻断的通路，因此 A、C 不独立。"
          }
        },
        {
          "text": "A and B become independent once D is observed.",
          "correct": false,
          "why": {
            "en": "False: observing the collider D does the opposite — it makes A and B dependent (explaining-away).",
            "zh": "错误：观测对撞点 D 恰好相反，会让 A、B 变得相关（解释消除效应）。"
          }
        }
      ],
      "steps": {
        "en": [
          "The skeleton path between A and B is A→D←B with D as a collider.",
          "Unobserved collider ⇒ blocked ⇒ A ⫫ B.",
          "Observed collider (or a descendant of D) ⇒ opened ⇒ A and B become dependent.",
          "A→C is a direct edge ⇒ A and C are dependent."
        ],
        "zh": [
          "A 与 B 之间的通路是 A→D←B，D 为对撞点。",
          "对撞点未观测 ⇒ 阻断 ⇒ A ⫫ B。",
          "观测对撞点（或其后代）⇒ 打开 ⇒ A、B 相关。",
          "A→C 是直连边 ⇒ A、C 相关。"
        ]
      },
      "key": {
        "en": "An unobserved collider blocks a path; observing the collider opens it (explaining away).",
        "zh": "未观测的对撞点阻断通路；观测对撞点会打开通路（解释消除）。"
      },
      "multi": true,
      "paper": "Extended",
      "stratum": "dsep",
      "level": "challenge"
    },
    {
      "id": "multi-ext-dl-pytorch",
      "source": "Extended",
      "topic": "Deep Learning Fundamentals",
      "origin": "extended",
      "stem": "For the Resit PyTorch training loop below, which statements about a correct training step are true? Select all that apply.",
      "code": "def train(epoch):\n    model.train()\n    for batch_idx, (data, target) in enumerate(train_loader):\n        output = model(data)\n        loss = criterion(output, target)\n        loss.backward()\n        optimizer.step()",
      "diagram": null,
      "options": [
        {
          "text": "`model.train()` should be active so Dropout and BatchNorm behave as in training.",
          "correct": true,
          "why": {
            "en": "Train mode enables stochastic regularisation and batch-level normalisation statistics.",
            "zh": "训练模式启用随机正则化与批次归一化统计量。"
          }
        },
        {
          "text": "`optimizer.zero_grad()` must be called before `loss.backward()`.",
          "correct": true,
          "why": {
            "en": "PyTorch accumulates gradients, so clearing old `.grad` values avoids summing past batches.",
            "zh": "PyTorch 会累加梯度，清零旧 `.grad` 才不会把历史批次梯度累加进来。"
          }
        },
        {
          "text": "`optimizer.step()` must be called after `loss.backward()`.",
          "correct": true,
          "why": {
            "en": "Parameters are updated using the freshly computed gradients from backward.",
            "zh": "参数更新需要使用 backward 刚计算出的梯度。"
          }
        },
        {
          "text": "`model.eval()` should be called once per epoch before the forward pass.",
          "correct": false,
          "why": {
            "en": "False: `model.eval()` is for evaluation/inference, not training. Correct basis: `eval()` turns off Dropout and freezes BatchNorm; `zero_grad()` prevents gradient accumulation.",
            "zh": "错误：`model.eval()` 用于评估/推理，不应该在训练每轮调用。正确依据：`eval()` 关闭 Dropout 并冻结 BatchNorm；`zero_grad()` 防止梯度累加。"
          }
        }
      ],
      "steps": {
        "en": [
          "Correct training order: `model.train()` → forward → `loss` → `optimizer.zero_grad()` → `loss.backward()` → `optimizer.step()`.",
          "`eval()` turns off Dropout and freezes BatchNorm; `zero_grad()` prevents gradient accumulation."
        ],
        "zh": [
          "正确训练顺序：`model.train()` → 前向 → `loss` → `optimizer.zero_grad()` → `loss.backward()` → `optimizer.step()`。",
          "`eval()` 关闭 Dropout 并冻结 BatchNorm；`zero_grad()` 防止梯度累加。"
        ]
      },
      "key": {
        "en": "train() → forward → loss → zero_grad() → backward() → step(); eval() belongs to inference.",
        "zh": "train() → 前向 → loss → zero_grad() → backward() → step()；eval() 属于推理阶段。"
      },
      "multi": true,
      "paper": "Extended",
      "stratum": "pytorch",
      "level": "challenge"
    },
    {
      "id": "multi-ext-bp-rules",
      "source": "Extended",
      "topic": "Backpropagation",
      "origin": "extended",
      "stem": "Which local-derivative rules used in the three papers' computation graphs are correct? Select all that apply.",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "For `exp(u)`, d(exp(u))/du = exp(u).",
          "correct": true,
          "why": {
            "en": "The derivative of the exponential equals its own forward output.",
            "zh": "指数函数的导数等于它自身的前向输出。"
          }
        },
        {
          "text": "For `1/x`, d(1/x)/dx = −1/x².",
          "correct": true,
          "why": {
            "en": "Rewriting x⁻¹ gives derivative −x⁻² = −1/x².",
            "zh": "将 1/x 写成 x⁻¹，导数为 −x⁻² = −1/x²。"
          }
        },
        {
          "text": "For ReLU(u) = max(0, u), the derivative is 1 for u > 0 and 0 for u < 0.",
          "correct": true,
          "why": {
            "en": "ReLU is linear with slope 1 on the positive side and flat (slope 0) on the negative side.",
            "zh": "ReLU 在正半轴斜率 1，在负半轴平坦（斜率 0）。"
          }
        },
        {
          "text": "An addition node multiplies the upstream gradient by the sum of its two inputs.",
          "correct": false,
          "why": {
            "en": "False: addition has local derivative 1 on each input, so it copies the upstream gradient.",
            "zh": "错误：加法对各输入的局部导数为 1，直接复制上游梯度。"
          }
        }
      ],
      "steps": {
        "en": [
          "exp' = exp(u); (1/x)' = −1/x²; ReLU'(u) = 1 (u>0), 0 (u<0).",
          "Addition and subtraction copy gradients with local derivative 1 on each branch.",
          "Multiplication p = x·y sends upstream × y to x and upstream × x to y."
        ],
        "zh": [
          "exp'=exp(u)；(1/x)'=−1/x²；ReLU'(u)=1 (u>0)、0 (u<0)。",
          "加减法以局部导数 1 把梯度复制给每条分支。",
          "乘法 p=x·y 将上游梯度×y 传给 x、×x 传给 y。"
        ]
      },
      "key": {
        "en": "Know the four local derivatives: exp, reciprocal, ReLU and add/multiply routing.",
        "zh": "掌握四个局部导数：exp、倒数、ReLU，以及加法/乘法的梯度分流规则。"
      },
      "multi": true,
      "paper": "Extended",
      "stratum": "deriv",
      "level": "challenge"
    },
    {
      "id": "multi-ext-cnn-dims",
      "source": "Extended",
      "topic": "CNN & Convolution",
      "origin": "extended",
      "stem": "For the 5×5 inputs and 3×3 kernels used across the three papers (stride 1), which statements about dimensions and parameters are correct? Select all that apply.",
      "code": null,
      "diagram": "cnn24",
      "options": [
        {
          "text": "With padding 1, a 5×5 input produces a 5×5 output.",
          "correct": true,
          "why": {
            "en": "(5 + 2×1 − 3)/1 + 1 = 5 in each dimension.",
            "zh": "每维 (5 + 2×1 − 3)/1 + 1 = 5，故输出 5×5。"
          }
        },
        {
          "text": "With no padding, a 5×5 input produces a 3×3 output.",
          "correct": true,
          "why": {
            "en": "(5 − 3)/1 + 1 = 3 in each dimension.",
            "zh": "每维 (5 − 3)/1 + 1 = 3，故输出 3×3。"
          }
        },
        {
          "text": "A single 3×3 kernel has 9 learnable weights (10 including one bias).",
          "correct": true,
          "why": {
            "en": "3 × 3 = 9 kernel entries plus 1 scalar bias = 10 parameters if a bias is used.",
            "zh": "3×3 = 9 个核权重，若含 1 个标量偏置则为 10 个参数。"
          }
        },
        {
          "text": "Adding padding 1 with stride 1 shrinks a 5×5 output to 3×3.",
          "correct": false,
          "why": {
            "en": "False: padding 1 preserves the 5×5 size; shrinking to 3×3 happens WITHOUT padding.",
            "zh": "错误：填充 1 保持 5×5；缩小为 3×3 是无填充时的结果。"
          }
        }
      ],
      "steps": {
        "en": [
          "Output size = (n + 2p − k)/s + 1.",
          "n=5, k=3, s=1: p=1 → 5×5; p=0 → 3×3.",
          "One 3×3 kernel = 9 weights (+1 bias = 10 parameters)."
        ],
        "zh": [
          "输出尺寸 = (n + 2p − k)/s + 1。",
          "n=5, k=3, s=1：p=1 → 5×5；p=0 → 3×3。",
          "单个 3×3 卷积核 = 9 个权重（含偏置共 10 个参数）。"
        ]
      },
      "key": {
        "en": "Padding 1 keeps spatial size for k=3, s=1; no padding shrinks 5×5 to 3×3.",
        "zh": "k=3、s=1 时填充 1 保持尺寸；无填充时 5×5 缩小为 3×3。"
      },
      "multi": true,
      "paper": "Extended",
      "stratum": "dim",
      "level": "challenge"
    },
    {
      "id": "cov24-q1-visited",
      "source": "2024/25 Final · Q1",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "The 2024/25 Q1 instruction states that in graph search each state is expanded only once. What is the purpose of this rule?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "A visited (closed) set prevents re-expanding cycles such as S–A–S or E–S–E, guaranteeing termination on finite graphs.",
          "correct": true,
          "why": {
            "en": "Graph search keeps a closed set of expanded states; skipping already-expanded states avoids infinite loops on cyclic graphs and bounds work by |V|.",
            "zh": "图搜索维护已展开集合（closed set），跳过已展开状态可避免环上的死循环，并将展开次数限制在节点数 |V| 内。"
          }
        },
        {
          "text": "It makes DFS always find the cheapest path.",
          "correct": false,
          "why": {
            "en": "A visited set prevents revisiting but does not make DFS cost-optimal. Correct basis: With graph search, each state is expanded at most once.",
            "zh": "visited 只防止重复展开，不能让 DFS 保证代价最优。正确依据：图搜索中每个状态最多展开一次。"
          }
        },
        {
          "text": "It forces every edge weight to be 1.",
          "correct": false,
          "why": {
            "en": "Edge weights are given on the graph and are unchanged by the visited rule. Correct basis: With graph search, each state is expanded at most once.",
            "zh": "边权由题目给定，与是否已访问无关。正确依据：图搜索中每个状态最多展开一次。"
          }
        },
        {
          "text": "It removes the need for a priority queue in A*.",
          "correct": false,
          "why": {
            "en": "A* still requires a priority queue ordered by f = g + h. Correct basis: With graph search, each state is expanded at most once.",
            "zh": "A* 仍需按 f=g+h 排序的优先队列。正确依据：图搜索中每个状态最多展开一次。"
          }
        }
      ],
      "steps": {
        "en": [
          "Without a visited set, a cycle like S→A→S could be expanded forever.",
          "With graph search, each state is expanded at most once."
        ],
        "zh": [
          "若没有 visited 集合，S→A→S 这样的环会导致无限展开。",
          "图搜索中每个状态最多展开一次。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "other",
      "level": "exam"
    },
    {
      "id": "cov24-q1-astar-second",
      "source": "2024/25 Final · Q1(4)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "On the 2024/25 campus graph, A* expands S then A. Which node is expanded third (i.e. next after A)?",
      "code": null,
      "diagram": "g24",
      "options": [
        {
          "text": "D — after expanding A, the frontier has D (f=7), B (f=8) and C (f=8), so D has the smallest f.",
          "correct": true,
          "why": {
            "en": "g(D)=6, h(D)=1 → f(D)=7; g(B)=3, h(B)=5 → f(B)=8; via A, g(C)=6, h(C)=2 → f(C)=8; E via C is not yet generated when A is expanded. So D (f=7) is next.",
            "zh": "g(D)=6, h(D)=1 → f(D)=7；g(B)=3, h(B)=5 → f(B)=8；经 A 有 g(C)=6, h(C)=2 → f(C)=8；展开 A 时尚未生成 E。因此 f 最小的 D 先展开。"
          }
        },
        {
          "text": "B (f = 8)",
          "correct": false,
          "why": {
            "en": "B has f=8, larger than D's 7.",
            "zh": "B 的 f=8，大于 D 的 7。"
          }
        },
        {
          "text": "C (f = 8)",
          "correct": false,
          "why": {
            "en": "C via A has f=8, larger than D's 7; ties are only broken when f is equal.",
            "zh": "经 A 生成的 C 的 f=8；字母序只在 f 相等时才使用。"
          }
        },
        {
          "text": "E (f = 8)",
          "correct": false,
          "why": {
            "en": "E via C (f=8) is only generated when C is expanded, which is after D.",
            "zh": "E 需先展开 C 才会生成，而 C 在 D 之后才展开。"
          }
        }
      ],
      "steps": {
        "en": [
          "After S and A: frontier = {D: 6+1=7, B: 3+5=8, C: (2+4)+2=8}.",
          "Minimum f is D (7), so the expansion order begins S, A, D, ..."
        ],
        "zh": [
          "展开 S、A 后，前沿为 {D:7, B:8, C:8}。",
          "最小 f 为 D(7)，故顺序以 S, A, D 开头。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "astar",
      "level": "exam"
    },
    {
      "id": "cov24-q1-h-admissible",
      "source": "2024/25 Final · Q1(3)-(4)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "For the 2024/25 campus graph, is the heuristic h admissible (h(n) ≤ true minimum cost from n to goal E)?",
      "code": null,
      "diagram": "g24",
      "options": [
        {
          "text": "Yes — every h(n) is at most the true shortest distance to E (e.g. h(S)=6 ≤ 8, h(A)=2 ≤ 6, h(B)=5 ≤ 9, h(C)=2 ≤ 2, h(D)=1 ≤ 5).",
          "correct": true,
          "why": {
            "en": "Admissibility compares h(n) with the true remaining shortest-path cost h*(n), not with a single edge. Shortest costs to E are S:8, A:6, B:7, C:2, D:5, E:0, all ≥ the given h.",
            "zh": "可采纳性是拿 h(n) 与到目标的真实最短剩余代价 h*(n) 比较，而不是与单条边权比较。到 E 的真实最短代价为 S:8、A:6、B:7、C:2、D:5、E:0，均不小于给定 h。"
          }
        },
        {
          "text": "No, because h(S)=6 is larger than the edge cost S→A=2.",
          "correct": false,
          "why": {
            "en": "Comparing h(S) with one edge cost confuses h* with an edge weight. Correct basis: Compare: h(S)=6≤8, h(A)=2≤6, h(B)=5≤9, h(C)=2≤2, h(D)=1≤5 ⇒ all h(n) ≤ h*(n), so h is admissible.",
            "zh": "把 h(S) 与单条边权比较是混淆了 h* 与边权。正确依据：逐点比较：h(S)=6≤8、h(A)=2≤6、h(B)=5≤9、h(C)=2≤2、h(D)=1≤5 ⇒ 全部满足 h(n)≤h*(n)，故可采纳。"
          }
        },
        {
          "text": "No, because h(E)=0 is not positive.",
          "correct": false,
          "why": {
            "en": "A goal must have h(E)=0; this is required, not a violation.",
            "zh": "目标节点必须满足 h(E)=0，这是要求而非违规。"
          }
        },
        {
          "text": "Admissibility can only be checked if all edge costs are equal.",
          "correct": false,
          "why": {
            "en": "Admissibility is defined for arbitrary non-negative edge costs. Correct basis: Compare: h(S)=6≤8, h(A)=2≤6, h(B)=5≤9, h(C)=2≤2, h(D)=1≤5 ⇒ all h(n) ≤ h*(n), so h is admissible.",
            "zh": "可采纳性适用于任意非负边权，不要求边权相等。正确依据：逐点比较：h(S)=6≤8、h(A)=2≤6、h(B)=5≤9、h(C)=2≤2、h(D)=1≤5 ⇒ 全部满足 h(n)≤h*(n)，故可采纳。"
          }
        }
      ],
      "steps": {
        "en": [
          "Shortest distances to E: E=0, C=2, D=5, A=2+4+2=6, B=min(4+5=9, 3+2+4+2=11)=9, S=min(2+4+2=8, 6+5=11)=8.",
          "Compare: h(S)=6≤8, h(A)=2≤6, h(B)=5≤9, h(C)=2≤2, h(D)=1≤5 ⇒ all h(n) ≤ h*(n), so h is admissible."
        ],
        "zh": [
          "到 E 的真实最短距离：E=0，C=2，D=5，A=2+4+2=6，B=min(4+5,3+2+4+2)=9，S=min(2+4+2,6+5)=8。",
          "逐点比较：h(S)=6≤8、h(A)=2≤6、h(B)=5≤9、h(C)=2≤2、h(D)=1≤5 ⇒ 全部满足 h(n)≤h*(n)，故可采纳。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "heuristic",
      "level": "exam"
    },
    {
      "id": "cov24-q1-h-consistency",
      "source": "2024/25 Final · Q1(3)-(4)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "Check consistency h(n) ≤ c(n,n') + h(n') on edge S → A (cost 2) of the 2024/25 graph, where h(S)=6 and h(A)=2. Does consistency hold on this edge?",
      "code": null,
      "diagram": "g24",
      "options": [
        {
          "text": "No — 6 > 2 + 2 = 4, so the heuristic is admissible but NOT consistent on this edge.",
          "correct": true,
          "why": {
            "en": "Consistency requires h(S) ≤ c(S,A) + h(A) = 2 + 2 = 4; since 6 > 4 it fails on S→A. Admissibility does not imply consistency.",
            "zh": "一致性要求 h(S) ≤ c(S,A)+h(A) = 2+2 = 4；因为 6 > 4，该边不满足一致性。可采纳性并不能推出一致性。"
          }
        },
        {
          "text": "Yes, because 6 ≤ 2 + 2 = 4.",
          "correct": false,
          "why": {
            "en": "6 is greater than 4, not less or equal.",
            "zh": "6 > 4，不满足 ≤。"
          }
        },
        {
          "text": "Yes, because h is admissible everywhere.",
          "correct": false,
          "why": {
            "en": "Admissible does not guarantee consistent — S→A is a counterexample. Correct basis: On S→A: 6 ≤ 2 + 2 = 4 is false.",
            "zh": "可采纳不保证一致；S→A 正是反例。正确依据：在 S→A 上：6 ≤ 2+2=4 不成立。"
          }
        },
        {
          "text": "No, because h(A) must equal 0.",
          "correct": false,
          "why": {
            "en": "Only the goal needs h=0; h(A) need not be 0.",
            "zh": "只有目标节点要求 h=0，h(A) 不必为 0。"
          }
        }
      ],
      "steps": {
        "en": [
          "Consistency condition: h(n) ≤ c(n,n') + h(n').",
          "On S→A: 6 ≤ 2 + 2 = 4 is false."
        ],
        "zh": [
          "一致性条件：h(n) ≤ c(n,n')+h(n')。",
          "在 S→A 上：6 ≤ 2+2=4 不成立。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "edge",
      "level": "exam"
    },
    {
      "id": "cov24-q1-bfs-vs-dfs-cost",
      "source": "2024/25 Final · Q1(1)-(2)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "On the 2024/25 graph, BFS returns S → D → E (cost 6+5=11) while DFS returns S → A → C → E (cost 2+4+2=8). Which conclusion is correct?",
      "code": null,
      "diagram": "g24",
      "options": [
        {
          "text": "BFS is optimal in number of edges (fewest hops) but not in total edge cost on weighted graphs.",
          "correct": true,
          "why": {
            "en": "BFS uses only hop count as depth, so with unequal edge weights it can return a 2-edge path costing 11 while a 3-edge path costs 8. Neither DFS nor BFS guarantees minimum cost on weighted graphs.",
            "zh": "BFS 只按边数分层，边权不等时可能返回 2 条边却代价 11 的路径，而 3 条边的路径仅需 8。DFS 与 BFS 在带权图上都不保证代价最优。"
          }
        },
        {
          "text": "DFS is cost-optimal because it returned cost 8.",
          "correct": false,
          "why": {
            "en": "DFS happened to find the cheaper path here, but gives no general guarantee. Correct basis: BFS minimises edge count; A* (f=g+h) finds the cost-8 optimal path.",
            "zh": "DFS 这次恰好找到更便宜的路径，但没有一般性保证。正确依据：BFS 最小化边数；A*（f=g+h）才找到代价 8 的最优路径。"
          }
        },
        {
          "text": "BFS is always cost-optimal on any graph.",
          "correct": false,
          "why": {
            "en": "Uniform-cost search / A* with admissible h gives cost optimality, not plain BFS.",
            "zh": "带权图上保证代价最优的是一致代价搜索或可采纳 h 的 A*，不是普通 BFS。"
          }
        },
        {
          "text": "Both paths have the same total cost.",
          "correct": false,
          "why": {
            "en": "11 ≠ 8; the costs differ.",
            "zh": "11 ≠ 8，两条路径代价不同。"
          }
        }
      ],
      "steps": {
        "en": [
          "BFS path S→D→E: 2 edges, cost 11; DFS path S→A→C→E: 3 edges, cost 8.",
          "BFS minimises edge count; A* (f=g+h) finds the cost-8 optimal path."
        ],
        "zh": [
          "BFS 的 S→D→E：2 条边、代价 11；DFS 的 S→A→C→E：3 条边、代价 8。",
          "BFS 最小化边数；A*（f=g+h）才找到代价 8 的最优路径。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "dfs",
      "level": "exam"
    },
    {
      "id": "cov26-q1-dfs-order",
      "source": "2025/26 Final · Q1(1)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "Using the 2025/26 campus graph and alphabetical tie-breaking, what is the expansion order of depth-first search (DFS), starting at S and stopping at goal E?",
      "code": null,
      "diagram": "g26",
      "options": [
        {
          "text": "S, A, C, D, B, E",
          "correct": true,
          "why": {
            "en": "DFS from S picks A first; from A it picks C; from C alphabetical order gives D before E, so D is expanded; D's new neighbour B is expanded; finally E.",
            "zh": "DFS 从 S 先到 A，再到 C；在 C 处按字母序先展开 D（而非直接到 E）；D 引出 B，最后展开 E。"
          }
        },
        {
          "text": "S, A, C, E, B, D",
          "correct": false,
          "why": {
            "en": "S, A, C, E, B, D skips D at C — alphabetical order puts D before E. Correct basis: DFS expands S, A, C, D, B in that order, then backtracks to expand E.",
            "zh": "S, A, C, E, B, D 在 C 处跳过了 D；字母序 D 在 E 之前。正确依据：DFS 依次展开 S、A、C、D、B，回溯后再展开 E。"
          }
        },
        {
          "text": "S, A, B, C, D, E",
          "correct": false,
          "why": {
            "en": "S, A, B, C, D, E expands B before C, but A's successor is only C. Correct basis: DFS expands S, A, C, D, B in that order, then backtracks to expand E.",
            "zh": "S, A, B, C, D, E 在 A 处选了 B，但 A 的后继只有 C。正确依据：DFS 依次展开 S、A、C、D、B，回溯后再展开 E。"
          }
        },
        {
          "text": "S, C, A, B, D, E",
          "correct": false,
          "why": {
            "en": "S, C, A, B, D, E does not follow alphabetical order at S (A < C). Correct basis: DFS expands S, A, C, D, B in that order, then backtracks to expand E.",
            "zh": "S, C, A, B, D, E 在 S 处违反字母序（A < C）。正确依据：DFS 依次展开 S、A、C、D、B，回溯后再展开 E。"
          }
        }
      ],
      "steps": {
        "en": [
          "Neighbours sorted alphabetically: S:[A,B,C], A:[C], C:[A,D,E,S], D:[B,C,E], B:[D,S].",
          "DFS expands S, A, C, D, B in that order, then backtracks to expand E."
        ],
        "zh": [
          "按字母序排列邻居：S:[A,B,C]，A:[C]，C:[A,D,E,S]，D:[B,C,E]，B:[D,S]。",
          "DFS 依次展开 S、A、C、D、B，回溯后再展开 E。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "dfs",
      "level": "exam"
    },
    {
      "id": "cov26-q1-dfs-path",
      "source": "2025/26 Final · Q1(1)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "Which path does DFS return on the 2025/26 campus graph (alphabetical tie-breaking, start S, goal E)?",
      "code": null,
      "diagram": "g26",
      "options": [
        {
          "text": "S → A → C → D → E",
          "correct": true,
          "why": {
            "en": "DFS reaches E for the first time while expanding D's neighbours (after B), so the parent chain is E ← D ← C ← A ← S, giving S → A → C → D → E.",
            "zh": "DFS 在展开 D 的邻居时才首次到达 E，父指针链为 E ← D ← C ← A ← S，因此返回 S → A → C → D → E。"
          }
        },
        {
          "text": "S → C → E",
          "correct": false,
          "why": {
            "en": "S → C → E is the greedy/A* path, not DFS (D is alphabetically before E at C).",
            "zh": "S → C → E 是贪婪/A* 的路径；在 C 处 D 的字母序在 E 之前。"
          }
        },
        {
          "text": "S → A → C → E",
          "correct": false,
          "why": {
            "en": "S → A → C → E treats E as chosen before D at C, violating alphabetical order.",
            "zh": "S → A → C → E 在 C 处先选 E 而跳过 D，违反字母序。"
          }
        },
        {
          "text": "S → B → D → E",
          "correct": false,
          "why": {
            "en": "S → B → D → E is not DFS since A < B at S. Correct basis: Parent chain: S→A→C→D→E.",
            "zh": "S → B → D → E 不符合 S 处 A < B 的字母序。正确依据：父指针链即 S→A→C→D→E。"
          }
        }
      ],
      "steps": {
        "en": [
          "DFS expansion order is S, A, C, D, B, E; E is discovered from D.",
          "Parent chain: S→A→C→D→E."
        ],
        "zh": [
          "DFS 展开顺序为 S, A, C, D, B, E；E 由 D 发现。",
          "父指针链即 S→A→C→D→E。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "dfs",
      "level": "exam"
    },
    {
      "id": "cov26-q1-greedy-order",
      "source": "2025/26 Final · Q1(2)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "On the 2025/26 campus graph, what is the expansion order of greedy best-first search (priority h only, alphabetical tie-break, stop at E)?",
      "code": null,
      "diagram": "g26",
      "options": [
        {
          "text": "S, C, E",
          "correct": true,
          "why": {
            "en": "From S, successors have h(A)=3, h(B)=4, h(C)=2, so C (smallest h) is chosen; C's successor E has h=0, so E is next.",
            "zh": "从 S 出发，后继的 h 值为 h(A)=3、h(B)=4、h(C)=2，故选 h 最小的 C；C 的后继 E 的 h=0，随即展开 E。"
          }
        },
        {
          "text": "S, A, B, C, D, E",
          "correct": false,
          "why": {
            "en": "S, A, B, C, D, E is not greedy (A has h=3 > C's 2).",
            "zh": "S, A, B, C, D, E 不是贪婪顺序（A 的 h=3 大于 C 的 2）。"
          }
        },
        {
          "text": "S, A, C, D, B, E",
          "correct": false,
          "why": {
            "en": "S, A, C, D, B, E is DFS's order, not greedy's. Correct basis: Greedy: S → C (h=2 smallest among A/B/C) → E (h=0).",
            "zh": "S, A, C, D, B, E 是 DFS 的顺序。正确依据：贪婪：S → C（A/B/C 中 h=2 最小）→ E（h=0）。"
          }
        },
        {
          "text": "S, B, C, D, E",
          "correct": false,
          "why": {
            "en": "S, B, C, D, E puts B (h=4) before C (h=2).",
            "zh": "S, B, C, D, E 把 h=4 的 B 排在 h=2 的 C 前面。"
          }
        }
      ],
      "steps": {
        "en": [
          "h values on G26: S=5, A=3, B=4, C=2, D=1, E=0.",
          "Greedy: S → C (h=2 smallest among A/B/C) → E (h=0)."
        ],
        "zh": [
          "G26 的 h 值：S=5, A=3, B=4, C=2, D=1, E=0。",
          "贪婪：S → C（A/B/C 中 h=2 最小）→ E（h=0）。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "greedy",
      "level": "exam"
    },
    {
      "id": "cov26-q1-astar-order",
      "source": "2025/26 Final · Q1(3)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "On the 2025/26 campus graph, what is the expansion order of A* (priority f = g + h, alphabetical tie-break, stop at E)?",
      "code": null,
      "diagram": "g26",
      "options": [
        {
          "text": "S, A, B, C, D, E",
          "correct": true,
          "why": {
            "en": "Expand A first (f=5). Its frontier is B(7) and C(7) — C has g=5 both directly from S and via A, so f(C)=7 either way. Alphabetical tie-break selects B before C; expanding B then adds D(f=7), so the order is S, A, B, C, D, E.",
            "zh": "先展开 A（f=5）。此时前沿为 B(7) 与 C(7)（C 经 S 或经 A 都是 g=5，f=7）；按字母序平局先选 B，展开 B 后才产生 D(f=7)，因此顺序为 S, A, B, C, D, E。"
          }
        },
        {
          "text": "S, C, E",
          "correct": false,
          "why": {
            "en": "S, C, E is greedy best-first (priority h only): it ignores accumulated cost g, so it jumps straight to the lowest-h neighbour C.",
            "zh": "S, C, E 是贪婪最佳优先（只按 h 排序，忽略累计代价 g），所以直接跳到 h 最小的邻居 C。"
          }
        },
        {
          "text": "S, A, C, D, B, E",
          "correct": false,
          "why": {
            "en": "S, A, C, D, B, E is the DFS order (deepest-first with alphabetical tie-break), not A* — it ignores f = g + h and does not stop at E before backtracking to B.",
            "zh": "S, A, C, D, B, E 是 DFS 顺序（深度优先 + 字母序平局），它不看 f=g+h，而且到 E 前还回溯去展开 B。"
          }
        },
        {
          "text": "S, A, D, B, C, E",
          "correct": false,
          "why": {
            "en": "S, A, D, B, C, E is the 2024/25 A* order; on the 2025/26 graph D only enters the frontier after B is expanded (g(D)=3+3=6, f(D)=7).",
            "zh": "S, A, D, B, C, E 是 2024/25 卷的 A* 顺序；在 2025/26 图中，D 要在展开 B 之后才进入前沿（g(D)=3+3=6, f(D)=7）。"
          }
        }
      ],
      "steps": {
        "en": [
          "Start S (g=0, h=5, f=5) → successors A(f=2+3=5), B(f=3+4=7), C(f=5+2=7); smallest f is A.",
          "Expand A (g=2): C via A has g=2+3=5, f=5+2=7 (same as direct S→C), so the frontier is B(f=7) and C(f=7).",
          "Ties are resolved alphabetically (the exam's rule), so B is expanded next: B(g=3) generates D with g=3+3=6, f=6+1=7.",
          "Frontier now C(f=7), D(f=7) → C wins alphabetically; C generates E with g=5+3=8, f=8.",
          "Frontier D(f=7), E(f=8) → expand D, then E (f=8) and stop: S, A, B, C, D, E."
        ],
        "zh": [
          "从 S（g=0, h=5, f=5）出发：A(f=2+3=5)、B(f=3+4=7)、C(f=5+2=7)，f 最小的是 A。",
          "展开 A（g=2）：经 A 到 C 得 g=2+3=5、f=7，与直接 S→C 相同，前沿为 B(7)、C(7)。",
          "按原卷字母序平局规则先展开 B：B(g=3) 产生 D，g=3+3=6、f=6+1=7。",
          "此时前沿 C(7)、D(7)，按字母序选 C；C 产生 E，g=5+3=8、f=8。",
          "前沿 D(7)、E(8)：先展开 D，再展开 E（f=8）并停止，故顺序为 S, A, B, C, D, E。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "astar",
      "level": "challenge"
    },
    {
      "id": "cov26-q1-astar-path",
      "source": "2025/26 Final · Q1(3)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "Which path does A* return on the 2025/26 campus graph?",
      "code": null,
      "diagram": "g26",
      "options": [
        {
          "text": "S → C → E",
          "correct": true,
          "why": {
            "en": "A* first reaches E from C with g=5+3=8 and f=8; expanding E terminates with parent chain E ← C ← S. Note S→A→C→E also costs 8, but C's first parent is S (f=7 ties resolved alphabetically before A→C is generated).",
            "zh": "A* 从 C 首次到达 E（g=5+3=8，f=8）；父指针链为 E ← C ← S。尽管 S→A→C→E 代价同为 8，C 的首次生成来自 S，且 A* 在到 E 前不会重开已关闭节点。"
          }
        },
        {
          "text": "S → A → C → D → E",
          "correct": false,
          "why": {
            "en": "S → A → C → D → E is DFS's path (cost 2+3+2+4=11).",
            "zh": "S → A → C → D → E 是 DFS 路径（代价 11）。"
          }
        },
        {
          "text": "S → A → C → E",
          "correct": false,
          "why": {
            "en": "S → A → C → E has the same cost 8, but C is generated via S first, so E's parent is C via S.",
            "zh": "S → A → C → E 虽同为代价 8，但 C 先由 S 生成，故 E 的父链经 S→C。"
          }
        },
        {
          "text": "S → B → D → E",
          "correct": false,
          "why": {
            "en": "S → B → D → E costs 3+3+4=10, not chosen.",
            "zh": "S → B → D → E 代价 10，不是 A* 结果。"
          }
        }
      ],
      "steps": {
        "en": [
          "A* expansion order on G26: S, A, B, C, D, E; E is reached from C.",
          "C's parent is S (g=5), so the returned path is S → C → E (cost 8)."
        ],
        "zh": [
          "G26 上 A* 顺序为 S, A, B, C, D, E；E 由 C 到达。",
          "C 的父节点为 S（g=5），所以返回 S → C → E（代价 8）。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "astar",
      "level": "exam"
    },
    {
      "id": "cov26-q1-h-consistent",
      "source": "2025/26 Final · Q1(3)-(4)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "On the 2025/26 campus graph, does h satisfy consistency h(n) ≤ c(n,n') + h(n') on every edge?",
      "code": null,
      "diagram": "g26",
      "options": [
        {
          "text": "Yes — e.g. S→A: 5 ≤ 2+3=5, S→B: 5 ≤ 3+4=7, A→C: 3 ≤ 3+2=5, C→D: 2 ≤ 2+1=3, D→E: 1 ≤ 4+0=4.",
          "correct": true,
          "why": {
            "en": "Checking every directed edge of the undirected graph gives h(u) ≤ c(u,v)+h(v) in all cases, so h is consistent (and therefore also admissible). A* with a consistent h never needs to reopen a closed node.",
            "zh": "逐条检查无向图的两个方向均满足 h(u) ≤ c(u,v)+h(v)，故 h 是一致的（从而也可采纳）；一致启发式下 A* 无需重开已关闭节点。"
          }
        },
        {
          "text": "No, because S→A has 5 > 2+3=5.",
          "correct": false,
          "why": {
            "en": "5 ≤ 5 holds with equality.",
            "zh": "5 ≤ 5 取等号成立。"
          }
        },
        {
          "text": "No, because h(E)=0 violates consistency.",
          "correct": false,
          "why": {
            "en": "A goal node must have h(E)=0; that is required.",
            "zh": "目标节点必须 h(E)=0。"
          }
        },
        {
          "text": "Consistency cannot hold for an undirected graph.",
          "correct": false,
          "why": {
            "en": "Consistency is well-defined on undirected graphs (checked per direction). Correct basis: All edges on G26 pass (e.g. S→A equality 5=2+3), so A* is guaranteed cost-optimal.",
            "zh": "无向图同样可逐方向检验一致性。正确依据：G26 所有边均通过（如 S→A 取等号 5=2+3），故 A* 保证代价最优。"
          }
        }
      ],
      "steps": {
        "en": [
          "Consistency: h(n) ≤ c(n,n') + h(n') for every edge.",
          "All edges on G26 pass (e.g. S→A equality 5=2+3), so A* is guaranteed cost-optimal."
        ],
        "zh": [
          "一致性要求每条边满足 h(n) ≤ c(n,n')+h(n')。",
          "G26 所有边均通过（如 S→A 取等号 5=2+3），故 A* 保证代价最优。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "edge",
      "level": "exam"
    },
    {
      "id": "cov26-q1-greedy-vs-astar",
      "source": "2025/26 Final · Q1(2)-(4)",
      "topic": "Graph Search",
      "origin": "past",
      "stem": "On the 2025/26 graph, greedy search expands C immediately after S while A* expands A first. Why?",
      "code": null,
      "diagram": "g26",
      "options": [
        {
          "text": "Greedy ranks only by h (C has h=2, smallest), whereas A* ranks by f=g+h (A has 2+3=5 < C's 5+2=7).",
          "correct": true,
          "why": {
            "en": "From S: greedy picks min h among A(3), B(4), C(2) → C. A* picks min f: A(2+3=5), B(3+4=7), C(5+2=7) → A.",
            "zh": "从 S 出发：贪婪按最小 h 选 A(3)、B(4)、C(2) 中的 C；A* 按最小 f 选 A(5)、B(7)、C(7) 中的 A。"
          }
        },
        {
          "text": "A* ignores h and uses only g.",
          "correct": false,
          "why": {
            "en": "A* uses both g and h. Correct basis: S's successors: A(f=5), B(f=7), C(f=7); A wins under A*, C wins under greedy (h=2).",
            "zh": "A* 同时使用 g 和 h。正确依据：S 的后继：A 的 f=5、B 的 f=7、C 的 f=7；A* 选 A，贪婪选 h 最小的 C。"
          }
        },
        {
          "text": "Greedy uses f=g+h while A* uses h only.",
          "correct": false,
          "why": {
            "en": "The roles are reversed: greedy uses h, A* uses f=g+h. Correct basis: S's successors: A(f=5), B(f=7), C(f=7); A wins under A*, C wins under greedy (h=2).",
            "zh": "两者角色相反：贪婪用 h，A* 用 f=g+h。正确依据：S 的后继：A 的 f=5、B 的 f=7、C 的 f=7；A* 选 A，贪婪选 h 最小的 C。"
          }
        },
        {
          "text": "A* always picks the alphabetically first successor regardless of costs.",
          "correct": false,
          "why": {
            "en": "Alphabetical order only breaks ties in f or h. Correct basis: S's successors: A(f=5), B(f=7), C(f=7); A wins under A*, C wins under greedy (h=2).",
            "zh": "字母序只用于同分时的平局。正确依据：S 的后继：A 的 f=5、B 的 f=7、C 的 f=7；A* 选 A，贪婪选 h 最小的 C。"
          }
        }
      ],
      "steps": {
        "en": [
          "Greedy priority = h(n); A* priority = g(n) + h(n).",
          "S's successors: A(f=5), B(f=7), C(f=7); A wins under A*, C wins under greedy (h=2)."
        ],
        "zh": [
          "贪婪优先级为 h(n)，A* 优先级为 g(n)+h(n)。",
          "S 的后继：A 的 f=5、B 的 f=7、C 的 f=7；A* 选 A，贪婪选 h 最小的 C。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "greedy",
      "level": "exam"
    },
    {
      "id": "cov24-q2-topo-order",
      "source": "2024/25 Final · Q2.1(a)",
      "topic": "Bayesian Networks",
      "origin": "past",
      "stem": "For the factorisation P(A) P(B) P(C | A, B) P(D | C) P(E | B, C), which is a valid topological order of the resulting Bayesian Network?",
      "code": null,
      "diagram": "bn24",
      "options": [
        {
          "text": "A, B, C, D, E",
          "correct": true,
          "why": {
            "en": "Parents must precede children: A,B are roots; C needs A,B; D needs C; E needs B,C. So A,B → C → D,E is topological; A, B, C, D, E is one valid linearisation.",
            "zh": "父母必须在子女之前：A、B 为根；C 依赖 A、B；D 依赖 C；E 依赖 B、C。因此 A,B → C → D,E，A, B, C, D, E 是合法拓扑序。"
          }
        },
        {
          "text": "C, A, B, D, E",
          "correct": false,
          "why": {
            "en": "C cannot appear before its parents A and B. Correct basis: A DAG's topological order puts every parent before its children.",
            "zh": "C 不能排在父母 A、B 之前。正确依据：DAG 的拓扑序要求每条弧的起点在终点之前。"
          }
        },
        {
          "text": "A, B, D, C, E",
          "correct": false,
          "why": {
            "en": "D needs C as a parent, so D cannot precede C. Correct basis: A DAG's topological order puts every parent before its children.",
            "zh": "D 的父母是 C，故 D 不能在 C 前。正确依据：DAG 的拓扑序要求每条弧的起点在终点之前。"
          }
        },
        {
          "text": "B, E, C, D, A",
          "correct": false,
          "why": {
            "en": "E needs B and C; A and B are roots and cannot appear after children. Correct basis: A DAG's topological order puts every parent before its children.",
            "zh": "E 依赖 B、C；A、B 是根节点，不能出现在子节点之后。正确依据：DAG 的拓扑序要求每条弧的起点在终点之前。"
          }
        }
      ],
      "steps": {
        "en": [
          "Arcs: A→C, B→C, C→D, B→E, C→E.",
          "A DAG's topological order puts every parent before its children."
        ],
        "zh": [
          "弧为 A→C、B→C、C→D、B→E、C→E。",
          "DAG 的拓扑序要求每条弧的起点在终点之前。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "valid",
      "level": "exam"
    },
    {
      "id": "cov24-q2-complement-cpt",
      "source": "2024/25 Final · Q2.2(c)",
      "topic": "Bayesian Networks",
      "origin": "past",
      "stem": "In the 2024/25 network, P(C | A) = 0.7 and P(C | ¬A) = 0.2. What are P(¬C | A) and P(¬C | ¬A)?",
      "code": null,
      "diagram": "bn24",
      "options": [
        {
          "text": "P(¬C | A) = 0.3 and P(¬C | ¬A) = 0.8",
          "correct": true,
          "why": {
            "en": "For a Boolean variable, complementary probabilities in each CPT row sum to 1: P(¬C | A) = 1 − 0.7 = 0.3; P(¬C | ¬A) = 1 − 0.2 = 0.8.",
            "zh": "布尔变量在每一 CPT 行中互补概率之和为 1：P(¬C|A)=1−0.7=0.3，P(¬C|¬A)=1−0.2=0.8。"
          }
        },
        {
          "text": "0.7 and 0.2",
          "correct": false,
          "why": {
            "en": "0.7 and 0.2 are P(C|A) and P(C|¬A), the given values.",
            "zh": "0.7 和 0.2 是题目给定的 P(C|A)、P(C|¬A)。"
          }
        },
        {
          "text": "0.2 and 0.3",
          "correct": false,
          "why": {
            "en": "0.2 is P(C|¬A), not a complement of P(C|A).",
            "zh": "0.2 是 P(C|¬A)，不是 P(C|A) 的补。"
          }
        },
        {
          "text": "0.5 and 0.5",
          "correct": false,
          "why": {
            "en": "The two rows need not be equal; only complements within a row sum to 1.",
            "zh": "两行不必相等；只需同一行内互补项之和为 1。"
          }
        }
      ],
      "steps": {
        "en": [
          "Every conditional probability table row sums to 1.",
          "1 − 0.7 = 0.3; 1 − 0.2 = 0.8."
        ],
        "zh": [
          "CPT 每一行概率之和为 1。",
          "1−0.7=0.3；1−0.2=0.8。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "cpt",
      "level": "exam"
    },
    {
      "id": "cov24-q2-denominator",
      "source": "2024/25 Final · Q2.2(d)",
      "topic": "Bayesian Networks",
      "origin": "past",
      "stem": "For P(A | B, C, D) in the 2024/25 network, the numerator P(A,B,C,D) = 0.0315 and P(¬A,B,C,D) = 0.054. What is the normalising denominator P(B,C,D)?",
      "code": null,
      "diagram": "bn24",
      "options": [
        {
          "text": "0.0315 + 0.054 = 0.0855",
          "correct": true,
          "why": {
            "en": "By marginalisation, P(B,C,D) = P(A,B,C,D) + P(¬A,B,C,D) = 0.0315 + 0.054 = 0.0855; then P(A|B,C,D)=0.0315/0.0855≈0.368.",
            "zh": "边缘化得 P(B,C,D)=P(A,B,C,D)+P(¬A,B,C,D)=0.0315+0.054=0.0855；于是 P(A|B,C,D)=0.0315/0.0855≈0.368。"
          }
        },
        {
          "text": "0.0315",
          "correct": false,
          "why": {
            "en": "0.0315 is only the numerator (A=true term).",
            "zh": "0.0315 只是分子（A 为真的项）。"
          }
        },
        {
          "text": "0.054",
          "correct": false,
          "why": {
            "en": "0.054 is only the ¬A term.",
            "zh": "0.054 只是 ¬A 的项。"
          }
        },
        {
          "text": "0.0315 × 0.054",
          "correct": false,
          "why": {
            "en": "Denominator is a SUM over hidden variable A, not a product. Correct basis: P(A|B,C,D) = 0.0315 / 0.0855 ≈ 0.368.",
            "zh": "分母是对隐变量 A 求和，而不是相乘。正确依据：P(A|B,C,D) = 0.0315/0.0855 ≈ 0.368。"
          }
        }
      ],
      "steps": {
        "en": [
          "P(B,C,D) = Σ_A P(A,B,C,D) = 0.0315 + 0.054 = 0.0855.",
          "P(A|B,C,D) = 0.0315 / 0.0855 ≈ 0.368."
        ],
        "zh": [
          "P(B,C,D) = Σ_A P(A,B,C,D) = 0.0315+0.054 = 0.0855。",
          "P(A|B,C,D) = 0.0315/0.0855 ≈ 0.368。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "numerator",
      "level": "exam"
    },
    {
      "id": "cov24-q2-joint-term",
      "source": "2024/25 Final · Q2.2(c)-(d)",
      "topic": "Bayesian Networks",
      "origin": "past",
      "stem": "In the 2024/25 network, what is the joint term P(A, B, C, D) = P(A)P(B)P(C|A)P(D|A,B)?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "0.1 × 0.5 × 0.7 × 0.9 = 0.0315",
          "correct": true,
          "why": {
            "en": "With A=true, B=true, C=true, D=true: P(A)=0.1, P(B)=0.5, P(C|A)=0.7, P(D|A,B)=0.9 ⇒ 0.0315.",
            "zh": "取 A、B、C、D 均为真：P(A)=0.1、P(B)=0.5、P(C|A)=0.7、P(D|A,B)=0.9，乘积为 0.0315。"
          }
        },
        {
          "text": "0.1 × 0.5 × 0.7 × 0.6 = 0.021",
          "correct": false,
          "why": {
            "en": "0.6 is P(D|¬A,B), used when A=false.",
            "zh": "0.6 是 P(D|¬A,B)，只在 A 为假时使用。"
          }
        },
        {
          "text": "0.9 × 0.5 × 0.2 × 0.6 = 0.054",
          "correct": false,
          "why": {
            "en": "0.9×0.5×0.2×0.6 = 0.054 is P(¬A,B,C,D), not P(A,B,C,D).",
            "zh": "0.9×0.5×0.2×0.6=0.054 是 P(¬A,B,C,D)，不是 P(A,B,C,D)。"
          }
        },
        {
          "text": "0.1 × 0.5 × 0.7 × 0.7 = 0.0245",
          "correct": false,
          "why": {
            "en": "0.7 is P(D|A,¬B), not P(D|A,B)=0.9.",
            "zh": "0.7 是 P(D|A,¬B)，而 P(D|A,B)=0.9。"
          }
        }
      ],
      "steps": {
        "en": [
          "Bayes chain rule: P(A,B,C,D) = P(A)P(B)P(C|A)P(D|A,B).",
          "= 0.1 × 0.5 × 0.7 × 0.9 = 0.0315."
        ],
        "zh": [
          "链式法则：P(A,B,C,D)=P(A)P(B)P(C|A)P(D|A,B)。",
          "= 0.1×0.5×0.7×0.9 = 0.0315。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "joint",
      "level": "exam"
    },
    {
      "id": "cov26-q2-roots-independent",
      "source": "2025/26 Final · Q2.2(c)",
      "topic": "Bayesian Networks",
      "origin": "past",
      "stem": "In the 2025/26 network, A and B are root nodes with P(A)=0.2 and P(B)=0.6. What is P(A, B)?",
      "code": null,
      "diagram": "bn26",
      "options": [
        {
          "text": "0.2 × 0.6 = 0.12",
          "correct": true,
          "why": {
            "en": "A and B have no parents (separate root factors P(A) and P(B)), so they are marginally independent and P(A,B)=P(A)P(B)=0.12.",
            "zh": "A、B 都是无父母的根节点（因子分别为 P(A)、P(B)），故边缘独立，P(A,B)=0.2×0.6=0.12。"
          }
        },
        {
          "text": "0.2 + 0.6 = 0.8",
          "correct": false,
          "why": {
            "en": "Joint probability of independent events is a product, not a sum. Correct basis: P(A,B) = P(A)P(B) = 0.2 × 0.6 = 0.12.",
            "zh": "独立事件的联合概率是乘积，不是求和。正确依据：P(A,B)=P(A)P(B)=0.2×0.6=0.12。"
          }
        },
        {
          "text": "0.2 × 0.4 = 0.08",
          "correct": false,
          "why": {
            "en": "0.4 = P(¬B), giving P(A,¬B)=0.08.",
            "zh": "0.4=P(¬B)，算的是 P(A,¬B)=0.08。"
          }
        },
        {
          "text": "0.8 × 0.6 = 0.48",
          "correct": false,
          "why": {
            "en": "0.8 = P(¬A), giving P(¬A,B)=0.48.",
            "zh": "0.8=P(¬A)，算的是 P(¬A,B)=0.48。"
          }
        }
      ],
      "steps": {
        "en": [
          "Root nodes in a BN have independent factors.",
          "P(A,B) = P(A)P(B) = 0.2 × 0.6 = 0.12."
        ],
        "zh": [
          "BN 中不同根节点对应独立因子。",
          "P(A,B)=P(A)P(B)=0.2×0.6=0.12。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "other",
      "level": "exam"
    },
    {
      "id": "cov26-q2-denominator",
      "source": "2025/26 Final · Q2.2(d)",
      "topic": "Bayesian Networks",
      "origin": "past",
      "stem": "For P(A | B, C, D) in the 2025/26 network, P(A,B,C,D) = 0.0168 and P(¬A,B,C,D) = 0.096. What is P(B,C,D)?",
      "code": null,
      "diagram": "bn26",
      "options": [
        {
          "text": "0.0168 + 0.096 = 0.1128",
          "correct": true,
          "why": {
            "en": "P(B,C,D) = Σ_A P(A,B,C,D) = 0.0168 + 0.096 = 0.1128, so P(A|B,C,D) = 0.0168/0.1128 ≈ 0.149.",
            "zh": "P(B,C,D)=Σ_A P(A,B,C,D)=0.0168+0.096=0.1128，从而 P(A|B,C,D)=0.0168/0.1128≈0.149。"
          }
        },
        {
          "text": "0.0168",
          "correct": false,
          "why": {
            "en": "0.0168 is only the A=true joint term.",
            "zh": "0.0168 只是 A 为真的联合项。"
          }
        },
        {
          "text": "0.096",
          "correct": false,
          "why": {
            "en": "0.096 is only the ¬A joint term.",
            "zh": "0.096 只是 ¬A 的联合项。"
          }
        },
        {
          "text": "0.0168 / 0.096",
          "correct": false,
          "why": {
            "en": "The denominator is a sum over A, not a ratio. Correct basis: P(A|B,C,D) = 0.0168 / 0.1128 ≈ 0.149.",
            "zh": "分母是对 A 求和，不是比值。正确依据：P(A|B,C,D)=0.0168/0.1128≈0.149。"
          }
        }
      ],
      "steps": {
        "en": [
          "P(B,C,D) = P(A,B,C,D) + P(¬A,B,C,D) = 0.1128.",
          "P(A|B,C,D) = 0.0168 / 0.1128 ≈ 0.149."
        ],
        "zh": [
          "P(B,C,D)=P(A,B,C,D)+P(¬A,B,C,D)=0.1128。",
          "P(A|B,C,D)=0.0168/0.1128≈0.149。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "denominator",
      "level": "exam"
    },
    {
      "id": "cov26-q2-complement-cpt",
      "source": "2025/26 Final · Q2.2(c)",
      "topic": "Bayesian Networks",
      "origin": "past",
      "stem": "In the 2025/26 CPT, P(C | ¬A, B) = 0.4. What is P(¬C | ¬A, B)?",
      "code": null,
      "diagram": "bn26",
      "options": [
        {
          "text": "0.6",
          "correct": true,
          "why": {
            "en": "Complementary entries in the same CPT row sum to 1: 1 − 0.4 = 0.6.",
            "zh": "CPT 同一行的互补概率之和为 1：1 − 0.4 = 0.6。"
          }
        },
        {
          "text": "0.4",
          "correct": false,
          "why": {
            "en": "0.4 is P(C|¬A,B), not its complement.",
            "zh": "0.4 是 P(C|¬A,B) 本身。"
          }
        },
        {
          "text": "0.2",
          "correct": false,
          "why": {
            "en": "0.2 is P(C|A,B), a different row.",
            "zh": "0.2 是另一行 P(C|A,B) 的值。"
          }
        },
        {
          "text": "0.5",
          "correct": false,
          "why": {
            "en": "0.5 is P(C|A,¬B) and P(C|¬A,¬B).",
            "zh": "0.5 是 P(C|A,¬B) 与 P(C|¬A,¬B)。"
          }
        }
      ],
      "steps": {
        "en": [
          "Each conditional distribution over Boolean C sums to 1.",
          "P(¬C|¬A,B) = 1 − P(C|¬A,B) = 0.6."
        ],
        "zh": [
          "布尔变量 C 的条件分布每行和为 1。",
          "P(¬C|¬A,B) = 1 − 0.4 = 0.6。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "cpt",
      "level": "exam"
    },
    {
      "id": "covr-q2-joint-factor-order",
      "source": "2025/26 Resit · Q2.2(c)",
      "topic": "Bayesian Networks",
      "origin": "past",
      "stem": "In the 2025/26 Resit network, compute P(¬A, B, C) = P(¬A) P(B | ¬A) P(C | ¬A).",
      "code": null,
      "diagram": "bnr",
      "options": [
        {
          "text": "0.8 × 0.2 × 0.2 = 0.032",
          "correct": true,
          "why": {
            "en": "Since ¬A is observed, read the ¬A row of every conditional: P(¬A)=1−0.2=0.8, P(B|¬A)=0.2, P(C|¬A)=0.2 ⇒ 0.032.",
            "zh": "条件为 ¬A 时，每行都读 ¬A 对应的那一行：P(¬A)=1−0.2=0.8，P(B|¬A)=0.2，P(C|¬A)=0.2，乘积 0.032。"
          }
        },
        {
          "text": "0.2 × 0.3 × 0.5 = 0.03",
          "correct": false,
          "why": {
            "en": "0.2×0.3×0.5=0.03 uses the A=true rows, giving P(A,B,C).",
            "zh": "0.2×0.3×0.5=0.03 用的是 A 为真那一行，算的是 P(A,B,C)。"
          }
        },
        {
          "text": "0.8 × 0.3 × 0.5 = 0.12",
          "correct": false,
          "why": {
            "en": "0.3 and 0.5 are the A=true rows, inconsistent with ¬A.",
            "zh": "0.3、0.5 都是 A 为真时的条件概率，与 ¬A 不符。"
          }
        },
        {
          "text": "0.8 × 0.2 × 0.5 = 0.08",
          "correct": false,
          "why": {
            "en": "0.5 is P(C|A), not P(C|¬A)=0.2.",
            "zh": "0.5 是 P(C|A)，而 P(C|¬A)=0.2。"
          }
        }
      ],
      "steps": {
        "en": [
          "P(¬A) = 1 − P(A) = 0.8.",
          "P(¬A,B,C) = 0.8 × 0.2 × 0.2 = 0.032."
        ],
        "zh": [
          "P(¬A)=1−0.2=0.8。",
          "P(¬A,B,C)=0.8×0.2×0.2=0.032。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "factor",
      "level": "exam"
    },
    {
      "id": "covr-q2-denominator",
      "source": "2025/26 Resit · Q2.2(d)",
      "topic": "Bayesian Networks",
      "origin": "past",
      "stem": "For P(A | B, C) in the 2025/26 Resit network, P(A,B,C) = 0.03 and P(¬A,B,C) = 0.032. What is P(B,C)?",
      "code": null,
      "diagram": "bnr",
      "options": [
        {
          "text": "0.03 + 0.032 = 0.062",
          "correct": true,
          "why": {
            "en": "P(B,C) = Σ_A P(A,B,C) = 0.03 + 0.032 = 0.062; hence P(A|B,C) = 0.03/0.062 ≈ 0.484.",
            "zh": "P(B,C)=Σ_A P(A,B,C)=0.03+0.032=0.062；故 P(A|B,C)=0.03/0.062≈0.484。"
          }
        },
        {
          "text": "0.03",
          "correct": false,
          "why": {
            "en": "0.03 is only the A=true term (the numerator).",
            "zh": "0.03 只是 A 为真的项（分子）。"
          }
        },
        {
          "text": "0.032",
          "correct": false,
          "why": {
            "en": "0.032 is only the ¬A term.",
            "zh": "0.032 只是 ¬A 的项。"
          }
        },
        {
          "text": "0.03 / 0.062",
          "correct": false,
          "why": {
            "en": "0.03/0.062≈0.484 is the final conditional probability, not the denominator.",
            "zh": "0.03/0.062≈0.484 是最终条件概率，不是分母。"
          }
        }
      ],
      "steps": {
        "en": [
          "P(B,C) = P(A,B,C) + P(¬A,B,C) = 0.062.",
          "P(A|B,C) = 0.03 / 0.062 ≈ 0.484."
        ],
        "zh": [
          "P(B,C)=0.03+0.032=0.062。",
          "P(A|B,C)=0.03/0.062≈0.484。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "denominator",
      "level": "exam"
    },
    {
      "id": "covr-q2-complement-cpt",
      "source": "2025/26 Resit · Q2.2(c)",
      "topic": "Bayesian Networks",
      "origin": "past",
      "stem": "In the 2025/26 Resit CPTs, P(B | A) = 0.3 and P(C | A) = 0.5. What are P(¬B | A) and P(¬C | A)?",
      "code": null,
      "diagram": "bnr",
      "options": [
        {
          "text": "P(¬B | A) = 0.7 and P(¬C | A) = 0.5",
          "correct": true,
          "why": {
            "en": "Conditional complements in the A=true row are 1 − 0.3 = 0.7 and 1 − 0.5 = 0.5.",
            "zh": "A 为真这一行的互补概率为 1−0.3=0.7 与 1−0.5=0.5。"
          }
        },
        {
          "text": "0.3 and 0.5",
          "correct": false,
          "why": {
            "en": "Those are P(B|A) and P(C|A) themselves. Correct basis: P(¬B|A) = 1 − 0.3 = 0.7; P(¬C|A) = 1 − 0.5 = 0.5.",
            "zh": "它们是 P(B|A)、P(C|A) 本身。正确依据：P(¬B|A)=1−0.3=0.7；P(¬C|A)=1−0.5=0.5。"
          }
        },
        {
          "text": "0.2 and 0.2",
          "correct": false,
          "why": {
            "en": "0.2 and 0.2 are P(B|¬A) and P(C|¬A).",
            "zh": "0.2、0.2 是 ¬A 行的 P(B|¬A)、P(C|¬A)。"
          }
        },
        {
          "text": "0.7 and 0.8",
          "correct": false,
          "why": {
            "en": "0.8 is P(¬C|¬A)=1−0.2, the ¬A row.",
            "zh": "0.8 是 ¬A 行的 P(¬C|¬A)=1−0.2。"
          }
        }
      ],
      "steps": {
        "en": [
          "P(¬B|A) = 1 − 0.3 = 0.7; P(¬C|A) = 1 − 0.5 = 0.5.",
          "Always read complements within the same conditioning row."
        ],
        "zh": [
          "P(¬B|A)=1−0.3=0.7；P(¬C|A)=1−0.5=0.5。",
          "补概率必须在同一个条件行内取 1−p。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "cpt",
      "level": "exam"
    },
    {
      "id": "cov24-q3a-vanish-cause",
      "source": "2024/25 Final · Q3(a)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "Why does gradient vanishing occur in deep networks with sigmoid/tanh activations?",
      "code": null,
      "diagram": "grad24",
      "options": [
        {
          "text": "Back-propagation multiplies many local derivatives smaller than 1 (sigmoid's max is 0.25), so the gradient shrinks exponentially with depth.",
          "correct": true,
          "why": {
            "en": "By the chain rule, a gradient crossing L layers is a product of L Jacobian factors. When these factors are < 1 (e.g. saturated sigmoid ≤ 0.25), the product → 0, leaving early layers almost untrained.",
            "zh": "链式法则下，跨 L 层的梯度是 L 个局部导数的乘积；当各因子小于 1（如 sigmoid 饱和时 ≤0.25）时乘积指数衰减趋近 0，前层几乎无法更新。"
          }
        },
        {
          "text": "Because the learning rate is set to 0.",
          "correct": false,
          "why": {
            "en": "A zero learning rate freezes all layers equally, not just early ones.",
            "zh": "学习率为 0 会让所有层都停止更新，不是仅前层梯度消失。"
          }
        },
        {
          "text": "Because the loss function is differentiable.",
          "correct": false,
          "why": {
            "en": "Differentiability is required for backprop; it is not the cause of vanishing.",
            "zh": "可微是反向传播的前提，不是梯度消失的原因。"
          }
        },
        {
          "text": "Because weights are always initialised to 1.",
          "correct": false,
          "why": {
            "en": "Initialising weights to 1 would tend to increase, not shrink, activations/gradients.",
            "zh": "权重全初始化为 1 反而容易增大激活/梯度。"
          }
        }
      ],
      "steps": {
        "en": [
          "Gradient at layer 1 ≈ ∂L/∂y × ∏ᵢ fᵢ'(zᵢ).",
          "If |fᵢ'| < 1 for many layers (sigmoid ≤ 0.25), the product decays exponentially."
        ],
        "zh": [
          "第 1 层梯度 ≈ ∂L/∂y × ∏ᵢ fᵢ'(zᵢ)。",
          "多层 |fᵢ'|<1（sigmoid 最大 0.25）时乘积指数级变小。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "sigmoid",
      "level": "exam"
    },
    {
      "id": "cov24-q3a-explode-cause",
      "source": "2024/25 Final · Q3(a)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "Why does gradient explosion occur during back-propagation?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "Repeated multiplication by Jacobian/weight factors greater than 1 makes gradients grow exponentially, causing unstable or NaN updates.",
          "correct": true,
          "why": {
            "en": "The same chain-rule product can blow up when |local derivatives| or weight magnitudes exceed 1; large updates overshoot minima and may overflow to NaN.",
            "zh": "同一链式乘积中若局部导数或权重幅值持续大于 1，梯度会指数放大；参数更新步长过大，可能越过极小值甚至溢出为 NaN。"
          }
        },
        {
          "text": "Because activations are bounded in [0,1].",
          "correct": false,
          "why": {
            "en": "Bounded activations are associated with saturation/vanishing, not explosion.",
            "zh": "有界激活通常与饱和/梯度消失相关，不是爆炸原因。"
          }
        },
        {
          "text": "Because the dataset is too small.",
          "correct": false,
          "why": {
            "en": "Dataset size alone does not cause exponential gradient growth. Correct basis: Remedies: gradient clipping, careful initialisation, normalisation, residual connections.",
            "zh": "数据集大小本身不会导致梯度指数增大。正确依据：对策：梯度裁剪、合理初始化、归一化层、残差连接。"
          }
        },
        {
          "text": "Because gradient clipping increases the gradient norm.",
          "correct": false,
          "why": {
            "en": "Gradient clipping CAPS the norm; it is a remedy, not a cause. Correct basis: Remedies: gradient clipping, careful initialisation, normalisation, residual connections.",
            "zh": "梯度裁剪是限制梯度范数的对策，不是成因。正确依据：对策：梯度裁剪、合理初始化、归一化层、残差连接。"
          }
        }
      ],
      "steps": {
        "en": [
          "If most factors in ∏ᵢ ∂z_{i+1}/∂zᵢ exceed 1, gradients explode.",
          "Remedies: gradient clipping, careful initialisation, normalisation, residual connections."
        ],
        "zh": [
          "若 ∏ᵢ ∂z_{i+1}/∂zᵢ 中多数因子大于 1，梯度就会爆炸。",
          "对策：梯度裁剪、合理初始化、归一化层、残差连接。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "explod",
      "level": "exam"
    },
    {
      "id": "cov24-q3a-residual",
      "source": "2024/25 Final · Q3(a)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "How does a residual (skip) connection y = x + F(x) help with gradient vanishing?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "Its identity path contributes ∂y/∂x = 1 + ∂F/∂x, giving gradients a direct route through deep stacks.",
          "correct": true,
          "why": {
            "en": "The '+ x' identity branch has derivative 1, so even if F's Jacobian is small, the gradient is at least roughly 1 along the skip path and can flow to earlier layers.",
            "zh": "恒等分支 '+ x' 的导数为 1，即使 F 的雅可比很小，梯度仍可沿跳跃路径近似原样传回前层。"
          }
        },
        {
          "text": "It replaces all matrix multiplications with additions.",
          "correct": false,
          "why": {
            "en": "F(x) still contains matrix multiplications. Correct basis: The identity term I keeps the Jacobian from shrinking to zero.",
            "zh": "F(x) 内部仍含矩阵乘法。正确依据：恒等项 I 防止雅可比整体衰减为 0。"
          }
        },
        {
          "text": "It doubles the number of parameters in every layer.",
          "correct": false,
          "why": {
            "en": "Residual connections add no extra parameters. Correct basis: The identity term I keeps the Jacobian from shrinking to zero.",
            "zh": "残差连接不引入额外参数。正确依据：恒等项 I 防止雅可比整体衰减为 0。"
          }
        },
        {
          "text": "It makes the loss function convex.",
          "correct": false,
          "why": {
            "en": "They improve gradient flow but do not make the loss convex. Correct basis: The identity term I keeps the Jacobian from shrinking to zero.",
            "zh": "它改善梯度流通，但不保证损失凸性。正确依据：恒等项 I 防止雅可比整体衰减为 0。"
          }
        }
      ],
      "steps": {
        "en": [
          "y = x + F(x) ⇒ ∂y/∂x = I + ∂F/∂x.",
          "The identity term I keeps the Jacobian from shrinking to zero."
        ],
        "zh": [
          "y = x + F(x) ⇒ ∂y/∂x = I + ∂F/∂x。",
          "恒等项 I 防止雅可比整体衰减为 0。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "vanish",
      "level": "exam"
    },
    {
      "id": "cov24-q3a-clipping",
      "source": "2024/25 Final · Q3(a)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "What does gradient clipping do when gradients explode?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "It rescales or caps the gradient norm at a threshold before the optimiser step, preventing huge parameter updates.",
          "correct": true,
          "why": {
            "en": "By norm clipping g ← g · min(1, τ/‖g‖) (or value clipping to [−τ,τ]), update magnitude stays bounded, stabilising training.",
            "zh": "按范数裁剪 g ← g·min(1, τ/‖g‖)（或逐元素截断到 [−τ,τ]），可限制更新幅度，使训练稳定。"
          }
        },
        {
          "text": "It sets all gradients to exactly zero.",
          "correct": false,
          "why": {
            "en": "Zeroing all gradients stops learning entirely. Correct basis: This is a standard remedy alongside proper initialisation and normalisation.",
            "zh": "梯度全置零会让训练完全停止。正确依据：它与合理初始化、归一化层同为常见对策。"
          }
        },
        {
          "text": "It doubles the learning rate when gradients are large.",
          "correct": false,
          "why": {
            "en": "Increasing the learning rate would worsen instability. Correct basis: This is a standard remedy alongside proper initialisation and normalisation.",
            "zh": "增大学习率只会加剧不稳定。正确依据：它与合理初始化、归一化层同为常见对策。"
          }
        },
        {
          "text": "It replaces the loss with mean squared error.",
          "correct": false,
          "why": {
            "en": "The loss function is unchanged by clipping. Correct basis: This is a standard remedy alongside proper initialisation and normalisation.",
            "zh": "裁剪不改变损失函数。正确依据：它与合理初始化、归一化层同为常见对策。"
          }
        }
      ],
      "steps": {
        "en": [
          "Norm clipping: if ‖g‖ > τ, rescale g to τ · g/‖g‖.",
          "This is a standard remedy alongside proper initialisation and normalisation."
        ],
        "zh": [
          "范数裁剪：若 ‖g‖ > τ，则令 g = τ·g/‖g‖。",
          "它与合理初始化、归一化层同为常见对策。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "explod",
      "level": "exam"
    },
    {
      "id": "cov24-q3b-sigmoid-zero-centered",
      "source": "2024/25 Final · Q3(b)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "Besides saturation, what is another disadvantage of sigmoid cited in deep learning?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "Its outputs are always positive (0,1), so gradients for all weights of the next layer share the same sign, causing zig-zag slow convergence.",
          "correct": true,
          "why": {
            "en": "If upstream input x > 0 for every neuron, ∂L/∂W = g·xᵀ has all entries of the same sign; weight updates oscillate in the same direction across dimensions, slowing optimisation. Tanh is zero-centred and avoids this particular issue.",
            "zh": "若上一层输出恒为正，则 ∂L/∂W = g·xᵀ 各元素符号相同，所有权重只能同向增减，造成锯齿式缓慢收敛；tanh 零均值可缓解这一点。"
          }
        },
        {
          "text": "Its output range is (−1, 1).",
          "correct": false,
          "why": {
            "en": "(−1,1) is tanh's range; sigmoid outputs (0,1).",
            "zh": "(−1,1) 是 tanh 的输出范围；sigmoid 是 (0,1)。"
          }
        },
        {
          "text": "It is not differentiable.",
          "correct": false,
          "why": {
            "en": "Sigmoid is smooth and differentiable everywhere. Correct basis: All next-layer weight gradients inherit the same sign ⇒ zig-zag updates.",
            "zh": "sigmoid 处处可微。正确依据：下一层所有权重的梯度符号一致 ⇒ 更新呈锯齿状、收敛慢。"
          }
        },
        {
          "text": "Its derivative is always 1.",
          "correct": false,
          "why": {
            "en": "Its derivative σ(z)(1−σ(z)) ≤ 0.25, not constantly 1.",
            "zh": "其导数 σ(z)(1−σ(z)) ≤ 0.25，并非常为 1。"
          }
        }
      ],
      "steps": {
        "en": [
          "Sigmoid: σ(z) ∈ (0,1), not zero-centred.",
          "All next-layer weight gradients inherit the same sign ⇒ zig-zag updates."
        ],
        "zh": [
          "sigmoid 输出 (0,1)，不以 0 为中心。",
          "下一层所有权重的梯度符号一致 ⇒ 更新呈锯齿状、收敛慢。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "sigmoid",
      "level": "exam"
    },
    {
      "id": "cov24-q3b-tanh-saturation",
      "source": "2024/25 Final · Q3(b)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "Tanh is zero-centred, yet what key drawback does it share with sigmoid in deep networks?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "It saturates for large |z| (output → ±1, derivative → 0), causing vanishing gradients.",
          "correct": true,
          "why": {
            "en": "tanh'(z) = 1 − tanh²(z), which approaches 0 as |z| grows; saturated neurons pass almost no gradient backwards despite zero-centring.",
            "zh": "tanh'(z)=1−tanh²(z)，当 |z| 增大时趋近 0；尽管零均值，饱和神经元几乎无法回传梯度。"
          }
        },
        {
          "text": "Its output is always positive.",
          "correct": false,
          "why": {
            "en": "Tanh outputs (−1,1) and is zero-centred; sigmoid is always positive.",
            "zh": "tanh 输出 (−1,1)、零均值；恒为正的是 sigmoid。"
          }
        },
        {
          "text": "It has no derivative at z = 0.",
          "correct": false,
          "why": {
            "en": "tanh'(0) = 1, perfectly differentiable at 0.",
            "zh": "tanh'(0)=1，在 0 处完全可微。"
          }
        },
        {
          "text": "It can only be used in the output layer.",
          "correct": false,
          "why": {
            "en": "Tanh is commonly used in hidden layers too. Correct basis: Saturation ⇒ vanishing gradients remains a problem.",
            "zh": "tanh 也常用于隐藏层。正确依据：饱和导致梯度消失的问题依然存在。"
          }
        }
      ],
      "steps": {
        "en": [
          "tanh'(z) = 1 − tanh²(z) → 0 as |z| → ∞.",
          "Saturation ⇒ vanishing gradients remains a problem."
        ],
        "zh": [
          "tanh'(z)=1−tanh²(z)，当 |z|→∞ 时趋于 0。",
          "饱和导致梯度消失的问题依然存在。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "sigmoid",
      "level": "exam"
    },
    {
      "id": "cov24-q3b-relu-cheap",
      "source": "2024/25 Final · Q3(b)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "Which computational advantage does ReLU(z) = max(0, z) have over sigmoid and tanh?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "It needs only a comparison (no exp), is cheap to evaluate/differentiate, and yields sparse activations (0 for z < 0).",
          "correct": true,
          "why": {
            "en": "ReLU and its derivative (1 for z>0, 0 for z<0) avoid exponential evaluations and make many activations exactly zero, giving sparse, efficient representations.",
            "zh": "ReLU 及其导数（z>0 为 1，z<0 为 0）无需指数运算，且大量激活恰好为 0，带来稀疏且高效的表示。"
          }
        },
        {
          "text": "It always keeps a gradient of 1 for negative inputs.",
          "correct": false,
          "why": {
            "en": "ReLU's gradient is 0 for z < 0 (dead ReLU).",
            "zh": "z<0 时 ReLU 导数为 0（神经元死亡）。"
          }
        },
        {
          "text": "It produces outputs in (0,1) without normalisation.",
          "correct": false,
          "why": {
            "en": "ReLU's output is [0, ∞), not (0,1).",
            "zh": "ReLU 输出 [0,∞)，不是 (0,1)。"
          }
        },
        {
          "text": "It removes the need for a bias term.",
          "correct": false,
          "why": {
            "en": "Bias terms are still used with ReLU. Correct basis: ReLU'(z) = 1 (z>0), 0 (z<0) ⇒ sparse activations and cheap gradients.",
            "zh": "使用 ReLU 时仍然需要偏置项。正确依据：导数 1（z>0）/0（z<0）⇒ 激活稀疏、计算高效。"
          }
        }
      ],
      "steps": {
        "en": [
          "ReLU(z) = max(0,z): one comparison, no exp().",
          "ReLU'(z) = 1 (z>0), 0 (z<0) ⇒ sparse activations and cheap gradients."
        ],
        "zh": [
          "ReLU(z)=max(0,z) 只需比较，无需 exp()。",
          "导数 1（z>0）/0（z<0）⇒ 激活稀疏、计算高效。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "relu",
      "level": "exam"
    },
    {
      "id": "cov24-q3b-relu-dead",
      "source": "2024/25 Final · Q3(b)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "What is the 'dying ReLU' caveat when discussing ReLU's advantages?",
      "code": null,
      "diagram": "grad26",
      "options": [
        {
          "text": "If z < 0 persistently, ReLU outputs 0 and its gradient is 0, so that neuron stops updating; Leaky ReLU can mitigate it.",
          "correct": true,
          "why": {
            "en": "For z<0, ReLU'(z)=0; once a unit falls into that regime for all training examples, its weights receive no gradient and it stays dead. Leaky ReLU uses a small negative slope (e.g. 0.01) to keep a gradient alive.",
            "zh": "z<0 时 ReLU'(z)=0；若某单元对所有样本都处于该区间，其权重不再获得梯度而「死亡」。Leaky ReLU 用小的负斜率（如 0.01）保留梯度。"
          }
        },
        {
          "text": "ReLU saturates at +1 for large positive z.",
          "correct": false,
          "why": {
            "en": "ReLU is unbounded above; it does not saturate at +1.",
            "zh": "ReLU 上方无界，不会饱和在 +1。"
          }
        },
        {
          "text": "ReLU's derivative exceeds 1 for positive z.",
          "correct": false,
          "why": {
            "en": "ReLU's slope on the positive side is exactly 1.",
            "zh": "正半轴斜率恰为 1。"
          }
        },
        {
          "text": "ReLU cannot be used with gradient descent.",
          "correct": false,
          "why": {
            "en": "ReLU works with standard gradient descent and backprop. Correct basis: Leaky ReLU(z) = max(αz, z), α≈0.01, keeps a small negative slope.",
            "zh": "ReLU 完全适用于梯度下降与反向传播。正确依据：Leaky ReLU(z)=max(αz,z)，α≈0.01，保留微小负斜率。"
          }
        }
      ],
      "steps": {
        "en": [
          "Dying ReLU: z<0 ⇒ output 0 and local derivative 0 ⇒ no weight update.",
          "Leaky ReLU(z) = max(αz, z), α≈0.01, keeps a small negative slope."
        ],
        "zh": [
          "死亡 ReLU：z<0 ⇒ 输出 0、局部导数为 0 ⇒ 权重不更新。",
          "Leaky ReLU(z)=max(αz,z)，α≈0.01，保留微小负斜率。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "relu",
      "level": "exam"
    },
    {
      "id": "cov24-q3c-linear-collapse",
      "source": "2024/25 Final · Q3(c)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "Why would a deep network with ONLY linear activation functions fail to benefit from depth?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "A composition of linear maps is still a single linear map: W₂(W₁x) = (W₂W₁)x, so any depth collapses to one affine layer.",
          "correct": true,
          "why": {
            "en": "Without non-linearity, stacked layers compose into one matrix (plus folded biases), so depth adds no representational power; non-linear activations let networks approximate complex, non-linear functions (e.g. XOR).",
            "zh": "没有非线性时，多层线性变换可合并为一个矩阵（偏置也可合并），深度不增加表达能力；非线性激活才使网络能拟合复杂非线性函数（如 XOR）。"
          }
        },
        {
          "text": "Linear activations make the loss non-differentiable.",
          "correct": false,
          "why": {
            "en": "Linear maps are differentiable everywhere. Correct basis: Non-linear activations break this collapse and enable universal approximation.",
            "zh": "线性映射处处可微。正确依据：非线性激活打破塌缩，使通用逼近成为可能。"
          }
        },
        {
          "text": "Linear activations force all weights to zero.",
          "correct": false,
          "why": {
            "en": "Weights are learned, not forced to zero. Correct basis: Non-linear activations break this collapse and enable universal approximation.",
            "zh": "权重由训练得到，不会被强制归零。正确依据：非线性激活打破塌缩，使通用逼近成为可能。"
          }
        },
        {
          "text": "Linear layers cannot be trained with back-propagation.",
          "correct": false,
          "why": {
            "en": "Backprop works fine through linear layers; the issue is representational capacity.",
            "zh": "反向传播可正常穿过线性层；问题在于表达能力。"
          }
        }
      ],
      "steps": {
        "en": [
          "W₂(W₁x) = (W₂W₁)x; depth collapses to one linear transformation.",
          "Non-linear activations break this collapse and enable universal approximation."
        ],
        "zh": [
          "W₂(W₁x)=(W₂W₁)x；深度塌缩成单层线性变换。",
          "非线性激活打破塌缩，使通用逼近成为可能。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "other",
      "level": "exam"
    },
    {
      "id": "cov26-q3a-relu-reason",
      "source": "2025/26 Final · Q3.2(a)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "Give a second reason (besides avoiding sigmoid saturation) why ReLU is preferred in modern deep networks.",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "Its positive branch has a constant gradient of 1, so gradients flow without attenuation on that branch and computation is cheap.",
          "correct": true,
          "why": {
            "en": "ReLU'(z)=1 for z>0 (no exponential evaluation and no saturation on the positive side), which accelerates gradient flow; note it does have zero gradient for z<0.",
            "zh": "z>0 时 ReLU'(z)=1（无饱和且无需指数运算），梯度顺畅通过并加速训练；但 z<0 时梯度为 0。"
          }
        },
        {
          "text": "Its output is always centred around zero.",
          "correct": false,
          "why": {
            "en": "ReLU outputs [0,∞), not zero-centred.",
            "zh": "ReLU 输出 [0,∞)，并非零均值。"
          }
        },
        {
          "text": "It guarantees convergence to the global minimum.",
          "correct": false,
          "why": {
            "en": "No activation function guarantees a global minimum for non-convex deep nets.",
            "zh": "非凸深度网络没有激活函数能保证全局最优。"
          }
        },
        {
          "text": "It never has zero gradient anywhere.",
          "correct": false,
          "why": {
            "en": "ReLU's gradient is 0 for z<0 (dying ReLU).",
            "zh": "z<0 时 ReLU 梯度为 0（死亡 ReLU）。"
          }
        }
      ],
      "steps": {
        "en": [
          "ReLU: no saturation for z>0 with local derivative exactly 1; cheap max(0,z).",
          "Common counterpart reasons: avoids vanishing gradient, sparse activations, faster computation."
        ],
        "zh": [
          "ReLU 在 z>0 无饱和、导数恒为 1，且 max(0,z) 计算开销低。",
          "常见理由：缓解梯度消失、激活稀疏、计算更快。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "relu",
      "level": "exam"
    },
    {
      "id": "cov26-q3b-optimizers",
      "source": "2025/26 Final · Q3.2(b)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "The 2025/26 Q3.2(b) asks for two common optimisers. Which pair is correct, and what is a key difference between them?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "SGD (with momentum) and Adam — Adam adapts the learning rate per parameter using running estimates of first and second gradient moments.",
          "correct": true,
          "why": {
            "en": "An optimiser updates parameters using gradients. SGD takes steps proportional to a shared learning rate (optionally with momentum), while Adam maintains per-parameter adaptive learning rates from moment estimates.",
            "zh": "优化器依据梯度更新参数：SGD 使用统一学习率（可加动量），Adam 则利用梯度的一阶、二阶动量估计为每个参数自适应调整学习率。"
          }
        },
        {
          "text": "ReLU and sigmoid — one is adaptive, the other is not.",
          "correct": false,
          "why": {
            "en": "ReLU and sigmoid are activation functions, not optimisers. Correct basis: Adam = adaptive moment estimation (per-parameter LR); plain SGD uses one global LR.",
            "zh": "ReLU、sigmoid 是激活函数，不是优化器。正确依据：Adam 做逐参数自适应学习率；普通 SGD 使用统一学习率。"
          }
        },
        {
          "text": "Backprop and forward pass — one updates weights, the other computes outputs.",
          "correct": false,
          "why": {
            "en": "Backprop computes gradients; it is not an optimiser. Correct basis: Adam = adaptive moment estimation (per-parameter LR); plain SGD uses one global LR.",
            "zh": "反向传播负责计算梯度，不是优化器。正确依据：Adam 做逐参数自适应学习率；普通 SGD 使用统一学习率。"
          }
        },
        {
          "text": "SGD and cross-entropy — the latter is an optimiser.",
          "correct": false,
          "why": {
            "en": "Cross-entropy is a loss function, not an optimiser. Correct basis: Adam = adaptive moment estimation (per-parameter LR); plain SGD uses one global LR.",
            "zh": "交叉熵是损失函数，不是优化器。正确依据：Adam 做逐参数自适应学习率；普通 SGD 使用统一学习率。"
          }
        }
      ],
      "steps": {
        "en": [
          "Common optimisers: SGD, SGD+momentum, Adam, RMSprop, Adagrad.",
          "Adam = adaptive moment estimation (per-parameter LR); plain SGD uses one global LR."
        ],
        "zh": [
          "常见优化器：SGD、带动量的 SGD、Adam、RMSprop、Adagrad。",
          "Adam 做逐参数自适应学习率；普通 SGD 使用统一学习率。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "optim",
      "level": "exam"
    },
    {
      "id": "cov26-q3b-momentum",
      "source": "2025/26 Final · Q3.2(b)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "What does adding momentum to SGD change?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "It accumulates a velocity from past gradients, accelerating along consistent directions and damping oscillation in steep/flat directions.",
          "correct": true,
          "why": {
            "en": "vₜ = βv_{t−1} + η∇L, θ ← θ − vₜ; repeated same-sign gradients build speed, while changing-sign gradients cancel, smoothing the trajectory and helping cross shallow barriers.",
            "zh": "vₜ = βv_{t−1} + η∇L，θ ← θ − vₜ；同向梯度累积加速，方向反复的梯度相互抵消，使轨迹更平滑并有助于越过浅势垒。"
          }
        },
        {
          "text": "It removes the need to compute gradients.",
          "correct": false,
          "why": {
            "en": "Momentum still uses ∇L at every step. Correct basis: β ∈ (0,1) smooths noisy mini-batch gradients.",
            "zh": "动量每步仍需计算梯度 ∇L。正确依据：β∈(0,1) 平滑小批量梯度的噪声。"
          }
        },
        {
          "text": "It sets the learning rate to zero.",
          "correct": false,
          "why": {
            "en": "A zero learning rate would freeze training.",
            "zh": "学习率为 0 会冻结训练。"
          }
        },
        {
          "text": "It makes every parameter update exactly equal in size.",
          "correct": false,
          "why": {
            "en": "Update sizes vary with the accumulated velocity. Correct basis: β ∈ (0,1) smooths noisy mini-batch gradients.",
            "zh": "更新幅度随累积速度变化，并不相等。正确依据：β∈(0,1) 平滑小批量梯度的噪声。"
          }
        }
      ],
      "steps": {
        "en": [
          "Velocity: vₜ = βv_{t−1} + ηgₜ; parameter update θ ← θ − vₜ.",
          "β ∈ (0,1) smooths noisy mini-batch gradients."
        ],
        "zh": [
          "速度 vₜ = βv_{t−1} + ηgₜ；参数更新 θ ← θ − vₜ。",
          "β∈(0,1) 平滑小批量梯度的噪声。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "sgd",
      "level": "exam"
    },
    {
      "id": "covr-q3-1-basecase",
      "source": "2025/26 Resit · Q3.1(a)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "In the Resit `my_sum(lst)` code, `if not lst: return 0` is the base case. What would happen without it?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "The recursion would never terminate on an empty list, causing infinite recursive calls and a RecursionError.",
          "correct": true,
          "why": {
            "en": "The base case stops recursion when the list is empty; without it, slicing an empty list gives [] again and the function calls itself forever until Python raises RecursionError.",
            "zh": "基准情形在列表为空时终止递归；若缺少它，空列表切片仍为 []，函数无限自我调用，最终触发 RecursionError。"
          }
        },
        {
          "text": "`lst[0]` would return 0 automatically.",
          "correct": false,
          "why": {
            "en": "Indexing an empty list raises IndexError, it does not return 0.",
            "zh": "空列表索引会抛 IndexError，不会自动返回 0。"
          }
        },
        {
          "text": "`my_sum(lst[1:])` would stop at the last element by itself.",
          "correct": false,
          "why": {
            "en": "Slicing [] yields [], so recursion would not stop by itself.",
            "zh": "[][1:] 仍是 []，递归不会自行停止。"
          }
        },
        {
          "text": "The function would switch to an iterative loop.",
          "correct": false,
          "why": {
            "en": "Python does not convert recursion into iteration automatically. Correct basis: Here `if not lst: return 0` handles the empty-list subproblem.",
            "zh": "Python 不会自动把递归改写成循环。正确依据：此处 `if not lst: return 0` 处理空列表子问题。"
          }
        }
      ],
      "steps": {
        "en": [
          "Every recursive function needs a base case to terminate.",
          "Here `if not lst: return 0` handles the empty-list subproblem."
        ],
        "zh": [
          "递归函数必须有基准情形才能终止。",
          "此处 `if not lst: return 0` 处理空列表子问题。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "other",
      "level": "exam"
    },
    {
      "id": "covr-q3-1-trace",
      "source": "2025/26 Resit · Q3.1(a)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "With the correct recursive line `return lst[0] + my_sum(lst[1:])`, what does `my_sum([2, 3, 4])` return?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "9",
          "correct": true,
          "why": {
            "en": "2 + my_sum([3,4]) = 2 + (3 + my_sum([4])) = 2 + (3 + (4 + my_sum([]))) = 2+3+4+0 = 9.",
            "zh": "2 + my_sum([3,4]) = 2 + (3 + my_sum([4])) = 2 + (3 + (4 + 0)) = 9。"
          }
        },
        {
          "text": "6",
          "correct": false,
          "why": {
            "en": "6 would be 2+4, skipping 3.",
            "zh": "6 漏掉了 3。"
          }
        },
        {
          "text": "14",
          "correct": false,
          "why": {
            "en": "14 would be 2+3+4 doubled.",
            "zh": "14 把结果翻倍了。"
          }
        },
        {
          "text": "24",
          "correct": false,
          "why": {
            "en": "24 would be the product 2×3×4.",
            "zh": "24 是乘积 2×3×4。"
          }
        }
      ],
      "steps": {
        "en": [
          "Unwind: my_sum([])=0, my_sum([4])=4, my_sum([3,4])=7, my_sum([2,3,4])=9.",
          "Recursion reduces the list by one element each call."
        ],
        "zh": [
          "回溯：my_sum([])=0，my_sum([4])=4，my_sum([3,4])=7，my_sum([2,3,4])=9。",
          "每次递归把列表缩小一个元素。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "other",
      "level": "exam"
    },
    {
      "id": "covr-q4-sgd-noise",
      "source": "2025/26 Resit · Q4(b)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "Why can SGD's mini-batch noise help with local minima?",
      "code": null,
      "diagram": "grad26",
      "options": [
        {
          "text": "Estimating the gradient from one mini-batch adds randomness, so updates can jitter out of shallow minima or flat regions that full-batch descent would get stuck in.",
          "correct": true,
          "why": {
            "en": "Mini-batch gradients are unbiased but noisy estimates of ∇L; the noise perturbs the trajectory away from shallow basins and saddle points, in addition to being much cheaper per step than full-batch GD.",
            "zh": "小批量梯度是 ∇L 的无偏但带噪声的估计；噪声可把轨迹从浅极小值或鞍点附近扰动出来，同时每步计算量远小于全批量梯度下降。"
          }
        },
        {
          "text": "Because SGD computes the exact full-dataset gradient every step.",
          "correct": false,
          "why": {
            "en": "That describes vanilla (full-batch) GD, not SGD. Correct basis: Gradient noise + cheaper iterations help escape shallow minima.",
            "zh": "那是全批量梯度下降，不是 SGD。正确依据：梯度噪声与更低单步开销有助于跳出浅极小值。"
          }
        },
        {
          "text": "Because SGD never uses a learning rate.",
          "correct": false,
          "why": {
            "en": "SGD uses a learning rate like any gradient method. Correct basis: Gradient noise + cheaper iterations help escape shallow minima.",
            "zh": "SGD 同样需要学习率。正确依据：梯度噪声与更低单步开销有助于跳出浅极小值。"
          }
        },
        {
          "text": "Because SGD makes the loss function convex.",
          "correct": false,
          "why": {
            "en": "It does not change the convexity of the loss. Correct basis: Gradient noise + cheaper iterations help escape shallow minima.",
            "zh": "它不会改变损失函数是否凸。正确依据：梯度噪声与更低单步开销有助于跳出浅极小值。"
          }
        }
      ],
      "steps": {
        "en": [
          "SGD: θ ← θ − η ∇L_batch with a random mini-batch each step.",
          "Gradient noise + cheaper iterations help escape shallow minima."
        ],
        "zh": [
          "SGD：每步随机取一个小批量，θ ← θ − η∇L_batch。",
          "梯度噪声与更低单步开销有助于跳出浅极小值。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "sgd",
      "level": "exam"
    },
    {
      "id": "covr-q4-saddle",
      "source": "2025/26 Resit · Q4(a)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "In high-dimensional loss landscapes, how does a saddle point differ from a local minimum?",
      "code": null,
      "diagram": "grad26",
      "options": [
        {
          "text": "At a saddle point the gradient is zero but the curvature is positive in some directions and negative in others, so it is not a minimum along every direction.",
          "correct": true,
          "why": {
            "en": "A local minimum has non-negative curvature in all directions (loss rises in every direction); a saddle point has both upward and downward directions, so escaping along a negative-curvature direction lowers the loss. SGD noise and momentum help.",
            "zh": "局部极小值在所有方向曲率非负（各方向损失都上升）；鞍点同时存在上升与下降方向，沿负曲率方向即可降低损失；SGD 噪声与动量有助于逃离。"
          }
        },
        {
          "text": "At a saddle point the gradient is never zero.",
          "correct": false,
          "why": {
            "en": "Both saddle points and local minima have ∇L = 0 (stationary points).",
            "zh": "鞍点与局部极小值都是驻点，∇L=0。"
          }
        },
        {
          "text": "A saddle point always has the lowest loss in the entire landscape.",
          "correct": false,
          "why": {
            "en": "That describes a global minimum, not a saddle. Correct basis: Local min: all eigenvalues ≥ 0; saddle: both positive and negative eigenvalues.",
            "zh": "那是全局最小值，不是鞍点。正确依据：局部极小值：特征值全 ≥0；鞍点：有正也有负。"
          }
        },
        {
          "text": "A saddle point cannot occur in neural networks.",
          "correct": false,
          "why": {
            "en": "Saddle points are common in high-dimensional deep networks. Correct basis: Local min: all eigenvalues ≥ 0; saddle: both positive and negative eigenvalues.",
            "zh": "高维深度网络中鞍点很常见。正确依据：局部极小值：特征值全 ≥0；鞍点：有正也有负。"
          }
        }
      ],
      "steps": {
        "en": [
          "Stationary point: ∇L = 0. Hessian eigenvalues distinguish them.",
          "Local min: all eigenvalues ≥ 0; saddle: both positive and negative eigenvalues."
        ],
        "zh": [
          "驻点满足 ∇L=0，用 Hessian 特征值区分。",
          "局部极小值：特征值全 ≥0；鞍点：有正也有负。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "other",
      "level": "exam"
    },
    {
      "id": "covr-q4-fullbatch-cost",
      "source": "2025/26 Resit · Q4(b)",
      "topic": "Deep Learning Fundamentals",
      "origin": "past",
      "stem": "Why is vanilla (full-batch) gradient descent preferred less than SGD for large datasets?",
      "code": null,
      "diagram": null,
      "options": [
        {
          "text": "Each full-batch step evaluates the gradient over the entire dataset, making every update expensive; SGD uses a small mini-batch per step for much faster progress.",
          "correct": true,
          "why": {
            "en": "Full-batch GD pays O(N) per step for N samples and makes only one update; mini-batch SGD pays O(B) with B ≪ N and makes many updates per epoch, which is far more compute-efficient (and its noise aids escape).",
            "zh": "全批量 GD 每步需遍历 N 个样本却只更新一次；小批量 SGD 每步只算 B≪N 个样本、每轮可多次更新，计算效率更高（且噪声有助于跳出局部极小）。"
          }
        },
        {
          "text": "Full-batch GD cannot differentiate neural networks.",
          "correct": false,
          "why": {
            "en": "Full-batch GD uses ordinary backprop just like SGD. Correct basis: Mini-batch SGD: B examples per update, many updates per epoch.",
            "zh": "全批量 GD 同样使用反向传播。正确依据：小批量 SGD：每次更新只用 B 个样本，每轮可更新多次。"
          }
        },
        {
          "text": "Full-batch GD always diverges on large datasets.",
          "correct": false,
          "why": {
            "en": "It is expensive, not guaranteed to diverge. Correct basis: Mini-batch SGD: B examples per update, many updates per epoch.",
            "zh": "它只是开销大，并不必然发散。正确依据：小批量 SGD：每次更新只用 B 个样本，每轮可更新多次。"
          }
        },
        {
          "text": "SGD requires no gradient computation at all.",
          "correct": false,
          "why": {
            "en": "SGD computes gradients on a mini-batch, not zero gradients. Correct basis: Mini-batch SGD: B examples per update, many updates per epoch.",
            "zh": "SGD 仍要计算小批量梯度，不是不算梯度。正确依据：小批量 SGD：每次更新只用 B 个样本，每轮可更新多次。"
          }
        }
      ],
      "steps": {
        "en": [
          "Full-batch: one gradient over all N examples per update.",
          "Mini-batch SGD: B examples per update, many updates per epoch."
        ],
        "zh": [
          "全批量：每次更新遍历全部 N 个样本。",
          "小批量 SGD：每次更新只用 B 个样本，每轮可更新多次。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "sgd",
      "level": "exam"
    },
    {
      "id": "cov24-q4-grad-at-105",
      "source": "2024/25 Final · Q4",
      "topic": "Backpropagation",
      "origin": "past",
      "stem": "In the 2024/25 computation graph (`exp(−3) = 0.05 → +1.00 = 1.05 → 1/x = 0.95 → out`), dL/dout = 1.00. What is the gradient arriving at the node with forward value 1.05?",
      "code": null,
      "diagram": "grad24",
      "options": [
        {
          "text": "1.00 × (−1/(1.05)²) ≈ −0.907",
          "correct": true,
          "why": {
            "en": "The last operation is 1/x with input 1.05 and local derivative −1/x² ≈ −0.907, so the gradient passed to the 1.05 node is 1.00 × (−0.907) ≈ −0.907.",
            "zh": "最后一步是 1/x，输入为 1.05，局部导数 −1/x²≈−0.907，因此传给 1.05 节点的梯度为 1.00×(−0.907)≈−0.907。"
          }
        },
        {
          "text": "1.00 × 0.95 = 0.95",
          "correct": false,
          "why": {
            "en": "0.95 is the forward output, not a derivative.",
            "zh": "0.95 是前向输出，不是导数。"
          }
        },
        {
          "text": "1.00 × 1.05 = 1.05",
          "correct": false,
          "why": {
            "en": "1.05 is the input value, not a derivative.",
            "zh": "1.05 是输入值，不是导数。"
          }
        },
        {
          "text": "1.00 × (+1/(1.05)²) ≈ +0.907",
          "correct": false,
          "why": {
            "en": "d(1/x)/dx is negative; the minus sign is essential.",
            "zh": "d(1/x)/dx 带负号，不能漏掉。"
          }
        }
      ],
      "steps": {
        "en": [
          "∂L/∂(1.05) = ∂L/∂out × d(1/x)/dx|x=1.05 = 1.00 × (−1/1.05²) ≈ −0.907.",
          "Then the '+1.00' node copies this −0.907 to the 0.05 branch."
        ],
        "zh": [
          "∂L/∂(1.05) = 1.00 × (−1/1.05²) ≈ −0.907。",
          "随后 '+1.00' 节点把 −0.907 原样复制到 0.05 分支。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "exp",
      "level": "exam"
    },
    {
      "id": "cov24-q4-exp-forward",
      "source": "2024/25 Final · Q4",
      "topic": "Backpropagation",
      "origin": "past",
      "stem": "In the 2024/25 graph, the exp node has input −3.00. What is its forward output (rounded to 2 decimals)?",
      "code": null,
      "diagram": "grad24",
      "options": [
        {
          "text": "exp(−3.00) ≈ 0.05",
          "correct": true,
          "why": {
            "en": "e⁻³ ≈ 0.0498 ≈ 0.05, which is the value shown on the 2024/25 graph just before '+1.00'.",
            "zh": "e⁻³ ≈ 0.0498 ≈ 0.05，即原卷图中 '+1.00' 之前的数值。"
          }
        },
        {
          "text": "exp(3.00) ≈ 20.09",
          "correct": false,
          "why": {
            "en": "exp(3) is the reciprocal e³, not e⁻³.",
            "zh": "exp(3)=e³ 是 e⁻³ 的倒数。"
          }
        },
        {
          "text": "−3.00",
          "correct": false,
          "why": {
            "en": "−3.00 is the input, not exp(−3.00).",
            "zh": "−3.00 是输入值，不是 exp(−3.00)。"
          }
        },
        {
          "text": "1/3 ≈ 0.33",
          "correct": false,
          "why": {
            "en": "1/3 is a reciprocal of the input, not an exponential.",
            "zh": "1/3 是对输入取倒数，不是指数运算。"
          }
        }
      ],
      "steps": {
        "en": [
          "e⁻³ = 1/e³ ≈ 1/20.0855 ≈ 0.0498 ≈ 0.05.",
          "Also d(exp(u))/du = exp(u) ≈ 0.05 at u = −3."
        ],
        "zh": [
          "e⁻³ = 1/e³ ≈ 0.0498 ≈ 0.05。",
          "且在该点 d(exp(u))/du = exp(u) ≈ 0.05。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "exp",
      "level": "exam"
    },
    {
      "id": "cov26-q4-inv-deriv",
      "source": "2025/26 Final · Q4",
      "topic": "Backpropagation",
      "origin": "past",
      "stem": "In the 2025/26 graph, the last operation is `1/x` with input −1.86 and output −0.54. What is its local derivative d(1/x)/dx at x = −1.86?",
      "code": null,
      "diagram": "grad26",
      "options": [
        {
          "text": "−1 / (−1.86)² ≈ −0.289",
          "correct": true,
          "why": {
            "en": "d(x⁻¹)/dx = −x⁻² is always negative; at x = −1.86 it is −1/3.4596 ≈ −0.289.",
            "zh": "d(x⁻¹)/dx = −x⁻² 恒为负；x=−1.86 时为 −1/3.4596≈−0.289。"
          }
        },
        {
          "text": "+1 / (−1.86)² ≈ +0.289",
          "correct": false,
          "why": {
            "en": "The reciprocal derivative always carries a minus sign. Correct basis: Multiplying upstream gradient 1.00 gives −0.289 flowing left.",
            "zh": "倒数导数必带负号。正确依据：上游梯度 1.00 乘以此值，向左传递 −0.289。"
          }
        },
        {
          "text": "−1.86",
          "correct": false,
          "why": {
            "en": "−1.86 is the input value, not its derivative.",
            "zh": "−1.86 是输入值，不是导数。"
          }
        },
        {
          "text": "−0.54",
          "correct": false,
          "why": {
            "en": "−0.54 is the forward output 1/(−1.86), not the derivative.",
            "zh": "−0.54 是前向输出 1/(−1.86)，不是导数。"
          }
        }
      ],
      "steps": {
        "en": [
          "d(1/x)/dx = −1/x²; (−1.86)² = 3.4596 ⇒ −0.289.",
          "Multiplying upstream gradient 1.00 gives −0.289 flowing left."
        ],
        "zh": [
          "d(1/x)/dx = −1/x²；(−1.86)²=3.4596 ⇒ −0.289。",
          "上游梯度 1.00 乘以此值，向左传递 −0.289。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "deriv",
      "level": "exam"
    },
    {
      "id": "cov26-q4-exp-forward",
      "source": "2025/26 Final · Q4",
      "topic": "Backpropagation",
      "origin": "past",
      "stem": "In the 2025/26 computation graph, exp(−2.00) ≈ 0.14. What is the local derivative of this exp node at input −2.00?",
      "code": null,
      "diagram": "grad26",
      "options": [
        {
          "text": "0.14 — the derivative of exp equals its own forward output.",
          "correct": true,
          "why": {
            "en": "d(eᵘ)/du = eᵘ, so at u = −2.00 the local derivative is e⁻² ≈ 0.135 ≈ 0.14 (positive, not negative).",
            "zh": "d(eᵘ)/du = eᵘ，故 u=−2.00 处局部导数为 e⁻²≈0.135≈0.14（为正，不是负值）。"
          }
        },
        {
          "text": "−2.00",
          "correct": false,
          "why": {
            "en": "−2.00 is the input u, not the derivative.",
            "zh": "−2.00 是输入 u，不是导数。"
          }
        },
        {
          "text": "−0.14",
          "correct": false,
          "why": {
            "en": "exp is increasing everywhere, so its derivative is positive. Correct basis: Gradient chain: −0.289 (from 1/x) × 0.14 ≈ −0.0405 ≈ −0.0391 arriving at the first '+' node.",
            "zh": "exp 处处递增，导数为正。正确依据：梯度链：−0.289 × 0.14 ≈ −0.0405 ≈ −0.0391 到达第一个 '+' 节点。"
          }
        },
        {
          "text": "1 / 0.14 ≈ 7.14",
          "correct": false,
          "why": {
            "en": "1/0.14 is the derivative of 1/x, not of exp.",
            "zh": "1/0.14 是 1/x 的导数，不是 exp 的。"
          }
        }
      ],
      "steps": {
        "en": [
          "exp'(u) = exp(u) = 0.14 at u = −2.00.",
          "Gradient chain: −0.289 (from 1/x) × 0.14 ≈ −0.0405 ≈ −0.0391 arriving at the first '+' node."
        ],
        "zh": [
          "exp'(−2.00)=exp(−2.00)≈0.14。",
          "梯度链：−0.289 × 0.14 ≈ −0.0405 ≈ −0.0391 到达第一个 '+' 节点。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "deriv",
      "level": "exam"
    },
    {
      "id": "cov26-q4-grad-w1",
      "source": "2025/26 Final · Q4",
      "topic": "Backpropagation",
      "origin": "past",
      "stem": "In the 2025/26 graph, p1 = w1 · x1 = 1.00 × 3.00 = 3.00, and the gradient g ≈ −0.0391 arriving at p1 is copied from the first '+' node. What is ∂L/∂w1?",
      "code": null,
      "diagram": "grad26",
      "options": [
        {
          "text": "g · x1 = −0.0391 × 3.00 ≈ −0.117",
          "correct": true,
          "why": {
            "en": "For p = w1·x1, ∂p/∂w1 = x1 = 3.00, so ∂L/∂w1 = g · x1 ≈ (−0.0391)(3.00) ≈ −0.117 (same rule as ∂L/∂w0 = g·x0 ≈ −0.0782).",
            "zh": "对 p=w1·x1，∂p/∂w1=x1=3.00，故 ∂L/∂w1 = g·x1 ≈ (−0.0391)×3.00 ≈ −0.117（与 ∂L/∂w0=g·x0≈−0.0782 同理）。"
          }
        },
        {
          "text": "g · w1 = −0.0391 × 1.00 ≈ −0.0391",
          "correct": false,
          "why": {
            "en": "g·w1 is ∂L/∂x1, the gradient with respect to the input x1.",
            "zh": "g·w1 是 ∂L/∂x1（对输入 x1 的梯度）。"
          }
        },
        {
          "text": "g / x1 = −0.0391 / 3.00 ≈ −0.0130",
          "correct": false,
          "why": {
            "en": "Multiplication's local derivative is the OTHER factor, so we multiply by x1, not divide.",
            "zh": "乘法节点的局部导数是另一个因子，应乘 x1 而非除。"
          }
        },
        {
          "text": "+0.117",
          "correct": false,
          "why": {
            "en": "The sign stays negative: g<0 and x1=+3.00.",
            "zh": "g<0 且 x1=+3.00，结果仍为负。"
          }
        }
      ],
      "steps": {
        "en": [
          "For p = w1·x1: ∂L/∂w1 = g_p · x1 and ∂L/∂x1 = g_p · w1.",
          "g_p ≈ −0.0391, x1 = 3.00 ⇒ ∂L/∂w1 ≈ −0.117."
        ],
        "zh": [
          "对 p=w1·x1：∂L/∂w1 = g_p·x1，∂L/∂x1 = g_p·w1。",
          "g_p≈−0.0391，x1=3.00 ⇒ ∂L/∂w1≈−0.117。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "gradient",
      "level": "exam"
    },
    {
      "id": "covr-q5-exp-forward",
      "source": "2025/26 Resit · Q5",
      "topic": "Backpropagation",
      "origin": "past",
      "stem": "In the 2025/26 Resit computation graph, exp(1.00) = 2.72. What is the local derivative of this exp node with respect to its input?",
      "code": null,
      "diagram": "gradr",
      "options": [
        {
          "text": "2.72 — exp'(u) = exp(u) = 2.72 at u = 1.00.",
          "correct": true,
          "why": {
            "en": "The derivative of eᵘ is eᵘ itself, so at u=1.00 the local derivative equals the forward output e ≈ 2.718 ≈ 2.72.",
            "zh": "eᵘ 的导数是它本身，因此在 u=1.00 处局部导数等于前向输出 e≈2.718≈2.72。"
          }
        },
        {
          "text": "1.00",
          "correct": false,
          "why": {
            "en": "1.00 is the input value, not the derivative.",
            "zh": "1.00 是输入值，不是导数。"
          }
        },
        {
          "text": "1 / 2.72 ≈ 0.368",
          "correct": false,
          "why": {
            "en": "1/2.72 would come from a 1/x node, not exp.",
            "zh": "1/2.72 是 1/x 的导数形式，不属于 exp。"
          }
        },
        {
          "text": "−2.72",
          "correct": false,
          "why": {
            "en": "exp is increasing; its derivative is positive. Correct basis: With upstream gradient 1.00, the gradient reaching the input of exp is +2.72.",
            "zh": "exp 递增，导数为正。正确依据：上游梯度 1.00 经此节点向左传递 +2.72。"
          }
        }
      ],
      "steps": {
        "en": [
          "exp'(u) = exp(u) ⇒ exp'(1.00) = e ≈ 2.72.",
          "With upstream gradient 1.00, the gradient reaching the input of exp is +2.72."
        ],
        "zh": [
          "exp'(u)=exp(u) ⇒ exp'(1.00)=e≈2.72。",
          "上游梯度 1.00 经此节点向左传递 +2.72。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "deriv",
      "level": "exam"
    },
    {
      "id": "covr-q5-add-copies",
      "source": "2025/26 Resit · Q5",
      "topic": "Backpropagation",
      "origin": "past",
      "stem": "In the Resit graph, the '+' node has local derivative 1 for each input. If gradient +2.72 arrives at its output, what gradient does each of its two input branches receive?",
      "code": null,
      "diagram": "gradr",
      "options": [
        {
          "text": "+2.72 each — addition copies the upstream gradient unchanged to every branch.",
          "correct": true,
          "why": {
            "en": "For z = a + b, ∂z/∂a = ∂z/∂b = 1, so g_a = g_b = g_z = +2.72, independent of branch magnitudes.",
            "zh": "对 z=a+b，∂z/∂a=∂z/∂b=1，故 g_a=g_b=g_z=+2.72，与两条分支的数值大小无关。"
          }
        },
        {
          "text": "+1.36 each (split equally)",
          "correct": false,
          "why": {
            "en": "Addition does not split the gradient in half; that is not the chain rule. Correct basis: Here g_z = +2.72 reaches both branches (then ×(−1) flips one to −2.72).",
            "zh": "加法不会把梯度平分。正确依据：此处 +2.72 同时到达两条分支（随后 ×(−1) 把梯度变为 −2.72）。"
          }
        },
        {
          "text": "+2.72 to one branch and 0 to the other",
          "correct": false,
          "why": {
            "en": "Both inputs receive the gradient unless a local derivative is 0.",
            "zh": "除非局部导数为 0，否则两条输入分支都会收到梯度。"
          }
        },
        {
          "text": "−2.72 each",
          "correct": false,
          "why": {
            "en": "The sign is preserved: addition's local derivative is +1.",
            "zh": "加法局部导数为 +1，符号不变。"
          }
        }
      ],
      "steps": {
        "en": [
          "z = a + b ⇒ g_a = g_z · ∂z/∂a = g_z, g_b = g_z · ∂z/∂b = g_z.",
          "Here g_z = +2.72 reaches both branches (then ×(−1) flips one to −2.72)."
        ],
        "zh": [
          "z=a+b ⇒ g_a=g_z，g_b=g_z。",
          "此处 +2.72 同时到达两条分支（随后 ×(−1) 把梯度变为 −2.72）。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "deriv",
      "level": "exam"
    },
    {
      "id": "cov24-q5-a-13",
      "source": "2024/25 Final · Q5(a)",
      "topic": "CNN & Convolution",
      "origin": "past",
      "stem": "For the 2024/25 convolution (stride 1, padding 1), what is S(1, 3) of the padded 5×5 output? (All S(i,j) coordinates are 0-indexed.)",
      "code": null,
      "diagram": "cnn24",
      "options": [
        {
          "text": "−1",
          "correct": true,
          "why": {
            "en": "The window at (1,3) of I (no zero-padding terms) gives 0·1+3·0+(−1)·1 + 1·(−1)+2·1+1·2 + (−2)·1+1·2+1·1 = −1.",
            "zh": "(1,3) 窗口不越界，计算 0·1+3·0+(−1)·1 + 1·(−1)+2·1+1·2 + (−2)·1+1·2+1·1 = −1。"
          }
        },
        {
          "text": "7",
          "correct": false,
          "why": {
            "en": "7 is S(0,2), S(1,2) and S(2,1), not S(1,3).",
            "zh": "7 是 S(0,2)、S(1,2)、S(2,1)，不是 S(1,3)。"
          }
        },
        {
          "text": "5",
          "correct": false,
          "why": {
            "en": "5 is S(3,2), not S(1,3).",
            "zh": "5 是 S(3,2)。"
          }
        },
        {
          "text": "0",
          "correct": false,
          "why": {
            "en": "0 is S(0,4), not S(1,3).",
            "zh": "0 是 S(0,4)。"
          }
        }
      ],
      "steps": {
        "en": [
          "Padded 5×5 output row 1 is [11, 15, 7, −1, −1], so S(1,3) = −1.",
          "Only windows touching the border contain padded zeros."
        ],
        "zh": [
          "填充后输出第 1 行为 [11, 15, 7, −1, −1]，故 S(1,3)=−1。",
          "只有靠边界的窗口才含填充 0。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "pad",
      "level": "exam"
    },
    {
      "id": "cov24-q5-b-01",
      "source": "2024/25 Final · Q5(b)",
      "topic": "CNN & Convolution",
      "origin": "past",
      "stem": "For the 2024/25 convolution with stride 1 and NO padding, what is S(0, 1) of the 3×3 output? (All S(i,j) coordinates are 0-indexed.)",
      "code": null,
      "diagram": "cnn24",
      "options": [
        {
          "text": "7",
          "correct": true,
          "why": {
            "en": "Without padding, S(0,1) uses the 3×3 patch I[0..2, 1..3] (top-left at I[0,1]) aligned with K; its 9-term cross-correlation sum is 7.",
            "zh": "无填充时 S(0,1) 取左上角为 I[0,1] 的 3×3 窗口 I[0..2, 1..3]，与 K 逐项相乘求和得 7。"
          }
        },
        {
          "text": "8",
          "correct": false,
          "why": {
            "en": "8 is the padded 5×5 map's S(0,0), where the kernel is centred on I[0,0] with zero padding — not a no-padding cell.",
            "zh": "8 是加了 1 圈填充后 5×5 输出的 S(0,0)（窗口以 I[0,0] 为中心），不是无填充输出的值。"
          }
        },
        {
          "text": "15",
          "correct": false,
          "why": {
            "en": "15 is the no-pad S(0,0) (patch I[0..2, 0..2]).",
            "zh": "15 是无填充输出的左上角 S(0,0)（窗口 I[0..2, 0..2]）。"
          }
        },
        {
          "text": "−1",
          "correct": false,
          "why": {
            "en": "−1 is the no-pad S(0,2) and S(1,1), not S(0,1).",
            "zh": "−1 是无填充输出的 S(0,2) 与 S(1,1)，不是 S(0,1)。"
          }
        }
      ],
      "steps": {
        "en": [
          "No padding: output (r,c) uses patch I[r..r+2, c..c+2]; the no-pad 3×3 output is [[15,7,−1],[7,−1,5],[7,12,12]].",
          "Hence S(0,1) = 7 (the padded 5×5 map's [1:4,1:4] submatrix)."
        ],
        "zh": [
          "无填充时输出 (r,c) 对应窗口 I[r..r+2, c..c+2]；无填充 3×3 输出为 [[15,7,−1],[7,−1,5],[7,12,12]]。",
          "故 S(0,1)=7（也等于填充 5×5 输出的子矩阵 [1:4,1:4] 对应格）。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2024/25 Final",
      "stratum": "pad",
      "level": "exam"
    },
    {
      "id": "cov26-q5-a-44",
      "source": "2025/26 Final · Q5(a)",
      "topic": "CNN & Convolution",
      "origin": "past",
      "stem": "For the 2025/26 convolution (stride 1, padding 1), what is S(4, 4) of the padded 5×5 output? (All S(i,j) coordinates are 0-indexed.)",
      "code": null,
      "diagram": "cnn26",
      "options": [
        {
          "text": "9",
          "correct": true,
          "why": {
            "en": "The bottom-right window has 4 real input cells and 5 padded zeros; summing the non-zero products gives 9.",
            "zh": "右下角窗口含 4 个真实输入和 5 个填充 0；非零项求和得 9。"
          }
        },
        {
          "text": "−3",
          "correct": false,
          "why": {
            "en": "−3 is S(4,3), not S(4,4).",
            "zh": "−3 是 S(4,3)。"
          }
        },
        {
          "text": "7",
          "correct": false,
          "why": {
            "en": "7 is S(3,2), not the bottom-right value.",
            "zh": "7 是 S(3,2)。"
          }
        },
        {
          "text": "13",
          "correct": false,
          "why": {
            "en": "13 is S(2,4) and S(3,3).",
            "zh": "13 是 S(2,4) 与 S(3,3)。"
          }
        }
      ],
      "steps": {
        "en": [
          "Padded 5×5 output last row is [7, 13, −10, −3, 9], so S(4,4) = 9.",
          "Border windows multiply out-of-range positions by 0."
        ],
        "zh": [
          "填充输出最后一行为 [7, 13, −10, −3, 9]，故 S(4,4)=9。",
          "边界窗口对越界位置按 0 相乘。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "pad",
      "level": "exam"
    },
    {
      "id": "cov26-q5-b-12",
      "source": "2025/26 Final · Q5(b)",
      "topic": "CNN & Convolution",
      "origin": "past",
      "stem": "For the 2025/26 convolution with stride 1 and NO padding, what is S(1, 2) of the 3×3 output? (All S(i,j) coordinates are 0-indexed.)",
      "code": null,
      "diagram": "cnn26",
      "options": [
        {
          "text": "6",
          "correct": true,
          "why": {
            "en": "Without padding, S(1,2) uses the 3×3 patch I[1..3, 2..4] (top-left at I[1,2]) aligned with K; its 9-term sum is 6.",
            "zh": "无填充时 S(1,2) 取左上角为 I[1,2] 的窗口 I[1..3, 2..4]，与 K 逐项相乘求和得 6。"
          }
        },
        {
          "text": "8",
          "correct": false,
          "why": {
            "en": "8 is the no-pad S(0,0) (and the padded map's S(1,1)), not S(1,2).",
            "zh": "8 是无填充输出的 S(0,0)（也是填充输出的 S(1,1)），不是 S(1,2)。"
          }
        },
        {
          "text": "19",
          "correct": false,
          "why": {
            "en": "19 is the no-pad S(0,2) (padded map's S(1,3)), not S(1,2).",
            "zh": "19 是无填充输出的 S(0,2)（填充输出的 S(1,3)），不是 S(1,2)。"
          }
        },
        {
          "text": "−3",
          "correct": false,
          "why": {
            "en": "−3 is the no-pad centre S(1,1) (padded map's S(2,2)).",
            "zh": "−3 是无填充输出的中心 S(1,1)（填充输出的 S(2,2)）。"
          }
        }
      ],
      "steps": {
        "en": [
          "No padding: the no-pad 3×3 output is the padded 5×5 map's [1:4,1:4] submatrix: [[8,4,19],[12,−3,6],[−2,7,13]].",
          "Hence S(1,2) = 6."
        ],
        "zh": [
          "无填充 3×3 输出即填充 5×5 输出的子矩阵 [1:4,1:4]：[[8,4,19],[12,−3,6],[−2,7,13]]。",
          "故 S(1,2)=6。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Final",
      "stratum": "pad",
      "level": "exam"
    },
    {
      "id": "covr-q6-12",
      "source": "2025/26 Resit · Q6(a)",
      "topic": "CNN & Convolution",
      "origin": "past",
      "stem": "For the 2025/26 Resit convolution (stride 1, NO padding), what is S(1, 2) of the 3×3 output? (All S(i,j) coordinates are 0-indexed.)",
      "code": null,
      "diagram": "cnnr",
      "options": [
        {
          "text": "5",
          "correct": true,
          "why": {
            "en": "Without padding, S(1,2) uses the 3×3 patch I[1..3, 2..4] aligned with K: its 9-term sum is 5.",
            "zh": "无填充时 S(1,2) 取窗口 I[1..3, 2..4] 与 K 逐项相乘，9 项求和得 5。"
          }
        },
        {
          "text": "10",
          "correct": false,
          "why": {
            "en": "10 is the no-pad S(0,1) and S(2,2).",
            "zh": "10 是无填充输出的 S(0,1) 与 S(2,2)。"
          }
        },
        {
          "text": "9",
          "correct": false,
          "why": {
            "en": "9 is the no-pad S(2,1) (and the padded map's S(0,0)), not S(1,2).",
            "zh": "9 是无填充输出的 S(2,1)（也是填充输出的 S(0,0)），不是 S(1,2)。"
          }
        },
        {
          "text": "16",
          "correct": false,
          "why": {
            "en": "16 is the no-pad S(0,0) (padded map's S(1,1)).",
            "zh": "16 是无填充输出的 S(0,0)（填充输出的 S(1,1)）。"
          }
        }
      ],
      "steps": {
        "en": [
          "Resit no-pad 3×3 output (row by row): [16, 10, 0]; [7, −4, 5]; [6, 9, 10].",
          "Hence S(1,2) = 5; this equals the padded 5×5 map's S(2,3)."
        ],
        "zh": [
          "Resit 无填充 3×3 输出逐行：[16, 10, 0]；[7, −4, 5]；[6, 9, 10]。",
          "故 S(1,2)=5（等于填充 5×5 输出的 S(2,3)）。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "pad",
      "level": "exam"
    },
    {
      "id": "covr-q6-20",
      "source": "2025/26 Resit · Q6(a)",
      "topic": "CNN & Convolution",
      "origin": "past",
      "stem": "For the 2025/26 Resit convolution (stride 1, NO padding), what is S(2, 0) of the 3×3 output? (All S(i,j) coordinates are 0-indexed.)",
      "code": null,
      "diagram": "cnnr",
      "options": [
        {
          "text": "6",
          "correct": true,
          "why": {
            "en": "Without padding, S(2,0) uses the bottom-left 3×3 patch I[2..4, 0..2] aligned with K; its 9-term sum is 6.",
            "zh": "无填充时 S(2,0) 取左下角 3×3 窗口 I[2..4, 0..2] 与 K 逐项相乘，9 项求和得 6。"
          }
        },
        {
          "text": "7",
          "correct": false,
          "why": {
            "en": "7 is the no-pad S(1,0), one row above.",
            "zh": "7 是无填充输出的 S(1,0)，在上一行。"
          }
        },
        {
          "text": "9",
          "correct": false,
          "why": {
            "en": "9 is the no-pad S(2,1), bottom-middle.",
            "zh": "9 是无填充输出的 S(2,1)，下中格。"
          }
        },
        {
          "text": "−4",
          "correct": false,
          "why": {
            "en": "−4 is the no-pad centre S(1,1).",
            "zh": "−4 是无填充输出的中心 S(1,1)。"
          }
        }
      ],
      "steps": {
        "en": [
          "No-pad output rows: [16, 10, 0]; [7, −4, 5]; [6, 9, 10].",
          "Hence S(2,0) = 6 (equal to the padded 5×5 map's S(3,1))."
        ],
        "zh": [
          "无填充输出逐行：[16, 10, 0]；[7, −4, 5]；[6, 9, 10]。",
          "故 S(2,0)=6（等于填充 5×5 输出的 S(3,1)）。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "2025/26 Resit",
      "stratum": "pad",
      "level": "exam"
    },
    {
      "id": "cov-cnn-formula-35",
      "source": "Extended",
      "topic": "CNN & Convolution",
      "origin": "extended",
      "stem": "For a 5×5 input with a 3×3 kernel, stride 1, how many output cells are produced with padding 1 and with NO padding respectively?",
      "code": null,
      "diagram": "cnn24",
      "options": [
        {
          "text": "25 (5×5) with padding 1, and 9 (3×3) with no padding",
          "correct": true,
          "why": {
            "en": "Output size per dimension = (n + 2p − k)/s + 1. With p=1: (5+2−3)+1=5 → 25 cells; with p=0: (5−3)+1=3 → 9 cells.",
            "zh": "每维输出尺寸 = (n+2p−k)/s + 1。p=1 时 (5+2−3)+1=5 → 25 格；p=0 时 (5−3)+1=3 → 9 格。"
          }
        },
        {
          "text": "9 with padding 1, 25 with no padding",
          "correct": false,
          "why": {
            "en": "Padding preserves size; no padding shrinks it — the values are swapped. Correct basis: n=5, k=3, s=1: p=1 → 5×5=25; p=0 → 3×3=9.",
            "zh": "填充保持尺寸、无填充缩小尺寸，两项被颠倒。正确依据：n=5,k=3,s=1：p=1 → 5×5=25；p=0 → 3×3=9。"
          }
        },
        {
          "text": "16 with padding 1, 4 with no padding",
          "correct": false,
          "why": {
            "en": "16 and 4 come from a 4×4 kernel, not 3×3.",
            "zh": "16、4 对应 4×4 卷积核，不是 3×3。"
          }
        },
        {
          "text": "25 in both cases",
          "correct": false,
          "why": {
            "en": "Only padding 1 preserves 5×5; no padding gives 3×3.",
            "zh": "只有 p=1 保持 5×5；p=0 得到 3×3。"
          }
        }
      ],
      "steps": {
        "en": [
          "Formula: (n + 2p − k)/s + 1.",
          "n=5, k=3, s=1: p=1 → 5×5=25; p=0 → 3×3=9."
        ],
        "zh": [
          "公式：(n+2p−k)/s+1。",
          "n=5,k=3,s=1：p=1 → 5×5=25；p=0 → 3×3=9。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "pad",
      "level": "foundation"
    },
    {
      "id": "cov-cnn-pad-zeros-5x5",
      "source": "Extended",
      "topic": "CNN & Convolution",
      "origin": "extended",
      "stem": "With a 5×5 input, padding 1 adds a border of zeros. How many zero-padded cells are added around the input?",
      "code": null,
      "diagram": "cnn24",
      "options": [
        {
          "text": "16 (7×7 − 5×5)",
          "correct": true,
          "why": {
            "en": "Padding 1 increases each dimension from 5 to 7, giving a 7×7 padded grid; 7×7 − 5×5 = 49 − 25 = 16 border cells are zeros.",
            "zh": "填充 1 使每维从 5 变为 7，得到 7×7 网格；7×7 − 5×5 = 49 − 25 = 16 个边界格为 0。"
          }
        },
        {
          "text": "5",
          "correct": false,
          "why": {
            "en": "5 is the input size, not the number of border cells.",
            "zh": "5 是输入尺寸，不是边界格数。"
          }
        },
        {
          "text": "9",
          "correct": false,
          "why": {
            "en": "9 is the number of kernel entries (3×3).",
            "zh": "9 是卷积核 3×3 的元素个数。"
          }
        },
        {
          "text": "24",
          "correct": false,
          "why": {
            "en": "24 would correspond to a larger padding or wrong arithmetic.",
            "zh": "24 与填充 1 的几何不符。"
          }
        }
      ],
      "steps": {
        "en": [
          "Padded dimensions: (5+2) × (5+2) = 7×7 = 49.",
          "Original cells = 25 ⇒ 49 − 25 = 16 padded zeros."
        ],
        "zh": [
          "填充后尺寸 (5+2)×(5+2)=7×7=49。",
          "原输入 25 格 ⇒ 新增 49−25=16 个 0。"
        ]
      },
      "key": {
        "en": "",
        "zh": ""
      },
      "paper": "Extended",
      "stratum": "pad",
      "level": "foundation"
    }
  ]
};
