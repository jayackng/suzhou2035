import React from "react";
import ChapterCard from "./ChapterCard";

// ChapterHub receives navigation functions from App instead of owning screen state.
// CLASS 9: App supplies the active chapter and whether the game has started.
// The hub uses them to label each card Completed, Begin, Resume or Locked.
function ChapterHub({ chapters, activeChapterId, hasStarted, onBack, onSelectChapter }) {
  return (
    <main className="hub-screen">
      <header className="game-topbar">
        <button type="button" className="text-button" onClick={onBack}>
          ← Home
        </button>
        <p>SUZHOU 2035 · CITY ARCHIVE</p>
      </header>

      <section className="hub-content">
        <p className="screen-eyebrow">Your decisions shape the city</p>
        <h1>Choose a Chapter</h1>
        <p className="screen-intro">
          Begin with Suzhou's waterways. New chapters will become available as
          the story grows.
        </p>

        <div className="chapter-list">
          {/* map() creates one ChapterCard for every object in the data array. */}
          {chapters.map((chapter) => {
            // CLASS 9: Only the active chapter can open.
            const isCurrentChapter = chapter.id === activeChapterId;
            let statusLabel = "Locked";
            if (chapter.id < activeChapterId) {
              statusLabel = "Completed";
            } else if (isCurrentChapter) {
              statusLabel = hasStarted ? "Resume →" : "Begin →";
            }

            return (
              /* key helps React identify each card when the list changes. */
              <ChapterCard
                key={chapter.id}
                chapter={{ ...chapter, available: isCurrentChapter, statusLabel }}
                onSelect={onSelectChapter}
              />
            );
          })}
        </div>
      </section>
    </main>
  );
}

export default ChapterHub;
