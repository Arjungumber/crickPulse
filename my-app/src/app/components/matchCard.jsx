"use client";

export default function MatchCard() {
  return (
    <div className="min-w-[280px] bg-white rounded-xl shadow-md p-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">India vs Australia</h2>
        <span className="text-sm text-gray-600">ODI • Live</span>
      </div>

      <div className="mt-2 text-sm">
        <p>India: 245/4 (42.1)</p>
        <p>Australia: Yet to bat</p>
      </div>

      <div className="mt-2 text-xs text-gray-500">
        <p>Venue: Wankhede Stadium</p>
        <p>Start Time: 2:00 PM IST</p>
      </div>
    </div>
  );
}
