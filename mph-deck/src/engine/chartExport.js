/**
 * Editorial Per-Chart "Download image (PNG)" Exporter (Matte Botanical Palette)
 */

function triggerDownload(dataUrl, filename) {
  const a = document.createElement("a");
  a.href = dataUrl;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

async function inlineSvgImages(svgClone) {
  const images = Array.from(svgClone.querySelectorAll("image"));
  await Promise.all(
    images.map(async (imgEl) => {
      const href = imgEl.getAttribute("href") || imgEl.getAttribute("xlink:href");
      if (!href || href.startsWith("data:")) return;
      try {
        const resp = await fetch(href);
        const blob = await resp.blob();
        const dataUrl = await new Promise((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result);
          reader.readAsDataURL(blob);
        });
        imgEl.setAttribute("href", dataUrl);
      } catch {
        // keep original href on error
      }
    })
  );
}

export async function exportSvgToPng({
  svgElement,
  filename = "MPH-2026-01_Chart.png",
  title = "Microplastic Hunter (MPH-2026-01)",
  subtitle = "",
  bgColor = "#18222f",
  width = 1280,
  height = 760,
}) {
  if (!svgElement) return false;
  const clone = svgElement.cloneNode(true);
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  await inlineSvgImages(clone);

  const vb = svgElement.getAttribute("viewBox");
  let srcW = 1000;
  let srcH = 440;
  if (vb) {
    const parts = vb.split(/[\s,]+/).map(Number);
    if (parts.length === 4 && parts[2] > 0 && parts[3] > 0) {
      srcW = parts[2];
      srcH = parts[3];
    }
  }
  clone.setAttribute("width", String(srcW));
  clone.setAttribute("height", String(srcH));

  const xml = new XMLSerializer().serializeToString(clone);
  const svgBlob = new Blob([xml], { type: "image/svg+xml;charset=utf-8" });
  const svgUrl = URL.createObjectURL(svgBlob);

  try {
    const img = await new Promise((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = reject;
      i.src = svgUrl;
    });

    const scale = 2;
    const canvas = document.createElement("canvas");
    canvas.width = width * scale;
    canvas.height = height * scale;
    const ctx = canvas.getContext("2d");
    ctx.scale(scale, scale);

    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = "rgba(244, 241, 234, 0.14)";
    ctx.lineWidth = 1;
    ctx.strokeRect(28, 28, width - 56, height - 56);

    ctx.fillStyle = "#c6f572";
    ctx.font = "500 12px sans-serif";
    ctx.fillText("MPH-2026-01  ·  Microplastic Hunter  ·  Kelompok 5 Project", 56, 66);

    ctx.fillStyle = "#f4f1ea";
    ctx.font = "400 34px Georgia, serif";
    ctx.fillText(title, 56, 108);

    if (subtitle) {
      ctx.fillStyle = "#c5cdc7";
      ctx.font = "400 14px sans-serif";
      ctx.fillText(subtitle, 56, 134);
    }

    const bodyX = 56;
    const bodyY = 158;
    const bodyW = width - 112;
    const bodyH = height - 220;
    const ratio = Math.min(bodyW / srcW, bodyH / srcH);
    const drawW = srcW * ratio;
    const drawH = srcH * ratio;
    const drawX = bodyX + (bodyW - drawW) / 2;
    const drawY = bodyY + (bodyH - drawH) / 2;
    ctx.drawImage(img, drawX, drawY, drawW, drawH);

    ctx.fillStyle = "#92a096";
    ctx.font = "400 11px sans-serif";
    ctx.fillText(
      "Telkom University Jakarta · Manajemen Proyek 2026/2027 · 100% Konseptual & Simulasi Digital",
      56,
      height - 44
    );

    triggerDownload(canvas.toDataURL("image/png"), filename);
    return true;
  } finally {
    URL.revokeObjectURL(svgUrl);
  }
}

export function exportLevellingChartToPng({
  series,
  memberKey,
  memberLabel,
  mode,
  peakVal,
  peakPct,
  peakWeek,
}) {
  const width = 1280;
  const height = 680;
  const scale = 2;
  const canvas = document.createElement("canvas");
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);

  ctx.fillStyle = "#25362b";
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = "rgba(244, 241, 234, 0.14)";
  ctx.lineWidth = 1;
  ctx.strokeRect(28, 28, width - 56, height - 56);

  ctx.fillStyle = "#c6f572";
  ctx.font = "500 12px sans-serif";
  ctx.fillText("MPH-2026-01  ·  Deliverable 4B  ·  Resource Levelling", 56, 66);

  ctx.fillStyle = "#f4f1ea";
  ctx.font = "400 32px Georgia, serif";
  ctx.fillText(
    `Resource Loading — ${memberLabel} (${mode === "after" ? "After Levelling <= 99%" : "Before Levelling"})`,
    56,
    106
  );

  ctx.fillStyle = peakVal > 20.1 ? "#d96b6b" : "#c6f572";
  ctx.font = "500 14px sans-serif";
  ctx.fillText(
    `Puncak: ${peakVal.toFixed(1).replace(".", ",")} jam/mgg (${peakPct}%) pada W${peakWeek}  |  Batas kapasitas: 20 jam/mgg`,
    56,
    134
  );

  const padL = 70;
  const padR = 56;
  const padT = 172;
  const padB = 96;
  const chartW = width - padL - padR;
  const chartH = height - padT - padB;
  const maxAxis = 38;
  const capacity = 20;

  const capY = padT + chartH * (1 - capacity / maxAxis);
  ctx.strokeStyle = "rgba(232, 201, 126, 0.85)";
  ctx.lineWidth = 1.5;
  ctx.setLineDash([6, 6]);
  ctx.beginPath();
  ctx.moveTo(padL, capY);
  ctx.lineTo(width - padR, capY);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = "#e8c97e";
  ctx.font = "500 11px sans-serif";
  ctx.fillText("Kapasitas 20 jam/mgg (100%)", width - padR - 172, capY - 10);

  const barStep = chartW / series.length;
  const barW = barStep * 0.66;

  series.forEach((d, idx) => {
    const val = d[memberKey];
    const h = Math.min(chartH, (val / maxAxis) * chartH);
    const x = padL + idx * barStep + (barStep - barW) / 2;
    const y = padT + chartH - h;
    const over = val > capacity + 0.1;

    ctx.fillStyle = over ? "#d96b6b" : mode === "after" ? "#c6f572" : "#8fa895";
    ctx.fillRect(x, y, barW, h);

    if (val >= 1) {
      ctx.fillStyle = "#f4f1ea";
      ctx.font = "500 11px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(String(Math.round(val)), x + barW / 2, y - 6);
    }

    ctx.fillStyle = "#92a096";
    ctx.font = "400 11px monospace";
    ctx.textAlign = "center";
    ctx.fillText(`W${d.week}`, x + barW / 2, padT + chartH + 22);
  });

  ctx.textAlign = "left";
  ctx.fillStyle = "#92a096";
  ctx.font = "400 11px sans-serif";
  ctx.fillText("Telkom University Jakarta · Manajemen Proyek 2026/2027 · MPH-2026-01 Microplastic Hunter", 56, height - 44);

  triggerDownload(
    canvas.toDataURL("image/png"),
    `MPH-2026-01_Levelling_${memberKey.toUpperCase()}_${mode}.png`
  );
}

export function exportRiskMatrixToPng(risks) {
  const width = 1280;
  const height = 720;
  const scale = 2;
  const canvas = document.createElement("canvas");
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);

  ctx.fillStyle = "#281f1f";
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = "rgba(244, 241, 234, 0.14)";
  ctx.lineWidth = 1;
  ctx.strokeRect(28, 28, width - 56, height - 56);

  ctx.fillStyle = "#c6f572";
  ctx.font = "500 12px sans-serif";
  ctx.fillText("MPH-2026-01  ·  Deliverable 5  ·  Risk Register (3 High · 3 Medium)", 56, 66);

  ctx.fillStyle = "#f4f1ea";
  ctx.font = "400 32px Georgia, serif";
  ctx.fillText("Matriks Risiko 5×5 & Mitigasi", 56, 106);

  const ox = 90;
  const oy = 152;
  const cell = 86;
  const gap = 8;

  for (let row = 0; row < 5; row++) {
    const p = 5 - row;
    ctx.fillStyle = "#c5cdc7";
    ctx.font = "500 12px monospace";
    ctx.textAlign = "right";
    ctx.fillText(`P${p}`, ox - 14, oy + row * (cell + gap) + cell / 2 + 4);

    for (let col = 0; col < 5; col++) {
      const imp = col + 1;
      const score = p * imp;
      const cx = ox + col * (cell + gap);
      const cy = oy + row * (cell + gap);

      ctx.fillStyle =
        score >= 15
          ? "rgba(217, 107, 107, 0.24)"
          : score >= 8
            ? "rgba(232, 201, 126, 0.14)"
            : "rgba(143, 168, 149, 0.10)";
      ctx.strokeStyle = "rgba(244, 241, 234, 0.14)";
      ctx.lineWidth = 1;
      ctx.fillRect(cx, cy, cell, cell);
      ctx.strokeRect(cx, cy, cell, cell);

      const pins = risks.filter((r) => r.p === p && r.i === imp);
      ctx.textAlign = "center";
      if (pins.length > 0) {
        pins.forEach((r, idx) => {
          const py = cy + (cell / (pins.length + 1)) * (idx + 1);
          ctx.fillStyle = r.level === "HIGH" ? "#c6f572" : "#e8c97e";
          ctx.fillRect(cx + 12, py - 11, cell - 24, 22);
          ctx.fillStyle = "#132627";
          ctx.font = "700 11px monospace";
          ctx.fillText(r.id, cx + cell / 2, py + 4);
        });
      } else {
        ctx.fillStyle = "rgba(244, 241, 234, 0.22)";
        ctx.font = "400 12px monospace";
        ctx.fillText(String(score), cx + cell / 2, cy + cell / 2 + 4);
      }
    }
  }
  for (let col = 0; col < 5; col++) {
    ctx.fillStyle = "#c5cdc7";
    ctx.font = "500 12px monospace";
    ctx.textAlign = "center";
    ctx.fillText(`I${col + 1}`, ox + col * (cell + gap) + cell / 2, oy + 5 * (cell + gap) + 18);
  }

  ctx.textAlign = "left";
  const rx = 610;
  risks.forEach((r, idx) => {
    const ry = 154 + idx * 80;
    ctx.fillStyle = "rgba(244, 241, 234, 0.04)";
    ctx.strokeStyle = "rgba(244, 241, 234, 0.14)";
    ctx.lineWidth = 1;
    ctx.fillRect(rx, ry, 610, 66);
    ctx.strokeRect(rx, ry, 610, 66);

    ctx.fillStyle = r.level === "HIGH" ? "#d96b6b" : "#e8c97e";
    ctx.font = "600 11px monospace";
    ctx.fillText(`${r.id} · ${r.level} (${r.score}) · ${r.owner}`, rx + 16, ry + 24);

    ctx.fillStyle = "#f4f1ea";
    ctx.font = "400 14px sans-serif";
    const clipped = r.event.length > 72 ? r.event.slice(0, 70) + "…" : r.event;
    ctx.fillText(clipped, rx + 16, ry + 48);
  });

  ctx.fillStyle = "#92a096";
  ctx.font = "400 11px sans-serif";
  ctx.fillText("Telkom University Jakarta · Manajemen Proyek 2026/2027 · MPH-2026-01 Microplastic Hunter", 56, height - 44);

  triggerDownload(canvas.toDataURL("image/png"), "MPH-2026-01_Risk_Radar_5x5.png");
}
