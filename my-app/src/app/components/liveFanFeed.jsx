import React from "react";

const dummyReactions = [
  {
    match: "🇮🇳 India vs 🇵🇰 Pakistan",
    user: "@cricFan18",
    message: "Rohit is in beast mode today!",
    avatar: "https://i.pravatar.cc/40?img=1",
  },
  {
    match: "🏴 England vs 🇦🇺 Australia",
    user: "@ashTracker",
    message: "What a spell from Starc!",
    avatar: "https://i.pravatar.cc/40?img=2",
  },
  {
    match: "🇿🇦 South Africa vs 🇳🇿 New Zealand",
    user: "@proteafire",
    message: "That six went out of the stadium 😱",
    avatar: "https://i.pravatar.cc/40?img=3",
  },
];

const LiveFanFeed = () => {
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">🔥 Live Fan Reactions</h2>
      <div className="space-y-4">
        {dummyReactions.map((reaction, index) => (
          <div
            key={index}
            className="bg-white shadow rounded-lg p-3 flex gap-3 items-start"
          >
            <img
              src={reaction.avatar}
              alt="avatar"
              className="w-10 h-10 rounded-full"
            />
            <div>
              <p className="text-sm text-gray-500 font-medium">
                {reaction.match}
              </p>
              <p className="text-gray-800">{reaction.message}</p>
              <span className="text-xs text-gray-400">{reaction.user}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LiveFanFeed;
