(function () {
    const themes = {
        "Espresso":   ["#140d0a","#211712","#2c1f18","#453228","#f5ebe0","#bba796","#d9a066","#140d0a","dark"],
        "Butter":     ["#fdf6d8","#fffbea","#f7edc0","#e3d59a","#2e2710","#6d6236","#8a5a00","#ffffff","light"],
        "Midnight":    ["#000000","#111111","#1a1a1a","#2b2b2b","#f2f1ee","#aaa8a4","#65b8ff","#000000","dark"],
        "Slate":      ["#1e242c","#29313b","#323b47","#465160","#eef2f6","#a7b3c1","#8fc1ff","#1e242c","dark"],
        "Cherry Cola":["#170a0c","#241114","#2f171b","#4a262c","#fbeeee","#c3a3a6","#ff6b6b","#170a0c","dark"],
        "Grape Soda": ["#110f24","#1b1836","#242047","#393366","#efeefc","#aeaad0","#b49bff","#110f24","dark"],
        "Matcha":     ["#1a1d12","#25291a","#2f3421","#464c33","#f2f4e6","#b3b89c","#c5d86d","#1a1d12","dark"],
        "Lavender":   ["#f4f0fc","#ffffff","#e9e2f8","#d2c7ec","#221a36","#5f5578","#6a3fc4","#ffffff","light"],
        "Peach":      ["#fff0e6","#fffaf6","#ffe2d0","#f2c6aa","#35190b","#7a5646","#b84a17","#ffffff","light"],
        "Blueberry":  ["#eef3ff","#ffffff","#e0e9ff","#c3d1f2","#121c38","#4c5878","#3350c8","#ffffff","light"],
        "Newsprint":  ["#ecebe6","#f8f7f3","#e0dfd8","#c6c4bb","#141412","#55544e","#141412","#ffffff","light"],
        "Charcoal":   ["#161616","#212121","#2a2a2a","#3b3b3b","#f2f1ee","#aaa8a4","#f2c14e","#161616","dark"],
        "Cast Iron":  ["#1c1a19","#272422","#312d2a","#45403c","#f3efea","#b0a79f","#ff8a5c","#1c1a19","dark"],
        "Forest":     ["#17211d","#1f2b26","#273630","#3a4a43","#f1f3ec","#a9b7ae","#9fd68a","#17211d","dark"],
        "Plum":       ["#1d1420","#2a1e2e","#35263a","#4a3850","#f6eef7","#b9a7bd","#ff9ccf","#1d1420","dark"],
        "Ocean":      ["#0b1c24","#122a34","#183641","#2a4b58","#eaf6f7","#9dbcc2","#5fe0d0","#0b1c24","dark"],
        "Cookbook":   ["#f7f1e3","#fffaf0","#efe6d2","#d8ccb2","#2b241c","#6b5f50","#a63a24","#ffffff","light"],
        "Clean":      ["#ffffff","#f4f4f4","#ebebeb","#d6d6d6","#161616","#5e5e5e","#1c5fd4","#ffffff","light"],
        "Mint":       ["#eef7f1","#ffffff","#e0efe5","#c2dacb","#14261c","#4f6658","#1f7a4d","#ffffff","light"],
        "Strawberry": ["#fff1f2","#ffffff","#ffe3e7","#f3c5cc","#33161b","#7a555c","#c2274a","#ffffff","light"],
        "OD Green":   ["#343a22","#404729","#4a5230","#636c45","#f2f0e1","#c9c8ab","#e0b96f","#22260f","dark"],
        "Desert Tan": ["#e6d9bc","#f3ead4","#dccda9","#bba982","#2a2415","#584d33","#4b5320","#ffffff","light"]
    };
    const vars = ["background","surface","surface-hover","border","text","muted","accent","on-accent"];

    const style = document.createElement("style");
    style.textContent = `
        .primary-button, .cooking-timer-button, .main { color: var(--on-accent) !important; }
        #theme-toggle, #theme-panel { position: fixed; right: 16px; z-index: 50;
            background: var(--surface); border: 1px solid var(--border, var(--line)); color: var(--text); }
        #theme-toggle { bottom: calc(16px + env(safe-area-inset-bottom, 0px)); width: 31px; height: 31px;
            min-height: 0; padding: 0; border-radius: 50%; cursor: pointer; }
        #theme-toggle::before { content: ""; position: absolute; inset: -7px; }
        #theme-toggle::after { content: ""; display: block; width: 16.5px; height: 16.5px; margin: auto;
            border-radius: 50%; background: var(--accent); }
        #theme-panel { bottom: calc(57px + env(safe-area-inset-bottom, 0px)); width: min(300px, calc(100% - 32px));
            max-height: 65%; overflow-y: auto; padding: 10px; border-radius: 14px;
            display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
        #theme-panel[hidden] { display: none; }
        #theme-panel button { display: flex; align-items: center; gap: 8px; min-height: 40px; padding: 6px 8px;
            font: inherit; font-size: 14px; text-align: left; color: var(--text); background: none;
            border: 1px solid transparent; border-radius: 8px; cursor: pointer; }
        #theme-panel button[aria-pressed="true"] { border-color: var(--accent); }
        #theme-panel i { flex: none; width: 20px; height: 20px; border-radius: 50%; border: 4px solid; }
    `;
    document.head.appendChild(style);

    function apply(name) {
        const theme = themes[name];
        const root = document.documentElement.style;
        vars.forEach((v, i) => root.setProperty("--" + v, theme[i]));
        root.setProperty("--bg", theme[0]);
        root.setProperty("--line", theme[3]);
        root.colorScheme = theme[8];
    }

    let saved = "Midnight";
    try { saved = localStorage.getItem("theme") || saved; } catch (e) {}
    if (!themes[saved]) saved = "Midnight";
    apply(saved);

    const toggle = document.createElement("button");
    toggle.id = "theme-toggle";
    toggle.type = "button";
    toggle.setAttribute("aria-label", "Change theme");
    toggle.setAttribute("aria-expanded", "false");

    const panel = document.createElement("div");
    panel.id = "theme-panel";
    panel.hidden = true;

    function show(open) {
        panel.hidden = !open;
        toggle.setAttribute("aria-expanded", String(open));
    }

    Object.keys(themes).forEach(name => {
        const option = document.createElement("button");
        option.type = "button";
        option.innerHTML = `<i style="background:${themes[name][6]};border-color:${themes[name][0]}"></i>${name}`;
        option.setAttribute("aria-pressed", String(name === saved));
        option.addEventListener("click", () => {
            apply(name);
            panel.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b === option)));
            try { localStorage.setItem("theme", name); } catch (e) {}
        });
        panel.appendChild(option);
    });

    toggle.addEventListener("click", () => show(panel.hidden));
    document.addEventListener("click", e => {
        if (!panel.contains(e.target) && e.target !== toggle) show(false);
    });
    document.addEventListener("keydown", e => { if (e.key === "Escape") show(false); });

    document.body.append(panel, toggle);
})();