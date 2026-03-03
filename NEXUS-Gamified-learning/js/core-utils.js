/**
 * Shared utilities for NEXUS pages.
 */
(function attachNexusCore(global) {
  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeArray(value) {
    return Array.isArray(value) ? value : [];
  }

  function getLocalTodayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  global.NEXUSCore = {
    escapeHtml,
    safeArray,
    getLocalTodayKey
  };
})(window);
