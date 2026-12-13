/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useCallback, useEffect, useState } from 'react';
import { ControlDock } from './components/ControlDock';
import { ForaminaMatrixView } from './components/ForaminaMatrixView';
import { MusclesGuideView } from './components/MusclesGuideView';
import { PracticalQuizView } from './components/PracticalQuizView';
import { SkullViewport } from './components/SkullViewport';
import { StudyDrawer } from './components/StudyDrawer';
import { AppViewMode, TopBar } from './components/TopBar';
import { ViewportWatermark } from './components/ViewportWatermark';
import { CAMERA_PRESETS, generateQuizDeck, QuizTopicFilter } from './data/anatomyIndex';
import {
  AnatomyCategory,
  AnatomyItem,
  CameraPresetId,
  QuizQuestion,
  RenderMaterialMode,
  StudyProgress,
} from './types/anatomy';

const STORAGE_KEY = 'cranial_atlas_progress_v1';

function loadProgress(): StudyProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        masteredIds: Array.isArray(parsed.masteredIds) ? parsed.masteredIds : [],
        flaggedIds: Array.isArray(parsed.flaggedIds) ? parsed.flaggedIds : [],
        quizTotalAnswered: Number(parsed.quizTotalAnswered) || 0,
        quizCorrect: Number(parsed.quizCorrect) || 0,
        bestStreak: Number(parsed.bestStreak) || 0,
        missedIds: Array.isArray(parsed.missedIds) ? parsed.missedIds : [],
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return {
    masteredIds: [],
    flaggedIds: [],
    quizTotalAnswered: 0,
    quizCorrect: 0,
    bestStreak: 0,
    missedIds: [],
  };
}

export default function App() {
  const [activeView, setActiveView] = useState<AppViewMode>('explorer');
  const [selectedItem, setSelectedItem] = useState<AnatomyItem | null>(null);

  // 3D Viewport Controls State
  const [activePreset, setActivePreset] = useState<CameraPresetId>('anterior');
  const [cameraPresetRequest, setCameraPresetRequest] = useState<{
    id: CameraPresetId;
    nonce: number;
  } | null>(null);
  const [materialMode, setMaterialMode] = useState<RenderMaterialMode>('ivory');
  const [explodeAmount, setExplodeAmount] = useState(0);
  const [jawOpenAmount, setJawOpenAmount] = useState(0);
  const [calvariaCutaway, setCalvariaCutaway] = useState(false);
  const [hideMandible, setHideMandible] = useState(false);
  const [hideSpine, setHideSpine] = useState(false);
  const [showScalp, setShowScalp] = useState(false);
  const [showMastication, setShowMastication] = useState(false);
  const [showNeck, setShowNeck] = useState(false);
  const [showMeninges, setShowMeninges] = useState(false);
  const [showTriangles, setShowTriangles] = useState(false);
  const [showPins, setShowPins] = useState(true);
  const [showLabels, setShowLabels] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );
  const [pinFilter, setPinFilter] = useState<'all' | AnatomyCategory>('all');

  // Study Progress (persisted in localStorage)
  const [progress, setProgress] = useState<StudyProgress>(() => loadProgress());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage write errors
    }
  }, [progress]);

  // Quiz State
  const [quizTopic, setQuizTopic] = useState<QuizTopicFilter>('all');
  const [quizDeck, setQuizDeck] = useState<QuizQuestion[]>(() => generateQuizDeck('all', 12));
  const [quizIndex, setQuizIndex] = useState(0);
  const [sessionScore, setSessionScore] = useState({ correct: 0, total: 0, streak: 0 });

  const requestPreset = useCallback((id: CameraPresetId, autoDissect = true) => {
    setActivePreset(id);
    setCameraPresetRequest((prev) => ({ id, nonce: (prev?.nonce || 0) + 1 }));
    if (autoDissect) {
      const preset = CAMERA_PRESETS[id];
      if (preset.suggestCutaway) setCalvariaCutaway(true);
      if (preset.suggestHideMandible) setHideMandible(true);
      if (preset.suggestHideSpine) setHideSpine(true);
      else if (id === 'neck') setHideSpine(false);
      if (preset.suggestMeninges) setShowMeninges(true);
    }
  }, []);

  const prepare3DForItem = useCallback(
    (item: AnatomyItem) => {
      // Configure cutaway / mandible / spine / muscles / meninges / triangles so the target is clear
      if (item.requiresCutaway || item.category === 'meninges' || item.category === 'sinus') {
        setCalvariaCutaway(true);
      } else if (item.id === 'bone_parietal' || item.category === 'suture') {
        setCalvariaCutaway(false);
      }

      if (item.requiresHideMandible) {
        setHideMandible(true);
      } else if (item.boneId === 'bone_mandible' || item.muscleGroup === 'mastication') {
        setHideMandible(false);
      }

      if (item.requiresHideSpine) {
        setHideSpine(true);
      } else if (
        item.id === 'bone_cervical_atlas' ||
        item.id === 'bone_hyoid' ||
        item.muscleGroup === 'neck' ||
        item.category === 'triangle'
      ) {
        setHideSpine(false);
      }

      if (item.muscleGroup === 'scalp') {
        setShowScalp(true);
      } else if (item.muscleGroup === 'mastication') {
        setShowMastication(true);
      } else if (item.muscleGroup === 'neck') {
        setShowNeck(true);
      }

      if (item.category === 'meninges' || item.category === 'sinus') {
        setShowMeninges(true);
      }

      if (item.category === 'triangle') {
        setShowTriangles(true);
        setShowNeck(true);
      }

      requestPreset(item.recommendedView, false);
    },
    [requestPreset]
  );

  const handleInspectIn3D = useCallback(
    (item: AnatomyItem) => {
      setSelectedItem(item);
      setActiveView('explorer');
      prepare3DForItem(item);
    },
    [prepare3DForItem]
  );

  const handleResetAll = useCallback(() => {
    setExplodeAmount(0);
    setJawOpenAmount(0);
    setCalvariaCutaway(false);
    setHideMandible(false);
    setHideSpine(false);
    setShowScalp(false);
    setShowMastication(false);
    setShowNeck(false);
    setShowMeninges(false);
    setShowTriangles(false);
    setMaterialMode('ivory');
    requestPreset('anterior', false);
  }, [requestPreset]);

  const applyQuizTargetVisibility = useCallback(
    (target: AnatomyItem) => {
      const isMeningesOrSinus = target.category === 'meninges' || target.category === 'sinus';
      const isTriangle = target.category === 'triangle';
      setCalvariaCutaway(Boolean(target.requiresCutaway || isMeningesOrSinus));
      setHideMandible(Boolean(target.requiresHideMandible));
      setHideSpine(Boolean(target.requiresHideSpine));
      setShowScalp(target.category === 'muscle' && target.muscleGroup === 'scalp');
      setShowMastication(target.category === 'muscle' && target.muscleGroup === 'mastication');
      setShowNeck((target.category === 'muscle' && target.muscleGroup === 'neck') || isTriangle);
      setShowMeninges(isMeningesOrSinus);
      setShowTriangles(isTriangle);
      requestPreset(target.recommendedView, false);
    },
    [requestPreset]
  );

  const startSpotTest = useCallback(
    (topicOverride?: QuizTopicFilter) => {
      const nextTopic = topicOverride || quizTopic;
      const newDeck = generateQuizDeck(nextTopic, 12);
      setQuizTopic(nextTopic);
      setQuizDeck(newDeck);
      setQuizIndex(0);
      setSessionScore({ correct: 0, total: 0, streak: 0 });
      setMaterialMode('ivory');
      setExplodeAmount(0);
      setActiveView('quiz');
      if (newDeck[0]) {
        applyQuizTargetVisibility(newDeck[0].targetItem);
      }
    },
    [quizTopic, applyQuizTargetVisibility]
  );

  // Sync 3D framing whenever quizIndex advances
  useEffect(() => {
    if (activeView !== 'quiz') return;
    const currentQ = quizDeck[quizIndex];
    if (!currentQ) return;
    applyQuizTargetVisibility(currentQ.targetItem);
  }, [activeView, quizIndex, quizDeck, applyQuizTargetVisibility]);

  const handleAnswerSubmitted = useCallback(
    (question: QuizQuestion, isCorrect: boolean) => {
      setSessionScore((prev) => {
        const nextStreak = isCorrect ? prev.streak + 1 : 0;
        return {
          correct: prev.correct + (isCorrect ? 1 : 0),
          total: prev.total + 1,
          streak: nextStreak,
        };
      });

      setProgress((prev) => {
        const targetId = question.targetItem.id;
        const missed = isCorrect
          ? prev.missedIds.filter((id) => id !== targetId)
          : Array.from(new Set([...prev.missedIds, targetId]));
        return {
          ...prev,
          quizTotalAnswered: prev.quizTotalAnswered + 1,
          quizCorrect: prev.quizCorrect + (isCorrect ? 1 : 0),
          missedIds: missed,
        };
      });
    },
    []
  );

  const toggleMastered = useCallback((id: string) => {
    setProgress((prev) => ({
      ...prev,
      masteredIds: prev.masteredIds.includes(id)
        ? prev.masteredIds.filter((x) => x !== id)
        : [...prev.masteredIds, id],
    }));
  }, []);

  const toggleFlagged = useCallback((id: string) => {
    setProgress((prev) => ({
      ...prev,
      flaggedIds: prev.flaggedIds.includes(id)
        ? prev.flaggedIds.filter((x) => x !== id)
        : [...prev.flaggedIds, id],
    }));
  }, []);

  const is3DActive = activeView === 'explorer' || activeView === 'quiz';
  const currentQuizTarget =
    activeView === 'quiz' && quizDeck[quizIndex] ? quizDeck[quizIndex].targetItem : null;

  return (
    <div className="h-dvh w-screen flex flex-col overflow-hidden bg-[#0B0F17] text-slate-100">
      <TopBar
        activeView={activeView}
        onChangeView={(v) => {
          if (v === 'quiz') {
            startSpotTest();
          } else {
            setActiveView(v);
          }
        }}
        onStartSpotTest={() => startSpotTest()}
      />

      {is3DActive ? (
        <main className="min-h-0 flex-1 flex flex-col lg:flex-row overflow-hidden relative">
          {/* Primary Unobstructed 3D Skull Stage */}
          <div className="relative flex-1 min-h-[38dvh] lg:min-h-0 lg:h-full min-w-0 overflow-hidden">
            <SkullViewport
              selectedItem={selectedItem}
              onSelectItem={(item) => setSelectedItem(item)}
              materialMode={materialMode}
              explodeTarget={explodeAmount}
              jawOpenTarget={jawOpenAmount}
              calvariaCutaway={calvariaCutaway}
              hideMandible={hideMandible}
              hideSpine={hideSpine}
              showScalpMuscles={showScalp}
              showMasticationMuscles={showMastication}
              showNeckMuscles={showNeck}
              showMeninges={showMeninges}
              showTriangles={showTriangles}
              showPins={showPins}
              showLabels={showLabels}
              pinFilter={pinFilter}
              cameraPresetRequest={cameraPresetRequest}
              quizMode={activeView === 'quiz'}
              quizTargetItem={currentQuizTarget}
            />

            <ViewportWatermark topOffsetClass="top-8 sm:top-10" />

            <ControlDock
              activePreset={activePreset}
              onSelectPreset={(id) => requestPreset(id, true)}
              materialMode={materialMode}
              onChangeMaterialMode={setMaterialMode}
              explodeAmount={explodeAmount}
              onChangeExplode={setExplodeAmount}
              jawOpenAmount={jawOpenAmount}
              onChangeJawOpen={setJawOpenAmount}
              calvariaCutaway={calvariaCutaway}
              onToggleCutaway={() => setCalvariaCutaway((v) => !v)}
              hideMandible={hideMandible}
              onToggleHideMandible={() => setHideMandible((v) => !v)}
              hideSpine={hideSpine}
              onToggleHideSpine={() => setHideSpine((v) => !v)}
              showPins={showPins}
              onTogglePins={() => setShowPins((v) => !v)}
              showLabels={showLabels}
              onToggleLabels={() => setShowLabels((v) => !v)}
              pinFilter={pinFilter}
              onChangePinFilter={setPinFilter}
              showScalp={showScalp}
              onToggleScalp={() => setShowScalp((v) => !v)}
              showMastication={showMastication}
              onToggleMastication={() => setShowMastication((v) => !v)}
              showNeck={showNeck}
              onToggleNeck={() => {
                setShowNeck((v) => {
                  const next = !v;
                  if (next) setHideSpine(false);
                  return next;
                });
              }}
              showTriangles={showTriangles}
              onToggleTriangles={() => {
                setShowTriangles((v) => {
                  const next = !v;
                  if (next) {
                    setHideSpine(false);
                    setShowNeck(true);
                    if (activePreset !== 'neck' && activePreset !== 'posterior' && activePreset !== 'lateral') {
                      requestPreset('neck', false);
                    }
                  }
                  return next;
                });
              }}
              showMeninges={showMeninges}
              onToggleMeninges={() => {
                setShowMeninges((v) => {
                  const next = !v;
                  if (next && !calvariaCutaway) setCalvariaCutaway(true);
                  return next;
                });
              }}
              onResetAll={handleResetAll}
              quizMode={activeView === 'quiz'}
            />
          </div>

          {/* Right Docked Study or Practical Quiz Panel */}
          {activeView === 'explorer' ? (
            <StudyDrawer
              selectedItem={selectedItem}
              onSelectItem={setSelectedItem}
              onFocusIn3D={prepare3DForItem}
              masteredIds={progress.masteredIds}
              onToggleMastered={toggleMastered}
              flaggedIds={progress.flaggedIds}
              onToggleFlagged={toggleFlagged}
            />
          ) : (
            <PracticalQuizView
              deck={quizDeck}
              currentIndex={quizIndex}
              topic={quizTopic}
              onChangeTopic={(t) => startSpotTest(t)}
              onAnswerSubmitted={handleAnswerSubmitted}
              onNextQuestion={() => setQuizIndex((i) => i + 1)}
              onRestartQuiz={(t) => startSpotTest(t)}
              onExitQuiz={() => setActiveView('explorer')}
              sessionScore={sessionScore}
            />
          )}
        </main>
      ) : activeView === 'foramina' ? (
        <ForaminaMatrixView onInspectIn3D={handleInspectIn3D} />
      ) : (
        <MusclesGuideView onInspectIn3D={handleInspectIn3D} />
      )}
    </div>
  );
}
