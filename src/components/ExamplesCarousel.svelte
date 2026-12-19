<script lang="ts">
  import { fly, fade } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';
  import { onMount } from 'svelte';

  type Verdict = 'positive' | 'negative' | 'inconclusive';

  interface Slide {
    id: string;
    label: string;
    title: string;
    description: string;
    verdict: Verdict;
    verdictLabel: string;
    requestHtml: string;
    reviewHtml: string;
    trace: { call: string; result: string }[];
  }

  interface Strings {
    request: string;
    trace: string;
    review: string;
    noToolCalls: string;
    previous: string;
    next: string;
    goTo: string;
  }

  interface Props {
    slides: Slide[];
    strings: Strings;
    rtl: boolean;
  }

  let { slides, strings, rtl }: Props = $props();

  let index = $state(0);
  let direction = $state(1);
  let reducedMotion = $state(false);
  let touchStartX: number | null = null;

  const slide = $derived(slides[index]);
  const offset = $derived((reducedMotion ? 0 : 56) * direction * (rtl ? -1 : 1));
  const duration = $derived(reducedMotion ? 0 : 420);

  onMount(() => {
    reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  function go(target: number) {
    const count = slides.length;
    const next = ((target % count) + count) % count;
    if (next === index) return;
    direction = target > index ? 1 : -1;
    index = next;
  }

  function onKeydown(event: KeyboardEvent) {
    const forward = rtl ? 'ArrowLeft' : 'ArrowRight';
    const backward = rtl ? 'ArrowRight' : 'ArrowLeft';
    if (event.key === forward) go(index + 1);
    else if (event.key === backward) go(index - 1);
    else return;
    event.preventDefault();
  }

  function onPointerDown(event: PointerEvent) {
    touchStartX = event.pointerType === 'touch' ? event.clientX : null;
  }

  function onPointerUp(event: PointerEvent) {
    if (touchStartX === null) return;
    const delta = (event.clientX - touchStartX) * (rtl ? -1 : 1);
    touchStartX = null;
    if (Math.abs(delta) > 60) go(index + (delta < 0 ? 1 : -1));
  }
</script>

<div class="carousel" role="region" aria-roledescription="carousel" aria-label={slide.title}>
  <div class="tabs" role="tablist">
    {#each slides as s, i}
      <button
        type="button"
        role="tab"
        aria-selected={i === index}
        class:active={i === index}
        onclick={() => go(i)}
      >
        <span class="tab-dot {s.verdict}"></span>
        {s.label}
      </button>
    {/each}
  </div>

  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div
    class="viewport"
    tabindex="0"
    onkeydown={onKeydown}
    onpointerdown={onPointerDown}
    onpointerup={onPointerUp}
    aria-live="polite"
  >
    {#key index}
      <article
        class="slide"
        in:fly={{ x: offset, duration, easing: cubicOut, opacity: 0 }}
        out:fade={{ duration: duration / 2 }}
      >
        <header>
          <div class="heading">
            <h3>{slide.title}</h3>
            <p>{slide.description}</p>
          </div>
          <span class="verdict {slide.verdict}">
            <code>{slide.verdict}</code>
            <span>{slide.verdictLabel}</span>
          </span>
        </header>

        <div class="panes">
          <section class="pane request">
            <div class="pane-head">
              <span>{strings.request}</span>
              <code>POST /reports</code>
            </div>
            <div class="code">{@html slide.requestHtml}</div>
          </section>

          <div class="side">
            <section class="pane trace">
              <div class="pane-head">
                <span>{strings.trace}</span>
              </div>
              {#if slide.trace.length === 0}
                <p class="empty">{strings.noToolCalls}</p>
              {:else}
                <ol>
                  {#each slide.trace as step, i}
                    <li style="--d: {i}">
                      <code class="call">{step.call}</code>
                      <span class="result">{step.result}</span>
                    </li>
                  {/each}
                </ol>
              {/if}
            </section>

            <section class="pane review">
              <div class="pane-head">
                <span>{strings.review}</span>
                <code>GET /reviews/:id</code>
              </div>
              <div class="code">{@html slide.reviewHtml}</div>
            </section>
          </div>
        </div>
      </article>
    {/key}
  </div>

  <div class="controls">
    <button type="button" class="arrow" aria-label={strings.previous} onclick={() => go(index - 1)}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
    </button>
    <div class="dots">
      {#each slides as _, i}
        <button
          type="button"
          class:active={i === index}
          aria-label="{strings.goTo} {i + 1}"
          aria-current={i === index ? 'true' : undefined}
          onclick={() => go(i)}
        ></button>
      {/each}
    </div>
    <button type="button" class="arrow" aria-label={strings.next} onclick={() => go(index + 1)}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
    </button>
  </div>
</div>

<style>
  .carousel {
    display: grid;
    gap: 20px;
    min-width: 0;
  }

  .tabs {
    display: flex;
    gap: 8px;
    overflow-x: auto;
    padding-block-end: 4px;
    scrollbar-width: none;
  }

  .tabs button {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex: none;
    height: 36px;
    padding-inline: 14px;
    border: 1px solid var(--border);
    border-radius: 999px;
    background: var(--surface);
    color: var(--muted);
    font: inherit;
    font-size: 0.875rem;
    cursor: pointer;
    transition:
      border-color 0.2s,
      color 0.2s,
      background 0.2s;
  }

  .tabs button:hover {
    color: var(--text);
  }

  .tabs button.active {
    border-color: var(--accent);
    background: var(--accent-soft);
    color: var(--text);
  }

  .tab-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
  }

  .positive {
    --tone: var(--upheld);
  }
  .negative {
    --tone: var(--dismissed);
  }
  .inconclusive {
    --tone: var(--unsure);
  }

  .tab-dot {
    background: var(--tone);
  }

  .viewport {
    display: grid;
    min-width: 0;
    border-radius: calc(var(--radius) + 6px);
    touch-action: pan-y;
  }

  .slide {
    grid-area: 1 / 1;
    display: grid;
    gap: 20px;
    min-width: 0;
    padding: 24px;
    border: 1px solid var(--border);
    border-radius: calc(var(--radius) + 6px);
    background: var(--surface);
    box-shadow: var(--shadow);
  }

  @media (max-width: 520px) {
    .slide {
      padding: 16px;
    }
  }

  header {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
  }

  .heading {
    display: grid;
    gap: 6px;
    max-width: 640px;
  }

  h3 {
    margin: 0;
    font-size: 1.3rem;
    letter-spacing: -0.015em;
  }

  .heading p {
    margin: 0;
    color: var(--muted);
    font-size: 0.95rem;
  }

  .verdict {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 6px 12px 6px 6px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--tone) 12%, transparent);
    color: var(--tone);
    font-size: 0.85rem;
    font-weight: 600;
  }

  :global([dir='rtl']) .verdict {
    padding: 6px 6px 6px 12px;
  }

  .verdict code {
    padding: 2px 8px;
    border-radius: 999px;
    background: var(--tone);
    color: var(--surface);
    font-size: 0.75rem;
  }

  .panes {
    display: grid;
    gap: 16px;
    min-width: 0;
  }

  @media (min-width: 960px) {
    .panes {
      grid-template-columns: 1fr 1fr;
    }
  }

  .side {
    display: grid;
    gap: 16px;
    align-content: start;
    min-width: 0;
  }

  .pane {
    min-width: 0;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--code-bg);
    overflow: hidden;
  }

  .pane-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 10px 16px;
    border-block-end: 1px solid var(--border);
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--muted);
  }

  .pane-head code {
    font-size: 0.72rem;
    font-weight: 500;
    color: var(--faint);
  }

  .code {
    max-height: 460px;
    overflow: auto;
  }

  .review .code {
    max-height: 340px;
  }

  .code :global(.shiki) {
    font-size: 0.75rem;
    overflow: visible;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }

  ol {
    display: grid;
    gap: 14px;
    margin: 0;
    padding: 16px;
    list-style: none;
    direction: ltr;
    text-align: left;
  }

  li {
    position: relative;
    display: grid;
    gap: 4px;
    padding-left: 18px;
    animation: rise 0.45s cubic-bezier(0.2, 0.7, 0.3, 1) both;
    animation-delay: calc(var(--d) * 140ms + 160ms);
  }

  li::before {
    content: '';
    position: absolute;
    left: 0;
    top: 7px;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--accent);
  }

  li:not(:last-child)::after {
    content: '';
    position: absolute;
    left: 3px;
    top: 19px;
    bottom: -12px;
    width: 2px;
    background: var(--border-strong);
  }

  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(6px);
    }
  }

  .call {
    font-size: 0.75rem;
    color: var(--accent);
    word-break: break-all;
  }

  .result {
    font-size: 0.8125rem;
    color: var(--muted);
  }

  .empty {
    margin: 0;
    padding: 16px;
    font-size: 0.85rem;
    color: var(--muted);
  }

  .controls {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 16px;
  }

  .arrow {
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    border: 1px solid var(--border);
    border-radius: 50%;
    background: var(--surface);
    color: var(--text);
    cursor: pointer;
    transition:
      border-color 0.15s,
      transform 0.15s;
  }

  .arrow:hover {
    border-color: var(--accent);
  }

  .arrow:active {
    transform: scale(0.94);
  }

  :global([dir='rtl']) .arrow svg {
    transform: scaleX(-1);
  }

  .dots {
    display: flex;
    gap: 8px;
  }

  .dots button {
    width: 8px;
    height: 8px;
    padding: 0;
    border: 0;
    border-radius: 999px;
    background: var(--border-strong);
    cursor: pointer;
    transition:
      width 0.3s cubic-bezier(0.2, 0.7, 0.3, 1),
      background 0.3s;
  }

  .dots button.active {
    width: 28px;
    background: var(--accent);
  }

  .note {
    margin: 0;
    text-align: center;
    font-size: 0.8rem;
    color: var(--faint);
  }
</style>
