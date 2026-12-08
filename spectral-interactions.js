"use strict";

function researchSequence(id, stages, paint) {
  const group = element("div", "research-sequence");
  const controls = element("div", "sequence-controls");
  const tabs = element("div", "segmented sequence-tabs");
  tabs.id = `${id}-tabs`;
  tabs.setAttribute("role", "tablist");
  tabs.setAttribute("aria-label", text(["演示步骤", "Demonstration steps"]));
  const play = element("button", "button secondary sequence-play", ["播放", "Play"]);
  play.type = "button";
  const panel = element("div", "sequence-panel");
  panel.id = `${id}-panel`;
  panel.setAttribute("role", "tabpanel");
  panel.tabIndex = 0;
  const labels = stages.map((stage) => stage.title);
  let active = 0;
  let timer = null;

  function stop() {
    clearInterval(timer);
    timer = null;
    play.textContent = text(["播放", "Play"]);
    play.setAttribute("aria-pressed", "false");
  }

  function select(index, focus = false) {
    active = index;
    const tab = renderTabs(tabs, panel, labels, active, (next, focusTab) => {
      stop();
      select(next, focusTab);
    });
    panel.replaceChildren(paint(stages[active], active), element("p", "sequence-explanation", stages[active].detail));
    if (focus) tab.focus();
  }

  play.addEventListener("click", () => {
    if (timer !== null) {
      stop();
      return;
    }
    if (active === stages.length - 1) select(0);
    play.textContent = text(["暂停", "Pause"]);
    play.setAttribute("aria-pressed", "true");
    timer = setInterval(() => {
      if (!group.isConnected || active === stages.length - 1) stop();
      else select(active + 1);
    }, 2600);
  });
  stop();
  select(0);
  controls.append(tabs, play);
  group.append(controls, panel);
  return group;
}

function chartSvg(viewBox, label) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", viewBox);
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", text(label));
  function add(tag, attributes, content) {
    const node = document.createElementNS(svg.namespaceURI, tag);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    if (content !== undefined) node.textContent = content;
    svg.append(node);
    return node;
  }
  return { svg, add };
}

function absorptionAnimation(specimen) {
  const stages = [
    { title: ["原始反射率", "Reflectance"], detail: ["从同一件实测岩样的反射率曲线开始，放大约 2200 nm 附近的吸收特征。", "Start with the measured reflectance of one specimen and zoom in on the absorption feature near 2200 nm."] },
    { title: ["确定包络线", "Continuum"], detail: ["用吸收谷上方的包络线表示光谱背景，比较实测曲线和参考线。", "Use the upper continuum as the spectral background and compare it with the measured curve."] },
    { title: ["去包络线", "Continuum removal"], detail: ["逐波长用反射率除以对应包络线值，将背景归一到 1，突出吸收谷。", "Divide reflectance by the continuum at each wavelength to normalise the background to 1 and expose the absorption minimum."] },
    { title: ["位置与深度", "Position and depth"], detail: ["在着色的诊断区间中寻找谷底。谷底对应吸收位置，谷底到参考线的垂直距离给出吸收深度。", "Find the minimum within the shaded diagnostic interval. Its wavelength gives the position, and its distance below the reference gives the depth."] },
    { title: ["宽度与面积", "Width and area"], detail: ["在半深度处量取两侧交点之间的波长距离。对吸收谷左右两部分积分，可比较吸收面积及不对称性。", "Measure the distance between crossings at half depth. Integrate the two sides of the trough to compare absorption area and asymmetry."] },
  ];
  return researchSequence("absorption-demo", stages, (stage, index) => {
    const { svg, add } = chartSvg("0 0 580 236", stage.title);
    svg.classList.add("absorption-chart");
    const { start, raw, envelope, cr, minimum, shoulders, halfDepth, halfWidth } = specimen;
    const normalised = index >= 2;
    const series = normalised ? cr : raw;
    const end = start + raw.length - 1;
    const minValue = Math.floor((Math.min(...series) - .008) * 50) / 50;
    const maxValue = normalised ? 1 : Math.ceil(Math.max(...envelope) * 50) / 50;
    const x = (value) => 57 + 495 * (value - start) / (end - start);
    const y = (value) => 197 - 162 * (value - minValue) / (maxValue - minValue);
    const coords = (values, first = start) => values.map((value, i) => `${x(first + i).toFixed(2)},${y(value).toFixed(2)}`).join(" ");
    if (index === 3) add("rect", { x: x(2195), y: 35, width: x(2210) - x(2195), height: 162, class: "spectral-window" });
    for (const value of [minValue, (minValue + maxValue) / 2, maxValue]) {
      add("line", { x1: 57, y1: y(value), x2: 552, y2: y(value), class: "spectral-grid" });
      add("text", { x: 48, y: y(value) + 4, "text-anchor": "end" }, value.toFixed(2));
    }
    for (const value of [start, 2180, 2220, end]) {
      add("text", { x: x(value), y: 216, "text-anchor": "middle" }, value);
    }
    add("text", { x: 57, y: 20 }, text(normalised ? ["连续统去除后反射率", "Continuum-removed reflectance"] : ["反射率", "Reflectance"]));
    add("text", { x: 552, y: 232, "text-anchor": "end" }, text(["波长（nm）", "Wavelength (nm)"]));
    if (index === 4) {
      const [left, right] = shoulders;
      add("polygon", { points: `${x(left)},${y(1)} ${coords(series.slice(left - start, right - start + 1), left)} ${x(right)},${y(1)}`, class: "absorption-area" });
    }
    if (index === 1) add("polyline", { points: coords(envelope), class: "spectral-barren" });
    add("polyline", { points: coords(series), class: "spectral-mineralised" });
    if (index === 3) {
      add("line", { x1: x(minimum), y1: y(1), x2: x(minimum), y2: y(cr[minimum - start]), class: "absorption-guide" });
      add("circle", { cx: x(minimum), cy: y(cr[minimum - start]), r: 4, fill: "#1c617b" });
      add("text", { x: x(minimum) + 8, y: y(cr[minimum - start]) + 13 }, `${minimum} nm`);
    }
    if (index === 4) {
      const [left, right] = halfWidth;
      add("line", { x1: x(left), y1: y(halfDepth), x2: x(right), y2: y(halfDepth), class: "absorption-guide" });
      for (const edge of halfWidth) add("circle", { cx: x(edge), cy: y(halfDepth), r: 3, fill: "#1c617b" });
      add("text", { x: (x(left) + x(right)) / 2, y: y(halfDepth) - 10, "text-anchor": "middle" }, `FWHM ${(right - left).toFixed(1)} nm`);
    }
    return svg;
  });
}

function reportFigureSequence(stages, id = "local-feature-demo") {
  return researchSequence(id, stages, (stage) => {
    const figureTitle = stage.alt || stage.title;
    const view = link(figureTitle, stage.src, "sequence-image");
    const image = element("img");
    image.src = stage.src;
    image.alt = text(figureTitle);
    view.replaceChildren(image);
    return view;
  });
}

function pcaProjection(points, stage) {
  const { svg, add } = chartSvg("0 0 600 384",
    ["含矿与不含矿伟晶岩训练样本的三维主成分示意", "Three-dimensional principal-component view of pegmatite training samples"]);
  svg.classList.add("pca-chart");
  const project = ([x, y, z]) => [300 + 130 * x + 85 * y, 183 + 41 * x - 43 * y - 92 * z];
  const position = (xyz) => project(xyz).map((value) => value.toFixed(2)).join(",");
  const line = (start, end, className) =>
    add("polyline", { points: `${position(start)} ${position(end)}`, class: className });
  for (const edge of [
    [[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1]],
    [[-1,-1,-1],[-1,1,-1],[-1,1,1],[-1,-1,1]],
    [[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]],
  ]) add("polygon", { points: edge.map(position).join(" "), class: "pca-plane" });
  for (const value of [-1, -.5, 0, .5, 1]) {
    line([value,-1,-1],[value,1,-1],"pca-grid");
    line([-1,value,-1],[1,value,-1],"pca-grid");
    line([-1,1,value],[1,1,value],"pca-grid");
    line([value,1,-1],[value,1,1],"pca-grid");
    line([-1,-1,value],[-1,1,value],"pca-grid");
    line([-1,value,-1],[-1,value,1],"pca-grid");
  }
  for (const edge of [
    [[-1,-1,-1],[1,-1,-1]],
    [[1,-1,-1],[1,1,-1]],
    [[-1,-1,-1],[-1,-1,1]],
  ]) line(...edge,"pca-axis");
  for (const [label, x, y] of [["PC1",204,344],["PC2",444,328],["PC3",58,180]]) {
    add("text", { x, y }, label);
  }
  const dimensions = ["x", "y", "z"].map((axis) => {
    const values = points.map((point) => point[axis]);
    const low = Math.min(...values);
    const high = Math.max(...values);
    return { axis, center: (low + high) / 2, scale: Math.max((high - low) / 1.78, .001) };
  });
  const projected = points.map((point) => ({
    ...point,
    coordinates: dimensions.map(({ axis, center, scale }) => (point[axis] - center) / scale),
  }));
  const originals = projected.filter((point) => !point.synthetic);
  if (stage >= 1) {
    for (const group of [0, 1]) {
      const members = originals.filter((point) => point.group === group);
      if (members.length < 2) continue;
      const center = dimensions.map((_, axis) => members.reduce((sum, point) => sum + point.coordinates[axis], 0) / members.length);
      const radius = dimensions.map((_, axis) => {
        const variance = members.reduce((sum, point) => sum + (point.coordinates[axis] - center[axis]) ** 2, 0) / members.length;
        return Math.min(1 - Math.abs(center[axis]), Math.max(1.9 * Math.sqrt(variance), .035));
      });
      for (const [plane, first, second] of [[0,1,2],[1,2,0],[2,0,1]]) {
        for (const slice of [-.55, 0, .55]) {
          const outline = Array.from({ length: 49 }, (_, index) => {
            const angle = index * Math.PI / 24;
            const coordinates = [...center];
            const factor = Math.sqrt(1 - slice ** 2);
            coordinates[plane] += slice * radius[plane];
            coordinates[first] += Math.cos(angle) * radius[first] * factor;
            coordinates[second] += Math.sin(angle) * radius[second] * factor;
            return position(coordinates);
          }).join(" ");
          add("polyline", { points: outline, class: `pca-ellipse pca-group-${group}` });
        }
      }
    }
  }
  const visible = (stage === 2 ? projected : originals)
    .sort((a, b) => b.coordinates[1] - a.coordinates[1]);
  visible.forEach((point, index) => {
    const [cx, cy] = project(point.coordinates);
    add("circle", { cx, cy, r: point.synthetic ? 3.8 : 4.4,
      class: `pca-point pca-group-${point.group}${point.synthetic ? " pca-synthetic" : ""}`,
      style: point.synthetic ? `--point-delay:${(index % 24) * 26}ms` : "",
    });
  });
  return svg;
}

function pcaAugmentationDemo(data, source) {
  const section = element("div", "pca-demo");
  const heading = element("div", "pca-heading");
  heading.append(element("h4", "", data.illustrative ? ["PCA 数据增强示意", "PCA augmentation schematic"]
    : ["PCA 训练样本增强", "PCA training-sample augmentation"]));
  if (source) heading.append(link(["查看答辩原图", "View the defence figure"], source, "case-paper"));
  section.append(heading);
  const demos = [
    { title: ["原始样本", "Original samples"], detail: ["把两类训练样本投影到前三个主成分，实心点保留原有类别。", "Project the two training classes onto their first three principal components. Solid points retain the original class labels."] },
    { title: ["主成分分布", "PCA distribution"], detail: ["观察两类样本在主成分空间中的散布。网状椭球示意各方向上的变异幅度。", "Inspect how the two groups vary in principal-component space. Wireframe ellipsoids illustrate variation along each direction."] },
    { title: ["生成增强样本", "Generate additional samples"], detail: ["沿主成分方向对训练光谱加入与方差相关的扰动，保留类别标签。空心点表示生成的样本。", "Perturb training spectra in principal-component directions according to variance. Hollow points represent generated samples with their class labels retained."] },
  ];
  section.append(researchSequence("pca-augmentation", demos, (_, stage) => pcaProjection(data.points, stage)));
  const legend = element("div", "pca-legend");
  legend.append(
    element("span", "pca-label pca-group-1", ["含矿伟晶岩", "Mineralised pegmatite"]),
    element("span", "pca-label pca-group-0", ["不含矿伟晶岩", "Barren pegmatite"]),
    element("span", "pca-label pca-hollow", ["生成样本", "Generated sample"]),
  );
  section.append(legend);
  if (data.illustrative) section.append(element("p", "pca-scope",
    ["图中点云为数据增强方法示意。下方 ROC 曲线为研究实验结果。", "The point clouds illustrate the augmentation method. The ROC curves below show the study's experimental results."]));
  return section;
}
