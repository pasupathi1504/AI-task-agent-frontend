'use client';

export default function DarkModeToggle() {
  return (
    <button
      onClick={() => document.documentElement.classList.toggle("dark")}
      className="absolute top-4 right-4 px-3 py-1 bg-gray-800 text-white rounded"
    >
      Toggle Dark 🌙
    </button>
  );
}
