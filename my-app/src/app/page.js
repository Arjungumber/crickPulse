import Image from "next/image";
import Header from "./components/header";
import Highlights from "./components/highlights";
import MatchCard from "./components/matchCard";
import LiveFanFeed from "./components/liveFanFeed";

export default function Home() {
  return (
    <>
      <Header />
      <Highlights />
      {/* Match Cards Section */}
      <div className="mt-6">
        <h2 className="text-xl font-bold mb-4">Live / Recent Matches</h2>
        <div className="flex space-x-4 pb-2 overflow-x-auto scrollbar-hide">
          <MatchCard />
          <MatchCard />
          <MatchCard />
        </div>
      </div>
      <LiveFanFeed />
      <main className="p-4">
        <h2 className="text-xl font-semibold mb-4">Upcoming Matches</h2>
        {/* UpcomingMatches will go here next */}
      </main>
    </>
  );
}
