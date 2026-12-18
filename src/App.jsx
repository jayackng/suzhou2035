// Import React and useState.
// useState lets a component remember a value that can change.
import React, { useState } from "react";

// Import the components used on the Home screen.
import Header from "./components/Header";
import Menu from "./components/Menu";
import AboutModal from "./components/AboutModal";
import CityIllustration from "./components/CityIllustration";

// Import the game screens that appear after Home.
import ChapterHub from "./components/ChapterHub";
import ChapterScreen from "./components/ChapterScreen";

// Chapter content and the starting meters come from data files.
import hubChapters from "./data/chapters";
import { gameChapters, initialMeters } from "./data/gameChapters";
import { applyPolicyEffects } from "./data/policyEffects";

// App is the top-level component and owns the SHARED game state.
function App() {
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  // Which main screen is visible: "home", "chapterHub" or "chapter".
  const [currentScreen, setCurrentScreen] = useState("home");

  // SHARED state. Meters belong to the whole game, not to one chapter.
  // Every chapter changes the same values, so they survive a chapter change.
  const [meters, setMeters] = useState(initialMeters);

  // SHARED state. Zero-indexed: 0 = Chapter 1, 1 = Chapter 2.
  const [currentChapterIndex, setCurrentChapterIndex] = useState(0);

  // CLASS 9: hasStarted separates "Begin" from "Resume" in the Chapter Hub.
  const [hasStarted, setHasStarted] = useState(false);

  // CLASS 9: Array indexes start at 0; chapter ids start at 1.
  const currentChapter = gameChapters[currentChapterIndex];
  const nextChapter = gameChapters[currentChapterIndex + 1];

  // CLASS 9: Begin and Resume open the same active chapter.
  function handleOpenChapter() {
    setHasStarted(true);
    setCurrentScreen("chapter");
  }

  // The chapter sends a policy; App updates the shared meters.
  function handleApplyPolicy(policy) {
    setMeters((previous) => applyPolicyEffects(previous, policy.effects));
  }

  // CLASS 9: Move to the next chapter without resetting the shared meters.
  function handleNextChapter() {
    if (!nextChapter) return;
    setCurrentChapterIndex(currentChapterIndex + 1);
  }

  return (
    <>
      {currentScreen === "home" && (
        <main className="game-shell">
          <CityIllustration />

          <section className="menu-panel">
            <div className="menu-panel__content">
              <Header
                title="SUZHOU"
                subtitle="A Narrative Strategy Experience"
              />

              <Menu
                startButtonText="Start Game"
                aboutButtonText="About"
                onStartGame={() => setCurrentScreen("chapterHub")}
                onOpenAbout={() => setIsAboutOpen(true)}
              />

              <p className="menu-panel__lesson">
                SUZHOU 2035 · YOUR CITY, YOUR CHOICES
              </p>
            </div>
          </section>
        </main>
      )}

      {currentScreen === "chapterHub" && (
        <ChapterHub
          chapters={hubChapters}
          activeChapterId={currentChapter.id}
          hasStarted={hasStarted}
          onBack={() => setCurrentScreen("home")}
          onSelectChapter={handleOpenChapter}
        />
      )}

      {/* CLASS 9: Once the game starts, ChapterScreen stays mounted and is only hidden. */}
      {/* Resume then returns to the same screen. A new key (the chapter id) rebuilds it for the next chapter. */}
      {hasStarted && (
        <div hidden={currentScreen !== "chapter"}>
          <ChapterScreen
            key={currentChapter.id}
            chapter={currentChapter}
            meters={meters}
            nextChapter={nextChapter}
            onApplyPolicy={handleApplyPolicy}
            onRestoreMeters={setMeters}
            onNextChapter={handleNextChapter}
            onBack={() => setCurrentScreen("chapterHub")}
          />
        </div>
      )}

      {isAboutOpen && (
        <AboutModal
          title="About Suzhou 2035"
          description="Suzhou 2035 is an interactive narrative strategy game. Players return to Suzhou in the year 2035 as a young urban planning advisor. Throughout the game, players will balance economic growth, environmental protection, cultural heritage, tourism, and technological innovation. Every decision changes the future of the city."
          onClose={() => setIsAboutOpen(false)}
        />
      )}
    </>
  );
}

// Export App so main.jsx can render it as the top-level component.
export default App;
