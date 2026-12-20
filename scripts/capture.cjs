// DraftSky screenshots + demo video capture (Playwright + Chromium).
// Usage:
//   NODE_PATH=/path/to/node_modules node scripts/capture.cjs shots
//   NODE_PATH=/path/to/node_modules node scripts/capture.cjs video
// Env: CHROME_PATH (default /opt/meta-chromium/chrome if present),
//      DRAFTSKY_URL (default: local index.html file URL)
const fs = require("fs");
const path = require("path");
const {pathToFileURL} = require("url");
const {chromium} = require("playwright");

const ROOT = path.resolve(__dirname, "..");
const URL = process.env.DRAFTSKY_URL || pathToFileURL(path.join(ROOT, "index.html")).href;
const MODE = process.argv[2] || "shots";
// Full 20-step draft used for screenshots/video (bans and picks interleaved
// exactly as the app's SEQ order expects).
const DRAFT = [
    "Renekton", "Azir", "Lee Sin", "Jinx", "Ahri", "Lulu", // ban phase 1
    "Vi", "Aatrox", "Orianna", "Ashe", "Rakan", "Lucian", // pick phase 1
    "Camille", "Syndra", "Kai'Sa", "Karma", // ban phase 2
    "Leona", "K'Sante", "Viktor", "Xin Zhao", // pick phase 2
];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function launch() {
    const policy = "/tmp/v9-webgl-allowed-domains.txt";
    const args = ["--no-sandbox", "--disable-dev-shm-usage"];
    if (fs.existsSync(policy)) {
        const crypto = require("crypto");
        const hash = crypto.createHash("sha256").update(fs.readFileSync(policy)).digest("hex");
        args.push(`--hatch-webgl-allowed-domains-file=${policy}`,
            `--hatch-webgl-allowed-domains-sha256=${hash}`);
    }
    const exe = process.env.CHROME_PATH ||
        (fs.existsSync("/opt/meta-chromium/chrome") ? "/opt/meta-chromium/chrome" : undefined);
    return chromium.launch({headless: true, executablePath: exe, args});
}

async function freshPage(context) {
    const page = await context.newPage();
    page.on("dialog", (d) => d.accept());
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(URL);
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await page.waitForSelector("#pool .champ");
    return {page, errors};
}

async function clickChamp(page, name, pause = 120) {
    const btn = page.locator(`[data-champ="${name.replace(/"/g, '\\"')}"]`);
    await btn.scrollIntoViewIfNeeded();
    await btn.click();
    await sleep(pause);
}

async function scrollTo(page, selector, pause = 500) {
    await page.evaluate((sel) => {
        document.querySelector(sel).scrollIntoView({behavior: "smooth", block: "start"});
    }, selector);
    await sleep(pause);
}

async function shots(browser) {
    const dir = path.join(ROOT, "screenshots");
    fs.mkdirSync(dir, {recursive: true});
    const ctx = await browser.newContext({viewport: {width: 1600, height: 1000}});
    const {page, errors} = await freshPage(ctx);

    for (const name of DRAFT.slice(0, 12)) await clickChamp(page, name, 60);
    await page.evaluate(() => window.scrollTo(0, 0));
    await sleep(400);
    await page.screenshot({path: path.join(dir, "1-draft-board.jpg"), type: "jpeg", quality: 92});

    await scrollTo(page, '[aria-label="Recommendations"]', 700);
    await page.screenshot({path: path.join(dir, "2-recommendations.jpg"), type: "jpeg", quality: 92});

    await scrollTo(page, '[aria-label="Opponent scouting"]', 700);
    await page.screenshot({path: path.join(dir, "3-scouting.jpg"), type: "jpeg", quality: 92});

    for (const name of DRAFT.slice(12)) await clickChamp(page, name, 60);
    await page.click("#macroBtn");
    await scrollTo(page, '[aria-label="Macro plan"]', 700);
    await page.screenshot({path: path.join(dir, "4-macro-plan.jpg"), type: "jpeg", quality: 92});

    await page.evaluate(() => window.scrollTo(0, 0));
    await sleep(300);
    await page.click("#blueWinBtn");
    await sleep(400);
    await scrollTo(page, '[aria-label="Champion pool"]', 700);
    await page.screenshot({path: path.join(dir, "5-fearless-game2.jpg"), type: "jpeg", quality: 92});

    const state = await page.evaluate(() => ({
        series: document.getElementById("seriesLabel").textContent,
        turn: document.getElementById("turnLabel").textContent,
        locked: document.querySelectorAll(".champ.unavailable").length,
    }));
    console.log("shots done", JSON.stringify(state));
    if (errors.length) throw new Error("page errors: " + errors.join("\n"));
    await ctx.close();
}

async function video(browser) {
    const dir = path.join(ROOT, "video-raw");
    fs.mkdirSync(dir, {recursive: true});
    const ctx = await browser.newContext({
        viewport: {width: 1280, height: 720},
        recordVideo: {dir, size: {width: 1280, height: 720}},
    });
    const {page, errors} = await freshPage(ctx);
    // Caption bar + fake cursor so the recording reads without voiceover.
    await page.evaluate(() => {
        const cap = document.createElement("div");
        cap.id = "demo-caption";
        cap.style.cssText = "position:fixed;left:50%;transform:translateX(-50%);bottom:18px;z-index:9999;" +
            "background:rgba(5,10,22,.92);color:#fff;border:1px solid #38bdf8;border-radius:12px;" +
            "padding:12px 20px;font:600 21px system-ui,sans-serif;text-align:center;max-width:92%;line-height:1.35";
        document.body.appendChild(cap);
        const cur = document.createElement("div");
        cur.style.cssText = "position:fixed;width:18px;height:18px;border-radius:50%;z-index:10000;" +
            "background:rgba(251,191,36,.9);border:2px solid #fff;pointer-events:none;left:-40px;top:-40px";
        document.body.appendChild(cur);
        document.addEventListener("mousemove", (e) => {
            cur.style.left = (e.clientX - 9) + "px";
            cur.style.top = (e.clientY - 9) + "px";
        });
    });
    const caption = async (text, pause = 2600) => {
        await page.evaluate((t) => {
            document.getElementById("demo-caption").textContent = t;
        }, text);
        await sleep(pause);
    };

    await caption("DraftSky — draft, scouting and macro plan in one offline page", 3400);
    await scrollTo(page, '[aria-label="Opponent scouting"]', 900);
    await caption("Scout the opponent: tendencies, tempo, objectives (sample data, labelled)", 3400);
    await page.selectOption("#opponentSelect", "sample-b");
    await sleep(1600);
    await page.selectOption("#opponentSelect", "sample-a");
    await sleep(1200);
    await page.evaluate(() => window.scrollTo({top: 0, behavior: "smooth"}));
    await sleep(900);
    await caption("Run the full 20-step draft — Fearless Draft locks earlier picks", 3000);
    // First ban via the recommendation engine's own Apply button.
    await scrollTo(page, '[aria-label="Recommendations"]', 800);
    await caption("Every suggested ban/pick explains itself — no black box", 3200);
    const firstRec = page.locator("[data-apply]").first();
    await firstRec.scrollIntoViewIfNeeded();
    await firstRec.click();
    await sleep(1400);
    // Remaining steps: skip whichever champion the recommendation just used.
    const usedName = await page.evaluate(() =>
        document.querySelector("#blueBoard .slot.filled span").textContent);
    console.log("recommendation applied:", usedName);
    for (const name of DRAFT.filter((n) => n !== usedName)) {
        await clickChamp(page, name, 650);
    }
    await page.evaluate(() => window.scrollTo({top: 0, behavior: "smooth"}));
    await sleep(900);
    await caption("Draft complete — live strength read and Fearless pool depth up top", 3400);
    await scrollTo(page, '[aria-label="Macro plan"]', 800);
    await page.click("#macroBtn");
    await sleep(600);
    await caption("Macro plan: win condition, lane priorities, objective checklist", 3600);
    const checks = page.locator("[data-check]");
    for (let i = 0; i < 3; i++) {
        await checks.nth(i).click();
        await sleep(700);
    }
    await page.evaluate(() => window.scrollTo({top: 0, behavior: "smooth"}));
    await sleep(900);
    await caption("Record Game 1 — Game 2 opens with all Game 1 picks Fearless-locked", 3200);
    await page.click("#blueWinBtn");
    await sleep(1200);
    await scrollTo(page, '[aria-label="Champion pool"]', 800);
    await caption("10 champions locked for both teams. Bans do not carry over.", 3200);
    await scrollTo(page, '[aria-label="Save and load"]', 800);
    await caption("Export the whole series as JSON, share it, import it back", 3000);
    await page.click("details summary");
    await sleep(500);
    await page.click("#exportTextBtn");
    await sleep(1400);
    const exported = await page.evaluate(() => document.getElementById("jsonBox").value);
    await page.evaluate(() => window.scrollTo({top: 0, behavior: "smooth"}));
    await sleep(800);
    await page.click("#resetSeriesBtn");
    await sleep(1000);
    await scrollTo(page, '[aria-label="Save and load"]', 800);
    await page.evaluate((v) => {
        document.getElementById("jsonBox").value = v;
    }, exported);
    await page.click("#importTextBtn");
    await sleep(1000);
    await page.evaluate(() => window.scrollTo({top: 0, behavior: "smooth"}));
    await sleep(800);
    await caption("Series restored. Single HTML file, offline, no accounts. DraftSky.", 3800);
    if (errors.length) throw new Error("page errors: " + errors.join("\n"));
    await ctx.close(); // flushes the .webm
    const files = fs.readdirSync(dir).filter((f) => f.endsWith(".webm"));
    console.log("video done:", files.join(", "));
}

(async () => {
    const browser = await launch();
    try {
        if (MODE === "video") await video(browser); else await shots(browser);
    } finally {
        await browser.close();
    }
})().catch((e) => {
    console.error(e);
    process.exit(1);
});
