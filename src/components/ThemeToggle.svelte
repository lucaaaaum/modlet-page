<script lang="ts">
  import { onMount } from 'svelte';

  type Theme = 'light' | 'system' | 'dark';

  interface Props {
    label: string;
    names: Record<Theme, string>;
  }

  let { label, names }: Props = $props();

  const options: Theme[] = ['light', 'system', 'dark'];
  let theme = $state<Theme>('system');

  onMount(() => {
    const current = document.documentElement.dataset.theme;
    theme = current === 'light' || current === 'dark' ? current : 'system';
  });

  function choose(next: Theme) {
    theme = next;
    const root = document.documentElement;
    if (next === 'system') delete root.dataset.theme;
    else root.dataset.theme = next;
    try {
      if (next === 'system') localStorage.removeItem('theme');
      else localStorage.setItem('theme', next);
    } catch {}
  }
</script>

<div class="toggle" role="radiogroup" aria-label={label}>
  {#each options as option}
    <button
      type="button"
      role="radio"
      aria-checked={theme === option}
      aria-label={names[option]}
      title={names[option]}
      class:active={theme === option}
      onclick={() => choose(option)}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        {#if option === 'light'}
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        {:else if option === 'system'}
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M8 20h8M12 16v4" />
        {:else}
          <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
        {/if}
      </svg>
    </button>
  {/each}
</div>

<style>
  .toggle {
    display: inline-flex;
    gap: 2px;
    padding: 3px;
    border: 1px solid var(--border);
    border-radius: 999px;
    background: var(--surface);
  }

  button {
    display: grid;
    place-items: center;
    width: 30px;
    height: 26px;
    border: 0;
    border-radius: 999px;
    background: transparent;
    color: var(--faint);
    cursor: pointer;
    transition:
      background 0.2s,
      color 0.2s;
  }

  button:hover {
    color: var(--text);
  }

  button.active {
    background: var(--accent-soft);
    color: var(--accent);
  }
</style>
