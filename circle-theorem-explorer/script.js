document.addEventListener('DOMContentLoaded', () => {
  const svgEl = document.getElementById('theorem-svg');
  const theoremListEl = document.getElementById('theorem-list');
  const controlListEl = document.getElementById('control-list');
  const valueGridEl = document.getElementById('value-grid');
  const titleEl = document.getElementById('theorem-title');
  const tagEl = document.getElementById('theorem-tag');
  const statementEl = document.getElementById('theorem-statement');
  const insightEl = document.getElementById('theorem-insight');
  const randomiseBtn = document.getElementById('randomise-btn');
  const settingsToggle = document.getElementById('settings-toggle');
  const settingsPanel = document.getElementById('settings-panel');
  const settingsClose = document.getElementById('settings-close');
  const settingsBackdrop = document.getElementById('settings-backdrop');
  const languageSelect = document.getElementById('language-select');
  const themeSelect = document.getElementById('theme-select');
  const eyeCareSelect = document.getElementById('eye-care-select');
  const colorblindSelect = document.getElementById('colorblind-select');
  const stagePanel = document.querySelector('.stage-panel');
  const theoremPanel = document.querySelector('.theorem-panel');
  const theoremPanelToggle = document.getElementById('theorem-panel-toggle');
  const theoremPanelCurrent = document.getElementById('theorem-panel-current');
  const mobileTabs = Array.from(document.querySelectorAll('.mobile-tab'));
  const mobileMedia = window.matchMedia('(max-width: 720px)');

  const center = { x: 350, y: 250 };
  const radius = 180;
  const SETTINGS_KEY = 'circleTheoremExplorerSettings';

  const theoremStates = {};
  let activeTheoremId = 'centre-angle';
  let mobileView = 'diagram';
  let theoremPanelOpen = false;
  let currentFontScale = 1;
  let currentSettings = {
    lang: 'en',
    theme: 'dark',
    eyeCare: false,
    colorBlind: false
  };

  const uiText = {
    en: {
      title: 'Arcade Atlas | Circle Theorem Explorer',
      breadcrumb: 'Circle Theorem Explorer',
      settingsBtn: 'Settings',
      back: 'Back to Game Hall',
      settingsEyebrow: 'Preferences',
      settingsTitle: 'Settings',
      language: 'Language',
      theme: 'Theme',
      eyeCare: 'Eye Care Mode',
      colorBlind: 'Colour-blind Mode',
      modeOn: 'On',
      modeOff: 'Off',
      themeDark: 'Dark',
      themeLight: 'Light',
      heroEyebrow: 'Interactive GCSE Circle Geometry',
      heroTitle: 'Circle Theorem Explorer',
      heroText: 'Switch between core circle theorems and adjust the diagram to see what changes, what stays fixed, and why each theorem works. This lab is designed for GCSE learners and equivalent junior-to-senior high school level.',
      statScenes: 'Theorem scenes',
      statLiveValue: 'Live',
      statLive: 'Angle updates',
      statLevelValue: 'GCSE',
      statLevel: 'Difficulty level',
      scenesEyebrow: 'Scenes',
      scenesTitle: 'Choose a Theorem',
      scenesCurrentLabel: 'Current theorem',
      controlsTitle: 'Adjust the Diagram',
      insightTitle: 'What to Notice',
      randomise: 'Randomise Example',
      tabDiagram: 'Diagram',
      tabControls: 'Controls',
      tabNotes: 'Notes'
    },
    zh: {
      title: 'Arcade Atlas | 圆定理探索器',
      breadcrumb: '圆定理探索器',
      settingsBtn: '设置',
      back: '返回游戏大厅',
      settingsEyebrow: '偏好设置',
      settingsTitle: '设置',
      language: '语言',
      theme: '主题',
      themeDark: '深色',
      themeLight: '浅色',
      heroEyebrow: 'GCSE 圆几何交互可视化',
      heroTitle: '圆定理探索器',
      heroText: '在七个核心圆定理之间切换，并调整图形，观察哪些量会改变、哪些关系保持不变，以及每个定理为什么成立。这个实验室面向 GCSE 难度，也对应中国初三到高一阶段。',
      statScenes: '定理场景',
      statLiveValue: '实时',
      statLive: '角度更新',
      statLevelValue: 'GCSE',
      statLevel: '难度等级',
      scenesEyebrow: '场景',
      scenesTitle: '选择一个定理',
      controlsTitle: '调整图形',
      insightTitle: '观察重点',
      randomise: '随机示例',
      tabDiagram: '图形',
      tabControls: '控制',
      tabNotes: '说明'
    }
  };

  uiText.zh.eyeCare = '\u62a4\u773c\u6a21\u5f0f';
  uiText.zh.colorBlind = '\u8272\u76f2\u6a21\u5f0f';
  uiText.zh.modeOn = '\u5f00\u542f';
  uiText.zh.modeOff = '\u5173\u95ed';

  const theoremDefs = [
    {
      id: 'centre-angle',
      tag: { en: 'Core Relationship', zh: '核心关系' },
      title: { en: 'Angle at the Centre', zh: '圆心角定理' },
      subtitle: { en: 'The angle at the centre is twice the angle at the circumference.', zh: '同弧所对的圆心角等于圆周角的两倍。' },
      statement: { en: 'For the same intercepted arc AB, angle AOB is always twice angle APB.', zh: '对同一条弧 AB，圆心角 AOB 总是等于圆周角 APB 的两倍。' },
      controls: [
        { key: 'start', label: { en: 'Arc start', zh: '弧起点' }, min: 10, max: 180, value: 30, suffix: '°' },
        { key: 'span', label: { en: 'Arc size', zh: '弧大小' }, min: 40, max: 160, value: 120, suffix: '°' },
        { key: 'point', label: { en: 'Point on opposite arc', zh: '对侧弧上的点' }, min: 215, max: 325, value: 270, suffix: '°' }
      ],
      render(state) {
        const a = pointOnCircle(state.start);
        const b = pointOnCircle(state.start + state.span);
        const p = pointOnCircle(state.point);
        const centreAngle = minorArc(state.start, state.start + state.span);
        const inscribed = angleAt(p, a, b);
        const arcPath = svgArc(center, radius, state.start, state.start + state.span, '#ff9f0a', 6);

        return {
          insight: text({
            en: 'Move A and B to change the intercepted arc. The central angle changes with the arc, and the inscribed angle follows at exactly half the size.',
            zh: '移动 A 和 B 来改变所对的弧。圆心角会随着弧一起变化，而圆周角始终正好是它的一半。'
          }),
          values: [
            { label: { en: 'Arc AB', zh: '弧 AB' }, value: `${fmt(centreAngle)}°` },
            { label: { en: 'Centre angle AOB', zh: '圆心角 AOB' }, value: `${fmt(centreAngle)}°` },
            { label: { en: 'Circumference angle APB', zh: '圆周角 APB' }, value: `${fmt(inscribed)}°` },
            { label: { en: 'Ratio', zh: '比值' }, value: `${fmt(centreAngle / Math.max(inscribed, 0.001), 2)} : 1` }
          ],
          svg: `
            ${baseCircle()}
            ${arcPath}
            ${line(center, a, '#4da3ff', 4)}
            ${line(center, b, '#4da3ff', 4)}
            ${line(p, a, '#64c5ff', 4)}
            ${line(p, b, '#64c5ff', 4)}
            ${angleMarker(center, a, b, { radius: 42, color: '#ff9f0a', width: 4 })}
            ${angleMarker(p, a, b, { radius: 32, color: '#64c5ff', width: 4 })}
            ${point(center, 'O', '#ffffff')}
            ${point(a, 'A', '#4da3ff')}
            ${point(b, 'B', '#4da3ff')}
            ${point(p, 'P', '#64c5ff')}
            ${label(307, 240, `AOB = ${fmt(centreAngle)}°`, 'angle-label')}
            ${radialLabel(p, `APB = ${fmt(inscribed)}°`, 'angle-label', 50, 'inward')}
            ${label(220, 470, text({ en: 'Same arc AB', zh: '同弧 AB' }), 'diagram-caption')}
          `
        };
      }
    },
    {
      id: 'same-segment',
      tag: { en: 'Equal Angles', zh: '等角关系' },
      title: { en: 'Angles in the Same Segment', zh: '同弧所对的圆周角相等' },
      subtitle: { en: 'Angles standing on the same chord are equal.', zh: '同一条弦所对的圆周角相等。' },
      statement: { en: 'If points P and Q lie on the same segment and both look at chord AB, then angle APB equals angle AQB.', zh: '如果点 P 和 Q 在同一段弧上，并且都对着弦 AB，那么角 APB 等于角 AQB。' },
      controls: [
        { key: 'start', label: { en: 'Chord start', zh: '弦起点' }, min: 10, max: 150, value: 35, suffix: '°' },
        { key: 'span', label: { en: 'Chord size', zh: '弦跨度' }, min: 50, max: 130, value: 100, suffix: '°' },
        { key: 'p', label: { en: 'Point P', zh: '点 P' }, min: 215, max: 310, value: 240, suffix: '°' },
        { key: 'q', label: { en: 'Point Q', zh: '点 Q' }, min: 240, max: 340, value: 300, suffix: '°' }
      ],
      render(state) {
        const a = pointOnCircle(state.start);
        const b = pointOnCircle(state.start + state.span);
        const p = pointOnCircle(state.p);
        const q = pointOnCircle(state.q);
        const angleP = angleAt(p, a, b);
        const angleQ = angleAt(q, a, b);

        return {
          insight: text({
            en: 'Even when P and Q slide along the same arc, both angles keep looking at chord AB. That is why the two angles stay equal.',
            zh: '即使 P 和 Q 在同一段弧上滑动，这两个角仍然都对着弦 AB，所以它们始终相等。'
          }),
          values: [
            { label: { en: 'Chord AB', zh: '弦 AB' }, value: `${fmt(distance(a, b), 1)} ${text({ en: 'units', zh: '单位' })}` },
            { label: { en: 'Angle APB', zh: '角 APB' }, value: `${fmt(angleP)}°` },
            { label: { en: 'Angle AQB', zh: '角 AQB' }, value: `${fmt(angleQ)}°` },
            { label: { en: 'Difference', zh: '差值' }, value: `${fmt(Math.abs(angleP - angleQ), 2)}°` }
          ],
          svg: `
            ${baseCircle()}
            ${line(a, b, '#ff9f0a', 5)}
            ${line(p, a, '#64c5ff', 3.5)}
            ${line(p, b, '#64c5ff', 3.5)}
            ${line(q, a, '#30d158', 3.5)}
            ${line(q, b, '#30d158', 3.5)}
            ${angleMarker(p, a, b, { radius: 28, color: '#64c5ff', width: 4 })}
            ${angleMarker(q, a, b, { radius: 28, color: '#30d158', width: 4 })}
            ${point(a, 'A', '#4da3ff')}
            ${point(b, 'B', '#4da3ff')}
            ${point(p, 'P', '#64c5ff')}
            ${point(q, 'Q', '#30d158')}
            ${radialLabel(p, `${fmt(angleP)}°`, 'angle-label', 48, 'inward')}
            ${radialLabel(q, `${fmt(angleQ)}°`, 'angle-label', 48, 'inward')}
            ${label(196, 470, text({ en: 'Both angles stand on chord AB', zh: '两个角都对着弦 AB' }), 'diagram-caption')}
          `
        };
      }
    },
    {
      id: 'semicircle',
      tag: { en: 'Right Angle Result', zh: '直角结论' },
      title: { en: 'Angle in a Semicircle', zh: '半圆所对的圆周角' },
      subtitle: { en: 'An angle subtended by a diameter is always 90 degrees.', zh: '直径所对的圆周角恒为 90°。' },
      statement: { en: 'If AB is a diameter and P is on the circle, then angle APB is a right angle.', zh: '如果 AB 是直径，且点 P 在圆上，那么角 APB 一定是直角。' },
      controls: [
        { key: 'diameter', label: { en: 'Diameter rotation', zh: '直径旋转' }, min: 0, max: 180, value: 0, suffix: '°' },
        { key: 'point', label: { en: 'Point on semicircle', zh: '半圆上的点' }, min: 20, max: 160, value: 90, suffix: '°' }
      ],
      render(state) {
        const a = pointOnCircle(state.diameter);
        const b = pointOnCircle(state.diameter + 180);
        const p = pointOnCircle(state.diameter + state.point);
        const angleP = angleAt(p, a, b);

        return {
          insight: text({
            en: 'The endpoints of the diameter split the circle into a semicircle. No matter where P sits on that arc, the angle at P stays at 90 degrees.',
            zh: '直径的两个端点把圆分成一个半圆。无论 P 在这段弧上的哪里，P 点的角始终保持 90°。'
          }),
          values: [
            { label: { en: 'Diameter AB', zh: '直径 AB' }, value: `${fmt(distance(a, b), 1)} ${text({ en: 'units', zh: '单位' })}` },
            { label: { en: 'Angle APB', zh: '角 APB' }, value: `${fmt(angleP)}°` },
            { label: { en: 'Triangle type', zh: '三角形类型' }, value: text({ en: 'Right-angled', zh: '直角三角形' }) },
            { label: { en: 'Theorem check', zh: '定理检验' }, value: angleP > 89.5 && angleP < 90.5 ? text({ en: 'Always true', zh: '恒成立' }) : text({ en: 'Check diagram', zh: '检查图形' }) }
          ],
          svg: `
            ${baseCircle()}
            ${line(a, b, '#ff9f0a', 5)}
            ${line(p, a, '#64c5ff', 4)}
            ${line(p, b, '#64c5ff', 4)}
            ${angleMarker(p, a, b, { radius: 30, color: '#64c5ff', width: 4 })}
            ${point(a, 'A', '#4da3ff')}
            ${point(b, 'B', '#4da3ff')}
            ${point(p, 'P', '#64c5ff')}
            ${point(center, 'O', '#ffffff')}
            ${radialLabel(p, `${fmt(angleP)}°`, 'angle-label', 48, 'inward')}
            ${label(210, 470, text({ en: 'AB is the diameter', zh: 'AB 是直径' }), 'diagram-caption')}
          `
        };
      }
    },
    {
      id: 'cyclic-quadrilateral',
      tag: { en: 'Opposite Angles', zh: '对角关系' },
      title: { en: 'Cyclic Quadrilateral', zh: '圆内接四边形' },
      subtitle: { en: 'Opposite angles in a cyclic quadrilateral sum to 180 degrees.', zh: '圆内接四边形的对角互补，和为 180°。' },
      statement: { en: 'When all four vertices lie on the circle, angle A plus angle C equals 180, and angle B plus angle D also equals 180.', zh: '当四个顶点都在同一个圆上时，角 A 与角 C 的和为 180°，角 B 与角 D 的和也为 180°。' },
      controls: [
        { key: 'rotation', label: { en: 'Rotation', zh: '旋转' }, min: 0, max: 90, value: 0, suffix: '°' },
        { key: 'skew', label: { en: 'Shape skew', zh: '形状偏斜' }, min: -25, max: 25, value: 0, suffix: '°' }
      ],
      render(state) {
        const angles = [30 + state.rotation, 120 + state.rotation + state.skew, 215 + state.rotation, 310 + state.rotation - state.skew];
        const points = angles.map(pointOnCircle);
        const [a, b, c, d] = points;
        const angleA = angleAt(a, d, b);
        const angleB = angleAt(b, a, c);
        const angleC = angleAt(c, b, d);
        const angleD = angleAt(d, c, a);

        return {
          insight: text({
            en: 'Changing the shape changes each single angle, but the opposite pairs stay supplementary because all four vertices remain on the same circle.',
            zh: '改变四边形形状会改变单个角的大小，但只要四个点仍在同一个圆上，对角就始终互补。'
          }),
          values: [
            { label: { en: 'Angle A + Angle C', zh: '角 A + 角 C' }, value: `${fmt(angleA + angleC)}°` },
            { label: { en: 'Angle B + Angle D', zh: '角 B + 角 D' }, value: `${fmt(angleB + angleD)}°` },
            { label: { en: 'Angle A', zh: '角 A' }, value: `${fmt(angleA)}°` },
            { label: { en: 'Angle C', zh: '角 C' }, value: `${fmt(angleC)}°` }
          ],
          svg: `
            ${baseCircle()}
            <polygon points="${points.map((p) => `${p.x},${p.y}`).join(' ')}" fill="rgba(41,151,255,0.10)" stroke="#ff9f0a" stroke-width="4"/>
            ${angleMarker(a, d, b, { radius: 26, color: '#4da3ff', width: 4 })}
            ${angleMarker(c, b, d, { radius: 26, color: '#30d158', width: 4 })}
            ${point(a, 'A', '#4da3ff')}
            ${point(b, 'B', '#64c5ff')}
            ${point(c, 'C', '#30d158')}
            ${point(d, 'D', '#ff9f0a')}
            ${radialLabel(a, `${fmt(angleA)}°`, 'angle-label', 42, 'inward')}
            ${radialLabel(c, `${fmt(angleC)}°`, 'angle-label', 42, 'inward')}
            ${label(188, 470, text({ en: 'Opposite angles add to 180°', zh: '对角和为 180°' }), 'diagram-caption')}
          `
        };
      }
    },
    {
      id: 'radius-tangent',
      tag: { en: 'Perpendicular Fact', zh: '垂直关系' },
      title: { en: 'Radius and Tangent', zh: '半径与切线' },
      subtitle: { en: 'A tangent is perpendicular to the radius at the point of contact.', zh: '切线在切点处与半径垂直。' },
      statement: { en: 'If a line touches the circle at T, then the radius OT meets the tangent at 90 degrees.', zh: '如果一条直线在 T 点与圆相切，那么半径 OT 与切线的夹角是 90°。' },
      controls: [
        { key: 'touch', label: { en: 'Point of contact', zh: '切点位置' }, min: 20, max: 340, value: 45, suffix: '°' }
      ],
      render(state) {
        const t = pointOnCircle(state.touch);
        const tangent = tangentThrough(t, 170);
        const tangentAngle = 90;

        return {
          insight: text({
            en: 'The tangent only touches the circle once. At that touch point, it meets the radius at a right angle every time.',
            zh: '切线只在一个点接触圆，而且在这个切点处，它总是和半径形成直角。'
          }),
          values: [
            { label: { en: 'Radius OT', zh: '半径 OT' }, value: `${fmt(distance(center, t), 1)} ${text({ en: 'units', zh: '单位' })}` },
            { label: { en: 'Angle between radius and tangent', zh: '半径与切线夹角' }, value: `${fmt(tangentAngle)}°` },
            { label: { en: 'Touches circle', zh: '与圆接触' }, value: text({ en: 'At one point only', zh: '只在一个点' }) },
            { label: { en: 'Perpendicular', zh: '是否垂直' }, value: text({ en: 'Yes', zh: '是' }) }
          ],
          svg: `
            ${baseCircle()}
            ${line(center, t, '#4da3ff', 5)}
            ${line(tangent.p1, tangent.p2, '#ff9f0a', 4)}
            ${angleMarker(t, center, tangent.p1, { radius: 24, color: '#ff9f0a', width: 4, rightAngle: true })}
            ${point(center, 'O', '#ffffff')}
            ${point(t, 'T', '#64c5ff')}
            ${radialLabel(t, '90°', 'angle-label', 42, 'inward')}
            ${label(206, 470, text({ en: 'Tangent touches once', zh: '切线只接触一次' }), 'diagram-caption')}
          `
        };
      }
    },
    {
      id: 'alternate-segment',
      tag: { en: 'Tangent Theorem', zh: '切线定理' },
      title: { en: 'Alternate Segment Theorem', zh: '切线弦定理' },
      subtitle: { en: 'The angle between the tangent and the chord equals the angle in the alternate segment.', zh: '切线与弦所成的角，等于对弧上的圆周角。' },
      statement: { en: 'At the point of contact A, the angle between tangent and chord AB equals angle ACB in the opposite arc.', zh: '在切点 A 处，切线与弦 AB 所成的角，等于对弧上角 ACB。' },
      controls: [
        { key: 'touch', label: { en: 'Point A on circle', zh: '圆上的点 A' }, min: 10, max: 140, value: 40, suffix: '°' },
        { key: 'chord', label: { en: 'Chord size', zh: '弦的跨度' }, min: 35, max: 120, value: 75, suffix: '°' },
        { key: 'point', label: { en: 'Point C on opposite arc', zh: '对弧上的点 C' }, min: 220, max: 330, value: 270, suffix: '°' }
      ],
      render(state) {
        const a = pointOnCircle(state.touch);
        const b = pointOnCircle(state.touch + state.chord);
        const c = pointOnCircle(state.point);
        const tangent = tangentThrough(a, 170);
        const tangentRay = tangentRayForChord(a, b, tangent);
        const tangentAngle = angleAt(a, tangentRay, b);
        const segmentAngle = angleAt(c, a, b);

        return {
          insight: text({
            en: 'The tangent-chord angle at A and the angle in the far segment both stand on the same chord AB, so the two angles match.',
            zh: 'A 点的切线弦角和远端对弧上的圆周角都对应同一条弦 AB，因此它们相等。'
          }),
          values: [
            { label: { en: 'Tangent-chord angle', zh: '切线弦角' }, value: `${fmt(tangentAngle)}°` },
            { label: { en: 'Angle ACB', zh: '角 ACB' }, value: `${fmt(segmentAngle)}°` },
            { label: { en: 'Difference', zh: '差值' }, value: `${fmt(Math.abs(tangentAngle - segmentAngle), 2)}°` },
            { label: { en: 'Shared chord', zh: '对应弦' }, value: 'AB' }
          ],
          svg: `
            ${baseCircle()}
            ${line(tangent.p1, tangent.p2, '#ff9f0a', 4)}
            ${line(a, b, '#4da3ff', 5)}
            ${line(c, a, '#64c5ff', 3.5)}
            ${line(c, b, '#64c5ff', 3.5)}
            ${angleMarker(a, tangentRay, b, { radius: 24, color: '#64c5ff', width: 4 })}
            ${angleMarker(c, a, b, { radius: 28, color: '#64c5ff', width: 4 })}
            ${point(a, 'A', '#4da3ff')}
            ${point(b, 'B', '#30d158')}
            ${point(c, 'C', '#64c5ff')}
            ${radialLabel(a, `${fmt(tangentAngle)}°`, 'angle-label', 44, 'inward')}
            ${radialLabel(c, `${fmt(segmentAngle)}°`, 'angle-label', 44, 'inward')}
            ${label(164, 470, text({ en: 'Angle at tangent = angle in alternate segment', zh: '切线弦角 = 对弧上的圆周角' }), 'diagram-caption')}
          `
        };
      }
    },
    {
      id: 'chord-bisector',
      tag: { en: 'Chord Property', zh: '弦的性质' },
      title: { en: 'Perpendicular from the Centre to a Chord', zh: '圆心到弦的垂线' },
      subtitle: { en: 'The perpendicular from the centre to a chord bisects the chord.', zh: '圆心到弦的垂线会平分这条弦。' },
      statement: { en: 'If OM is perpendicular to chord AB, then M is the midpoint of AB and AM equals MB.', zh: '如果 OM 垂直于弦 AB，那么 M 是 AB 的中点，且 AM = MB。' },
      controls: [
        { key: 'direction', label: { en: 'Chord direction', zh: '弦方向' }, min: 0, max: 170, value: 35, suffix: '°' },
        { key: 'offset', label: { en: 'Distance from centre', zh: '离圆心距离' }, min: 30, max: 150, value: 95, suffix: { en: 'units', zh: '单位' } }
      ],
      render(state) {
        const m = pointFrom(center, state.offset, state.direction);
        const tangentUnit = unitFromAngle(state.direction + 90);
        const halfChord = Math.sqrt((radius * radius) - (state.offset * state.offset));
        const a = { x: m.x + tangentUnit.x * halfChord, y: m.y - tangentUnit.y * halfChord };
        const b = { x: m.x - tangentUnit.x * halfChord, y: m.y + tangentUnit.y * halfChord };
        const am = distance(a, m);
        const mb = distance(m, b);

        return {
          insight: text({
            en: 'As the chord moves nearer or farther from the centre, the line from the centre still meets it at 90 degrees and cuts it into two equal halves.',
            zh: '无论弦离圆心更近还是更远，只要从圆心作垂线，这条垂线都会以 90° 交弦，并把弦分成相等的两段。'
          }),
          values: [
            { label: { en: 'AM', zh: 'AM' }, value: `${fmt(am, 1)} ${text({ en: 'units', zh: '单位' })}` },
            { label: { en: 'MB', zh: 'MB' }, value: `${fmt(mb, 1)} ${text({ en: 'units', zh: '单位' })}` },
            { label: { en: 'Difference', zh: '差值' }, value: `${fmt(Math.abs(am - mb), 2)} ${text({ en: 'units', zh: '单位' })}` },
            { label: { en: 'Angle OMA', zh: '角 OMA' }, value: '90°' }
          ],
          svg: `
            ${baseCircle()}
            ${line(a, b, '#ff9f0a', 5)}
            ${line(center, m, '#4da3ff', 5)}
            ${angleMarker(m, center, a, { radius: 22, color: '#4da3ff', width: 4, rightAngle: true })}
            ${point(center, 'O', '#ffffff')}
            ${point(a, 'A', '#64c5ff')}
            ${point(b, 'B', '#30d158')}
            ${point(m, 'M', '#4da3ff')}
            ${radialLabel(m, '90°', 'angle-label', 44, 'inward')}
            ${label((a.x + m.x) / 2 - 24, (a.y + m.y) / 2 - 14, `AM = ${fmt(am, 1)}`, 'measure-label')}
            ${label((b.x + m.x) / 2 - 24, (b.y + m.y) / 2 - 14, `MB = ${fmt(mb, 1)}`, 'measure-label')}
            ${label(132, 470, text({ en: 'Perpendicular from centre bisects the chord', zh: '圆心垂线平分弦' }), 'diagram-caption')}
          `
        };
      }
    },
    {
      id: 'equal-chords',
      tag: { en: 'Equal Chords', zh: '等弦性质' },
      title: { en: 'Equal Chords Subtend Equal Angles', zh: '等弦所对的圆心角相等' },
      subtitle: { en: 'Equal chords in the same circle subtend equal angles at the centre.', zh: '同一圆中的等弦，所对的圆心角相等。' },
      statement: { en: 'If chord AB equals chord CD in the same circle, then angle AOB equals angle COD.', zh: '如果同一圆中的弦 AB 等于弦 CD，那么圆心角 AOB 等于角 COD。' },
      controls: [
        { key: 'span', label: { en: 'Chord size', zh: '弦的跨度' }, min: 35, max: 125, value: 80, suffix: '°' },
        { key: 'leftRot', label: { en: 'Left chord rotation', zh: '左边弦旋转' }, min: 150, max: 230, value: 170, suffix: '°' },
        { key: 'rightRot', label: { en: 'Right chord rotation', zh: '右边弦旋转' }, min: 5, max: 75, value: 25, suffix: '°' }
      ],
      render(state) {
        const a = pointOnCircle(state.leftRot);
        const b = pointOnCircle(state.leftRot + state.span);
        const c = pointOnCircle(state.rightRot);
        const d = pointOnCircle(state.rightRot + state.span);
        const chordAB = distance(a, b);
        const chordCD = distance(c, d);
        const angleAB = minorArc(state.leftRot, state.leftRot + state.span);
        const angleCD = minorArc(state.rightRot, state.rightRot + state.span);

        return {
          insight: text({
            en: 'Both chords are built with the same arc span. As they rotate to different parts of the circle, their lengths still match and the centre angles stay equal.',
            zh: '两条弦使用相同的弧度。即使它们旋转到圆的不同位置，弦长仍然相等，对应的圆心角也保持相等。'
          }),
          values: [
            { label: { en: 'Chord AB', zh: '弦 AB' }, value: `${fmt(chordAB, 1)} ${text({ en: 'units', zh: '单位' })}` },
            { label: { en: 'Chord CD', zh: '弦 CD' }, value: `${fmt(chordCD, 1)} ${text({ en: 'units', zh: '单位' })}` },
            { label: { en: 'Angle AOB', zh: '角 AOB' }, value: `${fmt(angleAB)}°` },
            { label: { en: 'Angle COD', zh: '角 COD' }, value: `${fmt(angleCD)}°` }
          ],
          svg: `
            ${baseCircle()}
            ${line(a, b, '#4da3ff', 5)}
            ${line(c, d, '#30d158', 5)}
            ${line(center, a, '#4da3ff', 3.5)}
            ${line(center, b, '#4da3ff', 3.5)}
            ${line(center, c, '#30d158', 3.5)}
            ${line(center, d, '#30d158', 3.5)}
            ${angleMarker(center, a, b, { radius: 42, color: '#4da3ff', width: 4 })}
            ${angleMarker(center, c, d, { radius: 64, color: '#30d158', width: 4 })}
            ${point(center, 'O', '#ffffff')}
            ${point(a, 'A', '#4da3ff')}
            ${point(b, 'B', '#4da3ff')}
            ${point(c, 'C', '#30d158')}
            ${point(d, 'D', '#30d158')}
            ${label(245, 235, `AOB = ${fmt(angleAB)}°`, 'angle-label')}
            ${label(360, 295, `COD = ${fmt(angleCD)}°`, 'angle-label')}
            ${label(176, 470, text({ en: 'Equal chords give equal centre angles', zh: '等弦对应相等的圆心角' }), 'diagram-caption')}
          `
        };
      }
    },
    {
      id: 'intersecting-chords',
      tag: { en: 'Interior Angle', zh: '内部角关系' },
      title: { en: 'Intersecting Chords', zh: '圆内相交的两条弦' },
      subtitle: { en: 'The angle between two intersecting chords equals half the sum of the intercepted arcs.', zh: '圆内两条相交弦所成的角等于其对应两段弧度和的一半。' },
      statement: { en: 'If chords AC and BD meet at X inside the circle, then angle AXB equals one half of arc AB plus arc CD.', zh: '如果弦 AC 和 BD 在圆内交于 X，那么角 AXB 等于弧 AB 与弧 CD 之和的一半。' },
      controls: [
        { key: 'rotation', label: { en: 'Rotation', zh: '旋转' }, min: 0, max: 40, value: 10, suffix: '°' },
        { key: 'upper', label: { en: 'Top arc width', zh: '上方弧度' }, min: 55, max: 115, value: 70, suffix: '°' },
        { key: 'lower', label: { en: 'Bottom arc width', zh: '下方弧度' }, min: 45, max: 95, value: 70, suffix: '°' }
      ],
      render(state) {
        const angleA = 25 + state.rotation;
        const angleB = angleA + state.upper;
        const angleC = 205 + state.rotation;
        const angleD = angleC + state.lower;
        const a = pointOnCircle(angleA);
        const b = pointOnCircle(angleB);
        const c = pointOnCircle(angleC);
        const d = pointOnCircle(angleD);
        const x = lineIntersection(a, c, b, d);
        const arcAB = minorArc(angleA, angleB);
        const arcCD = minorArc(angleC, angleD);
        const theoremAngle = (arcAB + arcCD) / 2;
        const actualAngle = angleAt(x, a, b);

        return {
          insight: text({
            en: 'The crossing angle at X depends on two separate arcs, one above and one below. Their combined arc size controls the interior angle.',
            zh: 'X 点的内部角取决于上下两段不同的弧。这两段弧度的和，决定了相交的内角大小。'
          }),
          values: [
            { label: { en: 'Arc AB', zh: '弧 AB' }, value: `${fmt(arcAB)}°` },
            { label: { en: 'Arc CD', zh: '弧 CD' }, value: `${fmt(arcCD)}°` },
            { label: { en: 'Angle AXB', zh: '角 AXB' }, value: `${fmt(actualAngle)}°` },
            { label: { en: 'Half-sum of arcs', zh: '弧度和的一半' }, value: `${fmt(theoremAngle)}°` }
          ],
          svg: `
            ${baseCircle()}
            ${svgArc(center, radius, angleA, angleB, '#4da3ff', 6)}
            ${svgArc(center, radius, angleC, angleD, '#30d158', 6)}
            ${line(a, c, '#ff9f0a', 4.5)}
            ${line(b, d, '#64c5ff', 4.5)}
            ${angleMarker(x, a, b, { radius: 24, color: '#ffffff', width: 4 })}
            ${point(a, 'A', '#4da3ff')}
            ${point(b, 'B', '#4da3ff')}
            ${point(c, 'C', '#30d158')}
            ${point(d, 'D', '#30d158')}
            <circle cx="${x.x}" cy="${x.y}" r="6" fill="#ffffff"/>
            ${label(x.x + 10, x.y - 10, 'X', 'point-label')}
            ${arcMidLabel(angleA, angleB, `arc AB = ${fmt(arcAB)}°`, 'measure-label', radius + 34)}
            ${arcMidLabel(angleC, angleD, `arc CD = ${fmt(arcCD)}°`, 'measure-label', radius + 34)}
            ${label(284, 258, `AXB = ${fmt(actualAngle)}°`, 'angle-label')}
            ${label(124, 470, text({ en: 'Interior angle = half the sum of opposite arcs', zh: '内部角 = 对应两段弧度和的一半' }), 'diagram-caption')}
          `
        };
      }
    },
    {
      id: 'equal-tangents',
      tag: { en: 'Tangent Lengths', zh: '切线长度' },
      title: { en: 'Tangents from an External Point', zh: '外部点引的两条切线' },
      subtitle: { en: 'Tangents drawn from the same external point are equal in length.', zh: '从同一个圆外点引出的两条切线长度相等。' },
      statement: { en: 'If PT and PU are tangents from the same external point P, then PT equals PU.', zh: '如果 PT 和 PU 是从同一个圆外点 P 引出的切线，那么 PT = PU。' },
      controls: [
        { key: 'angle', label: { en: 'External point angle', zh: '外点方向' }, min: 210, max: 330, value: 300, suffix: '°' },
        { key: 'distance', label: { en: 'External point distance', zh: '外点距离' }, min: 210, max: 250, value: 240, suffix: { en: 'units', zh: '单位' } }
      ],
      render(state) {
        const p = pointFrom(center, state.distance, state.angle);
        const [t, u] = tangentPointsFromExternal(p);
        const pt = distance(p, t);
        const pu = distance(p, u);

        return {
          insight: text({
            en: 'As the outside point moves, both tangent segments change together. Their lengths stay exactly equal because they touch the same circle from the same point.',
            zh: '当圆外点移动时，两条切线的长度会一起变化。但只要它们都是从同一个外点引出，长度就始终相等。'
          }),
          values: [
            { label: { en: 'PT', zh: 'PT' }, value: `${fmt(pt, 1)} ${text({ en: 'units', zh: '单位' })}` },
            { label: { en: 'PU', zh: 'PU' }, value: `${fmt(pu, 1)} ${text({ en: 'units', zh: '单位' })}` },
            { label: { en: 'Difference', zh: '差值' }, value: `${fmt(Math.abs(pt - pu), 2)} ${text({ en: 'units', zh: '单位' })}` },
            { label: { en: 'Radius to tangent', zh: '半径与切线' }, value: '90°' }
          ],
          svg: `
            ${baseCircle()}
            ${line(p, t, '#ff9f0a', 4.5)}
            ${line(p, u, '#ff9f0a', 4.5)}
            ${line(center, t, '#4da3ff', 3.5)}
            ${line(center, u, '#4da3ff', 3.5)}
            ${angleMarker(t, center, p, { radius: 20, color: '#4da3ff', width: 3.5, rightAngle: true })}
            ${angleMarker(u, center, p, { radius: 20, color: '#4da3ff', width: 3.5, rightAngle: true })}
            ${point(center, 'O', '#ffffff')}
            ${point(p, 'P', '#64c5ff')}
            ${point(t, 'T', '#30d158')}
            ${point(u, 'U', '#30d158')}
            ${label((p.x + t.x) / 2 - 18, (p.y + t.y) / 2 - 10, `PT = ${fmt(pt, 1)}`, 'measure-label')}
            ${label((p.x + u.x) / 2 - 18, (p.y + u.y) / 2 - 10, `PU = ${fmt(pu, 1)}`, 'measure-label')}
            ${label(176, 470, text({ en: 'Tangents from the same point are equal', zh: '同一外部点的两条切线相等' }), 'diagram-caption')}
          `
        };
      }
    }
  ];

  theoremDefs.forEach((theorem) => {
    theoremStates[theorem.id] = theorem.controls.reduce((acc, control) => {
      acc[control.key] = control.value;
      return acc;
    }, {});
  });

  theoremDefs.forEach((theorem) => {
    const btn = document.createElement('button');
    btn.className = 'theorem-button';
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', theorem.id === activeTheoremId ? 'true' : 'false');
    btn.innerHTML = `
      <span class="theorem-button__title">${text(theorem.title)}</span>
      <span class="theorem-button__subtitle">${text(theorem.subtitle)}</span>
    `;
    btn.addEventListener('click', () => {
      activeTheoremId = theorem.id;
      mobileView = 'diagram';
      if (mobileMedia.matches) theoremPanelOpen = false;
      applyMobileView();
      renderScene();
    });
    theoremListEl.appendChild(btn);
    theorem.button = btn;
  });

  randomiseBtn.addEventListener('click', () => {
    const theorem = currentTheorem();
    theorem.controls.forEach((control) => {
      theoremStates[theorem.id][control.key] = randomInt(control.min, control.max);
    });
    renderScene();
  });

  loadSettings();
  applySettings();

  settingsToggle.addEventListener('click', () => {
    toggleSettingsPanel();
  });

  settingsClose.addEventListener('click', closeSettingsPanel);
  settingsBackdrop.addEventListener('click', closeSettingsPanel);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeSettingsPanel();
  });

  languageSelect.addEventListener('change', (event) => {
    currentSettings.lang = event.target.value;
    applySettings();
    saveSettings();
  });

  themeSelect.addEventListener('change', (event) => {
    currentSettings.theme = event.target.value;
    applySettings();
    saveSettings();
  });

  eyeCareSelect.addEventListener('change', (event) => {
    currentSettings.eyeCare = event.target.value === 'on';
    applySettings();
    saveSettings();
  });

  colorblindSelect.addEventListener('change', (event) => {
    currentSettings.colorBlind = event.target.value === 'on';
    applySettings();
    saveSettings();
  });

  theoremPanelToggle.addEventListener('click', () => {
    theoremPanelOpen = !theoremPanelOpen;
    syncTheoremPanel();
  });

  mobileTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      if (mobileMedia.matches) return;
      mobileView = tab.dataset.panel;
      applyMobileView();
    });
  });

  if (typeof mobileMedia.addEventListener === 'function') {
    mobileMedia.addEventListener('change', applyMobileView);
  } else if (typeof mobileMedia.addListener === 'function') {
    mobileMedia.addListener(applyMobileView);
  }

  renderScene();

  function renderScene() {
    const theorem = currentTheorem();
    const state = theoremStates[theorem.id];
    theoremDefs.forEach((item) => {
      const active = item.id === theorem.id;
      item.button.classList.toggle('active', active);
      item.button.setAttribute('aria-selected', active ? 'true' : 'false');
      item.button.querySelector('.theorem-button__title').textContent = text(item.title);
      item.button.querySelector('.theorem-button__subtitle').textContent = text(item.subtitle);
    });

    titleEl.textContent = text(theorem.title);
    tagEl.textContent = text(theorem.tag);
    statementEl.textContent = text(theorem.statement);
    theoremPanelCurrent.textContent = text(theorem.title);

    renderControls(theorem, state);
    const output = theorem.render(state);
    insightEl.textContent = output.insight;
    valueGridEl.innerHTML = output.values.map((item) => `
      <div class="value-card">
        <span class="value-card__label">${text(item.label)}</span>
        <span class="value-card__value">${item.value}</span>
      </div>
    `).join('');

    svgEl.innerHTML = applySvgTheme(output.svg);
  }

  function renderControls(theorem, state) {
    controlListEl.innerHTML = '';
    theorem.controls.forEach((control) => {
      const wrapper = document.createElement('div');
      wrapper.className = 'control-item';
      wrapper.innerHTML = `
        <label for="${theorem.id}-${control.key}">
          <span>${text(control.label)}</span>
          <span class="control-item__value">${state[control.key]} ${text(control.suffix)}</span>
        </label>
        <input id="${theorem.id}-${control.key}" type="range" min="${control.min}" max="${control.max}" value="${state[control.key]}">
      `;
      const input = wrapper.querySelector('input');
      const valueEl = wrapper.querySelector('.control-item__value');
      input.addEventListener('input', (event) => {
        state[control.key] = Number(event.target.value);
        valueEl.textContent = `${state[control.key]} ${text(control.suffix)}`;
        const output = theorem.render(state);
        insightEl.textContent = output.insight;
        valueGridEl.innerHTML = output.values.map((item) => `
          <div class="value-card">
            <span class="value-card__label">${text(item.label)}</span>
            <span class="value-card__value">${item.value}</span>
          </div>
        `).join('');
        svgEl.innerHTML = applySvgTheme(output.svg);
      });
      controlListEl.appendChild(wrapper);
    });
  }

  function currentTheorem() {
    return theoremDefs.find((theorem) => theorem.id === activeTheoremId);
  }

  function getUrlPreference(key) {
    try {
      return new URLSearchParams(window.location.search).get(key);
    } catch (error) {
      return null;
    }
  }

  function getSharedPreference(key) {
    if (window.CircleWiseSettings && typeof window.CircleWiseSettings.readStorageValue === 'function') {
      return window.CircleWiseSettings.readStorageValue(key);
    }
    try {
      return localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function applySharedPreferences() {
    const lang = getUrlPreference('lang') || getSharedPreference('circlewise-language');
    const theme = getUrlPreference('theme') || getSharedPreference('circlewise-theme');
    const fontScale = getUrlPreference('font') || getSharedPreference('circlewise-font-scale');

    if (lang === 'en' || lang === 'zh') currentSettings.lang = lang;
    if (theme === 'dark' || theme === 'light') currentSettings.theme = theme;
    if (fontScale !== null && typeof fontScale !== 'undefined' && fontScale !== '') {
      currentFontScale = Math.min(Math.max(Number(fontScale) || 1, 0.9), 1.15);
    }

    const contrast = getUrlPreference('contrast') || getSharedPreference('circlewise-contrast');
    const motion = getUrlPreference('motion') || getSharedPreference('circlewise-reduce-motion');
    const dyslexia = getUrlPreference('dyslexia') || getSharedPreference('circlewise-dyslexia');
    const eyeCare = getUrlPreference('eyecare') || getSharedPreference('circlewise-eye-care') || getSharedPreference('circlewise-eyecare');
    const colorBlind = getUrlPreference('colorblind') || getSharedPreference('circlewise-color-blind') || getSharedPreference('circlewise-colorblind');

    if (contrast === 'true') document.documentElement.setAttribute('data-contrast', 'high');
    else document.documentElement.removeAttribute('data-contrast');
    if (motion === 'true') document.documentElement.setAttribute('data-reduce-motion', 'true');
    else document.documentElement.removeAttribute('data-reduce-motion');
    if (dyslexia === 'true') document.documentElement.setAttribute('data-dyslexia', 'true');
    else document.documentElement.removeAttribute('data-dyslexia');
    currentSettings.eyeCare = eyeCare === 'true';
    currentSettings.colorBlind = colorBlind === 'true';
  }

  function syncSharedPreferences() {
    if (window.CircleWiseSettings && typeof window.CircleWiseSettings.saveSettings === 'function') {
      window.CircleWiseSettings.saveSettings({
        language: currentSettings.lang,
        theme: currentSettings.theme,
        fontScale: currentFontScale,
        eyeCare: currentSettings.eyeCare,
        colorBlind: currentSettings.colorBlind
      });
    } else {
      try {
        localStorage.setItem('circlewise-language', currentSettings.lang);
        localStorage.setItem('circlewise-theme', currentSettings.theme);
        localStorage.setItem('circlewise-font-scale', String(currentFontScale));
        localStorage.setItem('circlewise-eye-care', currentSettings.eyeCare ? 'true' : 'false');
        localStorage.setItem('circlewise-eyecare', currentSettings.eyeCare ? 'true' : 'false');
        localStorage.setItem('circlewise-color-blind', currentSettings.colorBlind ? 'true' : 'false');
        localStorage.setItem('circlewise-colorblind', currentSettings.colorBlind ? 'true' : 'false');
      } catch (error) {
        // Shared preferences are optional when storage is blocked.
      }
    }
    syncPreferenceLinks();
  }

  function syncPreferenceLinks() {
    const contrast = document.documentElement.getAttribute('data-contrast') === 'high' ? 'true' : 'false';
    const motion = document.documentElement.getAttribute('data-reduce-motion') === 'true' ? 'true' : 'false';
    const dyslexia = document.documentElement.getAttribute('data-dyslexia') === 'true' ? 'true' : 'false';
    const eyeCare = currentSettings.eyeCare ? 'true' : 'false';
    const colorBlind = currentSettings.colorBlind ? 'true' : 'false';
    const fontScale = String(currentFontScale);

    try {
      const currentUrl = new URL(window.location.href);
      currentUrl.searchParams.set('theme', currentSettings.theme);
      currentUrl.searchParams.set('lang', currentSettings.lang);
      currentUrl.searchParams.set('font', fontScale);
      currentUrl.searchParams.set('contrast', contrast);
      currentUrl.searchParams.set('motion', motion);
      currentUrl.searchParams.set('dyslexia', dyslexia);
      currentUrl.searchParams.set('eyecare', eyeCare);
      currentUrl.searchParams.set('colorblind', colorBlind);
      window.history.replaceState(window.history.state, '', currentUrl.href);
    } catch (error) {
      // Leave the current URL unchanged if the browser blocks history updates.
    }

    document.querySelectorAll('a[href]').forEach((link) => {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || /^(https?:|mailto:|tel:|javascript:)/i.test(href)) return;

      try {
        const url = new URL(href, window.location.href);
        const path = url.pathname.toLowerCase();
        if (!path.includes('.html') && !path.endsWith('/')) return;
        url.searchParams.set('theme', currentSettings.theme);
        url.searchParams.set('lang', currentSettings.lang);
        url.searchParams.set('font', fontScale);
        url.searchParams.set('contrast', contrast);
        url.searchParams.set('motion', motion);
        url.searchParams.set('dyslexia', dyslexia);
        url.searchParams.set('eyecare', eyeCare);
        url.searchParams.set('colorblind', colorBlind);
        link.href = url.href;
      } catch (error) {
        // Leave unusual URLs unchanged.
      }
    });
  }

  function loadSettings() {
    const saved = localStorage.getItem(SETTINGS_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.lang === 'en' || parsed.lang === 'zh') currentSettings.lang = parsed.lang;
        if (parsed.theme === 'dark' || parsed.theme === 'light') currentSettings.theme = parsed.theme;
        if (typeof parsed.fontScale !== 'undefined') {
          currentFontScale = Math.min(Math.max(Number(parsed.fontScale) || 1, 0.9), 1.15);
        }
        currentSettings.eyeCare = parsed.eyeCare === true;
        currentSettings.colorBlind = parsed.colorBlind === true;
      } catch (error) {
        // Ignore malformed settings.
      }
    }
    applySharedPreferences();
  }

  function saveSettings() {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(Object.assign({}, currentSettings, {
      fontScale: currentFontScale
    })));
  }

  function applySettings() {
    const t = uiText[currentSettings.lang];
    document.documentElement.lang = currentSettings.lang === 'zh' ? 'zh-CN' : 'en';
    document.documentElement.setAttribute('data-theme', currentSettings.theme);
    document.documentElement.style.fontSize = `${16 * currentFontScale}px`;
    if (currentSettings.eyeCare) document.documentElement.setAttribute('data-eye-care', 'true');
    else document.documentElement.removeAttribute('data-eye-care');
    if (currentSettings.colorBlind) document.documentElement.setAttribute('data-colorblind', 'true');
    else document.documentElement.removeAttribute('data-colorblind');
    document.title = t.title;
    languageSelect.value = currentSettings.lang;
    themeSelect.value = currentSettings.theme;
    eyeCareSelect.value = currentSettings.eyeCare ? 'on' : 'off';
    colorblindSelect.value = currentSettings.colorBlind ? 'on' : 'off';

    document.getElementById('breadcrumb-current').textContent = t.breadcrumb;
    document.getElementById('settings-toggle').textContent = t.settingsBtn;
    document.getElementById('back-link').textContent = t.back;
    document.getElementById('settings-eyebrow').textContent = t.settingsEyebrow;
    document.getElementById('settings-title').textContent = t.settingsTitle;
    document.getElementById('language-label').textContent = t.language;
    document.getElementById('theme-label').textContent = t.theme;
    document.getElementById('eye-care-label').textContent = t.eyeCare;
    document.getElementById('colorblind-label').textContent = t.colorBlind;
    themeSelect.options[0].textContent = t.themeDark;
    themeSelect.options[1].textContent = t.themeLight;
    eyeCareSelect.options[0].textContent = t.modeOff;
    eyeCareSelect.options[1].textContent = t.modeOn;
    colorblindSelect.options[0].textContent = t.modeOff;
    colorblindSelect.options[1].textContent = t.modeOn;
    document.getElementById('hero-eyebrow').textContent = t.heroEyebrow;
    document.getElementById('hero-title').textContent = t.heroTitle;
    document.getElementById('hero-text').textContent = t.heroText;
    document.getElementById('stat-scenes-value').textContent = String(theoremDefs.length);
    document.getElementById('stat-scenes').textContent = t.statScenes;
    document.getElementById('stat-live-value').textContent = t.statLiveValue;
    document.getElementById('stat-live').textContent = t.statLive;
    document.getElementById('stat-level-value').textContent = t.statLevelValue;
    document.getElementById('stat-level').textContent = t.statLevel;
    document.getElementById('scenes-eyebrow').textContent = t.scenesEyebrow;
    document.getElementById('scenes-title').textContent = t.scenesTitle;
    document.querySelector('.theorem-panel__toggle-label').textContent = t.scenesCurrentLabel || t.scenesTitle;
    document.getElementById('controls-title').textContent = t.controlsTitle;
    document.getElementById('insight-title').textContent = t.insightTitle;
    randomiseBtn.textContent = t.randomise;
    document.getElementById('tab-diagram').textContent = t.tabDiagram;
    document.getElementById('tab-controls').textContent = t.tabControls;
    document.getElementById('tab-notes').textContent = t.tabNotes;
    settingsToggle.setAttribute('aria-label', t.settingsBtn);
    settingsClose.setAttribute('aria-label', `${t.settingsBtn} close`);
    document.getElementById('back-link').setAttribute('aria-label', t.back);
    theoremPanelToggle.hidden = !mobileMedia.matches;

    syncSharedPreferences();
    applyMobileView();
    renderScene();
  }

  function applyMobileView() {
    const effectiveView = mobileMedia.matches ? 'stacked' : mobileView;
    stagePanel.setAttribute('data-mobile-view', effectiveView);
    theoremPanelToggle.hidden = !mobileMedia.matches;
    if (!mobileMedia.matches) theoremPanelOpen = true;
    syncTheoremPanel();
    mobileTabs.forEach((tab) => {
      const active = !mobileMedia.matches && tab.dataset.panel === mobileView;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  function syncTheoremPanel() {
    if (!mobileMedia.matches) {
      theoremPanel.classList.add('is-open');
      theoremPanelToggle.setAttribute('aria-expanded', 'true');
      return;
    }

    theoremPanel.classList.toggle('is-open', theoremPanelOpen);
    theoremPanelToggle.setAttribute('aria-expanded', theoremPanelOpen ? 'true' : 'false');
  }

  function toggleSettingsPanel() {
    if (settingsPanel.hasAttribute('hidden')) {
      openSettingsPanel();
      return;
    }
    closeSettingsPanel();
  }

  function openSettingsPanel() {
    settingsPanel.removeAttribute('hidden');
    if (mobileMedia.matches) {
      settingsBackdrop.removeAttribute('hidden');
    } else {
      settingsBackdrop.setAttribute('hidden', '');
    }
  }

  function closeSettingsPanel() {
    settingsPanel.setAttribute('hidden', '');
    settingsBackdrop.setAttribute('hidden', '');
  }

  function text(value) {
    if (value && typeof value === 'object' && value.en && value.zh) {
      return value[currentSettings.lang] || value.en;
    }
    return value;
  }

  function pointOnCircle(angle) {
    return pointFrom(center, radius, angle);
  }

  function applySvgTheme(svgMarkup) {
    const colorMap = {
      '#4da3ff': 'var(--explorer-diagram-primary)',
      '#64c5ff': 'var(--explorer-diagram-secondary)',
      '#30d158': 'var(--explorer-diagram-tertiary)',
      '#ff9f0a': 'var(--explorer-diagram-highlight)',
      '#ffffff': 'var(--explorer-diagram-neutral)',
      'rgba(41,151,255,0.10)': 'var(--explorer-diagram-surface)',
      'rgba(68, 78, 96, 0.42)': 'var(--explorer-diagram-outline)',
      'rgba(255,255,255,0.18)': 'var(--explorer-diagram-outline)',
      'rgba(41,151,255,0.08)': 'var(--explorer-diagram-inner-fill)',
      'rgba(255,255,255,0.55)': 'var(--explorer-diagram-outer-fill)',
      'rgba(255,255,255,0.02)': 'var(--explorer-diagram-outer-fill)',
      'rgba(5, 7, 11, 0.88)': 'var(--explorer-diagram-label-stroke)',
      'rgba(255, 255, 255, 0.96)': 'var(--explorer-diagram-label-stroke)'
    };

    return Object.keys(colorMap).reduce((markup, key) => markup.split(key).join(colorMap[key]), svgMarkup);
  }

  function pointFrom(origin, distanceValue, angle) {
    const radians = (angle * Math.PI) / 180;
    return {
      x: origin.x + distanceValue * Math.cos(radians),
      y: origin.y - distanceValue * Math.sin(radians)
    };
  }

  function unitFromAngle(angle) {
    const radians = (angle * Math.PI) / 180;
    return {
      x: Math.cos(radians),
      y: Math.sin(radians)
    };
  }

  function line(a, b, color, width) {
    return `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
  }

  function point(p, name, color) {
    const labelPosition = radialTextPosition(p, 28, 'outward');
    return `
      <circle cx="${p.x}" cy="${p.y}" r="8" fill="${color}" stroke="#ffffff" stroke-width="2"/>
      <text x="${labelPosition.x}" y="${labelPosition.y}" class="point-label">${name}</text>
    `;
  }

  function label(x, y, text, className) {
    return `<text x="${x}" y="${y}" class="${className}">${text}</text>`;
  }

  function radialLabel(p, text, className, distanceValue, direction) {
    const position = radialTextPosition(p, distanceValue, direction);
    return label(position.x, position.y, text, className);
  }

  function angleMarker(vertex, a, b, options = {}) {
    const radiusValue = options.radius || 24;
    const color = options.color || '#ffffff';
    const width = options.width || 3;
    const rightAngle = options.rightAngle || false;
    const theta1 = polarAngle(vertex, a);
    const theta2 = polarAngle(vertex, b);
    const sweep = shortestAngleDelta(theta1, theta2);
    const start = pointFrom(vertex, radiusValue, theta1);

    if (rightAngle || Math.abs(Math.abs(sweep) - 90) < 3) {
      const end = pointFrom(vertex, radiusValue, theta2);
      const corner = {
        x: start.x + (end.x - vertex.x),
        y: start.y + (end.y - vertex.y)
      };
      return `<polyline points="${start.x},${start.y} ${corner.x},${corner.y} ${end.x},${end.y}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
    }

    const steps = Math.max(10, Math.ceil(Math.abs(sweep) / 10));
    const points = [];
    for (let i = 0; i <= steps; i++) {
      const theta = theta1 + ((sweep * i) / steps);
      const pt = pointFrom(vertex, radiusValue, theta);
      points.push(`${pt.x},${pt.y}`);
    }
    return `<polyline points="${points.join(' ')}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }

  function baseCircle() {
    const isLight = currentSettings.theme === 'light';
    const outerStroke = isLight ? 'rgba(68, 78, 96, 0.42)' : 'rgba(255,255,255,0.18)';
    const innerFill = isLight ? 'rgba(41,151,255,0.08)' : 'rgba(41,151,255,0.10)';
    const outerFill = isLight ? 'rgba(255,255,255,0.55)' : 'rgba(255,255,255,0.02)';
    return `
      <defs>
        <radialGradient id="disc-gradient" cx="50%" cy="50%" r="62%">
          <stop offset="0%" stop-color="${innerFill}"/>
          <stop offset="100%" stop-color="${outerFill}"/>
        </radialGradient>
      </defs>
      <circle cx="${center.x}" cy="${center.y}" r="${radius}" fill="url(#disc-gradient)" stroke="${outerStroke}" stroke-width="2.5"/>
      <circle cx="${center.x}" cy="${center.y}" r="3.5" fill="var(--explorer-diagram-neutral)"/>
    `;
  }

  function svgArc(origin, radiusValue, startAngle, endAngle, color, width) {
    const start = pointFrom(origin, radiusValue, startAngle);
    const end = pointFrom(origin, radiusValue, endAngle);
    const largeArcFlag = minorArc(startAngle, endAngle) > 180 ? 1 : 0;
    return `<path d="M ${start.x} ${start.y} A ${radiusValue} ${radiusValue} 0 ${largeArcFlag} 0 ${end.x} ${end.y}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
  }

  function angleAt(vertex, a, b) {
    const v1 = { x: a.x - vertex.x, y: a.y - vertex.y };
    const v2 = { x: b.x - vertex.x, y: b.y - vertex.y };
    const dot = (v1.x * v2.x) + (v1.y * v2.y);
    const mag = Math.hypot(v1.x, v1.y) * Math.hypot(v2.x, v2.y);
    if (!mag) return 0;
    const ratio = Math.max(-1, Math.min(1, dot / mag));
    return Math.acos(ratio) * (180 / Math.PI);
  }

  function distance(a, b) {
    return Math.hypot(a.x - b.x, a.y - b.y);
  }

  function minorArc(startAngle, endAngle) {
    const diff = Math.abs(normalise(endAngle) - normalise(startAngle));
    return diff > 180 ? 360 - diff : diff;
  }

  function normalise(angle) {
    return ((angle % 360) + 360) % 360;
  }

  function tangentThrough(touchPoint, halfLength) {
    const dx = touchPoint.x - center.x;
    const dy = touchPoint.y - center.y;
    const length = Math.hypot(dx, dy) || 1;
    const ux = -dy / length;
    const uy = dx / length;
    return {
      p1: { x: touchPoint.x + ux * halfLength, y: touchPoint.y + uy * halfLength },
      p2: { x: touchPoint.x - ux * halfLength, y: touchPoint.y - uy * halfLength }
    };
  }

  function tangentPointsFromExternal(externalPoint) {
    const dx = externalPoint.x - center.x;
    const dy = externalPoint.y - center.y;
    const d = Math.hypot(dx, dy);
    const baseAngle = Math.atan2(dy, dx);
    const offset = Math.acos(Math.min(1, radius / Math.max(d, radius + 0.001)));

    return [
      {
        x: center.x + radius * Math.cos(baseAngle + offset),
        y: center.y + radius * Math.sin(baseAngle + offset)
      },
      {
        x: center.x + radius * Math.cos(baseAngle - offset),
        y: center.y + radius * Math.sin(baseAngle - offset)
      }
    ];
  }

  function lineIntersection(p1, p2, p3, p4) {
    const denominator = ((p1.x - p2.x) * (p3.y - p4.y)) - ((p1.y - p2.y) * (p3.x - p4.x));
    if (Math.abs(denominator) < 0.0001) {
      return { x: center.x, y: center.y };
    }

    const det1 = (p1.x * p2.y) - (p1.y * p2.x);
    const det2 = (p3.x * p4.y) - (p3.y * p4.x);

    return {
      x: ((det1 * (p3.x - p4.x)) - ((p1.x - p2.x) * det2)) / denominator,
      y: ((det1 * (p3.y - p4.y)) - ((p1.y - p2.y) * det2)) / denominator
    };
  }

  function arcMidLabel(startAngle, endAngle, textValue, className, distanceValue = radius + 28) {
    const mid = arcMidpointAngle(startAngle, endAngle);
    const position = pointFrom(center, distanceValue, mid);
    return label(position.x - 32, position.y, textValue, className);
  }

  function arcMidpointAngle(startAngle, endAngle) {
    const start = normalise(startAngle);
    const end = normalise(endAngle);
    let delta = end - start;
    while (delta < 0) delta += 360;
    if (delta > 180) delta -= 360;
    return normalise(start + (delta / 2));
  }

  function radialTextPosition(p, distanceValue, direction) {
    const dx = p.x - center.x;
    const dy = p.y - center.y;
    const length = Math.hypot(dx, dy) || 1;
    const multiplier = direction === 'inward' ? -1 : 1;
    const ux = (dx / length) * multiplier;
    const uy = (dy / length) * multiplier;
    const x = p.x + (ux * distanceValue);
    const y = p.y + (uy * distanceValue);
    return {
      x: x + (ux >= 0 ? 6 : -6),
      y: y + (uy >= 0 ? 6 : -6)
    };
  }

  function acuteTangentAngle(a, b) {
    const tangent = tangentThrough(a, 100);
    const angle1 = angleBetweenVectors(
      { x: tangent.p1.x - a.x, y: tangent.p1.y - a.y },
      { x: b.x - a.x, y: b.y - a.y }
    );
    const angle2 = angleBetweenVectors(
      { x: tangent.p2.x - a.x, y: tangent.p2.y - a.y },
      { x: b.x - a.x, y: b.y - a.y }
    );
    return Math.min(angle1, angle2);
  }

  function tangentRayForChord(a, b, tangent) {
    const angle1 = angleAt(a, tangent.p1, b);
    const angle2 = angleAt(a, tangent.p2, b);
    return angle1 <= angle2 ? tangent.p1 : tangent.p2;
  }

  function angleBetweenVectors(v1, v2) {
    const dot = (v1.x * v2.x) + (v1.y * v2.y);
    const mag = Math.hypot(v1.x, v1.y) * Math.hypot(v2.x, v2.y);
    if (!mag) return 0;
    const ratio = Math.max(-1, Math.min(1, dot / mag));
    return Math.acos(ratio) * (180 / Math.PI);
  }

  function polarAngle(vertex, pointValue) {
    return Math.atan2(vertex.y - pointValue.y, pointValue.x - vertex.x) * (180 / Math.PI);
  }

  function shortestAngleDelta(startAngle, endAngle) {
    let delta = endAngle - startAngle;
    while (delta > 180) delta -= 360;
    while (delta < -180) delta += 360;
    return delta;
  }

  function fmt(value, decimals = 1) {
    if (Math.abs(value - Math.round(value)) < 0.01) {
      return String(Math.round(value));
    }
    return Number(value).toFixed(decimals);
  }

  function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
});
