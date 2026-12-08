"use strict";

const data = window.RESUME;
const papers = window.PUBLICATIONS || [];
const researchDetails = window.RESEARCH_DETAILS || {};
const byId = (id) => document.getElementById(id);
const language = document.documentElement.lang === "en" ? "en" : "zh";
const text = (value) => Array.isArray(value) ? (value[language === "en" ? 1 : 0] || value[0]) : value;

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content !== undefined) node.textContent = text(content);
  return node;
}

function link(label, url, className) {
  const node = element("a", className, label);
  node.href = url;
  node.target = "_blank";
  node.rel = "noopener noreferrer";
  return node;
}

function routeLink(label, hash, className) {
  const node = element("a", className, label);
  node.href = `#${hash}`;
  return node;
}

function topicsFor(project) {
  return project.topics.map((title, index) => ({
    title,
    id: `topic-${index + 1}`,
    ...(researchDetails[`${project.id}/${title[0]}`] || researchDetails[title[0]]),
  }));
}

function topicLinks(project, className, showPreviews = false) {
  const topics = topicsFor(project);
  const list = element("ul", className);
  if (showPreviews && topics.some((topic) => topic.preview)) list.classList.add("topic-previews");
  for (const topic of topics) {
    const row = element("li");
    const entry = routeLink(topic.title, `topic/${project.id}/${topic.id}`, "topic-link");
    if (showPreviews && topic.preview) {
      const { summary, src, alt } = topic.preview;
      const body = element("div", "topic-preview-body");
      const heading = element("h3", "", topic.title);
      heading.id = `${topic.id}-preview-title`;
      const more = element("span", "topic-preview-more", ["查看研究详情", "Explore the study"]);
      more.setAttribute("aria-hidden", "true");
      body.append(heading, element("p", "", summary), more);
      const image = element("img", "topic-preview-image");
      image.src = src;
      image.alt = text(alt);
      image.loading = "lazy";
      entry.classList.add("topic-preview");
      entry.setAttribute("aria-labelledby", heading.id);
      entry.replaceChildren(body, image);
    }
    row.append(entry);
    list.append(row);
  }
  return list;
}

function samplingLink(project) {
  const topic = topicsFor(project).find((item) => item.sampling);
  if (!topic) return null;
  return routeLink(["大红柳滩采样位置", "Dahongliutan sampling sites"], `topic/${project.id}/${topic.id}/sampling`, "sampling-jump");
}

const paperFilters = [
  { id: "all", label: ["全部", "All papers"] },
  { id: "first", label: ["第一作者", "First author"] },
  { id: "coauthor", label: ["合作发表", "Co-authored"] },
  { id: "selected", label: ["代表性论文", "Selected papers"] },
];
let methodIndex = 0;
let paperIndex = 0;

function mediaVideo(item) {
  const video = element("video");
  video.controls = true;
  video.playsInline = true;
  video.preload = "metadata";
  if (item.poster) video.poster = item.poster;
  video.setAttribute("aria-label", text(item.title));
  video.src = item.src;
  return video;
}

function fileCard(item) {
  const node = element("article", "media-item");
  if (item.type === "image") {
    const image = element("img");
    image.src = item.src;
    image.alt = text(item.title);
    image.loading = "lazy";
    node.append(image);
  } else if (item.type === "video") {
    node.append(mediaVideo(item));
  }
  node.append(element("h3", "", item.title));
  if (item.caption) node.append(element("p", "", item.caption));
  const label = item.type === "image" ? ["查看大图", "View full image"]
    : item.type === "pdf" ? ["打开 PDF", "Open PDF"] : ["打开文件", "Open file"];
  node.append(link(label, item.src, "button secondary"));
  return node;
}

function softwareCard(software) {
  const card = element("article", "media-item software-card");
  const shortName = language === "en" && software.shortName;
  card.append(element("h3", "", shortName || software.title));
  if (shortName) card.append(element("p", "software-full-name", software.title));
  card.append(element("p", "", software.description));
  if (software.registration) {
    card.append(element("p", "software-registration", [
      `已登记软件著作权 · ${software.registration}`,
      `Registered copyright · ${software.registration}`,
    ]));
  }
  const details = window.getSoftwareDetails(software);
  const example = details?.guide?.media?.find((item) => item.type === "image");
  const feature = details?.features.find((item) => item.figure);
  const figureSource = example?.src || feature?.figure;
  if (figureSource) {
    const preview = link("", figureSource, "software-cover");
    const image = element("img");
    const title = text(example?.title || feature.label);
    image.src = figureSource;
    image.alt = language === "en" ? `View full image: ${title}` : `查看大图：${title}`;
    image.loading = "lazy";
    preview.append(image);
    card.append(preview);
  }
  if (details?.guide) {
    const entry = routeLink(["查看软件详情", "View software details"], `software/${details.id}`, "button secondary software-detail-link");
    entry.setAttribute("aria-label", `${entry.textContent} · ${text(software.title)}`);
    card.append(entry);
  }
  card.append(window.renderSoftwareFeatures(software, { language }));
  if (software.demo) card.append(softwareDemo(software));
  return card;
}

function softwareDemo(software) {
  const label = language === "en" ? `Demo of ${text(software.title)}` : `${text(software.title)}演示`;
  const preview = link(label, software.demo, "software-demo");
  const image = element("img");
  image.alt = label;
  image.src = software.demo;
  image.loading = "lazy";
  preview.append(image);
  return preview;
}

function detailSection(title, className = "") {
  const section = element("section", `detail-section ${className}`.trim());
  section.append(element("h2", "", title));
  return section;
}

function mediaSection(media) {
  const section = detailSection(["图件与动画", "Figures and animations"], "detail-media");
  const collection = element("div", "media-collection");
  collection.append(...media.map(fileCard));
  section.append(collection);
  return section;
}

function highlightList(highlights) {
  const list = element("dl", "study-highlights");
  for (const [label, value] of highlights) {
    const group = element("div");
    group.append(element("dt", "", label), element("dd", "", value));
    list.append(group);
  }
  return list;
}

function samplingLocation(sampling) {
  const section = detailSection(sampling.title || ["采样位置与测线", "Sampling locations and traverses"], "sampling-section");
  section.id = "sampling-location";
  section.tabIndex = -1;
  section.firstElementChild.id = "sampling-title";
  section.setAttribute("aria-labelledby", "sampling-title");
  const control = element("div", "segmented sampling-tabs");
  control.id = "sampling-tabs";
  control.setAttribute("role", "tablist");
  control.setAttribute("aria-label", text(["选择区位或矿区", "Choose an overview or site"]));
  const panel = element("div", "sampling-panel");
  panel.id = "sampling-panel";
  panel.setAttribute("role", "tabpanel");
  panel.tabIndex = 0;
  const labels = sampling.maps.map((map) => map.tab);
  const pick = (index, focus = false) => {
    const tab = renderTabs(control, panel, labels, index, pick);
    const map = sampling.maps[index];
    const notes = element("div", "sampling-map-notes");
    notes.append(element("h3", "", map.title), element("p", "", map.detail));
    const viewer = element("div", "sampling-viewer");
    let figure;
    if (map.src) {
      figure = element("figure", "sampling-map");
      const openMap = ["放大查看采样图", "Open the full sampling map"];
      const mapLink = link(openMap, map.src, "sampling-map-image");
      mapLink.setAttribute("aria-label", text(openMap));
      const image = element("img");
      image.src = map.src;
      image.alt = text(map.title);
      mapLink.replaceChildren(image);
      figure.append(mapLink);
      viewer.append(figure);
      notes.append(link(["查看大图", "View full map"], map.src, "button secondary"));
    }
    const group = map.samples || window.DAHONGLIUTAN_FIELD_SAMPLES?.[map.site];
    if (group?.length) {
      const browser = fieldSampleBrowser(group, map.basemap || window.DAHONGLIUTAN_FIELD_BASEMAPS?.[map.site]);
      viewer.append(browser.view);
      notes.append(browser.detail);
      if (figure) {
        const choices = element("div", "sampling-map-choices");
        const mapButton = element("button", "button secondary", map.mapLabel || ["地质图", "Geology map"]);
        const pointsButton = element("button", "button secondary", [`采样点（${group.length}）`, `Sampling points (${group.length})`]);
        mapButton.type = pointsButton.type = "button";
        const pickPoints = (pointsSelected) => {
          figure.hidden = pointsSelected;
          browser.view.hidden = browser.detail.hidden = !pointsSelected;
          mapButton.setAttribute("aria-pressed", String(!pointsSelected));
          pointsButton.setAttribute("aria-pressed", String(pointsSelected));
        };
        mapButton.addEventListener("click", () => pickPoints(false));
        pointsButton.addEventListener("click", () => pickPoints(true));
        pickPoints(Boolean(map.showPoints));
        choices.append(mapButton, pointsButton);
        viewer.prepend(choices);
      }
    }
    if (map.photos?.length) {
      const photos = element("div", "field-photo-list");
      photos.append(...map.photos.map((photo) => fieldPhoto(photo, photo.title)));
      notes.append(photos);
    }
    panel.replaceChildren(viewer, notes);
    if (focus) tab.focus();
  };
  pick(0);
  section.append(element("p", "sampling-intro", sampling.introduction), control, panel);
  if (sampling.analysisSamples) section.append(element("p", "sampling-analysis", sampling.analysisSamples));
  if (sampling.fieldwork) section.append(element("p", "sampling-fieldwork", sampling.fieldwork));
  return section;
}

function workflowFigure(media) {
  const figure = element("details", "workflow-figure");
  figure.open = Boolean(media.expanded);
  const label = language === "en" ? `Figure — ${text(media.title)}` : `图解 · ${text(media.title)}`;
  figure.append(element("summary", "", label), fileCard(media));
  return figure;
}

function methodStep(step) {
  if (Array.isArray(step)) return element("li", "", step);
  const item = element("li");
  item.append(element("h3", "", step.title), element("p", "", step.detail));
  if (step.demo === "absorption" && window.DAHONGLIUTAN_ABSORPTION) {
    item.append(absorptionAnimation(window.DAHONGLIUTAN_ABSORPTION));
  }
  const figures = Array.isArray(step.figure) ? step.figure : [step.figure].filter(Boolean);
  item.append(...figures.map(workflowFigure));
  for (const study of step.cases || []) {
    const figure = element("details", "workflow-figure workflow-case");
    figure.open = study.expanded;
    figure.append(element("summary", "", study.title), reportFigureSequence(study.stages, study.id));
    item.append(figure);
  }
  return item;
}

function spectralPlot(band, series) {
  const figure = element("figure", "spectral-figure");
  const { svg, add } = chartSvg("0 0 480 188", ["两组样品的连续统去除平均反射率曲线", "Mean continuum-removed reflectance curves for both specimen groups"]);

  const [left, right, top, bottom] = [54, 458, 29, 151];
  const last = series.start + series.mineralised.length - 1;
  const minimum = Math.min(...series.mineralised, ...series.barren);
  const lower = Math.min(.98, Math.floor((minimum - .004) * 50) / 50);
  const x = (value) => left + (value - series.start) / (last - series.start) * (right - left);
  const y = (value) => bottom - (value - lower) / (1 - lower) * (bottom - top);
  add("rect", { x: x(band.from), y: top, width: x(band.to) - x(band.from), height: bottom - top, class: "spectral-window" });
  for (const value of [lower, (lower + 1) / 2, 1]) {
    add("line", { x1: left, x2: right, y1: y(value), y2: y(value), class: "spectral-grid" });
    add("text", { x: left - 7, y: y(value) + 4, "text-anchor": "end" }, value.toFixed(2));
  }
  for (const value of [series.start, Math.round((series.start + last) / 2), last]) {
    add("text", { x: x(value), y: bottom + 19, "text-anchor": "middle" }, String(value));
  }
  add("text", { x: left, y: 16 }, text(["连续统去除后反射率", "Continuum-removed reflectance"]));
  add("text", { x: right + 7, y: bottom + 35, "text-anchor": "end" }, text(["波长（nm）", "Wavelength (nm)"]));
  const plotLine = (values, className) => add("polyline", {
    class: className,
    points: values.map((value, index) => `${x(series.start + index).toFixed(1)},${y(value).toFixed(1)}`).join(" "),
  });
  plotLine(series.mineralised, "spectral-mineralised");
  plotLine(series.barren, "spectral-barren");
  const caption = element("figcaption");
  caption.append(
    element("span", "spectral-legend mineralised", ["含锂伟晶岩（24 件）", "Lithium-bearing (24)"]),
    element("span", "spectral-legend barren", ["不含矿伟晶岩（25 件）", "Barren (25)"]),
  );
  figure.append(svg, caption);
  return figure;
}

function diagnosticBands(spectrum) {
  const section = detailSection(["诊断光谱区间", "Diagnostic spectral intervals"], "spectrum-section");
  section.append(element("p", "spectrum-note", spectrum.note));
  const control = element("div", "segmented spectral-tabs");
  control.id = "spectral-tabs";
  control.setAttribute("role", "tablist");
  control.setAttribute("aria-label", text(["波段选择", "Select a wavelength band"]));
  const panel = element("div", "spectral-panel");
  panel.id = "spectral-panel";
  panel.setAttribute("role", "tabpanel");
  panel.tabIndex = 0;
  const labels = spectrum.bands.map(({ from, to }) => `${from}–${to} nm`);
  const axis = element("div", "spectral-axis");
  axis.setAttribute("aria-hidden", "true");
  const bounds = [1350, 2500];
  const position = (wavelength) => (wavelength - bounds[0]) / (bounds[1] - bounds[0]) * 100;
  const intervals = spectrum.bands.map(({ from, to }) => {
    const interval = element("span", "spectral-interval");
    interval.style.left = `${position(from)}%`;
    interval.style.width = `${position(to) - position(from)}%`;
    axis.append(interval);
    return interval;
  });
  const ticks = element("div", "spectral-ticks");
  ticks.setAttribute("aria-hidden", "true");
  for (const tick of [1350, 1600, 1900, 2200, 2500]) {
    const label = element("span", "", tick === bounds[1] ? `${tick} nm` : String(tick));
    label.style.left = `${position(tick)}%`;
    ticks.append(label);
  }
  const pick = (index, focus = false) => {
    const tab = renderTabs(control, panel, labels, index, pick);
    const band = spectrum.bands[index];
    intervals.forEach((interval, slot) => interval.classList.toggle("selected", index === slot));
    panel.replaceChildren(element("h3", "", band.title), element("p", "", band.detail));
    const series = spectrum.curves?.[band.from];
    if (series) panel.append(spectralPlot(band, series));
    if (focus) tab.focus();
  };
  pick(spectrum.defaultBand);
  section.append(axis, ticks, control, panel);
  if (spectrum.sequence?.length) {
    section.append(element("h3", "sequence-heading", ["局部光谱特征分析", "Local spectral feature analysis"]),
      reportFigureSequence(spectrum.sequence));
  }
  return section;
}

function studyCard(study) {
  const card = element("article", "project-case");
  card.append(element("h3", "", study.title));
  if (study.description) card.append(element("p", "", study.description));
  if (study.facts?.length) {
    const facts = element("div", "project-facts");
    facts.append(...study.facts.map((fact) => element("span", "", fact)));
    card.append(facts);
  }
  if (study.doi) card.append(link(["查看论文", "View article"], `https://doi.org/${study.doi}`, "case-paper"));
  if (study.src) card.append(link(["打开成果文件", "Open research output"], study.src, "case-paper"));
  if (study.pcaAugmentation && window.DAHONGLIUTAN_PCA_DEMO?.points.length) {
    card.append(pcaAugmentationDemo(window.DAHONGLIUTAN_PCA_DEMO, study.pcaAugmentation.source));
  }
  if (study.media?.length) {
    const files = element("div", "media-collection case-media");
    files.classList.toggle("wide-media", Boolean(study.wideMedia));
    files.append(...study.media.map(fileCard));
    card.append(files);
  }
  return card;
}

function regionResearchRecord(project) {
  const record = project.regionalOutputs;
  const section = detailSection(["支撑项目与研究成果", "Supporting projects and research outputs"], "region-record");
  const groups = element("div", "region-record-grid");

  function addGroup(title, entries) {
    if (!entries.length) return;
    const group = element("div", "region-record-group");
    const list = element("ul");
    list.append(...entries);
    group.append(element("h3", "", title), list);
    groups.append(group);
  }

  function entryRows(entries) {
    return (entries || []).map(({ title, topic }) => {
      const row = element("li");
      const name = topic ? routeLink(title, `topic/${project.id}/${topic}`) : element("strong", "", title);
      row.append(name);
      return row;
    });
  }

  addGroup(["支撑项目", "Supporting projects"], entryRows(record.projects));
  addGroup(["代表性论文", "Selected papers"], (record.papers || []).flatMap(([title, reference]) => {
    const paper = papers.find((item) => item.doi === reference || item.title === reference);
    if (!paper) return [];
    const row = element("li");
    const displayTitle = language === "en" ? (paper.titleEn || paper.title) : title;
    row.append(paper.doi ? link(displayTitle, `https://doi.org/${paper.doi}`) : element("strong", "", displayTitle));
    return row;
  }));
  const granted = data.patents.filter(([, number]) => record.patents?.includes(number));
  addGroup(["相关发明专利", "Related invention patents"], [...granted, ...(record.patentPublications || [])]
    .map((item) => recordRow(item, { showDetails: false })));
  addGroup(["相关软件著作权", "Related software copyrights"], data.copyrights
    .filter(([, number]) => record.copyrights?.includes(number))
    .map((item) => recordRow(item, { softwareRecord: true, showDetails: false })));
  addGroup(["图件与技术成果", "Maps and technical outputs"], entryRows(record.other));

  section.append(groups);
  return section;
}

function renderDetail(project, topic) {
  const detail = byId("research-detail");
  const breadcrumb = element("nav", "detail-breadcrumb");
  breadcrumb.setAttribute("aria-label", text(["研究导航", "Research navigation"]));
  breadcrumb.append(routeLink(["研究地图", "Research map"], "top"));
  if (topic) {
    breadcrumb.append(element("span", "", "/"), routeLink(project.title, `region/${project.id}`));
  }
  const header = element("header", "detail-heading");
  if (!topic) header.append(element("p", "role", project.role));
  if (project.stage && topic) header.append(element("span", "detail-stage", project.stage));
  const title = element("h1", "", topic ? topic.title : project.title);
  title.id = "detail-title";
  title.tabIndex = -1;
  header.append(title, element("p", "detail-intro", topic?.overview || project.description));
  if (topic?.highlights?.length) header.append(highlightList(topic.highlights));
  detail.replaceChildren(breadcrumb, header);
  detail.setAttribute("aria-labelledby", title.id);

  if (!topic) {
    if (project.sampling) detail.append(samplingLocation(project.sampling));
    const directions = detailSection(["研究方向", "Research topics"]);
    const sampling = samplingLink(project);
    if (sampling) directions.append(sampling);
    directions.append(topicLinks(project, "detail-topics", true));
    detail.append(directions);
    if (project.regionalOutputs) detail.append(regionResearchRecord(project));
    return;
  }

  if (topic.sampling) detail.append(samplingLocation(topic.sampling));
  if (topic.methods?.length) {
    const structured = !Array.isArray(topic.methods[0]);
    const methods = detailSection(structured ? ["研究过程", "Research workflow"] : ["研究方法", "Research methods"]);
    const steps = element(structured ? "ol" : "ul", structured ? "detail-steps workflow-steps" : "detail-steps");
    steps.append(...topic.methods.map(methodStep));
    if (topic.workflowOverview) methods.append(workflowFigure(topic.workflowOverview));
    methods.append(steps);
    detail.append(methods);
  }
  if (topic.spectrum) detail.append(diagnosticBands(topic.spectrum));
  if (topic.progress) {
    const progress = detailSection(topic.progressTitle || ["研究进展", "Study progress"], "detail-progress");
    progress.append(element("p", "", topic.progress));
    detail.append(progress);
  }
  if (!topic.findings && topic.media?.length) detail.append(mediaSection(topic.media));
  const outputTitle = topic.outputTitle || (topic.findings
    ? ["结论与研究成果", "Conclusions and outputs"] : ["研究成果", "Research outputs"]);
  const outputs = detailSection(outputTitle, "detail-outputs");
  if (topic.findings?.length) {
    const findings = element("ul", "detail-steps study-findings");
    findings.append(...topic.findings.map((finding) => element("li", "", finding)));
    outputs.append(findings);
  }
  if (topic.validation?.length) {
    const validation = element("div", "study-validation");
    validation.append(element("h3", "", topic.validationTitle || ["分类与影像验证", "Classification and image validation"]),
      ...topic.validation.map(studyCard));
    outputs.append(validation);
  }
  if (topic.outputs?.length) {
    if (topic.findings) outputs.append(element("h3", "outcome-heading", topic.outputListTitle || ["光谱数据与论文", "Spectral data and publication"]));
    outputs.append(...topic.outputs.map(studyCard));
  } else if (!topic.findings?.length && !topic.validation?.length) {
    outputs.append(element("p", "detail-empty", project.stage
      ? ["专题处于筹备阶段。", "This topic is in preparation."]
      : ["相关成果材料待补。", "Research output materials to be added."]));
  }
  if (topic.relatedOutputs?.length) outputs.append(element("h3", "outcome-heading", topic.relatedOutputsTitle || ["相关专利与软著", "Related patents and software"]),
    ...topic.relatedOutputs.map(studyCard));
  if (topic.supportingProjects?.length) outputs.append(element("h3", "outcome-heading", ["支撑与后续项目", "Supporting and follow-on projects"]),
    ...topic.supportingProjects.map(studyCard));
  detail.append(outputs);
}

const routeSections = [...document.querySelectorAll("[data-view]")];

function renderSoftwareDetail(software) {
  const detail = byId("research-detail");
  const { guide } = window.getSoftwareDetails(software);
  const breadcrumb = element("nav", "detail-breadcrumb");
  breadcrumb.setAttribute("aria-label", text(["软件导航", "Software navigation"]));
  breadcrumb.append(routeLink(["软件开发", "Software development"], "portfolio/software"));

  const header = element("header", "detail-heading");
  const shortName = language === "en" && software.shortName;
  const title = element("h1", "", shortName || software.title);
  title.id = "detail-title";
  title.tabIndex = -1;
  header.append(title);
  if (shortName) header.append(element("p", "software-full-name", software.title));
  header.append(element("p", "detail-intro", guide.overview));
  const registration = data.copyrights.find(([, number, , record]) => number === software.registration && record);
  if (registration) {
    const [, number, registered, record] = registration;
    header.append(highlightList([
      [["软件著作权登记号", "Software copyright registration"], number],
      [["登记日期", "Registration date"], registered],
      [["开发完成日期", "Development completed"], record.completed],
    ]));
    header.append(element("p", "software-registration", [
      `著作权人 ${record.holder[0]} · ${record.certificate[0]}`,
      `Copyright holder: ${record.holder[1]} · ${record.certificate[1]}`,
    ]), element("p", "software-registration", [
      `开发人员 ${record.developers[0]}`,
      `Developers: ${record.developers[1]}`,
    ]));
  }

  const features = detailSection(["主要功能", "Main features"], "software-detail-features");
  features.append(window.renderSoftwareFeatures(software, { language, expanded: true }));

  const workflow = detailSection(["使用步骤", "Workflow"], "software-detail-workflow");
  workflow.append(element("p", "software-detail-preparation", guide.preparation));
  const steps = element("ol", "detail-steps workflow-steps");
  steps.append(...guide.steps.map(([title, detail]) => methodStep({ title, detail })));
  workflow.append(steps);

  const outputs = detailSection(["输出成果", "Deliverables"], "software-detail-outputs");
  outputs.append(...guide.outputs.map(([title, description]) => studyCard({ title, description })));
  detail.replaceChildren(breadcrumb, header, features, workflow, outputs);
  detail.setAttribute("aria-labelledby", title.id);

  if (guide.media?.length || software.demo) {
    const examples = detailSection(["界面与成果示例", "Interface and example outputs"], "software-detail-examples");
    const gallery = element("div", "media-collection");
    gallery.append(...(guide.media || []).map(fileCard));
    if (software.demo) gallery.append(softwareDemo(software));
    gallery.classList.toggle("wide-media", gallery.children.length === 1);
    examples.append(gallery);
    detail.append(examples);
  }
}

function renderView(navigate = false) {
  const [route, regionId, topicId, subsection] = window.location.hash.slice(1).split("/");
  const software = route === "software" ? data.software.find((item) => {
    const details = window.getSoftwareDetails(item);
    return details?.guide && details.id === regionId;
  }) : null;
  const project = data.projects.find((item) => item.id === regionId);
  const inDetail = (route === "region" || route === "topic") && project;
  const topic = route === "topic" && project ? topicsFor(project).find((item) => item.id === topicId) : null;
  if (route === "topic" && project && !topic) {
    history.replaceState(history.state, "", `#region/${project.id}`);
  }
  const pages = ["interests", "research", "portfolio", "publications", "experience"];
  const view = inDetail || software ? "detail" : pages.includes(route) ? route : "home";
  for (const section of routeSections) {
    section.hidden = section.dataset.view !== view;
    if (section.hidden) section.querySelectorAll("video").forEach((video) => video.pause());
  }
  byId("site-footer").hidden = view === "home";
  const currentNav = software ? "portfolio" : inDetail ? "research" : view === "home" ? "top" : view;
  for (const anchor of document.querySelectorAll(".site-nav nav a")) {
    if (anchor.parentElement.classList.contains(`${language}-only`) && anchor.hash === `#${currentNav}`) {
      anchor.setAttribute("aria-current", "page");
    } else {
      anchor.removeAttribute("aria-current");
    }
  }
  if (software) renderSoftwareDetail(software);
  else if (inDetail) renderDetail(project, topic);
  else byId("research-detail").replaceChildren();
  const pageTitle = text(software?.title || (inDetail ? topic?.title || project.title : ""));
  const siteTitle = text(["陈利 · 地质遥感与智能找矿", "Li Chen, PhD · Hyperspectral AI & Geological Intelligence Researcher"]);
  document.title = pageTitle ? `${pageTitle} · ${siteTitle}` : siteTitle;
  const destination = subsection === "sampling" && topic?.sampling ? byId("sampling-location")
    : route === "publications" && regionId === "projects" ? byId("project-funding")
    : route === "experience" && regionId === "contact" && language === "en" ? byId("contact") : null;
  if (destination) {
    destination.scrollIntoView({ block: "start", behavior: "instant" });
    if (navigate) destination.focus({ preventScroll: true });
  } else if (navigate) {
    window.scrollTo({ top: 0, behavior: "instant" });
    if (view === "detail") byId("detail-title").focus({ preventScroll: true });
  }
}

function renderProjects() {
  byId("research-highlights")?.replaceChildren(...data.researchHighlights.map((highlight) => {
    const card = element("article", "project-card research-highlight");
    const art = element("figure", "project-art");
    const image = element("img", "project-art-contain");
    image.src = highlight.image;
    image.alt = text(highlight.alt);
    image.loading = "lazy";
    art.append(image);
    const body = element("div", "project-body");
    const title = element("h3");
    title.append(routeLink(highlight.title, highlight.route));
    body.append(title, element("p", "", highlight.description));
    card.append(art, body);
    return card;
  }));
  byId("projects").replaceChildren(...data.projects.map((project) => {
    const card = element("article", "project-card");
    card.id = `project-${project.id}`;
    const art = element("figure", `project-art tone-${project.tone}`);
    const cover = project.cover || project.media.find((item) => item.type === "image");
    if (cover?.type === "video") {
      const play = element("button", "project-video-launch");
      play.type = "button";
      play.setAttribute("aria-label", text([`播放${cover.title[0]}`, `Play ${cover.title[1]}`]));
      const poster = element("img");
      poster.src = cover.poster;
      poster.alt = "";
      poster.loading = "lazy";
      play.append(poster, element("span", "", ["▶ 播放视频", "▶ Play video"]));
      play.addEventListener("click", () => {
        const video = mediaVideo(cover);
        play.replaceWith(video);
        video.focus({ preventScroll: true });
        video.play().catch(() => { /* Native controls remain available to retry. */ });
      });
      art.append(play);
    } else if (cover) {
      const image = element("img");
      image.src = cover.src;
      image.alt = text(cover.title);
      image.loading = "lazy";
      if (cover.contain) image.classList.add("project-art-contain");
      art.append(image);
    } else {
      art.append(element("span", "", ["项目图件待补", "Project figure to be added"]));
    }
    const body = element("div", "project-body");
    const topics = topicLinks(project, "project-topics");
    const button = routeLink(["项目详情", "Project details"], `region/${project.id}`, "button secondary");
    button.setAttribute("aria-label", `${button.textContent} · ${text(project.title)}`);
    body.append(element("p", "role", project.cardRole ?? project.role), element("h3", "", project.title),
      topics, button);
    card.append(art, body);
    return card;
  }));
}

let mapFocus = null;
const reducedMapMotion = matchMedia("(prefers-reduced-motion: reduce)");
const mapMotionButton = byId("map-motion");
let enableMapMotion = new URLSearchParams(window.location.search).get("map-motion") === "on";

function updateMapMotionButton() {
  mapMotionButton.hidden = !reducedMapMotion.matches;
  mapMotionButton.setAttribute("aria-pressed", String(enableMapMotion));
}

mapMotionButton.addEventListener("click", () => {
  enableMapMotion = !enableMapMotion;
  if (!enableMapMotion) clearMapFocus();
  updateMapMotionButton();
});
reducedMapMotion.addEventListener("change", () => {
  if (reducedMapMotion.matches && !enableMapMotion) clearMapFocus();
  updateMapMotionButton();
});
updateMapMotionButton();

function clearMapFocus() {
  if (!mapFocus) return;
  const { animation, camera, pin, selector, viewTransition } = mapFocus;
  mapFocus = null;
  viewTransition?.skipTransition();
  document.documentElement.classList.remove("region-transition");
  animation.cancel();
  camera.classList.remove("is-focusing");
  for (const link of [pin, selector]) link.classList.remove("is-target");
}

async function transitionToRegion(event, pin, selector, x, y) {
  const camera = byId("map-camera");
  if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey ||
      event.shiftKey || !camera.animate || (reducedMapMotion.matches && !enableMapMotion)) return;
  event.preventDefault();
  const root = document.documentElement;
  if (root.classList.contains("region-transition") || mapFocus?.pin === pin) return;
  const destination = event.currentTarget.hash;
  clearMapFocus();
  camera.classList.add("is-focusing");
  for (const link of [pin, selector]) link.classList.add("is-target");

  const zoom = 2;
  const panLimit = (zoom - 1) / 2;
  const pan = (position) => Math.max(-panLimit, Math.min(panLimit, (0.5 - position) * zoom)) * 100;
  const target = `translate(${pan(x)}%, ${pan(y)}%) scale(${zoom})`;
  const animation = camera.animate([
    { transform: "none", easing: "cubic-bezier(.24, .68, .26, 1)" },
    { transform: target, offset: 0.65 },
    { transform: target },
  ], { duration: 820, fill: "forwards" });
  const focus = { animation, camera, pin, selector };
  mapFocus = focus;
  const reached = await animation.finished.then(() => true, () => false);
  if (!reached || mapFocus !== focus) return;

  const navigate = () => {
    if (mapFocus !== focus || window.location.hash === destination) return;
    history.pushState(null, "", destination);
    renderView(true);
  };
  if (typeof document.startViewTransition !== "function") {
    navigate();
    byId("research-detail").animate([
      { opacity: .2, transform: "translateY(8px)" },
      { opacity: 1, transform: "none" },
    ], { duration: 260, easing: "ease-out" });
    clearMapFocus();
    return;
  }

  root.classList.add("region-transition");
  try {
    focus.viewTransition = document.startViewTransition(navigate);
    // Returning to the map can skip the snapshot before it becomes ready.
    focus.viewTransition.ready.catch(() => {});
    await focus.viewTransition.finished;
  } catch {
    navigate();
  } finally {
    if (mapFocus === focus) clearMapFocus();
  }
}

function renderMap() {
  const markers = byId("map-markers");
  const regions = byId("map-regions");
  const pins = [];
  const selectors = [];
  for (const project of data.projects) {
    const region = data.map.regions[project.id];
    if (!region) continue;
    const [x, y] = region.at;
    const placement = ["below", "right"].includes(region.labelPosition) ? ` label-${region.labelPosition}` : "";
    const route = `region/${project.id}`;
    const pin = routeLink("", route, "map-marker" + placement);
    const selector = routeLink(region.label, route);
    pin.style.setProperty("--map-x", `${x * 100}%`);
    pin.style.setProperty("--map-y", `${y * 100}%`);
    const dot = element("span", "map-dot");
    dot.setAttribute("aria-hidden", "true");
    pin.append(dot, element("span", "map-label", region.label));
    for (const anchor of [pin, selector]) {
      anchor.addEventListener("click", (event) => transitionToRegion(event, pin, selector, x, y));
    }
    pins.push(pin);
    selectors.push(selector);
  }
  markers.replaceChildren(...pins);
  regions.replaceChildren(...selectors);
}

function renderTabs(container, panel, labels, selected, select) {
  const tabs = labels.map((label, index) => {
    const button = element("button", "", label);
    button.type = "button";
    button.id = `${container.id}-${index}`;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-controls", panel.id);
    button.setAttribute("aria-selected", String(index === selected));
    button.tabIndex = index === selected ? 0 : -1;
    button.addEventListener("click", () => select(index, true));
    button.addEventListener("keydown", (event) => {
      const destinations = {
        ArrowRight: (index + 1) % labels.length, ArrowDown: (index + 1) % labels.length,
        ArrowLeft: (index + labels.length - 1) % labels.length,
        ArrowUp: (index + labels.length - 1) % labels.length, Home: 0, End: labels.length - 1,
      };
      if (!(event.key in destinations)) return;
      event.preventDefault();
      select(destinations[event.key], true);
    });
    return button;
  });
  container.replaceChildren(...tabs);
  panel.setAttribute("aria-labelledby", tabs[selected].id);
  return tabs[selected];
}

function renderMethods(focus = false) {
  const panel = byId("method-panel");
  const activeTab = renderTabs(byId("method-tabs"), panel, data.methods.map((method) => method.title),
    methodIndex, (index) => { methodIndex = index; renderMethods(true); });
  const method = data.methods[methodIndex];
  const diagrams = element("div", "strata");
  diagrams.setAttribute("aria-hidden", "true");
  for (let index = 0; index < 24; index++) {
    const bar = element("i", Math.floor(index / 6) === methodIndex ? "active" : "");
    const height = 25 + 66 * Math.abs(Math.sin(index * .37 + .8) * Math.cos(index * .09 + .3));
    bar.style.setProperty("--height", `${height}%`);
    bar.style.setProperty("--delay", `${index * 10}ms`);
    diagrams.append(bar);
  }
  panel.replaceChildren(element("h3", "", method.title), element("p", "", method.detail), diagrams);
  if (focus) activeTab.focus();
}

function renderPortfolio() {
  byId("media-panel").replaceChildren(...data.software.map(softwareCard));
}

function renderPapers(focus = false) {
  const filters = paperFilters.filter(({ id }) => language === "en" || id !== "selected");
  if (!filters[paperIndex]) paperIndex = 0;
  const buttons = filters.map((filter, index) => {
    const button = element("button", "", filter.label);
    button.type = "button";
    button.setAttribute("aria-pressed", String(paperIndex === index));
    button.addEventListener("click", () => { paperIndex = index; renderPapers(true); });
    return button;
  });
  byId("paper-filters").replaceChildren(...buttons);
  const filter = filters[paperIndex].id;
  const kept = papers.filter((paper) => {
    if (filter === "all") return true;
    if (filter === "selected") return paper.selected;
    return paper.first === (filter === "first");
  });
  byId("papers").replaceChildren(...kept.map((paper) => {
    const item = element("article", "paper");
    const content = element("div");
    const displayTitle = language === "en" && paper.titleEn ? paper.titleEn : paper.title;
    const meta = element("p", "paper-meta");
    const authorRole = paper.first ? ["第一作者", "First author"] : ["合作作者", "Co-author"];
    meta.append(element("span", "byline", authorRole),
      ` · ${text(paper.journal)} · ${paper.year} · ${paper.authors}`);
    content.append(element("h3", "paper-title", displayTitle), meta);
    item.append(content);
    if (paper.doi) item.append(link("DOI", `https://doi.org/${paper.doi}`));
    return item;
  }));
  if (focus) buttons[paperIndex].focus();
}

function recordRow([title, number, date], { softwareRecord = false, showDetails = true } = {}) {
  const row = element("li");
  const software = softwareRecord ? data.software.find((item) => item.registration === number) : null;
  const details = software && window.getSoftwareDetails(software);
  row.append(details ? routeLink(title, `software/${details.id}`) : text(title));
  if (showDetails) row.append(element("small", "", [number, date].filter(Boolean).join(" · ")));
  return row;
}

function renderRecords(items, id) {
  byId(id).replaceChildren(...items.map((item) => recordRow(item, { softwareRecord: id === "copyrights" })));
}

function renderProjectFunding() {
  const showAmounts = language === "zh";
  const columns = [
    ["项目或课题", "Project or subproject"],
    ["执行期", "Project period"],
  ];
  if (showAmounts) columns.push("经费（万元）");
  const tables = (window.PROJECT_FUNDING || []).map(({ title, projects }) => {
    const table = element("table", "funding-table");
    const caption = element("caption", "", title);
    const heading = element("tr");
    for (const label of columns) {
      const cell = element("th", "", label);
      cell.scope = "col";
      heading.append(cell);
    }
    const head = element("thead");
    head.append(heading);
    const body = element("tbody");
    for (const project of projects) {
      const row = element("tr");
      const name = element("th", "funding-project");
      name.scope = "row";
      name.append(element("strong", "", project.title));
      const context = [project.number, text(project.program)].filter(Boolean).join(" · ");
      if (context) name.append(element("span", "funding-project-reference", context));
      if (project.outcome) name.append(element("span", "funding-project-outcome", project.outcome));

      row.append(name);
      const fields = [["funding-period", columns[1], element("span", "", project.period)]];
      if (showAmounts) {
        fields.push(["funding-amount", columns[2], element("strong", "", project.amount ?? "—")]);
      }
      for (const [className, label, value] of fields) {
        const cell = element("td", className);
        const field = element("span", "funding-field", label);
        field.setAttribute("aria-hidden", "true");
        cell.append(field, value);
        row.append(cell);
      }
      body.append(row);
    }
    table.append(caption, head, body);
    return table;
  });
  byId("project-funding-groups").replaceChildren(...tables);
}

function renderPage() {
  renderMap();
  renderProjects();
  renderMethods();
  renderPortfolio();
  renderPapers();
  renderProjectFunding();
  renderRecords(data.patents, "patents");
  renderRecords(data.copyrights, "copyrights");
  byId("timeline").replaceChildren(...data.experience.map(([period, institute, role]) => {
    const entry = element("article");
    const words = element("div");
    words.append(element("h3", "", institute), element("p", "", role));
    entry.append(element("strong", "", period), words);
    return entry;
  }));
  renderView();
}

function languageUrl(entry) {
  const url = new URL(entry.href);
  url.search = location.search;
  url.searchParams.delete("lang");
  url.hash = location.hash;
  return url.href;
}

const languageLinks = [...document.querySelectorAll(".language a[data-language]")];
const requestedLanguage = new URLSearchParams(location.search).get("lang");
const languageRedirect = languageLinks.find((entry) =>
  entry.dataset.language === requestedLanguage && requestedLanguage !== language);
if (languageRedirect) {
  location.replace(languageUrl(languageRedirect));
} else {
  const updateLanguageLinks = () => {
    for (const entry of languageLinks) entry.href = languageUrl(entry);
  };
  renderPage();
  updateLanguageLinks();
  window.addEventListener("hashchange", () => {
    clearMapFocus();
    renderView(true);
    updateLanguageLinks();
  });
}
document.querySelector(".skip").addEventListener("click", (event) => {
  event.preventDefault();
  byId("main").focus();
});
