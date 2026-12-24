"use strict";
// Only an explicit language choice overrides the browser preference.
let german = /^de(-|$)/i.test(navigator.language || "en");
try {
    const preferred = localStorage.getItem("echo-language");
    if (preferred === "de" || preferred === "en")
        german = preferred === "de";
}
catch { }
function tr(de, en) {
    return german ? de : en;
}
function numberText(value, places = 2) {
    return value.toFixed(places).replace(".", tr(",", "."));
}
const $ = (s) => document.querySelector(s);
const sea = $("#sea"), bg = document.createElement("canvas"), dialog = $("dialog");
let c = sea.getContext("2d"), W = 0, H = 0, dpr = 1, mobile = false, T = 0;
const { sin, cos, PI, hypot, abs, min, max } = Math, tau = 2 * PI;
function rng(seed) {
    return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
}
function circle(x, y, r, color) {
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, y, r, 0, tau);
    c.fill();
}
function poly(pts, color) {
    c.beginPath();
    for (let [x, y] of pts)
        c.lineTo(x, y);
    c.closePath();
    c.fillStyle = color;
    c.fill();
}
function line(x, y, a, b, color, width = 1) {
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(a, b);
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke();
}
function light(x, y, r, color) {
    let g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, "transparent");
    circle(x, y, r, g);
}
function fade(y, h, colors) {
    let g = c.createLinearGradient(0, y, 0, y + h);
    colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v));
    c.fillStyle = g;
    c.fillRect(0, y, W, h);
}
function tower(x, y, s) {
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    poly([
        [-13, 0],
        [-7, -61],
        [7, -61],
        [14, 0],
    ], "#a6bbc2");
    poly([
        [0, 0],
        [2, -60],
        [7, -60],
        [14, 0],
    ], "#344560");
    for (let j of [-55, -25])
        poly([
            [-9, j],
            [9, j],
            [10, j + 12],
            [-10, j + 12],
        ], "#b04d39");
    for (let j of [-36, -11])
        line(-3, j, -3, j + 5, "#122231", 3);
    line(-13, -61, 13, -61, "#091625", 5);
    line(0, -62, 0, -80, "#142131", 18);
    poly([
        [-12, -78],
        [0, -87],
        [12, -78],
    ], "#122337");
    line(0, -84, 0, -94, "#101e2a", 2);
    line(0, -65, 0, -76, "#ffec98", 13);
    light(0, -70, 53, "#ffac34bb");
    circle(0, -70, 5, "#ffffdb");
    c.restore();
}
function boat(x, y, s, a, paddle) {
    c.save();
    c.translate(x, y);
    c.rotate(a);
    c.scale(s, s);
    light(0, 0, 45, "#00121d");
    c.beginPath();
    c.moveTo(0, -47);
    c.bezierCurveTo(16, -12, 10, 26, 0, 46);
    c.bezierCurveTo(-10, 26, -16, -12, 0, -47);
    c.fillStyle = "#ff812d";
    c.fill();
    c.strokeStyle = "#ffca76";
    c.stroke();
    poly([
        [0, -45],
        [7, -10],
        [0, -6],
    ], "#ffca55");
    for (let j of [-24, 19]) {
        line(-5, j, 5, j + 7, "#543b2f");
        line(5, j, -5, j + 7, "#543b2f");
    }
    circle(0, 1, 9, "#061929");
    circle(0, 4, 7, "#db4720");
    c.rotate(paddle);
    line(-28, 0, 28, 0, "#e1cfad", 2);
    for (let k of [-1, 1]) {
        line(26 * k, 0, 39 * k, 0, "#ffc05b", 5);
        line(4 * k, 3, 12 * k, -1, "#122537", 4);
    }
    circle(0, -2, 6, "#0c2231");
    c.restore();
}
let lx, ly, unit, bx, by;
function scenery() {
    c = bg.getContext("2d");
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    let rand = rng(317), h = H * (mobile ? 0.265 : 0.49);
    unit = min(H / 760, W / 870) * (mobile ? 1.32 : 1);
    lx = W * (mobile ? 0.68 : 0.763);
    ly = h - 20 * unit;
    bx = W * (mobile ? 0.51 : 0.696);
    by = H * (mobile ? 0.392 : 0.758);
    fade(0, h, ["#020d22", "#123957", "#49859c", "#f9b883"]);
    for (let i = 0; i < 600; i++)
        circle(rand() * W, rand() * h, rand() * 1.15, "#edffff77");
    let mx = lx - W * 0.155, my = h * 0.43;
    light(mx, my, 163 * unit, "#a1faff66");
    circle(mx, my, 32 * unit, "#fffada");
    for (let i = 0; i < 6; i++) {
        let x = mx + unit * (25 + rand() * 105), y = my + unit * (30 + rand() * 46);
        line(x - 5, y - 2, x, y, "#14253b", 1.4);
        line(x, y, x + 4, y - 3, "#14253b", 1.4);
    }
    for (let j = 0; j < 4; j++) {
        let pts = [[0, h]];
        for (let x = 0; x <= W + 5; x += 4)
            pts.push([
                x,
                h -
                    h *
                        (0.24 -
                            0.049 * j +
                            0.064 * sin((x / W) * 14 + j * 3) +
                            0.024 * sin((x / W) * 38 + j) +
                            rand() * 0.015),
            ]);
        poly([...pts, [W, h]], ["#49758a", "#315771", "#204356", "#122e42"][j]);
    }
    fade(h, H - h, ["#498da0", "#105268", "#06283d", "#041529"]);
    for (let i = 0; i < 8500; i++) {
        let x = rand() * W, v = rand(), y = h + (H - h) * v;
        line(x, y, x + rand() * (5 + v * 34), y, rand() < 0.5 ? "#90ffff20" : "#01132944", rand() * 1.6);
    }
    for (let i = 0; i < 480; i++) {
        let v = rand(), x = lx + (rand() - 0.5) * (14 + v * 105) * unit, y = h + v * (by - h) * 0.87;
        line(x, y, x + rand() * 15, y, "rgba(255,201,110," + 0.82 * (1 - v) ** 2 + ")", 1.6);
    }
    function island(x, y, w, b, n) {
        let rocks = [];
        for (let i = 0; i <= 100; i++) {
            let q = i / 50 - 1;
            rocks.push([
                x + w * q,
                y - b * (1 - q * q) * (0.76 + rand() * 0.22 + 0.09 * sin(i * 0.36)),
            ]);
        }
        for (let i = 0; i < n; i++) {
            let k = 5 + ~~(rand() * 90), [a, f] = rocks[k], z = b * (0.4 + rand() * 1.8) * sin((k * PI) / 100);
            if (abs(a - lx) < unit * 26)
                continue;
            line(a, f, a, f - z, "#071822", 2);
            for (let j = 1; j <= 9; j++) {
                let v = j / 10, m = z * (0.06 + 0.14 * v) * rand();
                poly([
                    [a - m, f - z + v * z],
                    [a, f - z + v * z - z * 0.32],
                    [a + m, f - z + v * z],
                    [a, f - z + v * z - z * 0.04],
                ], "#071925");
            }
        }
        poly(rocks, "#061522");
        for (let i = 0; i < 96; i += 4)
            poly([rocks[i], rocks[i + 4], [rocks[i][0] + w * 0.02, y]], i % 8 ? "#133045" : "#0e2436");
        for (let i = 0; i < 150; i++) {
            let u = rand() * 2 - 1, v = rand();
            line(x + u * w, y + v * b, x + u * w + rand() * 22, y + v * b, "rgba(2,15,28," + 0.9 * (1 - v) + ")", 2);
        }
    }
    island(lx, h + 5 * unit, 153 * unit, 29 * unit, 29);
    tower(lx, ly, unit);
    island(W, h + H * 0.11, W * 0.146, 67 * unit, 43);
    island(W * 0.39, h + H * 0.07, W * 0.15, 50 * unit, 48);
    island(W * 1.05, h + H * 0.42, W * 0.19, 97 * unit, 34);
    let g = c.createLinearGradient(0, 0, W * 0.68, 0);
    g.addColorStop(0, "#031222");
    g.addColorStop(0.52, "#041626f5");
    g.addColorStop(1, "#03122200");
    if (!mobile) {
        c.fillStyle = g;
        c.fillRect(0, 0, W, H);
    }
    fade(H * (mobile ? 0.35 : 0.76), H * (mobile ? 0.65 : 0.24), [
        "#03132200",
        "#031322ee",
        "#031322",
    ]);
    c = sea.getContext("2d");
}
function menuScene() {
    c.drawImage(bg, 0, 0, W, H);
    c.save();
    c.translate(lx, ly - 70 * unit);
    c.rotate(0.12 * sin(T * 0.55));
    let g = c.createLinearGradient(0, 0, -W * 0.36, 0);
    g.addColorStop(0, "#ffea9d97");
    g.addColorStop(1, "#ffdf8200");
    poly([
        [0, 0],
        [-W * 0.36, -W * 0.04],
        [-W * 0.36, W * 0.04],
    ], g);
    c.restore();
    for (let j = 0; j < 4; j++) {
        let v = (T * 0.23 + j / 4) % 1;
        c.beginPath();
        c.ellipse(bx, by, (18 + 255 * v) * unit, (8 + 110 * v) * unit, 0, 0, tau);
        c.strokeStyle = "rgba(87,255,235," + (1 - v) + ")";
        c.lineWidth = 1.6;
        c.stroke();
    }
    boat(bx, by + 2 * sin(T), unit, 0.29, 0.26);
}
const lengthY = 3400;
let rocks = [], waves = [], trail = [], drops = [];
let x = 0, y = 0, a = 0, v = 0, t = 0, last = -1, side = 0, hits = 0, strokes = 0, hit = -1, seed = 0, phase = 0;
let state = "menu", daily = true, day = "", record = "", result = "", scale = 1;
let gates = [];
function generate(n) {
    gates = [];
    const rand = rng(n);
    rocks = [];
    phase = rand() * tau;
    function rock(x, y, r) {
        let pts = [];
        for (let j = 0; j < 20; j++) {
            let q = (j * tau) / 20, f = r * (0.81 + rand() * 0.19);
            pts.push([x + cos(q) * f, y + sin(q) * f]);
        }
        rocks.push({ x, y, r, pts, seen: -5 });
    }
    for (let i = 0; i < 13; i++) {
        let gap = (rand() - 0.5) * 208, cy = 315 + i * 229, w = 75 + rand() * 18;
        gates.push(gap);
        for (let k of [-1, 1]) {
            let edge = gap + k * w;
            while (abs(edge) < 400) {
                let r = 37 + rand() * 51;
                rock(edge + k * r, cy + rand() * 50, r);
                edge += k * r * 1.72;
            }
        }
    }
    for (let j = -150; j < 3700; j += 68)
        for (let k of [-1, 1])
            rock(k * (295 + rand() * 28), j, 75 + rand() * 14);
}
function update(dt) {
    t += dt;
    v *= Math.exp(-1.22 * dt);
    x += dt * (v * sin(a) + 9 * sin(y * 0.006 + phase));
    y += dt * v * cos(a);
    if (t - last > 1.1) {
        a *= Math.exp(-dt * 1.6);
        if (abs(a) < 0.03) {
            a = 0;
            side = 0;
        }
    }
    for (let r of rocks) {
        let dx = x - r.x, dy = y - r.y, d = hypot(dx, dy), limit = r.r + 10;
        if (d < limit) {
            let row = Math.round((r.y - 340) / 229);
            let toward = Math.sign((gates[row] || 0) - x);
            if (t - hit > 0.48 && dy < 0) {
                x += toward * 12;
                y -= 15;
            }
            else {
                x += (dx / (d || 1)) * (limit - d);
                y += (dy / (d || 1)) * (limit - d);
            }
            if (t - hit > 0.48) {
                hits++;
                hit = t;
                v *= 0.24;
                a = toward * 0.85;
                waves.push([x, y, t]);
            }
            r.seen = t;
        }
    }
    x = max(-220, min(220, x));
    if (y >= lengthY && abs(x) > 48) {
        y = lengthY;
        a = x > 0 ? -1.1 : 1.1;
    }
    if (!trail.length || hypot(x - trail.at(-1)[0], y - trail.at(-1)[1]) > 5)
        trail.push([x, y]);
    waves = waves.filter((w) => t - w[2] < 1.5);
    drops = drops.filter((w) => t - w[2] < 1);
    if (hypot(x, lengthY - y) < 51 || t >= 60)
        finish();
}
function stroke(k) {
    if (state != "play" || t - last < 0.12)
        return;
    a = max(-1.22, min(1.22, a + 0.33 * k - (side == 0 ? 0.165 * k : 0)));
    v = min(122, v + 36);
    last = t;
    side = k;
    strokes++;
    waves.push([x, y, t]);
    for (let i = 0; i < 13; i++)
        drops.push([
            x - k * 18,
            y,
            t,
            (Math.random() - 0.5) * 37,
            -Math.random() * 40,
        ]);
}
function drawGame() {
    let origin = H * 0.69;
    scale = min(W / 438, H / 620, 1.65);
    c.fillStyle = "#061d2f";
    c.fillRect(0, 0, W, H);
    c.save();
    c.translate(W / 2, origin);
    c.scale(scale, -scale);
    c.translate(-x, -y);
    light(x, y + 130, 430, "#116779aa");
    for (let i = 0; i < 10; i++) {
        c.save();
        c.translate(x + 420 * sin(i * 57 + t * 0.12), y + 370 * cos(i * 13 + t * 0.08) + 90);
        c.scale(1, 0.32);
        light(0, 0, 350, "#aeddea19");
        c.restore();
    }
    let rand = rng(43);
    for (let i = 0; i < 1250; i++) {
        let u = rand() * 1500 - 750, b = rand() * 850 + Math.floor(y / 850) * 850;
        if (b - y > 540)
            b -= 850;
        if (b - y < -310)
            b += 850;
        u += sin(t + u) * 4 + 12 * sin(b * 0.006 + phase) * sin(t * 0.6);
        line(u, b, u + rand() * 12, b, "#80e9ef22", 1.3);
    }
    for (let [u, b, start] of waves) {
        let age = t - start, radius = age * 226;
        for (let r of rocks)
            if (abs(hypot(r.x - u, r.y - b) - r.r - radius) < 9)
                r.seen = t;
        for (let j of [0, 6]) {
            circle(u, b, max(0, radius - j), "transparent");
            c.strokeStyle =
                "rgba(84,248,225," + max(0, (1 - age / 1.5) * (j ? 0.28 : 0.78)) + ")";
            c.lineWidth = j ? 1 : 2;
            c.stroke();
        }
    }
    for (let r of rocks) {
        if (r.y < y - 440 || r.y > y + 720)
            continue;
        let opacity = max(0, 1 - (t - r.seen) / 3.3);
        if (!opacity)
            continue;
        c.globalAlpha = opacity;
        c.shadowColor = "#45fff3";
        c.shadowBlur = 11;
        poly(r.pts, "#02121d");
        c.strokeStyle = "#7dffed";
        c.lineWidth = 2;
        c.stroke();
        c.shadowBlur = 0;
        poly(r.pts.map(([u, b]) => [0.81 * u + 0.19 * r.x, 0.81 * b + 0.19 * r.y]), "#103344");
        c.globalAlpha = 1;
    }
    for (let j = 1; j <= 23 && j < trail.length; j++) {
        let [u, b] = trail.at(-j);
        for (let k of [-1, 1])
            circle(u + k * (7 + j * 0.64), b, 1.7, "rgba(151,255,255," + (0.65 - j * 0.027) + ")");
    }
    for (let [u, b, start, dx, dy] of drops) {
        let age = t - start;
        circle(u + dx * age, b + dy * age, 2 * (1 - age), "#94f5ed");
    }
    let target = lengthY - y;
    if (target < origin / scale - 62) {
        light(0, lengthY, 116, "#ffb03ba8");
        circle(0, lengthY, 51, "#ffd47222");
        c.strokeStyle = "#ffda87";
        c.stroke();
        c.save();
        c.translate(0, lengthY);
        c.scale(1, -1);
        tower(0, 0, 0.7);
        c.restore();
    }
    c.restore();
    if (target >= origin / scale - 62) {
        let u = max(35, min(W - 35, W / 2 - x * scale)), b = max(100, H * 0.147);
        light(u, b, 65, "#ffd473aa");
        tower(u, b, 0.45);
    }
    boat(W / 2, origin, 0.61 * scale, a, side * 0.54 * cos(min(1, (t - last) * 3) * PI));
    fade(0, 94, ["#011322ef", "#02132300"]);
    if (t - hit < 0.36) {
        c.fillStyle = "rgba(255,118,67," + (0.36 - t + hit) + ")";
        c.fillRect(0, 0, W, H);
    }
    $("#time").textContent = numberText(max(0, 60 - t), 1) + " s";
    $("#time").style.color = t > 50 ? "#ffad78" : "white";
    $("#distance").textContent = "⚑ " + Math.ceil(hypot(x, target) / 10) + " m";
    if (strokes < 3) {
        c.fillStyle = "#dbfaff";
        c.font = "15px system-ui";
        c.textAlign = "center";
        c.fillText(tr("Links und rechts abwechselnd paddeln", "Alternate left and right strokes"), W / 2, origin + 65);
    }
}
function chart() {
    let m = $("#chart").getContext("2d");
    m.fillStyle = "#051927";
    m.fillRect(0, 0, 640, 600);
    m.save();
    m.translate(320, 565);
    m.scale(1, -0.155);
    for (let r of rocks) {
        m.fillStyle = "#255063";
        m.beginPath();
        for (let [u, b] of r.pts)
            m.lineTo(u, b);
        m.fill();
    }
    m.restore();
    m.beginPath();
    for (let [u, b] of trail)
        m.lineTo(320 + u, 565 - b * 0.155);
    m.strokeStyle = "#73fce4";
    m.lineWidth = 4;
    m.stroke();
    for (let [u, b, col] of [
        [0, lengthY, "#ffcf65"],
        [x, y, "white"],
        [0, 0, "#7cfde8"],
    ]) {
        m.beginPath();
        m.arc(320 + u, 565 - b * 0.155, 9, 0, tau);
        m.fillStyle = col;
        m.fill();
    }
}
function panel(title, msg, button) {
    $("#credits").hidden = state !== "menu";
    $("h2").textContent = title;
    $("#msg").textContent = msg;
    $("#ok").textContent = button;
    $("#chart").hidden = $("#share").hidden = state != "end";
    $("#home").hidden = state == "menu";
    $("#share").textContent = tr("Teilen", "Share");
    dialog.showModal();
}
function finish() {
    state = "end";
    let win = hypot(x, lengthY - y) < 51, score = win
        ? numberText(t) + " s"
        : Math.ceil(hypot(x, lengthY - y) / 10) +
            tr(" m bis zum Ziel", " m to go");
    let pb = false;
    try {
        if (win && t < +(localStorage.getItem(record) || 61)) {
            localStorage.setItem(record, "" + t);
            pb = true;
        }
    }
    catch { }
    let stats = score +
        " · " +
        strokes +
        tr(strokes === 1 ? " Schlag · " : " Schläge · ", strokes === 1 ? " stroke · " : " strokes · ") +
        hits +
        tr(hits === 1 ? " Kollision" : " Kollisionen", hits === 1 ? " collision" : " collisions");
    result =
        "KAYAK – Lost in the Mist 🌊 " +
            (daily ? day : "#" + seed) +
            "\n" +
            stats +
            "\n" +
            (location.protocol.startsWith("http")
                ? location.href.split("?")[0].split("#")[0] +
                    (daily ? "" : "?route=" + seed)
                : "");
    chart();
    panel(win
        ? pb
            ? tr("Neue Bestzeit!", "New personal best!")
            : tr("Ziel erreicht!", "You made it!")
        : tr("Zeit abgelaufen", "Time’s up!"), stats, tr("Nochmal spielen", "Play again"));
}
function mode(d) {
    daily = d;
    day = new Date().toISOString().slice(0, 10);
    for (let [el, b] of [
        ["#daily", d],
        ["#random", !d],
    ]) {
        $(el).classList.toggle("on", b);
        $(el).setAttribute("aria-pressed", String(b));
    }
    record = "echo-v1-" + (d ? day : "free");
    let best;
    try {
        best = Number(localStorage.getItem(record));
    }
    catch { }
    $("#best").textContent =
        (daily
            ? tr(day.split("-").reverse().join("."), day)
            : tr("Neue Karte bei jedem Start", "New map each run")) +
            tr("  ·  Bestzeit ", "  ·  Best time ") +
            (best ? numberText(best) + " s" : "—");
}
function showGame(play) {
    document.body.classList.toggle("playing", play);
    $("main").hidden = $("footer").hidden = play;
    $("#hud").hidden = $("#pads").hidden = !play;
    $("#info").textContent = play ? "Ⅱ" : "?";
    $("#info").setAttribute("aria-label", play ? "Pause" : tr("Anleitung", "How to play"));
}
function start(replay = false) {
    if (!replay) {
        mode(daily);
        seed = daily
            ? Number(day.replaceAll("-", ""))
            : shared || Math.floor(Math.random() * 1e9);
        shared = 0;
    }
    generate(seed);
    state = "play";
    showGame(true);
    x = y = v = a = t = hits = strokes = side = 0;
    hit = last = -1;
    trail = [[0, 0]];
    drops = [];
    waves = [[0, 0, 0]];
}
function pause() {
    if (state == "play")
        state = "pause";
    panel(state == "menu" ? tr("So spielst du", "How to play") : "Pause", tr("Tippe abwechselnd links und rechts oder drücke A und D. Links paddeln dreht den Bug nach rechts und umgekehrt. Jeder Schlag zeigt kurz die Felsen. Lass das Kajak ausgleiten, um zu bremsen. Folge dem goldenen Licht.", "Alternate taps on the left and right sides or press A and D. A left stroke turns the bow right and vice versa. Each stroke briefly reveals rocks. Coast to slow down. Follow the golden light."), "" +
        (state == "menu" ? tr("Verstanden", "Got it") : tr("Weiter", "Resume")));
}
function resume() {
    dialog.close();
    if (state == "pause")
        state = "play";
    else if (state == "end")
        start(true);
}
$("#info").onclick = pause;
$("#ok").onclick = resume;
dialog.oncancel = (e) => {
    e.preventDefault();
    if (state != "end")
        resume();
    else
        $("#home").click();
};
$("#home").onclick = () => {
    dialog.close();
    state = "menu";
    showGame(false);
    mode(daily);
};
$("#share").onclick = async () => {
    try {
        if (navigator.share)
            await navigator.share({ text: result });
        else {
            await navigator.clipboard.writeText(result);
            $("#share").textContent = tr("Kopiert!", "Copied!");
        }
    }
    catch (e) {
        if (e.name != "AbortError")
            prompt(tr("Ergebnis kopieren", "Copy result"), result);
    }
};
let shared = Number(new URLSearchParams(location.search).get("route")) >>> 0;
$("#daily").onclick = () => {
    shared = 0;
    mode(true);
};
$("#random").onclick = () => {
    shared = 0;
    mode(false);
};
$("#go").onclick = () => start();
let audio = new Audio("lake.mp3");
audio.loop = true;
audio.volume = 0.55;
$("#sound").onclick = async () => {
    if (audio.paused)
        await audio.play();
    else
        audio.pause();
    $("#speaker").setAttribute("d", audio.paused
        ? "M16 10L21 15M21 10L16 15"
        : "M16 9Q19 12 16 15M19 6Q25 12 19 18");
    $("#sound").setAttribute("aria-label", audio.paused
        ? tr("Ton einschalten", "Enable sound")
        : tr("Ton ausschalten", "Mute sound"));
};
window.addEventListener("keydown", (e) => {
    if (e.repeat || dialog.open)
        return;
    if (e.code == "Escape" && state == "play") {
        e.preventDefault();
        pause();
    }
    if (["KeyA", "ArrowLeft"].includes(e.code))
        stroke(1);
    if (["KeyD", "ArrowRight"].includes(e.code))
        stroke(-1);
});
window.addEventListener("pointerdown", (e) => {
    if (state == "play" && !e.target.closest("header,dialog"))
        stroke(e.clientX < W / 2 ? 1 : -1);
});
document.onvisibilitychange = () => {
    if (document.hidden && state == "play")
        pause();
};
function resize() {
    W = innerWidth;
    H = innerHeight;
    mobile = W <= 760 && H >= W;
    dpr = min(2, devicePixelRatio);
    for (let el of [sea, bg]) {
        el.width = W * dpr;
        el.height = H * dpr;
    }
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    scenery();
}
let prev = 0;
function frame(ms) {
    let dt = min(0.5, (ms - prev) / 1000);
    prev = ms;
    T += dt;
    if (state == "menu")
        menuScene();
    else {
        while (dt > 0 && state == "play") {
            update(min(dt, 1 / 90));
            dt -= 1 / 90;
        }
        drawGame();
    }
    requestAnimationFrame(frame);
}
function localize() {
    document.documentElement.lang = tr("de", "en");
    $("#lang").textContent = tr("EN", "DE");
    $("#lang").setAttribute("aria-label", tr("Switch to English", "Auf Deutsch wechseln"));
    const labels = [
        tr("Schärenmeer", "Archipelago"),
        tr("Tagesroute", "Daily route"),
        tr("Zufallsroute", "Random route"),
        tr("Lospaddeln", "Start paddling"),
        tr("Paddeln", "Paddle"),
    ];
    labels.forEach((value, i) => ($("#label" + i).textContent = value));
    $("main p").innerHTML = tr("Erreiche den Leuchtturm in <strong>60 Sekunden.</strong><br>Jeder Paddelschlag lässt die Felsen im Nebel kurz aufleuchten.", "Reach the lighthouse in <strong>60 seconds.</strong><br>Each paddle stroke briefly reveals the rocks hidden in the fog.");
    $("#left").textContent = tr("A · Links", "A · Left");
    $("#right").textContent = tr("Rechts · D", "Right · D");
    $("#home").textContent = tr("Hauptmenü", "Main menu");
    $("#credits").textContent = tr("Entwickelt von OpenAI Codex (GPT-6)", "Built by OpenAI Codex (GPT-6)");
    $("#info").setAttribute("aria-label", tr("Spielanleitung", "How to play"));
    $("#sound").setAttribute("aria-label", audio.paused
        ? tr("Ton einschalten", "Enable sound")
        : tr("Ton ausschalten", "Mute sound"));
    mode(daily);
    if (shared)
        $("#best").textContent = tr("Geteilte Route #", "Shared route #") + shared;
}
$("#lang").onclick = () => {
    german = !german;
    try {
        localStorage.setItem("echo-language", tr("de", "en"));
    }
    catch { }
    localize();
};
daily = !shared;
localize();
resize();
window.onresize = resize;
requestAnimationFrame(frame);
