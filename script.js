/* ==========================================================================
   Noël & Pine — Interactive Motion & History Engine
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Historical & Cultural Deep-Dive Data
     ------------------------------------------------------------------------ */
  const DETAIL_CONTENT = {
    solstice: {
      tag: 'Ancient Europe • c. 3000 BCE',
      title: 'The Winter Solstice & Sacred Evergreens',
      body: 'Neolithic monuments such as Newgrange in Ireland and Stonehenge in Britain were aligned precisely with the Winter Solstice sunrise. Because evergreen trees—pine, fir, holly, and ivy—remained vibrant while the rest of the forest slept beneath frost, ancient peoples hung boughs over doorways as living promises that spring and sunlight would return.',
      fact: 'Design Legacy: Deep forest evergreen (#0F3D2E) symbolizes endurance, renewal, and warmth against winter snow.'
    },
    rome: {
      tag: 'Roman Empire • 133 BCE – 336 CE',
      title: 'Saturnalia & The December 25th Feast',
      body: 'During Saturnalia, Rome paused work and courts for a week of candlelit banquets, evergreen wreaths, and gift exchanges of wax tapers and clay dolls called sigillaria. Later, in 336 CE under Emperor Constantine, the earliest recorded Roman liturgical calendar placed the Feast of the Nativity on December 25—aligning Christian celebration with the season of returning light.',
      fact: 'Cultural Note: Lighting beeswax candles during midwinter feasts is the direct ancestor of today’s Christmas fairy lights.'
    },
    nicholas: {
      tag: 'Myra, Anatolia • c. 270 – 343 CE',
      title: 'Saint Nicholas & Secret Generosity',
      body: 'Historical accounts of Bishop Nicholas of Myra (modern-day Demre, Turkey) celebrate his quiet acts of charity—most famously tossing purses of gold coins through a window at night to rescue three daughters from destitution. Centuries later, Dutch settlers carried his feast (Sinterklaas) to New Amsterdam, blending into the beloved figure of Santa Claus.',
      fact: 'Tradition Origin: Shoes and stockings placed near the hearth stem from stories of St. Nicholas’s coins landing inside drying stockings.'
    },
    medieval: {
      tag: 'Northern & Medieval Europe • 9th–16th C.',
      title: 'Norse Yule Logs & The Paradise Tree',
      body: 'In Viking-age Scandinavia, "Jól" (Yule) honored midwinter with feasts, evergreen evergreens, and a massive oak log burned for twelve nights. By the 1500s in Germany’s Alsace region, guild halls and Lutheran families adorned indoor fir trees with paper roses, apples, and wafers—creating the earliest documented Christmas trees.',
      fact: 'Historical Milestone: Riga (1510) and Tallinn (1441) both record medieval merchant guilds erecting decorated evergreens in winter town squares.'
    },
    victorian: {
      tag: 'Victorian Era • 1843 – 1882',
      title: 'The Victorian Aesthetic Revolution',
      body: 'In December 1843, Charles Dickens published "A Christmas Carol" and Sir Henry Cole commissioned the first commercial Christmas card. Five years later, an engraving of Queen Victoria and Prince Albert’s candlelit Windsor tree made decorated evergreens an instant cultural phenomenon, quickly joined by mouth-blown glass baubles from Lauscha, Germany.',
      fact: 'Innovation Note: In 1882, Thomas Edison’s associate Edward H. Johnson hand-wired 80 red, white, and blue electric bulbs onto a revolving tree in New York.'
    },
    modern: {
      tag: '20th Century – Today • Global Heritage',
      title: 'Crimson Iconography & Worldwide Traditions',
      body: 'In 1931, illustrator Haddon Sundblom painted Santa Claus in a rich crimson velvet coat trimmed with snow-white fur, sealing the red-and-white palette in global imagination. Across the world today, the season blends local artistry: Filipino bamboo parol stars, Mexican Las Posadas piñatas, Japanese winter illuminations, and Kerala’s glowing paper lanterns.',
      fact: 'Color Psychology: Crisp snow white amplifies crimson warmth and evergreen depth—creating instant high-contrast festive clarity.'
    },
    holly: {
      tag: 'Botanical Symbol • Holly & Ivy',
      title: 'Why Red & Green Define Christmas',
      body: 'Before modern dyes, winter holly (Ilex aquifolium) naturally paired glossy dark green leaves with vivid scarlet berries right in the dead of December. Medieval carols like "The Holly and the Ivy" celebrated this living contrast, inspiring centuries of red-and-green festive design.',
      fact: 'Palette Harmony: Complementary red (#B91C2E) and pine green (#1B5E45) create maximum seasonal vibrancy when framed by white space.'
    },
    bauble: {
      tag: 'Lauscha, Thuringia • 1847',
      title: 'Mouth-Blown Glass Baubles',
      body: 'Glassblower Hans Greiner couldn’t afford fresh apples and nuts to decorate his family tree, so he blew delicate hollow glass spheres coated inside with silver nitrate. Queen Victoria’s household ordered boxes of them, launching an enduring ornament craft.',
      fact: 'Craft Detail: Classic baubles reflect surrounding candlelight, multiplying warmth across dark evergreen needles.'
    },
    poinsettia: {
      tag: 'Mesoamerica • Flor de Nochebuena',
      title: 'The Poinsettia Star',
      body: 'Known as Cuētlatl by the Aztecs (who prized its scarlet leaves for royal textiles and medicine), the winter-blooming flower became Mexico’s "Flower of the Holy Night." In 1828, botanist Joel Roberts Poinsett introduced it internationally.',
      fact: 'Visual Form: Its six-pointed crimson bracts naturally echo the Star of Bethlehem silhouette.'
    },
    candycane: {
      tag: 'Cologne & Indiana • 1670 – 1900',
      title: 'The Peppermint Shepherd’s Hook',
      body: 'Legend holds that a Cologne Cathedral choirmaster bent pure white sugar sticks into shepherd crooks in 1670 to keep children quiet during long Nativity services. Red peppermint stripes and wintergreen twists were added around the turn of the 20th century.',
      fact: 'Graphic Motif: Diagonal crimson-on-white stripes remain one of winter’s most recognizable geometric patterns.'
    }
  };

  /* ------------------------------------------------------------------------
     2. Web Audio API Winter Celesta, Reverb & Sleigh-Bell Synthesizer
     ------------------------------------------------------------------------ */
  const SoundEngine = {
    ctx: null,
    masterGain: null,
    dryGain: null,
    wetGain: null,
    noiseBuffer: null,
    enabled: false,
    notes: [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51], // C5, E5, G5, B5, C6, E6
    step: 0,

    init() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        this.ctx = new AudioCtx();

        // Master compressor + warm stereo snow-globe reverb bus
        const compressor = this.ctx.createDynamicsCompressor();
        compressor.threshold.value = -16;
        compressor.ratio.value = 4;

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.9;

        this.dryGain = this.ctx.createGain();
        this.dryGain.gain.value = 0.78;

        this.wetGain = this.ctx.createGain();
        this.wetGain.gain.value = 0.36;

        const convolver = this.ctx.createConvolver();
        convolver.buffer = this.createReverbImpulse(1.9, 2.8);

        this.dryGain.connect(this.masterGain);
        this.wetGain.connect(convolver);
        convolver.connect(this.masterGain);
        this.masterGain.connect(compressor);
        compressor.connect(this.ctx.destination);

        this.noiseBuffer = this.createNoiseBuffer(0.35);
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    },

    createReverbImpulse(duration, decay) {
      const rate = this.ctx.sampleRate;
      const length = Math.floor(rate * duration);
      const impulse = this.ctx.createBuffer(2, length, rate);
      for (let ch = 0; ch < 2; ch++) {
        const data = impulse.getChannelData(ch);
        for (let i = 0; i < length; i++) {
          const env = Math.pow(1 - i / length, decay);
          data[i] = (Math.random() * 2 - 1) * env;
        }
      }
      return impulse;
    },

    createNoiseBuffer(duration) {
      const rate = this.ctx.sampleRate;
      const length = Math.floor(rate * duration);
      const buffer = this.ctx.createBuffer(1, length, rate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      return buffer;
    },

    triggerCelestaNote(freq, startTime, duration = 1.45, volume = 0.11) {
      if (!this.ctx || !this.dryGain) return;
      const partials = [
        { mult: 1, amp: 1.0, type: 'sine', decay: 1.0 },
        { mult: 2, amp: 0.35, type: 'sine', decay: 0.72 },
        { mult: 3, amp: 0.12, type: 'triangle', decay: 0.48 },
        { mult: 4.02, amp: 0.05, type: 'sine', decay: 0.32 }
      ];

      partials.forEach((p) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = p.type;
        osc.frequency.setValueAtTime(freq * p.mult, startTime);

        const peak = Math.max(0.0005, volume * p.amp);
        const tail = duration * p.decay;
        gain.gain.setValueAtTime(0.0001, startTime);
        gain.gain.exponentialRampToValueAtTime(peak, startTime + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, startTime + tail);

        osc.connect(gain);
        gain.connect(this.dryGain);
        gain.connect(this.wetGain);

        osc.start(startTime);
        osc.stop(startTime + tail + 0.04);
      });
    },

    triggerBrassBellShake(startTime, intensity = 1) {
      if (!this.ctx || !this.noiseBuffer || !this.dryGain) return;

      // Filtered metallic jingle shimmer burst
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const bandpass = this.ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.setValueAtTime(7200, startTime);
      bandpass.Q.value = 3.2;

      const noiseGain = this.ctx.createGain();
      noiseGain.gain.setValueAtTime(0.0001, startTime);
      noiseGain.gain.exponentialRampToValueAtTime(0.055 * intensity, startTime + 0.01);
      noiseGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.14);

      src.connect(bandpass);
      bandpass.connect(noiseGain);
      noiseGain.connect(this.dryGain);
      noiseGain.connect(this.wetGain);
      src.start(startTime);
      src.stop(startTime + 0.16);

      // Tiny inharmonic sleigh-bell jingles
      const jingleFreqs = [3320, 4480, 5890];
      jingleFreqs.forEach((jf, idx) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(jf + idx * 45, startTime + idx * 0.008);
        g.gain.setValueAtTime(0.0001, startTime + idx * 0.008);
        g.gain.exponentialRampToValueAtTime(0.018 * intensity, startTime + idx * 0.008 + 0.006);
        g.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.18);
        osc.connect(g);
        g.connect(this.dryGain);
        g.connect(this.wetGain);
        osc.start(startTime + idx * 0.008);
        osc.stop(startTime + 0.2);
      });
    },

    playChime(freqOverride) {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;

      const freq = freqOverride || this.notes[this.step % this.notes.length];
      this.step++;
      this.triggerCelestaNote(freq, this.ctx.currentTime, 1.45, 0.11);
    },

    playArpeggio() {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const chord = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51];
      chord.forEach((f, idx) => {
        this.triggerCelestaNote(f, now + idx * 0.075, 1.7, 0.095);
      });
      this.triggerBrassBellShake(now, 0.65);
    },

    playSleighBells(force = false) {
      if (!this.enabled && !force) return;
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime + 0.02;

      // Festive melody ("Jingle Bells" chorus phrase) with crisp sample-accurate timing
      const melody = [
        { f: 1318.51, t: 0.00, d: 0.45, bell: 1.0 }, // E6
        { f: 1318.51, t: 0.19, d: 0.45, bell: 0.7 }, // E6
        { f: 1318.51, t: 0.38, d: 0.75, bell: 1.0 }, // E6
        { f: 1318.51, t: 0.76, d: 0.45, bell: 0.9 }, // E6
        { f: 1318.51, t: 0.95, d: 0.45, bell: 0.7 }, // E6
        { f: 1318.51, t: 1.14, d: 0.75, bell: 1.0 }, // E6
        { f: 1318.51, t: 1.52, d: 0.45, bell: 0.9 }, // E6
        { f: 1567.98, t: 1.71, d: 0.45, bell: 0.85 }, // G6
        { f: 1046.50, t: 1.90, d: 0.60, bell: 1.0 }, // C6
        { f: 1174.66, t: 2.18, d: 0.45, bell: 0.75 }, // D6
        { f: 1318.51, t: 2.38, d: 1.35, bell: 1.1 }  // E6
      ];

      // Warm celesta harmony pad beneath the melody
      const chords = [
        { notes: [261.63, 329.63, 392.00], t: 0.00, d: 1.5 }, // C major
        { notes: [349.23, 440.00, 523.25], t: 1.52, d: 0.9 }, // F major
        { notes: [392.00, 493.88, 587.33], t: 1.90, d: 0.6 }, // G major
        { notes: [261.63, 329.63, 392.00, 523.25], t: 2.38, d: 1.8 } // C major sparkle
      ];

      chords.forEach((c) => {
        c.notes.forEach((nf) => {
          this.triggerCelestaNote(nf, now + c.t, c.d, 0.042);
        });
      });

      melody.forEach((m) => {
        this.triggerCelestaNote(m.f, now + m.t, m.d, 0.105);
        this.triggerBrassBellShake(now + m.t, m.bell);
      });

      // Sparkling finale cascade
      [1567.98, 1975.53, 2093.0, 2637.02].forEach((gf, idx) => {
        this.triggerCelestaNote(gf, now + 2.52 + idx * 0.065, 1.3, 0.05);
      });
    }
  };

  /* ------------------------------------------------------------------------
     3. Garland Fairy Lights Generator
     ------------------------------------------------------------------------ */
  const garlandContainer = document.getElementById('garlandLights');
  function buildGarlandLights() {
    if (!garlandContainer) return;
    const count = Math.min(34, Math.max(14, Math.floor(window.innerWidth / 46)));
    const colors = ['red', 'green', 'gold', 'white'];
    garlandContainer.innerHTML = '';

    for (let i = 0; i < count; i++) {
      const bulb = document.createElement('span');
      const color = colors[i % colors.length];
      bulb.className = `garland-bulb garland-bulb--${color}`;
      bulb.style.setProperty('--dur', `${(1.8 + (i % 5) * 0.45).toFixed(2)}s`);
      bulb.style.setProperty('--del', `${((i % 7) * 0.28).toFixed(2)}s`);
      garlandContainer.appendChild(bulb);
    }
  }
  buildGarlandLights();
  window.addEventListener('resize', buildGarlandLights);

  /* ------------------------------------------------------------------------
     4. Multi-Layer Snowfall Canvas
     ------------------------------------------------------------------------ */
  const snowCanvas = document.getElementById('snowCanvas');
  const snowCtx = snowCanvas ? snowCanvas.getContext('2d') : null;
  let snowMode = prefersReducedMotion ? 'off' : 'gentle';
  let snowflakes = [];
  let pointerXRatio = 0;

  function resizeCanvas(canvas) {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createSnowflake(randomY = false) {
    const layer = Math.random();
    return {
      x: Math.random() * window.innerWidth,
      y: randomY ? Math.random() * window.innerHeight : -12,
      r: 1.4 + layer * 3.2,
      speedY: 0.45 + layer * 1.35,
      swayAmp: 0.3 + layer * 0.9,
      swayPhase: Math.random() * Math.PI * 2,
      opacity: 0.35 + layer * 0.55
    };
  }

  function syncSnowPopulation() {
    const targetCount = snowMode === 'off' ? 0 : snowMode === 'blizzard' ? 145 : 65;
    while (snowflakes.length < targetCount) snowflakes.push(createSnowflake(true));
    if (snowflakes.length > targetCount) snowflakes.length = targetCount;
  }

  if (snowCanvas) {
    resizeCanvas(snowCanvas);
    syncSnowPopulation();
    window.addEventListener('resize', () => resizeCanvas(snowCanvas));
  }

  function renderSnow() {
    if (!snowCtx || !snowCanvas) return;
    snowCtx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);

    if (snowMode !== 'off') {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const isLightBg = currentTheme === 'frosted-gold';
      const speedMult = snowMode === 'blizzard' ? 1.85 : 1;

      for (let i = 0; i < snowflakes.length; i++) {
        const f = snowflakes[i];
        f.swayPhase += 0.015;
        f.y += f.speedY * speedMult;
        f.x += Math.sin(f.swayPhase) * f.swayAmp + pointerXRatio * 0.6;

        if (f.y > snowCanvas.height + 10) {
          f.y = -10;
          f.x = Math.random() * snowCanvas.width;
        }
        if (f.x > snowCanvas.width + 10) f.x = -10;
        if (f.x < -10) f.x = snowCanvas.width + 10;

        snowCtx.beginPath();
        snowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        // Pure luminous snow-white over red/pine backgrounds; frost-blue tint only on Frosted Gold light mode
        snowCtx.fillStyle = isLightBg
          ? `rgba(143, 175, 196, ${f.opacity * 0.52})`
          : `rgba(255, 255, 255, ${f.opacity})`;
        snowCtx.fill();

        if (isLightBg && f.r > 2.6) {
          snowCtx.beginPath();
          snowCtx.arc(f.x, f.y, f.r * 0.55, 0, Math.PI * 2);
          snowCtx.fillStyle = `rgba(255, 255, 255, ${f.opacity * 0.9})`;
          snowCtx.fill();
        }
      }
    }
    requestAnimationFrame(renderSnow);
  }
  requestAnimationFrame(renderSnow);

  /* ------------------------------------------------------------------------
     5. Cursor Festive Starlight Trail
     ------------------------------------------------------------------------ */
  const sparkleCanvas = document.getElementById('sparkleCanvas');
  const sparkleCtx = sparkleCanvas ? sparkleCanvas.getContext('2d') : null;
  let sparklesEnabled = !prefersReducedMotion;
  const sparkles = [];
  const sparklePalette = ['#FFFFFF', '#F4C96B', '#B8F0D4', '#FFE4A8'];

  if (sparkleCanvas) {
    resizeCanvas(sparkleCanvas);
    window.addEventListener('resize', () => resizeCanvas(sparkleCanvas));
  }

  let lastSparkleTime = 0;
  window.addEventListener('pointermove', (e) => {
    pointerXRatio = (e.clientX / window.innerWidth - 0.5) * 2;

    // Hero Wreath Parallax
    document.querySelectorAll('[data-parallax]').forEach((el) => {
      if (prefersReducedMotion) return;
      const strength = parseFloat(el.getAttribute('data-parallax')) || 15;
      const dx = (e.clientX / window.innerWidth - 0.5) * strength;
      const dy = (e.clientY / window.innerHeight - 0.5) * strength;
      el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });

    if (!sparklesEnabled || prefersReducedMotion) return;
    const now = performance.now();
    if (now - lastSparkleTime < 28) return;
    lastSparkleTime = now;

    sparkles.push({
      x: e.clientX,
      y: e.clientY,
      vx: (Math.random() - 0.5) * 1.4,
      vy: (Math.random() - 0.5) * 1.4 - 0.35,
      size: 3 + Math.random() * 4,
      life: 1,
      color: sparklePalette[Math.floor(Math.random() * sparklePalette.length)]
    });
  });

  function drawStar(ctx, x, y, r, color, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.translate(x, y);
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const angle = (i * Math.PI) / 2;
      ctx.lineTo(Math.cos(angle) * r, Math.sin(angle) * r);
      ctx.lineTo(Math.cos(angle + Math.PI / 4) * (r * 0.32), Math.sin(angle + Math.PI / 4) * (r * 0.32));
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function renderSparkles() {
    if (!sparkleCtx || !sparkleCanvas) return;
    sparkleCtx.clearRect(0, 0, sparkleCanvas.width, sparkleCanvas.height);

    for (let i = sparkles.length - 1; i >= 0; i--) {
      const s = sparkles[i];
      s.x += s.vx;
      s.y += s.vy;
      s.life -= 0.032;
      if (s.life <= 0) {
        sparkles.splice(i, 1);
      } else {
        drawStar(sparkleCtx, s.x, s.y, s.size * s.life, s.color, s.life);
      }
    }
    requestAnimationFrame(renderSparkles);
  }
  requestAnimationFrame(renderSparkles);

  /* ------------------------------------------------------------------------
     6. Scroll Progress Ribbon, Sticky Header & Timeline Spine
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('siteHeader');
  const scrollProgress = document.getElementById('scrollProgress');
  const timelineWrapper = document.querySelector('.timeline-wrapper');
  const timelineSpineProgress = document.getElementById('timelineSpineProgress');

  function handleScroll() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

    if (scrollProgress) scrollProgress.style.width = `${pct.toFixed(2)}%`;
    if (siteHeader) siteHeader.classList.toggle('is-scrolled', scrollY > 18);

    if (timelineWrapper && timelineSpineProgress) {
      const rect = timelineWrapper.getBoundingClientRect();
      const viewMid = window.innerHeight * 0.65;
      const progress = Math.min(1, Math.max(0, (viewMid - rect.top) / rect.height));
      timelineSpineProgress.style.height = `${(progress * 100).toFixed(1)}%`;
    }
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ------------------------------------------------------------------------
     7. Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal-up, .reveal-scale').forEach((el) => {
    revealObserver.observe(el);
  });

  /* ------------------------------------------------------------------------
     8. Live Christmas Day Countdown
     ------------------------------------------------------------------------ */
  const cdDays = document.getElementById('cdDays');
  const cdHours = document.getElementById('cdHours');
  const cdMins = document.getElementById('cdMins');
  const cdSecs = document.getElementById('cdSecs');
  const cdHeading = document.getElementById('countdownHeading');

  function updateCountdown() {
    const now = new Date();
    let targetYear = now.getFullYear();
    const isChristmasDay = now.getMonth() === 11 && now.getDate() === 25;

    if (isChristmasDay) {
      if (cdHeading) cdHeading.textContent = 'MERRY CHRISTMAS • CELEBRATE TODAY';
      if (cdDays) cdDays.textContent = '12';
      if (cdHours) cdHours.textContent = '25';
      if (cdMins) cdMins.textContent = '00';
      if (cdSecs) cdSecs.textContent = '00';
      return;
    }

    if (now.getMonth() === 11 && now.getDate() > 25) {
      targetYear += 1;
    }

    const xmas = new Date(targetYear, 11, 25, 0, 0, 0);
    const diff = Math.max(0, xmas.getTime() - now.getTime());

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    if (cdDays) cdDays.textContent = String(days).padStart(2, '0');
    if (cdHours) cdHours.textContent = String(hours).padStart(2, '0');
    if (cdMins) cdMins.textContent = String(mins).padStart(2, '0');
    if (cdSecs) {
      cdSecs.textContent = String(secs).padStart(2, '0');
      cdSecs.classList.remove('is-pop');
      void cdSecs.offsetWidth;
      cdSecs.classList.add('is-pop');
    }
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ------------------------------------------------------------------------
     9. Interactive Historical Era Filter Tabs
     ------------------------------------------------------------------------ */
  const eraTabs = document.querySelectorAll('.era-tab');
  const eraFilterables = document.querySelectorAll('[data-era-group]');

  eraTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const selected = tab.getAttribute('data-era');
      eraTabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');

      eraFilterables.forEach((item) => {
        const groups = (item.getAttribute('data-era-group') || '').split(' ');
        const match = selected === 'all' || groups.includes(selected);
        item.classList.toggle('is-filtered-out', !match);
        if (match) item.classList.add('is-revealed');
      });

      SoundEngine.playChime();
      handleScroll();
    });
  });

  /* ------------------------------------------------------------------------
     10. 3D Tilt Ornament Cards & Cultural Notes Modal
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      if (prefersReducedMotion) return;
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * 14;
      const rotateX = (0.5 - y) * 14;

      card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-6px)`;
      card.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
    });

    card.addEventListener('pointerleave', () => {
      card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });

    const openSymbol = () => openDetailModal(card.getAttribute('data-symbol'));
    card.addEventListener('click', openSymbol);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openSymbol();
      }
    });
  });

  const detailModal = document.getElementById('detailModal');
  const modalClose = document.getElementById('modalClose');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalFact = document.getElementById('modalFact');

  function openDetailModal(key) {
    const info = DETAIL_CONTENT[key];
    if (!info || !detailModal) return;
    modalTag.textContent = info.tag;
    modalTitle.textContent = info.title;
    modalBody.textContent = info.body;
    modalFact.textContent = info.fact;
    detailModal.classList.add('is-open');
    detailModal.setAttribute('aria-hidden', 'false');
    SoundEngine.playChime();
  }

  function closeDetailModal() {
    if (!detailModal) return;
    detailModal.classList.remove('is-open');
    detailModal.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('.open-era-detail').forEach((btn) => {
    btn.addEventListener('click', () => openDetailModal(btn.getAttribute('data-detail')));
  });

  if (modalClose) modalClose.addEventListener('click', closeDetailModal);
  if (detailModal) {
    detailModal.addEventListener('click', (e) => {
      if (e.target === detailModal) closeDetailModal();
    });
  }
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDetailModal();
  });

  /* ------------------------------------------------------------------------
     11. Design System Controls (Theme Switcher, Copy Swatches, Toggles)
     ------------------------------------------------------------------------ */
  const themes = [
    { id: 'classic', label: 'Crimson & Snow' },
    { id: 'pine-night', label: 'Pine Midnight' },
    { id: 'frosted-gold', label: 'Frosted Gold' }
  ];
  let currentThemeIndex = 0;

  const themeCycleBtn = document.getElementById('themeCycleBtn');
  const themeLabel = document.getElementById('themeLabel');
  const themeButtons = document.querySelectorAll('[data-set-theme]');

  function applyTheme(themeId) {
    document.documentElement.setAttribute('data-theme', themeId);
    const idx = themes.findIndex((t) => t.id === themeId);
    if (idx >= 0) currentThemeIndex = idx;
    if (themeLabel) themeLabel.textContent = themes[currentThemeIndex].label;

    themeButtons.forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-set-theme') === themeId);
    });
  }

  if (themeCycleBtn) {
    themeCycleBtn.addEventListener('click', () => {
      currentThemeIndex = (currentThemeIndex + 1) % themes.length;
      applyTheme(themes[currentThemeIndex].id);
      SoundEngine.playChime();
    });
  }

  themeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyTheme(btn.getAttribute('data-set-theme'));
      SoundEngine.playChime();
    });
  });

  // Snowfall Density Controls
  const snowButtons = document.querySelectorAll('[data-snow]');
  snowButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      snowMode = btn.getAttribute('data-snow');
      syncSnowPopulation();
      snowButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
    });
  });

  // Toggles
  const sparkleToggle = document.getElementById('sparkleToggle');
  if (sparkleToggle) {
    sparkleToggle.addEventListener('change', (e) => {
      sparklesEnabled = e.target.checked;
    });
  }

  const lightsToggle = document.getElementById('lightsToggle');
  if (lightsToggle && garlandContainer) {
    lightsToggle.addEventListener('change', (e) => {
      garlandContainer.classList.toggle('is-hidden', !e.target.checked);
    });
  }

  const soundToggle = document.getElementById('soundToggle');
  if (soundToggle) {
    soundToggle.addEventListener('click', () => {
      SoundEngine.enabled = !SoundEngine.enabled;
      soundToggle.setAttribute('aria-pressed', String(SoundEngine.enabled));
      showToast(SoundEngine.enabled ? 'Festive celesta chimes enabled' : 'Chimes muted');
      if (SoundEngine.enabled) SoundEngine.playArpeggio();
    });
  }

  // Copy Hex Swatches + Toast
  const toast = document.getElementById('toast');
  let toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2200);
  }

  document.querySelectorAll('[data-copy]').forEach((swatch) => {
    swatch.addEventListener('click', async () => {
      const hex = swatch.getAttribute('data-copy');
      try {
        if (navigator.clipboard) await navigator.clipboard.writeText(hex);
      } catch (_) {
        /* ignore clipboard restrictions */
      }
      showToast(`Copied ${hex} to clipboard`);
      SoundEngine.playChime(783.99);
    });
  });

  /* ------------------------------------------------------------------------
     12. Interactive Wish Sky Canvas
     ------------------------------------------------------------------------ */
  const wishCanvas = document.getElementById('wishCanvas');
  const wishCtx = wishCanvas ? wishCanvas.getContext('2d') : null;
  const wishForm = document.getElementById('wishForm');
  const wishInput = document.getElementById('wishInput');
  const wishCountEl = document.getElementById('wishCount');
  let wishCount = 12;

  const bgStars = Array.from({ length: 70 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.8 + Math.random() * 1.8,
    phase: Math.random() * Math.PI * 2
  }));

  const lanterns = Array.from({ length: 8 }, () => ({
    x: Math.random(),
    y: 0.25 + Math.random() * 0.7,
    vy: 0.0005 + Math.random() * 0.0007,
    size: 5 + Math.random() * 5,
    color: Math.random() > 0.45 ? '#D4A853' : '#DF3A4C',
    label: ''
  }));

  function resizeWishCanvas() {
    if (!wishCanvas) return;
    const rect = wishCanvas.parentElement.getBoundingClientRect();
    wishCanvas.width = rect.width;
    wishCanvas.height = rect.height;
  }

  if (wishCanvas) {
    resizeWishCanvas();
    window.addEventListener('resize', resizeWishCanvas);
  }

  function renderWishSky() {
    if (!wishCtx || !wishCanvas) return;
    const w = wishCanvas.width;
    const h = wishCanvas.height;
    wishCtx.clearRect(0, 0, w, h);

    // Twinkling background stars
    for (let i = 0; i < bgStars.length; i++) {
      const st = bgStars[i];
      st.phase += 0.025;
      const alpha = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(st.phase));
      wishCtx.beginPath();
      wishCtx.arc(st.x * w, st.y * h, st.r, 0, Math.PI * 2);
      wishCtx.fillStyle = `rgba(252, 251, 248, ${alpha.toFixed(2)})`;
      wishCtx.fill();
    }

    // Ascending Wish Stars & Lanterns
    for (let i = 0; i < lanterns.length; i++) {
      const l = lanterns[i];
      l.y -= l.vy;
      if (l.y < -0.1) {
        l.y = 1.08;
        l.x = 0.08 + Math.random() * 0.84;
        l.label = '';
      }
      const px = l.x * w + Math.sin(l.y * 12 + i) * 10;
      const py = l.y * h;

      // Glow halo
      const grad = wishCtx.createRadialGradient(px, py, 1, px, py, l.size * 3.6);
      grad.addColorStop(0, l.color);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      wishCtx.fillStyle = grad;
      wishCtx.beginPath();
      wishCtx.arc(px, py, l.size * 3.6, 0, Math.PI * 2);
      wishCtx.fill();

      drawStar(wishCtx, px, py, l.size, '#FFFDF7', 0.95);

      if (l.label) {
        wishCtx.font = '500 12px "Plus Jakarta Sans", sans-serif';
        wishCtx.fillStyle = 'rgba(255, 253, 247, 0.88)';
        wishCtx.textAlign = 'center';
        wishCtx.fillText(l.label, px, py + l.size + 16);
      }
    }

    requestAnimationFrame(renderWishSky);
  }
  requestAnimationFrame(renderWishSky);

  if (wishForm) {
    wishForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = (wishInput.value || '').trim();
      lanterns.push({
        x: 0.25 + Math.random() * 0.5,
        y: 0.96,
        vy: 0.0014 + Math.random() * 0.0006,
        size: 9,
        color: Math.random() > 0.5 ? '#DF3A4C' : '#D4A853',
        label: text || 'Peace & Joy'
      });
      if (lanterns.length > 26) lanterns.shift();
      wishCount += 1;
      if (wishCountEl) wishCountEl.textContent = String(wishCount);
      wishInput.value = '';
      showToast('Your winter wish star is ascending!');
      SoundEngine.playArpeggio();
    });
  }

  /* ------------------------------------------------------------------------
     13. Hanging Pendulum Baubles & Santa Claus Sky Flyby
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-bauble-note]').forEach((bauble) => {
    bauble.addEventListener('click', () => {
      const note = parseFloat(bauble.getAttribute('data-bauble-note')) || 659.25;
      const wasEnabled = SoundEngine.enabled;
      SoundEngine.enabled = true;
      SoundEngine.playChime(note);
      SoundEngine.enabled = wasEnabled;

      const rect = bauble.getBoundingClientRect();
      for (let i = 0; i < 10; i++) {
        sparkles.push({
          x: rect.left + rect.width / 2,
          y: rect.bottom - 10,
          vx: (Math.random() - 0.5) * 3.2,
          vy: (Math.random() - 0.5) * 3.2,
          size: 4 + Math.random() * 4,
          life: 1,
          color: sparklePalette[i % sparklePalette.length]
        });
      }
    });
  });

  const santaFlybyCarrier = document.getElementById('santaFlybyCarrier');
  const summonSantaBtn = document.getElementById('summonSantaBtn');
  const heroFlySantaBtn = document.getElementById('heroFlySantaBtn');
  let flyTrailInterval = null;

  function launchSantaFlyby(manual = false) {
    if (!santaFlybyCarrier || prefersReducedMotion) return;
    santaFlybyCarrier.classList.remove('is-flying');
    void santaFlybyCarrier.offsetWidth;
    santaFlybyCarrier.classList.add('is-flying');

    if (manual) {
      showToast('Ho Ho Ho! Santa & Rudolph are soaring across the sky!');
      SoundEngine.playSleighBells(true);
    }

    clearInterval(flyTrailInterval);
    flyTrailInterval = setInterval(() => {
      if (!santaFlybyCarrier.classList.contains('is-flying')) {
        clearInterval(flyTrailInterval);
        return;
      }
      const rect = santaFlybyCarrier.getBoundingClientRect();
      if (rect.right > 0 && rect.left < window.innerWidth) {
        for (let i = 0; i < 2; i++) {
          sparkles.push({
            x: rect.left + rect.width * 0.14 + (Math.random() - 0.5) * 18,
            y: rect.top + rect.height * 0.72 + (Math.random() - 0.5) * 14,
            vx: -1.4 - Math.random() * 1.4,
            vy: (Math.random() - 0.5) * 1.2,
            size: 4 + Math.random() * 4.5,
            life: 1,
            color: Math.random() > 0.35 ? '#F4C96B' : '#FFFFFF'
          });
        }
      }
    }, 55);
  }

  if (santaFlybyCarrier) {
    santaFlybyCarrier.addEventListener('animationend', () => {
      santaFlybyCarrier.classList.remove('is-flying');
      clearInterval(flyTrailInterval);
    });

    santaFlybyCarrier.addEventListener('click', () => {
      const rect = santaFlybyCarrier.getBoundingClientRect();
      for (let i = 0; i < 18; i++) {
        sparkles.push({
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
          vx: (Math.random() - 0.5) * 5.2,
          vy: (Math.random() - 0.5) * 5.2,
          size: 5 + Math.random() * 5,
          life: 1,
          color: sparklePalette[i % sparklePalette.length]
        });
      }
      SoundEngine.playSleighBells(true);
      showToast('Santa waved back! Wishing you Joy & Wonder!');
    });

    setTimeout(() => launchSantaFlyby(false), 1200);
    setInterval(() => launchSantaFlyby(false), 24000);
  }

  if (summonSantaBtn) summonSantaBtn.addEventListener('click', () => launchSantaFlyby(true));
  if (heroFlySantaBtn) heroFlySantaBtn.addEventListener('click', () => launchSantaFlyby(true));

  /* ------------------------------------------------------------------------
     14. Interactive Santa Sleigh Stage (Stardust, Parachute Gifts & Boost)
     ------------------------------------------------------------------------ */
  const sleighStage = document.getElementById('sleighStage');
  const sleighStageCanvas = document.getElementById('sleighStageCanvas');
  const sleighStageCtx = sleighStageCanvas ? sleighStageCanvas.getContext('2d') : null;
  const dropGiftsBtn = document.getElementById('dropGiftsBtn');
  const boostRudolphBtn = document.getElementById('boostRudolphBtn');
  const sleighBellsBtn = document.getElementById('sleighBellsBtn');
  const giftsDroppedCountEl = document.getElementById('giftsDroppedCount');

  let giftsDroppedTotal = 24;
  let rudolphBoosted = false;
  const stageStars = Array.from({ length: 58 }, () => ({
    x: Math.random(),
    y: Math.random() * 0.78,
    r: 0.9 + Math.random() * 1.9,
    phase: Math.random() * Math.PI * 2
  }));
  const stageDust = [];
  const fallingGifts = [];
  const giftSparks = [];

  function resizeSleighStage() {
    if (!sleighStageCanvas || !sleighStage) return;
    const rect = sleighStage.getBoundingClientRect();
    sleighStageCanvas.width = rect.width;
    sleighStageCanvas.height = rect.height;
  }

  if (sleighStageCanvas) {
    resizeSleighStage();
    window.addEventListener('resize', resizeSleighStage);
  }

  function spawnGiftDrop(startX) {
    if (!sleighStageCanvas) return;
    const w = sleighStageCanvas.width;
    const h = sleighStageCanvas.height;
    const colors = [
      { box: '#FFFFFF', ribbon: '#B91C2E' },
      { box: '#1B5E45', ribbon: '#F4C96B' },
      { box: '#F4C96B', ribbon: '#B91C2E' }
    ];
    const palette = colors[Math.floor(Math.random() * colors.length)];
    fallingGifts.push({
      x: startX !== undefined ? startX : w * (0.28 + Math.random() * 0.25),
      y: h * 0.42,
      vy: 1.2 + Math.random() * 0.7,
      swayPhase: Math.random() * Math.PI * 2,
      size: 16,
      box: palette.box,
      ribbon: palette.ribbon
    });
    giftsDroppedTotal += 1;
    if (giftsDroppedCountEl) giftsDroppedCountEl.textContent = String(giftsDroppedTotal);
  }

  function renderSleighStage() {
    if (!sleighStageCtx || !sleighStageCanvas) return;
    const w = sleighStageCanvas.width;
    const h = sleighStageCanvas.height;
    sleighStageCtx.clearRect(0, 0, w, h);

    // Twinkling stars
    for (let i = 0; i < stageStars.length; i++) {
      const st = stageStars[i];
      st.phase += 0.03;
      const alpha = 0.25 + 0.7 * (0.5 + 0.5 * Math.sin(st.phase));
      sleighStageCtx.beginPath();
      sleighStageCtx.arc(st.x * w, st.y * h, st.r, 0, Math.PI * 2);
      sleighStageCtx.fillStyle = `rgba(255, 251, 240, ${alpha.toFixed(2)})`;
      sleighStageCtx.fill();
    }

    // Continuous magic stardust behind the sleigh
    if (!prefersReducedMotion && Math.random() < (rudolphBoosted ? 0.9 : 0.45)) {
      stageDust.push({
        x: w * 0.32 + (Math.random() - 0.5) * 24,
        y: h * 0.46 + (Math.random() - 0.5) * 18,
        vx: -(rudolphBoosted ? 3.8 : 2.1) - Math.random() * 1.4,
        vy: (Math.random() - 0.5) * 0.9,
        size: 3 + Math.random() * 3.5,
        life: 1,
        color: Math.random() > 0.4 ? '#F4C96B' : '#FFFFFF'
      });
    }

    for (let i = stageDust.length - 1; i >= 0; i--) {
      const d = stageDust[i];
      d.x += d.vx;
      d.y += d.vy;
      d.life -= 0.025;
      if (d.life <= 0) {
        stageDust.splice(i, 1);
      } else {
        drawStar(sleighStageCtx, d.x, d.y, d.size * d.life, d.color, d.life);
      }
    }

    // Parachute Gift Drops
    for (let i = fallingGifts.length - 1; i >= 0; i--) {
      const g = fallingGifts[i];
      g.swayPhase += 0.06;
      g.y += g.vy;
      const gx = g.x + Math.sin(g.swayPhase) * 14;

      // Parachute canopy & strings
      sleighStageCtx.save();
      sleighStageCtx.strokeStyle = 'rgba(255,255,255,0.75)';
      sleighStageCtx.lineWidth = 1.2;
      sleighStageCtx.beginPath();
      sleighStageCtx.moveTo(gx - 12, g.y - 14);
      sleighStageCtx.lineTo(gx - 4, g.y);
      sleighStageCtx.moveTo(gx + 12, g.y - 14);
      sleighStageCtx.lineTo(gx + 4, g.y);
      sleighStageCtx.stroke();

      sleighStageCtx.fillStyle = '#FCFBF8';
      sleighStageCtx.beginPath();
      sleighStageCtx.arc(gx, g.y - 14, 13, Math.PI, 0);
      sleighStageCtx.closePath();
      sleighStageCtx.fill();

      // Gift box
      sleighStageCtx.fillStyle = g.box;
      sleighStageCtx.fillRect(gx - g.size / 2, g.y, g.size, g.size);
      sleighStageCtx.fillStyle = g.ribbon;
      sleighStageCtx.fillRect(gx - 2, g.y, 4, g.size);
      sleighStageCtx.fillRect(gx - g.size / 2, g.y + g.size / 2 - 2, g.size, 4);
      sleighStageCtx.restore();

      if (g.y > h - 68) {
        for (let k = 0; k < 12; k++) {
          giftSparks.push({
            x: gx,
            y: g.y,
            vx: (Math.random() - 0.5) * 4,
            vy: -Math.random() * 3.5,
            size: 4 + Math.random() * 4,
            life: 1,
            color: k % 2 === 0 ? '#F4C96B' : '#FFFFFF'
          });
        }
        fallingGifts.splice(i, 1);
      }
    }

    for (let i = giftSparks.length - 1; i >= 0; i--) {
      const sp = giftSparks[i];
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.vy += 0.08;
      sp.life -= 0.03;
      if (sp.life <= 0) {
        giftSparks.splice(i, 1);
      } else {
        drawStar(sleighStageCtx, sp.x, sp.y, sp.size * sp.life, sp.color, sp.life);
      }
    }

    requestAnimationFrame(renderSleighStage);
  }
  requestAnimationFrame(renderSleighStage);

  if (dropGiftsBtn) {
    dropGiftsBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      for (let i = 0; i < 3; i++) {
        setTimeout(() => spawnGiftDrop(), i * 160);
      }
      SoundEngine.playChime(783.99);
      showToast('Gifts parachuting to the rooftops!');
    });
  }

  if (sleighStage) {
    sleighStage.addEventListener('click', (e) => {
      if (e.target.closest('.sleigh-controls')) return;
      const rect = sleighStage.getBoundingClientRect();
      spawnGiftDrop(e.clientX - rect.left);
      SoundEngine.playChime(659.25);
    });
  }

  if (boostRudolphBtn && sleighStage) {
    boostRudolphBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      rudolphBoosted = !rudolphBoosted;
      sleighStage.classList.toggle('is-boosted', rudolphBoosted);
      boostRudolphBtn.setAttribute('aria-pressed', String(rudolphBoosted));
      showToast(rudolphBoosted ? 'Rudolph’s Crimson Beacon at full power!' : 'Cruising at normal sleigh speed');
      SoundEngine.playChime(rudolphBoosted ? 1046.5 : 523.25);
    });
  }

  if (sleighBellsBtn) {
    sleighBellsBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      SoundEngine.playSleighBells(true);
      showToast('Jingle bells ringing!');
    });
  }
})();
