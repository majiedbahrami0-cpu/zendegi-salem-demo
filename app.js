(() => {
  // ===== Data & Presets =====
  const MUSCLE_NAMES = {
    chest: 'سینه',
    shoulders: 'سرشانه',
    biceps: 'جلوبازو',
    triceps: 'پشت‌بازو',
    abs: 'شکم',
    back: 'زیربغل و پشت',
    legs: 'پا و باسن'
  };

  const PLANS = {
    push: {
      title: 'بالاتنه — سینه و پشت‌بازو',
      meta: '۴ حرکت • ۱۲ ست • تمرکز روی افزایش قدرت',
      tags: ['سینه', 'پشت‌بازو', 'سرشانه جلو'],
      exercises: [
        {
          id: 'bench',
          nameFa: 'پرس سینه هالتر',
          nameEn: 'Barbell Bench Press • دستگاه شماره ۴',
          last: '۸۰×۸ • ۸۰×۸ • ۸۲.۵×۶',
          tip: 'نکته مربی: کتف‌ها را به نیمکت بچسبانید و هنگام پایین آوردن دم بگیرید.',
          visual: 'bench',
          sets: [
            { reps: 8, weight: 80, done: false },
            { reps: 8, weight: 80, done: false },
            { reps: 6, weight: 82.5, done: false }
          ]
        },
        {
          id: 'incline',
          nameFa: 'پرس بالاسینه دمبل',
          nameEn: 'Incline Dumbbell Press • نیمکت شیب‌دار',
          last: '۳۰×۱۰ • ۳۰×۱۰ • ۳۲×۸',
          tip: 'زاویه نیمکت ۳۰ درجه باشد؛ آرنج‌ها حدود ۴۵ درجه به سمت بدن.',
          visual: 'bench',
          sets: [
            { reps: 10, weight: 30, done: false },
            { reps: 10, weight: 30, done: false },
            { reps: 8, weight: 32.5, done: false }
          ]
        },
        {
          id: 'fly',
          nameFa: 'قفسه سینه سیم‌کش (کراس‌اور)',
          nameEn: 'Cable Chest Fly • دستگاه شماره ۹',
          last: '۱۵×۱۲ • ۱۵×۱۲ • ۱۷.۵×۱۰',
          tip: 'در انتهای حرکت ۱ ثانیه مکث کنید تا انقباض کامل سینه حس شود.',
          visual: 'cable',
          sets: [
            { reps: 12, weight: 15, done: false },
            { reps: 12, weight: 15, done: false },
            { reps: 10, weight: 17.5, done: false }
          ]
        },
        {
          id: 'triceps',
          nameFa: 'پشت‌بازو سیم‌کش طنابی',
          nameEn: 'Rope Triceps Pushdown • دستگاه شماره ۱۲',
          last: '۲۵×۱۲ • ۲۵×۱۲ • ۳۰×۱۰',
          tip: 'آرنج‌ها را کنار پهلو ثابت نگه دارید و در پایین طناب را باز کنید.',
          visual: 'triceps',
          sets: [
            { reps: 12, weight: 25, done: false },
            { reps: 12, weight: 25, done: false },
            { reps: 10, weight: 30, done: false }
          ]
        }
      ]
    },
    pull: {
      title: 'کششی — زیربغل و جلوبازو',
      meta: '۴ حرکت • ۱۲ ست • فرم‌دهی و ضخامت پشت',
      tags: ['زیربغل و پشت', 'جلوبازو', 'سرشانه خلفی'],
      exercises: [
        {
          id: 'lat',
          nameFa: 'لت سیم‌کش از جلو',
          nameEn: 'Lat Pulldown • دستگاه شماره ۱۱',
          last: '۶۵×۱۰ • ۶۵×۱۰ • ۷۰×۸',
          tip: 'میله را تا بالای سینه بکشید و کمر را بیش از حد به عقب خم نکنید.',
          visual: 'lat',
          sets: [
            { reps: 10, weight: 65, done: false },
            { reps: 10, weight: 65, done: false },
            { reps: 8, weight: 70, done: false }
          ]
        },
        {
          id: 'row',
          nameFa: 'قایقی سیم‌کش نشسته',
          nameEn: 'Seated Cable Row • دستگاه شماره ۱۴',
          last: '۶۰×۱۰ • ۶۵×۱۰ • ۶۵×۸',
          tip: 'سینه را بالا نگه دارید و در انتهای کشش کتف‌ها را به هم نزدیک کنید.',
          visual: 'cable',
          sets: [
            { reps: 10, weight: 60, done: false },
            { reps: 10, weight: 65, done: false },
            { reps: 8, weight: 65, done: false }
          ]
        },
        {
          id: 'curl',
          nameFa: 'جلوبازو هالتر EZ',
          nameEn: 'EZ-Bar Biceps Curl • فضای وزنه آزاد',
          last: '۳۰×۱۰ • ۳۵×۸ • ۳۵×۸',
          tip: 'بدون تاب دادن کمر، وزنه را کنترل‌شده بالا بیاورید و آرام پایین ببرید.',
          visual: 'bench',
          sets: [
            { reps: 10, weight: 30, done: false },
            { reps: 8, weight: 35, done: false },
            { reps: 8, weight: 35, done: false }
          ]
        },
        {
          id: 'facepull',
          nameFa: 'فیس‌پول طنابی',
          nameEn: 'Cable Face Pull • دستگاه شماره ۱۲',
          last: '۲۰×۱۵ • ۲۰×۱۵ • ۲۵×۱۲',
          tip: 'طناب را به سمت پیشانی بکشید تا سرشانه خلفی درگیر شود.',
          visual: 'cable',
          sets: [
            { reps: 15, weight: 20, done: false },
            { reps: 15, weight: 20, done: false },
            { reps: 12, weight: 25, done: false }
          ]
        }
      ]
    },
    legs: {
      title: 'پایین‌تنه — پا و شکم',
      meta: '۴ حرکت • ۱۲ ست • قدرت و استقامت پایین‌تنه',
      tags: ['پا و باسن', 'شکم'],
      exercises: [
        {
          id: 'squat',
          nameFa: 'اسکوات اسمیت',
          nameEn: 'Smith Machine Squat • دستگاه شماره ۱۹',
          last: '۹۰×۸ • ۱۰۰×۸ • ۱۱۰×۵',
          tip: 'زانوها در راستای پنجه پا حرکت کنند و ستون فقرات صاف بماند.',
          visual: 'squat',
          sets: [
            { reps: 8, weight: 90, done: false },
            { reps: 8, weight: 100, done: false },
            { reps: 5, weight: 110, done: false }
          ]
        },
        {
          id: 'legpress',
          nameFa: 'پرس پا دستگاه ۴۵ درجه',
          nameEn: '45° Leg Press • دستگاه شماره ۲۱',
          last: '۱۶۰×۱۲ • ۱۸۰×۱۰ • ۱۸۰×۱۰',
          tip: 'در بالاترین نقطه، زانوها را کاملاً قفل نکنید.',
          visual: 'squat',
          sets: [
            { reps: 12, weight: 160, done: false },
            { reps: 10, weight: 180, done: false },
            { reps: 10, weight: 180, done: false }
          ]
        },
        {
          id: 'legext',
          nameFa: 'جلوپا دستگاه',
          nameEn: 'Leg Extension • دستگاه شماره ۲۳',
          last: '۵۰×۱۲ • ۵۵×۱۲ • ۶۰×۱۰',
          tip: 'در بالاترین نقطه ۱ ثانیه مکث کنید و به آرامی پایین بیاورید.',
          visual: 'squat',
          sets: [
            { reps: 12, weight: 50, done: false },
            { reps: 12, weight: 55, done: false },
            { reps: 10, weight: 60, done: false }
          ]
        },
        {
          id: 'plank',
          nameFa: 'کرانچ سیم‌کش زانو زده',
          nameEn: 'Cable Crunch • دستگاه شماره ۱۲',
          last: '۳۵×۱۵ • ۴۰×۱۵ • ۴۰×۱۲',
          tip: 'حرکت را با انقباض شکم انجام دهید نه با خم کردن لگن.',
          visual: 'cable',
          sets: [
            { reps: 15, weight: 35, done: false },
            { reps: 15, weight: 40, done: false },
            { reps: 12, weight: 40, done: false }
          ]
        }
      ]
    }
  };

  // ===== App State =====
  let brand = JSON.parse(localStorage.getItem('gym_demo_brand_v2') || 'null') || {
    clubName: 'باشگاه زندگی سالم',
    athleteName: 'امیرحسین',
    coachName: 'مربی شهاب',
    accent: '#F97316'
  };

  let selectedMuscles = new Set(['chest', 'triceps']);
  let currentPlanKey = 'push';
  let activeExercises = clonePlan('push');
  let activeExIndex = 0;

  // Timers
  let sessionSeconds = 0;
  let sessionTimerId = null;
  let restTarget = 90;
  let restRemaining = 90;
  let restRunning = false;
  let restTimerId = null;

  function clonePlan(key) {
    return JSON.parse(JSON.stringify(PLANS[key].exercises));
  }

  // ===== Helpers =====
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  function toPersianDigits(val) {
    const map = ['۰','۱','۲','۳','۴','۵','۶','۷','۸','۹'];
    return String(val).replace(/\d/g, d => map[d]);
  }

  function formatMMSS(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return toPersianDigits(`${m}:${s}`);
  }

  function showToast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('show'), 2600);
  }

  function playBeep() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 880;
      gain.gain.setValueAtTime(0.16, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    } catch (_) {}
  }

  function hexToRgba(hex, alpha) {
    const c = hex.replace('#', '');
    const r = parseInt(c.substring(0, 2), 16);
    const g = parseInt(c.substring(2, 4), 16);
    const b = parseInt(c.substring(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  // ===== Branding =====
  function applyBrand() {
    document.documentElement.style.setProperty('--accent', brand.accent);
    document.documentElement.style.setProperty('--accent-soft', hexToRgba(brand.accent, 0.16));
    $('#clubNameText').textContent = brand.clubName;
    const cleanName = brand.clubName.replace(/^باشگاه\s*/, '').trim();
    $('#clubLogoLetter').textContent = (cleanName[0] || 'ب');
    $('#athleteNameText').textContent = brand.athleteName;
    $('#coachNameHome').textContent = brand.coachName;
    document.title = `${brand.clubName} — وب‌اپ اختصاصی`;

    $('#inputClubName').value = brand.clubName;
    $('#inputAthleteName').value = brand.athleteName;
    $('#inputCoachName').value = brand.coachName;
    $$('.swatch').forEach(s => s.classList.toggle('active', s.dataset.color === brand.accent));
  }

  // ===== Navigation =====
  function switchTab(tab) {
    $$('.view').forEach(v => v.classList.remove('active'));
    const target = $(`#view-${tab}`);
    if (target) target.classList.add('active');

    $$('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));

    if (tab === 'session') {
      startSessionClock();
      renderSession();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  $$('[data-tab]').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  $$('[data-goto]').forEach(el => {
    el.addEventListener('click', () => switchTab(el.dataset.goto));
  });

  // ===== Home Plan Rendering =====
  function renderHomePlan() {
    const plan = PLANS[currentPlanKey];
    $('#todayRoutineTitle').textContent = plan.title;
    $('#todayRoutineMeta').textContent = plan.meta;
    $('#todayRoutineTags').innerHTML = plan.tags.map(t => `<span class="chip">${t}</span>`).join('');
  }

  $('#startTodayWorkoutBtn').addEventListener('click', () => {
    activeExercises = clonePlan(currentPlanKey);
    activeExIndex = 0;
    switchTab('session');
    showToast('تمرین امروز شروع شد! موفق باشید 💪');
  });

  $('#renewDemoBtn').addEventListener('click', () => {
    showToast('در نسخه نهایی، کاربر مستقیم به درگاه پرداخت شهریه باشگاه وصل می‌شود.');
  });

  // ===== Body Map =====
  function renderSelectedMuscles() {
    $$('.muscle-group').forEach(g => {
      g.classList.toggle('active', selectedMuscles.has(g.dataset.muscle));
    });
    const bar = $('#selectedMusclesBar');
    if (selectedMuscles.size === 0) {
      bar.innerHTML = `<span class="section-muted">روی حداقل یک عضله روی نقشه بدن بزنید</span>`;
      return;
    }
    bar.innerHTML = [...selectedMuscles].map(m =>
      `<button class="selected-tag" data-remove-muscle="${m}">${MUSCLE_NAMES[m]} <span>×</span></button>`
    ).join('');

    bar.querySelectorAll('[data-remove-muscle]').forEach(b => {
      b.addEventListener('click', () => {
        selectedMuscles.delete(b.dataset.removeMuscle);
        renderSelectedMuscles();
      });
    });
  }

  $$('.muscle-group').forEach(g => {
    g.addEventListener('click', () => {
      const m = g.dataset.muscle;
      if (selectedMuscles.has(m)) selectedMuscles.delete(m);
      else selectedMuscles.add(m);
      renderSelectedMuscles();
    });
  });

  $('#buildWorkoutBtn').addEventListener('click', () => {
    if (selectedMuscles.has('legs')) currentPlanKey = 'legs';
    else if (selectedMuscles.has('back') || selectedMuscles.has('biceps')) currentPlanKey = 'pull';
    else currentPlanKey = 'push';
    activeExercises = clonePlan(currentPlanKey);
    activeExIndex = 0;
    renderHomePlan();
    switchTab('session');
    showToast('تمرین اختصاصی بر اساس عضلات انتخابی آماده شد!');
  });

  $('#startCardioBtn').addEventListener('click', () => {
    showToast('تایمر ۵ دقیقه گرم‌کردن و موبیلیتی فعال شد ⚡');
  });

  // ===== Live Workout Session =====
  function startSessionClock() {
    if (sessionTimerId) return;
    sessionTimerId = setInterval(() => {
      sessionSeconds++;
      $('#sessionElapsed').textContent = formatMMSS(sessionSeconds);
    }, 1000);
  }

  function exerciseSvg(type) {
    const map = {
      bench: './assets/ex-bench.jpg',
      lat: './assets/ex-lat.jpg',
      squat: './assets/ex-squat.jpg',
      triceps: './assets/ex-triceps.jpg',
      cable: './assets/ex-triceps.jpg'
    };
    const src = map[type] || './assets/ex-bench.jpg';
    return `<img src="${src}" alt="آموزش اجرای حرکت" class="ex-visual-img" />`;
  }

  function calcTotalVolume() {
    let total = 0;
    activeExercises.forEach(ex => {
      ex.sets.forEach(s => {
        if (s.done) total += s.reps * s.weight;
      });
    });
    return Math.round(total);
  }

  function renderSession() {
    const ex = activeExercises[activeExIndex];
    $('#exCounterText').textContent = `حرکت ${toPersianDigits(activeExIndex + 1)} از ${toPersianDigits(activeExercises.length)}`;
    $('#sessionVolumeText').textContent = `${toPersianDigits(calcTotalVolume())} کیلوگرم حجم`;

    $('#exStepsBar').innerHTML = activeExercises.map((_, i) => {
      const cls = i < activeExIndex ? 'done' : (i === activeExIndex ? 'current' : '');
      return `<div class="ex-step-seg ${cls}"></div>`;
    }).join('');

    $('#exNameFa').textContent = ex.nameFa;
    $('#exNameEn').textContent = ex.nameEn;
    $('#exLastRecord').textContent = ex.last;
    $('#exVisualContainer').innerHTML = exerciseSvg(ex.visual);
    $('#exCoachTip').textContent = ex.tip;

    const doneCount = ex.sets.filter(s => s.done).length;
    $('#setsDoneCounter').textContent = `${toPersianDigits(doneCount)}/${toPersianDigits(ex.sets.length)}`;

    const setsList = $('#setsList');
    setsList.innerHTML = ex.sets.map((s, idx) => `
      <div class="set-row ${s.done ? 'done' : ''}" data-set="${idx}">
        <div class="set-num">${toPersianDigits(idx + 1)}</div>
        <div class="stepper">
          <button class="step-btn" data-act="rep-minus" data-idx="${idx}">−</button>
          <span class="step-val mono">${toPersianDigits(s.reps)}</span>
          <button class="step-btn" data-act="rep-plus" data-idx="${idx}">+</button>
        </div>
        <div class="stepper">
          <button class="step-btn" data-act="wt-minus" data-idx="${idx}">−</button>
          <span class="step-val mono">${toPersianDigits(s.weight)}</span>
          <button class="step-btn" data-act="wt-plus" data-idx="${idx}">+</button>
        </div>
        <button class="set-check-btn" data-act="toggle-done" data-idx="${idx}" aria-label="ثبت ست">✓</button>
      </div>
    `).join('');

    setsList.querySelectorAll('[data-act]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        const setObj = ex.sets[idx];
        const act = btn.dataset.act;
        if (act === 'rep-plus') setObj.reps += 1;
        if (act === 'rep-minus') setObj.reps = Math.max(1, setObj.reps - 1);
        if (act === 'wt-plus') setObj.weight += 2.5;
        if (act === 'wt-minus') setObj.weight = Math.max(0, setObj.weight - 2.5);
        if (act === 'toggle-done') {
          setObj.done = !setObj.done;
          if (setObj.done) {
            startRestTimer(restTarget);
            showToast('ست ثبت شد! تایمر استراحت شروع شد ⏱️');
          }
        }
        renderSession();
      });
    });

    renderRestUI();
  }

  $('#addSetBtn').addEventListener('click', () => {
    const ex = activeExercises[activeExIndex];
    const last = ex.sets[ex.sets.length - 1] || { reps: 10, weight: 40 };
    ex.sets.push({ reps: last.reps, weight: last.weight, done: false });
    renderSession();
  });

  $('#nextExerciseBtn').addEventListener('click', () => {
    activeExIndex = (activeExIndex + 1) % activeExercises.length;
    renderSession();
  });

  $('#exitSessionBtn').addEventListener('click', () => switchTab('home'));
  $('#finishSessionBtn').addEventListener('click', () => {
    const vol = calcTotalVolume();
    showToast(`عالی بود! تمرین با ${toPersianDigits(vol)} کیلوگرم حجم ثبت شد 🎉`);
    switchTab('progress');
  });

  // ===== Rest Timer =====
  function renderRestUI() {
    const barsEl = $('#restBars');
    const totalBars = 24;
    const ratio = restTarget > 0 ? restRemaining / restTarget : 0;
    const litCount = Math.round(ratio * totalBars);
    barsEl.innerHTML = Array.from({ length: totalBars }, (_, i) =>
      `<div class="rest-bar-seg ${i < litCount ? 'lit' : ''}"></div>`
    ).join('');
    $('#toggleRestBtn').textContent = formatMMSS(restRemaining);
    $('#restTargetLabel').textContent = formatMMSS(restTarget);
    $('#restStatusLabel').textContent = restRunning ? 'در حال استراحت...' : 'تایمر استراحت آماده';
  }

  function startRestTimer(seconds) {
    clearInterval(restTimerId);
    restTarget = Math.max(15, seconds);
    restRemaining = restTarget;
    restRunning = true;
    renderRestUI();
    restTimerId = setInterval(() => {
      if (restRemaining > 0) {
        restRemaining--;
        renderRestUI();
      } else {
        clearInterval(restTimerId);
        restRunning = false;
        playBeep();
        renderRestUI();
        showToast('زمان استراحت تمام شد! آماده ست بعدی 🔔');
      }
    }, 1000);
  }

  $('#toggleRestBtn').addEventListener('click', () => {
    if (restRunning) {
      clearInterval(restTimerId);
      restRunning = false;
      renderRestUI();
    } else {
      startRestTimer(restRemaining > 0 ? restRemaining : restTarget);
    }
  });

  $$('.rest-adj-btn').forEach(b => {
    b.addEventListener('click', () => {
      const delta = Number(b.dataset.adj);
      restTarget = Math.max(15, restTarget + delta);
      restRemaining = Math.max(0, restRemaining + delta);
      renderRestUI();
    });
  });

  // ===== Heatmap =====
  function renderHeatmap() {
    const levels = [0,2,3,0,2,1,0, 3,2,0,3,2,0,1, 2,3,1,0,3,2,0, 3,3,0,2,3,1,3];
    $('#heatmapGrid').innerHTML = levels.map(l =>
      `<div class="heat-cell ${l ? 'l' + l : ''}"></div>`
    ).join('');
  }

  // ===== Coach Panel Interactions =====
  $('#sendPlanToAthleteBtn').addEventListener('click', () => {
    const planKey = $('#coachPlanSelect').value;
    const athlete = $('#coachAthleteSelect').value;
    currentPlanKey = planKey;
    activeExercises = clonePlan(planKey);
    activeExIndex = 0;
    renderHomePlan();
    showToast(`برنامه جدید برای ${athlete} ارسال و در صفحه خانه اعمال شد ✓`);
  });

  $$('.notify-btn').forEach(b => {
    b.addEventListener('click', () => {
      showToast(`پیامک یادآوری تمدید شهریه برای ${b.dataset.name} ارسال شد 📩`);
    });
  });

  // ===== Modals =====
  function openModal(id) { $(`#${id}`).classList.add('open'); }
  function closeModal(id) { $(`#${id}`).classList.remove('open'); }

  $$('[data-close]').forEach(b => b.addEventListener('click', () => closeModal(b.dataset.close)));
  $$('.modal-backdrop').forEach(m => {
    m.addEventListener('click', (e) => {
      if (e.target === m) m.classList.remove('open');
    });
  });

  $('#openBrandModalBtn').addEventListener('click', () => openModal('brandModal'));
  $('#brandSettingsBtn').addEventListener('click', () => openModal('brandModal'));
  $('#qrQuickBtn').addEventListener('click', () => openModal('qrModal'));
  $('#openQrFromTrain').addEventListener('click', () => openModal('qrModal'));

  $$('.swatch').forEach(s => {
    s.addEventListener('click', () => {
      $$('.swatch').forEach(x => x.classList.remove('active'));
      s.classList.add('active');
    });
  });

  $('#saveBrandBtn').addEventListener('click', () => {
    const activeSwatch = $('.swatch.active');
    brand = {
      clubName: $('#inputClubName').value.trim() || 'باشگاه زندگی سالم',
      athleteName: $('#inputAthleteName').value.trim() || 'امیرحسین',
      coachName: $('#inputCoachName').value.trim() || 'مربی شهاب',
      accent: activeSwatch ? activeSwatch.dataset.color : '#F97316'
    };
    localStorage.setItem('gym_demo_brand_v2', JSON.stringify(brand));
    applyBrand();
    closeModal('brandModal');
    showToast(`برند «${brand.clubName}» روی کل اپلیکیشن اعمال شد ✨`);
  });

  // QR Machine Selection -> Opens direct exercise in session!
  $$('.qr-machine-item').forEach(item => {
    item.addEventListener('click', () => {
      const m = item.dataset.machine;
      if (m === 'bench') { currentPlanKey = 'push'; activeExercises = clonePlan('push'); activeExIndex = 0; }
      if (m === 'lat') { currentPlanKey = 'pull'; activeExercises = clonePlan('pull'); activeExIndex = 0; }
      if (m === 'squat') { currentPlanKey = 'legs'; activeExercises = clonePlan('legs'); activeExIndex = 0; }
      closeModal('qrModal');
      switchTab('session');
      showToast('QR دستگاه اسکن شد! آموزش و ثبت ست آماده است 📷');
    });
  });

  // ===== Init =====
  applyBrand();
  renderHomePlan();
  renderSelectedMuscles();
  renderHeatmap();
  renderRestUI();

  // Support deep-link tab via ?tab=home|train|session|progress|coach
  const params = new URLSearchParams(window.location.search);
  const initialTab = params.get('tab');
  if (initialTab && ['home', 'train', 'session', 'progress', 'coach'].includes(initialTab)) {
    if (initialTab === 'session') {
      // Mark first set done for nice visual preview when deep-linked
      activeExercises[0].sets[0].done = true;
    }
    switchTab(initialTab);
  }
})();
