<script lang="ts">
  import { fade } from 'svelte/transition';

  interface Tab {
    label: string;
    html: string;
  }

  let { tabs }: { tabs: Tab[] } = $props();

  let active = $state(0);
</script>

<div class="tabs">
  <div class="list" role="tablist">
    {#each tabs as tab, i}
      <button
        type="button"
        role="tab"
        aria-selected={i === active}
        class:active={i === active}
        onclick={() => (active = i)}
      >
        {tab.label}
      </button>
    {/each}
  </div>
  <div class="panel" role="tabpanel">
    {#key active}
      <div in:fade={{ duration: 180 }}>{@html tabs[active].html}</div>
    {/key}
  </div>
</div>

<style>
  .tabs {
    min-width: 0;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--code-bg);
    overflow: hidden;
  }

  .list {
    display: flex;
    gap: 4px;
    padding: 6px;
    border-block-end: 1px solid var(--border);
    overflow-x: auto;
  }

  button {
    flex: none;
    padding: 6px 12px;
    border: 0;
    border-radius: 8px;
    background: transparent;
    color: var(--muted);
    font: inherit;
    font-size: 0.85rem;
    cursor: pointer;
  }

  button:hover {
    color: var(--text);
  }

  button.active {
    background: var(--surface);
    color: var(--text);
    box-shadow: 0 0 0 1px var(--border);
  }

  .panel :global(.shiki) {
    padding: 18px 20px;
  }
</style>
