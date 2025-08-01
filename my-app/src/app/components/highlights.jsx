"use client";

export default function Highlights() {
  const highlights = [
    { id: 1, label: "IND vs AUS", image: "/india-aus.png" },
    { id: 2, label: "ENG vs SA", image: "/eng-sa.png" },
    { id: 3, label: "PAK vs NZ", image: "/pak-nz.png" },
    { id: 4, label: "BAN vs SL", image: "/ban-sl.png" },
    { id: 5, label: "WI vs AFG", image: "/wi-afg.png" },
  ];

  return (
    <div className="flex overflow-x-auto gap-4 px-4 py-2 bg-white shadow">
      {highlights.map((item) => (
        <div
          key={item.id}
          className="flex-shrink-0 w-24 h-24 flex flex-col items-center justify-center bg-gray-100 rounded-xl text-sm text-center"
        >
          <div className="w-14 h-14 bg-gray-300 rounded-full mb-2"></div>
          <p className="text-xs">{item.label}</p>
        </div>
      ))}
    </div>
  );
}
