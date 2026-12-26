---
layout: project
title: Lookama
description: >-
  Lookama is a digital companion that looks back at you across Mac, iPhone, and
  iPad. Following your pointer, touch, or face via the camera, the screen
  character blinks, glances around, squints when tapped, grows grumpy if teased,
  and drifts off to sleep when left idle. On macOS it runs as a native system
  screen saver, full-screen preview, and menu bar app (open-sourced under MIT);
  on iPhone and iPad it turns a desk-mounted screen into an always-on companion
  stage with Home Screen and Lock Screen widgets.
description_zh: >-
  Lookama 是一款支持 Mac、iPhone 与 iPad 的屏幕陪伴角色。它会跟随你的鼠标、触屏或摄像头中的
  视线，自然地眨眼、张望、在被点按时眯眼回应，连续逗弄会不耐烦，静置片刻后则渐渐犯困入睡。
  Mac 版作为开源系统屏保、全屏预览与菜单栏应用运行；iPhone 与 iPad 版则让桌面上的屏幕成为
  常亮陪伴舞台，并支持横竖屏独立构图与主屏/锁屏小组件。
img: assets/img/lookama_preview.webp
content_wide: true
importance: -1
category: design work
role: Creator, Interaction Design & Full-Stack Apple Development
date_range: Nov 2026 – Present
note: Open-Source on macOS · Available on App Store (iOS & iPadOS)
tags: [human-agent interaction, social cues, macOS, iOS, companion]
---

<div class="mb-4">
  <a href="https://lookama.yate.fun" class="btn btn-sm z-depth-0" style="border: 1px solid var(--global-text-color); margin-right: 0.4rem;">Website</a>
  <a href="https://github.com/yate-ge/Lookama" class="btn btn-sm z-depth-0" style="border: 1px solid var(--global-text-color); margin-right: 0.4rem;">GitHub (macOS)</a>
  <a href="https://apps.apple.com/cn/app/lookama/id6837360603" class="btn btn-sm z-depth-0" style="border: 1px solid var(--global-text-color);">App Store (iOS / iPadOS)</a>
</div>

## Expressive Gaze & Interaction

Move your pointer, slide your finger, or step in front of the camera and the character shifts its gaze to meet you. Rather than scripting rigid idle loops, Lookama uses a layered perception–state–expression controller: continuous attention, excitement, and drowsiness states drive eye-before-head gaze shifts, blinks, micro-expressions, and gradual sleep transitions across three character archetypes (**Sprite**, **Eyes**, and **Figure**).

<div class="row mt-3">
  <div class="col-sm-4 mt-3 mt-md-0">
    {% include figure.liquid path="assets/img/lookama_sprite.webp" title="Sprite — pointer tracking & tap response" class="img-fluid rounded z-depth-1" avoid_scaling=true %}
  </div>
  <div class="col-sm-4 mt-3 mt-md-0">
    {% include figure.liquid path="assets/img/lookama_donut.webp" title="Eyes — escalating reaction from affection to annoyance" class="img-fluid rounded z-depth-1" avoid_scaling=true %}
  </div>
  <div class="col-sm-4 mt-3 mt-md-0">
    {% include figure.liquid path="assets/img/lookama_figure.webp" title="Figure — camera-driven presence awareness" class="img-fluid rounded z-depth-1" avoid_scaling=true %}
  </div>
</div>

## Character Editor & Cross-Platform Stage

Users can switch between curated presets or customize forms, shading styles, eye shapes, colors, and clock layouts per display (or separately for portrait and landscape on iOS/iPadOS). All camera face-tracking runs strictly on-device with no cloud upload.

<div class="row mt-3">
  <div class="col-sm-6 mt-3 mt-md-0">
    {% include figure.liquid path="assets/img/lookama_library.webp" title="Preset library across Sprite, Eyes, and Figure styles" class="img-fluid rounded z-depth-1" %}
  </div>
  <div class="col-sm-6 mt-3 mt-md-0">
    {% include figure.liquid path="assets/img/lookama_editor.webp" title="Live character, expression, and layout editor on macOS" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
