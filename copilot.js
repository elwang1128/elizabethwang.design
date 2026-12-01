// Copilot Q&A (copilot-qa.html, and its card on the homepage): scripted
// scenes built from the real screens. Each scene is laid out at the screens'
// own pixel size (a 2000px-wide stage) and scaled to fit its frame, so the
// cursor, popovers and callouts stay lined up at any width.
//
// Markup: <figure class="cq-shot" data-cq="before during after moderation">.
// Optional: data-cq-fit (frame width as a share of the figure), and
// data-cq-quiet (no callouts: the hero and the homepage card). Stage pills
// (.cq-steps buttons) and texts (.stage-text[data-stage]) in the same
// [data-cq-box] follow along. A scene plays only while it is on screen, then
// the next one comes up on its own.
(function () {
  const IMG = "assets/images/";
  const STAGGER_MS = 700;
  const READ_MS = 2200;

  // A callout at stage pixel (x, y), in a scene of size W × H
  const SPARK = '<span class="callout-spark" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M6 1.5c.4 2.6 1.9 4.1 4.5 4.5-2.6.4-4.1 1.9-4.5 4.5C5.6 7.9 4.1 6.4 1.5 6 4.1 5.6 5.6 4.1 6 1.5zM12 9c.2 1.4 1 2.2 2.5 2.5-1.4.2-2.3 1-2.5 2.5-.2-1.4-1-2.3-2.5-2.5C11 11.2 11.8 10.4 12 9z"/></svg></span>';
  const note = (group, x, y, side, len, label, W, H) =>
    `<span class="callout callout--${side}" data-group="${group}" style="--x: ${((x / W) * 100).toFixed(2)}%; --y: ${((y / H) * 100).toFixed(2)}%; --len: ${len}"><span class="callout-line"></span><span class="callout-label">${label.replace("✦ ", SPARK)}</span></span>`;

  // The Teams window around the Q&A feed (its middle is see-through), with
  // the feed screens set in it. Feed screens are scaled so their cards are
  // the same width in every scene.
  const feedShell = (inner) =>
    `<div class="cq-view" style="left: 111px; top: 168px; width: 1889px; height: 1271px; background: #fff">${inner}</div>` +
    `<img class="cq-shell" src="${IMG}copilot-qa-feed-shell.webp" alt="" />`;

  const TRANSCRIPT = [
    ["Maya Atkins", "MA", "0:12", "Good morning, everyone, and welcome to Spring Kickoff. Let’s start with what matters most this year."],
    ["Maya Atkins", "MA", "0:31", "Our top priority is making our products easier to use, and that starts with listening to customers."],
    ["Maya Atkins", "MA", "0:58", "This spring we’re launching a new feedback tool, so store and support teams can send customer feedback straight to product teams."],
    ["Daniel Folk", "DF", "1:24", "Each product team will review that feedback monthly, and store leads will get a quarterly update on what changed."],
    ["Daniel Folk", "DF", "1:52", "And retail teams will get hands-on access to new products two weeks before each launch."],
  ];

  const SCENES = {
    // Before: scroll the event page in Teams down to Q&A, turn Copilot on
    // with the sparkle button, then turn on moderation in its popover
    before: {
      w: 2000,
      h: 1439,
      label: "Before the event: the organizer scrolls the event page in Teams to Q&A and turns on Copilot with the sparkle button, then turns on moderation",
      html: (W, H) =>
        `<div class="cq-view" style="left: 111px; top: 74px; width: 1889px; height: 1365px; background: #fbfbfb">` +
        `<img class="cq-scroll" data-el="page" src="${IMG}copilot-qa-before-page.webp" alt="" style="width: 1889px" /></div>` +
        `<img class="cq-shell" src="${IMG}copilot-qa-shell.webp" alt="" />` +
        `<img class="cq-layer cq-pop" data-el="pop-off" src="${IMG}copilot-qa-popover-off.png" alt="" style="left: 697px; top: 924px; width: 670px" />` +
        `<img class="cq-layer cq-pop" data-el="pop-on" src="${IMG}copilot-qa-popover-on.png" alt="" style="left: 697px; top: 924px; width: 670px" />`,
      notes: (W, H) =>
        note("sparkle", 1268, 927, "left", 6, "✦ Copilot on / off", W, H) +
        note("on", 770, 996, "left", 5, "Copilot is on", W, H) +
        note("moderate", 1282, 1090, "right", 4, "Moderation on", W, H),
      steps: [
        ["wait", 700],
        ["scroll", "page", 561, 2400],
        ["wait", 300],
        ["cursor", 1640, 1230, 0],
        ["callouts", "sparkle"],
        ["cursor", 1275, 927, 900],
        ["click"],
        ["show", "pop-off"],
        ["wait", 350],
        ["callouts", "on"],
        ["cursor", 1236, 1090, 700],
        ["click"],
        ["show", "pop-on"],
        ["wait", 250],
        ["callouts", "moderate"],
        ["wait", 500],
      ],
    },

    // During: the live event, with the conference video on stage and the
    // transcript writing itself in the panel on the right
    during: {
      w: 2000,
      h: 1125,
      label: "During the event: the live keynote in Teams, with the transcript writing itself as the presenters speak",
      html: () =>
        `<img class="cq-base" src="${IMG}copilot-qa-during.webp" alt="" />` +
        `<video class="cq-video" src="${IMG}copilot-qa-conference.mp4" muted loop playsinline preload="none" disablepictureinpicture disableremoteplayback style="left: 350px; top: 307px; width: 1140px; height: 638px"></video>` +
        `<div class="cq-transcript" data-el="transcript" style="left: 1510px; top: 214px; width: 470px; height: 890px"></div>`,
      notes: (W, H) =>
        note("live", 760, 600, "right", 8, "The live event", W, H) +
        note("transcript", 1506, 172, "left", 6, "Live transcript", W, H) +
        note("source", 1512, 640, "left", 6, "✦ Copilot answers from it", W, H),
      steps: [
        ["live"],
        ["wait", 1200],
        ["callouts", "live"],
        ["callouts", "transcript"],
        ["wait", 1500],
        ["callouts", "source"],
        ["wait", 2500],
      ],
    },

    // After: Open for Q&A on the event page opens the dedicated Q&A feed,
    // where Copilot works through the open questions
    after: {
      w: 2000,
      h: 1439,
      label: "After the event: Open for Q&A on the event page opens the dedicated Q&A feed, where Copilot answers the open questions and its answers are marked best",
      html: () =>
        `<img class="cq-base" src="${IMG}copilot-qa-after.webp" alt="" />` +
        `<div class="cq-layer" data-el="feed">` +
        feedShell(
          `<img class="cq-feed" src="${IMG}copilot-qa-feed-answering.webp" alt="" style="left: 0; width: 1889px" />` +
            `<img class="cq-feed cq-layer cq-scroll" data-el="done" src="${IMG}copilot-qa-feed-done.webp" alt="" style="left: 0; width: 1889px" />`
        ) +
        `</div>`,
      notes: (W, H) =>
        note("open", 1445, 652, "left", 6, "Open for Q&amp;A", W, H) +
        note("answering", 530, 381, "left", 3, "✦ Answering", W, H) +
        note("finished", 520, 375, "left", 3, "✦ Done", W, H) +
        note("best", 611, 697, "left", 4, "Best answer", W, H) +
        note("agent", 738, 731, "right", 4, "Labeled as AI", W, H),
      steps: [
        ["wait", 600],
        ["callouts", "open"],
        ["cursor", 1330, 1040, 0],
        ["cursor", 1649, 652, 900],
        ["click"],
        ["show", "feed"],
        ["hideCursor"],
        ["wait", 1200],
        ["callouts", "answering"],
        ["show", "done"],
        ["wait", 500],
        ["callouts", "finished"],
        ["callouts", "best"],
        ["callouts", "agent"],
        ["scroll", "done", 600, 2200],
        ["wait", 1200],
      ],
    },

    // Moderation: Copilot's posts wait in review; a thumbs up opens the
    // feedback dialog
    moderation: {
      w: 2000,
      h: 1439,
      label: "Moderation on: in the In review tab, Copilot's posts wait to be published or dismissed, and a thumbs up opens a dialog to send feedback on the answer",
      html: () =>
        feedShell(`<img class="cq-feed" src="${IMG}copilot-qa-feed-review.webp" alt="" style="left: 46px; width: 1797px" />`) +
        `<div class="cq-layer cq-modal" data-el="modal"><img src="${IMG}copilot-qa-feedback.png" alt="" style="left: 613px; top: 470px; width: 885px" /></div>`,
      notes: (W, H) =>
        note("tab", 655, 277, "left", 4, "In review", W, H) +
        note("publish", 626, 774, "left", 4, "Publish or dismiss", W, H) +
        note("feedback", 636, 526, "left", 4, "Feedback on the answer", W, H),
      steps: [
        ["wait", 600],
        ["callouts", "tab"],
        ["callouts", "publish"],
        ["cursor", 1300, 1150, 0],
        ["cursor", 927, 774, 1000],
        ["click"],
        ["show", "modal"],
        ["hideCursor"],
        ["wait", 400],
        ["callouts", "feedback"],
        ["wait", 600],
      ],
    },
  };

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  document.querySelectorAll("[data-cq]").forEach((shot) => {
    const names = shot.dataset.cq.split(/\s+/).filter((n) => SCENES[n]);
    const quiet = shot.hasAttribute("data-cq-quiet");
    const fitW = Number(shot.dataset.cqFit || 0.94);
    const box = shot.closest("[data-cq-box]") || shot;
    const steps = Array.from(box.querySelectorAll(".cq-steps li"));
    const texts = Array.from(box.querySelectorAll(".stage-text[data-stage]"));

    // Build the scenes (the fallback still inside the figure is replaced)
    shot.querySelectorAll(".cq-fallback").forEach((el) => el.remove());
    const scenes = names.map((name, i) => {
      const s = SCENES[name];
      const el = document.createElement("div");
      el.className = "cq-scene";
      if (i === 0) el.classList.add("is-active");
      el.setAttribute("role", "img");
      el.setAttribute("aria-label", s.label);
      el.innerHTML =
        `<div class="cq-frame"><div class="cq-stage" style="width: ${s.w}px; height: ${s.h}px">${s.html(s.w, s.h)}` +
        `<span class="cq-cursor" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 2.5v17.2l4.6-4.3 2.9 6.6 3-1.3-2.9-6.5H18z"/></svg></span></div>` +
        (quiet ? "" : `<div class="cq-notes">${s.notes(s.w, s.h)}</div>`) +
        `</div>`;
      shot.appendChild(el);
      return { name, s, el, frame: el.querySelector(".cq-frame"), stage: el.querySelector(".cq-stage"), cursor: el.querySelector(".cq-cursor") };
    });

    // Fit every scene's stage into the figure
    function fit() {
      const W = shot.clientWidth;
      const H = shot.clientHeight;
      if (!W || !H) return;
      scenes.forEach(({ s, frame, stage }) => {
        const k = Math.min((W * fitW) / s.w, (H * 0.9) / s.h);
        frame.style.width = s.w * k + "px";
        frame.style.height = s.h * k + "px";
        stage.style.transform = `scale(${k})`;
      });
    }
    new ResizeObserver(fit).observe(shot);
    fit();

    let index = 0;
    let inView = false;
    let gen = 0; // bumps on every stop/start so old runs quit

    function reset(sc) {
      // Everything snaps back with no animation
      sc.el.classList.add("is-resetting");
      sc.el.querySelectorAll(".is-on").forEach((el) => {
        el.style.setProperty("--delay", "0ms");
        el.classList.remove("is-on");
      });
      sc.el.querySelectorAll(".cq-scroll").forEach((el) => {
        el.style.transition = "none";
        el.style.transform = "";
      });
      sc.cursor.style.transition = "none";
      sc.cursor.classList.remove("is-shown", "is-click");
      const video = sc.el.querySelector("video");
      if (video) video.pause();
      const t = sc.el.querySelector(".cq-transcript");
      if (t) t.innerHTML = "";
      void sc.el.offsetWidth;
      sc.el.classList.remove("is-resetting");
    }

    // Scenes change like the Events App reels: the one on screen slides out
    // to the left as the next slides in from the right
    const SLIDE_MS = 1000;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let leaveTimer = 0;

    function park(sc) {
      sc.el.classList.add("is-parked");
      sc.el.classList.remove("is-active", "is-leaving");
      void sc.el.offsetWidth;
      sc.el.classList.remove("is-parked");
    }

    // The transcript writes itself, a word at a time, while the scene runs
    async function transcribe(t, g) {
      for (const [name, initials, time, text] of TRANSCRIPT) {
        if (g !== gen) return;
        const entry = document.createElement("div");
        entry.className = "cq-line";
        entry.innerHTML = `<span class="cq-avatar" data-who="${initials}">${initials}</span><div><p class="cq-who">${name} <span>${time}</span></p><p class="cq-said"></p></div>`;
        t.appendChild(entry);
        const said = entry.querySelector(".cq-said");
        for (const word of text.split(" ")) {
          await sleep(110 + Math.random() * 90);
          if (g !== gen) return;
          said.textContent += (said.textContent ? " " : "") + word;
        }
        await sleep(500);
      }
    }

    async function callouts(sc, group, g) {
      const els = Array.from(sc.el.querySelectorAll(`.callout[data-group="${group}"]`));
      if (!els.length) {
        await sleep(900); // no callouts (hero, homepage): a short beat instead
        return g === gen;
      }
      let delay = 0;
      els.forEach((c) => {
        c.style.setProperty("--delay", delay + "ms");
        c.classList.add("is-on");
        delay += STAGGER_MS;
      });
      await sleep(delay - STAGGER_MS + 600 + READ_MS);
      if (g !== gen) return false;
      els.forEach((c) => {
        c.style.setProperty("--delay", "0ms");
        c.classList.remove("is-on");
      });
      await sleep(350);
      return g === gen;
    }

    async function play(sc, g) {
      const el = (name) => sc.el.querySelector(`[data-el="${name}"]`);
      for (const [op, a, b, c] of sc.s.steps) {
        if (g !== gen) return;
        if (op === "wait") await sleep(a);
        else if (op === "scroll") {
          const target = el(a);
          target.style.transition = `transform ${c}ms cubic-bezier(0.45, 0, 0.25, 1)`;
          target.style.transform = `translateY(-${b}px)`;
          await sleep(c);
        } else if (op === "cursor") {
          sc.cursor.style.transition = c ? `transform ${c}ms cubic-bezier(0.45, 0, 0.25, 1), opacity 0.3s ease` : "opacity 0.3s ease";
          sc.cursor.style.transform = `translate(${a}px, ${b}px)`;
          sc.cursor.classList.add("is-shown");
          await sleep(c || 300);
        } else if (op === "click") {
          sc.cursor.classList.add("is-click");
          await sleep(320);
          sc.cursor.classList.remove("is-click");
        } else if (op === "hideCursor") sc.cursor.classList.remove("is-shown");
        else if (op === "show") el(a).classList.add("is-on");
        else if (op === "callouts") {
          if (!(await callouts(sc, a, g))) return;
        } else if (op === "live") {
          const video = sc.el.querySelector("video");
          if (video) {
            video.preload = "auto";
            const p = video.play();
            if (p) p.catch(() => {});
          }
          transcribe(el("transcript"), g);
        }
      }
      await sleep(900);
      if (g === gen) show((index + 1) % scenes.length);
    }

    function show(i) {
      gen++;
      const g = gen;
      const from = scenes[index];
      const to = scenes[i];
      const slide = i !== index && inView && !reduce.matches;
      clearTimeout(leaveTimer);
      scenes.forEach((sc) => {
        if (sc === to || (slide && sc === from)) return;
        reset(sc);
        park(sc);
      });
      reset(to);
      if (slide) {
        park(to); // ready on the right, then both move
        from.el.classList.remove("is-active");
        from.el.classList.add("is-leaving");
        to.el.classList.add("is-active");
        leaveTimer = setTimeout(() => {
          reset(from);
          park(from);
        }, SLIDE_MS);
      } else {
        to.el.classList.add("is-parked", "is-active");
        void to.el.offsetWidth;
        to.el.classList.remove("is-parked");
      }
      index = i;
      steps.forEach((li, k) => {
        li.classList.toggle("is-current", k === i);
        const b = li.querySelector("button");
        if (k === i) b.setAttribute("aria-current", "step");
        else b.removeAttribute("aria-current");
      });
      texts.forEach((t) => (t.hidden = Number(t.dataset.stage) !== i));
      if (inView) setTimeout(() => g === gen && play(to, g), slide ? SLIDE_MS : 60);
    }

    steps.forEach((li, i) => li.querySelector("button").addEventListener("click", () => show(i)));

    new IntersectionObserver(
      (entries) => {
        const now = entries[0].isIntersecting;
        if (now === inView) return;
        inView = now;
        if (inView) show(index);
        else {
          gen++;
          scenes.forEach(reset);
        }
      },
      { threshold: 0.25 }
    ).observe(shot);
  });
})();

// Question states (copilot-qa.html): each pill shows its card and caption
(function () {
  document.querySelectorAll("[data-cq-variants]").forEach((box) => {
    const buttons = Array.from(box.querySelectorAll("button[data-variant]"));
    const shots = Array.from(box.querySelectorAll(".cq-variant-shot img"));
    const texts = Array.from(box.querySelectorAll(".cq-variant-text"));
    const pick = (i) => {
      buttons.forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.variant) === i)));
      shots.forEach((img, k) => img.classList.toggle("is-on", k === i));
      texts.forEach((t, k) => (t.hidden = k !== i));
    };
    buttons.forEach((b) => b.addEventListener("click", () => pick(Number(b.dataset.variant))));
    // Published / In review tabs: each shows its own pills, starting on the first
    const tabs = Array.from(box.querySelectorAll(".cq-variant-tabs [role='tab']"));
    const rows = Array.from(box.querySelectorAll(".cq-variant-group[data-view]"));
    const view = (name) => {
      tabs.forEach((t) => {
        const on = t.dataset.view === name;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
      });
      rows.forEach((r) => (r.hidden = r.dataset.view !== name));
      const row = rows.find((r) => r.dataset.view === name);
      pick(Number(row.querySelector("button").dataset.variant));
    };
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => {
        if (t.getAttribute("aria-selected") !== "true") view(t.dataset.view);
      });
      t.addEventListener("keydown", (e) => {
        const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!step) return;
        e.preventDefault();
        const next = tabs[(i + step + tabs.length) % tabs.length];
        view(next.dataset.view);
        next.focus();
      });
    });
  });
})();

// Homepage card (index.html): an attendee's question with Copilot's answer
// waiting in review. The cursor glides to Publish and clicks, and the post
// changes in place into the published one. Then it leaves and the loop
// starts again. Runs only while on screen.
(function () {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  document.querySelectorAll("[data-cq-card]").forEach((demo) => {
    let gen = 0;
    const set = (...cls) => {
      demo.className = "cq-card-demo " + cls.join(" ");
    };

    const post = demo.querySelector(".cq-post--main");
    const cursor = demo.querySelector(".cq-card-cursor");
    const publish = demo.querySelector(".cq-btn--publish");

    // Aim the cursor at the middle of Publish (in the review layout)
    function aim() {
      const p = post.getBoundingClientRect();
      const b = publish.getBoundingClientRect();
      if (!p.width) return;
      cursor.style.setProperty("--cx", ((b.left + b.width * 0.45 - p.left) / p.width) * 100 + "%");
      cursor.style.setProperty("--cy", ((b.top + b.height * 0.55 - p.top) / p.height) * 100 + "%");
    }

    // On first load the feed is already in place (no fade); later loops
    // scroll in and fade in
    let first = true;

    async function loop(g) {
      while (g === gen) {
        if (first) {
          first = false;
          demo.classList.add("is-still");
          set("is-in", "is-still");
          void demo.offsetWidth;
          set("is-in");
          aim();
          await sleep(900);
        } else {
          set(); // parked below, hidden
          await sleep(700);
          aim();
          if (g !== gen) return;
          set("is-in");
          await sleep(1300);
        }
        if (g !== gen) return;
        set("is-in", "is-pointing");
        await sleep(1300);
        if (g !== gen) return;
        set("is-in", "is-pointing", "is-click");
        await sleep(260);
        if (g !== gen) return;
        set("is-in", "is-published");
        await sleep(3600);
        if (g !== gen) return;
        set("is-out", "is-published");
        await sleep(1100);
      }
    }

    new IntersectionObserver((entries) => {
      gen++;
      if (!entries[0].isIntersecting) return;
      if (reduce.matches) set("is-in", "is-published");
      else loop(gen);
    }).observe(demo);
  });
})();
