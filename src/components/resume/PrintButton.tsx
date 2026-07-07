"use client";

export function PrintButton() {
  return (
    <div className="mt-12 text-center print:hidden">
      <button
        onClick={() => window.print()}
        className="rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 px-8 py-3 font-medium text-white transition-opacity hover:opacity-90"
      >
        Print / Save as PDF
      </button>
    </div>
  );
}