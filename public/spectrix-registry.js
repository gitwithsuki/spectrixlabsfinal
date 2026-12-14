/* SPECTRIX level registry — single source of truth for all 14 labs.
   Loaded as a plain script (window.SPECTRIX_LEVELS) before the app bundle.
   Completion state is stored in localStorage under "spectrix-completed"
   (JSON object of level ids -> true), written by spectrix-shell.js. */
(function () {
  'use strict';

  function entry(id, track, level, title, summary, path, prev, next) {
    return { id: id, track: track, level: level, title: title, summary: summary, path: path, prev: prev, next: next };
  }

  var ANALOG = 'analog';
  var DIGITAL = 'digital';

  var LEVELS = [
    entry('analog-1a', ANALOG, '1A',
      'Series and Parallel Lab',
      'Resistor and LED networks',
      '/analog/Analog_1A.html',
      null, '/analog/Analog_1B.html'),
    entry('analog-1b', ANALOG, '1B',
      'Wheatstone Bridge Lab',
      'Bridge balance and measurement',
      '/analog/Analog_1B.html',
      '/analog/Analog_1A.html', '/analog/Analog_1C.html'),
    entry('analog-1c', ANALOG, '1C',
      'Diode Wave-Shaping & Voltage Multiplier Lab',
      'Clippers, clampers, multipliers',
      '/analog/Analog_1C.html',
      '/analog/Analog_1B.html', '/analog/Analog_1D.html'),
    entry('analog-1d', ANALOG, '1D',
      'Power Supply Lab: Transformer to Regulated DC',
      'From transformer to regulated DC',
      '/analog/Analog_1D.html',
      '/analog/Analog_1C.html', '/analog/Analog_2A.html'),
    entry('analog-2a', ANALOG, '2A',
      'Passive Filter Lab',
      'RC, RL, RLC filters and Bode plots',
      '/analog/Analog_2A.html',
      '/analog/Analog_1D.html', '/analog/Analog_2B.html'),
    entry('analog-2b', ANALOG, '2B',
      'Modified BJT Amplifier Lab',
      'BC547 amplifier, amplifier classes, feedback',
      '/analog/Analog_2B.html',
      '/analog/Analog_2A.html', '/analog/Analog_2C.html'),
    entry('analog-2c', ANALOG, '2C',
      'BJT Switching Circuits Lab',
      'Cutoff/saturation, LED and 12 V load drivers',
      '/analog/Analog_2C.html',
      '/analog/Analog_2B.html', null),

    entry('digital-1a', DIGITAL, '1A',
      'Basic Logic Gates',
      'AND, OR, NOT and their truth tables',
      '/digital/Digital_1A.html',
      null, '/digital/Digital_1B.html'),
    entry('digital-1b', DIGITAL, '1B',
      'NPN & PNP Transistor Gates',
      'Transistor-level gate implementations',
      '/digital/Digital_1B.html',
      '/digital/Digital_1A.html', '/digital/Digital_1C.html'),
    entry('digital-1c', DIGITAL, '1C',
      'Boolean Algebra & K-Maps',
      'Simplification techniques and Karnaugh maps',
      '/digital/Digital_1C.html',
      '/digital/Digital_1B.html', '/digital/Digital_1D.html'),
    entry('digital-1d', DIGITAL, '1D',
      'Universal Gates & 4-Variable K-Maps',
      'NAND/NOR universality, 4-variable mapping',
      '/digital/Digital_1D.html',
      '/digital/Digital_1C.html', '/digital/Digital_2A.html'),
    entry('digital-2a', DIGITAL, '2A',
      'Adders, Subtractors and Parity',
      'Half/full adders, subtraction, parity',
      '/digital/Digital_2A.html',
      '/digital/Digital_1D.html', '/digital/Digital_2B.html'),
    entry('digital-2b', DIGITAL, '2B',
      'Arithmetic Circuits on a Breadboard',
      '4-bit inc/dec, comparator, multiplier, look-ahead adder',
      '/digital/Digital_2B.html',
      '/digital/Digital_2A.html', '/digital/Digital_2C.html'),
    entry('digital-2c', DIGITAL, '2C',
      'Adders and BCD on a Breadboard',
      'BCD arithmetic on a real breadboard',
      '/digital/Digital_2C.html',
      '/digital/Digital_2B.html', null)
  ];

  window.SPECTRIX_LEVELS = LEVELS;

  /** Helper: all levels for one track, in order. */
  window.SPECTRIX_TRACK = function (track) {
    return LEVELS.filter(function (l) { return l.track === track; });
  };

  /** Helper: ids marked complete in localStorage. */
  window.SPECTRIX_COMPLETED = function () {
    try {
      var raw = localStorage.getItem('spectrix-completed');
      var parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (e) {
      return {};
    }
  };
})();
