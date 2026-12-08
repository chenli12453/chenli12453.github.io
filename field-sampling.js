"use strict";

function fieldPhoto(media, title) {
  const photo = link(title, media.src, "field-photo");
  const image = element("img");
  image.src = media.src;
  image.alt = text(title);
  image.loading = "lazy";
  photo.replaceChildren(image, element("span", "", title));
  return photo;
}

function fieldSampleBrowser(samples, basemap) {
  const view = element("div", "sample-browser");
  const label = element("label", "sample-selector", ["采样编号", "Sample ID"]);
  const select = element("select");
  label.append(select);
  const plot = element("div", "sample-point-map");
  plot.setAttribute("role", "group");
  plot.setAttribute("aria-label", text(["采样点分布示意", "Sampling location diagram"]));
  if (basemap?.src) {
    plot.classList.add("has-field-basemap");
    plot.style.aspectRatio = `${basemap.width} / ${basemap.height}`;
    plot.style.backgroundImage = `url("${basemap.src}")`;
  }
  const detail = element("div", "sample-details");
  const buttons = [];
  const positions = new Map();
  const north = element("span", "map-north", "N");
  north.setAttribute("aria-hidden", "true");
  plot.append(north);

  function show(index) {
    const sample = samples[index];
    select.value = String(index);
    for (const [number, dot] of buttons) dot.setAttribute("aria-pressed", String(number === index));
    const info = element("dl", "sample-facts");
    const addFact = (name, value) => {
      if (value) info.append(element("dt", "", name), element("dd", "", value));
    };
    if (Number.isFinite(sample.elevation)) addFact(["记录海拔", "Recorded elevation"], `${sample.elevation} m`);
    addFact(["野外定名", "Field identification"], sample.lithology);
    addFact(["镜下定名", "Thin-section identification"], sample.microscopy);
    detail.replaceChildren(element("h4", "", sample.id));
    if (info.hasChildNodes()) detail.append(info);
    const selected = positions.get(index);
    if (selected) {
      const { clientWidth, clientHeight } = plot;
      const width = clientWidth || 600;
      const height = clientHeight || 370;
      const nearby = [...positions].filter(([number, point]) => number !== index &&
        Math.hypot((point[0] - selected[0]) * width / 100, (point[1] - selected[1]) * height / 100) <= 15);
      if (nearby.length) {
        const alternatives = element("div", "neighbor-samples");
        alternatives.append(element("span", "", ["附近采样点", "Nearby samples"]));
        for (const [number] of nearby.slice(0, 6)) {
          const candidate = element("button", "", samples[number].id);
          candidate.type = "button";
          candidate.addEventListener("click", () => {
            show(number);
            select.focus({ preventScroll: true });
          });
          alternatives.append(candidate);
        }
        detail.append(alternatives);
      }
    }
    if (!selected) {
      detail.append(element("p", "", ["此样点位于当前图幅之外。", "This sample is outside the displayed map area."]));
    }
    if (sample.photos?.length) {
      const photos = element("div", "field-photo-list sample-photo-list");
      photos.append(...sample.photos.map((photo) => fieldPhoto(photo,
        photo.title || (photo.kind === "specimen" ? ["手标本", "Hand specimen"] : ["野外采样照片", "Field photograph"]))));
      detail.append(photos);
    } else {
      detail.append(element("p", "", ["此点有采样记录，照片待核对。", "A sampling record is available for this point."]));
    }
  }

  samples.forEach((sample, index) => {
    const option = element("option", "", sample.id);
    option.value = String(index);
    select.append(option);
    const point = basemap?.points[sample.id] || sample.position;
    if (!point) return;
    const dot = element("button", "sample-point");
    dot.type = "button";
    dot.title = sample.id;
    dot.tabIndex = -1;
    dot.setAttribute("aria-label", sample.id);
    dot.style.left = `${point[0]}%`;
    dot.style.top = `${point[1]}%`;
    dot.addEventListener("click", () => show(index));
    buttons.push([index, dot]);
    positions.set(index, point);
    plot.append(dot);
  });
  select.addEventListener("change", () => show(Number(select.value)));
  view.append(label, plot);
  const firstPhoto = samples.findIndex((sample, index) => sample.photos?.length && positions.has(index));
  show(Math.max(0, firstPhoto));
  return { view, detail };
}
