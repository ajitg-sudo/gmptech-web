/* Optional ambient soundtrack – original, generated live with the Web Audio API (no third-party audio, so no licensing).
   Never autoplays: audio starts only after a visitor clicks the music control. */
(function (G) {
  var ctx, master, running = false, timers = [], vol = 0.45, nodes = [], chordIdx = 0;
  try { var sv = parseFloat(localStorage.getItem('gmp-vol')); if (!isNaN(sv)) vol = sv; } catch (e) {}

  var CHORDS = [[110, 164.81, 261.63, 329.63, 392.0], [87.31, 130.81, 220.0, 261.63, 349.23], [98.0, 146.83, 246.94, 293.66, 392.0], [110, 164.81, 220.0, 329.63, 440.0]];
  var BELLS = [523.25, 587.33, 659.25, 783.99, 880.0, 987.77];

  function build() {
    var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0;
    var comp = ctx.createDynamicsCompressor(); master.connect(comp); comp.connect(ctx.destination);
    // simple feedback-delay "room"
    var d = ctx.createDelay(1); d.delayTime.value = 0.43; var fb = ctx.createGain(); fb.gain.value = 0.45;
    var lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1800;
    d.connect(lp); lp.connect(fb); fb.connect(d); var wet = ctx.createGain(); wet.gain.value = 0.5; lp.connect(wet); wet.connect(master);
    G.music._send = ctx.createGain(); G.music._send.connect(d); G.music._send.connect(master);
    // "air handling" noise bed
    var len = ctx.sampleRate * 3, buf = ctx.createBuffer(1, len, ctx.sampleRate), data = buf.getChannelData(0), b0 = 0, b1 = 0, b2 = 0;
    for (var i = 0; i < len; i++) { var w = Math.random() * 2 - 1; b0 = 0.99765 * b0 + w * 0.099; b1 = 0.963 * b1 + w * 0.2965; b2 = 0.57 * b2 + w * 1.0526; data[i] = (b0 + b1 + b2 + w * 0.1848) * 0.12; }
    var src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
    var bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 900; bp.Q.value = 0.6;
    var ng = ctx.createGain(); ng.gain.value = 0.06; src.connect(bp); bp.connect(ng); ng.connect(master); src.start();
    var lfo = ctx.createOscillator(); lfo.frequency.value = 0.07; var lg = ctx.createGain(); lg.gain.value = 500; lfo.connect(lg); lg.connect(bp.frequency); lfo.start();
    nodes.push(src, lfo);
    return true;
  }

  function pad() {
    var chord = CHORDS[chordIdx++ % CHORDS.length], t = ctx.currentTime, dur = 14;
    chord.forEach(function (f, n) {
      [-5, 5].forEach(function (det) {
        var o = ctx.createOscillator(); o.type = n < 2 ? 'sawtooth' : 'triangle'; o.frequency.value = f; o.detune.value = det;
        var fl = ctx.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = 500 + n * 120; fl.Q.value = 0.4;
        var g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(n < 2 ? 0.035 : 0.022, t + 5); g.gain.linearRampToValueAtTime(0, t + dur);
        o.connect(fl); fl.connect(g); g.connect(master); g.connect(G.music._send); o.start(t); o.stop(t + dur + 0.1);
      });
    });
    timers.push(setTimeout(pad, 9000));
  }
  function bell() {
    var f = BELLS[Math.floor(Math.random() * BELLS.length)], t = ctx.currentTime;
    var o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f; var g = ctx.createGain();
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.05, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 4.5);
    o.connect(g); g.connect(G.music._send); o.start(t); o.stop(t + 4.6);
    timers.push(setTimeout(bell, 2500 + Math.random() * 5000));
  }

  function ui() {
    var els = document.querySelectorAll('[data-music]');
    for (var i = 0; i < els.length; i++) {
      els[i].classList.toggle('on', running); els[i].setAttribute('aria-pressed', String(running));
      var lab = els[i].querySelector('.m-state'); if (lab) lab.textContent = running ? 'Sound on' : 'Sound off';
    }
    document.documentElement.classList.toggle('music-on', running);
    var live = document.getElementById('live'); if (live) live.textContent = running ? 'Background music on' : 'Background music off';
  }

  G.music = {
    _send: null,
    toggle: function () { running ? G.music.pause() : G.music.play(); },
    play: function () {
      if (!ctx && !build()) { var l = document.getElementById('live'); if (l) l.textContent = 'Audio is not supported in this browser'; return; }
      if (ctx.state === 'suspended') ctx.resume();
      if (!running) { running = true; pad(); timers.push(setTimeout(bell, 1800)); }
      master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(vol, ctx.currentTime, 1.2); ui();
    },
    pause: function () {
      if (!ctx) return; running = false; timers.forEach(clearTimeout); timers = [];
      master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(0, ctx.currentTime, 0.3);
      setTimeout(function () { if (!running && ctx) ctx.suspend(); }, 1200); ui();
    },
    volume: function (v) { vol = Math.max(0, Math.min(1, v)); try { localStorage.setItem('gmp-vol', String(vol)); } catch (e) {} if (ctx && running) master.gain.setTargetAtTime(vol, ctx.currentTime, 0.1); },
    getVolume: function () { return vol; },
    isOn: function () { return running; }
  };
})(window.GMP);
