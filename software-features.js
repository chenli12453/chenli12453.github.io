/*
 * Bilingual feature details and guides for the software portfolio.
 * This file intentionally owns its detail map so resume-data.js can remain
 * stable while other resume sections are edited in parallel.
 *
 * Integration:
 *   card.append(renderSoftwareFeatures(software, { language }));
 */
(function attachSoftwareFeatures(global) {
  "use strict";

  const SOFTWARE_FEATURE_DETAILS = Object.freeze({
    "高光谱岩心实时 AR 矿物分析系统 V1.0": Object.freeze({
      id: "core-ar-mineral",
      guide: {
        overview: [
          "把扫描岩心上的矿物识别结果带回实物核查。系统从高光谱反射率影像提取端元、匹配标准谱并生成目标矿物图，再用相机画面上的 AR 叠加定位候选矿物，现场点击即可查看对应位置的光谱。",
          "Identify candidate minerals in scanned drill cores and inspect them against the physical specimen. The software extracts endmembers, matches reference spectra and maps a target mineral. An AR overlay positions the map on the live camera view and lets the user inspect spectra at selected points.",
        ],
        preparation: [
          "准备岩心反射率影像和波长文件（如 ENVI .dat 与同名 .hdr）、USGS v7 标准光谱库。现场叠加需要能拍到岩心全貌的相机。",
          "Prepare the core reflectance imagery and wavelength metadata, such as an ENVI .dat and its matching .hdr, and the USGS v7 library. AR review requires a camera view of the core.",
        ],
        steps: [
          [["读取影像和波长", "Load imagery and wavelengths"], ["导入岩心影像，确认波段数量和波长范围。头文件未自动读入时，可另行选择 .hdr 或波长 CSV。", "Import the core image and check the band count and wavelength range. Select a .hdr or wavelength CSV if metadata are not loaded automatically."]],
          [["提取并识别代表光谱", "Extract and identify representative spectra"], ["在解混模块设置端元数和算法，如用 ATGP 提取端元。匹配 USGS 标准谱并比较候选矿物与得分。", "Specify the number of endmembers and an unmixing algorithm such as ATGP. Match the results to USGS reference spectra and inspect the mineral candidates and scores."]],
          [["生成并检查目标矿物图", "Generate and review the target-mineral map"], ["选定目标谱，以 SAM 等方法计算全图的匹配分数。改变阈值，查看二值掩膜与分数分布的变化。", "Select a target spectrum and calculate image-wide match scores with a method such as SAM. Adjust the threshold and inspect how the binary mask changes against the score distribution."]],
          [["在实物岩心上复核", "Review on the physical core"], ["载入矿物掩膜，用源图和相机画面的四个对应点对齐画面。叠加后点击岩心位置，对照原始曲线、连续统去除曲线和参考谱。", "Load the mineral mask and align the source map with the camera using four corresponding points. Click a location on the overlay to compare original, continuum-removed and reference spectra."]],
        ],
        outputs: [
          [["端元光谱 CSV", "Endmember spectra CSV"], ["保存提取的代表光谱，供参考库对照或下一步填图复用。", "Save representative spectra for library comparison or reuse in mapping."]],
          [["检测分数图、矿物掩膜与阈值图", "Detection scores, mineral masks and threshold plots"], ["分数图保留匹配强弱，二值掩膜可在 AR 模块叠加到岩心画面。", "The score map retains the strength of spectral matches. The binary mask can be overlaid on the live core view."]],
        ],
      },
      features: Object.freeze([
        {
          label: ["岩心光谱解混", "Drill-core spectral unmixing"],
          figure: "assets/software/core-ar-unmixing.png",
          detail: [
            "载入岩心反射率影像及波长信息，选择经典几何或 HySUPP 解混方法，提取代表性端元光谱并在界面中查看曲线。",
            "Load drill-core reflectance imagery and wavelengths, choose a geometric or HySUPP unmixing method, and inspect extracted endmember spectra in the interface.",
          ],
        },
        {
          label: ["标准谱匹配", "Reference-library matching"],
          figure: "assets/software/core-ar-library-match.png",
          detail: [
            "载入 USGS v7 标准谱库，可启用连续统去除；输出候选矿物、最佳匹配项与匹配分数，并可导出端元 CSV。",
            "Load the USGS v7 library and optionally use continuum removal; review candidate minerals, the top match and its score, then export endmembers to CSV.",
          ],
        },
        {
          label: ["目标矿物制图", "Target-mineral mapping"],
          figure: "assets/software/core-ar-mineral-mapping.png",
          detail: [
            "以解混端元、USGS 标准谱或自备 CSV 为目标，支持 SAM、ACE、CEM、SID 与 Matched Filter；可调阈值并导出检测分数图、二值掩膜与阈值图。",
            "Use an extracted endmember, USGS reference, or CSV target with SAM, ACE, CEM, SID, or Matched Filter; adjust thresholds and export score maps, binary masks, and threshold plots.",
          ],
        },
        {
          label: ["AR 叠加与光谱回查", "AR overlay and spectral check"],
          figure: "assets/software/core-ar-spectral-overlay.png",
          detail: [
            "通过源图与相机画面的四角对应锁定叠加；点击岩心位置即可查看该点光谱，并可与参考谱或连续统去除曲线对比。",
            "Lock an overlay from four corresponding points in the source map and camera view; click a core location to inspect its spectrum against a reference or continuum-removed curve.",
          ],
        },
      ]),
    }),
    "局部相位差约束多元素地球化学异常识别系统 V1.0": Object.freeze({
      id: "phase-constrained-anomaly",
      guide: {
        overview: [
          "面向高背景或多元素异常叠加的化探数据，在同一界面重构区域背景、筛查联合异常并调整分级阈值。可同时查看原始浓度、相位信息和模型结果，便于回查异常的来源。",
          "Reconstruct geochemical backgrounds, screen joint anomalies and adjust classification thresholds in one interface. Original concentrations, phase information and model results can be compared as layers to review where anomalies arise.",
        ],
        preparation: [
          "准备研究区的单元素或多元素 GeoTIFF。联合分析时先确认各图层的空间范围、分辨率与像元对应关系。",
          "Prepare single- or multi-element GeoTIFFs. Before joint analysis, verify that the layers share the intended extent, resolution and pixel alignment.",
        ],
        steps: [
          [["导入并选择元素图层", "Import and select element layers"], ["在图层列表预览原始栅格，选择参与联合异常识别的元素。", "Preview the source rasters and choose the elements for joint anomaly detection."]],
          [["重构背景并查看异常得分", "Reconstruct the background and inspect anomaly scores"], ["运行局部相位差约束自编码器，切换查看重构背景、综合异常和单元素异常。", "Run the local phase-constrained autoencoder and compare the reconstructed background, joint anomaly scores and individual element layers."]],
          [["交互划分异常等级", "Set anomaly classes interactively"], ["按分析目的选择浓度–面积、谱–面积等方法，在拟合曲线上调整分段阈值并核对分级图层。", "Choose a method such as concentration–area or spectrum–area, adjust breakpoints on the fitted curve and review the resulting classes."]],
          [["导出图层和统计记录", "Export layers and analysis records"], ["确认当前图层和分级阈值后导出 GeoTIFF，并保存对应的拟合曲线或统计表。", "Confirm the active layer and classification thresholds, then export the GeoTIFF and its associated curve or statistics."]],
        ],
        outputs: [
          [["异常与背景栅格", "Anomaly and background rasters"], ["可交付综合异常得分、单元素得分、重构背景或分形分级结果。", "Deliver joint and element-level anomaly scores, reconstructed backgrounds or fractal classifications."]],
          [["分析与统计 CSV", "Analysis and statistics CSV"], ["保存训练记录、分级曲线或相关统计，便于复核和比较不同参数。", "Save training records, classification curves or related statistics for review and parameter comparison."]],
        ],
        media: [{ type: "image", src: "assets/software/phase-constrained-anomaly-score.png", title: ["Co、Cr、Cu 栅格联合异常得分", "Joint anomaly scores for Co, Cr and Cu rasters"] }],
      },
      features: Object.freeze([
        {
          label: ["多元素栅格导入", "Multi-element raster input"],
          figure: "assets/software/phase-constrained-raster-input.png",
          detail: [
            "可同时导入多个 GeoTIFF 地球化学栅格，在图层区勾选参与联合识别的元素，并预览原始栅格。",
            "Import multiple GeoTIFF geochemical rasters, select the elements used for joint identification, and preview the original layers.",
          ],
        },
        {
          label: ["联合异常识别", "Joint anomaly identification"],
          figure: "assets/software/phase-constrained-anomaly-score.png",
          detail: [
            "运行局部相位约束卷积自编码器，生成多元素综合异常得分、各波段异常得分、局部相位和重建背景图层。",
            "Run a local-phase-constrained convolutional autoencoder to generate joint anomaly scores, band-level scores, local-phase layers, and reconstructed backgrounds.",
          ],
        },
        {
          label: ["分形阈值分析", "Fractal threshold analysis"],
          figure: "assets/software/phase-constrained-fractal-thresholds.png",
          detail: [
            "提供浓度–面积、谱–面积、局部奇异性和多重分形分析；可拖动分段阈值，实时更新拟合线、R² 与分级或分量栅格。",
            "Provide concentration–area, spectrum–area, local singularity, and multifractal analyses; move segment thresholds to update fits, R² values, and classified or component rasters.",
          ],
        },
        {
          label: ["图层与表格导出", "Layer and table export"],
          figure: "assets/software/phase-constrained-statistics.png",
          detail: [
            "可切换显示原始数据与分析结果，导出当前图层为 GeoTIFF，并将训练记录、曲线或统计表导出为 CSV。",
            "Switch between original and analytical layers, export the active layer as GeoTIFF, and export training records, curves, or statistics as CSV.",
          ],
        },
      ]),
    }),
    "矿物光谱专家规则识别与制图软件 V1.0": Object.freeze({
      id: "spectral-expert-rules",
      guide: {
        overview: [
          "把矿物参考谱、传感器波段和诊断吸收规则放在同一制图流程。软件从影像筛选候选矿物，保留规则得分及诊断特征，解译时可以回到像元光谱核查判别依据。",
          "Bring mineral reference spectra, sensor bands and diagnostic absorption rules into one mapping workflow. The software identifies mineral candidates and retains rule scores and diagnostic features so users can trace classifications back to pixel spectra.",
        ],
        preparation: [
          "准备已处理的高光谱反射率影像、中心波长和有效波段信息，以及可用的 USGS v7 参考谱或 Tetracorder 规则包。",
          "Prepare processed hyperspectral reflectance, centre wavelengths and valid-band metadata, together with an available USGS v7 reference library or Tetracorder rule package.",
        ],
        steps: [
          [["设定影像与传感器", "Set up imagery and sensor metadata"], ["导入 GeoTIFF 或 ENVI 影像，核对中心波长、FWHM、坏波段和反射率缩放设置。", "Import a GeoTIFF or ENVI image and verify centre wavelengths, FWHM, bad bands and reflectance scaling."]],
          [["建立参考谱并核对适用规则", "Build reference spectra and review applicable rules"], ["将参考谱匹配到影像波段，按材料 ID 或矿物名查看诊断吸收区间，检查规则所需波段是否有效。", "Match references to image bands and browse diagnostic windows by material ID or mineral name. Check that each rule has the valid bands it requires."]],
          [["制图并复核候选类别", "Map and review mineral candidates"], ["运行规则识别，查看候选矿物及歧义层。抽查像元曲线、诊断吸收和规则得分，核对分类依据。", "Run rule-based identification and examine mineral candidates and ambiguity layers. Spot-check pixel curves, diagnostic absorptions and rule scores."]],
        ],
        outputs: [
          [["矿物类别图与诊断图层", "Mineral classes and diagnostic layers"], ["保留主导矿物 ENVI 分类栅格、规则评分和歧义记录，便于在 GIS 中继续解译。", "Retain the dominant-mineral ENVI raster, rule scores and ambiguity records for further GIS interpretation."]],
          [["类别图例与运行清单", "Class legend and run manifest"], ["用类别编码表查阅矿物名称，用运行清单回查输出以及本次任务的处理记录。", "Use the class legend to identify mineral names and the run manifest to review outputs and processing records."]],
        ],
        media: [{ type: "image", src: "assets/software/spectral-expert-prototype-library.png", title: ["矿物光谱原型库构建界面", "Building a library of mineral spectral prototypes"] }],
      },
      features: Object.freeze([
        {
          label: ["影像与传感器配置", "Image and sensor setup"],
          figure: "assets/software/spectral-expert-sensor-setup.png",
          detail: [
            "导入 GeoTIFF 或 ENVI 影像，核对或载入中心波长、FWHM、有效波段与反射率比例因子；支持 GF-5 AHSI、HySpex、ZY1-02D、WorldView-3 等配置。",
            "Import GeoTIFF or ENVI imagery and verify or load center wavelengths, FWHM, valid bands, and the reflectance scale factor; supports configurations such as GF-5 AHSI, HySpex, ZY1-02D, and WorldView-3.",
          ],
        },
        {
          label: ["光谱原型库", "Spectral prototype library"],
          figure: "assets/software/spectral-expert-prototype-library.png",
          detail: [
            "基于当前影像波段从 USGS v7 或二维手标本库构建原型；可预览参考谱、二维波段图与单像元光谱。",
            "Build prototypes for the current image bands from USGS v7 or a two-dimensional hand-specimen library; preview reference spectra, band images, and individual pixel spectra.",
          ],
        },
        {
          label: ["Tetracorder 专家规则", "Tetracorder expert rules"],
          figure: "assets/software/spectral-expert-rule-library.png",
          detail: [
            "载入 Tetracorder 规则包，可按矿物名或材料 ID 浏览条目、引用光谱与诊断波段，并检查规则对当前影像的适用性。",
            "Load a Tetracorder rule package and browse entries, referenced spectra, and diagnostic bands by mineral name or material ID; assess whether a rule is usable for the current image.",
          ],
        },
        {
          label: ["制图与可追溯核查", "Mapping and traceable review"],
          figure: "assets/software/spectral-expert-mineral-map.png",
          detail: [
            "输出主导矿物类别图及规则评分、诊断特征和歧义图层；可通过 class_legend.csv、run_manifest.json 和像元光谱回查识别依据。",
            "Output dominant-mineral classes with rule scores, diagnostic-feature, and ambiguity layers; trace an identification through class_legend.csv, run_manifest.json, and pixel spectra.",
          ],
        },
      ]),
    }),
    "研究区区位图自动制图系统 V1.0": Object.freeze({
      id: "locator-map",
      guide: {
        overview: [
          "面向论文、勘查报告和项目汇报中的研究区定位图，将底图获取、研究区裁剪、地图符号化和 ArcGIS Pro 版面输出连在一起。一次设定研究区，即可生成全国、省域和研究区主图组成的三联图。",
          "Produce locator maps for papers, exploration reports and presentations. The workflow combines basemap retrieval, study-area clipping, styling and ArcGIS Pro layout export. One study-area definition generates national, provincial and detailed locator panels.",
        ],
        preparation: [
          "准备已授权的 ArcGIS Pro。用在线底图时，另需可用的 Google Earth Engine 账号及已启用 Earth Engine API 的 Cloud Project。用本地数据时，可直接指定 GeoTIFF。",
          "Prepare a licensed ArcGIS Pro installation. Online basemaps also require Earth Engine access and a Cloud project with the Earth Engine API enabled. For local mapping, provide a GeoTIFF.",
        ],
        steps: [
          [["确定研究区与制图范围", "Define the study area and map extent"], ["选择省市行政区或导入研究区面 SHP，预览轮廓和经纬度。按需要叠加道路、矿点、断裂和标注。", "Select an administrative area or import a polygon shapefile. Preview its boundary and coordinates, then add roads, occurrences, faults and labels as needed."]],
          [["选择底图与数据源", "Choose the basemap and data source"], ["可选 Sentinel-2 真彩色、SRTM DEM 高程分层设色或山体阴影，也可载入本地 GeoTIFF。在线模式首次使用时，填写自己的 GEE Cloud Project。", "Choose Sentinel-2 true colour, SRTM elevation colouring or hillshade, or load a local GeoTIFF. Enter your own Earth Engine Cloud project when first using online data."]],
          [["生成三级区位图", "Generate the three locator panels"], ["指定底图风格和输出目录后启动制图。系统处理分片获取、镶嵌和裁剪，由 ArcGIS Pro 更新符号与版式并导出。", "Choose a basemap style and output folder and start the mapping task. The software retrieves tiles, mosaics and clips the data, then uses ArcGIS Pro to update symbology, layouts and exports."]],
          [["预览图件与微调版面", "Preview outputs and refine the layout"], ["预览三联图与单幅成果，核对层级关系、图例和比例尺。需要调整标注、图框或其他要素时，可继续编辑 ArcGIS Pro 工程。", "Preview the triptych and individual panels, and check their geographic relationship, legends and scales. Refine labels, frames or other layout elements in the editable ArcGIS Pro project."]],
        ],
        outputs: [
          [["高清 JPG 与分幅区位图", "High-resolution JPG and individual locator panels"], ["可按需要使用整套三联图或单幅面板配图。", "Use the complete triptych or individual panels as needed."]],
          [["ArcGIS Pro 工程及处理数据", "ArcGIS Pro project and processing data"], ["保留可编辑工程、下载与裁剪后的数据。已获取的 GEE 数据可按需复用缓存。", "Retain the editable project and downloaded and clipped data. Cached Earth Engine data can be reused when applicable."]],
        ],
        media: [
          { type: "image", src: "assets/software/locator-sentinel2-triptych.jpeg", title: ["Sentinel-2 真彩色底图三联区位图", "Three-panel locator map with a Sentinel-2 true-colour basemap"] },
          { type: "image", src: "assets/software/locator-dem-triptych.jpeg", title: ["DEM 高程分层设色三联区位图", "Three-panel locator map with elevation colouring"] },
        ],
      },
      features: Object.freeze([
        {
          label: ["研究区与叠加图层", "Study area and overlays"],
          figure: "assets/software/locator-study-area-layers.png",
          detail: [
            "可按行政区或面 SHP 定义研究区，预览范围与经纬度，并叠加道路、矿点、断裂等矢量图层及其标注字段。",
            "Define an area by administrative unit or polygon SHP, preview its extent and coordinates, and overlay roads, occurrences, faults, and labelled vector layers.",
          ],
        },
        {
          label: ["在线与本地底图", "Cloud and local basemaps"],
          figure: "assets/software/locator-basemap-preview.png",
          detail: [
            "可经授权的 Google Earth Engine 获取影像或地形数据，也可载入本地 GeoTIFF，设置 RGB 波段、日期、分辨率与云量等参数。",
            "Retrieve imagery or terrain through an authorised Google Earth Engine workflow, or load local GeoTIFFs and set RGB bands, dates, resolution, and cloud constraints.",
          ],
        },
        {
          label: ["三联区位图生成", "Triptych locator generation"],
          figure: "assets/software/locator-sentinel2-triptych.jpeg",
          detail: [
            "自动编制全国位置图、省域位置图和研究区主图，并由 ArcGIS Pro 完成镶嵌、裁剪、符号化与版面导出。",
            "Automatically build national, provincial, and study-area panels, with ArcGIS Pro handling mosaicking, clipping, symbology, and layout export.",
          ],
        },
        {
          label: ["成果预览与编辑", "Output preview and editing"],
          figure: "assets/software/locator-arcgis-layout.png",
          detail: [
            "可切换预览三联图及各单图，导出高清 JPG 和可编辑 ArcGIS Pro 工程，便于后续在版式中调整图框、图例、比例尺与文字。",
            "Preview the triptych or individual panels, export high-resolution JPGs and an editable ArcGIS Pro project, and refine frames, legends, scales, and labels later.",
          ],
        },
      ]),
    }),
    "遥感影像检索与批量分析系统 V1.0": Object.freeze({
      id: "image-search-batch-analysis",
      guide: {
        overview: [
          "从研究区的影像筛选到波段计算和矿体概率制图，在同一工具中处理。可整理多期影像和基础模型嵌入，按统一设置批量生成蚀变分析和模型训练所需特征。",
          "Handle image selection, band calculations and orebody scoring in one tool. Assemble multi-date imagery and foundation-model embeddings and batch-produce consistent inputs for alteration analysis or model training.",
        ],
        preparation: [
          "准备研究区范围、目标日期与云量要求。云端任务需要已授权的 Earth Engine 项目。矿体识别模块另需特征栅格和已知矿体面。",
          "Prepare the study-area boundary, date range and cloud constraints. Cloud tasks require an authorised Earth Engine project. Orebody identification also requires feature rasters and known orebody polygons.",
        ],
        steps: [
          [["查找影像或年度嵌入", "Find imagery or annual embeddings"], ["按空间范围、时间和云量过滤影像，预览后下载。需要年尺度嵌入时，按研究区和年份选择对应的数据集。", "Filter imagery by location, date and cloud cover, preview matches and download the selection. For annual embeddings, choose the dataset for the area and year."]],
          [["批量构建分析特征", "Build analytical features in batches"], ["选择预置或自定义波段指数及 RGB 组合，设置重采样、云掩膜和栅格输出选项。", "Select preset or custom band indices and RGB combinations, then configure resampling, cloud masking and raster output."]],
          [["训练模型并生成候选区", "Train a model and delineate candidates"], ["载入已知矿体面和特征数据，选择模型进行训练。用得分阈值和最小面积筛选供复核的候选区。", "Load known orebody polygons and feature data, choose a model and train it. Apply a score threshold and minimum-area rule to select candidates for review."]],
          [["提交并取回云端任务结果", "Submit and retrieve cloud task outputs"], ["在已授权项目中选择小区域直出或 Google Drive 批量导出，并检查任务的范围和分辨率。", "Within an authorised project, choose direct small-area export or a Google Drive batch task and check the output extent and resolution."]],
        ],
        outputs: [
          [["影像、波段指数与嵌入栅格", "Imagery, band indices and embedding rasters"], ["导出 GeoTIFF，为后续制图、蚀变分析和模型训练提供一致的输入。", "Export GeoTIFFs as consistent inputs for subsequent mapping, alteration analysis and model training."]],
          [["模型得分图与候选区域", "Model scores and candidate regions"], ["将空间得分与按阈值提取的候选区结合，用于后续空间复核。", "Use spatial scores and thresholded candidates together for subsequent review."]],
        ],
        media: [{ type: "image", src: "assets/software/image-batch-score-preview.png", title: ["随机森林得分图与已知矿体面、候选区叠加预览", "Preview of random-forest scores overlaid with known orebody polygons and candidates"] }],
      },
      features: Object.freeze([
        {
          label: ["多源影像检索", "Multi-source image search"],
          figure: "assets/software/image-batch-search.png",
          detail: [
            "以研究区、时间和云量筛选并下载 Sentinel、Landsat、HLS 等影像；也可按范围和年份导出遥感基础模型嵌入数据为多波段 GeoTIFF。",
            "Filter and download Sentinel, Landsat, HLS, and related imagery by area, date, and cloud cover; export remote-sensing foundation-model embeddings for an area and year as multiband GeoTIFF.",
          ],
        },
        {
          label: ["批量指数与 RGB", "Batch indices and RGB"],
          figure: "assets/software/image-batch-rgb.png",
          detail: [
            "批量计算预置或自定义的波段指数，生成 RGB 合成，并设置重采样、云掩膜和反射率栈导出，成果保存为 GeoTIFF。",
            "Batch-compute preset or custom band indices, generate RGB composites, set resampling and cloud masks, and export reflectance stacks and results as GeoTIFF.",
          ],
        },
        {
          label: ["矿体概率预测", "Orebody probability mapping"],
          figure: "assets/software/image-batch-score-preview.png",
          detail: [
            "以特征栅格和已知矿体面训练随机森林、Extra Trees、梯度提升、MLP 或 1D CNN 等模型，生成概率图并按阈值和最小面积提取候选区。",
            "Train Random Forest, Extra Trees, gradient boosting, MLP, or 1D CNN models from feature rasters and known orebody polygons, then extract candidate areas by probability threshold and minimum area.",
          ],
        },
        {
          label: ["GEE 云端任务", "GEE cloud tasks"],
          figure: "assets/software/image-batch-earth-engine-datasets.png",
          detail: [
            "在已授权的 Earth Engine 项目中，可提交研究区影像或随机森林矿化概率任务，并选择小区域直接保存或 Google Drive 批量导出。",
            "Within an authorised Earth Engine project, submit study-area imagery or Random-Forest mineralisation-probability tasks and choose direct small-area saving or Google Drive batch export.",
          ],
        },
      ]),
    }),
    "MapGIS 地质矢量数据转换系统 V1.0": Object.freeze({
      id: "mapgis-vector-conversion",
      guide: {
        overview: [
          "将历史 MapGIS 6.7 点、线、区图件迁移到 ArcGIS 或 QGIS。转换过程中可以核对坐标、原字段和地质图例，确认后再回填岩性，便于复用旧图件和追溯属性来源。",
          "Move legacy MapGIS 6.7 points, lines and polygons into ArcGIS or QGIS. Review coordinates, source fields and legends during conversion and approve lithology assignments before they are written back to the output.",
        ],
        preparation: [
          "准备 WT、WL、WP 文件及图件原始比例尺和坐标系信息。需回填岩性时，可准备已核对的图例 CSV，或 WP 色块与 WT 注记文件。",
          "Prepare the WT, WL and WP files and the original map scale and coordinate system. For lithology enrichment, have a verified legend CSV or WP swatches and WT annotations ready.",
        ],
        steps: [
          [["批量载入和预检", "Batch-load and pre-check files"], ["把点、线、区文件加入列表，指定输出目录。先检查一个文件的坐标数值和范围，再核对比例尺与坐标单位。", "Add the point, line and polygon files and choose an output folder. Check the coordinate values and extent of an initial file against the expected scale and coordinate units."]],
          [["设定单位与投影", "Set the units and projection"], ["选择保留原坐标、毫米转地面米或自定义倍率；用 EPSG、PRJ 或 WKT 指定源与目标坐标系。", "Keep the source coordinates, convert paper millimetres to ground metres or apply a custom scale. Specify source and target coordinate systems with EPSG, PRJ or WKT."]],
          [["核对图例并确认回填", "Review legend associations and approve enrichment"], ["把色块与地质单元的代号、名称、岩性和说明逐项核对。仅勾选已经确认的对应关系，待核项可用质控字段标记。", "Verify the links from colour swatches to unit codes, names, lithology and notes. Approve confirmed matches and flag uncertain records for review."]],
          [["转换并在 GIS 中复核", "Convert and review in GIS"], ["批量转换后检查成功与失败记录，在 GIS 中叠加参考底图核对范围、投影和属性。", "Review batch logs after conversion, then overlay a reference basemap in GIS to check extent, projection and attributes."]],
        ],
        outputs: [
          [["Shapefile、GeoPackage 与属性 CSV", "Shapefile, GeoPackage and attribute CSV"], ["地质点、线、面可用于后续制图和空间分析。需要完整长文本时可使用 GeoPackage 或属性 CSV。", "Reuse geological points, lines and polygons in mapping and spatial analysis. GeoPackage or attribute CSV can retain full-length text."]],
          [["字段、图例与转换记录", "Field, legend and conversion records"], ["保存字段映射表、图例对应表以及坐标转换记录，用于回查属性依据和待核项。", "Save field mappings, legend associations and conversion records to trace attribute assignments and quality flags."]],
        ],
        media: [{ type: "image", src: "assets/software/mapgis-vector-conversion-output.png", title: ["转换后的地质面图层与属性字段", "Converted geological polygons and attribute fields"] }],
      },
      features: Object.freeze([
        {
          label: ["批量导入与预检", "Batch import and pre-check"],
          figure: "assets/software/mapgis-vector-input-validation.png",
          detail: [
            "可一次加入 MapGIS 6.7 点、线、区文件（WT、WL、WP），检查首个文件的坐标数值，并在日志中定位异常或失败文件。",
            "Batch-add MapGIS 6.7 point, line, and polygon files (WT, WL, WP), inspect coordinates in the first file, and use logs to locate exceptions or failures.",
          ],
        },
        {
          label: ["坐标与格式转换", "Coordinate and format conversion"],
          figure: "assets/software/mapgis-vector-coordinate-system.png",
          detail: [
            "支持保留原坐标、图纸毫米转地面米或自定义比例换算，并可用 EPSG、PRJ 或 WKT 定义源与目标坐标系后批量转换。",
            "Keep original coordinates, convert paper millimetres to ground metres, or use a custom scale; define source and target coordinate systems through EPSG, PRJ, or WKT before batch conversion.",
          ],
        },
        {
          label: ["图例回填与质控", "Legend enrichment and QA"],
          figure: "assets/software/mapgis-vector-legend-review.png",
          detail: [
            "按色库预览和筛选图例色块，在可修改的候选表中核对代号、单元名称、岩性和说明；通过 AttrSrc、QAFlag 标记关联依据和待核事项。",
            "Preview and filter legend colour blocks, verify codes, unit names, lithology, and notes in an editable candidate table, and record linkage evidence or issues with AttrSrc and QAFlag.",
          ],
        },
        {
          label: ["通用 GIS 交付", "Interoperable GIS delivery"],
          figure: "assets/software/mapgis-vector-conversion-output.png",
          detail: [
            "转换成果可输出 Shapefile、GeoPackage、属性 CSV、字段映射表和转换记录，便于在 ArcGIS、QGIS 中复用并复核投影、范围与属性。",
            "Deliver Shapefile, GeoPackage, attribute CSV, field mappings, and conversion records for reuse in ArcGIS or QGIS and review of projection, extent, and attributes.",
          ],
        },
      ]),
    }),
    "岩矿地面光谱处理和信息识别系统 V1.0": Object.freeze({
      id: "ground-spectral-identification",
      guide: {
        overview: [
          "面向地面光谱仪采集的岩石、矿物样品，一次完成样品光谱清洗、吸收特征量化、判别波段筛选和分类评价。可用同批数据对照不同预处理和模型，保留光谱曲线与判别依据。",
          "Process rock and mineral spectra measured with a field spectrometer, from preprocessing and absorption analysis to wavelength selection and classifier evaluation. Compare processing and model choices on the same samples and retain the spectra and diagnostic evidence.",
        ],
        preparation: [
          "准备带波长与样品编号的反射率光谱表。需要监督分类时，另准备样品类别标签并检查样品与光谱的对应关系。",
          "Prepare a reflectance table with wavelengths and sample identifiers. For supervised classification, also supply class labels and check their correspondence with the spectra.",
        ],
        steps: [
          [["导入并预处理样品光谱", "Import and preprocess sample spectra"], ["检查波长顺序、反射率量级和无效值。按需要进行 Savitzky–Golay 平滑、标准正态变量变换、连续统去除或导数计算，并比较曲线变化。", "Check wavelength order, reflectance scale and invalid values. Apply Savitzky–Golay smoothing, standard normal variate, continuum removal or derivatives as needed and compare the resulting curves."]],
          [["量化吸收特征与选带", "Quantify absorption and select wavelengths"], ["设置诊断区间，提取吸收位置、深度、半高宽、面积与对称度，再按任务选择 LARS、SPA 或 CARS 等方法筛选特征。", "Define diagnostic intervals and extract absorption centres, depths, full widths at half maximum, areas and symmetry. Use methods such as LARS, SPA or CARS to select features for the task."]],
          [["建模识别并核查误分", "Train a classifier and review errors"], ["将已标注样品划分为训练和测试集，用随机森林、支持向量机等模型判别类别，查看 ROC 曲线或分类评价结果。", "Split labelled samples into training and test sets, then use models such as random forests or support vector machines to classify the samples and inspect ROC curves or evaluation results."]],
        ],
        outputs: [
          [["处理后光谱与吸收特征表", "Processed spectra and absorption feature tables"], ["保留样品曲线、吸收参数和所选波段，供样品对照及下一步建模。", "Retain processed curves, absorption parameters and selected wavelengths for sample comparison and further modelling."]],
          [["分类结果与评价图表", "Classification results and evaluation plots"], ["记录样品判定及相应的分类评价结果，便于比较不同特征和模型配置。", "Record classified samples and evaluation results to compare feature sets and model configurations."]],
        ],
        media: [{ type: "image", src: "assets/software/ground-spectral-smoothing.png", title: ["岩矿样品的 SG 平滑与光谱曲线显示", "Savitzky–Golay smoothing and spectrum display for rock samples"] }],
      },
      features: Object.freeze([
        { label: ["光谱预处理", "Spectral preprocessing"], figure: "assets/software/ground-spectral-smoothing.png", detail: ["对地面反射光谱进行平滑、归一化、标准正态变量变换、重采样、导数和连续统去除，可在界面比较处理前后曲线。", "Smooth, normalise, apply standard normal variate, resample, differentiate or remove the continuum from ground reflectance spectra and compare the curves."] },
        { label: ["吸收参数提取", "Absorption features"], detail: ["在给定波段范围内提取吸收中心、深度、半高宽、面积和对称度，并用特征图对照样品类别。", "Extract absorption centres, depths, full widths at half maximum, areas and symmetry within specified wavelength windows and compare sample groups in feature plots."] },
        { label: ["特征波段筛选", "Wavelength selection"], detail: ["可用 LARS、SPA、CARS、UVE 或遗传算法选带，并用 PCA 形成低维特征。", "Select wavelengths with LARS, SPA, CARS, UVE or a genetic algorithm, and use PCA to produce a reduced set of features."] },
        { label: ["样品分类与评价", "Sample classification and evaluation"], detail: ["按样本划分组织训练和测试，支持随机森林、支持向量机和人工神经网络等，并查看分类评价图表。", "Organise train and test samples, fit a random forest, SVM or neural network and review classification results."] },
      ]),
    }),
    "遥感岩矿信息智能化识别与元素丰度反演系统 V1.0": Object.freeze({
      id: "remote-mineral-abundance",
      guide: {
        overview: [
          "面向矿区高光谱遥感影像和实测化探样点，将像元光谱与岩矿类别或元素含量关联。用分类模块生成岩性图，用回归模块估计元素丰度的空间分布，支持同区多模型制图对照。",
          "Link hyperspectral image pixels in a mining area to mapped rock classes or measured elemental contents. Classification produces lithology maps and regression estimates the spatial distribution of elemental abundance, allowing comparisons among model outputs.",
        ],
        preparation: [
          "准备具有波段信息的遥感影像。岩性识别需要已标注的岩性样本或标签栅格，丰度反演需要同区化探样点及元素实测值。",
          "Prepare imagery with band metadata. Lithology identification needs labelled samples or a class raster. Abundance estimation needs geochemical sampling locations and measured concentrations.",
        ],
        steps: [
          [["准备影像与共同分析网格", "Prepare imagery and a common analysis grid"], ["按需对影像开展融合和质量对照，统一影像、标签与化探点的空间范围。提取吸收特征或筛选用于建模的波段。", "Fuse imagery and compare quality if needed, then align the imagery, labels and geochemical points. Extract absorption features or select wavelengths for modelling."]],
          [["识别岩性并检查类别结果", "Identify lithology and check class results"], ["用有标签像元训练随机森林或支持向量机，在测试样本上核查混淆情况，生成用于制图的分类栅格。", "Train a random forest or support vector machine on labelled pixels. Review errors on the test samples and produce a class raster for mapping."]],
          [["反演元素丰度", "Estimate elemental abundance"], ["将化探实测值与对应像元的波段特征配对，划分训练样本和测试样本。拟合偏最小二乘或支持向量回归等模型并生成丰度预测图。", "Match measured geochemistry to pixel-level band features and split the samples for training and testing. Fit partial least squares, support vector regression or another regression model and map the estimates."]],
          [["对照测试结果与区域分布", "Compare test results and spatial patterns"], ["分别查看岩性分类评价和元素回归评价。可将连续预测图与化探插值图叠置，核对局部高值和背景变化。", "Review classification and regression metrics separately. Overlay continuous estimates with interpolated geochemistry to inspect local highs and background patterns."]],
        ],
        outputs: [
          [["岩性分类与类别评价", "Lithology maps and class evaluation"], ["生成候选岩性栅格及混淆矩阵等记录，用于复核空间分布与类别混淆。", "Produce candidate lithology rasters and confusion matrices for reviewing spatial patterns and class confusions."]],
          [["元素丰度 GeoTIFF 与回归评价", "Abundance GeoTIFFs and regression evaluation"], ["输出反演预测图。下图为开发资料中保存的 509 矿区锂丰度支持向量回归结果，按原始 30 m 网格显示。", "Export continuous estimates. The example shows the saved support vector regression estimate of lithium abundance at the 509 area on its original 30 m grid."]],
        ],
        media: [{ type: "image", src: "assets/software/elemental-abundance-509-svr.png", title: ["509 矿区锂丰度反演示例", "Example lithium abundance estimate at the 509 area"] }],
      },
      features: Object.freeze([
        { label: ["影像融合与质量评价", "Image fusion and quality evaluation"], detail: ["开发模块包含 GSA、SFIM、CNMF、HySure 等影像融合方法，并提供带参考或无参考的融合质量评价。", "Development modules include image fusion methods such as GSA, SFIM, CNMF and HySure, with full-reference or no-reference quality assessment."] },
        { label: ["像元光谱特征", "Pixel-level spectral features"], detail: ["从遥感影像提取吸收位置、深度等参数，或选择判别波段用于岩性分类及元素丰度回归。", "Extract absorption position, depth and related parameters from imagery or select informative bands for classifying lithology and estimating abundance."] },
        { label: ["岩性识别与制图", "Lithology identification and mapping"], detail: ["结合影像与标签样本训练分类器，生成分类栅格，使用测试集和混淆矩阵核查类别结果。", "Train a classifier from imagery and labelled samples, produce a class raster and review results on a test set and confusion matrix."] },
        { label: ["元素反演与评价", "Elemental abundance estimation and evaluation"], figure: "assets/software/elemental-abundance-509-svr.png", detail: ["用遥感光谱和化探实测含量训练偏最小二乘、支持向量回归等模型，保存预测图和评价记录。", "Train partial least squares, support vector regression or related models on spectral data and measured geochemistry, then save estimate rasters and evaluation records."] },
      ]),
    }),
  });

  let componentCount = 0;

  function textFor(value, language) {
    if (Array.isArray(value)) return value[language === "en" ? 1 : 0] || value[0] || "";
    return value || "";
  }

  function normaliseTitle(value) {
    return String(value || "")
      .replace(/[\s\u3000]/g, "")
      .replace(/V\d+(?:\.\d+)?/ig, "")
      .replace(/[（）()]/g, "");
  }

  function detailFor(software, detailMap) {
    const title = textFor(software && software.title, "zh");
    const map = detailMap || SOFTWARE_FEATURE_DETAILS;
    if (map[title]) return map[title];
    const normalised = normaliseTitle(title);
    return Object.keys(map).map((key) => map[key]).find((item) =>
      item.id === software?.id || normaliseTitle(key) === normalised,
    ) || null;
  }

  function createFeature(feature, index, details, language, doc, expanded) {
    const wrap = doc.createElement("div");
    wrap.className = "software-feature-item";
    const panelId = `software-feature-${details.id}-${componentCount}-${index}`;

    const button = doc.createElement("button");
    button.type = "button";
    button.className = "software-feature-toggle";
    button.textContent = textFor(feature.label, language);
    button.setAttribute("aria-expanded", String(expanded));
    button.setAttribute("aria-controls", panelId);

    const panel = doc.createElement("div");
    panel.id = panelId;
    panel.className = "software-feature-panel";
    panel.hidden = !expanded;
    const paragraph = doc.createElement("p");
    paragraph.textContent = textFor(feature.detail, language);
    panel.append(paragraph);
    if (feature.figure) {
      const preview = doc.createElement("a");
      preview.className = "software-demo";
      preview.href = feature.figure;
      preview.target = "_blank";
      preview.rel = "noopener";
      const image = doc.createElement("img");
      image.src = feature.figure;
      image.alt = language === "en"
        ? `${textFor(feature.label, language)} · View full screenshot`
        : `${textFor(feature.label, language)} · 查看完整截图`;
      image.loading = "lazy";
      preview.append(image);
      panel.append(preview);
    }

    button.addEventListener("click", () => {
      const expanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!expanded));
      panel.hidden = expanded;
    });
    wrap.append(button, panel);
    return wrap;
  }

  /**
   * Builds only the detail controls for one existing software card.
   * @param {object} software One object from RESUME_DATA.software.
   * @param {object} options
   * @param {"zh"|"en"} options.language Current display language.
   * @param {object} options.detailMap Optional title-keyed detail override.
   * @param {Document} options.documentRef Optional document for testing.
   * @returns {HTMLElement} A section suitable for card.append(...).
   */
  function renderSoftwareFeatures(software, options = {}) {
    const language = options.language === "en" ? "en" : "zh";
    const doc = options.documentRef || global.document;
    const details = detailFor(software, options.detailMap);
    const section = doc.createElement("section");
    section.className = "software-feature-set";

    if (!details) {
      section.hidden = true;
      return section;
    }

    componentCount += 1;
    section.dataset.softwareId = details.id;
    section.setAttribute("aria-label", language === "en" ? "Documented software functions" : "软件功能详情");

    const list = doc.createElement("div");
    list.className = "software-feature-actions";
    details.features.forEach((feature, index) => list.append(createFeature(feature, index, details, language, doc, Boolean(options.expanded))));
    section.append(list);
    return section;
  }

  global.SOFTWARE_FEATURE_DETAILS = SOFTWARE_FEATURE_DETAILS;
  global.getSoftwareDetails = detailFor;
  global.renderSoftwareFeatures = renderSoftwareFeatures;
}(window));
