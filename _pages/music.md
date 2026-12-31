---
layout: page
permalink: /music/
title: Music
title2: Music 🎹 🎧🎤
description: 
nav: true
videos:
  - id: "ckmzwFs2-fI"
    title: "Chopin – Ballade No. 1 in G Minor, Op. 23"
  - id: "LtMcTlW9tj8"
    title: "Flower Dance into the Night"
  - id: "0C4hiRfdoIk"
    title: "Chopin – Nocturne No. 13 in C Minor Op. 48 No. 1"
  - id: "9K7OUfH8rfA"
    title: "Yuhki Kuramoto - Lake Louise"
  - id: "R0YcFDC4TKY"
    title: "Chopin – Etude Op. 25 No. 1 in A♭ Major"
  - id: "_to0-qMolCg"
    title: "Chopin – Nocturne No. 20 in C♯ Minor, Op. Posth."
  - id: "JSC378o0TMM"
    title: "Nerd Connection – If I Have You Only (Covered by Check Shirts)"
  - id: "UgRHygZeHKM"
    title: "Kyuhyun – Flying, Deep in the Night (Covered by Check Shirts)"
  - id: "kLXU73_YnQY"
    title: "Nerd Connection – Back in Time (Covered by Check Shirts)"
  - id: "AgPy94ZjZpo"
    title: "Chopin – Nocturne Op. 9 No. 2"
  - id: "C8OWFz_xqxA"
    title: "Chopin – Etude in C Major, Op. 10 No. 1"
  - id: "-rDOW06sjN0"
    title: "Debussy – Arabesque No. 1"
---

I have a strong passion for music, especially classical piano playing, as well as rapping and singing.
Recently, I have been focused on playing Chopin's compositions and attending piano academies ([1](https://map.naver.com/p/entry/place/1999753961?c=15.00,0,0,0,dh), [2](https://map.naver.com/p/entry/place/1521170937)) for practice.
Furthermore, I served as the keyboard session player for a band called Check Shirts.
We sincerely appreciate the [band academy](https://map.naver.com/p/entry/place/15690794?c=19.24,0,0,0,dh) for providing us with a space to practice and perform.

<div class="music-grid">
  {%- for video in page.videos %}
  <figure>
    {% include music.html id=video.id title=video.title %}
    <figcaption>{{ video.title }}</figcaption>
  </figure>
  {%- endfor %}
</div>
