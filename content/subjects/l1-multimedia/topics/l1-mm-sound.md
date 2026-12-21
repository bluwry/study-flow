---
id: l1-mm-sound
title: Sound, digitization and audio formats
lang: en
minutes: 30
tags: [multimedia, l1, sound, audio, compression]
prereqs: [l1-mm-intro]
---

## Learn

### What sound is

Sound is a wave caused by the mechanical vibration of a medium, fluid or solid. It travels through the elasticity of the medium as **longitudinal** waves. Our ears feel it as moving air. Without a **sound source** (an instrument, a voice, a speaker, wind or thunder) nothing vibrates, so there is no sound.

### The four characteristics

| Characteristic | What it tells | Unit or fact |
| --- | --- | --- |
| Frequency | high or low pitch | Hertz (Hz), vibrations per second |
| Timbre | piano or violin at the same note | made of harmonics |
| Intensity | loud or soft | decibels (dB), linked to amplitude |
| Speed | depends on the medium | air about 343 m/s, water about 1500 m/s |

- Human hearing goes from **20 Hz to 20 kHz**. Below is infrasound, above is ultrasound.
- A complex sound is a sum of sine waves. The **fundamental** is the main note; the other harmonics give the timbre.
- The course says: the denser the medium, the faster sound travels. That holds for its examples (air, then water, then solids). In physics the stiffness of the medium matters most, so keep the rule for these examples only.

### Digitizing sound

A computer needs numbers. An analog-to-digital converter (CAN, *convertisseur analogique-numérique*) does it in three steps:

1. **Sampling** (échantillonnage): measure the signal at regular intervals. The sampling rate Fe sets the quality: higher Fe, better sound.
2. **Quantization** (quantification): give each sample a binary code on n bits, so 2ⁿ possible levels between −Vm and +Vm. The quantization step sets the precision.
3. **Coding** (codage): link the signal to its binary form. **PCM** codes each sample's real value; **delta** coding stores the differences between samples; there are also predictive and adaptive codings.

<figure class="fig">
<svg viewBox="0 0 340 206" role="img" aria-label="A sine wave sampled every Ts, each sample rounded to one of 8 levels coded on 3 bits">
<path class="f-conn f-dash" d="M40,30 H328"/>
<text class="f-xs f-e" x="34" y="34">111</text>
<path class="f-conn f-dash" d="M40,50 H328"/>
<text class="f-xs f-e" x="34" y="54">110</text>
<path class="f-conn f-dash" d="M40,70 H328"/>
<text class="f-xs f-e" x="34" y="74">101</text>
<path class="f-conn f-dash" d="M40,90 H328"/>
<text class="f-xs f-e" x="34" y="94">100</text>
<path class="f-conn f-dash" d="M40,110 H328"/>
<text class="f-xs f-e" x="34" y="114">011</text>
<path class="f-conn f-dash" d="M40,130 H328"/>
<text class="f-xs f-e" x="34" y="134">010</text>
<path class="f-conn f-dash" d="M40,150 H328"/>
<text class="f-xs f-e" x="34" y="154">001</text>
<path class="f-conn f-dash" d="M40,170 H328"/>
<text class="f-xs f-e" x="34" y="174">000</text>
<path class="f-rule" d="M40,20 V180 M40,100 H330"/>
<path class="f-line" d="M40,100.0 L42,96.5 L44,93.1 L46,89.7 L48,86.3 L50,82.9 L52,79.6 L54,76.3 L56,73.2 L58,70.0 L60,67.0 L62,64.1 L64,61.2 L66,58.5 L68,55.8 L70,53.3 L72,51.0 L74,48.7 L76,46.6 L78,44.6 L80,42.8 L82,41.2 L84,39.7 L86,38.4 L88,37.2 L90,36.2 L92,35.4 L94,34.8 L96,34.4 L98,34.1 L100,34.0 L102,34.1 L104,34.4 L106,34.8 L108,35.4 L110,36.2 L112,37.2 L114,38.4 L116,39.7 L118,41.2 L120,42.8 L122,44.6 L124,46.6 L126,48.7 L128,51.0 L130,53.3 L132,55.8 L134,58.5 L136,61.2 L138,64.1 L140,67.0 L142,70.0 L144,73.2 L146,76.3 L148,79.6 L150,82.9 L152,86.3 L154,89.7 L156,93.1 L158,96.5 L160,100.0 L162,103.5 L164,106.9 L166,110.3 L168,113.7 L170,117.1 L172,120.4 L174,123.7 L176,126.8 L178,130.0 L180,133.0 L182,135.9 L184,138.8 L186,141.5 L188,144.2 L190,146.7 L192,149.0 L194,151.3 L196,153.4 L198,155.4 L200,157.2 L202,158.8 L204,160.3 L206,161.6 L208,162.8 L210,163.8 L212,164.6 L214,165.2 L216,165.6 L218,165.9 L220,166.0 L222,165.9 L224,165.6 L226,165.2 L228,164.6 L230,163.8 L232,162.8 L234,161.6 L236,160.3 L238,158.8 L240,157.2 L242,155.4 L244,153.4 L246,151.3 L248,149.0 L250,146.7 L252,144.2 L254,141.5 L256,138.8 L258,135.9 L260,133.0 L262,130.0 L264,126.8 L266,123.7 L268,120.4 L270,117.1 L272,113.7 L274,110.3 L276,106.9 L278,103.5 L280,100.0 L282,96.5 L284,93.1 L286,89.7 L288,86.3 L290,82.9 L292,79.6 L294,76.3 L296,73.2 L298,70.0 L300,67.0 L302,64.1 L304,61.2 L306,58.5 L308,55.8 L310,53.3 L312,51.0 L314,48.7 L316,46.6 L318,44.6 L320,42.8"/>
<path class="f-tree" d="M40,100 V90"/>
<circle class="f-a" cx="40" cy="90" r="4.5"/>
<path class="f-tree" d="M60,100 V70"/>
<circle class="f-a" cx="60" cy="70" r="4.5"/>
<path class="f-tree" d="M80,100 V50"/>
<circle class="f-a" cx="80" cy="50" r="4.5"/>
<path class="f-tree" d="M100,100 V30"/>
<circle class="f-a" cx="100" cy="30" r="4.5"/>
<path class="f-tree" d="M120,100 V50"/>
<circle class="f-a" cx="120" cy="50" r="4.5"/>
<path class="f-tree" d="M140,100 V70"/>
<circle class="f-a" cx="140" cy="70" r="4.5"/>
<path class="f-tree" d="M160,100 V90"/>
<circle class="f-a" cx="160" cy="90" r="4.5"/>
<path class="f-tree" d="M180,100 V130"/>
<circle class="f-a" cx="180" cy="130" r="4.5"/>
<path class="f-tree" d="M200,100 V150"/>
<circle class="f-a" cx="200" cy="150" r="4.5"/>
<path class="f-tree" d="M220,100 V170"/>
<circle class="f-a" cx="220" cy="170" r="4.5"/>
<path class="f-tree" d="M240,100 V150"/>
<circle class="f-a" cx="240" cy="150" r="4.5"/>
<path class="f-tree" d="M260,100 V130"/>
<circle class="f-a" cx="260" cy="130" r="4.5"/>
<path class="f-tree" d="M280,100 V110"/>
<circle class="f-a" cx="280" cy="110" r="4.5"/>
<path class="f-tree" d="M300,100 V70"/>
<circle class="f-a" cx="300" cy="70" r="4.5"/>
<path class="f-tree" d="M320,100 V50"/>
<circle class="f-a" cx="320" cy="50" r="4.5"/>
<path class="f-rule" d="M60,190 H80 M60,185 V195 M80,185 V195"/>
<text class="f-xs" x="70" y="206">Ts</text>
<text class="f-xs f-e" x="330" y="196">time →</text>
</svg>
</figure>
<p class="caption">Sampling keeps one value every Ts (the stems). Quantization rounds each value to the nearest level: with n = 3 bits there are 2³ = 8 levels, so each dot is stored as a 3-bit code. More bits give finer levels.</p>

### Shannon's theorem

To lose no information, sample at least twice the highest frequency: **Fe ≥ 2 × Fmax**. Music on a CD reaches Fmax = 20 kHz, so Fe = 44,1 kHz is enough. Voice on the phone reaches 3700 Hz, so the minimum is 7400 Hz, and phones use 8 kHz.

Usual rates: CD 44,1 kHz, DVD 48 kHz, phone 8 kHz, digital radio 22,5 kHz.

Careful: the slide writes "Fe ≥ Fmax". The CD example (20 kHz → 44,1 kHz) only works with the factor 2.

### File size and bit rate

- Size in bits = **Fe × N × D × V**: rate, bits per sample, duration in seconds, number of channels (mono 1, stereo 2).
- Bit rate in bits per second = **Fe × N × V**.

A CD is 44 100 samples per second, 16 bits, stereo: 44 100 × 16 × 2 = 1 411 200 bit/s. One minute is about 10 Mo.

Multichannel sound is written X.Y: X main speakers, Y low-frequency channels (subwoofer). 1.0 is mono, 2.0 stereo.

### Compression

Compression makes a shorter file that sounds almost the same. It saves storage and bandwidth and speeds up transfers.

**Compression rate = compressed size / original size × 100.** 25 out of 100 gives 25%. With this definition, a high rate means a lightly compressed file close to the original, and a low rate means a small file with lower quality.

| Lossless | Lossy |
| --- | --- |
| The file after decompression is identical | The file differs a little, but sounds similar |
| Text, executables, data | Images, sound, video |
| RLE, LZW, FLAC, ALAC | MP3, AAC, ATRAC, PASC, Dolby AC-3 |

**RLE** replaces a run by (count, character): AAAAAAAAZZZEEEE becomes 8A3Z4E. The slide writes 7A3Z4E, but the run has eight A, so the count is 8.

### How MP3 works

1. Cut the file into small chunks of equal length.
2. Analyse each chunk's spectrum (Fourier transform).
3. Remove the sounds we cannot hear, using a psychoacoustic model.
4. Code what is left with Huffman (lossless, like ZIP).

128 kbit/s was the classic rate; 192 to 320 kbit/s gives good quality. **VBR** (variable bit rate) spends fewer bits on simple parts, such as silence at 64 kbit/s.

### Formats

| Format | Compression | Note |
| --- | --- | --- |
| CDA (.cda) | none | CD quality, large |
| WAV (.wav) | none (PCM) | Microsoft and IBM, limited to 2 Go |
| AIFF (.aif) | none | the Mac equivalent of WAV |
| MP3 (.mp3) | lossy | fast, very compatible |
| WMA (.wma) | lossy | Windows Media, DRM |
| OGG (.ogg) | lossy (Vorbis) | open source |
| FLAC (.flac) | lossless | free, keeps the original quality |

## Learn (beginner)

### Taking photos of a wave

Sampling is like taking photos of a moving wave many times per second. Take too few and you miss the fast wiggles. Shannon says: take at least two photos per wiggle of the fastest sound.

### Ruler with marks

Quantization is like measuring each photo with a ruler. A ruler with more marks (more bits) gives a more precise value.

### Check yourself

What is the bit rate of a mono sound at 8 kHz, 8 bits?

<details><summary>Answer</summary>

8000 × 8 × 1 = 64 000 bit/s, so 64 kbit/s.

</details>

### Common mistakes

- Forgetting the number of channels V in the size formula.
- Mixing bits and bytes: divide by 8 to get bytes.
- Thinking a high compression rate means a small file. With the course's definition it is the opposite.

### In one sentence

Sound is a wave described by frequency, timbre, intensity and speed, digitized by sampling, quantization and coding, then often compressed with or without loss.

## Key points

- Hearing: 20 Hz to 20 kHz; infrasound below, ultrasound above.
- Digitization: sampling, quantization, coding.
- Shannon: Fe ≥ 2 Fmax (CD 44,1 kHz, phone 8 kHz).
- Size = Fe × N × D × V bits; rate = Fe × N × V bit/s.
- Lossless: RLE, LZW, FLAC, ALAC. Lossy: MP3, AAC, WMA, OGG.
- MP3: chunks, Fourier, remove inaudible sounds, Huffman.

## Cards

Q: What are the four characteristics of a sound?
A: Frequency, timbre, intensity and speed.

Q: What is the range of human hearing?
A: 20 Hz to 20 kHz. Below is infrasound, above is ultrasound.

Q: What lets you tell a piano from a violin playing the same note?
A: The timbre, given by the harmonics.

Q: What are the three steps of digitizing sound?
A: Sampling, quantization and coding.

Q: State Shannon's theorem.
A: Sample at least twice the highest frequency: Fe ≥ 2 × Fmax.

Q: Formula for the size of a sound file?
A: Fe × N × D × V bits (rate, bits per sample, seconds, channels).

Q: Bit rate of a CD?
A: 44 100 × 16 × 2 = 1 411 200 bit/s.

Q: How is the compression rate computed in the course?
A: Compressed size / original size × 100.

Q: RLE of AAAAAAAAZZZEEEE?
A: 8A3Z4E.

Q: Name two lossless audio formats.
A: FLAC and ALAC.

Q: What does VBR do in MP3?
A: It changes the bit rate with the complexity of the sound, for example fewer bits for silence.

## Quiz

### Which unit measures intensity?
- [ ] Hertz
- [x] Decibel
- [ ] Bit
> Frequency is in Hz, intensity in dB.

### A voice goes up to 3700 Hz. What is the minimum sampling rate?
- [ ] 3700 Hz
- [x] 7400 Hz
- [ ] 44 100 Hz
> Twice the highest frequency. Phones use 8 kHz.

### Which format is lossless?
- [ ] MP3
- [ ] WMA
- [x] FLAC
> FLAC keeps the original quality.

### What does PCM code?
- [x] Each sample at its real value
- [ ] The difference between samples
- [ ] Only the silences
> Delta coding stores differences.

## Practice

1. Size of 3 minutes of stereo sound at 44,1 kHz, 16 bits, in Mo.
   <details><summary>Solution</summary>

   44 100 × 16 × 180 × 2 = 254 016 000 bits = 31 752 000 octets, about 30,3 Mo (1 Mo = 1024 × 1024 octets).

   </details>

2. A 40 Mo file becomes 4 Mo in MP3. Compute the compression rate.
   <details><summary>Solution</summary>

   4 / 40 × 100 = 10%.

   </details>

3. Write the RLE code of WWWWBBBWW.
   <details><summary>Solution</summary>

   4W3B2W.

   </details>
