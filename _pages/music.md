---
layout: page
permalink: /music/
title: 🎹
title2: Music 🎹 🎧🎤
description: 
nav: true
---

I have a strong passion for music, especially classical piano playing, as well as rapping and singing.
Recently, I have been focused on playing Chopin's compositions and attending the [piano academy](https://map.naver.com/p/entry/place/1999753961?c=15.00,0,0,0,dh) for practice.
Furthermore, I served as the keyboard session player for a band called Check Shirts.
We sincerely appreciate the [band academy](https://map.naver.com/p/entry/place/15690794?c=19.24,0,0,0,dh) for providing us with a space to practice and perform.

<style>
  .music-grid {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 1rem;
    margin-top: 2rem;
  }
  .music-grid > div {
    flex: 0 0 45%;
    max-width: 45%;
  }

  /* ★ 여기서 height 덮어쓰기 + 비율 고정 ★ */
  .music-grid iframe {
    width: 100% !important;
    height: auto !important;
    aspect-ratio: 16/9;
  }

  /* 모바일에서는 한 줄에 하나 */
  @media (max-width: 800px) {
    .music-grid > div {
      flex: 0 0 100%;
      max-width: 100%;
    }
  }
</style>

<div class="music-grid">
  <div aria-label="Flower Dance into the Night">
    {% include music.html id="LtMcTlW9tj8" %}
  </div>
  <div aria-label="Chopin – Nocturne No. 13 in C Minor Op. 48 No. 1">
    {% include music.html id="0C4hiRfdoIk" %}
  </div>
  <div aria-label="Yuhki Kuramoto - Lake Louise">
    {% include music.html id="9K7OUfH8rfA" %}
  </div>
  <div aria-label="Chopin – Etude Op. 25 No. 1 in A♭ Major">
    {% include music.html id="R0YcFDC4TKY" %}
  </div>
  <div aria-label="Chopin – Nocturne No. 20 in C♯ Minor, Op. Posth.">
    {% include music.html id="_to0-qMolCg" %}
  </div>
  <div aria-label="Nerd Connection – If I Have You Only (Covered by Check Shirts)">
    {% include music.html id="JSC378o0TMM" %}
  </div>
  <div aria-label="Kyuhyun – Flying, Deep in the Night (Covered by Check Shirts)">
    {% include music.html id="UgRHygZeHKM" %}
  </div>
  <div aria-label="Nerd Connection – Back in Time (Covered by Check Shirts)">
    {% include music.html id="kLXU73_YnQY" %}
  </div>
  <div aria-label="Chopin – Nocturne Op. 9 No. 2">
    {% include music.html id="AgPy94ZjZpo" %}
  </div>
  <div aria-label="Chopin – Etude in C Major, Op. 10 No. 1">
    {% include music.html id="C8OWFz_xqxA" %}
  </div>
  <div aria-label="Debussy – Arabesque No. 1">
    {% include music.html id="-rDOW06sjN0" %}
  </div>
</div>

<!--
<div style="text-align: center;">
    <div style="display: inline-block;">
        <h6><strong>1. Chopin - Etude Op. 25 No. 1 in A flat Major</strong></h6>
        {% include music.html id="R0YcFDC4TKY" %}
    </div>
    <br><br>
    <div style="display: inline-block;">
        <h6><strong>2. Nerd Connection - If I Have You Only (Covered by Check Shirts)</strong></h6>
        {% include music.html id="JSC378o0TMM" %}
    </div>
    <br><br>
    <div style="display: inline-block;">
        <h6><strong>3. Kyuhyun - Flying, Deep in the Night (Covered by Check Shirts)</strong></h6>
        {% include music.html id="UgRHygZeHKM" %}
    </div>
    <br><br>
    <div style="display: inline-block;">
        <h6><strong>4. Nerd Connection - Back in Time (Covered by Check Shirts)</strong></h6>
        {% include music.html id="kLXU73_YnQY" %}
    </div>
    <br><br>
    <div style="display: inline-block;">
        <h6><strong>5. Chopin - Nocturne No. 20 in C Sharp Minor Op. Posth</strong></h6>
        {% include music.html id="_to0-qMolCg" %}
    </div>
    <br><br>
    <div style="display: inline-block;">
        <h6><strong>6. Chopin - Nocturne Op. 9 No. 2</strong></h6>
        {% include music.html id="AgPy94ZjZpo" %}
    </div>
    <br><br>
    <div style="display: inline-block; margin-right: 10px;">
        <h6><strong>7. Chopin - Etude in C major Op. 10 No. 1</strong></h6>
        {% include music.html id="C8OWFz_xqxA" %}
    </div>
    <br><br>
    <div style="display: inline-block;">
        <h6><strong>8. Debussy - Arabesque No. 1</strong></h6>
        {% include music.html id="-rDOW06sjN0" %}
    </div>
</div>
-->
