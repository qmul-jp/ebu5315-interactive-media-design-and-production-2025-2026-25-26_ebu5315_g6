// ============================================
// CircleHub — Circle Constructor Game
// Interactive circle geometry challenges
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  const $ = id => document.getElementById(id);

  // State
  let difficulty = 'easy';
  let score = 0, level = 1, streak = 0, bestStreak = 0;
  let totalQ = 0, correctQ = 0;
  let timeLeft = 30, timerInterval = null;
  let paused = false, currentChallenge = null;
  const maxLevel = 10;
  const questionsPerLevel = 3;
  let levelProgress = 0;

  // Elements
  const startScreen = $('game-start');
  const activeScreen = $('game-active');
  const overScreen = $('game-over');
  const canvas = $('game-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  const scoreEl = $('game-score');
  const levelEl = $('game-level');
  const streakEl = $('game-streak');
  const timerEl = $('game-timer');
  const qText = $('game-q-text');
  const qHint = $('game-q-hint');
  const optionsEl = $('game-options');
  const feedbackEl = $('game-feedback');
  const feedbackIcon = $('feedback-icon');
  const feedbackText = $('feedback-text');
  const progressBar = $('game-progress-bar');

  // Difficulty buttons
  document.querySelectorAll('.game-diff-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.game-diff-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      difficulty = btn.dataset.diff;
      SoundManager.click();
    });
  });

  // Start
  $('game-start-btn')?.addEventListener('click', () => {
    SoundManager.click();
    startGame();
  });

  // Restart
  $('game-restart-btn')?.addEventListener('click', () => {
    SoundManager.click();
    score = 0; level = 1; streak = 0; bestStreak = 0; totalQ = 0; correctQ = 0; levelProgress = 0;
    startGame();
  });

  // Pause
  $('game-pause-btn')?.addEventListener('click', () => {
    paused = !paused;
    $('game-pause-btn').textContent = paused ? '▶ Resume' : '⏸ Pause';
    SoundManager.click();
  });

  // Next
  $('game-next-btn')?.addEventListener('click', () => {
    SoundManager.click();
    nextChallenge();
  });

  function startGame() {
    startScreen.style.display = 'none';
    overScreen.style.display = 'none';
    activeScreen.style.display = 'block';
    updateHUD();
    nextChallenge();
  }

  function updateHUD() {
    scoreEl.textContent = score;
    levelEl.textContent = level;
    streakEl.textContent = '🔥 ' + streak;
    progressBar.style.width = ((levelProgress / questionsPerLevel) * 100) + '%';
  }

  function startTimer() {
    clearInterval(timerInterval);
    const baseTime = difficulty === 'easy' ? 45 : difficulty === 'medium' ? 30 : 20;
    timeLeft = baseTime;
    timerEl.textContent = timeLeft;
    timerEl.classList.remove('timer-warning');
    timerInterval = setInterval(() => {
      if (paused) return;
      timeLeft--;
      timerEl.textContent = timeLeft;
      if (timeLeft <= 10) {
        timerEl.classList.add('timer-warning');
        SoundManager.tick();
      }
      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        handleAnswer(null);
      }
    }, 1000);
  }

  // ---- Challenge Generator ----
  const challenges = {
    easy: [
      () => {
        const r = randInt(3, 12);
        const c = (2 * Math.PI * r).toFixed(1);
        return { type: 'circumference', q: `A circle has a radius of ${r} cm. What is its circumference?`, answer: `${c} cm`, options: genOptions(parseFloat(c), 'cm', 1), diagram: { type: 'basic-circle', r, label: `r = ${r} cm`, highlight: 'circumference' }, explain: `C = 2πr = 2 × π × ${r} = ${c} cm` };
      },
      () => {
        const r = randInt(2, 10);
        const a = (Math.PI * r * r).toFixed(1);
        return { type: 'area', q: `Find the area of a circle with radius ${r} cm.`, answer: `${a} cm²`, options: genOptions(parseFloat(a), 'cm²', 1), diagram: { type: 'basic-circle', r, label: `r = ${r} cm`, highlight: 'area' }, explain: `A = πr² = π × ${r}² = ${a} cm²` };
      },
      () => {
        const d = randInt(4, 20);
        const r = d / 2;
        return { type: 'radius', q: `A circle has a diameter of ${d} cm. What is its radius?`, answer: `${r} cm`, options: genOptions(r, 'cm', 0), diagram: { type: 'basic-circle', r: d/2, label: `d = ${d} cm`, highlight: 'diameter' }, explain: `r = d ÷ 2 = ${d} ÷ 2 = ${r} cm` };
      },
      () => {
        return { type: 'theorem', q: 'What is the angle in a semicircle?', answer: '90°', options: ['45°', '90°', '180°', '360°'], diagram: { type: 'semicircle-angle' }, explain: 'The angle inscribed in a semicircle is always 90° (a right angle).' };
      },
    ],
    medium: [
      () => {
        const r = randInt(4, 15);
        const angle = randChoice([60, 72, 90, 120, 150, 180]);
        const arc = ((angle / 360) * 2 * Math.PI * r).toFixed(1);
        return { type: 'arc-length', q: `Find the arc length of a sector with radius ${r} cm and angle ${angle}°.`, answer: `${arc} cm`, options: genOptions(parseFloat(arc), 'cm', 1), diagram: { type: 'sector', r, angle, highlight: 'arc' }, explain: `Arc = (${angle}/360) × 2πr = (${angle}/360) × 2π × ${r} = ${arc} cm` };
      },
      () => {
        const r = randInt(4, 12);
        const angle = randChoice([60, 90, 120, 150, 180]);
        const area = ((angle / 360) * Math.PI * r * r).toFixed(1);
        return { type: 'sector-area', q: `Find the area of a sector with radius ${r} cm and angle ${angle}°.`, answer: `${area} cm²`, options: genOptions(parseFloat(area), 'cm²', 1), diagram: { type: 'sector', r, angle, highlight: 'area' }, explain: `Sector area = (${angle}/360) × πr² = (${angle}/360) × π × ${r}² = ${area} cm²` };
      },
      () => {
        const centreAngle = randChoice([80, 100, 120, 140, 160]);
        const circAngle = centreAngle / 2;
        return { type: 'centre-angle', q: `The angle at the centre is ${centreAngle}°. What is the angle at the circumference?`, answer: `${circAngle}°`, options: genOptions(circAngle, '°', 0), diagram: { type: 'centre-angle-diagram', centreAngle }, explain: `Angle at circumference = angle at centre ÷ 2 = ${centreAngle} ÷ 2 = ${circAngle}°` };
      },
      () => {
        const a = randChoice([70, 80, 85, 95, 100, 110]);
        const opp = 180 - a;
        return { type: 'cyclic-quad', q: `In a cyclic quadrilateral, one angle is ${a}°. Find the opposite angle.`, answer: `${opp}°`, options: genOptions(opp, '°', 0), diagram: { type: 'cyclic-quad-diagram', angle: a }, explain: `Opposite angles in a cyclic quadrilateral sum to 180°. So ${a}° + x = 180°, x = ${opp}°.` };
      },
    ],
    hard: [
      () => {
        const r = randInt(5, 15);
        const angle = randChoice([45, 60, 72, 90, 120, 150, 210, 240, 270, 300]);
        const majorAngle = 360 - angle;
        const arc = ((majorAngle / 360) * 2 * Math.PI * r).toFixed(1);
        return { type: 'major-arc', q: `A sector has radius ${r} cm and minor angle ${angle}°. Find the major arc length.`, answer: `${arc} cm`, options: genOptions(parseFloat(arc), 'cm', 1), diagram: { type: 'sector', r, angle: majorAngle, highlight: 'arc' }, explain: `Major angle = 360° - ${angle}° = ${majorAngle}°. Major arc = (${majorAngle}/360) × 2π × ${r} = ${arc} cm` };
      },
      () => {
        const circumAngle = randChoice([25, 30, 35, 40, 45, 50, 55, 60, 65]);
        const tangentAngle = 90 - circumAngle;
        return { type: 'alternate-segment', q: `Using the alternate segment theorem: the angle in the alternate segment is ${circumAngle}°. What is the angle between the tangent and the chord?`, answer: `${circumAngle}°`, options: genOptions(circumAngle, '°', 0), diagram: { type: 'tangent-chord', circumAngle }, explain: `The alternate segment theorem states that the angle between the tangent and chord equals the angle in the alternate segment = ${circumAngle}°.` };
      },
      () => {
        const r = randInt(5, 15);
        const angle = randChoice([60, 90, 120]);
        const perim = (2 * r + (angle / 360) * 2 * Math.PI * r).toFixed(1);
        return { type: 'sector-perimeter', q: `Find the perimeter of a sector with radius ${r} cm and angle ${angle}°.`, answer: `${perim} cm`, options: genOptions(parseFloat(perim), 'cm', 1), diagram: { type: 'sector', r, angle, highlight: 'perimeter' }, explain: `Perimeter = 2r + arc = 2×${r} + (${angle}/360)×2π×${r} = ${perim} cm` };
      },
      () => {
        const circAngle = randChoice([30, 35, 40, 45, 50, 55, 60, 65, 70]);
        const centreAngle = circAngle * 2;
        return { type: 'find-centre', q: `The angle at the circumference is ${circAngle}°. Find the angle at the centre subtended by the same arc.`, answer: `${centreAngle}°`, options: genOptions(centreAngle, '°', 0), diagram: { type: 'centre-angle-diagram', centreAngle }, explain: `Angle at centre = 2 × angle at circumference = 2 × ${circAngle}° = ${centreAngle}°` };
      },
    ]
  };

  function nextChallenge() {
    feedbackEl.style.display = 'none';
    optionsEl.style.display = 'flex';

    // Pick difficulty based on level progression
    let diff = difficulty;
    if (level >= 4 && difficulty === 'easy') diff = 'medium';
    if (level >= 7 && difficulty !== 'hard') diff = 'hard';

    const pool = challenges[diff];
    const gen = pool[randInt(0, pool.length - 1)];
    currentChallenge = gen();
    totalQ++;

    qText.textContent = currentChallenge.q;
    qHint.textContent = currentChallenge.type === 'theorem' ? 'Choose the correct answer' : 'Round to 1 decimal place where needed';

    // Render options
    optionsEl.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];
    const shuffled = shuffle([...currentChallenge.options]);
    shuffled.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className = 'game-option';
      btn.innerHTML = `<span class="game-option__letter">${letters[i]}</span>${opt}`;
      btn.addEventListener('click', () => handleAnswer(opt));
      optionsEl.appendChild(btn);
    });

    drawDiagram(currentChallenge.diagram);
    startTimer();
  }

  function handleAnswer(selected) {
    clearInterval(timerInterval);
    const correct = selected === currentChallenge.answer;

    // Disable options and highlight
    optionsEl.querySelectorAll('.game-option').forEach(btn => {
      btn.classList.add('disabled');
      const text = btn.textContent.slice(1); // Remove letter
      if (text === currentChallenge.answer) btn.classList.add('correct');
      else if (text === selected) btn.classList.add('wrong');
    });

    if (correct) {
      correctQ++;
      const timeBonus = Math.max(0, timeLeft * 2);
      const streakBonus = streak * 5;
      const points = 10 + timeBonus + streakBonus;
      score += points;
      streak++;
      if (streak > bestStreak) bestStreak = streak;
      levelProgress++;
      SoundManager.success();

      feedbackIcon.textContent = streak >= 3 ? '🔥' : '✅';
      feedbackText.innerHTML = `<strong style="color:var(--accent-green)">Correct! +${points} points</strong><br>${currentChallenge.explain}${streak >= 3 ? `<br><em style="color:var(--accent-orange)">🔥 ${streak} streak bonus!</em>` : ''}`;
    } else {
      streak = 0;
      SoundManager.error();
      feedbackIcon.textContent = selected === null ? '⏰' : '❌';
      feedbackText.innerHTML = `<strong style="color:var(--accent-red)">${selected === null ? 'Time\'s up!' : 'Not quite!'}</strong><br>The correct answer is <strong>${currentChallenge.answer}</strong>.<br>${currentChallenge.explain}`;
    }

    if (levelProgress >= questionsPerLevel) {
      levelProgress = 0;
      if (level < maxLevel) {
        level++;
        SoundManager.levelUp();
      }
    }

    updateHUD();
    optionsEl.style.display = 'none';
    feedbackEl.style.display = 'block';

    // Game over after all levels
    if (level >= maxLevel && levelProgress >= questionsPerLevel) {
      $('game-next-btn').textContent = 'View Results';
      $('game-next-btn').onclick = () => endGame();
    }
    if (totalQ >= maxLevel * questionsPerLevel) {
      setTimeout(endGame, 500);
    }
  }

  function endGame() {
    clearInterval(timerInterval);
    activeScreen.style.display = 'none';
    overScreen.style.display = 'block';
    SoundManager.levelUp();
    const accuracy = totalQ > 0 ? Math.round((correctQ / totalQ) * 100) : 0;
    $('final-score').textContent = score;
    $('final-questions').textContent = `${correctQ}/${totalQ}`;
    $('final-accuracy').textContent = accuracy + '%';
    $('final-streak').textContent = bestStreak;
    if (accuracy >= 80) $('game-over-emoji').textContent = '🏆';
    else if (accuracy >= 50) $('game-over-emoji').textContent = '👍';
    else $('game-over-emoji').textContent = '📚';
    $('game-over-title').textContent = accuracy >= 80 ? 'Excellent!' : accuracy >= 50 ? 'Good Job!' : 'Keep Practising!';
  }

  // ---- Canvas Drawing ----
  function drawDiagram(d) {
    if (!ctx) return;
    const w = canvas.width, h = canvas.height;
    const cx = w / 2, cy = h / 2;
    ctx.clearRect(0, 0, w, h);

    // Background
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.fillRect(0, 0, w, h);

    const drawR = Math.min(w, h) * 0.3;

    switch (d.type) {
      case 'basic-circle': {
        // Circle
        ctx.beginPath(); ctx.arc(cx, cy, drawR, 0, Math.PI * 2);
        if (d.highlight === 'area') {
          ctx.fillStyle = 'rgba(41,151,255,0.15)'; ctx.fill();
        }
        ctx.strokeStyle = d.highlight === 'circumference' ? '#2997ff' : 'rgba(255,255,255,0.4)';
        ctx.lineWidth = d.highlight === 'circumference' ? 3 : 2; ctx.stroke();
        // Centre
        ctx.beginPath(); ctx.arc(cx, cy, 3, 0, Math.PI * 2); ctx.fillStyle = '#ff9f0a'; ctx.fill();
        // Radius line
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + drawR, cy);
        ctx.strokeStyle = '#bf5af2'; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.stroke(); ctx.setLineDash([]);
        // Diameter
        if (d.highlight === 'diameter') {
          ctx.beginPath(); ctx.moveTo(cx - drawR, cy); ctx.lineTo(cx + drawR, cy);
          ctx.strokeStyle = '#2997ff'; ctx.lineWidth = 3; ctx.stroke();
        }
        // Label
        ctx.font = 'bold 16px Outfit'; ctx.fillStyle = '#bf5af2'; ctx.textAlign = 'center';
        ctx.fillText(d.label, cx + drawR / 2, cy - 12);
        break;
      }
      case 'sector': {
        const startAngle = -Math.PI / 2;
        const endAngle = startAngle + (d.angle * Math.PI / 180);
        // Sector fill
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, drawR, startAngle, endAngle); ctx.closePath();
        ctx.fillStyle = 'rgba(191,90,242,0.15)'; ctx.fill();
        ctx.strokeStyle = '#bf5af2'; ctx.lineWidth = 2; ctx.stroke();
        // Circle outline
        ctx.beginPath(); ctx.arc(cx, cy, drawR, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.lineWidth = 1; ctx.stroke();
        // Arc highlight
        if (d.highlight === 'arc' || d.highlight === 'perimeter') {
          ctx.beginPath(); ctx.arc(cx, cy, drawR, startAngle, endAngle);
          ctx.strokeStyle = '#2997ff'; ctx.lineWidth = 4; ctx.stroke();
        }
        // Radii
        ctx.beginPath(); ctx.moveTo(cx, cy);
        ctx.lineTo(cx + drawR * Math.cos(startAngle), cy + drawR * Math.sin(startAngle));
        ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx, cy);
        ctx.lineTo(cx + drawR * Math.cos(endAngle), cy + drawR * Math.sin(endAngle));
        ctx.stroke();
        // Angle arc
        ctx.beginPath(); ctx.arc(cx, cy, 25, startAngle, endAngle);
        ctx.strokeStyle = '#ff9f0a'; ctx.lineWidth = 2; ctx.stroke();
        // Angle label
        const midAngle = (startAngle + endAngle) / 2;
        ctx.font = 'bold 14px Outfit'; ctx.fillStyle = '#ff9f0a'; ctx.textAlign = 'center';
        ctx.fillText(d.angle + '°', cx + 40 * Math.cos(midAngle), cy + 40 * Math.sin(midAngle));
        // Centre dot
        ctx.beginPath(); ctx.arc(cx, cy, 3, 0, Math.PI * 2); ctx.fillStyle = '#ff9f0a'; ctx.fill();
        break;
      }
      case 'semicircle-angle': {
        ctx.beginPath(); ctx.arc(cx, cy, drawR, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.lineWidth = 2; ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx - drawR, cy); ctx.lineTo(cx + drawR, cy);
        ctx.strokeStyle = '#2997ff'; ctx.lineWidth = 2.5; ctx.stroke();
        const px = cx + drawR * Math.cos(-Math.PI * 0.65);
        const py = cy + drawR * Math.sin(-Math.PI * 0.65);
        ctx.beginPath(); ctx.moveTo(cx - drawR, cy); ctx.lineTo(px, py); ctx.lineTo(cx + drawR, cy);
        ctx.strokeStyle = '#bf5af2'; ctx.lineWidth = 2; ctx.stroke();
        ctx.font = 'bold 18px Outfit'; ctx.fillStyle = '#ff9f0a'; ctx.textAlign = 'center';
        ctx.fillText('90°', px + 5, py - 15);
        ctx.beginPath(); ctx.arc(cx, cy, 3, 0, Math.PI * 2); ctx.fillStyle = '#ff9f0a'; ctx.fill();
        [{ x: cx - drawR, y: cy }, { x: cx + drawR, y: cy }, { x: px, y: py }].forEach(p => {
          ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill();
        });
        break;
      }
      case 'centre-angle-diagram': {
        ctx.beginPath(); ctx.arc(cx, cy, drawR, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.lineWidth = 2; ctx.stroke();
        const a1 = -Math.PI * 0.8, a2 = a1 + (d.centreAngle * Math.PI / 180);
        const p1 = { x: cx + drawR * Math.cos(a1), y: cy + drawR * Math.sin(a1) };
        const p2 = { x: cx + drawR * Math.cos(a2), y: cy + drawR * Math.sin(a2) };
        const cAngle = (a1 + a2) / 2 - Math.PI;
        const cp = { x: cx + drawR * Math.cos(cAngle), y: cy + drawR * Math.sin(cAngle) };
        // Centre angle lines
        ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(cx, cy); ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = '#2997ff'; ctx.lineWidth = 2; ctx.stroke();
        // Circumference angle lines
        ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(cp.x, cp.y); ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = '#bf5af2'; ctx.lineWidth = 2; ctx.stroke();
        // Labels
        ctx.font = 'bold 16px Outfit';
        ctx.fillStyle = '#2997ff'; ctx.textAlign = 'center';
        ctx.fillText(d.centreAngle + '°', cx, cy - 15);
        ctx.fillStyle = '#bf5af2';
        ctx.fillText('?', cp.x, cp.y - 15);
        // Points
        [p1, p2, cp].forEach(p => { ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill(); });
        ctx.beginPath(); ctx.arc(cx, cy, 3, 0, Math.PI * 2); ctx.fillStyle = '#ff9f0a'; ctx.fill();
        break;
      }
      case 'cyclic-quad-diagram': {
        ctx.beginPath(); ctx.arc(cx, cy, drawR, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.lineWidth = 2; ctx.stroke();
        const angles = [-0.3, -1.0, -2.0, -2.7].map(a => a * Math.PI);
        const pts = angles.map(a => ({ x: cx + drawR * Math.cos(a), y: cy + drawR * Math.sin(a) }));
        ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y);
        pts.forEach(p => ctx.lineTo(p.x, p.y)); ctx.closePath();
        ctx.fillStyle = 'rgba(41,151,255,0.1)'; ctx.fill();
        ctx.strokeStyle = '#2997ff'; ctx.lineWidth = 2; ctx.stroke();
        ctx.font = 'bold 16px Outfit'; ctx.textAlign = 'center';
        ctx.fillStyle = '#2997ff'; ctx.fillText(d.angle + '°', pts[0].x + 15, pts[0].y + 5);
        ctx.fillStyle = '#ff9f0a'; ctx.fillText('?', pts[2].x - 15, pts[2].y + 5);
        pts.forEach(p => { ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill(); });
        break;
      }
      case 'tangent-chord': {
        ctx.beginPath(); ctx.arc(cx, cy, drawR, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.lineWidth = 2; ctx.stroke();
        const tp = { x: cx + drawR, y: cy };
        ctx.beginPath(); ctx.moveTo(cx + drawR, cy - drawR * 1.2); ctx.lineTo(cx + drawR, cy + drawR * 1.2);
        ctx.strokeStyle = '#30d158'; ctx.lineWidth = 2.5; ctx.stroke();
        const chordAngle = -d.circumAngle * Math.PI / 180;
        const chordEnd = { x: cx + drawR * Math.cos(Math.PI + chordAngle), y: cy + drawR * Math.sin(Math.PI + chordAngle) };
        ctx.beginPath(); ctx.moveTo(tp.x, tp.y); ctx.lineTo(chordEnd.x, chordEnd.y);
        ctx.strokeStyle = '#2997ff'; ctx.lineWidth = 2; ctx.stroke();
        ctx.font = 'bold 16px Outfit'; ctx.fillStyle = '#ff9f0a'; ctx.textAlign = 'center';
        ctx.fillText('?', tp.x + 20, tp.y - 20);
        ctx.fillStyle = '#bf5af2';
        ctx.fillText(d.circumAngle + '°', cx - 20, cy - 10);
        [tp, chordEnd].forEach(p => { ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill(); });
        ctx.beginPath(); ctx.arc(cx, cy, 3, 0, Math.PI * 2); ctx.fillStyle = '#ff9f0a'; ctx.fill();
        break;
      }
    }
  }

  // ---- Helpers ----
  function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
  function randChoice(arr) { return arr[randInt(0, arr.length - 1)]; }

  function genOptions(correct, unit, decimals) {
    const opts = new Set();
    opts.add(Number(correct.toFixed(decimals)) + ' ' + unit);
    while (opts.size < 4) {
      let offset = (Math.random() - 0.5) * correct * 0.6;
      if (Math.abs(offset) < 1) offset = (Math.random() > 0.5 ? 1 : -1) * (randInt(1, 5));
      const fake = Math.max(0.1, correct + offset);
      opts.add(Number(fake.toFixed(decimals)) + ' ' + unit);
    }
    return Array.from(opts);
  }

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = randInt(0, i);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }
});
