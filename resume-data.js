// Bilingual text is written as [Chinese, English].
// Add project files to a project's media list. See README.md for examples.
window.RESUME = {
  // Relative positions of illustrative markers on the offline relief.
  map: {
    regions: {
      "west-kunlun": { label: ["西昆仑", "W. Kunlun"], at: [0.27692, 0.85294], labelPosition: "below" },
      "altay": { label: ["阿勒泰", "Altay"], at: [0.61923, 0.15882] },
      "altyn-tagh": { label: ["阿尔金", "Altyn Tagh"], at: [0.62692, 0.70000], labelPosition: "right" },
      "west-tianshan": { label: ["西天山", "W. Tianshan"], at: [0.39231, 0.40588] },
      "east-tianshan": { label: ["东天山", "E. Tianshan"], at: [0.84615, 0.48824] },
      "south-tianshan": { label: ["南天山", "S. Tianshan"], at: [0.60385, 0.47941], labelPosition: "below" },
      "east-kunlun": { label: ["东昆仑", "E. Kunlun"], at: [0.43462, 0.81176] },
    },
  },
  projects: [
    {
      id: "west-kunlun",
      tone: "green",
      cover: {
        type: "image",
        src: "assets/project-covers/west-kunlun-field.jpg",
        title: ["西昆仑野外工作照片", "Western Kunlun fieldwork photo"],
      },
      title: ["西昆仑伟晶岩型稀有金属研究", "Pegmatite-hosted rare metals in Western Kunlun"],
      role: ["大红柳滩及邻区 · 锂、铍、铌、钽", "Dahongliutan and neighbouring areas · Li, Be, Nb, Ta"],
      description: ["以大红柳滩及邻区为主要研究区，结合岩矿光谱、卫星遥感、地球化学和野外地质资料，开展由岩脉识别到区域成矿预测的研究。", "Research in Dahongliutan and neighbouring areas combines rock and mineral spectra, satellite imagery, geochemistry and field geology, from dike identification to regional prospectivity mapping."],
      topics: [
        ["新疆大红柳滩稀有金属锂光谱特征分析", "Spectral characteristics of lithium-bearing pegmatites in Dahongliutan, Xinjiang"],
        ["稀有金属含矿伟晶岩识别技术研究", "Identification of rare-metal-bearing pegmatites"],
        ["509 矿区伟晶岩脉智能识别与含矿性评价", "Pegmatite dike mapping and mineralisation assessment at the 509 mining area"],
        ["地球化学降尺度", "Geochemical downscaling"],
        ["地质约束成矿预测", "Geology-constrained prospectivity mapping"],
        ["地质路线解析与岩性制图", "Geological traverse parsing and lithology mapping"],
        ["薄片矿物自动分割方法", "Automated mineral segmentation in thin sections"],
      ],
      media: [],
      regionalOutputs: {
        projects: [
          {
            title: ["大红柳滩地区伟晶岩型锂矿高光谱遥感探测方法研究", "Hyperspectral exploration for pegmatite-hosted lithium in Dahongliutan"],
            detail: ["新疆矿产资源与数字地质重点实验室开放基金 · 陈利主持 · 2025.01–2026.12", "Xinjiang Key Laboratory of Mineral Resources and Digital Geology open fund · Project lead · Jan 2025–Dec 2026"],
          },
          {
            title: ["基于地质约束的稀有金属锂矿定量预测", "Geology-constrained quantitative prospectivity mapping for lithium deposits"],
            detail: ["新疆「天池英才」引进计划 · 陈利主持 · 2025.01–2026.12", "Xinjiang Tianchi Talent Programme · Project lead · Jan 2025–Dec 2026"],
          },
          {
            title: ["稀有金属锂光谱特征分析和遥感反演新方法研究", "Spectral characterisation and remote sensing estimation of lithium"],
            detail: ["2022D01E01 · 陈利参与识别模型构建", "2022D01E01 · Contributed to identification models"],
          },
          {
            title: ["丝路沿线造山带大型矿产资源系统和地质大数据工程—成矿资源智能化预测研究", "Intelligent mineral prospectivity in Silk Road orogenic belts"],
            detail: ["2021A03001-4 · 陈利参与大红柳滩遥感识别与成矿预测 · 2021.07–2023.12", "2021A03001-4 · Contributed to remote sensing and prospectivity mapping in Dahongliutan · Jul 2021–Dec 2023"],
          },
        ],
        papers: [
          ["大红柳滩含锂伟晶岩的光谱与机器学习识别", "10.3390/rs15020493"],
          ["大红柳滩岩性指示元素优选与深度学习制图", "10.1016/j.gexplo.2024.107611"],
          ["基于约束空间–光谱 Mamba 的伟晶岩型锂矿成矿预测", "10.1016/j.oregeorev.2026.107258"],
        ],
        patents: ["CN118888041B", "CN119152384B"],
        patentPublications: [
          [["一种基于光谱吸收特征参数的含矿伟晶岩遥感图像识别方法", "Remote sensing image identification of mineralised pegmatite from absorption features"], "CN116385870A"],
          [["一种基于全谱段的含矿伟晶岩地面光谱识别方法", "Full-spectrum ground spectral identification of mineralised pegmatite"], "CN116380809A"],
        ],
        copyrights: ["2023SR1357211", "2023SR1644758"],
      },
    },
    {
      id: "altay",
      regionalOutputs: {
        "projects": [
          {
            "title": [
              "中国阿尔泰稀有金属成矿预测与资源潜力研究（2024B03006-3）",
              "Rare-metal prospectivity and resource potential in the Chinese Altay (2024B03006-3)"
            ],
            "detail": [
              "自治区重点研发计划课题 · 陈利参与子课题「阿尔泰及周边地区含矿伟晶岩遥感识别技术研究」（2024B03006-3-1），开展光谱标志提取与模型训练 · 2024.12–2027.12",
              "Xinjiang Key R&D Programme · Li Chen contributed spectral feature extraction and model training to subproject 2024B03006-3-1 on remote sensing of mineralised pegmatites · Dec 2024–Dec 2027"
            ]
          }
        ],
        "other": [
          {
            "title": [
              "乌增萨依等调查区野外采样与光谱基准",
              "Field sampling and spectral ground reference in Wuzengsayi and related survey areas"
            ],
            "detail": [
              "现有进展记录 123 件岩石样品，覆盖乌增萨依、青河、库尔齐木克和柯鲁木特；样品、薄片和室内光谱构成地面参照。",
              "Existing progress records 123 rock specimens from Wuzengsayi, Qinghe, Kuerqimuke and Kelumute; specimens, thin sections and laboratory spectra form the ground reference."
            ],
            "topic": "altay-vegetation-covered-dike-identification"
          }
        ]
      },
      tone: "blue",
      sampling: window.ALTAY_SAMPLING,
      cover: {
        src: "assets/project-covers/altay-koktokay.webp",
        title: ["阿勒泰可可托海露天采场", "Open pit at Koktokay, Altay"],
      },
      title: ["阿勒泰伟晶岩型稀有金属研究", "Pegmatite-hosted rare metals in Altay"],
      role: ["富蕴县乌增萨依铍锂矿 · 植被覆盖区遥感识别", "Wuzengsayi Be–Li deposit, Fuyun · Remote sensing under vegetation cover"],
      description: ["以乌增萨依等调查区为例，整合野外采样、岩矿光谱和卫星遥感数据，开展植被干扰校正及伟晶岩脉识别。已有乌增萨依校正前后对照与阿勒泰多源岩脉概率图，可结合采样位置和解译图核查。", "Field samples, measured rock spectra and satellite data support vegetation correction and pegmatite-dike recognition in Altay. Results include a before-and-after correction comparison at Wuzengsayi and multisource dike probability maps, which can be reviewed alongside sampling locations and interpreted dikes."],
      topics: [
        ["植被覆盖下含矿伟晶岩脉识别", "Mineralised dike identification under vegetation cover"],
        ["岩矿光谱标志与矿物识别", "Spectral indicators and mineral mapping"],
        ["多数据源伟晶岩脉提取", "Multisource pegmatite dike extraction"],
      ],
      media: [],
    },
    {
      id: "altyn-tagh",
      cover: {
        src: "assets/project-covers/altyn-tagh-washixia.jpg",
        title: ["阿尔金瓦石峡 4 号线野外露头", "Outcrop along Washixia traverse 4, Altyn Tagh"],
      },
      regionalOutputs: {
        "projects": [
          {
            "title": [
              "高海拔—深切割极端环境的伟晶岩识别与含矿性评价研究（42572391）",
              "Pegmatite identification and mineralisation evaluation in high-altitude, deeply incised extreme environments (42572391)"
            ],
            "detail": [
              "国家自然科学基金面上项目 · 研究区为阿尔金塔木切 · 陈利参与多源遥感数据处理和伟晶岩识别模型构建 · 2026.01–2029.12",
              "NSFC General Programme project in Tamqie, Altyn Tagh · Li Chen contributes to multisource remote sensing and pegmatite recognition models · Jan 2026–Dec 2029"
            ]
          }
        ],
        "papers": [
          [
            "融合地形信息的深切割地形伟晶岩脉空间–光谱 Mamba 分割",
            "10.3390/rs18081215"
          ]
        ],
        "other": [
          {
            "title": [
              "瓦石峡伟晶岩脉与围岩野外采样记录",
              "Field-sampling record for pegmatite dikes and wall rocks at Washixia"
            ],
            "detail": [
              "采样图记录锂矿化与不含矿伟晶岩脉、样点位置及地质背景，供岩脉和矿物谱进一步核查。",
              "The field map records sites and geological context for lithium-mineralised and barren pegmatite dikes, supporting further checks of dikes and mineral spectra."
            ]
          }
        ]
      },
      tone: "stone",
      title: ["阿尔金伟晶岩型稀有金属研究", "Pegmatite-hosted rare metals in Altyn Tagh"],
      role: ["西长沟岩脉识别 · 瓦石峡野外采样", "Xichanggou dike mapping · Washixia field sampling"],
      description: [
        "在瓦石峡开展伟晶岩脉及围岩野外采样，记录采样位置、野外定名和露头照片。在西长沟研究深切割地形造成的光照差异与岩脉边界破碎，结合光谱与地形信息识别岩脉。",
        "Field sampling at Washixia documents pegmatite dikes and wall rock through recorded locations, field identifications and outcrop photographs. At Xichanggou, spectral and topographic information support dike mapping in deeply incised terrain with uneven illumination.",
      ],
      sampling: window.ALTYN_TAGH_SAMPLING,
      topics: [
        ["深切割地形下伟晶岩脉识别", "Pegmatite dike identification in deeply incised terrain"],
        ["地形因子辅助空间–光谱分割", "Terrain-aided spatial–spectral segmentation"],
      ],
      media: [],
    },
    {
      id: "west-tianshan",
      cover: {
        src: "assets/project-covers/west-tianshan-mineral-anomalies.webp",
        title: ["西天山矿物异常图", "Mineral anomaly map of Western Tianshan"],
        contain: true,
      },
      regionalOutputs: {
        "projects": [
          {
            "title": [
              "铁、金指针矿物光谱特征智能识别与遥感信息提取（2026ZD1013806-1）",
              "Intelligent identification of iron and gold indicator-mineral spectra and remote-sensing information extraction (2026ZD1013806-1)"
            ],
            "detail": [
              "深地国家科技重大专项课题 6 专题 1 · 陈利负责 · 2026.07–2030.06",
              "National Deep Earth Major Project, Task 6 Subtopic 1 · Led by Li Chen · Jul 2026–Jun 2030"
            ]
          }
        ],
        "other": [
          {
            "title": [
              "阶段性 EnMAP 覆盖与矿物候选异常",
              "Pilot EnMAP coverage and candidate mineral anomalies"
            ],
            "detail": [
              "12 景 EnMAP 影像去重后覆盖约 7,700 km²，9 景用于本轮异常提取，形成 6 类候选矿物图。",
              "Twelve EnMAP scenes cover about 7,700 km² after overlap is removed. Nine supported this round of mapping, producing six candidate mineral classes."
            ],
            "topic": "alteration-mapping-under-vegetation"
          },
          {
            "title": [
              "Fe₂O₃/Au 融合预测试验",
              "Pilot Fe₂O₃/Au fusion prediction"
            ],
            "detail": [
              "两幅 30 m 融合试验图在有效影像范围内覆盖约 3,409 km²，仅用于筛查相对高值区和规划后续采样；尚未以独立空间样点完成验证。",
              "The two 30 m pilot fusion maps cover about 3,409 km² of valid imagery. They are limited to screening relative highs and planning subsequent sampling; independent spatial validation is not yet complete."
            ],
            "topic": "western-tianshan-hyperspectral-geochemical-inversion"
          }
        ]
      },
      tone: "green",
      title: ["西天山铁多金属找矿专题", "Iron and polymetallic exploration in Western Tianshan"],
      cardRole: ["铜、铁、金矿", "Copper, iron and gold deposits"],
      role: ["深地国家科技重大专项 · 课题 6 专题 1 负责人", "National Deep Earth Major Project · Lead for Subtopic 1 of Task 6"],
      stage: ["阶段试验", "Pilot study"],
      description: [
        "负责「铁、金指针矿物光谱特征智能识别与遥感信息提取」专题。以吐拉苏盆地和阿吾拉勒成矿带为重点，从矿床尺度的光谱标定、矿田尺度的蚀变矿物识别推进到矿带尺度的铁、金元素预测。已初步建成参考光谱子库，完成矿物候选异常提取和融合预测试验。",
        "Lead the study on identifying spectral signatures of iron and gold indicator minerals and extracting them from remote-sensing imagery. Work in the Tulasu Basin and Awulale metallogenic belt connects deposit-scale spectral calibration, district-scale alteration mapping and belt-scale iron and gold prediction. Preliminary outputs include reference spectral libraries, candidate mineral anomalies and pilot fusion maps.",
      ],
      topics: [
        ["铁、金指针矿物光谱识别与端元库", "Iron and gold indicator spectra and endmember library"],
        ["植被覆盖区遥感蚀变信息提取", "Remote sensing of alteration under vegetation cover"],
        ["遥感与地球化学融合反演", "Elemental estimation from remote sensing and geochemistry"],
      ],
      media: [
        { type: "image", src: "assets/west-tianshan/enmap-coverage.png", title: ["西天山 EnMAP 影像覆盖", "EnMAP coverage in Western Tianshan"] },
        { type: "image", src: "assets/west-tianshan/enmap-mineral-candidates.png", title: ["西天山部分地区指针矿物候选异常", "Candidate indicator mineral anomalies in part of Western Tianshan"] },
      ],
    },
    {
      id: "east-tianshan",
      cover: {
        src: "assets/project-covers/east-tianshan-hulu.webp",
        title: ["东天山葫芦铜镍矿野外照片", "Field photograph at the Hulu copper–nickel deposit, Eastern Tianshan"],
      },
      regionalOutputs: {
        "projects": [
          {
            "title": [
              "地质资料智能化建设关键技术研究（子课题：成矿潜力智能评价，2024B03008-2-2）",
              "Key technologies for intelligent geological-data construction (subproject: intelligent mineral prospectivity evaluation, 2024B03008-2-2)"
            ],
            "detail": [
              "自治区重点研发计划在研子课题 · 陈利负责东天山铜镍异常提取、岩性识别及红岭铜元素反演 · 2024.12–2027.12",
              "Xinjiang Key R&D subproject · Led by Li Chen · Cu–Ni anomalies, lithological mapping and copper estimation at Hongling · Dec 2024–Dec 2027"
            ]
          },
          {
            "title": [
              "丝路沿线造山带大型矿产资源系统和地质大数据工程—成矿资源智能化预测研究（2021A03001-4）",
              "Large mineral-resource systems and geological big-data engineering along the Silk Road orogenic belts — intelligent mineral prospectivity prediction (2021A03001-4)"
            ],
            "detail": [
              "自治区科技计划课题 · 陈利参与东天山等成矿带遥感蚀变、地球化学异常和靶区优选 · 2021.07–2023.12",
              "Regional science and technology project · Li Chen contributed alteration mapping, geochemical anomaly analysis and target selection · Jul 2021–Dec 2023"
            ]
          }
        ],
        "papers": [
          [
            "东天山铜矿化异常的可解释性赋权与相位约束自编码提取",
            "东天山铜矿化异常的可解释性赋权与相位约束自编码提取"
          ],
          [
            "东天山铜矿高光谱丰度估计与可解释 CNN–SGCN",
            "10.1016/j.asr.2026.07.085"
          ]
        ],
        "other": [
          {
            "title": [
              "红岭铜元素两阶段降尺度汇报",
              "Presentation of two-stage copper downscaling at Hongling"
            ],
            "detail": [
              "陈利于 2026-04-26 在第十届中国人工智能与大数据地球科学学术研讨会上汇报了 ZY1-02D 高光谱与多尺度地球化学融合的红岭铜元素两阶段流程和重建图件。",
              "On 26 Apr 2026, Li Chen presented the two-stage Hongling copper workflow and reconstruction figures integrating ZY1-02D hyperspectral imagery and multiscale geochemistry at the 10th Chinese Symposium on Artificial Intelligence and Big Data in Geoscience."
            ],
            "topic": "elemental-downscaling"
          },
          {
            "title": [
              "红岭 480 m 重建与 120 m 局部推断",
              "Hongling 480 m reconstruction and 120 m local inference"
            ],
            "detail": [
              "480 m 重建与 1:5 万化探 IDW 参考格网逐像元对照的 Pearson r 为 0.995、R² 为 0.987、RMSE 为 1.19；该指标只衡量 480 m 背景一致性，120 m 结果仍待独立实测验证。",
              "Pixelwise comparison of the 480 m reconstruction with the 1:50,000-geochemistry IDW reference reports Pearson r = 0.995, R² = 0.987 and RMSE = 1.19. These values assess 480 m background agreement only; the 120 m result still needs independent measurements."
            ],
            "topic": "elemental-downscaling"
          },
          {
            "title": [
              "跨矿区铜矿化地表足迹试验材料",
              "Cross-area copper-mineralisation footprint study materials"
            ],
            "detail": [
              "形成共址样本、有向迁移矩阵、少样本试验记录及两个推演区的连续模型得分图。",
              "Produced co-located samples, directional transfer matrices, few-shot results and continuous model-score maps in two inference areas."
            ],
            "topic": "cross-area-orebody-identification"
          }
        ]
      },
      tone: "copper",
      title: ["东天山铜矿研究", "Copper deposits in Eastern Tianshan"],
      role: ["东天山铜镍成矿带 · 路北—黄山示范区", "Eastern Tianshan Cu–Ni belt · Lubei–Huangshan demonstration area"],
      description: [
        "自治区科技计划课题选取路北—黄山作为东天山岩浆型铜镍矿示范区。东天山的研究包括路北—云海高光谱铜丰度反演、红岭铜元素降尺度，以及区域水系沉积物中的铜矿化指示元素筛选。",
        "The regional science and technology project selected Lubei–Huangshan as its Eastern Tianshan demonstration area for magmatic Cu–Ni deposits. Work in Eastern Tianshan includes hyperspectral copper abundance estimation around Lubei–Yunhai, copper downscaling at Hongling and selection of copper mineralisation indicators from regional stream-sediment geochemistry.",
      ],
      topics: [
        ["铜元素丰度反演", "Copper abundance estimation"],
        ["铜元素异常提取", "Copper anomaly extraction"],
        ["跨区域矿体识别", "Cross-area orebody identification"],
        ["元素降尺度", "Elemental downscaling"],
      ],
      media: [
        {
          type: "image",
          src: "assets/annual-2025/east-tianshan-copper-map.webp",
          title: ["路北—云海铜丰度分布", "Mapped copper abundance around Lubei–Yunhai"],
        },
        {
          type: "image",
          src: "assets/geochemical-downscaling/cu-120m-downscaled-reconstruction.webp",
          title: ["红岭铜元素 120 m 局部推断", "Local 120 m copper inference at Hongling"],
        },
      ],
    },
    {
      id: "south-tianshan",
      tone: "gold",
      cover: {
        src: "assets/project-covers/south-tianshan-zy.webp",
        title: ["南天山资源系列卫星遥感影像", "ZY satellite imagery of Southern Tianshan"],
        contain: true,
      },
      regionalOutputs: {
        projects: [{
          title: ["南天山金铜多金属知识图谱和找矿模型研究", "Gold–copper polymetallic knowledge graph and prospectivity models in Southern Tianshan"],
          detail: ["自治区重点研发计划课题 2024B03010-2 · 陈利参与地质资料实体识别和包尔图岩芯高光谱处理 · 2024.12–2027.12", "Xinjiang Key R&D Programme, 2024B03010-2 · Li Chen contributed geological-record entity recognition and Baoertu core hyperspectral processing · Dec 2024–Dec 2027"],
        }],
        other: [
          {
            title: ["萨瓦亚尔顿—阿万达蚀变矿物候选图层", "Alteration mineral layers for Sawayaerdun–Awanda"],
            detail: ["包含矿物候选、吸收深度、拟合残差及多景复核图层，结合已知铁、金矿点安排核查。", "Includes candidate minerals, absorption depth, fit residuals and repeat-scene comparisons for review alongside known iron and gold occurrences."],
            topic: "iron-gold-indicator-mineral-identification",
          },
          {
            title: ["高光谱岩心实时 AR 矿物分析系统 V1.0（H-CoreAR）", "H-CoreAR V1.0 for hyperspectral drill-core mineral analysis"],
            detail: ["已形成可运行原型并提交软著登记申请，支持解混、矿物填图和实物岩心叠加查看。", "Runnable prototype with a software copyright application submitted. Supports unmixing, mineral mapping and overlays on physical cores."],
            topic: "baoertu-copper-drill-core-spectroscopy",
          },
        ],
      },
      title: ["南天山铁金矿研究", "Iron and gold deposits in Southern Tianshan"],
      role: ["指针矿物光谱 · 另列南天山铜矿岩芯案例", "Indicator mineral spectroscopy · With a separate copper core case study"],
      description: ["围绕铁、金相关指针矿物的光谱表征与遥感蚀变信息提取开展工作。包尔图铜矿岩芯研究作为南天山独立矿种案例展示。", "Research focuses on iron and gold indicator mineral spectra and alteration mapping. Baoertu copper drill-core spectroscopy is presented as a separate Southern Tianshan case study."],
      topics: [
        ["铁、金相关指针矿物识别", "Iron and gold indicator mineral identification"],
        ["地面光谱端元库与蚀变矿物提取", "Ground spectral endmember library and alteration mapping"],
        ["多源信息融合与元素反演", "Multi-source integration and elemental estimation"],
        ["岩心矿物识别", "Drill-core mineral identification"],
      ],
      media: [],
    },
    {
      id: "east-kunlun",
      tone: "slate",
      regionalOutputs: {
        other: [
          {
            title: ["东昆仑锑矿多源信息提取项目总报告", "Technical project report on multisource antimony exploration in Eastern Kunlun"],
            detail: ["2026 年 7 月报告汇总 37 景高光谱影像处理、8 类蚀变矿物制图、15 种元素反演与异常提取。", "The July 2026 report documents processing of 37 hyperspectral scenes, mapping of eight alteration minerals and estimation and anomaly extraction for 15 elements."],
          },
          {
            title: ["区域找矿靶区与硝尔库勒矿体对照", "Regional candidate targets and the Xiaoerkule orebody comparison"],
            detail: ["综合区域元素异常、矿物组合与矿体响应划定待核查范围，保留 L1 样本驱动预测与已知 L14 的对照。", "Regional anomalies, mineral assemblages and model response define areas for field checks. The local comparison shows predictions from L1 samples alongside L14."],
            topic: "eastern-kunlun-orebody-target-prediction",
          },
          {
            title: ["东昆仑西段区域岩性组合和单岩性候选图层", "Regional lithological assemblages and constituent candidates in western Eastern Kunlun"],
            detail: ["形成岩性组合分类、类间竞争和单岩性候选图层，可回查局部地质图对照。", "Includes assemblage classes, competing classes and constituent candidates, with comparisons against local geological maps."],
            topic: "eastern-kunlun-multiscale-lithology-mapping",
          },
        ],
      },
      title: ["东昆仑锑矿研究", "Antimony deposits in Eastern Kunlun"],
      role: ["东昆仑西段金锑成矿带 · 多源遥感找矿", "Western Eastern Kunlun gold–antimony belt · Multisource mineral exploration"],
      description: ["以卧龙岗—黄羊岭锑成矿带及硝尔库勒等典型矿区为对象，整合资源一号高光谱影像、1:5 万和 1:20 万化探、已知矿体及地质资料，开展蚀变制图、元素反演、找矿靶区优选与多尺度岩性识别。", "Research in the Wolonggang–Huangyangling antimony belt and districts such as Xiaoerkule integrates ZY-1 hyperspectral imagery, 1:50,000 and 1:200,000 geochemistry, known orebodies and geological maps for alteration mapping, elemental estimation, target prioritisation and lithological mapping."],
      topics: [
        ["区域尺度蚀变矿物识别", "Regional-scale alteration mineral mapping"],
        ["多元素丰度反演", "Multi-element abundance estimation"],
        ["矿体识别与找矿靶区预测", "Orebody identification and target prediction"],
        ["多尺度岩性识别与制图", "Multiscale lithology identification and mapping"],
      ],
      media: [
        { type: "image", src: "assets/east-kunlun/study-area.webp", title: ["东昆仑西段研究区位置", "Study area in western Eastern Kunlun"] },
        { type: "image", src: "assets/east-kunlun/technical-workflow.webp", title: ["东昆仑锑矿多源信息提取技术路线", "Multisource workflow for antimony exploration in Eastern Kunlun"] },
      ],
    },
  ],
  researchHighlights: [
    {
      title: ["岩芯光谱分析", "Drill Core Spectral Analysis"],
      description: [
        "利用包尔图铜矿岩芯影像开展光谱解混与矿物识别。H-CoreAR 原型支持矿物图叠加及点位光谱核查。",
        "Uses Baoertu copper drill-core imagery for spectral unmixing and mineral identification. The H-CoreAR prototype supports mineral overlays and point-spectrum inspection.",
      ],
      image: "assets/annual-2025/core-ar-overlay.png",
      alt: ["H-CoreAR 矿物图叠加演示", "H-CoreAR demonstration with a mineral map overlaid on drill core"],
      route: "topic/south-tianshan/baoertu-copper-drill-core-spectroscopy",
    },
    {
      title: ["高光谱矿产勘查", "Hyperspectral Mineral Exploration"],
      description: [
        "结合岩矿诊断光谱、GF-5 高光谱影像与机器学习，在大红柳滩识别含锂伟晶岩。",
        "Combines diagnostic rock spectra, GF-5 hyperspectral imagery, and machine learning to identify lithium-bearing pegmatites at Dahongliutan.",
      ],
      image: "assets/pegmatite-identification/rf-three-mines-classification.webp",
      alt: ["大红柳滩含矿伟晶岩分类对比图", "Pegmatite classification comparisons for the Dahongliutan study"],
      route: "topic/west-kunlun/west-kunlun-mineralised-pegmatite-identification",
    },
    {
      title: ["地质知识约束 AI", "Geological Knowledge-Guided AI"],
      description: [
        "将短波红外矿物光谱特征与地质先验引入空间—光谱 Mamba，评估伟晶岩型锂矿成矿潜力。",
        "Uses shortwave-infrared mineral signatures and geological priors in a spatial–spectral Mamba model to assess pegmatite-hosted lithium prospectivity.",
      ],
      image: "assets/geology-constrained-prospectivity/result-prospectivity-before-after.jpg",
      alt: ["地质约束前后成矿远景预测对比", "Lithium prospectivity maps with and without geological constraints"],
      route: "topic/west-kunlun/west-kunlun-geology-constrained-prospectivity",
    },
    {
      title: ["无人机高光谱与地形辅助制图", "UAV Terrain-Aware Hyperspectral Mapping"],
      description: [
        "无人机高光谱研究关注山地光照校正。图示西长沟案例使用 WorldView-3 多光谱影像和 LiDAR 派生地形数据识别伟晶岩脉。",
        "UAV hyperspectral research addresses terrain illumination effects. The Xichanggou case shown here delineates pegmatite dikes using WorldView-3 multispectral imagery and LiDAR-derived terrain.",
      ],
      image: "assets/altyn-tagh/xichanggou-dike-segmentation.webp",
      alt: ["西长沟岩脉分割结果与局部对照", "Xichanggou dike segmentation results and local comparisons"],
      route: "topic/altyn-tagh/altyn-terrain-aided-spatial-spectral-segmentation",
    },
    {
      title: ["高光谱与地球化学融合", "Hyperspectral–Geochemical Fusion"],
      description: [
        "结合 PRISMA 影像与地球化学样点，利用双支 CNN–SGCN 估计东天山铜含量，并解释关键波段。",
        "Fuses PRISMA imagery and geochemical samples in a dual-branch CNN–SGCN model to estimate copper abundance and interpret informative spectral bands in East Tianshan.",
      ],
      image: "assets/annual-2025/east-tianshan-copper-map.webp",
      alt: ["东天山铜丰度反演结果", "Copper abundance estimation in East Tianshan"],
      route: "topic/east-tianshan/copper-abundance-estimation",
    },
  ],
  methods: [
    { title: ["野外与多源数据", "Field and multi-source data"], detail: ["整理野外路线、岩矿光谱、卫星影像、地球化学与航磁资料，统一坐标与数据质量要求。", "Compile field traverses, rock and mineral spectra, satellite imagery, geochemistry and aeromagnetic data. Harmonise coordinates and quality checks."] },
    { title: ["光谱与地质特征", "Spectral and geological features"], detail: ["从吸收特征、地质背景和地球化学异常中提取与矿物、岩性和元素相关的信息。", "Extract mineral, lithological and elemental information from spectral absorption, geology and geochemical anomalies."] },
    { title: ["识别与预测模型", "Identification and prediction"], detail: ["根据任务选择机器学习或深度学习模型，开展岩性识别、元素丰度反演与矿产潜力预测。", "Select machine-learning or deep-learning models for lithology identification, elemental abundance estimation and mineral prospectivity mapping."] },
    { title: ["制图与验证", "Mapping and validation"], detail: ["编制矿物分布图、异常图和找矿靶区图，结合已有矿点和野外记录复核结果。", "Produce mineral, anomaly and target maps and check results against known occurrences and field records."] },
  ],
  software: [
    {
      shortName: "H-CoreAR",
      title: ["高光谱岩心实时 AR 矿物分析系统 V1.0", "Real-time AR mineral analysis for hyperspectral drill cores V1.0"],
      description: [
        "对岩心高光谱影像进行光谱解混和标准谱库匹配，生成目标矿物分布图。通过增强现实（AR）将结果叠加到实物岩心的相机画面，便于现场核对矿物种类与分布。",
        "A drill-core research prototype for spectral unmixing, reference-library matching, and mineral mapping. Overlays mineral maps on a live camera view for visual cross-checks and point-spectrum inspection.",
      ],
      role: ["负责系统设计与代码编写", "System design and implementation"],
    },
    {
      shortName: "GeoFractal Pro",
      title: ["局部相位差约束多元素地球化学异常识别系统 V1.0", "Local phase-constrained multi-element geochemical anomaly detection V1.0"],
      description: [
        "导入多元素化探栅格，利用局部相位差约束的卷积自编码器提取异常，并支持浓度–面积、谱–面积等分形分析。异常分级图和统计结果可用于圈定找矿远景区。",
        "Extracts anomalies from multi-element geochemical grids with a convolutional autoencoder constrained by local phase differences. Concentration–area and spectrum–area fractal analysis support anomaly grading and delineation of prospective areas.",
      ],
      role: ["负责系统总体架构", "System architecture"],
    },
    {
      title: ["矿物光谱专家规则识别与制图软件 V1.0", "Rule-based mineral spectral identification and mapping V1.0"],
      description: [
        "利用参考光谱库和 Tetracorder 专家规则，从航空或卫星高光谱影像识别矿物并生成分布图。可查看单像元光谱及诊断波段，用于核查识别结果和解译蚀变信息。",
        "Uses reference spectra and Tetracorder expert rules to identify and map minerals from airborne or satellite hyperspectral imagery. Pixel-level spectra and diagnostic bands support verification and interpretation of mineral alteration.",
      ],
      role: ["负责系统设计与代码编写", "System design and implementation"],
    },
    {
      title: ["研究区区位图自动制图系统 V1.0", "Automated study-area map generation V1.0"],
      description: [
        "按行政区或自定义边界获取影像和地形底图，叠加道路、矿点与断裂，生成全国、省域和研究区三级区位图。支持导出高清图片和可编辑的 ArcGIS Pro 工程，用于勘查报告和论文配图。",
        "Combines imagery and terrain with roads, mineral occurrences and faults to produce national, provincial and study-area locator panels. Exports high-resolution images and an editable ArcGIS Pro project for exploration reports and papers.",
      ],
      role: ["负责系统设计与代码编写", "System design and implementation"],
    },
    {
      title: ["遥感影像检索与批量分析系统 V1.0", "Remote sensing image search and batch analysis V1.0"],
      description: [
        "按研究区检索和下载多源遥感影像，批量计算光谱指数，并利用已知矿体样本生成矿体概率图。支持通过 Google Earth Engine 开展云端处理，用于提取蚀变信息和筛选找矿靶区。",
        "Finds and downloads multisource imagery for a study area, computes spectral indices in batches and uses known orebodies to generate probability maps. Supports Google Earth Engine workflows for alteration mapping and exploration target screening.",
      ],
      role: ["负责系统详细设计", "Detailed system design"],
    },
    {
      title: ["MapGIS 地质矢量数据转换系统 V1.0", "MapGIS geological vector conversion V1.0"],
      description: [
        "批量读取 MapGIS 6.7 点、线、区文件，支持坐标转换、图层预览和属性核查，并导出 Shapefile 或 GeoPackage，便于在 ArcGIS、QGIS 中复用历史地质图件。",
        "Batch-converts MapGIS 6.7 points, lines and polygons, with coordinate transformation, layer previews and attribute checks. Exports Shapefile or GeoPackage so legacy geological maps can be reused in ArcGIS or QGIS.",
      ],
      role: ["负责系统设计与代码编写", "System design and implementation"],
    },
    {
      title: ["岩矿地面光谱处理和信息识别系统 V1.0", "Ground spectral processing and identification for rocks and minerals V1.0"],
      registration: "2023SR1357211",
      description: [
        "对实测岩矿反射光谱进行预处理，提取吸收特征、筛选判别波段，并训练样品分类模型。可同时查看处理后的曲线、特征散点及分类评价。",
        "Process measured rock and mineral reflectance spectra, extract absorption features, select informative wavelengths and train sample classifiers. Review processed curves, feature plots and classification results in the same workflow.",
      ],
    },
    {
      title: ["遥感岩矿信息智能化识别与元素丰度反演系统 V1.0", "Remote sensing identification of rocks and minerals and elemental abundance estimation V1.0"],
      registration: "2023SR1644758",
      description: [
        "处理遥感影像和地球化学样点，开展岩性识别和元素丰度估计。支持比较影像融合、光谱特征与模型，用于生成分类栅格和元素反演图。",
        "Use remote sensing imagery and geochemical samples for lithology identification and elemental abundance estimation. Compare image fusion, spectral features and models to produce classification and abundance rasters.",
      ],
    },
  ],
  patents: [
    [["一种基于地化数据和深度学习算法的伟晶岩识别方法", "Pegmatite identification using geochemical data and deep learning"], "CN117437548B", "2026-10-30"],
    [["基于遥感地球化学融合数据的含矿伟晶岩识别方法及系统", "Mineralised pegmatite identification using fused remote sensing and geochemical data"], "CN118888041B", "2026-09-11"],
    [["基于光谱指数和双支神经网络的多源遥感锂辉石识别方法", "Spodumene identification with spectral indices and a dual-branch network"], "CN119152384B", "2026-07-03"],
    [["自适应选择最优成矿预测要素的方法、终端及存储介质", "Adaptive selection of optimal predictors for mineral prospectivity"], "CN112818603B", "2023-11-24"],
  ],
  copyrights: [
    [["战略性矿产资源知识挖掘与找矿模型智能建立系统 V1.0", "Knowledge mining and prospectivity model development for strategic minerals V1.0"], "2026SR0454753", "2026-03-28"],
    [["文本信息抽取与知识图谱可视化系统 V1.0", "Text extraction and knowledge graph visualisation V1.0"], "2026SR0065885", "2026-01-12"],
    [["遥感岩矿信息智能化识别与元素丰度反演系统 V1.0", "Remote sensing identification of rocks and minerals and elemental abundance estimation V1.0"], "2023SR1644758", "2023-12-14", {
      completed: "2023-10-12",
      certificate: ["软著登字第12231931号", "Certificate No. 12231931"],
      holder: ["中国科学院新疆生态与地理研究所", "Xinjiang Institute of Ecology and Geography, Chinese Academy of Sciences"],
      developers: ["张楠楠、陈利、张浩、廖世斌、梁玉霞", "Nannan Zhang, Li Chen, Hao Zhang, Shibin Liao and Yuxia Liang"],
    }],
    [["岩矿地面光谱处理和信息识别系统 V1.0", "Ground spectral processing and identification for rocks and minerals V1.0"], "2023SR1357211", "2023-11-02", {
      completed: "2023-07-31",
      certificate: ["软著登字第11944384号", "Certificate No. 11944384"],
      holder: ["中国科学院新疆生态与地理研究所", "Xinjiang Institute of Ecology and Geography, Chinese Academy of Sciences"],
      developers: ["张楠楠、陈利、张浩、廖世斌、程宛文、梁玉霞", "Nannan Zhang, Li Chen, Hao Zhang, Shibin Liao, Wanwen Cheng and Yuxia Liang"],
    }],
  ],
  experience: [
    [["2024.07 起", "Jul 2024–present"], ["中国科学院新疆生态与地理研究所", "Xinjiang Institute of Ecology and Geography, Chinese Academy of Sciences"], ["助理研究员、博士后 · 高光谱遥感地质与地学人工智能", "Assistant Researcher and Postdoctoral Researcher · Hyperspectral remote sensing and geospatial AI"]],
    [["2018.09—2024.06", "Sep 2018–Jun 2024"], ["中国科学院新疆生态与地理研究所", "Xinjiang Institute of Ecology and Geography, Chinese Academy of Sciences"], ["工学博士 · 地球探测与信息技术", "PhD in Engineering · Earth Exploration and Information Technology"]],
    [["2014.09—2018.07", "Sep 2014–Jul 2018"], ["长安大学", "Chang’an University"], ["理学学士 · 地质学", "BSc · Geology"]],
  ],
};
