// ===== Entrada: o logo gira e desliza até o topo =====
// (só na primeira página aberta em cada visita)
document.documentElement.classList.add("js");
if (!document.getElementById("load") || document.documentElement.classList.contains("visto")) {
  document.getElementById("load")?.remove();
  document.documentElement.classList.add("go", "home");
} else {
  const l = document.getElementById("load"),
    g = l.firstElementChild,
    h = document.documentElement;
  let ready = 0,
    done = 0;
  // o logo termina a volta e desliza até o lugar dele no topo da página
  const end = () => {
    if (done) return;
    done = 1;
    const to = document.querySelector(".stage .logo"),
      a = g.getBoundingClientRect(),
      angle = getComputedStyle(g).transform;
    l.classList.add("off");
    h.classList.add("go");
    g.style.animation = "none";
    const b = to && to.getBoundingClientRect(),
      w = g.offsetWidth,
      fin = () => {
        h.classList.add("home");
        l.remove();
      };
    if (!b || b.bottom < 0 || !g.animate) {
      fin();
      return;
    }
    const x = b.left + b.width / 2 - a.left - a.width / 2,
      y = b.top + b.height / 2 - a.top - a.height / 2;
    g.animate(
      [
        { transform: angle === "none" ? "rotate(0)" : angle, boxShadow: "0 0 70px #3fd0f566" },
        { transform: `translate(${x}px,${y}px) scale(${b.width / w})`, boxShadow: "0 0 0 #3fd0f500" },
      ],
      { duration: 1000, easing: "cubic-bezier(.65,0,.2,1)", fill: "forwards" },
    ).finished.then(fin, fin);
  };
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) addEventListener("DOMContentLoaded", end);
  g.addEventListener("animationiteration", () => {
    if (ready) end();
  });
  l.onclick = end;
  setTimeout(end, 6800);
  addEventListener("load", () => {
    ready = 1;
  });
}

try {
  sessionStorage.lbc = 1;
} catch {}

// ===== Contagem de dias até o torneio =====
{
  const n = new Date(),
    d = Math.round((Date.UTC(2027, 3, 17) - Date.UTC(n.getFullYear(), n.getMonth(), n.getDate())) / 864e5),
    e = document.getElementById("days");
  if (e)
    e.textContent = d > 1 ? `Faltam ${d} dias` : d === 1 ? "É amanhã" : d === 0 || d === -1 ? "É hoje" : "";
}

// ===== Animações da página =====
{
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches,
    all = document.querySelectorAll(".rv"),
    days = document.getElementById("days");
  // seções surgem uma vez, quando entram na tela
  if (calm || !window.IntersectionObserver) all.forEach((e) => e.classList.add("in-v"));
  else {
    const seen = new IntersectionObserver(
      (v) =>
        v.forEach((x) => {
          if (!x.isIntersecting) return;
          seen.unobserve(x.target);
          x.target.classList.add("in-v");
          if (days && x.target.contains(days)) count();
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    all.forEach((e) => seen.observe(e));
  }
  // os dias sobem até o número certo
  function count() {
    const m = days.textContent.match(/\d+/);
    if (!m) return;
    const n = +m[0],
      t = performance.now(),
      f = (q) => {
        const p = Math.min(1, (q - t) / 1400);
        days.textContent = `Faltam ${Math.round(n * (1 - (1 - p) ** 3))} dias`;
        if (p < 1) requestAnimationFrame(f);
      };
    requestAnimationFrame(f);
  }
  // barra de progresso
  const bar = document.getElementById("bar"),
    [line, tip] = bar.children;
  let wait = 0;
  const move = () => {
    wait = 0;
    const y = scrollY,
      p = Math.min(1, y / Math.max(1, document.documentElement.scrollHeight - innerHeight));
    bar.classList.toggle("on", y > 12);
    line.style.transform = `scaleX(${p})`;
    tip.style.transform = `translateX(${20 + p * (innerWidth - 40)}px) rotate(${calm ? 0 : y * 0.35}deg)`;
  };
  addEventListener(
    "scroll",
    () => {
      wait ||= requestAnimationFrame(move);
    },
    { passive: true },
  );
  addEventListener("resize", move);
  move();
}

// ===== Altura certa para os vídeos do Instagram =====
addEventListener("message", (m) => {
  if (m.origin !== "https://www.instagram.com") return;
  let d = m.data;
  try {
    if (typeof d === "string") d = JSON.parse(d);
  } catch {
    return;
  }
  const height = Number(d?.details?.height);
  if (d?.type !== "MEASURE" || !(height > 200 && height < 2000)) return;
  for (const f of document.querySelectorAll(".frame iframe"))
    if (f.contentWindow === m.source) f.style.height = height + "px";
});
