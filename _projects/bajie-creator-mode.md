---
layout: project
title: "Bajie Creator Mode / 八界创造模式"
description: >-
  Winner of the sole First Prize at the 2026 Ecovacs Bajie Cup Open-Source
  Robotics Challenge (289 developers across 59 universities and 35 companies).
  While foundation models continually expand robot intelligence, a home robot's
  physical body remains fixed at the factory. Bajie Creator Mode explores
  "born-to-use" embodied co-creation: working with family members, the robot
  observes household items, parametrically designs and physically simulates
  custom 3D-printed attachments, and simultaneously generates the executable
  manipulation skill needed to use each newly created tool.
description_zh: >-
  首届科沃斯「八界杯」开源机器人创新挑战赛唯一一等奖作品（289 名开发者、59 所高校与 35 家企业参赛）。
  大模型让机器人的智能持续演进，本体却仍停留在出厂时的形态。「八界创造模式」探索面向家庭场景的
  具身按需共创：机器人与家人协作，通过相机观测日常物品，自主完成参数化结构设计、物理仿真校验、
  3D 打印造物，并同步生成配套的真机使用 Skill，实现「创造即学会」。
img: assets/img/bajie_preview.webp
content_wide: true
importance: -2
category: design work
role: Solo Creator — Concept, Agent Skill Architecture, 3D Modeling, Simulation & Hardware Demo
date_range: Nov 2026 – Dec 2026
note: First Prize (1st Place), 2026 Ecovacs Bajie Cup Open-Source Robotics Challenge
tags: [human-robot interaction, embodied AI, agentic robot, co-creation, 3D printing]
---

<div class="text-center mb-4">
  <video
    controls
    playsinline
    preload="metadata"
    poster="{{ '/assets/img/bajie_preview.webp' | relative_url }}"
    class="img-fluid rounded z-depth-1"
    style="width: 100%; background: #000;"
  >
    <source src="https://media.yate.fun/videos/bajie-tech-demo.mp4" type="video/mp4">
    Your browser does not support HTML5 video.
  </video>
</div>

## Co-Creation Workflow

Built as an on-demand agent skill (`bajie-creator-mode`) loaded by the onboard agent, the system coordinates a six-step human-in-the-loop workflow: **request & proposal**, **visual observation & parametric design**, **physics simulation & family review**, **3D printing & skill generation**, **real-robot trial**, and **memory archiving**—enforcing safety guardrails on clearances, payload, and non-destructive mounting before any fabrication or execution.

<div class="row mt-3">
  <div class="col-sm mt-3 mt-md-0">
    {% include figure.liquid path="assets/img/bajie_workflow.webp" title="Creator Mode co-creation pipeline: from household request to fabrication and skill generation" class="img-fluid rounded z-depth-1" %}
  </div>
</div>

## Household Artifacts & System Architecture

Using the same pipeline, Bajie designs and verifies attachments tailored to each family member—such as a recycled-bottle plant sprayer, a red-flower reward stamp, a side bag hanger, a top-mounted pinwheel holder, a fan clip, and a cup tray—validated in simulation and tested as 3D-printed hardware on the real robot.

<div class="row mt-3">
  <div class="col-sm mt-3 mt-md-0">
    {% include figure.liquid path="assets/img/bajie_family_artifacts.webp" title="Artifacts tailored for different family members and 3D-printed hardware prototypes" class="img-fluid rounded z-depth-1" %}
  </div>
</div>

<div class="row mt-3">
  <div class="col-sm-6 mt-3 mt-md-0">
    {% include figure.liquid path="assets/img/bajie_artifacts_sim.webp" title="Simulated verification across nine household artifacts" class="img-fluid rounded z-depth-1" %}
  </div>
  <div class="col-sm-6 mt-3 mt-md-0">
    {% include figure.liquid path="assets/img/bajie_architecture.webp" title="Onboard bajie-creator-mode Skill architecture and safety guardrails" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
