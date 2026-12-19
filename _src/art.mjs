// Decorative vector artwork for German Resorts, drawn in code so it stays crisp and
// takes its colour from CSS (currentColor). Used by build.mjs as {{art:name}} in pages
// and directly in the shared templates.

const r = (n) => Math.round(n * 10) / 10;

// A layered fir tree silhouette standing on (x, y), h tall.
function pine(x, y, h) {
	const w = h * 0.46;
	const p = [
		[0, -h], [0.3, -0.7], [0.17, -0.7], [0.42, -0.4], [0.27, -0.4], [0.5, -0.11],
		[0.06, -0.11], [0.06, 0], [-0.06, 0], [-0.06, -0.11], [-0.5, -0.11], [-0.27, -0.4],
		[-0.42, -0.4], [-0.17, -0.7], [-0.3, -0.7],
	];
	return 'M' + p.map(([dx, dy], i) => (i === 0 ? `${r(x)} ${r(y + dy)}` : `${r(x + dx * w)} ${r(y + dy * h)}`)).join(' L') + 'Z';
}

// Half-timbered (Fachwerk) house silhouette with a chimney, base at (x, y).
function house(x, y, w, h) {
	const wall = h * 0.55;
	return `M${r(x)} ${r(y)}V${r(y - wall)}L${r(x + w / 2)} ${r(y - h)}L${r(x + w)} ${r(y - wall)}V${r(y)}Z` +
		`M${r(x + w * 0.7)} ${r(y - h * 0.82)}h${r(w * 0.1)}v${r(-h * 0.22)}h${r(-w * 0.1)}Z`;
}

// Wide skyline: mountains behind, rolling ground with firs and two German houses in front.
function skyline(id) {
	const back = 'M0 160V92L90 60L150 78L250 30L330 70L420 46L520 84L640 38L720 66L800 52L900 88L1010 34L1090 70L1180 50L1280 80L1370 44L1440 66V160Z';
	const front = 'M0 160V112C120 96 220 104 330 108S560 92 700 102S940 112 1060 100S1300 96 1440 106V160Z';
	const trees = [[40, 112, 46], [78, 110, 30], [180, 104, 58], [214, 106, 38], [470, 101, 50], [505, 103, 34],
		[760, 101, 44], [1000, 101, 56], [1036, 103, 36], [1250, 100, 48], [1290, 102, 32], [1400, 104, 52]]
		.map(([x, y, h]) => pine(x, y + 2, h * 1.45)).join('');
	const houses = house(590, 106, 62, 70) + house(656, 106, 46, 54) + house(1128, 104, 58, 64);
	return `<svg class="art art-skyline${id ? ' ' + id : ''}" viewBox="0 18 1440 142" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">` +
		`<path class="sky-back" d="${back}"/><path d="${front}${trees}${houses}"/></svg>`;
}

// Leaf used in dividers and the floating-leaves animation.
const leafPath = 'M0 0C5 -7 15 -7 22 0C15 7 5 7 0 0Z';

// Centre emblem: arch, fir, half-timbered gable, birds. Stroke art that "draws" itself in.
const emblem = `<g class="draw" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
	<path d="M136 52A24 24 0 0 1 184 52"/>
	<path d="M148 52V39L160 29L172 39V52M148 39H172M160 29V39M157 52V45H163V52M151 42H155V46H151ZM165 42H169V46H165Z"/>
	<path d="M178 52V48M178 48L171 48L178 32L185 48Z"/>
	<path d="M141 30Q143.5 27.5 146 30Q148.5 27.5 151 30M175 22Q177 20 179 22Q181 20 183 22"/>
</g>`;

const divider = `<svg class="art art-divider" viewBox="0 -14 320 78" aria-hidden="true" focusable="false">
	<g class="draw" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"><path d="M8 52H108M212 52H312"/></g>
	<g fill="currentColor" opacity=".8">
		<path transform="translate(84 52) rotate(-28)" d="${leafPath}"/><path transform="translate(236 52) rotate(208)" d="${leafPath}"/>
		<circle cx="8" cy="52" r="2.2"/><circle cx="312" cy="52" r="2.2"/>
	</g>
	<g transform="translate(160 52) scale(1.7) translate(-160 -52)">${emblem}</g>
</svg>`;

// Botanical fir sprig for section corners; sways gently.
function sprig() {
	const pts = [];
	for (let i = 0; i <= 14; i++) {
		const t = i / 14;
		const x = 20 + 160 * t, y = 190 - 150 * t - 40 * Math.sin(Math.PI * t);
		pts.push([x, y]);
	}
	const stem = 'M' + pts.map(([x, y]) => `${r(x)} ${r(y)}`).join(' L');
	let needles = '';
	for (let i = 1; i < pts.length; i++) {
		const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
		const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy);
		const nx = -dy / len, ny = dx / len, L = 22 * (1 - i / pts.length) + 8;
		for (const f of [0, 0.5]) {
			const px = x0 + dx * f, py = y0 + dy * f;
			needles += `M${r(px)} ${r(py)}l${r(nx * L + dx / len * 6)} ${r(ny * L + dy / len * 6)}`;
			needles += `M${r(px)} ${r(py)}l${r(-nx * L + dx / len * 6)} ${r(-ny * L + dy / len * 6)}`;
		}
	}
	return `<svg class="art art-sprig" viewBox="0 0 200 200" aria-hidden="true" focusable="false"><path d="${stem}${needles}" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`;
}

// Flock of birds that glides across a hero; each bird flaps on its own.
const bird = (x, y, s, d) => `<g class="bird" style="--d:${d}s" transform="translate(${x} ${y}) scale(${s})"><path d="M0 6Q6 0 12 6Q18 0 24 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></g>`;
const birds = `<div class="art-birds" aria-hidden="true"><svg viewBox="0 0 160 70" focusable="false">${bird(0, 30, 1, 0)}${bird(40, 10, .8, .3)}${bird(62, 40, .7, .6)}${bird(96, 22, .9, .15)}${bird(130, 48, .6, .45)}</svg></div>`;

// Drifting leaves for light sections.
const leaves = `<div class="art-leaves" aria-hidden="true">${[1, 2, 3, 4, 5, 6].map((i) => `<svg class="leaf l${i}" viewBox="-2 -8 26 16" focusable="false"><path d="${leafPath}" fill="currentColor"/></svg>`).join('')}</div>`;

// Homepage introduction: soft, slightly uneven frames for the three photographs. Points are
// fractions of the picture box, so the frames scale with it. `rad` is the corner radius.
function softFrame(id, points, rad, ratio) {
	const n = points.length;
	const toward = (p, q) => {
		const dx = (q[0] - p[0]) * ratio, dy = q[1] - p[1], len = Math.hypot(dx, dy);
		const k = Math.min(rad / len, 0.5);
		return [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k].map((v) => Math.round(v * 1e4) / 1e4).join(' ');
	};
	const d = points.map((p, i) => `${i ? 'L' : 'M'}${toward(p, points[(i + n - 1) % n])}Q${p.join(' ')} ${toward(p, points[(i + 1) % n])}`).join('') + 'Z';
	return `<clipPath id="${id}" clipPathUnits="objectBoundingBox"><path d="${d}"/></clipPath>`;
}
const frames = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>` +
	softFrame('frame-a', [[0, 0.08], [0.95, 0], [1, 0.9], [0.36, 1], [0.22, 0.9], [0, 0.87]], 0.13, 1) +
	softFrame('frame-b', [[0, 0], [1, 0.09], [1, 0.95], [0.04, 1]], 0.15, 0.95) +
	softFrame('frame-c', [[0, 0.22], [0.96, 0], [1, 0.97], [0.04, 0.95]], 0.22, 2) + '</defs></svg>';
const palm = `<svg class="collage-palm" viewBox="0 0 70 100" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
	<path d="M34 34C30 54 28 76 30 98M38 35C34 54 33 76 35 98M30 56l5 1M28.500 70l5.500 1M28.500 84l5.500 .5"/>
	<path d="M36 34C28 20 14 18 4 28C16 25 27 28 36 34ZM36 34C30 14 18 6 8 8C20 12 29 22 36 34ZM36 34C36 16 44 5 56 4C47 12 40 22 36 34ZM36 34C46 20 58 18 67 27C56 25 45 28 36 34ZM36 34C48 32 57 38 60 49C53 41 45 36 36 34ZM36 34C24 33 15 39 12 50C19 42 27 37 36 34Z"/>
</svg>`;

export const art = {
	frames,
	palm,
	divider,
	emblem: `<svg class="art art-emblem" viewBox="128 16 64 40" aria-hidden="true" focusable="false">${emblem}</svg>`,
	skyline: skyline(),
	'skyline-footer': skyline('footer-skyline'),
	sprig: sprig(),
	birds,
	leaves,
};
