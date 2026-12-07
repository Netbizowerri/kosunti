---
name: emil-design-eng
source: https://github.com/emilkowalski/skills
description: Design engineering and animation craft guidelines covering easing curves, spring physics, GPU-composited micro-interactions, origin-aware popovers, and purposeful motion restraint.
---

# Emil Kowalski Design Engineering & Animation Craft (`emilkowalski/skills`)

## Core Motion Principles

1. **Use Strong Ease-Out Curves for UI Transitions**
   - Never use `ease-in` for entering elements—it feels sluggish.
   - Default to custom ease-out quint (`cubic-bezier(0.23, 1, 0.32, 1)`) or ease-out expo (`cubic-bezier(0.16, 1, 0.3, 1)`) so interactions feel immediate at the start and settle gracefully.

2. **Fast, Snappy Durations**
   - Hover & press micro-interactions: `150ms–200ms`.
   - Dropdowns, popovers, and route cross-fades: `180ms–240ms`.
   - Scroll reveals: `380ms–480ms` with short travel distance (`12px–16px`), triggered once (`viewport={{ once: true }}`).

3. **GPU-Composited Properties Only**
   - Animate strictly `transform`, `opacity`, and `clip-path`/`filter`—never animate `width`, `height`, `top`, `left`, or `margin`.

4. **Tactile Feedback & Shared-Element Continuity**
   - Give primary buttons and interactive tabs crisp press feedback (`active:scale-[0.975]`).
   - Use `layoutId` spring-driven sliding backgrounds (`stiffness: 460, damping: 36`) for segmented controls and filter tabs so state changes feel physically connected.
   - Animate dropdown menus from their visual anchor (`origin-top`, subtle `scale: 0.96 -> 1` + `y: -6 -> 0`).

5. **Smooth Scrolling & Reduced Motion**
   - Enhance desktop scrolling with smooth inertia (`Lenis`) while keeping native mobile touch scrolling crisp and disabling smooth motion automatically when `prefers-reduced-motion: reduce` is enabled.
