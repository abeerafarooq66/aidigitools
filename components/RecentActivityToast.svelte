<script>
  import { onMount, onDestroy } from 'svelte';

  export let activities = [
    { title: "ChatGPT Plus Subscription", location: "Lahore", time: "4m ago", rail: "Raast Verified" },
    { title: "Turnitin Similarity Report", location: "Islamabad", time: "11m ago", rail: "Non-Repository Verified" },
    { title: "Cursor Pro Workspace", location: "Karachi", time: "19m ago", rail: "SadaPay Verified" },
    { title: "WhatsApp Business Bot Setup", location: "Faisalabad", time: "34m ago", rail: "Meta API Live" },
    { title: "Canva Pro Team Seat", location: "Rawalpindi", time: "48m ago", rail: "EasyPaisa Instant" }
  ];

  let currentIndex = 0;
  let visible = false;
  let cycleTimer;
  let hideTimer;

  function showNext() {
    currentIndex = (currentIndex + 1) % activities.length;
    visible = true;
    hideTimer = setTimeout(() => { visible = false; }, 6000);
  }

  onMount(() => {
    if (typeof window !== 'undefined' && window.innerWidth >= 768) {
      const initTimer = setTimeout(() => {
        visible = true;
        hideTimer = setTimeout(() => { visible = false; }, 6000);
        cycleTimer = setInterval(showNext, 24000);
      }, 4000);
      return () => clearTimeout(initTimer);
    }
  });

  onDestroy(() => {
    if (cycleTimer) clearInterval(cycleTimer);
    if (hideTimer) clearTimeout(hideTimer);
  });
</script>

{#if visible}
  <aside class="activity-toast" role="status" aria-live="polite">
    <div class="pulse-indicator">
      <span class="dot"></span>
      <span class="ring"></span>
    </div>
    <div class="toast-body">
      <div class="toast-title">{activities[currentIndex].title}</div>
      <div class="toast-meta">Activated in {activities[currentIndex].location} • {activities[currentIndex].time} (<span class="rail">{activities[currentIndex].rail}</span>)</div>
    </div>
    <button type="button" aria-label="Dismiss toast" class="btn-dismiss" on:click={() => visible = false}>&times;</button>
  </aside>
{/if}

<style>
  .activity-toast {
    position: fixed;
    bottom: 1.5rem;
    left: 1.5rem;
    background: #0f172a;
    border: 1px solid #334155;
    border-radius: 10px;
    padding: 0.75rem 1rem;
    box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.35);
    color: #f8fafc;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    font-size: 0.82rem;
    z-index: 99998;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    max-width: 360px;
  }
  .pulse-indicator {
    position: relative;
    width: 10px;
    height: 10px;
    flex-shrink: 0;
  }
  .dot {
    display: block;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: #22c55e;
  }
  .ring {
    position: absolute;
    top: -2px;
    left: -2px;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: rgba(34, 197, 94, 0.4);
    animation: toastPulse 1.8s infinite;
  }
  .toast-title {
    font-weight: 700;
    color: #ffffff;
    font-size: 0.83rem;
  }
  .toast-meta {
    color: #94a3b8;
    font-size: 0.75rem;
  }
  .rail {
    color: #38bdf8;
  }
  .btn-dismiss {
    background: none;
    border: none;
    color: #64748b;
    font-size: 1.1rem;
    cursor: pointer;
    line-height: 1;
    padding: 0 0.2rem;
  }
</style>
