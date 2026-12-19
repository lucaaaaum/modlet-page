<script lang="ts">
  import { onMount } from 'svelte';

  type Lane = 'platform' | 'modlet' | 'llm' | 'mcp';

  interface Step {
    title: string;
    body: string;
  }

  interface Strings {
    lanes: Record<Lane, string>;
    hint: string;
    paused: string;
    step: string;
    previousStep: string;
    nextStep: string;
  }

  interface Props {
    steps: Step[];
    strings: Strings;
  }

  let { steps, strings }: Props = $props();

  const lanes: Lane[] = ['platform', 'modlet', 'llm', 'mcp'];
  const ownedByUser: Lane[] = ['platform', 'mcp'];

  // One message per step, in the same order as the translated steps.
  // Labels are protocol names, so they stay untranslated.
  const messages: { from: Lane; to: Lane; label: string }[] = [
    { from: 'platform', to: 'modlet', label: 'POST /reports' },
    { from: 'modlet', to: 'platform', label: '201 · pending' },
    { from: 'modlet', to: 'modlet', label: 'claim job' },
    { from: 'modlet', to: 'llm', label: 'prompt + payload' },
    { from: 'modlet', to: 'mcp', label: 'tools/call' },
    { from: 'mcp', to: 'modlet', label: 'result' },
    { from: 'llm', to: 'modlet', label: 'verdict' },
    { from: 'modlet', to: 'platform', label: 'report.reviewed' },
    { from: 'platform', to: 'modlet', label: '2xx' },
  ];

  const rows = $derived(
    steps.slice(0, messages.length).map((step, i) => {
      const m = messages[i];
      const a = lanes.indexOf(m.from);
      const b = lanes.indexOf(m.to);
      return {
        ...step,
        ...m,
        self: a === b,
        forward: b >= a,
        start: Math.min(a, b),
        span: Math.abs(b - a) + 1,
        userSide: ownedByUser.includes(m.to),
      };
    }),
  );

  // A single clock drives the highlight, the travelling dot and the panel.
  // Each step stays up long enough to see where the message goes and read
  // the explanation; the dot itself only needs a moment to travel.
  const STEP_MS = 7_500;
  const TRAVEL_MS = 1_500;

  let current = $state(0);
  let elapsed = $state(0);
  let hovering = $state(false);
  let focused = $state(false);
  let visible = $state(true);
  let reducedMotion = $state(false);
  let root: HTMLElement;

  const paused = $derived(hovering || focused);
  const progress = $derived(reducedMotion ? 1 : Math.min(elapsed / TRAVEL_MS, 1));
  const active = $derived(rows[current]);

  onMount(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotion = motion.matches;
    const onMotion = () => (reducedMotion = motion.matches);
    motion.addEventListener('change', onMotion);

    const observer = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), {
      threshold: 0.15,
    });
    observer.observe(root);

    let last = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const delta = Math.min(now - last, 100);
      last = now;
      if (!paused && visible) {
        const limit = STEP_MS;
        elapsed += delta;
        if (elapsed >= limit) {
          elapsed = 0;
          current = (current + 1) % rows.length;
        }
      }
      frame = requestAnimationFrame(tick);
    });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      motion.removeEventListener('change', onMotion);
    };
  });

  function pick(i: number) {
    const count = rows.length;
    current = ((i % count) + count) % count;
    elapsed = 0;
  }

  function onFocusOut(event: FocusEvent) {
    if (!root.contains(event.relatedTarget as Node | null)) focused = false;
  }
</script>

<div
  class="sequence"
  class:paused
  bind:this={root}
  onpointerenter={(e) => e.pointerType === 'mouse' && (hovering = true)}
  onpointerleave={() => (hovering = false)}
  onfocusin={(e) => (focused = (e.target as HTMLElement).matches(':focus-visible'))}
  onfocusout={onFocusOut}
  role="group"
>
  <div class="diagram">
    <div class="lanes" aria-hidden="true">
      <span class="gutter"></span>
      {#each lanes as lane}
        <div class="lane" class:core={lane === 'modlet'}>
          <span class="lane-name">{strings.lanes[lane]}</span>
        </div>
      {/each}
    </div>

    <div class="body">
      <div class="lifelines" aria-hidden="true">
        <span class="gutter"></span>
        {#each lanes as lane}
          <span
            class="lifeline"
            class:core={lane === 'modlet'}
          ></span>
        {/each}
      </div>

      <ol class="rows">
        {#each rows as row, i}
          <li>
            <button
              type="button"
              class="row"
              class:done={i < current}
              class:active={i === current}
              aria-current={i === current ? 'step' : undefined}
              aria-label={`${strings.step} ${i + 1}: ${row.title}`}
              onclick={() => pick(i)}
            >
              <span class="num">{i + 1}</span>
              {#if row.self}
                <span class="self" style:grid-column={`${row.start + 2}`}>
                  <span class="spinner" style:--p={i === current ? progress : i < current ? 1 : 0}></span>
                  <code>{row.label}</code>
                </span>
              {:else}
                <span
                  class="arrow"
                  class:forward={row.forward}
                  class:back={!row.forward}
                  class:to-user={row.userSide}
                  style:grid-column={`${row.start + 2} / span ${row.span}`}
                  style:--n={row.span}
                >
                  <code class="label">{row.label}</code>
                  <span class="line"></span>
                  {#if i === current}
                    <span
                      class="dot"
                      style:inset-inline-start={`calc(${row.forward ? progress : 1 - progress} * (100% - 10px))`}
                    ></span>
                  {/if}
                </span>
              {/if}
            </button>
          </li>
        {/each}
      </ol>
    </div>
  </div>

  <aside class="panel">
    <div class="panel-head">
      <span class="count">{strings.step} {current + 1}/{rows.length}</span>
      <span class="state" class:on={paused}>{paused ? strings.paused : strings.hint}</span>
    </div>
    <h3>{active.title}</h3>
    <p>{active.body}</p>
    <div class="track" aria-hidden="true">
      <span style:transform={`scaleX(${elapsed / STEP_MS})`}></span>
    </div>
    <div class="controls">
      <button type="button" class="nav" aria-label={strings.previousStep} onclick={() => pick(current - 1)}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
      </button>
      <div class="pips" aria-hidden="true">
        {#each rows as _, i}
          <span class:on={i <= current}></span>
        {/each}
      </div>
      <button type="button" class="nav" aria-label={strings.nextStep} onclick={() => pick(current + 1)}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
      </button>
    </div>
  </aside>
</div>

<style>
  .sequence {
    --cols: 28px repeat(4, minmax(0, 1fr));
    display: grid;
    grid-template-columns: minmax(0, 1.65fr) minmax(0, 1fr);
    gap: 24px;
    align-items: start;
  }

  .diagram {
    padding: 18px 18px 10px;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--surface);
    box-shadow: var(--shadow);
  }

  .lanes,
  .lifelines,
  .row {
    display: grid;
    grid-template-columns: var(--cols);
  }

  .lanes {
    margin-block-end: 6px;
  }

  /* Only modlet gets colour; every other service stays neutral. */
  .lane {
    --lane: var(--muted);
    --lane-soft: var(--bg-subtle);
    display: grid;
    place-items: center;
    margin-inline: 4px;
    padding: 9px 6px;
    border: 1px solid var(--border-strong);
    border-radius: 10px;
    background: var(--lane-soft);
    color: var(--lane);
    text-align: center;
  }

  .lane.core {
    border-color: var(--accent);
    background: var(--accent);
    color: var(--on-accent);
    box-shadow: 0 6px 18px -8px var(--accent);
  }

  .lane-name {
    font-size: 0.8125rem;
    font-weight: 600;
    line-height: 1.25;
  }

  .core .lane-name {
    font-family: var(--mono);
  }

  .body {
    position: relative;
  }

  .lifelines {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }

  .lifeline {
    justify-self: center;
    width: 0;
    border-inline-start: 1.5px dashed var(--border-strong);
  }

  .lifeline.core {
    border-inline-start: 2px solid color-mix(in srgb, var(--accent) 45%, transparent);
  }

  .rows {
    position: relative;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .row {
    width: 100%;
    min-height: 46px;
    align-items: center;
    padding: 0;
    border: 0;
    border-radius: 8px;
    background: none;
    color: inherit;
    font: inherit;
    cursor: pointer;
    transition: background-color 0.2s;
  }

  .row:hover {
    background: var(--bg-subtle);
  }

  .row:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: -2px;
  }

  .num {
    grid-column: 1;
    grid-row: 1;
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: var(--bg-subtle);
    color: var(--faint);
    font-family: var(--mono);
    font-size: 0.7rem;
    transition:
      background-color 0.25s,
      color 0.25s;
  }

  .row.active .num {
    background: var(--accent);
    color: var(--on-accent);
  }

  .row.done .num {
    color: var(--muted);
  }

  .arrow {
    grid-row: 1;
    position: relative;
    display: grid;
    margin-inline: calc(100% / (2 * var(--n)));
    padding-block: 2px 8px;
    --tone: var(--border-strong);
    --ink: var(--faint);
  }

  .row.done .arrow {
    --tone: var(--muted);
    --ink: var(--muted);
  }

  .row.active .arrow {
    --tone: var(--accent);
    --ink: var(--accent);
  }

  .label {
    justify-self: center;
    margin-block-end: 3px;
    padding-inline: 6px;
    border-radius: 4px;
    background: var(--surface);
    color: var(--ink);
    font-size: 0.7rem;
    white-space: nowrap;
    direction: ltr;
    transition: color 0.25s;
  }

  .line {
    position: relative;
    height: 2px;
    background: var(--tone);
    transition: background-color 0.25s;
  }

  .back .line,
  .to-user .line {
    background: repeating-linear-gradient(
      to right,
      var(--tone) 0 6px,
      transparent 6px 10px
    );
  }

  .line::after {
    content: '';
    position: absolute;
    top: 50%;
    width: 7px;
    height: 7px;
    border-top: 2px solid var(--tone);
    border-inline-end: 2px solid var(--tone);
    transition: border-color 0.25s;
  }

  .forward .line::after {
    inset-inline-end: 0;
    transform: translateY(-50%) rotate(45deg);
  }

  .back .line::after {
    inset-inline-start: 0;
    transform: translateY(-50%) rotate(-135deg);
  }

  :global([dir='rtl']) .forward .line::after {
    transform: translateY(-50%) rotate(-45deg);
  }

  :global([dir='rtl']) .back .line::after {
    transform: translateY(-50%) rotate(135deg);
  }

  .dot {
    position: absolute;
    bottom: 4px;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--accent);
    box-shadow: 0 0 0 4px var(--accent-soft), 0 0 12px var(--accent);
  }

  .self {
    grid-row: 1;
    display: inline-flex;
    justify-self: center;
    align-items: center;
    gap: 6px;
    padding: 3px 9px 3px 5px;
    border: 1px solid var(--border);
    border-radius: 999px;
    background: var(--surface);
    color: var(--faint);
    transition:
      border-color 0.25s,
      color 0.25s;
  }

  .self code {
    font-size: 0.7rem;
    white-space: nowrap;
  }

  .row.done .self {
    color: var(--muted);
  }

  .row.active .self {
    border-color: var(--accent);
    color: var(--accent);
  }

  .spinner {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: conic-gradient(currentColor calc(var(--p) * 360deg), var(--border) 0);
    mask: radial-gradient(circle, transparent 3.5px, #000 4px);
  }

  .panel {
    position: sticky;
    top: 88px;
    display: grid;
    gap: 10px;
    padding: 22px;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--surface);
    box-shadow: var(--shadow);
  }

  .panel-head {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .count {
    color: var(--accent);
    font-family: var(--mono);
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }

  .state {
    color: var(--faint);
    font-size: 0.75rem;
  }

  .state.on {
    padding: 1px 8px;
    border-radius: 999px;
    background: var(--accent-soft);
    color: var(--accent);
    font-weight: 600;
  }

  .panel h3 {
    margin: 0;
    font-size: 1.15rem;
  }

  .panel p {
    margin: 0;
    min-height: 4.8em;
    color: var(--muted);
    font-size: 0.9rem;
    line-height: 1.6;
  }

  .track {
    height: 3px;
    overflow: hidden;
    border-radius: 3px;
    background: var(--bg-subtle);
  }

  .track span {
    display: block;
    height: 100%;
    background: var(--accent);
    transform-origin: left;
  }

  :global([dir='rtl']) .track span {
    transform-origin: right;
  }

  .controls {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .nav {
    flex: none;
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    padding: 0;
    border: 1px solid var(--border);
    border-radius: 50%;
    background: var(--surface);
    color: var(--text);
    cursor: pointer;
    transition:
      border-color 0.15s,
      color 0.15s,
      transform 0.15s;
  }

  .nav:hover {
    border-color: var(--accent);
    color: var(--accent);
  }

  .nav:active {
    transform: scale(0.94);
  }

  .nav:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }

  :global([dir='rtl']) .nav svg {
    transform: scaleX(-1);
  }

  .pips {
    flex: 1;
    display: flex;
    gap: 4px;
  }

  .pips span {
    flex: 1;
    height: 3px;
    border-radius: 3px;
    background: var(--border);
    transition: background-color 0.25s;
  }

  .pips span.on {
    background: var(--accent);
  }

  @media (max-width: 960px) {
    .sequence {
      grid-template-columns: minmax(0, 1fr);
    }

    .panel {
      position: static;
      order: -1;
    }
  }

  @media (max-width: 560px) {
    .sequence {
      --cols: 22px repeat(4, minmax(0, 1fr));
    }

    .diagram {
      padding: 12px 8px 6px;
    }

    .lane {
      margin-inline: 2px;
      padding: 6px 2px;
    }

    .lane-name {
      font-size: 0.7rem;
    }

    .label,
    .self code {
      font-size: 0.6rem;
    }

    .num {
      width: 18px;
      height: 18px;
      font-size: 0.6rem;
    }
  }
</style>
