
    export default function Header() {
      return (
        <header className="w-full px-6 py-4 bg-black text-white flex items-center justify-between shadow">
          <h1 className="text-2xl font-bold">CricketNow</h1>
          <nav className="space-x-4">
            <a href="/" className="hover:underline">
              Home
            </a>
            <a href="/teams" className="hover:underline">
              Teams
            </a>
            <a href="/matches" className="hover:underline">
              Matches
            </a>
          </nav>
        </header>
      );
    }


