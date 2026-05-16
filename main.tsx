@import url('https://fonts.googleapis.com/css2?family=Great+Vibes&family=Inter:wght@400;500;600;700&family=Outfit:wght@400;500;600;700&display=swap');
@import "tailwindcss";

@theme {
  --color-terracotta: #D97757;
  --color-beige: #F5F2ED;
  --color-angels-pink: #E91E63;
  --color-footer: #1A1A1A;
  
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Outfit", sans-serif;
  --font-cursive: "Great Vibes", cursive;
}

@layer base {
  body {
    @apply bg-white text-gray-900 font-sans;
  }
}

.product-card-shadow {
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
}

.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #D97757;
  border-radius: 10px;
}
