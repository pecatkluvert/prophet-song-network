(() => {
  const rawData = window.PROPHET_SONG_DATA || {};
  const factions = Array.isArray(rawData.factions) ? rawData.factions : [];
  const nodes = Array.isArray(rawData.nodes) ? rawData.nodes : [];
  const links = Array.isArray(rawData.links) ? rawData.links : [];
  const timeline = Array.isArray(rawData.timeline) ? rawData.timeline : [];

  if (!window.d3 || nodes.length === 0) {
    return;
  }

  const fallbackColor = "#94a3b8";
  const factionMap = new Map(factions.map((f) => [f.id, f]));
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));

  const svg = d3.select("#networkSvg");
  const filterBar = document.getElementById("factionFilters");
  const searchInput = document.getElementById("searchInput");
  const resetViewBtn = document.getElementById("resetViewBtn");

  const tabDetail = document.getElementById("tabDetail");
  const tabTimeline = document.getElementById("tabTimeline");
  const detailContent = document.getElementById("detailContent");
  const timelineContent = document.getElementById("timelineContent");
  const timelineList = document.getElementById("timelineList");

  const activeFactions = new Set(factions.map((f) => f.id));
  let selectedId = nodeMap.has("eilish") ? "eilish" : nodes[0].id;
  let activeTimelineId = null;
  let timelineHighlightSet = new Set();
  let query = "";

  const viewport = svg.append("g");
  const groupLayer = viewport.append("g");
  const linkLayer = viewport.append("g");
  const linkLabelLayer = viewport.append("g");
  const nodeLayer = viewport.append("g");
  const nodeLabelLayer = viewport.append("g");

  const zoom = d3.zoom()
    .scaleExtent([0.4, 2.8])
    .on("zoom", (event) => {
      viewport.attr("transform", event.transform);
    });

  svg.call(zoom);

  function getSize() {
    const rect = svg.node()?.getBoundingClientRect();
    return { width: rect?.width || 900, height: rect?.height || 620 };
  }

  function getFactionInfo(factionId) {
    return factionMap.get(factionId) || { label: factionId || "Lainnya", color: fallbackColor };
  }

  function endpointId(endpoint) {
    return typeof endpoint === "object" && endpoint !== null ? endpoint.id : endpoint;
  }

  function buildClusterCenters(w, h) {
    const centers = new Map();
    const cx = w / 2;
    const cy = h / 2;
    const radiusX = Math.min(w * 0.31, 300);
    const radiusY = Math.min(h * 0.31, 220);

    const nonCore = factions.filter((f) => f.id !== "keluarga-inti");
    if (factionMap.has("keluarga-inti")) {
      centers.set("keluarga-inti", { x: cx, y: cy });
    }

    nonCore.forEach((faction, idx) => {
      const angle = (idx / Math.max(nonCore.length, 1)) * Math.PI * 2 - Math.PI / 2;
      centers.set(faction.id, {
        x: cx + Math.cos(angle) * radiusX,
        y: cy + Math.sin(angle) * radiusY
      });
    });

    return centers;
  }

  let { width, height } = getSize();
  let clusterCenters = buildClusterCenters(width, height);

  function getClusterCenter(factionId) {
    return clusterCenters.get(factionId) || { x: width / 2, y: height / 2 };
  }

  function isSameFactionLink(l) {
    const s = nodeMap.get(endpointId(l.source));
    const t = nodeMap.get(endpointId(l.target));
    return s && t && s.faction === t.faction;
  }

  function switchTab(tab) {
    const isDetail = tab === "detail";
    tabDetail?.classList.toggle("active", isDetail);
    tabDetail?.setAttribute("aria-selected", String(isDetail));
    tabTimeline?.classList.toggle("active", !isDetail);
    tabTimeline?.setAttribute("aria-selected", String(!isDetail));

    if (detailContent) {
      detailContent.hidden = !isDetail;
      detailContent.classList.toggle("active", isDetail);
    }
    if (timelineContent) {
      timelineContent.hidden = isDetail;
      timelineContent.classList.toggle("active", !isDetail);
    }
  }

  tabDetail?.addEventListener("click", () => switchTab("detail"));
  tabTimeline?.addEventListener("click", () => switchTab("timeline"));

  function renderFilterChips() {
    if (!filterBar) return;
    filterBar.innerHTML = "";
    factions.forEach((faction) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `chip ${activeFactions.has(faction.id) ? "active" : ""}`;
      btn.innerHTML = `<span class="chip-dot" style="background:${faction.color || fallbackColor}"></span>${faction.label}`;
      btn.addEventListener("click", () => {
        if (activeFactions.has(faction.id) && activeFactions.size > 1) {
          activeFactions.delete(faction.id);
        } else {
          activeFactions.add(faction.id);
        }
        renderFilterChips();
        updateHighlight();
      });
      filterBar.appendChild(btn);
    });
  }

  function isNodeVisible(node) {
    if (!node) return false;
    if (factions.length > 0 && !activeFactions.has(node.faction)) return false;
    if (!query) return true;
    const haystack = `${node.name || ""} ${node.role || ""} ${node.status || ""} ${node.summary || ""}`.toLowerCase();
    return haystack.includes(query);
  }

  const simulation = d3.forceSimulation(nodes)
    .force(
      "link",
      d3.forceLink(links)
        .id((d) => d.id)
        .distance((l) => (isSameFactionLink(l) ? 74 : 165))
        .strength((l) => (isSameFactionLink(l) ? 0.65 : 0.14))
    )
    .force("charge", d3.forceManyBody().strength(-250))
    .force("x", d3.forceX((d) => getClusterCenter(d.faction).x).strength(0.28))
    .force("y", d3.forceY((d) => getClusterCenter(d.faction).y).strength(0.28))
    .force("collide", d3.forceCollide().radius((d) => (d.importance || 12) + 18));

  const groupHulls = groupLayer
    .selectAll("g.cluster-group")
    .data(factions)
    .join("g")
    .attr("class", "cluster-group");

  groupHulls
    .append("circle")
    .attr("fill", (d) => d.color || fallbackColor)
    .attr("fill-opacity", 0.06)
    .attr("stroke", (d) => d.color || fallbackColor)
    .attr("stroke-opacity", 0.28)
    .attr("stroke-width", 1.2)
    .attr("stroke-dasharray", "5,4");

  groupHulls
    .append("text")
    .attr("text-anchor", "middle")
    .attr("fill", (d) => d.color || fallbackColor)
    .attr("font-size", "11px")
    .attr("font-weight", "600")
    .attr("opacity", 0.85)
    .style("pointer-events", "none")
    .text((d) => d.label);

  const linkEls = linkLayer
    .selectAll("line")
    .data(links)
    .join("line")
    .attr("stroke", "#475569")
    .attr("stroke-width", 1.5);

  const linkLabelEls = linkLabelLayer
    .selectAll("text")
    .data(links)
    .join("text")
    .attr("class", "link-label")
    .attr("text-anchor", "middle")
    .text((d) => d.type || "");

  const nodeEls = nodeLayer
    .selectAll("circle")
    .data(nodes)
    .join("circle")
    .attr("r", (d) => d.importance || 12)
    .attr("fill", (d) => getFactionInfo(d.faction).color)
    .attr("stroke", "#0f1318")
    .attr("stroke-width", 2)
    .style("cursor", "pointer")
    .on("click", (_, d) => {
      if (!isNodeVisible(d)) return;
      activeTimelineId = null;
      timelineHighlightSet.clear();
      selectedId = d.id;
      renderTimeline();
      renderDetail(d);
      switchTab("detail");
      updateHighlight();
    })
    .call(
      d3.drag()
        .on("start", (event, d) => {
          if (!isNodeVisible(d)) return;
          if (!event.active) simulation.alphaTarget(0.28).restart();
          d.fx = d.x;
          d.fy = d.y;
        })
        .on("drag", (event, d) => {
          if (!isNodeVisible(d)) return;
          d.fx = event.x;
          d.fy = event.y;
        })
        .on("end", (event, d) => {
          if (!event.active) simulation.alphaTarget(0);
          d.fx = null;
          d.fy = null;
        })
    );

  const nodeLabelEls = nodeLabelLayer
    .selectAll("text")
    .data(nodes)
    .join("text")
    .attr("class", "node-label")
    .attr("text-anchor", "middle")
    .attr("dy", (d) => (d.importance || 12) + 13)
    .text((d) => d.name || d.id);

  function updateHighlight() {
    const isTimelineMode = activeTimelineId !== null && timelineHighlightSet.size > 0;
    const connected = new Set();

    if (isTimelineMode) {
      timelineHighlightSet.forEach((id) => connected.add(id));
    } else if (selectedId) {
      connected.add(selectedId);
      links.forEach((l) => {
        const s = endpointId(l.source);
        const t = endpointId(l.target);
        if (s === selectedId) connected.add(t);
        if (t === selectedId) connected.add(s);
      });
    }

    groupHulls.attr("opacity", (f) => (activeFactions.has(f.id) ? 1 : 0.12));

    nodeEls
      .attr("opacity", (d) => {
        if (!isNodeVisible(d)) return 0.1;
        return connected.size > 0 && !connected.has(d.id) ? 0.2 : 1;
      })
      .style("pointer-events", (d) => (isNodeVisible(d) ? "auto" : "none"))
      .attr("stroke", (d) => {
        if (isTimelineMode && timelineHighlightSet.has(d.id)) return "#fbbf24";
        return d.id === selectedId && !isTimelineMode ? "#ffffff" : "#0f1318";
      })
      .attr("stroke-width", (d) => {
        if (isTimelineMode && timelineHighlightSet.has(d.id)) return 3.2;
        return d.id === selectedId && !isTimelineMode ? 3.2 : 2;
      });

    nodeLabelEls.attr("opacity", (d) => {
      if (!isNodeVisible(d)) return 0.1;
      return connected.size > 0 && !connected.has(d.id) ? 0.2 : 1;
    });

    linkEls
      .attr("stroke", (l) => {
        const s = endpointId(l.source);
        const t = endpointId(l.target);
        if (isTimelineMode) {
          return timelineHighlightSet.has(s) && timelineHighlightSet.has(t) ? "#fbbf24" : "#475569";
        }
        return s === selectedId || t === selectedId ? "#f8fafc" : "#475569";
      })
      .attr("stroke-opacity", (l) => {
        const s = endpointId(l.source);
        const t = endpointId(l.target);
        if (!isNodeVisible(nodeMap.get(s)) || !isNodeVisible(nodeMap.get(t))) return 0.05;
        if (isTimelineMode) {
          return timelineHighlightSet.has(s) && timelineHighlightSet.has(t) ? 0.9 : 0.12;
        }
        return s === selectedId || t === selectedId ? 0.95 : 0.22;
      })
      .attr("stroke-width", (l) => {
        const s = endpointId(l.source);
        const t = endpointId(l.target);
        if (isTimelineMode) {
          return timelineHighlightSet.has(s) && timelineHighlightSet.has(t) ? 2.4 : 1.2;
        }
        return s === selectedId || t === selectedId ? 2.4 : 1.3;
      });

    linkLabelEls.attr("opacity", (l) => {
      const s = endpointId(l.source);
      const t = endpointId(l.target);
      if (!isNodeVisible(nodeMap.get(s)) || !isNodeVisible(nodeMap.get(t))) return 0;
      if (isTimelineMode) {
        return timelineHighlightSet.has(s) && timelineHighlightSet.has(t) ? 1 : 0;
      }
      return s === selectedId || t === selectedId ? 1 : 0;
    });
  }

  function renderDetail(node) {
    if (!node || !detailContent) return;
    const faction = getFactionInfo(node.faction);
    const relations = links
      .filter((l) => endpointId(l.source) === node.id || endpointId(l.target) === node.id)
      .map((l) => {
        const otherId = endpointId(l.source) === node.id ? endpointId(l.target) : endpointId(l.source);
        return { other: nodeMap.get(otherId), type: l.type, detail: l.detail };
      })
      .filter((item) => Boolean(item.other));

    detailContent.innerHTML = "";

    const badges = document.createElement("div");
    badges.className = "badge-row";

    const factionBadge = document.createElement("span");
    factionBadge.className = "badge";
    factionBadge.style.borderColor = faction.color || fallbackColor;
    factionBadge.textContent = faction.label;

    const statusBadge = document.createElement("span");
    statusBadge.className = "badge";
    statusBadge.textContent = node.status || "-";

    badges.append(factionBadge, statusBadge);

    const title = document.createElement("h2");
    title.className = "char-name";
    title.textContent = node.name || node.id;

    const role = document.createElement("p");
    role.className = "char-role";
    role.textContent = node.role || "";

    const sumTitle = document.createElement("h3");
    sumTitle.className = "section-title";
    sumTitle.textContent = "Profil Singkat";
    const sumCopy = document.createElement("p");
    sumCopy.className = "detail-copy";
    sumCopy.textContent = node.summary || "";

    const arcTitle = document.createElement("h3");
    arcTitle.className = "section-title";
    arcTitle.textContent = "Perjalanan dalam Novel";
    const arcCopy = document.createElement("p");
    arcCopy.className = "detail-copy";
    arcCopy.textContent = node.arc || "";

    const relTitle = document.createElement("h3");
    relTitle.className = "section-title";
    relTitle.textContent = `Relasi Langsung (${relations.length})`;

    const list = document.createElement("ul");
    list.className = "rel-list";

    relations.forEach(({ other, type, detail }) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "rel-item";

      const head = document.createElement("div");
      head.className = "rel-head";

      const nameSpan = document.createElement("span");
      nameSpan.textContent = other.name || other.id;

      const tagSpan = document.createElement("span");
      tagSpan.className = "rel-tag";
      tagSpan.textContent = type || "";

      head.append(nameSpan, tagSpan);

      const note = document.createElement("p");
      note.className = "rel-note";
      note.textContent = detail || "";

      btn.append(head, note);
      btn.addEventListener("click", () => {
        activeTimelineId = null;
        timelineHighlightSet.clear();
        selectedId = other.id;
        if (factions.length > 0 && !activeFactions.has(other.faction)) {
          activeFactions.add(other.faction);
          renderFilterChips();
        }
        renderTimeline();
        renderDetail(other);
        updateHighlight();
      });
      li.appendChild(btn);
      list.appendChild(li);
    });

    detailContent.append(badges, title, role, sumTitle, sumCopy, arcTitle, arcCopy, relTitle, list);
  }

  function renderTimeline() {
    if (!timelineList) return;
    timelineList.innerHTML = "";
    timeline.forEach((ev) => {
      const li = document.createElement("li");
      li.className = `timeline-item ${activeTimelineId === ev.id ? "active" : ""}`;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "timeline-card";

      const meta = document.createElement("div");
      meta.className = "timeline-meta";
      meta.innerHTML = `<span>${ev.period}</span><span class="timeline-part">${ev.part}</span>`;

      const title = document.createElement("h3");
      title.className = "timeline-title";
      title.textContent = ev.title;

      const desc = document.createElement("p");
      desc.className = "timeline-desc";
      desc.textContent = ev.desc;

      const tags = document.createElement("div");
      tags.className = "timeline-chars";
      (ev.characters || []).forEach((cid) => {
        const node = nodeMap.get(cid);
        if (!node) return;
        const span = document.createElement("span");
        span.className = "mini-tag";
        span.textContent = node.name.split(" ")[0];
        tags.appendChild(span);
      });

      btn.append(meta, title, desc, tags);
      btn.addEventListener("click", () => {
        if (activeTimelineId === ev.id) {
          activeTimelineId = null;
          timelineHighlightSet.clear();
        } else {
          activeTimelineId = ev.id;
          timelineHighlightSet = new Set(ev.characters || []);
          timelineHighlightSet.forEach((cid) => {
            const node = nodeMap.get(cid);
            if (node) activeFactions.add(node.faction);
          });
          renderFilterChips();
        }
        renderTimeline();
        updateHighlight();
      });

      li.appendChild(btn);
      timelineList.appendChild(li);
    });
  }

  function updateClusterVisuals() {
    groupHulls.each(function (faction) {
      const members = nodes.filter((n) => n.faction === faction.id && Number.isFinite(n.x) && Number.isFinite(n.y));
      if (members.length === 0) return;

      const avgX = d3.mean(members, (d) => d.x);
      const avgY = d3.mean(members, (d) => d.y);
      const maxDist = d3.max(members, (d) => Math.hypot(d.x - avgX, d.y - avgY) + (d.importance || 12)) || 40;
      const radius = maxDist + 24;

      const g = d3.select(this);
      g.select("circle")
        .attr("cx", avgX)
        .attr("cy", avgY)
        .attr("r", radius);

      g.select("text")
        .attr("x", avgX)
        .attr("y", avgY - radius - 8);
    });
  }

  simulation.on("tick", () => {
    linkEls
      .attr("x1", (d) => d.source.x)
      .attr("y1", (d) => d.source.y)
      .attr("x2", (d) => d.target.x)
      .attr("y2", (d) => d.target.y);

    linkLabelEls
      .attr("x", (d) => (d.source.x + d.target.x) / 2)
      .attr("y", (d) => (d.source.y + d.target.y) / 2);

    nodeEls.attr("cx", (d) => d.x).attr("cy", (d) => d.y);
    nodeLabelEls.attr("x", (d) => d.x).attr("y", (d) => d.y);

    updateClusterVisuals();
  });

  searchInput?.addEventListener("input", (event) => {
    query = event.target.value.trim().toLowerCase();
    updateHighlight();
  });

  resetViewBtn?.addEventListener("click", () => {
    activeTimelineId = null;
    timelineHighlightSet.clear();
    renderTimeline();
    const size = getSize();
    width = size.width;
    height = size.height;
    clusterCenters = buildClusterCenters(width, height);
    simulation
      .force("x", d3.forceX((d) => getClusterCenter(d.faction).x).strength(0.28))
      .force("y", d3.forceY((d) => getClusterCenter(d.faction).y).strength(0.28))
      .alpha(0.7)
      .restart();
    svg.transition().duration(350).call(zoom.transform, d3.zoomIdentity);
    updateHighlight();
  });

  renderFilterChips();
  renderDetail(nodeMap.get(selectedId));
  renderTimeline();
  updateHighlight();
})();
