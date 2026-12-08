function orebodyCase(id, title, training, comparison, expanded = false) {
  const panels = [
    ["training", ["已知矿体", "Mapped orebodies"], training],
    ["scores", ["预测热力图", "Score map"], [
      "查看模型在矿区内的连续响应，高值区可用于筛选后续对照位置。",
      "The continuous scores show where the model responds most strongly and guide the subsequent map comparison.",
    ]],
    ["threshold", ["阈值分级", "Thresholded overlay"], [
      "对连续得分按阈值分级，并将筛出的响应区叠加到底图上。",
      "Threshold the continuous scores and overlay the resulting response classes on the base map.",
    ]],
    ["comparison", ["局部对照", "Local comparison"], comparison],
  ];
  return {
    id: `orebody-${id}`,
    title,
    expanded,
    stages: panels.map(([stage, label, detail]) => ({
      title: label,
      detail,
      alt: title.map((name, index) => `${name} · ${label[index]}`),
      src: `assets/east-tianshan-transfer/cases/${id}-${stage}.webp`,
    })),
  };
}

// Each key matches the Chinese topic name in resume-data.js.
window.RESEARCH_DETAILS = {
  "跨区域矿体识别": {
    id: "cross-area-orebody-identification",
    preview: {
      "summary": [
        "以 11 个东天山及邻区铜矿化样区为对象，比较三套年度卫星嵌入的跨矿区识别能力，开展留一矿区和目标区少样本试验。",
        "Compare three annual satellite embeddings across 11 copper-mineralised areas using area holdouts and few-shot target experiments."
      ],
      "src": "assets/east-tianshan-transfer/study-area.webp",
      "alt": [
        "东天山及邻区 11 个有标签矿区与 T、S 推演区",
        "The 11 labelled areas in Eastern Tianshan and adjacent regions, with T and S inference areas."
      ]
    },
    overview: [
      "以东天山及邻区 11 个铜矿化样区为对象，用已有矿体图斑标记铜矿化的地表足迹，比较 AlphaEarth、TESSERA 和 OlmoEarth 年度卫星嵌入的跨矿区识别表现。研究通过留一矿区、有向单源迁移和目标区少样本试验，检验哪些识别线索能迁移到训练范围以外。",
      "Across 11 copper-mineralised areas in Eastern Tianshan and adjacent regions, mapped orebody polygons provide labels for surface footprints. Annual AlphaEarth, TESSERA and OlmoEarth embeddings are compared using leave-one-area-out evaluation, directional single-source transfer and few-shot target adaptation.",
    ],
    highlights: [
      [["有标签矿区", "Labelled mining areas"], ["11 个", "11 areas"]],
      [["2018 年三套嵌入的共址样本", "Co-located samples across the three 2018 embeddings"], ["11,427 个", "11,427 samples"]],
      [["每套嵌入的单源迁移方向", "Single-source transfer directions per embedding"], ["110 个", "110 directions"]],
    ],
    methods: [
      {
        title: ["对齐矿体图斑与 10 m 年度卫星嵌入", "Align orebody polygons and 10 m annual satellite embeddings"],
        detail: [
          "统一矿体图斑、背景抽样位置和年度嵌入网格，保留 4,572 个图斑内像元及 6,855 个抽样背景像元。背景标签表示图件上的对照样本。2018 年 AlphaEarth、TESSERA 和 OlmoEarth 分别提供 64、128 和 64 维嵌入，均在相同位置提取并独立建模。",
          "Align orebody polygons, sampled background locations and annual embedding grids. Retain 4,572 pixels inside mapped polygons and 6,855 sampled background pixels. Background labels serve as map-based controls. AlphaEarth, TESSERA and OlmoEarth contribute 64, 128 and 64 features, respectively, at identical locations for separate 2018 models.",
        ],
        figure: { type: "image", src: "assets/east-tianshan-transfer/study-area.webp", title: ["东天山及邻区 11 个有标签矿区与 T、S 推演区", "The 11 labelled areas and the T and S inference areas"] },
      },
      {
        title: ["从训练集回测到完整矿区留出", "Compare training-set fit with complete area holdout"],
        detail: [
          "2017 年以 AlphaEarth 和随机森林比较训练集回测、矿区内定向留出和留一矿区。2018 年统一使用 150 棵树、最大深度 15 和类别均衡权重，每折用 10 个矿区训练，另一个完整矿区仅用于评价。以平均精确率（AP）衡量得分排序，以各测试矿区的正样本比例作参照，并按矿区等权汇总。",
          "For 2017 AlphaEarth and random forests, compare training-set fit, directional holdouts within areas and complete area holdouts. For the 2018 comparison, use 150 trees, maximum depth 15 and balanced class weights, training on ten areas and reserving the eleventh for evaluation. Average precision (AP) measures ranking and is interpreted against each held-out area's positive fraction. Areas receive equal weight in the summary.",
        ],
      },
      {
        title: ["逐对检验迁移方向及矿床类型", "Test transfer direction and deposit type for each pair"],
        detail: [
          "一次仅用一个源矿区训练，再依次在其他矿区评价。每套嵌入得到 110 个有向组合。区内对照按东西或南北方向分割，分割线两侧各设 100 m 保护带。另用福兴与和尔赛两个斑岩矿区检验同类型原型迁移，并与其他类型来源比较。",
          "Train on one source area at a time and evaluate it on every other area, yielding 110 ordered source–target pairs per embedding. Within-area controls use east–west or north–south splits with a 100 m guard on each side. A separate prototype experiment compares the Fuxing and Heersai porphyry pair with sources of other deposit types.",
        ],
        figure: { type: "image", src: "assets/east-tianshan-transfer/directional-transfer-map.png", title: ["各目标区事后选出的最高平均 AP 方向与区内分割", "Top mean-AP direction per target selected after evaluation, with within-area splits"] },
      },
      {
        title: ["四处铜矿的矿区内定向推演", "Directional prediction within four copper districts"],
        detail: [
          "这组高光谱案例以矿区一侧已知矿体构建训练样本，在同一矿区的另一侧查看预测响应。将预测得分分级后，与目标区已知矿体图斑和探槽位置对照。图面对照显示，训练区外的部分预测高值区与已知探槽位置吻合。图斑外响应可作为后续核查线索。",
          "These hyperspectral examples use mapped orebodies on one side of each district for training and inspect model responses on the other side. Classified prediction scores are compared with mapped orebodies and known trenches in the target area. The visual comparison shows that some high-scoring areas outside the training area coincide with known trenches. Responses outside mapped polygons provide leads for follow-up checks.",
        ],
        figure: {
          type: "image", src: "assets/east-tianshan-transfer/cases/held-out-trench-comparison.webp", expanded: true,
          title: ["训练区外预测高值区与已知探槽对照", "High prediction scores and known trenches outside the training area"],
          caption: ["彩色斑块显示分级后的预测响应，红框和箭头标出局部放大范围。", "Coloured patches show classified prediction responses. Red boxes and arrows identify enlarged areas."],
        },
        cases: [
          orebodyCase("fuxing", ["哈密福兴铜矿 · 西部 → 东部", "Fuxing, Hami · West → east"],
            ["从西部已知矿体构建训练样本，将东部已知矿体作为图面对照。", "Training uses mapped western orebodies. Mapped eastern orebodies provide the visual reference."],
            ["东部局部响应沿部分已知矿体图斑分布，可对照其走向和位置。", "Local eastern responses track parts of the mapped orebodies and can be compared with their trend and location."],
            true),
          orebodyCase("heersai", ["伊吾和尔赛铜矿 · 北部 → 东南部", "Heersai, Yiwu · North → southeast"],
            ["从北部小矿体提取训练样本，查看模型向东南部矿体的推演结果。", "Training samples come from a small northern orebody, with predictions inspected against mapped orebodies to the southeast."],
            ["东南部响应与多处已知图斑重叠。未标注位置也出现高值，可作为待复核的线索。", "Southeastern responses overlap several mapped polygons. High scores in unlabelled areas are leads for follow-up checks."]),
          orebodyCase("xiaorequanzi", ["小热泉子铜矿 · 东部 → 西部", "Xiaorequanzi · East → west"],
            ["选择东部已知矿体构建训练样本，查看西部矿体附近的预测响应。", "Training uses mapped eastern orebodies, with predictions inspected near western orebodies."],
            ["对照西部已知矿体图斑，查看阈值筛选后的响应区与矿体位置的对应。", "Compare the thresholded response patches with the locations of the mapped western orebodies."]),
          orebodyCase("caihong", ["彩虹铜矿 · 北部 → 西南部", "Caihong · North → southwest"],
            ["以北部小矿体构建训练样本，查看西南部已知矿体所在范围的响应。", "Training uses a small northern orebody. Responses are inspected where orebodies are mapped in the southwest."],
            ["西南部多处已知矿体附近出现响应，可结合局部叠加图检查其空间对应关系。", "Responses occur near several mapped southwestern orebodies. The local overlay shows their spatial relationship."]),
        ],
      },
      {
        title: ["用少量目标区标签测试适配", "Adapt with a small number of labelled target blocks"],
        detail: [
          "按类别在目标矿区抽取 1、3 或 5 个 200 m 支持块，设置空间隔离带。使用相同的目标测试样本，比较纯源区原型、仅目标区原型、分型和不分型源原型与目标支持的融合效果。支持集的样本用于适配，隔离后的测试样本用于评价。",
          "Select one, three or five 200 m support blocks per class within the target area, with spatial buffers. Evaluate source-only prototypes, target-only prototypes and fusions of typed or untyped source prototypes with target support on matching target test samples. Support samples are used for adaptation and separated test samples for evaluation.",
        ],
        figure: { type: "image", src: "assets/east-tianshan-transfer/fewshot-spatial-splits.png", title: ["目标区支持块、空间隔离带与留出样本", "Target support blocks, spatial buffers and held-out samples"] },
      },
      {
        title: ["冻结模型制图并对照高光谱观测", "Map frozen classifier scores and compare them with hyperspectral observations"],
        detail: [
          "用全部 A–K 样区重新拟合三套随机森林，将模型冻结后应用到路北—云海对照区 T 与东天山推演区 S。保留 10 m 连续得分，并在与 2025 年资源一号影像对照时汇总到 30 m 网格。按空间块留出，检验地形、宽波段反射与去连续统谱形能解释多少得分变化。",
          "Refit the three random forests with all labelled areas A–K, freeze the classifiers and apply them at Lubei–Yunhai (T) and the Eastern Tianshan inference area (S). Retain continuous 10 m scores and aggregate them to 30 m when comparing them with 2025 ZY-1 imagery. Spatial block holdouts assess how much score variation is explained by terrain, broadband reflectance and continuum-removed spectral shape.",
        ],
      },
    ],
    findings: [
      [
        "模型在训练样本上具有较高拟合度，完整留出矿区后表现下降，且不同源区向同一目标的迁移效果差异明显。加入少量目标区图斑标签可改善纯源区原型的表现，矿床分型在同等标注预算下的增益随目标区而异。",
        "High training-set fit declined under complete area holdout, and transfer performance varied across sources for the same target. A small amount of target-area labelling improved source-only prototypes. The benefit of deposit typing at the same label budget varied by target.",
      ],
    ],
    validationTitle: ["跨区评价与推演结果", "Transfer evaluation and inference maps"],
    validation: [
      {
        title: ["2017 年验证层级与 2018 年三模型留出比较", "2017 validation levels and 2018 holdout comparison across three embeddings"],
        description: [
          "2017 年 AlphaEarth 随机森林的矿区宏平均 F1 从训练集回测的 0.9954 降至区内定向留出的 0.1509，完整留一矿区为 0.0369。2018 年 AlphaEarth、TESSERA 和 OlmoEarth 的留一矿区平均 AP 分别为 0.350、0.445 和 0.441，正类比例参照约为 0.400。F1 用于评价固定阈值下的分类，AP 用于评价排序，图中分别标注。",
          "With 2017 AlphaEarth and random forests, area-macro F1 was 0.9954 on the training samples, 0.1509 under directional within-area holdout and 0.0369 in leave-one-area-out evaluation. For 2018, holdout macro AP was 0.350, 0.445 and 0.441 for AlphaEarth, TESSERA and OlmoEarth, against a positive-fraction reference of about 0.400. F1 evaluates classification at a fixed threshold, while AP measures ranking.",
        ],
        wideMedia: true,
        media: [{ type: "image", src: "assets/east-tianshan-transfer/matched-embedding-holdout.png", title: ["2018 年三套年度嵌入的留一矿区结果", "Leave-one-area-out results for three 2018 annual embeddings"] }],
      },
      {
        title: ["迁移效果随源区、目标区和方向变化", "Transfer depends on the source, target and direction"],
        description: [
          "以各目标矿区的正样本比例为参照，AlphaEarth、TESSERA 和 OlmoEarth 分别有 46、57 和 54 个方向的 AP 高于参照，每套均比较 110 个方向。单源原型对照中，TESSERA 的福兴→和尔赛 AP 为 0.614，和尔赛→福兴为 0.772。这组斑岩矿区的双向对照给出了同类型迁移的局部例证。",
          "Against each target area's positive fraction, AP exceeded the reference in 46, 57 and 54 of 110 directions for AlphaEarth, TESSERA and OlmoEarth, respectively. In the separate single-source prototype experiment with TESSERA, Fuxing to Heersai achieved AP 0.614 and the reverse reached 0.772, providing a local example of transfer between porphyry areas.",
        ],
        wideMedia: true,
        media: [
          { type: "image", src: "assets/east-tianshan-transfer/directional-transfer-matrices.png", title: ["三套 2018 年嵌入的单源迁移矩阵", "Single-source transfer matrices for the three 2018 embeddings"] },
          { type: "image", src: "assets/east-tianshan-transfer/porphyry-transfer-examples.png", title: ["福兴—和尔赛斑岩矿区双向原型迁移", "Two-way porphyry prototype transfer between Fuxing and Heersai"] },
        ],
      },
      {
        title: ["少样本标注与 Cross-Mamba 对照", "Few-shot labels and Cross-Mamba comparison"],
        description: [
          "固定在五个满足同一划分条件的矿区，每类加入五个目标支持块后，分型源原型与目标支持融合的 AP 较纯源区分型原型平均提高 0.093、0.124 和 0.114。相同预算下，仅用目标支持和采用不分型源原型的对照也具有竞争力。另以 OlmoEarth 做两阶段场景 Cross-Mamba 试验，11 区零样本 AP 为 0.3741，同折随机森林为 0.4406，未见总体优势。",
          "In five areas meeting the same split criteria, adding five target support blocks per class raised AP over typed source-only prototypes by 0.093, 0.124 and 0.114 across the three embeddings. Target-only support and untyped source fusion were also competitive under the same label budget. In a separate OlmoEarth scene-based Cross-Mamba experiment, zero-shot macro AP was 0.3741 across 11 areas, compared with 0.4406 for the same-fold random forest.",
        ],
        media: [
          { type: "image", src: "assets/east-tianshan-transfer/fewshot-spatial-effects.png", title: ["不同支持块预算下的配对 AP 变化", "Paired AP changes across support-block budgets"] },
          { type: "image", src: "assets/east-tianshan-transfer/cross-mamba-comparison.png", title: ["整场景 Cross-Mamba 的训练与随机森林对照", "Scene-based Cross-Mamba training and random-forest comparison"] },
        ],
      },
      {
        title: ["T、S 推演区得分与地表光谱对照", "Inference scores and surface spectra in T and S"],
        description: [
          "三套模型提供连续得分图与区内高分重叠图，用于观察一致和分歧的位置。控制地形后，宽波段反射特征对解释模型得分的折外 ΔR² 约为 +0.06 至 +0.47，再加入去连续统谱形的增量约为 −0.01 至 +0.05。图上得分未经概率校准，T、S 的矿化结果仍需独立样点核查。",
          "Continuous scores and overlap among high-scoring areas locate agreement and disagreement. With terrain held constant, broadband reflectance features add about +0.06 to +0.47 in out-of-fold R². Adding continuum-removed shape contributes about −0.01 to +0.05. The maps show uncalibrated scores, and mineralisation at T and S still requires independent field checks.",
        ],
        wideMedia: true,
        media: [
          { type: "image", src: "assets/east-tianshan-transfer/target-area-score-maps.png", title: ["T、S 区连续得分与最高十分位的空间重叠", "Continuous scores and spatial overlap of the highest decile in T and S"] },
          { type: "image", src: "assets/east-tianshan-transfer/hyperspectral-score-explanation.png", title: ["宽波段反射与去连续统谱形的解释增量", "Incremental score explanation from broadband reflectance and continuum-removed shape"] },
        ],
      },
    ],
  },
  "铜元素异常提取": {
    id: "mineralisation-indicator-extraction",
    preview: {
      summary: [
        "用 XGBoost 区分矿点与背景样本，再用 SHAP 筛选 9 个指示元素并判断贡献方向。铜、锆、钡的模型重要性居前三。",
        "Use XGBoost to distinguish known occurrences from background samples, then use SHAP to select nine indicators and assess their contribution directions. Cu, Zr and Ba rank highest in model importance.",
      ],
      src: "assets/east-tianshan-indicators/shap-indicator-importance.png",
      alt: [
        "东天山铜矿化指示元素的 SHAP 重要性与贡献分布",
        "SHAP importance and contribution distributions for copper mineralisation indicators in Eastern Tianshan",
      ]
    },
    overview: [
      "以东天山 1:20 万水系沉积物地球化学数据为基础，比较已知铜矿点与区域背景样本的元素组合。用 XGBoost–SHAP 识别对矿点判别贡献较大的元素，再依据各元素的贡献方向进行赋权与组合，为后续弱异常提取提供输入。",
      "Compare element associations at known copper occurrences and regional background samples using 1:200,000 stream-sediment geochemistry from Eastern Tianshan. XGBoost–SHAP identifies influential elements and their contribution directions, informing the weighting and combination used for subsequent weak-anomaly extraction.",
    ],
    highlights: [
      [["水系沉积物化探比例尺", "Stream-sediment survey scale"], ["1:20 万", "1:200,000"]],
      [["优选指示元素", "Selected indicators"], ["9 个", "9 elements"]],
      [["铜的 SHAP 重要性占比", "SHAP importance share for Cu"], ["46.1%", "46.1%"]],
    ],
    methods: [
      {
        title: ["组织矿点与背景样本", "Assemble occurrence and background samples"],
        detail: [
          "整理水系沉积物多元素数据，以已知铜矿点与背景样本为两类训练对象，用 XGBoost 学习元素组合与矿点类别的关系。",
          "Prepare the multielement stream-sediment data and train XGBoost to distinguish known copper occurrences from background samples based on their element associations.",
        ],
        figure: {
          type: "image",
          src: "assets/east-tianshan-indicators/xgboost-shap-workflow.png",
          title: ["XGBoost 矿点判别与 SHAP 解释流程示意", "Illustration of XGBoost occurrence classification and SHAP interpretation"],
        },
      },
      {
        title: ["量化重要性并优选指示元素", "Quantify importance and select indicators"],
        detail: [
          "用各元素的平均绝对 SHAP 值衡量其对模型判别的总体贡献，优选 Cu、Zr、Ba、La、F、Be、Cr、Th 和 Sn。",
          "Rank elements by mean absolute SHAP value to quantify their overall contributions to model predictions. The selected indicators are Cu, Zr, Ba, La, F, Be, Cr, Th and Sn.",
        ],
        figure: {
          type: "image",
          src: "assets/east-tianshan-indicators/shap-indicator-importance.png",
          title: ["9 个指示元素的重要性与 SHAP 贡献分布", "Importance and SHAP contribution distributions of the nine indicators"],
          expanded: true,
        },
      },
      {
        title: ["校正指示方向并组合元素信息", "Account for indicator directions and combine elements"],
        detail: [
          "对照元素含量与样本 SHAP 值的正负，判断元素对矿点类别的贡献方向。图中高含量 Cu 样本主要贡献正值，高含量 Zr 和 Ba 样本主要贡献负值。结合重要性和方向形成多元素组合，供后续相位约束卷积自编码器（PC-CAE）提取综合异常。",
          "Compare concentrations with the signs of sample-level SHAP values to interpret each element's contribution direction. In the plot, high Cu concentrations mostly contribute positively, while high Zr and Ba concentrations mostly contribute negatively. Use both importance and direction to combine indicators for anomaly extraction with a phase-constrained convolutional autoencoder (PC-CAE).",
        ],
      },
    ],
    findings: [
      ["Cu、Zr、Ba 的全局 SHAP 重要性占比分别为 46.1%、13.3% 和 9.7%，合计 69.1%。", "Cu, Zr and Ba account for 46.1%, 13.3% and 9.7% of global SHAP importance, respectively, or 69.1% combined."],
    ],
    validationTitle: ["下游综合异常识别", "Downstream combined anomaly detection"],
    validation: [
      {
        title: ["综合异常分布与 ROC 对比", "Combined anomaly maps and ROC comparison"],
        description: [
          "多元素赋权后的综合异常识别中，PC-CAE、克里金插值和 S–A 分形法的 ROC–AUC 分别为 0.902、0.837 和 0.821。配图展示三种方法的区域异常分布及其与已知矿点的空间关系。",
          "For combined anomaly detection after multielement weighting, ROC–AUC was 0.902 for PC-CAE, 0.837 for Kriging and 0.821 for the S–A fractal method. The maps show regional anomalies and their spatial relation to known occurrences.",
        ],
        wideMedia: true,
        media: [
          { type: "image", src: "assets/east-tianshan-indicators/regional-anomaly-comparison.png", title: ["东天山地球化学异常分布对比", "Comparison of geochemical anomaly maps in Eastern Tianshan"] },
          { type: "image", src: "assets/east-tianshan-indicators/anomaly-roc-comparison.png", title: ["PC-CAE、克里金与 S–A 分形法的 ROC 曲线", "ROC curves for PC-CAE, Kriging and the S–A fractal method"] },
        ],
      },
    ],
    outputListTitle: ["相关论文", "Related publication"],
    outputs: [{
      title: ["东天山铜矿化异常的可解释性赋权与相位约束自编码提取", "Interpretable weighting and phase-constrained autoencoder extraction of copper mineralisation anomalies in East Tianshan"],
      description: ["陈利、张楠楠、林昊，《新疆地质》，2026 年，44(1)。", "Li Chen, Nannan Zhang and Hao Lin. Xinjiang Geology, 2026, 44(1)."],
    }],
  },
  "元素降尺度": {
    id: "elemental-downscaling",
    preview: {
      "summary": [
        "在哈密红岭，将 ZY1-02D 高光谱影像与 1:20 万、1:5 万化探数据按两阶段级联：先在 480 m 重建铜背景，再在 120 m 细化异常带与边界；细尺度推断仍需独立实测样点验证。",
        "At Hongling, Hami, ZY1-02D hyperspectral imagery and 1:200,000/1:50,000 geochemistry are combined in a two-stage cascade: reconstruct the copper background at 480 m, then refine anomaly belts and boundaries at 120 m; the fine-scale estimates still need independent measurements."
      ],
      "src": "assets/geochemical-downscaling/cu-120m-downscaled-reconstruction.webp",
      "alt": [
        "红岭铜元素 120 m 局部推断图（待独立样点验证）",
        "Local 120 m copper inference at Hongling (pending independent-sample validation)."
      ]
    },
    overview: [
      "在东天山哈密红岭一带，融合 ZY1-02D 高光谱影像和两级地球化学数据，先重建铜元素的区域浓度背景，再细化局部矿化异常与边界。",
      "In the Hongling area of Hami, Eastern Tianshan, ZY1-02D hyperspectral imagery and two scales of geochemistry are fused to reconstruct the regional copper background and refine local anomalies and boundaries.",
    ],
    highlights: [
      [["区域化探输入", "Regional geochemical input"], ["1920 m", "1920 m"]],
      [["背景重建", "Background reconstruction"], ["480 m", "480 m"]],
      [["局部细化推断", "Local refinement"], ["120 m", "120 m"]],
    ],
    methods: [
      {
        title: ["配准高光谱影像与两级化探格网", "Align hyperspectral imagery with geochemistry at two scales"],
        detail: [
          "将 1:20 万和 1:5 万化探样点分别作反距离加权（IDW）插值，生成 1920 m 与 480 m 格网。ZY1-02D 原始影像为 30 m、166 个波段，同时保留原始格网和重采样后的 120 m 格网。用滑动窗口从配准后的影像和化探格网中提取位置对应的有效样本。",
          "Use inverse distance weighting (IDW) to interpolate 1:200,000 and 1:50,000 geochemistry onto 1920 m and 480 m grids. The 166-band ZY1-02D imagery is retained at its native 30 m and resampled 120 m resolutions. Extract valid, spatially aligned imagery and geochemistry tiles with a sliding window.",
        ],
        figure: {
          type: "image",
          src: "assets/geochemical-downscaling/geochem-input-scales.webp",
          title: ["红岭高光谱影像与化探数据的尺度配准", "Grid alignment of hyperspectral imagery and geochemistry at Hongling"],
        },
      },
      {
        title: ["HyperGeoFuse-Net 融合高光谱与地球化学特征", "HyperGeoFuse-Net for hyperspectral and geochemical fusion"],
        detail: [
          "高光谱分支提取岩性边界、构造线和地表纹理，地球化学分支编码浓度背景与空间过渡。通过 GeoAdapter 适配地球化学特征的尺度，以双向跨模态注意力融合两支特征，再用 DenseASPP 聚合不同尺度的局部异常和区域背景。",
          "The hyperspectral branch extracts lithological contacts, structural lineaments and textures. The geochemical branch encodes concentration backgrounds and transitions. GeoAdapter aligns geochemical features across scales, bidirectional cross-modal attention fuses the branch features and DenseASPP aggregates local anomalies and regional context across scales.",
        ],
        figure: {
          type: "image",
          src: "assets/geochemical-downscaling/hypergeofuse-network.jpeg",
          title: ["HyperGeoFuse-Net 双分支融合与多尺度解码", "HyperGeoFuse-Net dual-branch fusion and multiscale decoding"],
          expanded: true,
        },
      },
      {
        title: ["先恢复区域背景，再细化局部分布", "Recover the regional background and then refine local detail"],
        detail: [
          "第一阶段融合 120 m 影像和 1920 m 化探格网，以 1:5 万化探的 480 m IDW 格网监督背景重建。第二阶段迁移第一阶段的参数，结合 30 m 高光谱影像估计 120 m 铜元素分布，并将预测聚合回 480 m，以保持区域背景一致。整区制图使用重叠滑窗和加权融合，减少拼接接缝。",
          "Stage one combines 120 m imagery and 1920 m geochemistry to reconstruct the background, supervised by the 480 m IDW grid from 1:50,000 samples. Stage two transfers the first-stage weights and uses 30 m hyperspectral imagery to estimate copper at 120 m, aggregating predictions back to 480 m to preserve background consistency. Overlapping windows and weighted blending reduce seams in the regional map.",
        ],
        figure: {
          type: "image",
          src: "assets/geochemical-downscaling/two-stage-scaling-workflow.jpeg",
          title: ["高光谱与两级化探数据的尺度对齐及级联学习", "Scale alignment and cascaded learning with hyperspectral imagery and two levels of geochemistry"],
        },
      },
    ],
    findings: [
      [
        "480 m 重建保留了红岭一带的区域浓度背景，120 m 推断进一步呈现局部异常带和边界。细尺度异常的位置与强度可作为后续加密采样的核查线索。",
        "The 480 m reconstruction retains the regional concentration pattern at Hongling. The 120 m inference highlights local anomaly belts and boundaries whose positions and intensities can guide denser field sampling.",
      ],
    ],
    validationTitle: ["重建结果与验证口径", "Reconstruction and evaluation"],
    validation: [
      {
        title: ["480 m 铜背景对照与 120 m 局部推断", "480 m copper background agreement and 120 m local inference"],
        description: [
          "红岭试验将 480 m 重建与 1:5 万化探 IDW 参考格网逐像元比较，全区有效像元的 Pearson r 为 0.995、R² 为 0.987、RMSE 为 1.19。这组指标衡量 480 m 格网的一致性。",
          "In the Hongling experiment, pixelwise comparison with the 480 m IDW reference from 1:50,000 geochemistry gives Pearson r = 0.995, R² = 0.987 and RMSE = 1.19 across all valid pixels. These statistics quantify agreement at 480 m.",
        ],
        media: [
          {
            type: "image",
            src: "assets/geochemical-downscaling/cu-120m-downscaled-reconstruction.webp",
            title: ["红岭铜元素 120 m 局部推断", "Local 120 m copper inference at Hongling"],
          },
          {
            type: "image",
            src: "assets/geochemical-downscaling/coarse-480m-validation.webp",
            title: ["480 m 铜背景与化探插值参考对照", "480 m copper background against the interpolated reference"],
          },
        ],
      },
    ],
    outputListTitle: ["阶段成果", "Research outputs"],
    outputs: [
      {
        title: ["会议报告", "Conference presentation"],
        description: [
          "2026 年 4 月 26 日在第十届中国人工智能与大数据地球科学学术研讨会上汇报《ZY1-02D 高光谱与多尺度地球化学数据的融合研究》。",
          "Presented “Fusion of ZY1-02D Hyperspectral Imagery and Multiscale Geochemistry” at the 10th Chinese Symposium on Artificial Intelligence and Big Data in Geoscience on 26 April 2026.",
        ],
      },
    ],
  },
  "铜元素丰度反演": {
    id: "copper-abundance-estimation",
    preview: {
      summary: [
        "在路北—云海，融合 PRISMA 高光谱、180 个实测化探样点及其邻域，用 CNN–SGCN 反演铜丰度。按样点分组测试，最佳模型在 CLR 空间的 R² 为 0.658。",
        "Combine PRISMA imagery, 180 measured geochemical sites and their pixel neighbourhoods to estimate copper abundance around Lubei–Yunhai with CNN–SGCN. The best model achieved a grouped test R² of 0.658 in CLR space.",
      ],
      src: "assets/east-tianshan-copper-estimation/lubei-yunhai-cu-comparison.webp",
      alt: [
        "路北—云海铜丰度分布，左为克里金插值，右为 CNN–SGCN 预测",
        "Copper abundance around Lubei–Yunhai, with kriging on the left and CNN–SGCN predictions on the right",
      ],
    },
    overview: [
      "在东天山路北—云海铜镍矿一带，将 PRISMA 高光谱与地球化学样点配准，用 CNN–SGCN 联合学习光谱特征和空间邻接关系，估计铜丰度的连续分布。通过 SHAP 和图边扰动，核查哪些波段和空间联系影响模型预测。",
      "Around the Lubei and Yunhai copper–nickel deposits in Eastern Tianshan, CNN–SGCN combines aligned PRISMA spectra and geochemical samples with spatial adjacency to estimate continuous copper abundance. SHAP and graph-edge perturbation probe the model's sensitivity to wavelengths and spatial connections.",
    ],
    highlights: [
      [["实测化探样点", "Measured geochemical sites"], ["180 个", "180 sites"]],
      [["PRISMA 有效波段", "Retained PRISMA bands"], ["206 个", "206 bands"]],
      [["按样点分组的测试集 R²", "Sample-group test R²"], ["0.658", "0.658"]],
    ],
    methods: [
      {
        title: ["PRISMA 光谱增强与样点配准", "PRISMA spectral enhancement and sample alignment"],
        detail: [
          "使用 2022 年 4 月 17 日获取的 PRISMA L2D 地表反射率影像，空间分辨率为 30 m，屏蔽水汽吸收和噪声波段后保留 206 个波段。以 180 个实测样点分别构建 3×3 像元窗口，邻近像元以克里金估计值作为标签，共形成 1,620 个标记像元。铜丰度用中心化对数比（CLR）表示，光谱用分数阶导数（FOD）增强。",
          "Use 30 m PRISMA L2D surface reflectance acquired on 17 April 2022, retaining 206 bands after masking water-vapour absorption and noisy bands. Each of 180 measured sites defines a 3 × 3 pixel window. Kriging supplies labels for neighbouring pixels, yielding 1,620 labelled pixels in total. Copper abundance is expressed as a centred log-ratio (CLR), and spectra are enhanced with fractional-order derivatives (FOD).",
        ],
        figure: [
          { type: "image", src: "assets/east-tianshan-copper-estimation/lubei-yunhai-geology-and-samples.webp", title: ["路北—云海研究区地质与样点分布", "Geology and sampling sites of the Lubei–Yunhai study area"] },
          { type: "image", src: "assets/annual-2025/east-tianshan-fractional-derivatives.jpg", title: ["不同阶数处理后的分组光谱响应", "Spectral responses by copper group across derivative orders"] },
        ],
      },
      {
        title: ["双支 CNN–SGCN 光谱与空间融合", "Dual-branch CNN–SGCN for spectral–spatial fusion"],
        detail: [
          "一维 CNN 从导数光谱中学习波形特征。空间分支用 SLIC 将影像划为目标大小约 400 像元的超像素，内部图描述同一超像素内的像元关系，外部图描述相邻超像素间的联系。所用模型的光谱、内部图与外部图预测融合权重依次为 0.03、0.72 和 0.25。",
          "A 1D CNN learns spectral responses from derivative spectra. The spatial branch uses SLIC superpixels with a target size of about 400 pixels. Its internal graph models pixel relationships within each superpixel, and its external graph connects adjacent superpixels. The selected model weights the spectral, internal-graph and external-graph predictions by 0.03, 0.72 and 0.25, respectively.",
        ],
        figure: { type: "image", src: "assets/east-tianshan-copper-estimation/cnn-sgcn-architecture.webp", title: ["光谱 CNN 与空间图卷积的融合框架", "Spectral CNN and spatial graph convolution framework"], expanded: true },
      },
      {
        title: ["用 SHAP 核查敏感波段", "Inspect influential bands with SHAP"],
        detail: [
          "对 1.2 阶 FOD 光谱 CNN 分支开展 DeepSHAP 分析。相对全体像元的平均贡献，高铜组在 977.4、1142.1、2061.4、2283.5 和 2435.5 nm 等波段呈正向差异。与光谱曲线对照，近红外响应可能涉及含铁矿物，2283.5 和 2435.5 nm 附近的短波红外响应可能与羟基和碳酸盐特征有关。",
          "Apply DeepSHAP to the spectral CNN branch using FOD 1.2 inputs. Relative to the global mean contribution, the high-Cu group shows positive contrasts at 977.4, 1142.1, 2061.4, 2283.5 and 2435.5 nm. Comparison with spectral curves suggests possible iron-bearing mineral responses in the NIR and hydroxyl- and carbonate-related features near 2283.5 and 2435.5 nm in the SWIR.",
        ],
        figure: { type: "image", src: "assets/east-tianshan-copper-estimation/deep-shap-copper-groups.webp", title: ["低、中、高铜组的 DeepSHAP 波段贡献对照", "DeepSHAP wavelength contributions across low-, medium- and high-Cu groups"], caption: ["颜色表示组内平均 SHAP 值相对全局平均值的差异。", "Colours show the SHAP contrast between each group's mean and the global mean."] },
      },
      {
        title: ["用图边扰动检验空间邻接作用", "Test spatial dependence through graph-edge perturbation"],
        detail: [
          "固定光谱输入，扰动超像素之间的图边，用预测值的绝对变化衡量局部对空间邻接的敏感程度。三个局部对照中，高铜预测区对邻接关系较敏感，中等预测区的响应较弱，低铜背景的部分边界也出现较高敏感性。",
          "Hold spectral inputs fixed, perturb edges between superpixels and measure absolute prediction changes to quantify local sensitivity to adjacency. In the examples shown, the high-Cu prediction area is sensitive to nearby connections, the intermediate area responds less, and some boundaries within the low-Cu background also show high sensitivity.",
        ],
        figure: { type: "image", src: "assets/east-tianshan-copper-estimation/graph-edge-sensitivity.webp", title: ["原始影像、铜丰度预测与图邻接敏感性", "Original imagery, Cu predictions and graph sensitivity"], caption: ["三列依次为高铜预测区、中等预测区和低铜背景区。", "Columns show high-Cu, intermediate and low-Cu predictions."] },
      },
    ],
    findings: [
      ["对比 0 至 2.0 阶、步长 0.2 的 11 个 FOD 设置，1.2 阶在按实测样点分组的测试中表现最佳，CLR(Cu) 尺度上的 R² 为 0.658、RMSE 为 0.136、MAE 为 0.100。", "Of the 11 FOD orders tested from 0 to 2.0 in steps of 0.2, order 1.2 performed best in sample-group testing, with R² = 0.658, RMSE = 0.136 and MAE = 0.100 on the CLR(Cu) scale."],
    ],
    validationTitle: ["模型评估与铜丰度制图", "Model evaluation and copper abundance mapping"],
    validation: [
      {
        title: ["分数阶导数比较与按样点分组验证", "Derivative-order comparison and sample-group validation"],
        description: [
          "同一实测样点的 9 个像元归入同一组。按铜标签分层划分后，训练集为 145 组（1,305 个像元），测试集为 35 组（315 个像元）。结合散点图、泰勒图与累积分布比较不同阶数的表现，1.2 阶模型对部分高值仍有低估。",
          "Keep all nine pixels associated with each measured site in one group. Target-stratified splitting yields 145 training groups (1,305 pixels) and 35 test groups (315 pixels). Scatter plots, Taylor diagrams and cumulative distributions compare derivative orders. Some high values are still underestimated at order 1.2.",
        ],
        wideMedia: true,
        media: [
          { type: "image", src: "assets/east-tianshan-copper-estimation/fod-order-predicted-and-observed.webp", title: ["11 个导数阶数的观测值与预测值", "Observed and predicted Cu across 11 derivative orders"] },
          { type: "image", src: "assets/east-tianshan-copper-estimation/fod-order-taylor-and-cdf.webp", title: ["各阶数的泰勒图与累积分布对照", "Taylor diagram and cumulative distributions across derivative orders"] },
        ],
      },
      {
        title: ["光谱与空间组件消融", "Ablation of spectral and spatial components"],
        description: [
          "完整模型的测试 R² 为 0.658，仅用光谱 CNN 和仅用空间图的 R² 分别为 0.286 和 0.469。移除内部图后 R² 降至 0.158，移除外部图后降至 0.484。在这组试验中，内部图对测试表现的影响最大。",
          "Test R² is 0.658 for the full model, 0.286 for the spectral CNN alone and 0.469 for the graph alone. Removing the internal graph reduces R² to 0.158, while removing the external graph reduces it to 0.484. The internal graph has the largest impact on test performance in this comparison.",
        ],
      },
      {
        title: ["路北—云海铜丰度空间分布对照", "Comparison of mapped copper abundance around Lubei–Yunhai"],
        description: [
          "以克里金插值为参照，比较同一研究区的铜丰度格局。CNN–SGCN 预测呈现更细的局部变化与过渡边界，可结合断裂、岩性界线和已知矿床选取后续化验位置。",
          "Compare mapped copper abundance in the same area against the kriging reference. CNN–SGCN shows finer local variation and transitions. These features can be considered alongside faults, lithological contacts and mapped deposits when selecting sites for follow-up assays.",
        ],
        wideMedia: true,
        media: [{ type: "image", src: "assets/east-tianshan-copper-estimation/lubei-yunhai-cu-comparison.webp", title: ["路北—云海克里金插值与 CNN–SGCN 预测", "Kriging and CNN–SGCN predictions around Lubei–Yunhai"], caption: ["（a）克里金插值，（b）CNN–SGCN 1.2 阶模型预测。", "(a) Kriging. (b) CNN–SGCN prediction at derivative order 1.2."] }],
      },
      {
        title: ["跨区应用与野外核查", "Cross-area application and field verification"],
        description: [
          "沿用 PRISMA 预处理与 1.2 阶模型，在训练区外进行制图。部分高响应与断裂、花岗岩边缘邻近，可作为野外核查线索。跨区精度仍需对预测异常区和背景区开展独立化验，并进行空间隔离验证。",
          "Apply the same PRISMA preprocessing and trained FOD 1.2 model outside the training area. Some high responses lie near faults and granite margins, suggesting locations for field checks. Transfer accuracy requires independent assays in both predicted anomalies and background areas and spatially separated validation.",
        ],
        wideMedia: true,
        media: [{ type: "image", src: "assets/east-tianshan-copper-estimation/cross-area-cu-prediction.webp", title: ["训练区外的铜插值参照与模型响应", "Interpolated Cu and model response outside the training area"], caption: ["（a）铜插值参照，（b）模型响应。", "(a) Interpolated Cu. (b) Model response."] }],
      },
    ],
    outputListTitle: ["论文与会议报告", "Publication and conference presentation"],
    outputs: [
      {
        title: ["Explainable AI for hyperspectral ore grade estimation: a CNN–SGCN approach for copper exploration in the East Tianshan belt", "Explainable AI for hyperspectral ore grade estimation: a CNN–SGCN approach for copper exploration in the East Tianshan belt"],
        description: ["Advances in Space Research，2026，78(8)，7629–7649。", "Advances in Space Research, 2026, 78(8), 7629–7649."],
        doi: "10.1016/j.asr.2026.07.085",
      },
      {
        title: ["EREE 2026 口头报告", "EREE 2026 oral presentation"],
        description: ["新加坡，2026 年 10 月 5–7 日。", "Singapore, 5–7 October 2026."],
      },
    ],
  },
  "铁、金相关指针矿物识别": {
    id: "iron-gold-indicator-mineral-identification",
    preview: {
      summary: ["用资源一号高光谱影像识别萨瓦亚尔顿—阿万达的三价铁和含铝羟基矿物候选区，并与已知铁、金矿点叠置核查。", "Use ZY-1 hyperspectral imagery to map ferric and aluminium hydroxyl-bearing mineral candidates at Sawayaerdun–Awanda, then compare them with known iron and gold occurrences."],
      src: "assets/south-tianshan-minerals/alteration-mineral-candidates.webp",
      alt: ["蚀变矿物候选区与已知铁金矿点叠置图", "Alteration mineral candidates overlaid with known iron and gold occurrences"],
    },
    overview: [
      "在南天山萨瓦亚尔顿—阿万达示范区，利用资源一号高光谱影像识别三价铁矿物及含铝羟基蚀变矿物。通过跨景校正和多景复核生成候选矿物图，再与已知铁、金矿点对照，为野外核查提供线索。",
      "In the Sawayaerdun–Awanda demonstration area of Southern Tianshan, ZY-1 hyperspectral imagery was used to identify candidate ferric and aluminium hydroxyl-bearing alteration minerals. Cross-scene calibration and repeat observations support a candidate mineral map that was compared with known iron and gold occurrences to guide field checks.",
    ],
    highlights: [
      [["资源一号高光谱影像", "ZY-1 hyperspectral scenes"], ["8 景", "8 scenes"]],
      [["矿物识别格网", "Mineral mapping grid"], ["120 m", "120 m"]],
      [["诊断吸收窗口", "Diagnostic absorption windows"], ["4 个", "4 windows"]],
    ],
    methods: [
      {
        title: ["影像配准与有效观测筛选", "Align imagery and screen valid observations"],
        detail: [
          "按 8 景影像各自的波长表与坏波段标志对齐反射率，在 120 m 格网上配准。利用植被指数、雪指数和反射率阈值筛除高植被覆盖、云雪和阴影候选像元，保留各景有效观测范围。",
          "Align reflectance across eight scenes using their wavelength tables and bad-band flags, then register the imagery on a 120 m grid. Use vegetation and snow indices and reflectance thresholds to mask pixels affected by high vegetation cover, clouds, snow and shadow.",
        ],
        figure: { type: "image", src: "assets/south-tianshan-minerals/zy-hyperspectral-coverage.webp", title: ["南天山资源一号影像覆盖与已知矿点", "ZY-1 coverage and known occurrences in Southern Tianshan"] },
      },
      {
        title: ["利用重叠区域做跨景光谱校正", "Calibrate reflectance using scene overlaps"],
        detail: [
          "提取景间重叠区同一地面位置的有效光谱，用成对反射率的对数比值估计相对增益，并沿波长平滑增益系数。重叠样本按空间分块用于拟合增益、选择校正方案和检验跨景反射率的一致性。",
          "Extract valid spectra at coincident ground locations in scene overlaps. Estimate relative gains from log ratios of paired reflectance and smooth the gains across wavelengths. Separate spatial blocks are used to fit gains, select the calibration scheme and test inter-scene reflectance agreement.",
        ],
      },
      {
        title: ["四个诊断窗口提取吸收特征", "Extract absorption features in four diagnostic windows"],
        detail: [
          "将 USGS 矿物参考谱插值到影像波段中心，在可见光三价铁、近红外三价铁、Al–OH 和 Mg/Fe–OH—碳酸盐窗口分别进行连续统去除与光谱特征拟合（SFF）。可见光窗口区分赤铁矿和针铁矿，近红外窗口复核三价铁吸收。以吸收深度、中心波长、相对拟合残差和前两类得分差筛选候选矿物。",
          "Interpolate USGS reference spectra to image band centres. Apply continuum removal and spectral feature fitting (SFF) in visible ferric iron, near-infrared ferric iron, Al–OH and Mg/Fe–OH plus carbonate windows. The visible window distinguishes hematite from goethite and the near-infrared window checks for ferric absorption. Absorption depth, centre wavelength, relative fit residual and the margin between the two best classes are used to screen candidates.",
        ],
        figure: { type: "image", src: "assets/south-tianshan-minerals/local-spectral-method-comparison.webp", title: ["局部试验 · 吸收参数、SFF 与分段光谱角匹配对照", "Local experiment · Comparing absorption parameters, SFF and windowed spectral angle mapping"] },
      },
      {
        title: ["以多景支持筛选稳定的候选矿物", "Screen candidates using repeat observations"],
        detail: [
          "多景有效覆盖的像元要求同一类别获至少两景、且超过半数有效观测支持。单景检出单独标记，同时保留未判定与无有效观测的区域，便于追溯图上每类候选的观测依据。",
          "Where multiple valid scenes cover a pixel, a candidate class must be supported by at least two scenes and a strict majority of valid observations. Single-scene detections are flagged separately, and areas with no assigned class or no valid observations remain distinct.",
        ],
      },
    ],
    findings: [
      [
        "铁矿点邻近的三价铁候选以针铁矿为主，可作为地表含铁物质氧化与风化的判读线索。金矿点周边常见伊利石等 Al–OH 候选，可结合地质背景核查黏土化或绢云母化。",
        "Goethite was the predominant ferric candidate near known iron occurrences, providing a clue to oxidation and weathering of iron-bearing material. Illite and other Al–OH candidates near gold occurrences help guide checks for argillic or sericitic alteration in their geological setting.",
      ],
    ],
    validationTitle: ["矿物候选图与已知矿点核查", "Candidate mineral map and occurrence checks"],
    validation: [{
      title: ["南天山蚀变矿物候选分布", "Candidate alteration minerals in Southern Tianshan"],
      description: [
        "有效覆盖内 7 个已知铁矿点距最近的针铁矿候选像元均不超过 1 km，其中 6 个不超过 500 m。10 个已知金矿点中，8 个在 1 km 内邻近 Al–OH 候选，其中 6 个邻近伊利石。图幅东北端另有 3 个铁矿点缺少有效影像，未纳入统计。这些距离衡量空间邻近性，矿物类别仍需实地核验。",
        "All seven known iron occurrences with valid coverage were within 1 km of a goethite candidate pixel, and six were within 500 m. Eight of ten known gold occurrences were within 1 km of Al–OH candidates, six near illite. Three additional iron occurrences at the northeastern edge had no valid imagery and were excluded. These distances measure spatial proximity. Mineral assignments still require field verification.",
      ],
      wideMedia: true,
      media: [{ type: "image", src: "assets/south-tianshan-minerals/alteration-mineral-candidates.webp", title: ["高光谱矿物提取结果与铁、金矿点叠置", "Hyperspectral mineral candidates overlaid with known iron and gold occurrences"] }],
    }],
  },
  "地面光谱端元库与蚀变矿物提取": {
    id: "ground-spectral-endmembers-and-alteration-mapping",
    preview: {
      summary: ["比较地面端元、卫星波段和不同光谱匹配方法的对应关系。配图为南天山局部方法试验，区域专属地面端元仍在整理。", "Compare ground endmembers, satellite bands and spectral matching methods. The image shows a local method comparison. Region-specific ground spectra are still being curated."],
      src: "assets/south-tianshan-minerals/local-spectral-method-comparison.webp",
      alt: ["吸收参数、SFF 与分段光谱角匹配的局部对照", "Local comparison of absorption parameters, SFF and windowed spectral angle mapping"],
    },
    overview: ["研究地面光谱端元与卫星像元之间的对应关系，用于识别蚀变矿物组合。", "Studies how ground spectral endmembers relate to satellite pixels for mapping alteration mineral assemblages."],
    methods: [
      ["整理样品光谱和矿物鉴定记录，保留岩性、蚀变和成像条件等元数据。", "Pair sample spectra with mineral identifications and preserve lithology, alteration and acquisition metadata."],
      ["按传感器波段响应转换端元，比较连续谱去除、光谱匹配与解混结果。", "Resample endmembers to sensor band responses and compare continuum removal, spectral matching and unmixing."],
    ],
    progress: ["研究流程已列入专题，南天山专属端元和成果图件待整理。", "The workflow is included as a research topic. Southern Tianshan endmembers and maps are to be curated."],
    outputs: [],
  },
  "多源信息融合与元素反演": {
    id: "multisource-integration-and-elemental-estimation",
    preview: {
      summary: ["融合资源系列高光谱影像与两种比例尺的化探数据，反演 Fe₂O₃、Au 等地球化学指标，并用空间图模型筛查异常。", "Fuse ZY hyperspectral imagery and geochemical data at two survey scales to estimate Fe₂O₃, Au and other indicators, and screen anomalies with a spatial graph model."],
      src: "assets/south-tianshan-minerals/zy-hyperspectral-coverage.webp",
      alt: ["南天山资源一号高光谱影像覆盖及已知矿点", "ZY-1 hyperspectral coverage and known occurrences in Southern Tianshan"],
    },
    overview: [
      "在南天山，将资源系列高光谱影像与 1:20 万区域化探和局部 1:5 万实测数据结合，开展 Fe₂O₃、Au 等 18 项地球化学指标的浓度反演和异常筛查。地球化学数据约束区域背景，高光谱提供局部边界与纹理线索。同步从区域地质和金铜矿床文献中抽取实体及关系，形成可查询的找矿知识图谱。",
      "In Southern Tianshan, ZY hyperspectral imagery is combined with regional 1:200,000 geochemistry and local 1:50,000 measurements to estimate concentrations and screen anomalies for 18 indicators, including Fe₂O₃ and Au. Geochemistry constrains the regional background, and hyperspectral imagery provides local boundary and texture information. Entities and relationships extracted from regional geology and gold–copper deposit literature form searchable exploration knowledge graphs.",
    ],
    highlights: [
      [["资源系列高光谱影像", "ZY hyperspectral imagery"], ["8 景", "8 scenes"]],
      [["反演的地球化学指标", "Geochemical indicators estimated"], ["18 项", "18 indicators"]],
      [["金铜地质知识图谱", "Gold and copper knowledge graphs"], ["3 套", "3 graphs"]],
    ],
    methods: [
      {
        title: ["对齐影像与多尺度化探数据", "Align imagery and geochemistry across scales"],
        detail: [
          "将 8 景高光谱影像与两种比例尺的化探资料配准。用覆盖较广的 1:20 万化探插值描述区域背景和主要异常带，用局部 1:5 万实测数据监督浓度反演，并组织同一批样点开展模型对照。",
          "Register eight hyperspectral scenes with geochemical data at two survey scales. Interpolate the broader 1:200,000 surveys to represent regional background and major anomalies. Use local 1:50,000 measurements to supervise concentration estimation and compare models on the same samples.",
        ],
      },
      {
        title: ["用 HyperGeoFuse-Net 融合光谱与地化背景", "Fuse spectral features and geochemical background with HyperGeoFuse-Net"],
        detail: [
          "高光谱分支提取岩性边界、构造与地表纹理，地球化学分支提取元素背景和区域变化趋势。GeoAdapter 对齐两类特征的尺度，双向跨模态注意力和多尺度上下文模块融合局部细节与区域信息。以粗尺度聚合一致性约束反演结果，并用重叠滑窗加权融合全区预测。",
          "The hyperspectral branch extracts lithological boundaries, structures and surface texture. The geochemical branch models background concentrations and regional trends. GeoAdapter aligns feature scales, and bidirectional cross-modal attention and multiscale context combine local and regional information. Coarse-scale aggregation consistency constrains estimates, while overlapping windows are combined with weighted blending.",
        ],
      },
      {
        title: ["用图属性自编码筛查地球化学异常", "Screen geochemical anomalies with a graph attribute autoencoder"],
        detail: [
          "将遥感与化探融合格网、实测化探样点作为两类节点。连接相邻格网，并在样点与周边格网间建立双向支撑关系。图自编码器聚合邻域信息并重建节点属性，再以训练区重建误差的经验分位数表示相对异常程度。",
          "Represent fused imagery–geochemistry grid cells and measured geochemical samples as two node types. Link neighbouring grid cells and connect samples bidirectionally to nearby cells. A graph autoencoder aggregates neighbourhood information and reconstructs node attributes. Empirical training-area reconstruction-error quantiles provide relative anomaly scores.",
        ],
        figure: {
          type: "image", src: "assets/south-tianshan-minerals/graph-autoencoder-anomaly-workflow.webp",
          title: ["基于空间拓扑与图属性自编码的异常提取流程", "Anomaly screening with spatial topology and graph attribute reconstruction"],
        },
      },
      {
        title: ["抽取地质实体与关系并构建知识图谱", "Extract geological entities and build knowledge graphs"],
        detail: [
          "分别将区域地质资料与金矿床、铜矿床文献配组，用地质知识约束实体关系抽取模型（GKERE）生成实体、属性与关系三元组，去重后导入 Neo4j。另从英文金铜矿床文献构建图谱，用于对照相近矿床类型的地质特征。",
          "Pair regional geology with gold- and copper-deposit literature in separate corpora. The geological knowledge-constrained entity and relation extraction model (GKERE) produces entity, attribute and relationship triples, which are deduplicated and loaded into Neo4j. A companion graph built from English-language gold and copper deposit studies supports comparison of similar deposit types.",
        ],
      },
    ],
    findings: [
      [
        "同样点对照中，HyperGeoFuse 的 log₁₀ RMSE 低于 XGBoost。Fe₂O₃ 由 0.267 降至 0.150，Au 由 0.102 降至 0.097。精细反演阶段使 18 项指标中的 15 项对数 RMSE 较初步预测降低。",
        "On matched samples, HyperGeoFuse reduced log₁₀ RMSE relative to XGBoost from 0.267 to 0.150 for Fe₂O₃ and from 0.102 to 0.097 for Au. Refinement lowered log-scale RMSE for 15 of the 18 indicators relative to the initial estimates.",
      ],
      [
        "Fe₂O₃ 相对异常与部分已知铁矿点在空间上对应。金候选区与留出的实测 Au 高值点在本轮试验中的空间重叠为零。",
        "Relative Fe₂O₃ anomalies correspond spatially to some known iron occurrences. The candidate Au anomalies had zero overlap with the held-out high-Au measurements in this experiment.",
      ],
    ],
    validationTitle: ["元素反演模型对照", "Elemental estimation model comparison"],
    validation: [{
      title: ["南天山多元素反演模型对比", "Model comparison across Southern Tianshan geochemical indicators"],
      wideMedia: true,
      media: [{
        type: "image", src: "assets/south-tianshan-minerals/multielement-inversion-model-comparison.webp",
        title: ["多种反演模型的误差与拟合度", "Estimation errors and goodness of fit across models"],
        caption: ["图中颜色为标准化 RMSE（RMSE 除以观测均值，以百分比表示），圆点大小表示 R²。", "Colour shows standardised RMSE (RMSE divided by the observed mean, expressed as a percentage). Dot size represents R²."],
      }],
    }],
    outputListTitle: ["知识图谱成果", "Knowledge graph outputs"],
    outputs: [
      {
        title: ["南天山金、铜矿床与英文对照知识图谱", "Southern Tianshan gold and copper graphs and an English-language comparison graph"],
        description: [
          "南天山金矿图谱包含 44,632 个实体与属性节点、67,814 条有向关系，铜矿图谱包含 43,706 个节点、65,112 条有向关系。另建有从 50 篇英文论文抽取的金铜矿床知识图谱，供检索和矿床类型对比。",
          "The Southern Tianshan gold graph contains 44,632 entity and attribute nodes and 67,814 directed relationships. The copper graph contains 43,706 nodes and 65,112 directed relationships. A third graph extracted from 50 English-language studies supports retrieval and comparisons across gold and copper deposit types.",
        ],
      },
    ],
  },
  "岩心矿物识别": {
    id: "baoertu-copper-drill-core-spectroscopy",
    preview: {
      summary: ["围绕包尔图铜矿岩芯开展端元解混和矿物识别，开发 H-CoreAR 叠加展示与光谱回查。配图为软件功能演示。", "Study spectral unmixing and mineral identification for Baoertu copper cores and develop H-CoreAR for overlays and spectrum inspection. The image shows the software demo."],
      src: "assets/annual-2025/core-ar-overlay.png",
      alt: ["H-CoreAR 岩芯透视叠加与光谱查询演示", "H-CoreAR demonstration of core overlays and spectrum inspection"],
    },
    overview: ["围绕包尔图铜矿岩芯高光谱资料开展光谱解混、矿物识别及增强现实展示，以便在原始岩芯图像上复核矿物分布。", "Explores spectral unmixing, mineral recognition and augmented reality for Baoertu copper drill-core imagery so that mineral assignments can be checked against the original cores."],
    methods: [
      {
        title: ["岩心端元解混与参考谱匹配", "Drill-core unmixing and reference spectra"],
        detail: ["导入 ENVI 岩心高光谱影像和波长表，自动提取端元并与参考谱库匹配，核对候选矿物、匹配分数与光谱曲线。", "Load ENVI hyperspectral core imagery and wavelengths, extract endmembers and compare them with a reference library. Inspect candidate minerals, match scores and spectra."],
        figure: { type: "image", src: "assets/annual-2025/core-ar-unmixing.png", title: ["H-CoreAR 功能演示 · 端元解混与参考谱匹配", "H-CoreAR demo · Endmember unmixing and spectral matching"] },
      },
      {
        title: ["目标矿物填图与阈值调整", "Target-mineral mapping and thresholds"],
        detail: ["选择标准谱或解混端元作为目标，以 SAM、ACE 等方法生成检测得分图。结合得分直方图调整阈值，得到候选矿物区域的二值掩膜。", "Select a reference spectrum or extracted endmember as the target and map detection scores using methods such as SAM or ACE. Adjust the threshold using the score histogram, then generate a binary mask of candidate mineral regions."],
        figure: { type: "image", src: "assets/annual-2025/core-ar-mapping.png", title: ["H-CoreAR 功能演示 · 检测得分与矿物掩膜", "H-CoreAR demo · Detection scores and mineral mask"] },
      },
      {
        title: ["相机 AR 叠加与点位光谱回查", "Camera AR overlay and pixel-spectrum inspection"],
        detail: ["在矿物图和相机画面上选取四组对应点，将矿物分布热力图透视配准至实物岩心。点击叠加画面即可查看该像元的光谱并与参考谱对照。", "Select four corresponding points in the mineral map and the camera view to register the overlay to the physical core. Click the overlay to inspect a pixel spectrum against a reference."],
        figure: { type: "image", src: "assets/annual-2025/core-ar-overlay.png", title: ["H-CoreAR 功能演示 · 透视叠加与点击取谱", "H-CoreAR demo · Perspective overlay and point-spectrum inspection"], expanded: true },
      },
    ],
    media: [],
    progress: ["H-CoreAR 已形成可运行的软件原型。包尔图现场应用和定量验证材料待补。", "A runnable H-CoreAR prototype is available. Baoertu field application and quantitative validation materials are to be added."],
    outputs: [{ title: ["高光谱岩心实时 AR 矿物分析系统 V1.0", "Real-time AR Mineral Analysis for Hyperspectral Drill Cores V1.0"], description: ["支持矿物填图、AR 叠加和点位光谱查询，已提交软件著作权登记申请。", "Supports mineral mapping, AR overlays and point-spectrum inspection. A software copyright registration application has been submitted."] }],
  },
  "铁、金指针矿物光谱识别与端元库": {
    id: "iron-gold-spectral-endmember-library",
    preview: {
      "summary": [
        "以智博铁矿和阿希金矿为参照，筛选 EnMAP 可识别的指针矿物，建立铁、金参考光谱子库，供后续实测光谱校验。",
        "Use the Zhibo iron and Axi gold deposits to select indicator minerals detectable by EnMAP and build two reference spectral libraries for field comparison."
      ],
      "src": "assets/west-tianshan/iron-usgs-reference-spectra.jpeg",
      "alt": [
        "USGS 子库中的海相火山岩型铁矿指针矿物参考谱",
        "USGS reference spectra for indicator minerals in volcanic-hosted iron deposits"
      ]
    },
    overview: [
      "以阿吾拉勒智博铁矿和吐拉苏盆地阿希金矿为参照，从典型矿物组合中筛选可在 EnMAP 影像上识别的光谱标志，并建立铁、金矿参考光谱子库。",
      "Using the Zhibo iron deposit in Awulale and the Axi gold deposit in the Tulasu Basin as references, the study identifies mineral spectral indicators detectable in EnMAP imagery and builds two reference libraries.",
    ],
    methods: [
      {
        title: ["梳理阿吾拉勒铁矿指针矿物", "Identify indicator minerals for Awulale iron deposits"],
        detail: [
          "以海相火山岩型智博铁矿为例，梳理磁铁矿、赤铁矿及近矿的钠长石—透辉石、阳起石—绿帘石组合。短波红外识别重点关注绿帘石、绿泥石和碳酸盐矿物的诊断吸收。",
          "At the marine volcanic-hosted Zhibo deposit, the study reviews magnetite, hematite and the near-ore albite–diopside and actinolite–epidote assemblages. Shortwave infrared mapping focuses on the diagnostic absorptions of epidote, chlorite and carbonate minerals.",
        ],
        figure: { type: "image", src: "assets/west-tianshan/iron-usgs-reference-spectra.jpeg", title: ["海相火山岩型铁矿参考光谱", "Reference spectra for marine volcanic-hosted iron deposits"] },
      },
      {
        title: ["筛选浅成低温热液型金矿参考谱", "Select reference spectra for epithermal gold deposits"],
        detail: [
          "以阿希金矿为例，梳理石英—绢云母—黄铁矿组合及伊利石、蒙脱石和高岭石等泥化矿物，以含铝羟基矿物的短波红外吸收为主要影像线索，并结合硅化带与构造背景判读。",
          "At the Axi deposit, the study reviews quartz–sericite–pyrite and argillic minerals such as illite, montmorillonite and kaolinite. Shortwave infrared Al–OH absorptions are interpreted alongside silicification and geological structures.",
        ],
        figure: { type: "image", src: "assets/west-tianshan/gold-usgs-reference-spectra.jpeg", title: ["浅成低温热液型金矿参考光谱", "Reference spectra for epithermal gold deposits"] },
      },
    ],
    progressTitle: ["下一步实测校验", "Planned field and laboratory checks"],
    progress: ["拟沿典型矿床剖面采集矿石、蚀变岩和围岩，通过地面光谱、XRD 与显微鉴定补充本地端元，并校验矿物在不同蚀变带中的指示意义。", "Transect sampling of ore, altered rock and wall rock will provide local endmembers through field spectroscopy, XRD and microscopy, and help verify where minerals occur across alteration zones."],
    media: [],
    outputs: [{
      title: ["铁矿与金矿参考光谱子库", "Iron and gold reference spectral libraries"],
      description: ["从 USGS 光谱库选取铁矿参考光谱 12 条和金矿参考光谱 15 条，两库共用 4 条，合计 23 条不同光谱。", "The two libraries contain 12 iron-deposit and 15 gold-deposit reference spectra from USGS, with four shared entries and 23 unique spectra in total."],
    }],
  },
  "植被覆盖区遥感蚀变信息提取": {
    id: "alteration-mapping-under-vegetation",
    preview: {
      "summary": [
        "筛除 EnMAP 影像中的云雪和高植被像元，结合连续统去除与光谱拟合提取六类候选矿物异常，供野外核查。",
        "Mask cloud, snow and high-vegetation pixels in EnMAP imagery and screen for six candidate mineral classes using continuum removal and spectral fitting."
      ],
      "src": "assets/west-tianshan/enmap-mineral-candidates.png",
      "alt": [
        "西天山 EnMAP 指针矿物候选异常与已知矿点对照",
        "EnMAP candidate indicator-mineral anomalies and known occurrences in Western Tianshan."
      ]
    },
    overview: [
      "在西天山 EnMAP 有效覆盖区开展 30 m 矿物候选异常制图。当前试验先筛出云雪较少、植被干扰较弱的像元，再用诊断吸收波段匹配参考光谱。",
      "Pilot mapping at 30 m uses valid EnMAP pixels across Western Tianshan. Screening limits cloud, snow and high vegetation cover before matching reference spectra in diagnostic absorption windows.",
    ],
    methods: [
      {
        title: ["光谱质量筛查与植被掩膜", "Spectral quality screening and vegetation masking"],
        detail: ["12 景 EnMAP L2A 影像去除景间重叠后在区内覆盖约 7700 km²。屏蔽云、云影、雪和高植被覆盖像元后，9 景用于本轮异常提取。", "Twelve EnMAP L2A scenes cover about 7,700 km² within the study area after overlap is removed. Nine scenes met the quality criteria for this round of mapping after masking clouds, shadows, snow and high vegetation cover."],
        figure: { type: "image", src: "assets/west-tianshan/enmap-true-colour.webp", title: ["质量掩膜处理后的 EnMAP 30 m 真彩色影像", "EnMAP 30 m true-colour imagery after quality masking"] },
      },
      {
        title: ["连续统去除与光谱特征拟合", "Continuum removal and spectral feature fitting"],
        detail: ["在相同的短波红外诊断区间，对影像像元与 USGS 参考谱进行连续统去除（CR），再用光谱特征拟合（SFF），提取高岭石、蒙脱石、白云母、绿泥石、绿帘石和方解石六类候选异常。", "Apply continuum removal (CR) to image pixels and USGS references in the same diagnostic shortwave infrared windows. Spectral feature fitting (SFF) identifies candidate kaolinite, montmorillonite, white mica, chlorite, epidote and calcite anomalies."],
      },
    ],
    progressTitle: ["覆盖区方法的下一步试验", "Next experiments for vegetated terrain"],
    progress: ["实施方案拟用实测植被、土壤和矿物端元比较线性与 Hapke 非线性解混，评价不同植被覆盖度下矿物识别的适用范围。", "The implementation plan calls for comparing linear and Hapke nonlinear unmixing with measured vegetation, soil and mineral endmembers to assess the method across different vegetation cover levels."],
    media: [],
    outputs: [{
      title: ["六类矿物候选异常图", "Candidate maps for six minerals"],
      description: [
        "伊宁市北部的高岭石候选异常可结合火山岩、断裂和硅化线索核查。尼勒克西南部的绿帘石候选异常需结合矿物共生关系判断蚀变阶段。",
        "Candidate kaolinite anomalies north of Yining can be checked against volcanic rocks, faults and silicification. Mineral associations can help determine the alteration stage of candidate epidote anomalies southwest of Nilka.",
      ],
      wideMedia: true,
      media: [{ type: "image", src: "assets/west-tianshan/enmap-mineral-candidates.png", title: ["EnMAP 指针矿物候选异常与已知矿点对照", "EnMAP candidate indicator mineral anomalies and known occurrences"] }],
    }],
  },
  "遥感与地球化学融合反演": {
    id: "western-tianshan-hyperspectral-geochemical-inversion",
    preview: {
      "summary": [
        "在西部试验区，以历史化探插值为背景，结合 EnMAP 矿物光谱特征和 NDVI 校正局部残差，生成 Fe₂O₃ 与 Au 的 30 m 相对高值筛查图；空间分块验证和野外核查仍待开展。",
        "In the western pilot area, interpolated historical geochemistry forms the background while EnMAP mineral spectral features and NDVI correct local residuals, producing 30 m Fe₂O₃ and Au relative-high screening maps; spatial-block validation and field checks remain pending."
      ],
      "src": "assets/west-tianshan/fe2o3-fusion-prediction.webp",
      "alt": [
        "西天山西部试验区 Fe₂O₃ 30 m 融合预测图（相对高值筛查）",
        "Pilot Fe₂O₃ fusion prediction on a 30 m grid in western Western Tianshan (relative-high screening)."
      ]
    },
    overview: [
      "在西天山西部试验区，融合 EnMAP 矿物光谱特征与历史化探样点，预测 30 m 格网上的 Fe₂O₃ 和 Au 分布。两幅试验图有效覆盖约 3409 km²，可用于筛查相对高值区。",
      "The western pilot area combines EnMAP mineral spectral features and historical geochemical samples to predict Fe₂O₃ and Au on a 30 m grid. The maps provide about 3,409 km² of valid coverage for screening relative highs.",
    ],
    methods: [
      {
        title: ["构建化探趋势背景", "Estimate the geochemical background"],
        detail: ["利用历史化探样点，在 EnMAP 影像的有效覆盖区逐像元进行反距离加权（IDW），分别估计 Fe₂O₃ 和 Au 的背景分布。", "Use inverse distance weighting (IDW) of historical geochemical samples to estimate Fe₂O₃ and Au background values for each valid EnMAP pixel."],
      },
      {
        title: ["用矿物光谱和 NDVI 校正局部残差", "Correct local residuals using mineral spectra and NDVI"],
        detail: ["将六类矿物的光谱匹配特征及归一化植被指数（NDVI）与化探样点空间配对，用岭回归估计插值残差，再与 IDW 背景相加形成融合预测图。", "Match spectral fitting features for six minerals and the normalised difference vegetation index (NDVI) to geochemical samples. Fit ridge regression to the interpolation residuals and add its predictions to the IDW background."],
      },
    ],
    progressTitle: ["后续验证", "Planned evaluation"],
    progress: ["下一步将以独立样点做空间分块验证，比较融合预测与仅用化探插值的误差，并结合矿物异常布设实地核查点。", "Spatial block validation with independent samples will compare the fusion model with geochemistry-only interpolation. Mineral anomalies will also guide field verification."],
    media: [],
    outputs: [
      {
        title: ["Fe₂O₃ 融合预测试验图", "Pilot Fe₂O₃ fusion prediction"],
        wideMedia: true,
        media: [{ type: "image", src: "assets/west-tianshan/fe2o3-fusion-prediction.webp", title: ["Fe₂O₃ 30 m 网格预测", "Fe₂O₃ prediction on a 30 m grid"] }],
      },
      {
        title: ["Au 融合预测试验图", "Pilot Au fusion prediction"],
        wideMedia: true,
        media: [{ type: "image", src: "assets/west-tianshan/au-fusion-prediction.webp", title: ["Au 30 m 网格预测", "Au prediction on a 30 m grid"] }],
      },
    ],
  },
  "区域尺度蚀变矿物识别": {
    id: "regional-alteration-mineral-mapping",
    preview: {
      summary: ["从 37 景资源一号高光谱影像提取绢云母、高岭土、针铁矿等 8 类蚀变矿物线索，编制东昆仑西段分级图和组合图。", "Use 37 ZY-1 hyperspectral scenes to produce graded maps and an assemblage map for eight alteration minerals, including sericite, kaolinite and goethite."],
      src: "assets/east-kunlun/regional-alteration.webp",
      alt: ["东昆仑西段 8 类矿物蚀变分布图", "Regional map of eight alteration minerals in western Eastern Kunlun"],
    },
    overview: ["在东昆仑西段金锑成矿带，利用 37 景资源一号高光谱影像开展区域蚀变矿物识别。将不同景的反射率与参考光谱统一比较，获得单矿物分级和组合分布图。", "Mapping across the western Eastern Kunlun gold–antimony belt uses 37 ZY-1 hyperspectral scenes. A consistent comparison of reflectance and reference spectra across scenes produces graded mineral maps and an assemblage map."],
    methods: [
      {
        title: ["影像校正与有效像元筛选", "Image correction and pixel screening"],
        detail: ["批量开展 ZY1E AHSI/VNIC 辐射定标、FLAASH 大气校正、正射校正和坐标统一。对 AHSI 剔除坏波段并掩膜水体、云雪和阴影，以 VNIC 增强 RGB 镶嵌辅助检查接边和定位。", "Batch radiometric calibration, FLAASH atmospheric correction, orthorectification and coordinate harmonisation are applied to ZY1E AHSI/VNIC imagery. Bad bands, water, clouds, snow and shadows are masked in AHSI, while an enhanced VNIC RGB mosaic supports alignment and seam checks."],
        figure: { type: "image", src: "assets/east-kunlun/atmospheric-correction.webp", title: ["FLAASH 大气校正前后影像与光谱对照", "Imagery and spectra before and after FLAASH correction"] },
      },
      {
        title: ["参考谱匹配与光谱角制图", "Reference spectra and spectral angle mapping"],
        detail: ["依据诊断吸收特征筛选参考谱，用光谱角制图（SAM）匹配高岭土、绢云母、方解石、白云石、褐铁矿、针铁矿、绿泥石和绿帘石。", "Reference spectra are screened for diagnostic absorption features. Spectral angle mapping (SAM) identifies kaolinite, sericite, calcite, dolomite, limonite, goethite, chlorite and epidote."],
        figure: { type: "image", src: "assets/east-kunlun/argillic-alteration-spectra.webp", title: ["黏土化蚀变矿物的参考光谱特征", "Reference spectra of argillic alteration minerals"] },
      },
      {
        title: ["相对分级与跨景镶嵌", "Relative grading and mosaicking"],
        detail: ["结合亮度和光谱对比度复核匹配结果，抑制重复异常角度和孤立小斑块。汇总单矿物相对等级，结合已知矿床、构造与围岩查看矿物组合的空间分布。", "Brightness and spectral contrast help screen repeated anomalous angle values and isolated patches. Relative mineral grades are mosaicked and reviewed alongside known deposits, structures and host rocks."],
        figure: { type: "image", src: "assets/east-kunlun/sericite-classes.webp", title: ["绢云母蚀变矿物分级成果", "Graded sericite alteration map"] },
      },
    ],
    findings: [["8 类矿物分级图刻画区域蚀变组合。结合构造位置和地球化学异常优先核查 Al–OH 与铁染共现区域，图中等级反映匹配强度。", "Eight graded mineral maps describe regional alteration assemblages. Structural and geochemical information helps prioritise areas where Al–OH and iron staining co-occur. The mapped grades express match strength."]],
    outputListTitle: ["区域制图成果", "Regional map"],
    outputs: [{
      title: ["东昆仑西段金锑成矿带蚀变矿物综合图", "Alteration minerals in the western Eastern Kunlun gold–antimony belt"],
      wideMedia: true,
      media: [{ type: "image", src: "assets/east-kunlun/regional-alteration.webp", title: ["8 类蚀变矿物区域分布", "Regional distribution of eight alteration minerals"] }],
    }],
  },
  "多元素丰度反演": {
    id: "eastern-kunlun-elemental-inversion",
    preview: {
      summary: ["对齐 ZY1E 高光谱与多尺度化探，对比 Sb、As 等 15 种元素的反演和降尺度结果，并提取可与蚀变和构造对照的异常。", "Align ZY1E hyperspectral imagery and multiscale geochemistry to compare estimation and downscaling for 15 elements, including Sb and As, and extract anomalies for review against structures and alteration."],
      src: "assets/east-kunlun/sb-rf-map.webp",
      alt: ["1∶5 万化探约束的锑元素随机森林反演图", "Random forest antimony estimate constrained by 1:50,000 geochemistry"],
    },
    overview: ["融合 ZY1E 高光谱影像和多尺度化探，针对 Sb、As、Hg、Au 等 15 种元素比较实测点反演、插值趋势识别与降尺度融合，提取可与蚀变、构造叠加核查的异常区域。", "ZY1E hyperspectral imagery and geochemistry at two scales support measured-point estimation, interpolated trends and downscaling for 15 elements, including Sb, As, Hg and Au. The resulting anomalies can be checked against alteration and structures."],
    methods: [
      {
        title: ["1:5 万实测点配对反演", "Measured-point estimation at 1:50,000"],
        detail: ["在化探样点位置提取遥感光谱及其变换特征，按元素训练随机森林和一维卷积网络（1D-CNN），用留出样点检查预测误差。", "Spectral and transformed image features are extracted at geochemical sample locations. Random forest and 1D CNN models are fitted by element and assessed against held-out observations."],
        figure: { type: "image", src: "assets/east-kunlun/paired-geochemical-samples.webp", title: ["化探观测与高光谱像元的配对方式", "Pairing geochemical observations with hyperspectral pixels"] },
      },
      {
        title: ["1:20 万背景趋势与降尺度", "Regional trends at 1:200,000 and downscaling"],
        detail: ["以反距离加权（IDW）构建区域元素背景，和高光谱像元配对形成伪标签。另用 HyperGeoFuse-Net 开展级联降尺度，以粗尺度背景约束区域趋势，并由遥感特征补充局部变化。", "Inverse distance weighting (IDW) provides a regional background that is paired with hyperspectral pixels as pseudo-labels. HyperGeoFuse-Net also explores cascaded downscaling, constraining broad trends with coarse geochemistry and refining local variation with image features."],
        figure: [
          { type: "image", src: "assets/east-kunlun/idw-pseudo-sampling.webp", title: ["IDW 插值趋势与伪样本构建", "IDW trends and pseudo-sample construction"] },
          { type: "image", src: "assets/east-kunlun/hypergeofuse.webp", title: ["HyperGeoFuse-Net 两阶段降尺度", "Two-stage HyperGeoFuse-Net downscaling"] },
        ],
      },
      {
        title: ["锑异常提取与多证据对照", "Antimony anomaly extraction and review"],
        detail: ["从连续反演面中提取 S–A（谱–面积）分形异常，比较不同建模路线的共同响应，重点查看 Sb 与 As、Hg、Au 伴生异常及蚀变带的空间对应。", "Spectrum–area (S–A) fractal analysis extracts anomalies from continuous estimates. Shared responses across models are compared, focusing on areas where Sb, As, Hg and Au anomalies coincide with alteration."],
      },
    ],
    findings: [["形成 15 种元素反演与异常图。区域成果用于识别连续异常带和筛查候选区，局部含量推断仍需与实测化探核对。", "The project produced estimates and anomaly maps for 15 elements. Regional products support delineation of continuous anomalies and candidate screening. Local concentration estimates require checks against geochemical observations."]],
    outputListTitle: ["锑元素成果图", "Antimony maps"],
    outputs: [{
      title: ["Sb 点对点反演与 S–A 异常", "Measured-point Sb estimation and S–A anomalies"],
      media: [
        { type: "image", src: "assets/east-kunlun/sb-rf-map.webp", title: ["1:5 万化探约束的 Sb 随机森林反演", "Random forest estimate of Sb from 1:50,000 geochemistry"] },
        { type: "image", src: "assets/east-kunlun/sb-sa-anomalies.webp", title: ["Sb 的 S–A 异常提取结果", "S–A anomalies for Sb"] },
      ],
    }],
  },
  "矿体识别与找矿靶区预测": {
    id: "eastern-kunlun-orebody-target-prediction",
    preview: {
      summary: ["用已知矿体和背景样本训练模型，叠加锑及伴生元素异常和区域构造筛选候选靶区。硝尔库勒以 L1 取样，并与已知 L14 位置对照。", "Use mapped orebodies and background samples to screen candidate targets alongside antimony anomalies and structures. At Xiaoerkule, predictions based on L1 samples are compared with the mapped L14 orebody."],
      src: "assets/east-kunlun/xiaoerkule-l14-comparison.webp",
      alt: ["硝尔库勒预测高响应区与已知 L14 矿体对照", "Model response and the known L14 orebody at Xiaoerkule"],
    },
    overview: ["以已知矿体和背景样本为监督信息，开展区域矿体有利性制图，并把矿体模型结果与锑及伴生元素异常、蚀变组合和构造线索结合，用于靶区优选。硝尔库勒的 L1–L14 是矿区尺度对照案例。", "Known orebodies and background samples support regional orebody favourability modelling. Model outputs are combined with antimony and associated anomalies, alteration and structural evidence to prioritise targets. Xiaoerkule provides a district-scale L1–L14 comparison."],
    methods: [
      {
        title: ["已知矿体监督与区域概率制图", "Known-orebody supervision and regional mapping"],
        detail: ["统一硝尔库勒、双湖南、紫戈壁和红山顶西等矿体矢量与影像坐标，组织矿体和背景样本。比较随机森林、ExtraTrees、梯度提升、MLP 与 1D-CNN 等模型，镶嵌概率结果并提取连续候选斑块。", "Orebody polygons for Xiaoerkule, Shuanghunan, Zigebi, western Hongshanding and other sites are aligned with imagery to obtain positive and background samples. Random forest, ExtraTrees, gradient boosting, MLP and 1D CNN models are compared, then probability maps are mosaicked and coherent candidate patches are extracted."],
        figure: { type: "image", src: "assets/east-kunlun/orebody-prediction.webp", title: ["东昆仑西段区域矿体识别成果", "Regional orebody recognition in western Eastern Kunlun"] },
      },
      {
        title: ["硝尔库勒矿区试验 · L1 出露取样", "Xiaoerkule case · Sampling the L1 outcrop"],
        detail: ["从 L1 已知地表出露范围提取样本，利用 AlphaEarth 遥感特征预测矿区模型响应，并在同一底图叠加 L14 已知矿体，检查高值带的位置。", "Samples from the known L1 outcrop are used with AlphaEarth features to map local model response. The mapped L14 orebody is overlaid on the same base map to assess spatial agreement."],
        figure: [
          { type: "image", src: "assets/east-kunlun/xiaoerkule-l1-samples.webp", title: ["硝尔库勒 L1 已知矿体出露与样本分布", "Known L1 outcrop and sample locations at Xiaoerkule"] },
          { type: "image", src: "assets/east-kunlun/xiaoerkule-model-prediction.webp", title: ["L1 样本驱动的矿区预测响应", "Prediction response from L1 samples"] },
        ],
      },
    ],
    findings: [["硝尔库勒试验中，模型高响应带与已知 L14 矿体在空间上对应。区域综合靶区用于安排后续野外验证。", "The Xiaoerkule experiment shows spatial overlap between high model responses and the known L14 orebody. Regional targets guide follow-up field checks."]],
    validationTitle: ["矿区对照试验", "District-scale comparison"],
    validation: [{
      title: ["L14 已知矿体与预测结果对照", "Prediction compared with the known L14 orebody"],
      wideMedia: true,
      media: [{ type: "image", src: "assets/east-kunlun/xiaoerkule-l14-comparison.webp", title: ["硝尔库勒预测高响应区与 L14 位置", "High-response area and L14 at Xiaoerkule"] }],
    }],
    outputListTitle: ["区域靶区成果", "Regional targeting"],
    outputs: [{
      title: ["东昆仑西段锑矿找矿靶区", "Antimony exploration targets in western Eastern Kunlun"],
      description: ["综合 Sb 及伴生元素异常、蚀变组合、预测高值与地质背景，形成待核查靶区。", "Candidate targets combine Sb and associated anomalies, alteration assemblages, high model responses and geological context."],
      wideMedia: true,
      media: [{ type: "image", src: "assets/east-kunlun/regional-targets.webp", title: ["区域找矿靶区预测图", "Regional map of candidate exploration targets"] }],
    }],
  },
  "多尺度岩性识别与制图": {
    id: "eastern-kunlun-multiscale-lithology-mapping",
    preview: {
      summary: ["用 1:5 万地质图提供局部训练标签，结合 1:25 万区域地质先验和多源遥感识别 66 类岩性组合，再在各组合内推断单岩性候选。", "Use 1:50,000 maps for local training labels, then combine 1:250,000 geological priors with multisource imagery to map 66 assemblages and infer candidate lithologies within them."],
      src: "assets/east-kunlun/lithology-regional-assemblages.webp",
      alt: ["区域岩性组合预测及前两类得分差", "Regional lithological assemblage predictions and top-two score margins"],
    },
    overview: [
      "在东昆仑，将 1:25 万区域地质图、1:5 万局部地质图与高光谱、多光谱和 DEM 配准，识别岩性组合的分布。模型保留同一组合内部的多个谱型，再用岩性组合限定单岩性候选范围，为露头调查和采样核查提供位置。",
      "In Eastern Kunlun, align 1:250,000 regional and 1:50,000 local maps with hyperspectral imagery, multispectral imagery and a DEM to map lithological assemblages. The model retains multiple spectral patterns within an assemblage, then uses the assemblage to constrain candidate lithologies for outcrop checks and sampling.",
    ],
    highlights: [
      [["岩性组合预测", "Predicted lithological assemblages"], ["66 类", "66 classes"]],
      [["有效预测区", "Area with predictions"], ["13,383 km²", "13,383 km²"]],
      [["制图输出网格", "Output grid spacing"], ["10 m", "10 m"]],
    ],
    methods: [
      {
        title: ["多尺度地质数据与岩性组合标签", "Multiscale geological data and assemblage labels"],
        detail: [
          "资料准备包括 2 幅 1:25 万图件、9 幅 1:5 万图件、19 景 ZY1E AHSI 高光谱（30 m、151 个波段）、8 景多光谱（10 m、8 个波段）和 30 m DEM。按主岩性与伴生岩性整理图斑描述，建立 71 种组合标签。例如，黄羊岭组二段的图件描述归并为页岩、岩屑砂岩、钙质粉砂岩和泥质灰岩组合。",
          "The input inventory includes two 1:250,000 maps, nine 1:50,000 maps, 19 ZY1E AHSI scenes (30 m, 151 bands), eight multispectral scenes (10 m, eight bands) and a 30 m DEM. Dominant and associated lithologies are harmonised into a catalogue of 71 assemblage labels. For example, the second member of the Huangyangling Formation is encoded as a shale, lithic sandstone, calcareous siltstone and argillaceous limestone assemblage.",
        ],
        figure: { type: "image", src: "assets/east-kunlun/lithology-source-coverage.webp", title: ["东昆仑遥感影像与地质图件覆盖", "Remote-sensing and geological map coverage in Eastern Kunlun"] },
      },
      {
        title: ["图斑内缩与多谱型样本筛选", "Polygon setbacks and sample screening across spectral patterns"],
        detail: [
          "优先从距图斑边界 45 m 以上的位置取样，样本不足时依次缩至 30 m 和 15 m，要求原生 30 m 高光谱像元至少 90% 的面积落在图斑内。在 PCA 空间划分谱型，核查光谱质量，并以对应 3×3 多光谱像元的纹理均一性筛选样本。按类别、图件来源和谱型分配样本，保留组合内部的光谱差异。",
          "Prefer samples at least 45 m inside polygon boundaries, relaxing the setback to 30 m and then 15 m where needed. At least 90% of each native 30 m hyperspectral pixel must lie inside the polygon. Group spectra in PCA space, check spectrum quality and screen for texture uniformity in the corresponding 3 × 3 multispectral window. Allocate samples by class, map source and spectral pattern to retain within-assemblage variation.",
        ],
        figure: { type: "image", src: "assets/east-kunlun/lithology-within-assemblage-spectra.webp", title: ["同一砂岩—泥页岩组合图斑中的影像与光谱差异", "Image and spectral variation within a sandstone–shale assemblage polygon"] },
      },
      {
        title: ["多源影像与地质先验联合分类", "Image features and geological priors for classification"],
        detail: [
          "1:5 万图件提供主要监督，1:25 万图件在局部覆盖及其缓冲区外提供低权重标签，并将区域岩性父类作为软先验。网络用光谱与空间双分支融合高光谱、多光谱和地形特征，每个组合学习 1–3 个谱型原型。区域组合预测采用 10 m 输出网格，前两类得分差用来定位需要复核的区段。",
          "Use the 1:50,000 maps for primary supervision and the 1:250,000 maps for low-weight labels beyond the local coverage and its buffer zone. A coarse geological parent class supplies a soft prior. Spectral and spatial branches fuse hyperspectral, multispectral and terrain features, learning one to three spectral prototypes per assemblage. Regional predictions use a 10 m output grid. The margin between the two highest scores helps locate areas for review.",
        ],
        figure: { type: "image", src: "assets/east-kunlun/multiscale-lithology-workflow.webp", title: ["多尺度地质先验约束的岩性识别技术路线", "Lithology mapping workflow with multiscale geological priors"], expanded: true },
      },
      {
        title: ["组合约束下的单岩性候选提取", "Constituent lithology candidates within assemblages"],
        detail: [
          "固定组合图，只在各组合包含的岩性之间比较。用单岩性图斑及跨图斑重复出现的谱型建立候选原型，并用 USGS 参考谱核对谱形和诊断吸收。采用系数非负且和为 1 的约束解混，估计各候选岩性的相对光谱贡献，记录首选、歧义和低支持区。",
          "Fix the assemblage map and compare only the lithologies it permits. Build candidate prototypes from single-lithology polygons and spectral patterns that recur across polygons. Use USGS reference spectra to check spectral shapes and diagnostic absorptions. Nonnegative, sum-to-one unmixing estimates relative spectral contributions and identifies first choices, ambiguous cases and areas of low support.",
        ],
        figure: { type: "image", src: "assets/east-kunlun/lithology-member-illustration.webp", title: ["组合约束下的单岩性首选与歧义区示意", "Illustration of first-choice and ambiguous lithologies within an assemblage"] },
      },
    ],
    findings: [
      ["66 类组合模型在 15,588 个同区高置信图件标签留出像元上，整体准确率为 83.31%，Macro-F1 为 84.95%。评价以原生 30 m 高光谱像元为单位。部分成分相近的砂岩、粉砂岩和页岩组合的逐类 F1 约为 50%–60%。", "The 66-class model achieved 83.31% overall accuracy and 84.95% macro-F1 on 15,588 held-out native 30 m pixels with high-confidence map labels in the study area. Some assemblages with similar sandstone, siltstone and shale constituents scored about 50%–60% on per-class F1."],
      ["用局部图件核查组合边界、混合像元和组合定义差异。模型识别出的接触带、易混组合和单岩性候选仍需独立露头调查与光谱测量验证。", "Use local maps to check assemblage boundaries, mixed pixels and differences in class definitions. Predicted contacts, easily confused assemblages and constituent lithology candidates require independent outcrop checks and spectral measurements."],
    ],
    validationTitle: ["图件标签评价与局部对照", "Map-label evaluation and local comparisons"],
    validation: [
      {
        title: ["质量筛选与等量随机取样对照", "Quality screening versus equal-count random sampling"],
        description: [
          "在同一批 15,588 个高置信验证像元上比较全部候选样本、等量随机样本和质量筛选样本三种设置。质量筛选与等量随机两组均各用 52,186 个训练样本，整体准确率分别为 83.11% 和 82.11%，Macro-F1 分别为 84.71% 和 83.74%。",
          "Compare all candidate samples, equal-count random sampling and quality-screened sampling on the same 15,588 high-confidence validation pixels. Each of the two matched-count runs uses 52,186 training samples. Quality screening and random sampling achieved 83.11% and 82.11% overall accuracy, respectively, with macro-F1 scores of 84.71% and 83.74%.",
        ],
        wideMedia: true,
        media: [{ type: "image", src: "assets/east-kunlun/lithology-sample-screening-comparison.webp", title: ["三种样本设置的整体准确率与 Macro-F1", "Overall accuracy and macro-F1 for three sampling settings"] }],
      },
      {
        title: ["分类表现与三个图件覆盖区的空间对照", "Classification performance and comparisons across three map areas"],
        media: [
          { type: "image", src: "assets/east-kunlun/lithology-assemblage-evaluation.webp", title: ["组合分类留出标签评价", "Held-out assemblage label evaluation"] },
          { type: "image", src: "assets/east-kunlun/lithology-local-comparison.webp", title: ["红山顶、北部和南部覆盖区的原图、预测与差异", "Source maps, predictions and disagreements for Hongshanding and the northern and southern map areas"] },
        ],
      },
      {
        title: ["双湖南、红山顶西与紫戈壁局部对照", "Local comparisons at Shuanghu South, western Hongshanding and Zigebi"],
        description: [
          "以三个地段的 1:2,000 地质图核查局部预测。双湖南另有 1:5 万图件可对照。该地段的单岩性推断中可见泥质粉砂岩与岩屑砂岩互层的分布线索，可用于确定后续野外核查位置。",
          "Review local predictions against 1:2,000 maps at three sites. A 1:50,000 map also covers Shuanghu South, where inferred constituent lithologies indicate interbedded argillaceous siltstone and lithic sandstone. The comparison helps identify locations for field checks.",
        ],
        wideMedia: true,
        media: [{ type: "image", src: "assets/east-kunlun/lithology-shuanghunan-scale-comparison.webp", title: ["双湖南三种比例尺地质图与两级岩性预测", "Three geological map scales and two levels of lithological prediction at Shuanghu South"] }],
      },
    ],
    outputListTitle: ["岩性制图成果", "Lithological maps"],
    outputs: [
      {
        title: ["66 类岩性组合与相邻得分类别的竞争区", "66 lithological assemblages and areas of class competition"],
        wideMedia: true,
        media: [
          { type: "image", src: "assets/east-kunlun/lithology-regional-assemblages-overlay.webp", title: ["东昆仑全区岩性组合分布与图例", "Regional assemblage map and legend for Eastern Kunlun"] },
          { type: "image", src: "assets/east-kunlun/lithology-regional-assemblages.webp", title: ["全区组合预测与前两类得分差", "Regional assemblage predictions and top-two score margin"] },
        ],
      },
      {
        title: ["单岩性候选分布", "Distribution of candidate constituent lithologies"],
        wideMedia: true,
        media: [
          { type: "image", src: "assets/east-kunlun/lithology-regional-members-overlay.webp", title: ["东昆仑全区单岩性候选分布与图例", "Regional map and legend of candidate constituent lithologies in Eastern Kunlun"] },
        ],
      },
    ],
  },
  "新疆大红柳滩稀有金属锂光谱特征分析": {
    id: "west-kunlun-spectral-indicators",
    preview: {
      summary: [
        "对比阿克萨依、509 和龙门山的实测岩样光谱，从吸收位置、深度和面积等参数中筛选含锂伟晶岩的短波红外识别线索。",
        "Compare measured spectra from Akesayi, 509 and Longmenshan to identify shortwave infrared features of lithium-bearing pegmatites.",
      ],
      src: "assets/dahongliutan-spectral/spectral-graphical-abstract.webp",
      alt: ["大红柳滩伟晶岩光谱特征筛选、随机森林识别与 GF-5 高光谱制图", "Spectral feature selection, random-forest identification, and GF-5 hyperspectral mapping of Dahongliutan pegmatites"],
    },
    overview: [
      "以西昆仑大红柳滩的阿克萨依、509 和龙门山三个矿区为对象，比较含锂与不含矿伟晶岩的实测反射光谱。通过薄片鉴定和吸收波形定量分析，筛选具有矿化指示意义的短波红外特征，为卫星高光谱识别提供依据。",
      "This study compares measured reflectance spectra of lithium-bearing and barren pegmatites from the Akesayi, 509 and Longmenshan deposits in Dahongliutan, Western Kunlun. Thin-section identification and quantitative absorption analysis establish shortwave-infrared indicators for satellite hyperspectral mapping.",
    ],
    highlights: [
      [["光谱库典型岩样", "Representative rocks in the spectral library"], ["140 件", "140 specimens"]],
      [["诊断特征分析", "Diagnostic spectral analysis"], ["49 件伟晶岩", "49 pegmatites"]],
      [["含矿与不含矿伟晶岩在 2200 nm 附近的吸收位置差异", "Difference in absorption position near 2200 nm between mineralised and barren pegmatites"], ["约 10 nm", "≈10 nm"]],
    ],
    sampling: {
      introduction: [
        "研究区位于新疆和田县西昆仑与喀喇昆仑结合部。野外工作选取出露与矿化条件不同的阿克萨依、509 道班西和龙门山，沿垂直伟晶岩脉的路线采集岩体、含矿与不含矿伟晶岩及围岩。",
        "The study area lies in Hotan County, Xinjiang, where the Western Kunlun meets the Karakoram. Traverses perpendicular to pegmatite dikes at Akesayi, 509 West and Longmenshan sampled intrusive rocks, mineralised and barren pegmatites, and wall rock under different exposure and mineralisation conditions.",
      ],
      maps: [
        {
          tab: ["大红柳滩区位", "Dahongliutan overview"],
          title: ["西昆仑大红柳滩研究区", "Dahongliutan study area in Western Kunlun"],
          src: "assets/dahongliutan-spectral/sampling-overview.webp",
          detail: ["区域图以 G219 国道和大红柳滩为参照，展示稀有金属矿点、地层和构造。切换矿区可查看岩脉和岩石采样点。", "The regional map uses the G219 highway and Dahongliutan as landmarks and shows rare-metal occurrences, strata and faults. Select a site to view dikes and rock-sampling locations."],
        },
        {
          tab: ["阿克萨依", "Akesayi"],
          site: "akesayi",
          title: ["阿克萨依岩脉与岩样位置", "Akesayi dikes and rock-sampling locations"],
          src: "assets/dahongliutan-spectral/sampling-akesayi.webp",
          detail: ["矿区在喀拉喀什河南岸，邻近大红柳滩兵站。绿色圆点为采样点，红色为含矿伟晶岩脉。", "Akesayi is on the south bank of the Karakash River near the Dahongliutan station. Green dots indicate sampling locations and red marks mineralised pegmatite dikes."],
          photos: [
            { src: "assets/dahongliutan-spectral/field-samples/akesayi-ak-01-1.webp", title: ["阿克萨依岩样记录 · AK-01", "Akesayi sample record · AK-01"] },
            { src: "assets/dahongliutan-spectral/akesayi-outcrops.webp", title: ["岩脉出露与地貌景观", "Dike outcrops and landscape"] },
          ],
        },
        {
          tab: ["509 道班西", "509 West"],
          site: "509",
          title: ["509 道班西岩样采样位置", "Rock-sampling locations at 509 West"],
          src: "assets/dahongliutan-spectral/sampling-509.webp",
          detail: ["矿区位于 509 道班西侧支沟。绿色圆点记录野外采样位置，图中同时展示了岩体、地层与伟晶岩脉的分布。", "The deposit lies in a tributary valley west of the 509 road maintenance station. Green dots mark field sampling locations alongside intrusions, strata and pegmatite dikes."],
          photos: [
            { src: "assets/dahongliutan-spectral/509-rocks.webp", title: ["镜下、手标本与野外照片", "Thin sections, hand specimens and field views"] },
            { src: "assets/dahongliutan-spectral/509-outcrops.webp", title: ["岩脉出露与地貌景观", "Dike outcrops and landscape"] },
          ],
        },
        {
          tab: ["龙门山", "Longmenshan"],
          site: "longmenshan",
          title: ["龙门山岩样采样位置", "Rock-sampling locations at Longmenshan"],
          src: "assets/dahongliutan-spectral/sampling-longmenshan.webp",
          detail: ["矿区位于大红柳滩兵站东南约 26 公里。绿色圆点展示岩样采样位置与伟晶岩脉、围岩的空间关系。", "Longmenshan lies about 26 km southeast of the Dahongliutan station. Green dots show where rock specimens were collected in relation to pegmatite dikes and wall rock."],
          photos: [
            { src: "assets/dahongliutan-spectral/longmenshan-rocks.webp", title: ["镜下、手标本与野外照片", "Thin sections, hand specimens and field views"] },
            { src: "assets/dahongliutan-spectral/longmenshan-outcrops.webp", title: ["岩脉出露与地貌景观", "Dike outcrops and landscape"] },
          ],
        },
      ],
      analysisSamples: [
        "本专题分析的是 2021 年 7 月采集的 49 件伟晶岩。按报告样品编号统计，阿克萨依 14 件、509 道班西 30 件、龙门山 5 件。509 的样品来自 4 条采样线及Ⅵ号矿区。",
        "This spectral study analysed 49 pegmatite specimens collected in July 2021. The report assigns 14 to Akesayi, 30 to 509 West and five to Longmenshan. The 509 specimens came from four sampling traverses and zone VI.",
      ],
      fieldwork: [
        "切换到「采样点」可查看 2021 年外业记录。509 道班西和龙门山地质图上的绿点为 2022 年 7 月调查点位，两矿区合计采集 108 件岩石样品。",
        "The Sampling points view shows the 2021 field records. Green points on the geology maps for 509 West and Longmenshan show the July 2022 survey, which collected 108 rock specimens from the two sites.",
      ],
    },
    workflowOverview: {
      type: "image", src: "assets/dahongliutan-spectral/spectral-research-workflow.webp",
      title: ["含矿伟晶岩光谱识别技术路线图", "Workflow for spectral identification of mineralised pegmatites"],
      caption: [
        "薄片鉴定提供含矿性标签。光谱预处理后，分别筛选全谱特征波段和提取局部吸收参数，再用随机森林识别，结合 ROC 曲线评价结果。",
        "Thin-section identification supplies mineralisation labels. After spectral preprocessing, selected full-spectrum bands and local absorption parameters are used for random-forest classification and ROC evaluation.",
      ],
    },
    methods: [
      {
        title: ["岩脉采样与薄片标注", "Dike sampling and thin-section labelling"],
        detail: [
          "沿垂直岩脉的测线采样，每条岩脉取多个样品，以覆盖粗粒伟晶岩中不均匀的矿物分布。结合手标本和正交偏光下的薄片鉴定区分含矿性。典型含矿样品以长石、石英和锂辉石为主，典型不含矿样品以钾长石、石英和电气石为主。",
          "Collect multiple specimens along traverses perpendicular to the dikes to capture mineral heterogeneity in coarse-grained pegmatites. Classify specimens using hand samples and thin sections under crossed polars. Typical mineralised specimens contain feldspar, quartz and spodumene, while typical barren specimens contain K-feldspar, quartz and tourmaline.",
        ],
        figure: {
          type: "image", src: "assets/dahongliutan-spectral/pegmatite-thin-sections.webp", expanded: true,
          title: ["伟晶岩手标本与矿物标注薄片", "Pegmatite hand specimens and mineral annotations in thin sections"],
          caption: [
            "a、b 为贫锂伟晶岩，c、d 为富锂伟晶岩。a、c 为手标本，b、d 为对应薄片显微图。Kfs 为钾长石，Elb 为电气石，Pl 为斜长石，Qtz 为石英，Spd 为锂辉石，Ms 为白云母，Ab 为钠长石。",
            "Panels a and b show lithium-poor pegmatite, and c and d show lithium-rich pegmatite. Panels a and c are hand specimens, and b and d are thin-section micrographs. Kfs is potassium feldspar, Elb tourmaline, Pl plagioclase, Qtz quartz, Spd spodumene, Ms muscovite, and Ab albite.",
          ],
        },
      },
      {
        title: ["室内测谱与预处理", "Laboratory spectroscopy and preprocessing"],
        detail: [
          "使用 OreXpress 在室内测量 350–2500 nm 反射光谱，采样间隔 1 nm。每隔 10 件样品用白板定标，同一件样品重复测量后取平均。用 Savitzky–Golay 平滑减弱噪声，以连续统去除凸显吸收形态，以一阶导数分析反射率随波长的变化。",
          "Measure 350–2500 nm reflectance with OreXpress at 1 nm sampling intervals. Calibrate against a white reference every ten specimens and average repeat measurements for each specimen. Use Savitzky–Golay smoothing for noise reduction, continuum removal to emphasise absorption shapes, and first derivatives to analyse changes in reflectance with wavelength.",
        ],
        figure: [
          {
            type: "image", src: "assets/dahongliutan-spectral/reflectance-transformations.webp", expanded: true,
            title: ["伟晶岩反射光谱的四种变换", "Four transformations of pegmatite reflectance spectra"],
            caption: [
              "a 为一阶导数，b 为二阶导数，c 为标准正态变换，d 为连续统去除。色标表示样品锂含量（ppm）。",
              "Panel a shows the first derivative, b the second derivative, c the standard normal variate transformation, and d continuum removal. The colour scale represents specimen lithium concentration (ppm).",
            ],
          },
          {
            type: "image", src: "assets/dahongliutan-spectral/spectrometer-rocks.webp",
            title: ["室内光谱测量", "Laboratory spectral measurement"],
          },
        ],
      },
      {
        title: ["局部诊断吸收参数", "Local diagnostic absorption parameters"],
        detail: [
          "从连续统去除后的谱线中选定 5 个诊断区间，先定位吸收谷，再测算吸收深度、半高宽、面积和不对称性。下方演示采用同一件伟晶岩的实测光谱。",
          "Select five diagnostic intervals in the continuum-removed spectra. Locate each absorption minimum, then calculate its depth, full width at half maximum, area and asymmetry. The demonstration uses measured spectra from one pegmatite specimen.",
        ],
        demo: "absorption",
      },
      {
        title: ["全谱重采样与波段筛选", "Full-spectrum resampling and band selection"],
        detail: [
          "比较 5–145 nm 的重采样间隔，选用 35 nm 进行全谱分析。对原始反射率、去包络线光谱和一阶导数三种数据分别采用最小角回归和遗传算法筛选，共得到 6 组特征波段。",
          "Compare resampling intervals from 5 to 145 nm and use the best-performing interval in this comparison, 35 nm. Apply least-angle regression and a genetic algorithm to each of three representations: raw reflectance, continuum-removed spectra and first derivatives. This yields six selected band subsets.",
        ],
        figure: {
          type: "image", src: "assets/dahongliutan-spectral/workflow-band-selection.webp",
          title: ["六组全谱特征的筛选结果", "Band selection across six full-spectrum subsets"],
        },
      },
    ],
    spectrum: {
      defaultBand: 2,
      note: ["选择波段，比较含锂与不含矿伟晶岩的实测平均光谱。吸收特征反映矿物组合与蚀变差异，可作为含锂伟晶岩的间接线索。", "Select a band to compare mean measured spectra of lithium-bearing and barren pegmatites. These features reflect differences in mineral assemblages and alteration and provide indirect indicators of lithium-bearing pegmatites."],
      curves: window.DAHONGLIUTAN_SPECTRAL_MEANS,
      sequence: [
        {
          title: ["筛选诊断区间", "Select diagnostic intervals"],
          src: "assets/dahongliutan-spectral/ppt-local-intervals.webp",
          detail: ["对比含矿和不含矿伟晶岩的去包络线谱，选出五个具有稳定吸收的区间。", "Compare continuum-removed spectra of mineralised and barren pegmatites to select five intervals with recurring absorption features."],
        },
        {
          title: ["比较吸收位置", "Compare absorption positions"],
          src: "assets/dahongliutan-spectral/band-positions.webp",
          detail: ["按样品编号比较各区间的吸收位置，观察同一诊断特征在不同矿区、不同样品间的变化。", "Compare absorption wavelengths by sample ID to see how a diagnostic feature varies across sites and specimens."],
        },
        {
          title: ["比较波形参数", "Compare waveform measures"],
          src: "assets/dahongliutan-spectral/ppt-local-scatter.webp",
          detail: ["将吸收深度、半高宽、面积和不对称性组合成三维散点，比较两类伟晶岩的参数分布。", "Combine absorption depth, width, area and asymmetry in three-dimensional scatterplots to compare the two pegmatite groups."],
        },
        {
          title: ["查看空间分布", "View spatial patterns"],
          src: "assets/dahongliutan-spectral/ppt-local-spatial.webp",
          detail: ["将约 1911 nm 的吸收深度绘到采样位置，观察其与伟晶岩脉、岩体和围岩的空间关系。", "Map absorption depth near 1911 nm at sampling locations to examine its relationship with pegmatite dikes, intrusions and wall rock."],
        },
      ],
      bands: [
        { from: 1408, to: 1413, title: ["约 1413 nm · 半高宽", "Near 1413 nm · Absorption width"], detail: ["多数含矿样品在该区间的吸收半高宽较小。该区间在室内谱线上可定量比较，卫星应用需要考虑大气水汽校正。", "Most mineralised specimens had narrower absorptions in this interval. It is useful in laboratory spectra, while atmospheric water-vapour correction affects satellite application."] },
        { from: 1895, to: 1939, title: ["约 1911 nm · 吸收深度", "Near 1911 nm · Absorption depth"], detail: ["部分含矿样品的吸收更深。该区间对水相关吸收敏感，解释时需结合样面状态，应用于卫星影像时还需考虑大气水汽。", "Some mineralised specimens show deeper absorptions. Interpretation requires attention to sample surface conditions, and satellite use also needs to account for atmospheric water vapour."] },
        { from: 2195, to: 2210, title: ["约 2200 nm · 吸收位置", "Near 2200 nm · Absorption position"], detail: ["逐件对比样品光谱，含矿与不含矿伟晶岩在 2200 nm 附近的吸收位置相差约 10 nm。该吸收带与 Al–OH 等矿物光谱响应有关，吸收面积可用于区分两类伟晶岩。", "Comparisons of individual specimen spectra show that absorption positions near 2200 nm differ by about 10 nm between mineralised and barren pegmatites. This band is associated with mineral responses such as Al–OH absorption, and absorption area helps distinguish the two groups."] },
        { from: 2335, to: 2375, title: ["约 2350 nm · 辅助波形特征", "Near 2350 nm · Complementary absorption shape"], detail: ["该区间用于比较深度、面积和不对称性等局部波形参数。", "This interval is used to compare local shape parameters, including depth, area and asymmetry."] },
        { from: 2432, to: 2489, title: ["约 2445 nm · 半高宽与对称度", "Near 2445 nm · Width and asymmetry"], detail: ["部分含矿样品表现出较大的吸收半高宽和对称度参数。将该区间与其他诊断特征联合用于含矿性判别。", "Some mineralised specimens show higher width and asymmetry parameters. This interval is considered together with other diagnostic features." ] },
      ],
    },
    findings: [
      ["含锂与不含矿伟晶岩在五个短波红外区间表现出吸收位置和形态差异。其中约 2200 nm 的吸收面积在局部模型中的重要性最高。", "Lithium-bearing and barren pegmatites differ in absorption position and shape across five shortwave infrared intervals. Absorption area near 2200 nm ranked highest in the local model."],
      ["局部吸收参数便于解释矿物响应，全谱一阶导数保留了多个波段的反射率变化信息，为含矿伟晶岩识别提供了互补特征。", "Local absorption measures help explain mineral responses. Full-spectrum first derivatives capture changes in reflectance across bands and provide complementary features for identifying mineralised pegmatites."],
    ],
    validation: [
      {
        title: ["室内光谱分类", "Laboratory spectral classification"],
        pcaAugmentation: { source: "assets/dahongliutan-spectral/pca-augmentation-source-slide30.png" },
        description: ["用随机森林比较局部波形参数与全谱波段组合。在报告的室内实验中，局部模型的 ROC–AUC 为 0.843。采用遗传算法筛选全谱一阶导数特征后，训练样本增强前后的 ROC–AUC 分别为 0.852 和 0.977。", "Random forests compared local absorption measures with full-spectrum band subsets. In the reported laboratory experiment, the local model achieved ROC–AUC 0.843. The genetic-algorithm-selected first-derivative model scored 0.852 before training-set augmentation and 0.977 afterwards."],
        media: [{ type: "image", src: "assets/dahongliutan-spectral/workflow-roc.webp", title: ["室内分类 ROC 曲线", "ROC curves for laboratory classification"] }],
      },
      {
        title: ["GF-5 高光谱影像验证", "GF-5 hyperspectral image validation"],
        description: ["将光谱诊断特征应用于 GF-5 AHSI 影像，阿克萨依和 509 矿区的分类 Kappa 分别为 0.907 和 0.910。", "Applying spectral indicators to GF-5 AHSI imagery yielded classification Kappa values of 0.907 at Akesayi and 0.910 at 509."],
      },
    ],
    outputs: [
      {
        title: ["大红柳滩典型岩样实测光谱库", "Measured spectra library of representative rock specimens in Dahongliutan"],
        description: ["光谱库包含 140 件典型岩样、702 条室内岩样光谱及样品照片。光谱记录包含岩性、测量面和反射率等信息。", "The spectral library contains 140 representative rock specimens, 702 laboratory spectra and specimen photographs. Spectral records include lithology, measurement surfaces and reflectance."],
      },
      {
        title: ["含锂伟晶岩光谱分析与机器学习识别", "Lithium-Bearing Pegmatite Identification, Based on Spectral Analysis and Machine Learning: A Case Study of the Dahongliutan Area, NW China"],
        description: ["Remote Sensing 2023, 15(2), 493。比较含矿与不含矿伟晶岩的局部吸收特征和全谱识别，并用 GF-5 AHSI 开展矿区验证。", "Remote Sensing 2023, 15(2), 493. Compares local and full-spectrum discrimination of mineralised and barren pegmatites and tests the approach using GF-5 AHSI imagery."],
        doi: "10.3390/rs15020493",
      },
    ],
    relatedOutputs: [
      {
        title: ["一种基于全谱段的含矿伟晶岩地面光谱识别方法", "Full-spectrum ground spectral identification of mineralised pegmatite"],
        description: ["申请号 CN202310264048.2，公开号 CN116380809A。涉及地面光谱的全谱特征筛选与含矿性识别。", "Chinese invention patent application CN202310264048.2, published as CN116380809A, covers full-spectrum feature selection and identification from ground spectra."],
      },
      {
        title: ["一种基于光谱吸收特征参数的含矿伟晶岩遥感图像识别方法", "Remote sensing image identification of mineralised pegmatite from absorption features"],
        description: ["申请号 CN202310188311.4，公开号 CN116385870A。将吸收特征参数用于遥感图像中的含矿伟晶岩识别。", "Chinese invention patent application CN202310188311.4, published as CN116385870A, applies spectral absorption measures to mineralised pegmatite identification in imagery."],
      },
      {
        title: ["岩矿地面光谱处理和信息识别系统 V1.0", "Ground spectral processing and identification for rocks and minerals V1.0"],
        description: ["软件著作权登记号 2023SR1357211。用于岩矿地面光谱处理与信息识别。", "Software copyright registration 2023SR1357211, for processing ground spectra and identifying rock and mineral information."],
      },
      {
        title: ["遥感岩矿信息智能化识别与元素丰度反演系统 V1.0", "Remote sensing identification of rocks and minerals and elemental abundance estimation V1.0"],
        description: ["软件著作权登记号 2023SR1644758。面向后续遥感识别和元素丰度估算。", "Software copyright registration 2023SR1644758, for downstream remote sensing identification and elemental abundance estimation."],
      },
    ],
    supportingProjects: [
      {
        title: ["稀有金属锂资源探测新技术研究", "New exploration techniques for lithium resources"],
        description: ["2020-XBQNXZ-014，论文资助项目。", "Publication funding, 2020-XBQNXZ-014."],
      },
      {
        title: ["稀有金属锂光谱特征分析和遥感反演新方法研究", "Spectral characterisation and remote sensing estimation of lithium"],
        description: ["2022D01E01，论文资助项目。陈利参与识别模型构建。", "Publication funding, 2022D01E01. Li Chen contributed to identification model development."],
      },
      {
        title: ["丝路沿线造山带大型矿产资源系统和地质大数据工程—成矿资源智能化预测研究", "Intelligent mineral prospectivity in Silk Road orogenic belts"],
        description: ["2021A03001-4，论文资助项目。陈利参与大红柳滩等区域的高光谱蚀变、岩性识别与成矿预测。", "Publication funding, 2021A03001-4. Li Chen contributed to hyperspectral alteration and lithology mapping and prospectivity work in Dahongliutan and other areas."],
      },
      {
        title: ["西昆仑团结峰—泉水沟一带天空地一体化锂元素丰度反演技术示范", "Integrated air–space–ground lithium abundance demonstration in Tuanjiefeng–Quanshuigou, Western Kunlun"],
        description: ["XGMB202143，论文资助项目。", "Publication funding, XGMB202143."],
      },
      {
        title: ["大红柳滩地区伟晶岩型锂矿高光谱遥感探测方法研究", "Hyperspectral remote sensing exploration for pegmatite-hosted lithium in Dahongliutan"],
        description: ["新疆矿产资源与数字地质重点实验室开放基金，陈利主持。后续开展本地岩矿光谱端元库构建、伟晶岩脉提取和远景区评价。", "A follow-on open fund project of the Xinjiang Key Laboratory of Mineral Resources and Digital Geology led by Li Chen, covering local spectral endmembers, pegmatite dike extraction and prospect evaluation."],
      },
    ],
  },
  "稀有金属含矿伟晶岩识别技术研究": {
    "id": "west-kunlun-mineralised-pegmatite-identification",
    "preview": {
      "summary": [
        "结合 GF-5、PRISMA 高光谱影像与岩样化验、化探数据，对照遥感、地球化学及融合路线的岩性识别效果。",
        "Compare lithology mapping from GF-5 and PRISMA imagery, geochemical data and models that combine both sources.",
      ],
      "src": "assets/pegmatite-identification/metric-learning-workflow-cover.webp",
      "alt": ["含矿伟晶岩识别技术路线，涵盖数据预处理、遥感与地球化学融合、超分辨率重建及深度度量识别", "Mineralised pegmatite identification workflow showing preprocessing, remote sensing and geochemistry fusion, super-resolution, and deep metric learning"]
    },
    "overview": [
      "以西昆仑大红柳滩为例，识别含锂伟晶岩脉及其相关岩性。研究结合实测光谱、GF-5 AHSI 与 PRISMA 高光谱影像、岩样化验和水系沉积物地球化学，比较机器学习、卷积网络和深度度量学习在三类数据条件下的制图效果。",
      "Identifies lithium-bearing pegmatite dikes and associated lithologies in Dahongliutan, Western Kunlun. Ground spectra, GF-5 AHSI and PRISMA imagery, rock assays, and stream-sediment geochemistry are used to compare machine learning, convolutional networks and deep metric learning across different data settings."
    ],
    "highlights": [
      [
        [
          "三矿区典型岩样",
          "Representative rock specimens"
        ],
        [
          "140 件",
          "140 specimens"
        ]
      ],
      [
        [
          "岩样化验项目",
          "Rock assay analytes"
        ],
        [
          "42 项",
          "42 analytes"
        ]
      ],
      [
        [
          "遥感、地化及融合识别",
          "Imagery, geochemistry and fusion"
        ],
        [
          "3 条路线",
          "3 approaches"
        ]
      ]
    ],
    "methods": [
      {
        "title": [
          "地面光谱选带与 GF-5 随机森林制图",
          "Select ground-spectral features and map with GF-5"
        ],
        "detail": [
          "对含锂与不含矿伟晶岩的实测反射谱做连续统去除，比较约 2200 nm 的吸收位置、深度和面积及约 2350 nm 的对称度，以 LASSO 和遗传算法筛选全谱特征。将优选吸收参数和一阶导数映射到 GF-5 AHSI 影像，用随机森林分别在阿克萨依、509 道班西和龙门山制图，并检查诊断特征与已知岩脉的对应。",
          "Apply continuum removal to spectra of lithium-bearing and barren pegmatites. Compare absorption position, depth and area near 2200 nm and symmetry near 2350 nm, and use LASSO and a genetic algorithm to select full-spectrum features. Derive selected absorption and first-derivative features from GF-5 AHSI imagery for random forest mapping at Akesayi, 509 West and Longmenshan and compare them with known dikes."
        ],
        "figure": [
          {
            "type": "image",
            "src": "assets/pegmatite-identification/defense517-remote-local-feature-maps.png",
            "title": [
              "三个矿区的吸收参数和优选波段映射",
              "Absorption parameters and selected bands at the three mines"
            ]
          },
          {
            "type": "image",
            "src": "assets/pegmatite-identification/rf-three-mines-classification.webp",
            "title": [
              "阿克萨依、509 与龙门山 GF-5 识别结果",
              "GF-5 classification at Akesayi, 509 and Longmenshan"
            ]
          }
        ]
      },
      {
        "title": [
          "岩样化验与 XGBoost–SHAP 指示元素筛选",
          "Screen geochemical indicators with XGBoost and SHAP"
        ],
        "detail": [
          "以三矿区岩样的化验数据和岩性类别训练 XGBoost，使用合成少数类过采样（SMOTE）平衡类别。根据 SHAP 贡献排序及方向筛选识别因子，结合 Li、W、Be、Cs、Mo、As 等正向指示和 Pb、Co 等负向指示，构造区域筛选指标（Li + W + Be + Cs + Mo + As）/（Pb + Co）。",
          "Train XGBoost on rock assays and lithological labels from the three sites, using SMOTE to balance minority classes. Rank elements by SHAP contribution and direction. Use positive indicators such as Li, W, Be, Cs, Mo and As and negative indicators such as Pb and Co to construct the regional screening index (Li + W + Be + Cs + Mo + As)/(Pb + Co)."
        ],
        "figure": [
          {
            "type": "image",
            "src": "assets/pegmatite-identification/defense517-geochem-xgboost-shap-workflow.jpg",
            "title": [
              "岩样平衡、XGBoost 分类与 SHAP 元素筛选",
              "Sample balancing, XGBoost classification and SHAP element screening"
            ]
          },
          {
            "type": "image",
            "src": "assets/pegmatite-identification/geochem-mineralized-shap.webp",
            "title": [
              "含矿伟晶岩指示元素的 SHAP 排序",
              "SHAP ranking of mineralised pegmatite indicators"
            ]
          },
          {
            "type": "image",
            "src": "assets/pegmatite-identification/defense517-akesayi-element-index.jpg",
            "title": [
              "阿克萨依周边含矿伟晶岩组合元素指标计算结果",
              "Combined geochemical index for mineralised pegmatites around Akesayi"
            ],
            "expanded": true
          }
        ]
      },
      {
        "title": [
          "阿克萨依区域化探双通道识别",
          "Map lithology with dual-channel geochemistry at Akesayi"
        ],
        "detail": [
          "将 1:5 万水系沉积物地球化学调查数据栅格化，建立按元素组分和空间结构识别岩性的模型。1D CNN 以单像元的多元素含量向量为输入，提取元素组合特征，用于判别岩性的化学指纹。3D–2D CNN 以局部邻域窗口为输入，学习元素间的相关关系及其空间邻接特征，刻画地质体的展布与形态。DC-CNN 融合两路特征，结合元素组分与空间上下文信息。将三种网络输出的岩性类别概率等权平均，生成全区岩性分类图。在识别出的伟晶岩脉群分布区叠加铍、锂、铌、钽等成矿元素指标，优选并圈定含矿远景区。",
          "Rasterise 1:50,000 stream-sediment geochemical survey data into a multielement dataset. A 1D CNN uses each pixel's vector of elemental concentrations to learn compositional signatures for lithology. A 3D–2D CNN uses local windows to learn inter-element relationships and spatial structure. A dual-channel CNN (DC-CNN) fuses these two feature sets. Average class probabilities from the three networks with equal weights to produce a study-area lithological map. Overlay indicators for Be, Li, Nb and Ta within mapped pegmatite dike groups to prioritise prospective areas."
        ],
        "figure": {
          "type": "image",
          "src": "assets/pegmatite-identification/deep-learning-dual-channel.webp",
          "title": [
            "阿克萨依地球化学双通道卷积网络",
            "Dual-channel CNN for Akesayi geochemistry"
          ]
        }
      },
      {
        "title": [
          "509 融合 · PRISMA 光谱校正与样点配准",
          "509 fusion · PRISMA spectral calibration and sample alignment"
        ],
        "detail": [
          "在 509 矿区整合 1:2.5 万化探数据、同点位沉积物室内反射光谱与 PRISMA 高光谱影像。按样点位置提取影像像元光谱，将室内光谱重采样至 PRISMA 波段，减小室内与星载观测的波段响应差异。在直接标准化框架下，用配对光谱和非负最小二乘（NNLS）求解校正矩阵，并应用于整幅影像。对化探元素浓度作反距离加权（IDW）插值，再与校正影像配准，形成像元级对应的光谱与地球化学联合数据集，供后续反演和识别使用。",
          "At 509, combine 1:25,000 geochemical survey data with co-located laboratory sediment reflectance spectra and PRISMA hyperspectral imagery. Extract image spectra at sampling locations and resample the laboratory spectra to the PRISMA bands to reduce differences in spectral response. Fit a direct standardisation matrix to the paired spectra by non-negative least squares (NNLS) and apply it to the full image. Interpolate elemental concentrations by inverse distance weighting (IDW) and align the resulting grids to the corrected image for pixel-level modelling and mapping."
        ],
        "figure": {
          "type": "image",
          "src": "assets/pegmatite-identification/defense517-fusion-nnls-correction-flow.png",
          "title": [
            "PRISMA 像元光谱的 NNLS 校正步骤",
            "NNLS calibration steps for PRISMA pixel spectra"
          ]
        }
      },
      {
        "title": [
          "509 融合 · 2D CNN–LSTM 元素图层建模",
          "509 fusion · 2D CNN–LSTM modelling of elemental layers"
        ],
        "detail": [
          "对校正影像做空间频率分解，分离低频背景与高频纹理。将低频光谱和配准后的化探数据输入 2D CNN–LSTM 模型。二维卷积提取局部空间结构，长短期记忆网络（LSTM）学习光谱波段与元素序列之间的依赖关系。利用主要元素及重金属元素与光谱特征的关联，辅助估计 Li、Rb、Ta 等低含量微量元素的空间分布。再叠加高频空间纹理生成多元素融合图层，细化地球化学场的空间表达，并突出潜在异常。",
          "Decompose the corrected image into a low-frequency background and high-frequency texture. Feed the low-frequency spectra and registered geochemical data into a 2D CNN–LSTM. The 2D CNN extracts local spatial structure, and the LSTM models dependencies between spectral bands and elemental sequences. Associations between spectral features and major or heavy-metal elements help estimate the spatial distributions of trace elements such as Li, Rb and Ta. Reintroduce high-frequency texture to produce fused elemental layers, show finer spatial variation and highlight potential anomalies."
        ],
        "figure": [
          {
            "type": "image",
            "src": "assets/pegmatite-identification/geoche-fusion-workflow.jpg",
            "title": [
              "509 高光谱影像与化探数据的配准和融合流程",
              "Alignment and fusion of hyperspectral imagery and geochemistry at 509"
            ],
            "expanded": true
          },
          {
            "type": "image",
            "src": "assets/pegmatite-identification/defense517-fusion-cnn-lstm-architecture.png",
            "title": [
              "2D CNN–LSTM 融合网络结构",
              "2D CNN–LSTM fusion architecture"
            ]
          },
          {
            "type": "image",
            "src": "assets/pegmatite-identification/geoche-fusion-multielement-layers.webp",
            "title": [
              "509 矿区多元素遥感—地球化学融合图层",
              "Fused hyperspectral–geochemical elemental layers at 509"
            ]
          }
        ]
      },
      {
        "title": [
          "509 融合 · 深度图像先验细化",
          "509 fusion · spatial refinement with a deep image prior"
        ],
        "detail": [
          "以融合图层的降采样结果为输入，采用深度图像先验（DIP）网络迭代重建，无需外部训练样本即可生成更高空间分辨率的图层。以最近邻插值和双三次插值为基准进行对照评价。",
          "Use a deep image prior (DIP) to reconstruct higher-resolution layers iteratively from the downsampled fused layers without external training samples. Use nearest-neighbour and bicubic interpolation as evaluation baselines."
        ],
        "figure": {
          "type": "image",
          "src": "assets/pegmatite-identification/defense517-deep-prior-architecture.png",
          "title": [
            "融合元素图层的深度图像先验重建结构",
            "Deep image prior architecture for reconstructing fused elemental layers"
          ]
        }
      },
      {
        "title": [
          "509 融合 · 复合邻域度量识别岩脉",
          "509 fusion · identify dikes using compound-neighbourhood metrics"
        ],
        "detail": [
          "将像元窗口的规则邻域与超像素分割得到的不规则邻域共同用于特征提取，把特征映射到度量空间，由小批量度量分类器判别含矿伟晶岩、不含矿伟晶岩及围岩。在相同融合数据上与 Softmax 对照，既统计总体岩性精度，也单独检查含矿岩脉的漏分和错分。",
          "Combine regular pixel-window neighbourhoods with irregular superpixel neighbourhoods to extract features. Map those features to an embedding space, and use a mini-batch metric classifier to distinguish mineralised pegmatites, barren pegmatites and host rocks. Compare with Softmax on the same fused data and assess both overall lithological accuracy and errors for the mineralised dike class."
        ],
        "figure": {
          "type": "image",
          "src": "assets/pegmatite-identification/defense517-dnm-architecture.png",
          "title": [
            "像元与超像素复合邻域的 DNM 识别结构",
            "DNM architecture combining pixel and superpixel neighbourhoods"
          ]
        }
      }
    ],
    "findings": [
      [
        "高光谱影像适合在岩脉出露较好的地段提取光谱线索，区域化探的元素组合与空间邻域结构适合筛选岩脉群。融合图层兼顾元素背景场与空间纹理，可辅助描绘出露脉体的边界与走向。",
        "Hyperspectral imagery helps identify diagnostic spectral signals where dikes are well exposed. Elemental associations and spatial structure in regional geochemical data help screen for dike groups. Fused layers combine the geochemical background and spatial texture to help trace exposed dike boundaries and trends."
      ],
      [
        "在 509 矿区的三路线对照中，融合 DNM 的总体岩性分类精度最高，含矿伟晶岩的类别 F1 仅为 40.73%，识别含矿小目标仍是主要瓶颈。应结合类别 F1、用户精度、生产者精度和野外核查结果，评价含矿小目标的识别效果。",
        "Among the three approaches compared at 509, fusion DNM achieved the highest overall lithological accuracy. Its F1 score for mineralised pegmatite was 40.73%, and detecting small mineralised targets remains the main challenge. Assess their detection using class F1, user's accuracy, producer's accuracy and field checks."
      ]
    ],
    "validation": [
      {
        "title": [
          "三个矿区的 GF-5 分类",
          "GF-5 classification across three sites"
        ],
        "description": [
          "阿克萨依、509 和龙门山的总体分类 Kappa 分别为 0.907、0.910 和 0.583。含锂伟晶岩类别的 F1 分别为 0.771、0.602 和 0.154。",
          "Overall classification Kappa at Akesayi, 509 and Longmenshan was 0.907, 0.910 and 0.583. The F1 scores for the lithium-bearing pegmatite class were 0.771, 0.602 and 0.154."
        ]
      },
      {
        "title": [
          "阿克萨依区域地化制图",
          "Regional geochemical mapping around Akesayi"
        ],
        "description": [
          "平均集成模型的岩性分类总体精度为 90.42%，伟晶岩脉类别用户精度为 65.53%。结合指示元素组合进一步优选含矿候选区。",
          "The mean ensemble achieved 90.42% overall lithological accuracy and 65.53% user's accuracy for pegmatite dikes. Indicator element associations were used to prioritise potentially mineralised zones."
        ]
      },
      {
        "title": [
          "509 矿区 · 光谱校正和元素融合验证",
          "509 · Spectral calibration and elemental fusion"
        ],
        "description": [
          "PRISMA 像元谱与室内参考谱的平均光谱角由 16.73° 缩小到 3.57°。在元素预测验证集中，2D CNN–LSTM 对 Li 和 Ta 的 R² 均为 0.982。这里分别评价光谱校正和元素浓度预测。",
          "The mean spectral angle between PRISMA pixel spectra and laboratory reference spectra decreased from 16.73° to 3.57°. On the elemental prediction validation set, 2D CNN–LSTM achieved R² = 0.982 for both Li and Ta. The figures address spectral calibration and concentration prediction, respectively."
        ]
      },
      {
        "title": [
          "509 矿区 · 三路线对照与野外复核",
          "509 · Comparison of three approaches and field checks"
        ],
        "description": [
          "高光谱 RF、地化 DC-CNN 和融合 DNM 的岩性分类总体精度分别为 83.55%、95.55% 和 98.10%，含矿伟晶岩类别 F1 分别为 42.86%、42.30% 和 40.73%。在同一融合输入上，Softmax 的总体精度为 95.67%，DNM 的含矿类用户精度和生产者精度分别为 64.55% 和 29.76%。三路线制图结果与野外验证点和已知岩脉分布作了对照。",
          "Overall accuracy for imagery RF, geochemical DC-CNN and fusion DNM was 83.55%, 95.55% and 98.10%, with mineralised pegmatite F1 scores of 42.86%, 42.30% and 40.73%, respectively. With the same fused input, Softmax achieved 95.67% overall accuracy, while DNM had 64.55% user's accuracy and 29.76% producer's accuracy for the mineralised class. The three maps were compared with field checkpoints and mapped dikes."
        ],
        "media": [
          {
            "type": "image",
            "src": "assets/pegmatite-identification/fusion-dnm-classification.webp",
            "title": [
              "509 矿区融合 DNM 分类结果",
              "Fusion DNM map of the 509 mining area"
            ]
          }
        ]
      },
      {
        "title": [
          "509 矿区 · 后续 IDW 与融合数据分割对照",
          "509 · Follow-up segmentation of IDW and fused data"
        ],
        "description": [
          "后续试验分别用 ResNet18+SSA、ViT 和 U-Net 比较单独化探 IDW 与遥感—地化融合数据。以 ResNet18+SSA 为例，融合后总体精度由 98.20% 提高至 98.83%，含矿伟晶岩 F1 由 61.54% 提高至 73.17%。图中两行对应两套输入，三列为三种分割模型。",
          "Follow-up experiments compare geochemical IDW and fused inputs using ResNet18+SSA, ViT and U-Net. With ResNet18+SSA, fusion raised overall accuracy from 98.20% to 98.83% and mineralised pegmatite F1 from 61.54% to 73.17%. The two rows are the two input datasets and the three columns are the segmentation models."
        ],
        "wideMedia": true,
        "media": [
          {
            "type": "image",
            "src": "assets/pegmatite-identification/geoche-fusion-idw-fused-classification.jpg",
            "title": [
              "509 矿区单独化探与融合数据的三模型制图对照",
              "Three-model mapping comparison of IDW and fused data at 509"
            ]
          }
        ]
      }
    ],
    "outputListTitle": [
      "代表性论文",
      "Selected publications"
    ],
    "outputs": [
      {
        "title": [
          "含锂伟晶岩光谱分析与机器学习识别",
          "Lithium-Bearing Pegmatite Identification, Based on Spectral Analysis and Machine Learning: A Case Study of the Dahongliutan Area, NW China"
        ],
        "description": [
          "Remote Sensing，2023。",
          "Remote Sensing, 2023."
        ],
        "doi": "10.3390/rs15020493"
      },
      {
        "title": [
          "大红柳滩阿克萨依指示元素优选与深度学习岩性制图",
          "Indicator element selection and lithological mapping using deep learning methods in the Dahongliutan area, NW China"
        ],
        "description": [
          "Journal of Geochemical Exploration，2025。",
          "Journal of Geochemical Exploration, 2025."
        ],
        "doi": "10.1016/j.gexplo.2024.107611"
      }
    ],
    "relatedOutputsTitle": [
      "相关发明专利",
      "Related invention patents"
    ],
    "relatedOutputs": [
      {
        "title": [
          "一种基于地化数据和深度学习算法的伟晶岩识别方法",
          "Pegmatite identification using geochemical data and deep learning"
        ],
        "description": [
          "授权发明专利 CN117437548B。",
          "Granted Chinese invention patent CN117437548B."
        ]
      },
      {
        "title": [
          "基于遥感地球化学融合数据的含矿伟晶岩识别方法及系统",
          "Mineralised pegmatite identification using fused remote sensing and geochemical data"
        ],
        "description": [
          "授权发明专利 CN118888041B。",
          "Granted Chinese invention patent CN118888041B."
        ]
      }
    ]
  },
  "509 矿区伟晶岩脉智能识别与含矿性评价": {
    id: "west-kunlun-509-pegmatite-mapping",
    preview: {
      summary: [
        "用 WorldView-3 分割伟晶岩脉，结合精细短波红外影像提取的矿物线索，圈定 4 处Ⅰ级、5 处Ⅱ级远景区，供野外查证。",
        "Segment pegmatite dikes in WorldView-3 imagery and combine them with mineral evidence from fine-resolution shortwave infrared imagery to delineate four Tier I and five Tier II prospective areas for field checks.",
      ],
      src: "assets/west-kunlun-509/dike-mapping-workflow-cover.webp",
      alt: ["509 矿区伟晶岩脉分割、短波红外矿物识别与含矿性评价技术路线", "Workflow for pegmatite dike segmentation, SWIR mineral identification, and mineralisation assessment at 509"],
    },
    overview: [
      "研究区位于西昆仑大红柳滩 509 矿区外围，面积约 375 平方公里。综合 WorldView-3（WV-3）和高分二号（GF-2）高分辨率影像、高分五号（GF-5）高光谱数据、地质图件与采样点资料，开展稀有金属伟晶岩脉的人工解译、样本构建、人工智能提取及光谱与地质综合分析。研究先做区域筛查，再精查重点地段。以人工解译样本为基础开展岩脉空间识别，结合光谱证据辅助判别并迭代核验结果，形成可在区域尺度推广的伟晶岩脉提取流程。",
      "The study covers about 375 km² around the 509 mining area in Dahongliutan, Western Kunlun. High-resolution WorldView-3 (WV-3) and Gaofen-2 (GF-2) imagery, Gaofen-5 (GF-5) hyperspectral data, geological maps and sampling records support manual interpretation, training-sample construction, AI-based mapping and integrated spectral and geological analysis of rare-metal pegmatite dikes. Regional screening guides detailed work in priority areas. Manually interpreted samples support spatial detection, while spectral evidence and iterative checks help refine the results into a workflow for regional dike mapping.",
    ],
    highlights: [
      [["整理的室内实测光谱", "Laboratory spectra prepared"], ["255 条", "255 spectra"]],
      [["人工解译参考面", "Manually interpreted reference polygons"], ["791 个", "791 polygons"]],
      [["Ⅰ级和Ⅱ级远景区", "Tier I and Tier II prospective areas"], ["4 处 + 5 处", "4 + 5 areas"]],
    ],
    methods: [
      {
        title: ["按三个尺度组织影像与实测光谱", "Prepare imagery and measured spectra at three scales"],
        detail: [
          "以 WorldView-3 有效影像覆盖范围界定研究区，按影像尺度分配识别任务。GF-5 AHSI 30 m 高光谱数据从 330 个波段中筛出 282 个有效波段，用于区域尺度的矿物光谱响应筛查。WorldView-3 3.7 m 短波红外影像用于分析脉体邻域的光谱特征，约 0.3 m 全色影像及锐化后的可见光–近红外影像用于精细定位岩脉边界。将 255 条室内实测光谱按各传感器的光谱响应函数重采样，建立用于光谱匹配与解混的参考谱库。",
          "Valid WorldView-3 coverage defines the study area. For regional mineral screening, 282 usable bands were selected from the 330 bands of the 30 m GF-5 AHSI imagery. WorldView-3 shortwave infrared imagery at 3.7 m captures spectral characteristics around dikes, and panchromatic and pansharpened visible–near infrared imagery at about 0.3 m delineate dike boundaries. The 255 measured laboratory spectra were resampled using each sensor's spectral response functions to build a reference library for spectral matching and unmixing.",
        ],
      },
      {
        title: ["标准手标本端元与矿物响应对照", "Reference hand-specimen endmembers and mineral responses"],
        detail: [
          "从公开矿物手标本的二维高光谱扫描中按谱形分区提取子端元。用光谱角匹配（SAM）、匹配滤波（MF）、自适应余弦估计（ACE）和光谱特征拟合（SFF）筛查矿物光谱响应。以 24 条本地参考谱和 1 个照度项为基准，加入 28 条手标本子端元作为竞争参考，用全约束最小二乘（FCLS）比较两套谱库在 GF-5 与 WorldView-3 影像上的锂辉石参考组拟合。加入子端元后，两种影像的相对重建残差中位数均降低，锂辉石参考组的拟合贡献分布也发生变化，可据此标记对端元选择敏感的位置。",
          "Extract sub-endmembers from public mineral hand-specimen hyperspectral scans by grouping pixels with similar spectral shapes. Screen mineral spectral responses with spectral angle mapping (SAM), matched filtering (MF), adaptive cosine estimation (ACE) and spectral feature fitting (SFF). A baseline of 24 local reference spectra and one illumination term is compared with an expanded library containing 28 additional hand-specimen sub-endmembers as competing references. Fully constrained least squares (FCLS) compares spodumene reference-group fits in GF-5 and WorldView-3. In both images, the expanded library lowers the median relative reconstruction residual and changes the distribution of fitted contributions, highlighting areas sensitive to endmember selection.",
        ],
        figure: [
          {
            type: "image", src: "assets/west-kunlun-509/standard-hand-specimen-endmembers.webp", expanded: true,
            title: ["标准手标本的子端元提取结果", "Sub-endmembers extracted from reference hand specimens"],
            caption: ["图中展示白云母、黑云母、微斜长石和石英四类手标本的扫描影像、谱形分区与提取的子端元曲线。", "The four examples show scan images, spectral-shape regions and extracted sub-endmember curves for muscovite, biotite, microcline and quartz."],
          },
          {
            type: "image", src: "assets/west-kunlun-509/report-spectral-library-comparison.webp",
            title: ["加入手标本子端元前后的 GF-5 与 WorldView-3 拟合对照", "GF-5 and WorldView-3 fits before and after adding hand-specimen sub-endmembers"],
            caption: ["分别在每种影像的相同有效覆盖范围内，用统一色标比较锂辉石参考组的拟合贡献。", "For each sensor, the fitted contribution of the spodumene reference group is shown over the same valid footprint and with the same colour scale."],
          },
        ],
      },
      {
        title: ["分割岩脉并提取单脉几何", "Segment dikes and measure individual candidates"],
        detail: [
          "按空间区块将 161 个影像样本切片分成 95 个训练、38 个验证和 28 个测试样本，三组在空间上分开。以 U-Net 为基线，比较加入 DEM、WorldView-3 短波红外和 GF-5 高光谱辅助信息后的岩脉识别精度。将选定模型的全幅响应转为候选面，按岩脉编号关联骨架、中心线、节点与横断面，量测并记录长度、宽度等几何参数，为野外核查提供量化依据。",
          "Use spatial blocks to separate 161 image tiles into 95 training, 38 validation and 28 test tiles. Use U-Net as the baseline and compare dike identification accuracy after adding DEM, WorldView-3 shortwave infrared and GF-5 hyperspectral inputs. Convert the selected model's scene-wide response into candidate polygons, link each dike ID to its skeleton, centreline, nodes and cross-sections, and record length, width and other measurements for field checks.",
        ],
        figure: [
          { type: "image", src: "assets/west-kunlun-509/report-dike-segmentation-comparison.webp", title: ["陡坡样区的六组岩脉分割对照", "Six dike segmentation experiments in a steep-slope subset"] },
          { type: "image", src: "assets/west-kunlun-509/report-dike-geometry.webp", title: ["候选岩脉的骨架、中心线和横断面", "Skeleton, centreline and cross-sections of a candidate dike"] },
        ],
      },
      {
        title: ["融合矿物响应与岩脉线索", "Combine mineral responses with evidence of dike geometry"],
        detail: [
          "以 GF-5 矿物证据和全幅岩脉模型响应筛查区域，再用 WorldView-3 短波红外证据细化局部排序。按矿物影像原生网格与岩脉原面以及 5、10、30 m 缓冲区的相交面积统计响应，保留缺测与质量标记，最后叠加地质体、断裂和已知锂矿点。",
          "Screen the area using GF-5 mineral evidence and scene-wide dike responses, then refine local rankings with WorldView-3 SWIR evidence. Weight mineral responses by the area of each native pixel intersecting a dike polygon or its 5, 10 and 30 m buffers. Retain missing-data and quality flags, then overlay geological units, faults and known lithium occurrences.",
        ],
        figure: { type: "image", src: "assets/west-kunlun-509/report-regional-evidence.webp", title: ["GF-5 矿物证据、岩脉响应与区域联合指数", "GF-5 mineral evidence, dike response and regional joint index"], expanded: true },
      },
    ],
    validationTitle: ["空间留出检验", "Spatial holdout evaluation"],
    validation: [
      {
        title: ["基于既有采样记录检验响应排序", "Evaluate response rankings against existing sampling records"],
        description: [
          "将 41 条既有记录按原位条件、三源有效覆盖与 30 m 单元去重筛成 33 个空间评价单元。采用四块空间留出进行比较。WorldView-3 局部矿物证据在预测「记录中是否描述锂辉石」时的 AUC 为 0.774，等权三源联合为 0.361。两者衡量的都是记录事件的排序，新采样与 XRD、薄片或化验结果将用于验证实际含矿性。",
          "After screening 41 existing records for in-place sampling and valid coverage across the three inputs, records were deduplicated on a 30 m grid to yield 33 evaluation units. In four-block spatial holdout, local WorldView-3 mineral evidence achieved an AUC of 0.774 for predicting whether a record mentioned spodumene, versus 0.361 for the equal-weight combination. Both values measure discrimination of recorded observations. New sampling, XRD, petrography or assays are needed to validate mineralisation.",
        ],
        wideMedia: true,
        media: [{ type: "image", src: "assets/west-kunlun-509/report-spatial-holdout.webp", title: ["不同证据对既有采样记录的折外表现", "Out-of-fold performance by evidence source on existing sampling records"] }],
      },
    ],
    outputs: [
      {
        title: ["509 矿区远景区圈定", "Prospective area delineation at the 509 mining area"],
        description: [
          "综合地质、构造、已知矿点、遥感解译脉体与三源证据，圈定Ⅰ级远景区 4 处、Ⅱ级远景区 5 处，合计约 3.98 km²，供后续现场查证与采样部署。",
          "Geology, structures, known mineral occurrences, interpreted dikes and evidence from all three inputs informed delineation of four Tier I and five Tier II prospective areas, totalling approximately 3.98 km² for follow-up field checks and sampling.",
        ],
        wideMedia: true,
        media: [{ type: "image", src: "assets/west-kunlun-509/report-prospective-areas.webp", title: ["509 矿区地质、遥感综合找矿远景图", "Geology and remote sensing prospectivity map of the 509 mining area"] }],
      },
    ],
  },
  "地球化学降尺度": {
    "id": "west-kunlun-geochemical-downscaling",
    "preview": {
      "summary": [
        "在 509 矿区分别用 WorldView-3 和 GF-5 细化锂含量分布，对照 240 m 插值基线与 60 m 预测，并以空间留出样点检验。",
        "Use WorldView-3 and GF-5 in separate 509 mine-area trials to compare 60 m lithium estimates with a 240 m interpolation baseline on spatial holdout samples.",
      ],
      "src": "assets/geochemical-downscaling/li-509-grid-comparison.png",
      "alt": ["509 矿区锂含量插值基线与降尺度结果对照", "Lithium interpolation baseline and downscaling results at 509"]
    },
    "overview": [
      "以西昆仑大红柳滩 509 矿区为例，融合多尺度化探样点与遥感影像，研究锂含量分布的空间细化。分别开展 WorldView‑3（WV3）多光谱和 GF‑5 AHSI 高光谱试验，比较各自的 240 m 插值基线、60 m 冻结迁移和局部校准结果。",
      "Lithium downscaling in the Dahongliutan 509 area of Western Kunlun combines multiscale geochemistry and remote sensing to refine the spatial distribution of lithium. Separate WorldView-3 (WV3) multispectral and GF-5 AHSI hyperspectral experiments compare a 240 m interpolation baseline with 60 m frozen transfer and local calibration."
    ],
    "highlights": [
      [
        [
          "核心区化探比例尺",
          "Core-area geochemistry"
        ],
        [
          "1:2.5 万",
          "1:25,000"
        ]
      ],
      [
        [
          "IDW 基线格网",
          "IDW baseline grid"
        ],
        [
          "240 m",
          "240 m"
        ]
      ],
      [
        [
          "锂分布预测格网",
          "Lithium prediction grid"
        ],
        [
          "60 m",
          "60 m"
        ]
      ]
    ],
    "methods": [
      {
        "title": [
          "多尺度化探数据与影像对齐",
          "Align multiscale geochemistry and imagery"
        ],
        "detail": [
          "组织 1:20 万、1:5 万和 1:2.5 万化探数据，以粗尺度锂背景构建迁移先验。在 509 核心区，按训练样点构建 240 m 反距离加权（IDW）格网，作为本地对照。",
          "Organise 1:200,000, 1:50,000 and 1:25,000 geochemistry and establish a coarse lithium background for transfer. In the 509 core area, use training samples to produce a 240 m inverse distance weighting (IDW) baseline."
        ]
      },
      {
        "title": [
          "WV3 多光谱多尺度迁移",
          "Transfer across scales with WV3 multispectral imagery"
        ],
        "detail": [
          "组合 WV3 可见光近红外和短波红外各 8 个波段，按阶段聚合影像。用 1:5 万样点监督由 1920 m 到 480 m 的区域背景重建，在该区训练 120 m 细化模型，再将其迁至 1:2.5 万核心区。核心区结合 15 m 聚合影像和 240 m 本地格网，分别生成冻结迁移和局部校准的 60 m 锂预测。",
          "Combine eight VNIR and eight SWIR bands from WV3 and aggregate the imagery for each stage. Use 1:50,000 samples to supervise 1920-to-480 m background reconstruction. Train a 120 m refinement model in that area and transfer it to the 1:25,000 core area. There, 15 m aggregated imagery and a 240 m local grid support 60 m predictions using frozen transfer and local calibration."
        ]
      },
      {
        "title": [
          "GF-5 高光谱迁移与局部校准",
          "GF-5 hyperspectral transfer and local calibration"
        ],
        "detail": [
          "对原始 30 m GF-5 AHSI 的 330 个波段做连续统去除，复用已训练的 120 m 细化权重。为匹配模型输入，将 30 m 光谱值复制到 15 m 计算格网，观测分辨率仍为 30 m。结合 240 m 化探基线，生成冻结迁移和局部校准的 60 m 锂预测。",
          "Apply continuum removal to the 330 bands of native 30 m GF-5 AHSI imagery and reuse the trained 120 m refinement weights. Replicate the 30 m spectral values onto a 15 m computational grid for model alignment, retaining 30 m observational resolution. Combine spectral features with the 240 m geochemical baseline for 60 m frozen-transfer and locally calibrated estimates."
        ]
      },
      {
        "title": [
          "空间留出检验",
          "Evaluate with spatial holdouts"
        ],
        "detail": [
          "WV3 将东侧样点留出作一次空间试验。GF-5 将核心区样点分为四个空间分带，轮流留出一带。各组用相应训练点插值和校准，并在各自留出的实测锂样点上比较 MAE。",
          "WV3 uses a single east-side spatial holdout. GF-5 divides the core area into four spatial bands and holds each out in turn. Interpolation and calibration use only the respective training samples, with MAE evaluated on held-out lithium measurements."
        ]
      }
    ],
    "findings": [
      [
        "两组试验均形成 60 m 锂含量预测图。GF-5 四分带试验中冻结迁移的 MAE 略低于 240 m IDW，局部校准后误差回升；WV3 单次留出中局部校准的 MAE 略低于本组 IDW。",
        "Both experiments produced 60 m lithium prediction maps. In the four-band GF-5 evaluation, frozen transfer had slightly lower MAE than 240 m IDW, while local calibration increased the error. In the single WV3 holdout, locally calibrated estimates had slightly lower MAE than the WV3 baseline."
      ],
      [
        "两组采用不同空间划分。60 m 图层用于观察局部异常形态和确定后续复核位置，细尺度分布仍需加密采样验证。",
        "The experiments use different spatial splits. The 60 m layers help inspect local anomaly patterns and identify locations for follow-up. Denser sampling is needed to validate the fine-scale distributions."
      ]
    ],
    "validationTitle": [
      "空间留出结果与预测图",
      "Spatial holdout results and prediction maps"
    ],
    "validation": [
      {
        "title": [
          "GF-5 高光谱 · 四分带留出（191 点）",
          "GF-5 hyperspectral · four spatial bands (191 points)"
        ],
        "description": [
          "在 191 个有正值记录的锂样点上汇总留出误差。240 m IDW、60 m 冻结迁移、60 m 局部校准的 MAE 依次为 56.28、54.71、57.49 ppm。",
          "Pooled holdout errors cover 191 points with positive Li measurements. MAE was 56.28 ppm for 240 m IDW, 54.71 ppm for 60 m frozen transfer and 57.49 ppm for 60 m local calibration."
        ],
        "media": [
          {
            "type": "image",
            "src": "assets/geochemical-downscaling/li-509-grid-comparison.png",
            "title": [
              "509 矿区锂估计 · GF-5 60 m 冻结迁移与 240 m IDW",
              "Lithium at 509 · GF-5 60 m frozen transfer and 240 m IDW"
            ]
          }
        ]
      },
      {
        "title": [
          "WV3 多光谱 · 东侧单次留出（67 点）",
          "WV3 multispectral · east-side holdout (67 points)"
        ],
        "description": [
          "240 m IDW、60 m 冻结迁移、60 m 局部校准的 MAE 分别为 21.14、21.08、20.70 ppm。三联图展示 509 矿区锂含量估计的空间差异。",
          "MAE was 21.14 ppm for 240 m IDW, 21.08 ppm for 60 m frozen transfer and 20.70 ppm for 60 m local calibration. The panels show differences in the spatial estimates of lithium at 509."
        ],
        "media": [
          {
            "type": "image",
            "src": "assets/west-kunlun-509/li-509-wv3-pilot-comparison.webp",
            "title": [
              "509 矿区锂估计 · WV3 三种方案对照",
              "Lithium at 509 · WV3 three-method comparison"
            ]
          }
        ]
      }
    ],
    "outputListTitle": [
      "阶段成果",
      "Research outputs"
    ],
    "outputs": [
      {
        "title": [
          "509 矿区锂元素降尺度试验成果",
          "Lithium downscaling outputs at 509"
        ],
        "description": [
          "已生成两套可对照的锂含量预测与 IDW 栅格，整理各组空间留出样点预测表、误差汇总和模型运行记录。",
          "The experiments produced two sets of lithium prediction and IDW grids, along with spatial holdout predictions, error summaries and model run records."
        ]
      },
      {
        "title": [
          "509 矿区锂矿体三维地质建模 · Aspen SKUA",
          "3D lithium orebody modeling at 509 · Aspen SKUA"
        ],
        "description": [
          "用 Aspen SKUA 建立锂矿体三维模型。图中将地下矿体壳面和钻孔轨迹与地表岩性并置，并对照 240 m IDW 基线和采用地面距离模型的 60 m GF-5 锂预测。",
          "I used Aspen SKUA to model the lithium orebodies in 3D. The figure shows interpreted orebody shells and drillhole traces beneath mapped surface geology, alongside the 240 m IDW baseline and a 60 m GF-5 lithium prediction from a ground-distance model variant."
        ],
        "wideMedia": true,
        "media": [
          {
            "type": "image",
            "src": "assets/geochemical-downscaling/li-509-geology-orebody-3d.png",
            "title": [
              "509 矿区地表锂预测与地下矿体三维对照",
              "Surface lithium predictions and subsurface orebody geometry at 509"
            ]
          }
        ]
      }
    ]
  },
  "地质约束成矿预测": {
    "id": "west-kunlun-geology-constrained-prospectivity",
    "preview": {
      "summary": [
        "把实测短波红外吸收特征映射到 EMIT 高光谱影像，以光谱和地质先验约束空间–光谱 Mamba，比较约束前后的锂矿远景分布。",
        "Transfer measured shortwave infrared features to EMIT imagery and compare lithium prospectivity maps from a spatial–spectral Mamba model with and without geological constraints.",
      ],
      "src": "assets/geology-constrained-prospectivity/result-prospectivity-before-after.jpg",
      "alt": ["大红柳滩地质约束前后的成矿远景对照", "Dahongliutan prospectivity with and without geological constraints"]
    },
    "overview": [
      "以西昆仑大红柳滩为例，将岩样短波红外吸收特征与全岩锂含量的关系映射到 EMIT 高光谱影像，再以矿物光谱先验约束空间—光谱双支 Mamba（CSS-Mamba），开展伟晶岩型锂矿成矿远景预测。",
      "At Dahongliutan in Western Kunlun, relationships between shortwave-infrared absorption features and whole-rock lithium are mapped onto EMIT imagery. A dual-branch spatial–spectral Mamba model (CSS-Mamba) uses these mineral-spectral priors to map pegmatitic lithium prospectivity."
    ],
    "highlights": [
      [
        [
          "EMIT 地表反射率像元",
          "EMIT surface reflectance pixels"
        ],
        [
          "60 m",
          "60 m"
        ]
      ],
      [
        [
          "地质约束所用指示矿物",
          "Indicator minerals for the constraint"
        ],
        [
          "4 类",
          "4 minerals"
        ]
      ],
      [
        [
          "λ = 0.6 时预测—面积曲线 AUC",
          "Prediction–area AUC at λ = 0.6"
        ],
        [
          "0.828",
          "0.828"
        ]
      ]
    ],
    "methods": [
      {
        "title": [
          "实测岩样光谱及多源证据层",
          "Measure rock spectra and prepare spatial evidence"
        ],
        "detail": [
          "采集不同类型伟晶岩脉及围岩样品，测量 350–2500 nm 反射光谱，并用 ICP-OES 分析全岩锂含量。对 60 m EMIT L2A 地表反射率数据筛除坏波段，掩膜云、雪及地形阴影。对齐岩性、断裂、岩脉、Li–Rb–Cs 等化探指标和高光谱特征，组织为区域证据层。",
          "Measure 350–2500 nm reflectance of representative pegmatite and host-rock samples and analyse whole-rock Li by ICP-OES. Screen bad bands and mask clouds, snow and terrain shadows in 60 m EMIT L2A surface reflectance. Align lithology, faults, veins, geochemical indicators including Li–Rb–Cs, and hyperspectral features as regional evidence layers."
        ],
        "figure": {
          "type": "image",
          "src": "assets/geology-constrained-prospectivity/context-geology-and-sites.jpg",
          "title": [
            "西昆仑大红柳滩研究区地质概况与矿点",
            "Geological setting and deposits of the Dahongliutan study area"
          ]
        }
      },
      {
        "title": [
          "EMIT 矿物识别与约 2200 nm 吸收指标",
          "Map minerals and derive absorption indicators near 2200 nm"
        ],
        "detail": [
          "将去连续统后的实测矿物谱与 USGS 参考谱对照，以光谱角制图（SAM）提取锂辉石、锂云母、白云母及钠长石的候选像元。比较约 2200 nm 的吸收位置、深度和半高宽与全岩锂含量，筛出锂辉石吸收位置向长波移动、锂云母与白云母向短波移动、钠长石吸收加深等本区矿化指示。",
          "Compare continuum-removed measured spectra with USGS references, then use spectral angle mapping (SAM) to identify candidate pixels for spodumene, lepidolite, muscovite and albite. Relate absorption position, depth and full width at half maximum near 2200 nm to whole-rock lithium. In this study area, indicators include a longward shift for spodumene, shortward shifts for lepidolite and muscovite, and deeper absorption for albite."
        ],
        "figure": [
          {
            "type": "image",
            "src": "assets/geology-constrained-prospectivity/method-sam-mineral-occurrence.jpg",
            "title": [
              "EMIT 光谱角制图识别的四类矿物",
              "Four minerals identified by spectral angle mapping of EMIT imagery"
            ]
          },
          {
            "type": "image",
            "src": "assets/geology-constrained-prospectivity/method-four-mineral-li-spectral-relationships.jpg",
            "title": [
              "四类矿物的吸收参数与全岩锂含量关系",
              "Mineral absorption parameters and whole-rock lithium for four minerals"
            ]
          },
          {
            "type": "image",
            "src": "assets/annual-2025/west-kunlun-emit-reference-spectra.jpg",
            "title": [
              "EMIT、地面实测与参考光谱的吸收特征对照",
              "Absorption features in EMIT, field-measured and reference spectra"
            ]
          }
        ]
      },
      {
        "title": [
          "把矿物吸收特征转成地质约束层",
          "Translate mineral absorption features into a geological constraint"
        ],
        "detail": [
          "在相应矿物识别范围内绘制吸收参数图层，将有利的短波偏移转换为较高指标值。在有效像元上用梯度提升回归拟合光谱特征与矿化点的非线性关系，生成区域约束图。该图为训练正样本设定光谱证据所支持的预测置信上界。",
          "Map absorption parameters over the corresponding mineral areas and transform favourable shortward shifts into larger indicator values. Fit a gradient-boosting regressor between spectral features and mineralised occurrences on valid pixels to generate a regional constraint map. The map provides a spectral-evidence-based confidence ceiling for positive training samples."
        ],
        "figure": {
          "type": "image",
          "src": "assets/geology-constrained-prospectivity/method-spectral-constraint-feature-map.jpg",
          "title": [
            "由矿物吸收特征构建的地质约束图",
            "Geological constraint map derived from mineral absorption features"
          ]
        }
      },
      {
        "title": [
          "CSS-Mamba 空间—光谱双支与门控融合",
          "Dual spatial–spectral Mamba branches and gated fusion"
        ],
        "detail": [
          "由对齐后的地学证据层构建三维数据栈，对高光谱变量作 PCA 降维。空间支将二维图块沿四个方向扫描为一维序列，学习岩脉、断裂及围岩的空间关系。光谱支在每个像元对变量序列作正向和反向扫描。门控模块学习两支的权重，自适应融合特征并输出区域成矿远景。",
          "Stack the aligned evidence layers and reduce hyperspectral dimensionality with PCA. The spatial branch scans each two-dimensional patch along four routes to model the context of dikes, faults and host rocks. The spectral branch scans the feature sequence of each pixel forward and backward. A learned gate weights the branches and combines their features to produce the regional prospectivity map."
        ],
        "figure": {
          "type": "image",
          "src": "assets/geology-constrained-prospectivity/method-css-mamba-architecture.jpg",
          "title": [
            "地质约束空间—光谱双支 Mamba 架构",
            "Geologically constrained dual-branch spatial–spectral Mamba architecture"
          ],
          "expanded": true
        }
      },
      {
        "title": [
          "以软约束引导训练",
          "Train with a soft geological upper bound"
        ],
        "detail": [
          "主分类损失由加权二元交叉熵（BCE）与 Dice 损失构成，再加入由 λ 控制的地质惩罚项。对正样本，当预测置信度超过其光谱约束上界时施加惩罚，低于或达到上界时该项为零。通过 λ = 0–0.7 的对照，检查加入约束后矿点捕获效率和远景区形态的变化。",
          "The primary classification loss combines weighted binary cross-entropy and Dice loss with a geological penalty weighted by λ. For positive samples, the penalty applies when model confidence exceeds the spectral constraint ceiling and is zero at or below that ceiling. Tests over λ = 0–0.7 assess changes in deposit-capture efficiency and the spatial pattern of prospective zones."
        ]
      }
    ],
    "findings": [
      [
        "与无约束模型相比，光谱约束使若干有利区更聚焦于已知岩脉的位置和走向。509 矿区的野外核查显示，约束模型的高潜力区更集中于可见锂辉石的含矿脉群。",
        "Relative to the unconstrained model, spectral constraints focus prospective zones more closely on mapped dike locations and trends. Field checks at 509 show that high-potential areas in the constrained model are more concentrated around mineralised dikes with visible spodumene."
      ],
      [
        "矿物识别图用于显示地表矿物线索。云雪、地形阴影及 60 m 混合像元会限制细窄岩脉的光谱判读，因此远景图适合区域靶区筛选，并结合实地核查解释。",
        "The mineral map shows surface mineral indicators. Clouds, snow, terrain shade and 60 m mixed pixels can limit spectral interpretation of narrow dikes, so the prospectivity map is used for regional target screening with field checks."
      ]
    ],
    "validationTitle": [
      "预测结果与野外核查",
      "Prospectivity results and field checks"
    ],
    "validation": [
      {
        "title": [
          "约束权重与矿床捕获效率",
          "Constraint weight and deposit-capture efficiency"
        ],
        "description": [
          "预测—面积曲线以圈定的高潜力区面积占比对照已知矿床覆盖比例。无约束模型 AUC 为 0.819，选用的 λ = 0.6 时为 0.828，图中 λ = 0.7 也标注为 0.828。图左为 ROC，右为预测—面积曲线，以上 AUC 取自右图。",
          "The prediction–area curve compares the proportion of mapped area with the share of known deposits captured. AUC was 0.819 without the constraint and 0.828 at the selected λ = 0.6. The figure also reports 0.828 for λ = 0.7. These AUCs are from the prediction–area curve on the right. The ROC curves are shown on the left."
        ],
        "wideMedia": true,
        "media": [
          {
            "type": "image",
            "src": "assets/geology-constrained-prospectivity/result-success-rate-roc-pa.png",
            "title": [
              "不同约束权重的 ROC 与预测—面积曲线",
              "ROC and prediction–area curves for different constraint weights"
            ]
          }
        ]
      },
      {
        "title": [
          "大红柳滩约束前后远景图",
          "Dahongliutan prospectivity before and after constraints"
        ],
        "description": [
          "图左为无约束，右为加入光谱约束后的全区结果。局部对照中，子区 2 的高潜力区在加入约束后更贴合北西—南东向伟晶岩脉。",
          "The left map shows predictions without the constraint, and the right map shows predictions with the spectral constraint. In Subregion 2, the constrained high-potential zones follow the northwest–southeast pegmatite dikes more closely."
        ],
        "wideMedia": true,
        "media": [
          {
            "type": "image",
            "src": "assets/geology-constrained-prospectivity/result-prospectivity-before-after.jpg",
            "title": [
              "大红柳滩锂矿成矿远景预测 · 无约束与有约束对照",
              "Dahongliutan lithium prospectivity · without and with constraints"
            ]
          }
        ]
      },
      {
        "title": [
          "509 矿区采样点与岩脉核查",
          "Field evidence from dikes in the 509 district"
        ],
        "description": [
          "采样点西南侧的贫矿伟晶岩以电气石等矿物为主，东北侧含矿脉可见较多锂辉石。约束后高潜力区更集中于东北侧含矿脉群。局部对照图中，a 为有约束预测，b 为无约束预测。",
          "Field observations identified tourmaline-rich barren pegmatite southwest of the sampling point and a mineralised dike with abundant visible spodumene to the northeast. With constraints, high-potential areas become more concentrated around the northeastern mineralised group. Panel (a) shows the constrained prediction and panel (b) the unconstrained prediction."
        ],
        "wideMedia": true,
        "media": [
          {
            "type": "image",
            "src": "assets/geology-constrained-prospectivity/result-field-validation-509.webp",
            "title": [
              "509 矿区 · 局部预测与贫矿、含矿伟晶岩实地对照",
              "509 district · local predictions and field comparison of barren and mineralised pegmatites"
            ]
          }
        ]
      }
    ],
    "outputListTitle": [
      "发表论文",
      "Published article"
    ],
    "outputs": [
      {
        "title": [
          "基于约束空间—光谱 Mamba 算法的伟晶岩型锂矿成矿远景制图",
          "Mapping mineral prospectivity for pegmatitic lithium deposits via constrained spatial-spectral mamba algorithm"
        ],
        "description": [
          "发表于《Ore Geology Reviews》，2026 年，第 193 卷，107258。",
          "Ore Geology Reviews, 193 (2026), 107258."
        ],
        "doi": "10.1016/j.oregeorev.2026.107258"
      }
    ]
  },
  "地质路线解析与岩性制图": {
    "id": "west-kunlun-traverse-parsing-lithology-mapping",
    "preview": {
      "summary": [
        "将野外路线记录与地质点、路线段和界线关联为可回查的岩性标签，再融合高光谱、地球化学和航磁资料制图。",
        "Link field logs to mapped points, traverses and contacts, then use traceable labels with hyperspectral, geochemical and aeromagnetic data to map lithology.",
      ],
      "src": "assets/traverse-lithology-mapping/method-prb-route-and-map.png",
      "alt": ["野外路线 PRB 过程与地质图叠加对照", "Comparison of field traverse records and the geological map"]
    },
    "overview": [
      "以西昆仑大红柳滩幅（I44E001005）为示范，将野外路线记录转成可回查的岩性标签，结合 GF-5 高光谱、地球化学和航磁数据开展区域岩性制图。研究用路线样本训练融合模型，并以实测地质图斑为参考开展四个方向的空间外推试验，为地质图编制提供岩性候选区和复核线索。",
      "Using the Dahongliutan sheet (I44E001005) in Western Kunlun, the study converts field traverse descriptions into traceable lithology labels and integrates GF-5 hyperspectral imagery, geochemistry and aeromagnetics. It trains a fusion model on route-derived samples and tests spatial extrapolation in four directions against field-based geological polygons. The predictions help identify candidate lithological units for geological map compilation and review."
    ],
    "highlights": [
      [
        [
          "标准岩性分类",
          "Standard lithology classes"
        ],
        [
          "14 类",
          "14 classes"
        ]
      ],
      [
        [
          "候选记录语义校正",
          "Candidate records semantically reviewed"
        ],
        [
          "641 条",
          "641 records"
        ]
      ],
      [
        [
          "十四类 IF-DNN 内部留出准确率",
          "Internal holdout accuracy for 14-class IF-DNN"
        ],
        [
          "65.98%",
          "65.98%"
        ]
      ]
    ],
    "methods": [
      {
        "title": [
          "路线本解析与 PRB 空间挂接",
          "Parse field logs and link them to PRB geometries"
        ],
        "detail": [
          "从 1:5 万野外路线本提取路线编号、点号、岩性、矿物组合和接触关系，将文字记录对应到地质点（P）、点间路线（R）和地质界线（B）。项目解析日志记录了 123 条路线描述与 430 条点位描述，保留原文与空间对象的对应关系。",
          "Extract route and point identifiers, lithology, minerals and contacts from 1:50,000 field traverse logs. Link the descriptions to observation points (P), route segments (R) and geological boundaries (B). The parsing log records 123 route descriptions and 430 point descriptions, with links back to the source text."
        ],
        "figure": [
          {
            "type": "image",
            "src": "assets/traverse-lithology-mapping/method-prb-route-and-map.png",
            "title": [
              "野外 PRB 路线在影像与地质图中的对应",
              "Field PRB traverse on imagery and the geological map"
            ]
          },
          {
            "type": "image",
            "src": "assets/traverse-lithology-mapping/project-technical-workflow.jpeg",
            "title": [
              "项目总体技术路线 · 从路线标签到岩性单元制图",
              "Project workflow design · From traverse labels to mapped lithological units"
            ]
          }
        ]
      },
      {
        "title": [
          "规则提取与 DeepSeek 语义校正",
          "Extract candidates with rules and refine labels with DeepSeek"
        ],
        "detail": [
          "用地质词典统一同义词、岩性亚类和描述字段，建立 14 类岩性标签体系。一次标签规范化流程产生 1237 条候选，其中 641 条送 DeepSeek 语义校正。模型建议保留原文和规则判定作为依据，对点南、点北及点间路段分别归类，便于处理岩性接触与混合描述。",
          "Use a geological dictionary to standardise synonyms, lithological subtypes and description fields in a 14-class label scheme. One processing batch yielded 1,237 candidates, with 641 sent to DeepSeek for semantic refinement. The source observations and rule-derived labels remain traceable, including distinctions between each side of a point and intervening route segments."
        ],
        "figure": {
          "type": "image",
          "src": "assets/traverse-lithology-mapping/method-d0062-label-example.jpg",
          "title": [
            "D0062 示例 · 从野外描述到岩性单元和路线标签",
            "D0062 example · From a field description to lithological units and route labels"
          ],
          "expanded": true
        }
      },
      {
        "title": [
          "人工校核标签与地质位置",
          "Review labels alongside their geological positions"
        ],
        "detail": [
          "在路线核验工作台中联动原始描述、规则类别、大模型建议与地图位置，重点检查词义不清、不同证据冲突和位于岩性边界附近的记录。审核者确认或修改标签，再将审核字段合回表格与空间图层，保留各环节的判定依据。",
          "The route review tool links source descriptions, rule-derived labels, model suggestions and map locations. Reviewers focus on ambiguous terms, conflicting evidence and sites near lithological contacts. Confirmed or revised labels are merged back into the table and spatial layers together with the review fields."
        ],
        "figure": [
          {
            "type": "image",
            "src": "assets/traverse-lithology-mapping/geological-record-review-demo.gif",
            "title": ["地质记录核验系统演示", "Geological record review system demo"],
            "caption": ["对照路线记录、规则标签和空间预览，人工核验岩性类别、置信度和训练样本标记。", "Compare traverse records, rule-derived labels and their spatial preview to review lithology classes, confidence and training-sample flags."],
          },
          {
            "type": "image",
            "src": "assets/traverse-lithology-mapping/review-route-samples-geological-boundaries.png",
            "title": [
              "路线样本与地质面边界的空间核验",
              "Spatial review of route samples against geological boundaries"
            ]
          }
        ]
      },
      {
        "title": [
          "构建 GRTL 点线标签与扩展样本",
          "Create route-derived labels and expanded samples"
        ],
        "detail": [
          "以通过规则校验的地质点和点间路线建立 GRTL 标签，在点线周边生成缓冲扩展样本 GRTL′，为影像像元配对提供采样范围。十四类试验使用的标签包包含 585 个点几何、639 个路线分段和 1224 个扩展几何。L1 原图展示局部样本、扩展面和地质边界的关系。",
          "Build geological-route true labels (GRTL) from rule-checked observations and route segments. Buffer the point and line geometries to create GRTL′ sampling footprints for matching to image pixels. The 14-class run used a label package with 585 point geometries, 639 line segments and 1,224 expanded geometries. The L1 figure illustrates local samples, buffers and geological boundaries."
        ],
        "figure": {
          "type": "image",
          "src": "assets/traverse-lithology-mapping/method-l1-route-and-expanded-labels.png",
          "title": [
            "L1 实测路线 · GRTL 点线标签与 GRTL′ 扩展样本",
            "Field route L1 · GRTL points and segments with expanded GRTL′ samples"
          ]
        }
      },
      {
        "title": [
          "多源特征配准与 IF-DNN 中间融合",
          "Align multisource features and fuse them with IF-DNN"
        ],
        "detail": [
          "以 GF-5 参考格网配准高光谱、1:5 万化探和航磁特征。化探图以 Li 的反距离加权插值（IDW）为例，航磁图展示向上延拓 500 m 的异常分布。IF-DNN 由遥感分支与辅助分支分别提取特征，在中间层拼接后预测各岩性类别的概率，输出分类和置信度栅格。十四类试验使用上述三类数据，共 52 维特征。先期四类试验还使用 GF-2、Sentinel-2 和 Landsat-8，共 85 维。",
          "Align hyperspectral, 1:50,000 geochemical and aeromagnetic features to a GF-5 reference grid. The input examples show Li interpolated by inverse distance weighting (IDW) and aeromagnetic anomalies upward-continued by 500 m. IF-DNN encodes satellite and auxiliary inputs in separate branches, concatenates their features internally and predicts class probabilities to produce lithology and confidence rasters. The 14-class run used 52 features from these three data sources. The earlier four-class run also incorporated GF-2, Sentinel-2 and Landsat-8, with 85 features in total."
        ],
        "figure": [
          {
            "type": "image",
            "src": "assets/traverse-lithology-mapping/method-ifdnn-fusion.png",
            "title": ["IF-DNN 遥感与辅助特征的中间融合流程", "IF-DNN intermediate fusion of satellite and auxiliary features"]
          },
          {
            "type": "image",
            "src": "assets/traverse-lithology-mapping/method-input-gf5.png",
            "title": ["大红柳滩幅 GF-5 影像", "GF-5 image of the Dahongliutan sheet"]
          },
          {
            "type": "image",
            "src": "assets/traverse-lithology-mapping/method-input-lithium-idw.png",
            "title": ["大红柳滩幅锂元素 IDW 插值图", "IDW-interpolated lithium map of the Dahongliutan sheet"]
          },
          {
            "type": "image",
            "src": "assets/traverse-lithology-mapping/method-input-aeromagnetics.png",
            "title": ["大红柳滩幅航磁异常向上延拓 500 m", "Dahongliutan aeromagnetic anomalies upward-continued by 500 m"]
          }
        ]
      },
      {
        "title": [
          "以地质图斑为参照检验四向空间外推",
          "Test spatial extrapolation in four directions against geological polygons"
        ],
        "detail": [
          "以大红柳滩幅实际材料图中的地质图斑为参照，沿图斑边界向内收缩 20 m，在内部采样以减弱边界定位误差和混合像元的影响。分别用研究区左侧、右侧、上部和下部训练随机森林，并在相对一侧评价预测。汇报展示了 30% 训练区的 GF-5 试验，以及 50% 训练区的 GF-5 多源试验。后者加入 19 幅化探元素栅格和 4 幅航磁栅格，包括航磁 IDW 及 500、1000、2000 m 向上延拓。",
          "Use geological polygons from the Dahongliutan field-material map as reference. Buffer each unit inward by 20 m and sample its interior to reduce boundary geolocation error and mixed pixels. Train random forests separately in the left, right, upper and lower parts of the study area, and evaluate on the opposite side. The presentation shows a GF-5 run with a 30% training area and a multisource run with a 50% training area. The latter adds 19 geochemical element rasters and four aeromagnetic rasters, comprising an IDW grid and upward continuations at 500, 1,000 and 2,000 m."
        ],
        "figure": [
          {
            "type": "image",
            "src": "assets/traverse-lithology-mapping/method-rf-spatial-splits.png",
            "title": ["四向训练区与评价区划分（50% 训练区）", "Training and evaluation splits in four directions (50% training area)"]
          },
          {
            "type": "image",
            "src": "assets/traverse-lithology-mapping/method-dahongliutan-geological-materials.jpeg",
            "title": ["大红柳滩幅（I44E001005）实际材料图", "Field-material map of the Dahongliutan sheet (I44E001005)"]
          }
        ]
      }
    ],
    "findings": [
      [
        "路线文字、规范类别与空间位置可一同回查。点与点间路线提供实测依据，缓冲几何为匹配影像像元提供采样范围，可通过地质界线叠加与人工核验复查样本。",
        "Field text, standardised classes and spatial positions remain linked. Points and route segments provide observed evidence, while buffers define sampling footprints for image pixels. Geological overlays and human review support sample checking."
      ],
      [
        "融合模型给出岩性分类和置信度，供核对地质边界与低置信度区。随机森林的四向外推图可用于检查训练区以外预测结果与参考地质图斑的空间对应。两项试验分别采用路线样本内部留出和地理分区评价。",
        "The fusion model provides lithology and confidence rasters for checking contacts and low-confidence areas. The directional random-forest maps show how predictions beyond the training area align with reference geological polygons. The two experiments use an internal holdout of route-derived samples and geographic partitions, respectively."
      ]
    ],
    "validationTitle": [
      "岩性制图结果与验证",
      "Lithology maps and evaluation"
    ],
    "validation": [
      {
        "title": [
          "随机森林空间外推 · 左侧训练、右侧评价",
          "Random forest spatial extrapolation · Train on the left, evaluate on the right"
        ],
        "description": [
          "以同一外推方向展示两组岩性分类图。30% 训练区使用 GF-5，50% 训练区使用 GF-5 和 23 幅辅助栅格。灰线为参考地质界线，可对照岩性预测的空间连续性及界线附近的变化。两组试验同时改变了训练区范围和输入数据。",
          "The maps show two lithology predictions for the same extrapolation direction. The 30% training area run uses GF-5, while the 50% run combines GF-5 with 23 auxiliary rasters. Grey lines mark reference geological boundaries for inspecting spatial continuity and changes near contacts. The runs differ in both training extent and input features."
        ],
        "media": [
          {
            "type": "image",
            "src": "assets/traverse-lithology-mapping/result-rf-left-gf5-30.png",
            "title": ["30% 训练区 · GF-5 岩性分类", "30% training area · Lithology classification using GF-5"]
          },
          {
            "type": "image",
            "src": "assets/traverse-lithology-mapping/result-rf-left-multisource-50.png",
            "title": ["50% 训练区 · GF-5 与辅助栅格岩性分类", "50% training area · Lithology classification using GF-5 and auxiliary rasters"]
          }
        ]
      }
    ],
    "outputListTitle": [
      "阶段成果",
      "Project outputs"
    ],
    "outputs": [
      {
        "title": [
          "地质路线标签清洗与可视化核验工具",
          "Geological traverse label cleaning and visual review tool"
        ],
        "description": [
          "形成地质词典、候选标签表与可追溯的人工复核记录。核验结果可回写到路线点线图层，供模型构建样本。",
          "Developed a geological dictionary, candidate label tables and traceable review records. Reviewed labels can be merged into traverse point and line layers for training sample preparation."
        ]
      },
      {
        "title": [
          "路线真标签与多源岩性制图成果",
          "Route-derived labels and multisource lithology maps"
        ],
        "description": [
          "形成 GRTL/GRTL′ 空间数据、IF-DNN 分类与置信度 GeoTIFF，并保留分类报告、编码对照和地质边界叠加图。",
          "Produced GRTL/GRTL′ spatial layers, IF-DNN classification and confidence GeoTIFFs, class reports, code mappings and geological-boundary overlays."
        ],
        "wideMedia": true,
        "media": [
          {
            "type": "image",
            "src": "assets/traverse-lithology-mapping/lithology-mapping-research-basis.webp",
            "title": ["研究基础 · 路线样本与多源岩性制图", "Research basis · Traverse samples and multisource lithology mapping"],
            "caption": ["上行展示野外路线样本、IF-DNN 模型与岩性分类结果。下行展示训练与验证样本、随机森林模型及其分类结果。", "The top row shows field traverse samples, the IF-DNN model and classified lithologies. The bottom row shows training and validation samples, the random forest model and its classification."],
          }
        ]
      }
    ],
    "supportingProjects": [
      {
        "title": [
          "面向区域地质调查的人工智能地质图自动生成技术研发与示范应用",
          "Development and demonstration of AI-based geological map generation for regional surveys"
        ],
        "description": [
          "以大红柳滩幅开展从野外路线记录、岩性单元识别到地质图编制的流程验证。",
          "The Dahongliutan demonstration explores the workflow from field traverse logs to lithological unit recognition and geological map compilation."
        ]
      }
    ]
  },
  "薄片矿物自动分割方法": {
    "id": "west-kunlun-thin-section-mineral-segmentation",
    "preview": {
      "summary": [
        "配对单偏光和正交偏光图像，结合 CVAT 与 SAM 辅助标注，用 509 矿区样品展示矿物分割结果的叠加核查。",
        "Pair plane- and cross-polarised images, annotate with CVAT and SAM, and review mineral segmentation overlays on a specimen from 509.",
      ],
      "src": "assets/thin-section-segmentation/western-kunlun-509102-0-pred-on-ppl.jpg",
      "alt": ["509102 薄片预测结果叠加在单偏光图像上", "Segmentation predictions overlaid on plane-polarised imagery of thin section 509102"]
    },
    "overview": [
      "研究以同一显微视域的四联体（FOV Quartet）为基本输入，由 0° 和 90° 方位的单偏光（PPL）与正交偏光（XPL）图像组成。主干网络以矿物像素级分割为目标。薄片鉴定报告用于提取样本级先验并构建检索知识库，偏光模态不齐全的单张围岩图像用于补充外部背景和开展分布外（OOD）测试。后续通过模态消融与知识增强实验，评估分割结果与地质解释的一致性、模型稳健性及易混淆矿物的错分情况。",
      "The basic input is a field-of-view quartet of plane-polarised (PPL) and cross-polarised (XPL) images at 0° and 90° from the same microscope field. The core network performs pixel-level mineral segmentation. Petrographic reports provide specimen-level priors and inform a retrieval knowledge base. Single views of host-rock sections with incomplete polarisation modalities provide external background and out-of-distribution (OOD) test data. Planned modality ablations and knowledge-augmentation experiments will test geological consistency, robustness and errors between easily confused minerals."
    ],
    "methods": [
      {
        "title": ["同视域四图配组", "Group four views from the same field of view"],
        "detail": [
          "按样品和视域配组，组织单偏光（PPL）和正交偏光（XPL）下 0°、90° 图像。项目任务清单包含 124 个四视角任务。单偏光图保留颜色和内部纹理，用于与正交偏光下的干涉色等特征对照。",
          "Images at 0° and 90° under plane-polarised light (PPL) and cross-polarised light (XPL) are grouped by specimen and field of view. The project task list contains 124 four-view tasks. Colour and texture under PPL can be compared with features such as interference colours under XPL."
        ],
        "figure": {
          "type": "image",
          "src": "assets/thin-section-segmentation/batch-mask-overlay-gallery.webp",
          "title": ["配组样本的批量分割叠加预览", "Batch segmentation overlays for grouped specimens"],
          "caption": ["多个样品在 0° 与 90° 单偏光（PPL）图像上的分割叠加结果。", "Segmentation overlays on 0° and 90° plane-polarised images from multiple specimens."]
        }
      },
      {
        "title": ["结合偏光对照辅助标注", "Use polarised-light pairs for assisted annotation"],
        "detail": [
          "在 CVAT 中使用 SAM 辅助勾画矿物区域，结合相同视域下的偏光图像复核边界和标签。项目已有电气石、钠长石等矿物的半自动掩码标注记录。",
          "In CVAT, SAM helps outline mineral regions. Matching polarised-light views support manual review of boundaries and labels. The project includes semi-automatic mask annotations for minerals such as tourmaline and albite."
        ],
        "figure": [
          {
            "type": "image",
            "src": "assets/thin-section-segmentation/western-kunlun-509102-0-ppl0.jpg",
            "title": ["509102 同视域原图 · 单偏光 0°", "509102 source image, same field · PPL at 0°"]
          },
          {
            "type": "image",
            "src": "assets/thin-section-segmentation/western-kunlun-509102-0-xpl0.jpg",
            "title": ["509102 同视域原图 · 正交偏光 0°", "509102 source image, same field · XPL at 0°"]
          }
        ]
      },
      {
        "title": ["多视角预测与彩色叠加", "Predict from multiple views and overlay the classes"],
        "detail": [
          "使用 SAM–Mamba 分割流程生成像素级掩码，并叠加回显微图以核查矿物区域和边界。增强方案探索分离式 Mamba 与旋转等变设计，并结合伪标签及点、框提示进行少标注微调。",
          "The SAM–Mamba workflow predicts pixel-level masks and overlays them on photomicrographs to review mineral regions and boundaries. The proposed enhancements explore decoupled Mamba and rotation equivariance, with pseudo-labels and point or box prompts for fine-tuning with sparse annotations."
        ],
        "figure": [
          {
            "type": "image",
            "src": "assets/annual-2025/thin-section-sam-mamba-design.png",
            "title": ["多视角薄片分割增强方案与拟验证指标", "Proposed multi-view thin-section segmentation enhancements and evaluation targets"]
          },
          {
            "type": "image",
            "src": "assets/annual-2025/thin-section-sam-mamba-demo.webp",
            "title": ["浏览多视角输入、模型流程与预测叠加演示", "Demo of multi-view inputs, model workflow and prediction overlays"]
          }
        ]
      },
      {
        "title": ["颗粒实例与邻接分析设计", "Design grain-instance and contact analysis"],
        "detail": [
          "后续拟提取独立颗粒实例，以颗粒为节点、边界接触为连边，构建空间邻接图，用于统计矿物共生与接触关系，并结合岩相记录复核。",
          "The next step is to extract individual grain instances and build a contact graph, using grains as nodes and shared boundaries as edges. Petrographic observations will help review mineral associations."
        ]
      }
    ],
    "findings": [
      [
        "已完成四联体配组、辅助标注和预测图输出流程，并以 509102 薄片展示像素级分割。训练曲线和矿物特征投影用于检查训练过程与类别间的特征混叠。",
        "The workflow covers quartet grouping, assisted annotation and prediction overlays, with thin section 509102 as a pixel-level segmentation example. Training curves and mineral feature projections help inspect training behaviour and overlap between classes."
      ]
    ],
    "validationTitle": ["训练诊断与实际预测", "Training diagnostics and example prediction"],
    "validation": [
      {
        "title": ["六类矿物特征的 t-SNE 投影", "t-SNE projection of features for six mineral classes"],
        "description": [
          "将 2000 个 256 维特征向量投影到三维空间。颜色对应钾长石、石英、锂辉石、白云母、钠长石和电气石六类标签，用于观察类别聚集与交叠。",
          "The 3D t-SNE projection displays 2,000 feature vectors of 256 dimensions. Colours identify K-feldspar, quartz, spodumene, muscovite, albite and tourmaline labels, showing where classes cluster or overlap."
        ],
        "wideMedia": true,
        "media": [
          {
            "type": "image",
            "src": "assets/thin-section-segmentation/mineral-embedding-tsne.webp",
            "title": ["TensorBoard 矿物特征投影", "Mineral feature projection in TensorBoard"]
          }
        ]
      },
      {
        "title": ["模型训练曲线", "Model training curves"],
        "description": ["记录训练准确率、学习率和损失随迭代步数的变化。", "Training accuracy, learning rate and loss across optimisation steps."],
        "wideMedia": true,
        "media": [
          {
            "type": "image",
            "src": "assets/thin-section-segmentation/model-training-curves.webp",
            "title": ["训练准确率、学习率与损失", "Training accuracy, learning rate and loss"]
          }
        ]
      },
      {
        "title": ["509102 薄片的矿物区域分割", "Predicted mineral regions in thin section 509102"],
        "description": [
          "将模型预测的像素类别以半透明颜色叠加至单偏光图，在保留原始纹理的同时展示识别区域。可与研究过程中的同视域单偏光和正交偏光原图对照。",
          "Semi-transparent colours show predicted pixel classes over the PPL image while retaining the underlying texture. The corresponding PPL and XPL views can be compared in the workflow above."
        ],
        "media": [
          {
            "type": "image",
            "src": "assets/thin-section-segmentation/western-kunlun-509102-0-pred-on-ppl.jpg",
            "title": ["509102 矿物分割预测叠加图", "Mineral segmentation overlay for 509102"]
          }
        ]
      }
    ],
    "outputListTitle": ["工作展望", "Future work"],
    "outputs": [
      {
        "title": [
          "报告检索与光学属性提示驱动的矿物分割",
          "Mineral segmentation with report retrieval and optical-property prompts"
        ],
        "description": [
          "针对薄片矿物种类多、光学特征复杂和标注样本有限等问题，拟整合薄片鉴定报告、矿物光学知识与典型显微图像，建立多模态知识库。将单偏光与正交偏光图像中的颜色、解理、干涉色、双晶及区域形态转化为结构化提示，与报告先验和检索结果共同用于像素级分割，支持小样本条件下的矿物识别和丰度估计。通过跨薄片、跨岩性和跨成像条件实验，评价分割精度、矿物丰度估计及分割结果与地质解释的一致性。",
          "To address diverse mineral types, complex optical characteristics and limited annotations, we plan to combine petrographic reports, mineral optical knowledge and representative photomicrographs in a multimodal knowledge base. Colour, cleavage, interference colours, twinning and region shape in PPL and XPL images will be encoded as structured prompts. The proposed segmentation model will use the prompts, report-derived priors and retrieved knowledge for pixel-level classification and mineral abundance estimation with few labelled specimens. Experiments across thin sections, lithologies and imaging conditions will evaluate segmentation accuracy, abundance estimates and consistency with geological interpretation."
        ]
      }
    ]
  },
  "altay/植被覆盖下含矿伟晶岩脉识别": {
    "id": "altay-vegetation-covered-dike-identification",
    preview: {
      "summary": [
        "在乌增萨依结合 PRISMA、NDVI 和实测光谱校正植被干扰，对照已知岩脉附近羟基矿物响应的变化。",
        "Use PRISMA, NDVI and measured spectra to correct vegetation effects at Wuzengsayi and compare hydroxyl-mineral responses near known dikes."
      ],
      "src": "assets/altay/vegetation/vegetation-correction-comparison.webp",
      "alt": [
        "乌增萨依羟基矿物响应植被校正前后与样品、薄片对照",
        "Wuzengsayi hydroxyl-mineral responses before and after vegetation correction, with specimens and thin sections"
      ]
    },
    "overview": [
      "以富蕴县乌增萨依铍锂矿为例，结合野外样品、实测岩矿光谱、PRISMA 高光谱和 NDVI，分析绿植和枯植被对含羟基矿物识别的影响。在伟晶岩脉与围岩的实测对照基础上，开展植被贡献校正与矿物异常制图。",
      "The Wuzengsayi Be–Li case in Fuyun combines field specimens, measured spectra, PRISMA hyperspectral imagery and NDVI to study how green and dry vegetation affect hydroxyl-bearing mineral detection. Measurements of dikes and wall rocks support vegetation correction and mineral anomaly mapping."
    ],
    "methods": [
      {
        "title": ["遥感数据与 NDVI 覆盖", "Imagery and spatial variation in NDVI"],
        "detail": [
          "乌增萨依影像资料包含 2023 年 9 月 10 日获取的 PRISMA 数据及其 FLAASH 反射率处理结果，配套有吉林一号局部影像与 DEM。按乌增萨依研究区边界单独统计 2023 年夏季 NDVI，有效像元中低于 0.20 占 9.76%，0.20–0.40 占 44.02%，0.40–0.60 占 27.15%，≥0.60 占 19.07%。",
          "The Wuzengsayi inputs include the PRISMA scene acquired on 10 September 2023 and its FLAASH reflectance product, together with local Jilin-1 imagery and a DEM. Within the Wuzengsayi boundary, 9.76% of valid summer 2023 NDVI pixels are below 0.20, 44.02% are in 0.20–0.40, 27.15% are in 0.40–0.60 and 19.07% are at or above 0.60."
        ],
        "figure": { "type": "image", "src": "assets/altay/vegetation/ndvi-footprints.webp", "title": ["NDVI 与局部遥感影像覆盖", "NDVI and local image footprints"], "expanded": true }
      },
      {
        "title": ["野外采样、岩性鉴定与前期技术路线", "Field sampling, rock identification and the initial workflow"],
        "detail": [
          "团队前期在乌增萨依、青河、库尔齐木克和柯鲁木特共采集 123 件岩石样品。沿伟晶岩脉及围岩布设测线，记录出露、采样位置和样号，结合手标本、薄片鉴定和室内光谱建立地面参照。前期路线比较地面样品与校正后影像光谱的识别因子，拟结合随机森林和基尼重要性辅助筛选。",
          "The team collected 123 rock specimens at Wuzengsayi, Qinghe, Kuerqimuke and Kelumute during reconnaissance. Transects across dikes and wall rocks record outcrops, sampling locations and specimen IDs. Specimens, thin sections and laboratory spectra form a ground reference. The workflow compares diagnostic features from specimens and corrected image spectra, with random forest and Gini importance proposed for feature screening."
        ],
        "figure": [
          { "type": "image", "src": "assets/altay/vegetation/wuzengsayi-field-observations.webp", "title": ["乌增萨依矿区地貌、伟晶岩出露与含矿样品", "Wuzengsayi terrain, pegmatite outcrops and mineralised specimens"] },
          { "type": "image", "src": "assets/altay/vegetation/original-research-workflow.webp", "title": ["采样、光谱对照与影像识别路线", "Sampling, spectral comparison and image-based identification"] }
        ]
      },
      {
        "title": ["实测光谱与吸收参数", "Measured spectra and diagnostic absorption features"],
        "detail": [
          "建立主要岩性实测光谱库。比较连续统去除、对数变换和一阶导数结果，提取吸收位置、深度、半高宽及面积。初步筛出的指标包括 1413 nm 附近吸收面积、1911 nm 附近吸收深度、约 2200 nm 吸收带半高宽和 2350 nm 附近吸收面积。",
          "A measured spectral library covers the principal lithologies. Continuum removal, log transformation and first derivatives support the extraction of absorption position, depth, full width at half maximum and area. Preliminary indicators include absorption area around 1413 nm and 2350 nm, depth around 1911 nm and width around 2200 nm."
        ],
        "figure": { "type": "image", "src": "assets/altay/vegetation/rock-spectral-library.webp", "title": ["研究区主要岩性实测反射光谱", "Measured reflectance spectra of the principal lithologies"] }
      },
      {
        "title": ["VCCD 植被贡献校正", "VCCD correction for vegetation contributions"],
        "detail": [
          "用混合光谱实验分别跟踪 674 nm 绿植红谷与 2078 nm 枯植被吸收对约 2200 nm Al–OH 吸收深度的影响。VCCD 将三个诊断深度组合用于吸收深度校正与矿物响应估计。试验适用条件为 D674 < 0.50、D2078 < 0.08、D2200 > 0。",
          "Spectral mixtures quantify how the 674 nm red absorption of green vegetation and the 2078 nm absorption of dry vegetation affect the Al–OH feature near 2200 nm. VCCD combines these three band depths for vegetation correction and mineral response estimation. The test conditions were D674 < 0.50, D2078 < 0.08 and D2200 > 0."
        ],
        "figure": { "type": "image", "src": "assets/altay/vegetation/vegetation-mixing-simulation.webp", "title": ["绿植与枯植被混合条件下的 2200 nm 吸收深度变化", "Changes in the 2200 nm absorption depth under green and dry vegetation mixtures"] }
      }
    ],
    "findings": [[
      "乌增萨依试验中，校正后的含羟基矿物响应在部分已知伟晶岩脉附近增强。图中四个位置以采样照片和薄片作对照，后续可用独立样点评估各类植被条件下的识别稳定性。",
      "At Wuzengsayi, the corrected response of hydroxyl-bearing minerals strengthened near some known pegmatite dikes. Four locations are shown with specimens and thin sections. Independent observations are needed to assess stability across vegetation conditions."
    ]],
    "outputTitle": ["阶段结果与核查", "Interim results and checks"],
    "outputListTitle": ["矿区应用图件", "Mine-area application"],
    "outputs": [
      {
        "title": ["乌增萨依羟基矿物响应校正前后对照", "Hydroxyl-bearing mineral responses before and after correction at Wuzengsayi"],
        "description": ["红色为校正前的响应，蓝色为校正后的响应。下方展示对应位置的样品及镜下鉴定照片。", "Red shows the response before correction and blue the response after correction. Specimen and thin-section photographs below correspond to the indicated locations."],
        "wideMedia": true,
        "media": [{ "type": "image", "src": "assets/altay/vegetation/vegetation-correction-comparison.webp", "title": ["植被校正前后与样品对照", "Vegetation correction and specimen comparison"] }]
      }
    ]
  },
  "altay/岩矿光谱标志与矿物识别": {
    "id": "altay-spectral-indicators-mineral-mapping",
    preview: {
      "summary": [
        "将阿勒泰局地样品谱与锂云母、绿柱石和白云母参考谱对照，筛选约 2200 nm 吸收位置、深度和半高宽等后续影像识别线索；矿物学和独立样本验证仍在后续阶段。",
        "Local Altay spectra are compared with lepidolite, beryl and muscovite references to screen image-recognition cues around 2200 nm, including absorption position, depth and width; mineralogical and independent-sample validation remain subsequent steps."
      ],
      "src": "assets/altay/lepidolite-sample-library-comparison.webp",
      "alt": [
        "阿勒泰锂云母样品反射光谱与参考谱对照",
        "Altay lepidolite specimen reflectance spectrum compared with a reference spectrum"
      ]
    },
    "overview": [
      "将阿勒泰局地样品谱与锂云母、绿柱石和白云母参考谱进行对照，分析特征吸收区间，为后续高光谱影像矿物识别筛选指标。",
      "Local Altay sample spectra are compared with lepidolite, beryl and muscovite reference spectra to select diagnostic absorption features for subsequent hyperspectral mineral identification."
    ],
    "methods": [
      [
        "对比局地样品与锂云母、绿柱石和白云母参考谱的吸收波形。",
        "Compare absorption profiles in local sample spectra with those of lepidolite, beryl and muscovite references."
      ],
      [
        "以 2200 nm 附近的位置、吸收深度和半高宽等参数作为后续比较线索；后续仍需室内测试、矿物学鉴定和独立验证。",
        "Use position, absorption depth and FWHM near 2200 nm as comparison cues; laboratory measurement, mineralogical identification and independent validation remain necessary."
      ]
    ],
    "media": [
      { "type": "image", "src": "assets/altay/lepidolite-sample-library-comparison.webp", "title": ["锂云母样品与参考谱对照", "Lepidolite sample/reference-spectrum comparison"] },
      { "type": "image", "src": "assets/altay/beryl-sample-library-comparison.webp", "title": ["绿柱石样品与参考谱对照", "Beryl sample/reference-spectrum comparison"] },
      { "type": "image", "src": "assets/altay/muscovite-sample-library-comparison.webp", "title": ["白云母样品与参考谱对照", "Muscovite sample/reference-spectrum comparison"] }
    ],
    "outputs": [
      {
        "title": ["三类矿物的光谱对照与吸收参数", "Spectral comparisons and absorption parameters for three minerals"],
        "description": ["对照三类矿物的样品谱与参考谱，比较约 2200 nm 附近的吸收位置、深度和半高宽。后续结合矿物学鉴定和独立样本验证识别指标。", "Compare the three sample spectra with their references to examine absorption position, depth and width near 2200 nm. Mineralogical identification and independent samples will help evaluate the indicators."]
      }
    ]
  },
  "altay/多数据源伟晶岩脉提取": {
    "id": "altay-multisource-dike-extraction",
    preview: {
      "summary": [
        "以乌增萨依和青河解译岩脉为标签，融合 GF-2 纹理、GF-5 光谱与地形，形成逐景预测及概率镶嵌图，用于岩脉候选筛查。",
        "Use mapped dikes at Wuzengsayi and Qinghe to combine GF-2 texture, GF-5 spectra and terrain. Scene predictions and a probability mosaic support dike screening."
      ],
      "src": "assets/altay/multisource/wuzengsayi-v3-quicklook.webp",
      "alt": [
        "乌增萨依附近 GF-2 影像、岩脉标签与 V3 预测叠加快视图",
        "GF-2 imagery, interpreted dike labels and V3 prediction overlay near Wuzengsayi"
      ]
    },
    "overview": [
      "以乌增萨依与青河调查区的伟晶岩脉解译为基础，把高分二号的几何纹理与高分五号的诊断光谱结合，加入地形及区域背景信息。数据湖已保存样本标签、分景模型输出及概率镶嵌成果。",
      "Interpreted pegmatite dikes in Wuzengsayi and Qinghe provide labels for combining GF-2 image texture, GF-5 diagnostic spectra, terrain and regional context. The data lake contains sample labels, per-scene predictions and a probability mosaic."
    ],
    "highlights": [
      [["GF-2 空间纹理网格", "GF-2 texture grid"], ["4 m", "4 m"]],
      [["GF-5 有效波段与派生特征", "GF-5 retained bands and derived features"], ["280 / 44", "280 / 44"]],
      [["V4 概率镶嵌输入", "Inputs to the V4 probability mosaic"], ["14 景", "14 scenes"]]
    ],
    "methods": [
      {
        "title": ["吉林一号解译与多尺度岩脉标签", "Jilin-1 interpretation and multiscale dike labels"],
        "detail": [
          "依据高分辨率吉林一号影像上的色调差异、细长形态和边界，把乌增萨依、青河的伟晶岩脉初步解译成矢量。结合乌增萨依 1:1 万伟晶岩图层等地质资料整理标签，将可核实的岩脉范围栅格化为监督样本。",
          "Tone, narrow linear form and mapped boundaries on high-resolution Jilin-1 imagery guide initial digitisation of pegmatite dikes in Wuzengsayi and Qinghe. Labels are compiled with geological layers, including the 1:10,000 Wuzengsayi pegmatite layer, then rasterised for model supervision."
        ],
        "figure": [
          { "type": "image", "src": "assets/altay/multisource/wuzengsayi-visual-interpretation.webp", "title": ["乌增萨依调查区伟晶岩目视解译", "Visual interpretation of pegmatite dikes in Wuzengsayi"] },
          { "type": "image", "src": "assets/altay/multisource/qinghe-visual-interpretation.webp", "title": ["青河调查区伟晶岩目视解译", "Visual interpretation of pegmatite dikes in Qinghe"] }
        ]
      },
      {
        "title": ["空间、光谱、地形与区域背景数据", "Spatial, spectral, terrain and regional inputs"],
        "detail": [
          "数据湖的区域清单覆盖 GF-2 431 景、GF-5B 92 景。GF-2 的 4 m 影像表征线性形态、纹理和边界。GF-5 剔除坏波段后保留 280 个有效波段并提取 44 个光谱与矿物响应特征。DEM 提供高程、坡度和粗糙度，Sentinel-2 与 Landsat 8/9 提供多光谱背景，AlphaEarth 和 TESSERA 提供地表表征特征。",
          "The data-lake catalogue contains 431 GF-2 and 92 GF-5B scenes. The 4 m GF-2 imagery represents dike form, texture and boundaries. Removing bad GF-5 bands leaves 280 bands for deriving 44 spectral and mineral-response features. DEM supplies elevation, slope and roughness. Sentinel-2 and Landsat 8/9 provide multispectral context. AlphaEarth and TESSERA provide land-surface embeddings."
        ],
        "figure": { "type": "image", "src": "assets/altay/multisource/data-distribution.webp", "title": ["阿勒泰 GF-2、GF-5B 数据清单分布及标注区", "Altay GF-2 and GF-5B catalogue coverage and labelled areas"], "expanded": true }
      },
      {
        "title": ["输入配准、掩膜与分割模型", "Input alignment, masking and segmentation"],
        "detail": [
          "按重叠地面范围配对 GF-2 和 GF-5，完成地理配准与标签裁切。V3 统一栅格后用轻量 U-Net 输出岩脉概率，并屏蔽植被、水体和冰雪等干扰。V4 采用原生尺度双分支融合，数据清单记录乌增萨依与青河共 1,293 个窗口，按空间块分为 972 个训练窗口和 321 个内部验证窗口。",
          "GF-2 and GF-5 are paired by ground overlap, aligned and clipped with their labels. V3 uses a lightweight U-Net on harmonised grids and masks vegetation, water, snow and ice. V4 uses native-scale dual-branch fusion. Its Wuzengsayi and Qinghe dataset contains 1,293 windows, split by spatial block into 972 training and 321 internal validation windows."
        ],
        "figure": { "type": "image", "src": "assets/altay/multisource/encoder-decoder-diagram.webp", "title": ["岩脉分割编码器—解码器示意", "Dike segmentation encoder–decoder"] }
      },
      {
        "title": ["逐景推理与概率镶嵌", "Scene prediction and probability mosaicking"],
        "detail": [
          "保存逐景概率及已有标签的叠加快视图，便于复核岩脉线位和背景响应。V4 镶嵌汇总 14 景逐景预测，在 4 m 网格上对重叠有效范围取最大概率。",
          "Per-scene estimates and label overlays help review dike alignment and background response. The V4 mosaic uses 14 scene predictions at 4 m, taking the maximum score where valid outputs overlap."
        ]
      }
    ],
    "findings": [[
      "建立了多源遥感伟晶岩脉智能提取方法。融合 GF-2 空间纹理、GF-5 高光谱矿物诊断特征、Sentinel-2 与 Landsat 8/9 多光谱信息、DEM 地形因子，以及 AlphaEarth 和 TESSERA 地表表征，形成空间、光谱、地形和语义特征。以伟晶岩脉矢量标签训练分割模型，自动生成岩脉概率图并叠加解译标签进行核查。结果对照显示，多源融合有助于保持细长脉体的识别连续性，并减少裸岩、道路、阴影、植被和水体等背景的误提取。",
      "The multisource dike extraction method combines GF-2 spatial texture, GF-5 diagnostic mineral spectral features, Sentinel-2 and Landsat 8/9 multispectral information, DEM terrain variables, and AlphaEarth and TESSERA land-surface representations. Vector dike labels supervise the segmentation model, which generates probability maps for comparison with interpreted outlines. Visual comparisons indicate that the fusion helps trace narrow dikes more continuously and reduces false detections over bare rock, roads, shadows, vegetation and water."
    ]],
    "outputListTitle": ["岩脉提取结果", "Dike extraction results"],
    "outputs": [
      {
        "title": ["区域提取与局部对照", "Regional extraction and local comparisons"],
        "wideMedia": true,
        "media": [
          { "type": "image", "src": "assets/altay/multisource/dike-extraction-regional-overlay.webp", "title": ["区域岩脉提取叠加图", "Regional dike extraction overlay"] },
          { "type": "image", "src": "assets/altay/multisource/dike-extraction-linear-detail.webp", "title": ["局部岩脉响应与线状标注对照", "Local dike response and linear annotation"] },
          { "type": "image", "src": "assets/altay/multisource/dike-extraction-boundary-detail.webp", "title": ["局部预测区域与边界对照", "Local prediction and outline comparison"] }
        ]
      },
      {
        "title": ["V3 单景影像、标签与预测叠加", "V3 scene imagery, labels and prediction overlay"],
        "description": ["以覆盖乌增萨依一带的 GF-2 影像为例，左图是影像与岩脉标签，右图叠加模型预测。", "A GF-2 scene covering Wuzengsayi shows imagery and dike labels on the left, with model estimates overlaid on the right."],
        "wideMedia": true,
        "media": [{ "type": "image", "src": "assets/altay/multisource/wuzengsayi-v3-quicklook.webp", "title": ["乌增萨依附近 V3 逐景快视图", "V3 quicklook for a scene near Wuzengsayi"] }]
      }
    ]
  },
  "深切割地形下伟晶岩脉识别": {
    "id": "altyn-deeply-incised-dike-identification",
    preview: {
      "summary": [
        "针对西长沟深切割山地的光照差异和岩脉边界破碎，结合遥感与地形信息提取伟晶岩脉，论文报告试验总体精度 98.15%。",
        "Segment pegmatite dikes in the deeply incised terrain at Xichanggou using imagery and terrain. The published experiment reports 98.15% overall accuracy."
      ],
      "src": "assets/altyn-tagh/xichanggou-dike-segmentation.webp",
      "alt": [
        "西长沟岩脉分割与局部对照",
        "Xichanggou dike segmentation and local views"
      ]
    },
    "overview": [
      "针对阿尔金西长沟高海拔深切割地形导致的光照差异和岩脉边界破碎，开展融合地形信息的伟晶岩脉分割。",
      "Pegmatite-dike segmentation in the high-relief, deeply incised Xichanggou terrain of Altyn addresses illumination differences and fragmented dike boundaries through terrain integration."
    ],
    "methods": [
      [
        "LiDAR派生数字高程模型及地形因子",
        "LiDAR-derived digital elevation model and topographic factors"
      ],
      [
        "空间—光谱Mamba分割、野外与样品分析核查",
        "Spatial–spectral Mamba segmentation with field and sample-analysis checking"
      ]
    ],
    "progress": [
      "据《Remote Sensing》论文报告，西长沟实验的总体精度为 98.15%，平均精度为 98.30%，Kappa 为 0.9725。",
      "The Xichanggou experiment reported in Remote Sensing achieved 98.15% overall accuracy, 98.30% average accuracy and a kappa of 0.9725."
    ],
    "outputs": [
      {
        "title": [
          "融合地形信息的深切割地形伟晶岩脉空间—光谱Mamba分割",
          "Spatial–Spectral Mamba Model Integrating Topographic Information for Pegmatite Dike Segmentation in Deeply Incised Terrain"
        ],
        "description": [
          "西长沟锂矿区岩脉分割试验。",
          "Dike segmentation experiment in the Xichanggou lithium district."
        ],
        "doi": "10.3390/rs18081215",
        "wideMedia": true,
        "media": [{
          "type": "image",
          "src": "assets/altyn-tagh/xichanggou-dike-segmentation.webp",
          "title": ["西长沟岩脉分割与局部对照", "Xichanggou dike segmentation and local views"]
        }]
      }
    ]
  },
  "地形因子辅助空间–光谱分割": {
    "id": "altyn-terrain-aided-spatial-spectral-segmentation",
    preview: {
      "summary": [
        "将 LiDAR 派生的高程和地形因子引入空间–光谱 Mamba，利用地形约束改善岩脉边界及连续性。",
        "Integrate LiDAR-derived elevation and terrain factors into spatial–spectral Mamba to improve delineation of dike boundaries and continuity."
      ],
      "src": "assets/altyn-tagh/terrain-aware-mamba-architecture.webp",
      "alt": [
        "融合地形信息的空间–光谱 Mamba",
        "Terrain-aware spatial–spectral Mamba architecture"
      ]
    },
    "overview": [
      "将LiDAR派生DEM及其地形因子引入空间—光谱Mamba框架，增强深切割山地中岩脉形态与空间连续性的表达。",
      "LiDAR-derived DEM and topographic factors were introduced into a spatial–spectral Mamba framework to better represent dike morphology and spatial continuity in deeply incised mountains."
    ],
    "methods": [
      [
        "遥感光谱特征与高程、坡度等地形信息联合建模",
        "Joint modelling of remote-sensing spectral features with elevation, slope, and related terrain information"
      ],
      [
        "在二维分割框架中融入高程衍生特征与地形约束损失",
        "Incorporate elevation-derived features and a terrain-aware loss in the two-dimensional segmentation framework"
      ]
    ],
    "progress": [
      "已在西长沟开展融入地形因子的二维空间–光谱分割试验。",
      "The Xichanggou experiment incorporated terrain factors into two-dimensional spatial–spectral segmentation."
    ],
    "outputs": [
      {
        "title": [
          "融合地形信息的深切割地形伟晶岩脉空间—光谱Mamba分割",
          "Spatial–Spectral Mamba Model Integrating Topographic Information for Pegmatite Dike Segmentation in Deeply Incised Terrain"
        ],
        "doi": "10.3390/rs18081215",
        "wideMedia": true,
        "media": [{
          "type": "image",
          "src": "assets/altyn-tagh/terrain-aware-mamba-architecture.webp",
          "title": ["融合地形信息的空间–光谱 Mamba", "Terrain-aware spatial–spectral Mamba architecture"]
        }]
      }
    ]
  },
};
