import { useState } from 'react';

export default function CreditsModal() {
  const [showCredits, setShowCredits] = useState(true);

  if (!showCredits) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white w-full max-w-sm rounded-2xl p-6 text-center shadow-xl">
        <div className="text-4xl mb-3">📸</div>
        <h2 className="text-xl font-bold mb-3">Photo Credits</h2>
        <p className="text-sm mb-5">
          Credits to the respective owners of the photos used on this website.
          All images belong to their rightful owners.
        </p>
        <button
          onClick={() => setShowCredits(false)}
          className="w-full py-3 rounded-xl bg-green-600 text-white font-semibold"
        >
          Got it!
        </button>
      </div>
    </div>
  );
}