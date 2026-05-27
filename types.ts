@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Space Grotesk", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
  
  --color-army-dark: #071007;
  --color-army-moss: #142414;
  --color-army-green: #253f25;
  --color-army-light: #3e633e;
  --color-army-camo: #5a7d5a;
  --color-gold-army: #d4af37;
  --color-gold-bright: #fbbf24;
}

/* Custom camo backdrop pattern */
.camo-gradient {
  background: radial-gradient(circle at 10% 20%, rgba(20, 36, 20, 0.95) 0%, rgba(7, 16, 7, 0.98) 90%);
}

.camo-border {
  border-color: #d4af37;
}

/* Custom scroll bar */
::-webkit-scrollbar {
  width: 8px;
}
::-webkit-scrollbar-track {
  background: #071007;
}
::-webkit-scrollbar-thumb {
  background: #253f25;
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: #3e633e;
}

