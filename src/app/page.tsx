"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Check,
  Eye,
  Flame,
  GraduationCap,
  ListChecks,
  PanelLeftClose,
  PanelLeftOpen,
  RotateCcw,
  Search,
  Shuffle,
  Swords,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import {
  DndContext,
  PointerSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { CardSpotlight } from "@/components/ui/card-spotlight";
import { MovingBorderButton } from "@/components/ui/moving-border";
import { allQuestions, juniorLevels, mockExamQuestions, type Question } from "@/lib/study-data";
import { cn } from "@/lib/utils";

type Mode = "junior" | "written" | "vitals" | "exam";
type Stats = Record<string, { seen: number; correct: number; missed: number }>;
type TechniqueChip = {
  id: string;
  label: string;
  targetLevel: number;
};
type TechniqueFilter = "all" | "kicks" | "hands" | "stances" | "blocks";

const modeConfig: Record<Mode, { label: string; hint: string; icon: React.ReactNode }> = {
  junior: {
    label: "Junior Techniques",
    hint: "Weighted hard for belt-level memorization",
    icon: <Swords className="size-4" />,
  },
  written: {
    label: "Written Terms",
    hint: "Karate basics, history, and sparring rules",
    icon: <GraduationCap className="size-4" />,
  },
  vitals: {
    label: "Vital Points",
    hint: "Numbered self-defense targets",
    icon: <ListChecks className="size-4" />,
  },
  exam: {
    label: "Mock Exam",
    hint: "Only prompts from the brown/black test",
    icon: <Flame className="size-4" />,
  },
};

const techniqueFilters: Array<{ key: TechniqueFilter; label: string }> = [
  { key: "all", label: "All" },
  { key: "kicks", label: "Kicks" },
  { key: "hands", label: "Hands" },
  { key: "stances", label: "Stances" },
  { key: "blocks", label: "Blocks" },
];

function normalize(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/dbl\./g, "double")
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function answerText(answer: Question["answer"]) {
  return Array.isArray(answer) ? answer.join("\n") : answer;
}

function unique(items: string[]) {
  return Array.from(new Set(items));
}

function shuffle<T>(items: T[]) {
  return [...items].sort(() => Math.random() - 0.5);
}

function byLabel<T extends { label: string }>(left: T, right: T) {
  return left.label.localeCompare(right.label);
}

function allTechniqueNames() {
  return unique(juniorLevels.flatMap((level) => level.techniques));
}

function allTechniqueChips() {
  return juniorLevels.flatMap((level, levelIndex) =>
    level.techniques.map((technique, techniqueIndex) => ({
      id: `${levelIndex}-${techniqueIndex}-${normalize(technique)}`,
      label: technique,
      targetLevel: levelIndex,
    })),
  );
}

function matchesTechniqueFilter(chip: TechniqueChip, filter: TechniqueFilter) {
  const label = normalize(chip.label);

  if (filter === "all") return true;
  if (filter === "kicks") return label.includes("kick");
  if (filter === "stances") return label.includes("stance");
  if (filter === "blocks") return label.includes("block");
  if (filter === "hands") {
    return [
      "fist",
      "punch",
      "hand",
      "jab",
      "ridge",
    ].some((term) => label.includes(term));
  }

  return true;
}

function makeTechniqueBank(correct: string[]) {
  const distractors = allTechniqueNames().filter((item) => !correct.includes(item)).slice(
    0,
    Math.max(8, 14 - correct.length),
  );
  return unique([...correct, ...distractors]).sort((left, right) => left.localeCompare(right));
}

function scoreAnswer(question: Question, draft: string) {
  const normalizedDraft = normalize(draft);
  if (!normalizedDraft) return 0;

  if (Array.isArray(question.answer)) {
    const hits = question.answer.filter((item) => normalizedDraft.includes(normalize(item)));
    return hits.length / question.answer.length;
  }

  const expected = normalize(question.answer);
  if (expected === normalizedDraft) return 1;
  if (expected.includes(normalizedDraft) && normalizedDraft.length > 3) return 0.7;
  if (normalizedDraft.includes(expected)) return 1;
  return 0;
}

function getDeck(mode: Mode) {
  const junior = allQuestions.filter((item) => item.category === "junior-techniques");
  const written = allQuestions.filter((item) => ["basics", "history", "sparring"].includes(item.category));
  const vitals = allQuestions.filter((item) => item.category === "vital-points");

  if (mode === "junior") return [...junior, ...junior, ...junior, ...written.slice(0, 12)];
  if (mode === "written") return written;
  if (mode === "vitals") return vitals;
  return mockExamQuestions;
}

function pickQuestion(deck: Question[], stats: Stats, currentId?: string) {
  const weighted = deck.flatMap((question) => {
    const history = stats[question.id];
    const missWeight = history?.missed ? Math.min(6, history.missed + 1) : 1;
    const juniorWeight = question.category === "junior-techniques" ? 2 : 1;
    const weight = missWeight * juniorWeight;
    return Array.from({ length: weight }, () => question);
  });
  const pool = weighted.filter((question) => question.id !== currentId);
  return (pool.length ? pool : weighted)[Math.floor(Math.random() * (pool.length ? pool.length : weighted.length))];
}

const initialJuniorQuestion = allQuestions.find((question) => question.id === "junior-list-0") ?? allQuestions[0];

function DraggableTechnique({
  id,
  label,
  location,
  onClick,
}: Readonly<{
  id: string;
  label: string;
  location: "bank" | "selected";
  onClick: () => void;
}>) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id,
    data: { label, location },
  });

  return (
    <button
      ref={setNodeRef}
      className={cn(
        "touch-none rounded-lg border px-3 py-2 text-left text-sm leading-5 transition",
        location === "selected"
          ? "border-teal-300/40 bg-teal-300/15 py-1.5 text-xs leading-4 text-teal-50"
          : "border-white/10 bg-white/[0.06] py-1.5 text-xs leading-4 text-zinc-200 hover:bg-white/10",
        isDragging && "opacity-60",
      )}
      onClick={onClick}
      style={{ transform: CSS.Translate.toString(transform) }}
      type="button"
      {...listeners}
      {...attributes}
    >
      {label}
    </button>
  );
}

function TechniqueDropZone({
  children,
  className,
  id,
  emptyText,
}: Readonly<{
  children: React.ReactNode;
  className?: string;
  id: string;
  emptyText: string;
}>) {
  const { isOver, setNodeRef } = useDroppable({ id });

  return (
    <div
      ref={setNodeRef}
      className={cn(
        "min-h-20 rounded-lg border border-dashed p-2 transition",
        isOver ? "border-teal-300 bg-teal-300/10" : "border-white/15 bg-black/20",
        className,
      )}
    >
      {children || <p className="px-2 py-4 text-center text-xs text-zinc-500">{emptyText}</p>}
    </div>
  );
}

function TechniqueMatchBoard({
  question,
  onChange,
}: Readonly<{
  question: Question;
  onChange: (value: string) => void;
}>) {
  const correct = useMemo(() => (Array.isArray(question.answer) ? question.answer : [question.answer]), [question.answer]);
  const [selected, setSelected] = useState<string[]>([]);
  const [bank, setBank] = useState<string[]>(() => makeTechniqueBank(correct));
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));

  function sync(nextSelected: string[], nextBank: string[]) {
    setSelected(nextSelected);
    setBank(nextBank);
    onChange(nextSelected.join("\n"));
  }

  function moveToSelected(item: string) {
    if (selected.includes(item)) return;
    sync([...selected, item], bank.filter((bankItem) => bankItem !== item));
  }

  function moveToBank(item: string) {
    sync(
      selected.filter((selectedItem) => selectedItem !== item),
      [...bank, item].sort((left, right) => left.localeCompare(right)),
    );
  }

  function handleDragEnd(event: DragEndEvent) {
    const item = String(event.active.id);
    const overId = event.over?.id;

    if (overId === "technique-selected") moveToSelected(item);
    if (overId === "technique-bank") moveToBank(item);
  }

  return (
    <DndContext id={`single-technique-${question.id}`} sensors={sensors} onDragEnd={handleDragEnd}>
      <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_1fr]">
        <div>
          <div className="mb-2 flex items-center justify-between">
            <p className="text-sm font-semibold uppercase tracking-widest text-zinc-500">Technique Bank</p>
            <p className="text-xs text-zinc-600">Drag or click</p>
          </div>
          <TechniqueDropZone id="technique-bank" emptyText="All choices have been moved.">
            <div className="grid gap-2">
              {bank.map((item) => (
                <DraggableTechnique
                  key={item}
                  id={item}
                  label={item}
                  location="bank"
                  onClick={() => moveToSelected(item)}
                />
              ))}
            </div>
          </TechniqueDropZone>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <p className="text-sm font-semibold uppercase tracking-widest text-teal-300">Drop For This Level</p>
            <p className="text-xs text-zinc-500">
              {selected.length}/{correct.length}
            </p>
          </div>
          <TechniqueDropZone id="technique-selected" emptyText="Drop this belt's techniques here.">
            <div className="grid gap-2">
              {selected.map((item) => (
                <DraggableTechnique
                  key={item}
                  id={item}
                  label={item}
                  location="selected"
                  onClick={() => moveToBank(item)}
                />
              ))}
            </div>
          </TechniqueDropZone>
        </div>
      </div>
    </DndContext>
  );
}

function scoreJuniorAssignments(assignments: Record<number, TechniqueChip[]>) {
  const total = juniorLevels.reduce((sum, level) => sum + level.techniques.length, 0);
  const correct = juniorLevels.reduce((sum, level, levelIndex) => {
    const expected = level.techniques.map(normalize);
    const placed = assignments[levelIndex] ?? [];
    const matched = placed.filter((chip) => expected.includes(normalize(chip.label)) && chip.targetLevel === levelIndex);
    return sum + matched.length;
  }, 0);

  return { correct, total, percent: Math.round((correct / total) * 100) };
}

function FullJuniorTechniqueBoard({
  onGrade,
}: Readonly<{
  onGrade: (correct: boolean) => void;
}>) {
  const [bank, setBank] = useState<TechniqueChip[]>(() => allTechniqueChips().sort(byLabel));
  const [assignments, setAssignments] = useState<Record<number, TechniqueChip[]>>({});
  const [techniqueFilter, setTechniqueFilter] = useState<TechniqueFilter>("all");
  const [techniqueSearch, setTechniqueSearch] = useState("");
  const [revealed, setRevealed] = useState(false);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));
  const boardScore = scoreJuniorAssignments(assignments);
  const visibleBank = bank.filter((chip) => {
    const search = normalize(techniqueSearch);
    return matchesTechniqueFilter(chip, techniqueFilter) && (!search || normalize(chip.label).includes(search));
  });

  function resetBoard() {
    setBank(shuffle(allTechniqueChips()));
    setAssignments({});
    setRevealed(false);
  }

  function removeChip(chipId: string) {
    const allPlaced = Object.values(assignments).flat();
    const chip = allPlaced.find((item) => item.id === chipId);
    if (!chip) return;

    setAssignments((current) =>
      Object.fromEntries(
        Object.entries(current).map(([levelIndex, chips]) => [
          levelIndex,
          chips.filter((item) => item.id !== chipId),
        ]),
      ) as Record<number, TechniqueChip[]>,
    );
    setBank((current) => [...current, chip].sort(byLabel));
  }

  function placeChip(chipId: string, levelIndex: number) {
    const chip = bank.find((item) => item.id === chipId) ?? Object.values(assignments).flat().find((item) => item.id === chipId);
    if (!chip) return;

    setBank((current) => current.filter((item) => item.id !== chipId));
    setAssignments((current) => {
      const next = Object.fromEntries(
        Object.entries(current).map(([key, chips]) => [key, chips.filter((item) => item.id !== chipId)]),
      ) as Record<number, TechniqueChip[]>;
      next[levelIndex] = [...(next[levelIndex] ?? []), chip];
      return next;
    });
  }

  function handleDragEnd(event: DragEndEvent) {
    const chipId = String(event.active.id);
    const overId = String(event.over?.id ?? "");

    if (overId === "junior-technique-bank") removeChip(chipId);
    if (overId.startsWith("junior-level-")) placeChip(chipId, Number(overId.replace("junior-level-", "")));
  }

  return (
    <DndContext id="junior-technique-board" sensors={sensors} onDragEnd={handleDragEnd}>
      <div className="flex h-full min-h-0 flex-col">
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-300">Junior Techniques</p>
          <h2 className="mt-1 max-w-3xl text-2xl font-semibold leading-tight text-white xl:text-3xl">
            Drag each technique into its belt level.
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2 text-right">
            <div className="text-2xl font-bold text-teal-300">{boardScore.percent}%</div>
            <div className="text-xs uppercase tracking-widest text-zinc-500">
              {boardScore.correct}/{boardScore.total} placed
            </div>
          </div>
          <button
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-emerald-400 px-4 text-sm font-semibold text-zinc-950 hover:bg-emerald-300"
            onClick={() => onGrade(boardScore.percent === 100)}
            type="button"
          >
            <Check className="size-4" />
            Grade
          </button>
          <button
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-white/10 px-4 text-sm font-semibold text-white hover:bg-white/15"
            onClick={resetBoard}
            type="button"
          >
            <RotateCcw className="size-4" />
            Reset
          </button>
          <MovingBorderButton className="h-11" onClick={() => setRevealed(true)}>
            <Eye className="size-4" />
            Reveal
          </MovingBorderButton>
        </div>
      </div>

      <div className="mt-3 grid h-full min-h-0 flex-1 gap-4 overflow-hidden lg:grid-cols-[minmax(0,1fr)_minmax(360px,440px)]">
        <section className="flex min-h-0 flex-col">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">Belt Levels</p>
            <p className="text-xs text-zinc-600">{juniorLevels.length} levels</p>
          </div>
          <div
            aria-label="Scrollable belt levels"
            className="grid h-full min-h-0 flex-1 content-start gap-2 overflow-y-auto overscroll-contain pr-1"
            role="region"
          >
          {juniorLevels.map((level, levelIndex) => {
            const chips = assignments[levelIndex] ?? [];
            const expected = level.techniques.map(normalize);

            return (
              <div
                key={level.belt}
                className="grid grid-cols-[150px_minmax(0,1fr)] gap-2 rounded-lg border border-white/10 bg-white/[0.035] p-1.5 sm:grid-cols-[220px_minmax(0,1fr)] 2xl:grid-cols-[300px_minmax(0,1fr)]"
              >
                <div className="rounded-lg bg-black/20 px-3 py-2">
                  <h3 className="text-xs font-semibold uppercase leading-4 tracking-widest text-teal-200">
                    {level.belt}
                  </h3>
                  <span className="mt-3 inline-flex shrink-0 rounded-full bg-black/40 px-2 py-1 text-[11px] text-zinc-400">
                    {chips.length}/{level.techniques.length}
                  </span>
                </div>
                <div className="min-w-0">
                  <TechniqueDropZone id={`junior-level-${levelIndex}`} emptyText="Drop techniques for this belt here." className="min-h-12">
                    <div className="grid gap-1.5">
                      {chips.map((chip) => {
                        const isCorrect = expected.includes(normalize(chip.label)) && chip.targetLevel === levelIndex;
                        return (
                          <div key={chip.id} className="relative">
                            <DraggableTechnique
                              id={chip.id}
                              label={chip.label}
                              location="selected"
                              onClick={() => removeChip(chip.id)}
                            />
                            {revealed && (
                              <span
                                className={cn(
                                  "absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-bold",
                                  isCorrect ? "text-emerald-300" : "text-rose-300",
                                )}
                              >
                                {isCorrect ? "OK" : "MOVE"}
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </TechniqueDropZone>
                  {revealed && (
                    <div className="mt-2 rounded-lg bg-black/25 p-2">
                      <p className="text-[10px] font-semibold uppercase tracking-widest text-amber-200">Correct List</p>
                      <ol className="mt-1 list-decimal space-y-0.5 pl-4 text-xs leading-4 text-zinc-300">
                        {level.techniques.map((technique, techniqueIndex) => (
                          <li key={`${technique}-${techniqueIndex}`}>{technique}</li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
          </div>
        </section>

        <section className="flex min-h-0 flex-col overflow-hidden">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">Technique List</p>
            <p className="text-xs text-zinc-600">
              {visibleBank.length}/{bank.length} showing
            </p>
          </div>
          <div className="mb-2 space-y-2">
            <label className="relative block">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-500" />
              <input
                aria-label="Search techniques"
                className="h-10 w-full rounded-lg border border-white/10 bg-black/25 pl-9 pr-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-teal-300/60"
                onChange={(event) => setTechniqueSearch(event.target.value)}
                placeholder="Search techniques"
                type="search"
                value={techniqueSearch}
              />
            </label>
            <div className="grid grid-cols-5 gap-1">
              {techniqueFilters.map((filter) => (
                <button
                  key={filter.key}
                  className={cn(
                    "h-8 rounded-lg border px-2 text-xs font-semibold transition",
                    techniqueFilter === filter.key
                      ? "border-teal-300 bg-teal-300 text-zinc-950"
                      : "border-white/10 bg-white/[0.04] text-zinc-400 hover:bg-white/10",
                  )}
                  onClick={() => setTechniqueFilter(filter.key)}
                  type="button"
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
          <TechniqueDropZone id="junior-technique-bank" emptyText="Every technique has been placed." className="min-h-0 flex-1 overflow-hidden">
            <div
              aria-label="Scrollable technique list"
              className="grid h-full gap-1.5 overflow-y-auto overscroll-contain pr-1 sm:grid-cols-2 lg:grid-cols-1"
              role="region"
            >
              {visibleBank.map((chip) => (
                <DraggableTechnique
                  key={chip.id}
                  id={chip.id}
                  label={chip.label}
                  location="bank"
                  onClick={() => undefined}
                />
              ))}
              {!visibleBank.length && bank.length > 0 && (
                <p className="rounded-lg border border-white/10 bg-black/20 px-3 py-6 text-center text-xs text-zinc-500">
                  No techniques match this search.
                </p>
              )}
            </div>
          </TechniqueDropZone>
        </section>
      </div>
      </div>
    </DndContext>
  );
}

export default function Home() {
  const [mode, setMode] = useState<Mode>("junior");
  const [navCollapsed, setNavCollapsed] = useState(false);
  const [stats, setStats] = useState<Stats>({});
  const [question, setQuestion] = useState<Question>(initialJuniorQuestion);
  const [draft, setDraft] = useState("");
  const [revealed, setRevealed] = useState(false);

  const deck = useMemo(() => getDeck(mode), [mode]);
  const progress = useMemo(() => {
    const entries = Object.entries(stats);
    const seen = entries.reduce((sum, [, item]) => sum + item.seen, 0);
    const correct = entries.reduce((sum, [, item]) => sum + item.correct, 0);
    const missed = entries.reduce((sum, [, item]) => sum + item.missed, 0);
    return { seen, correct, missed, percent: seen ? Math.round((correct / seen) * 100) : 0 };
  }, [stats]);
  const autoScore = Math.round(scoreAnswer(question, draft) * 100);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const saved = window.localStorage.getItem("karate-study-stats");
      if (saved) setStats(JSON.parse(saved) as Stats);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    window.localStorage.setItem("karate-study-stats", JSON.stringify(stats));
  }, [stats]);

  function next(nextMode = mode) {
    const nextDeck = getDeck(nextMode);
    setQuestion(pickQuestion(nextDeck, stats, question.id));
    setDraft("");
    setRevealed(false);
  }

  function grade(correct: boolean) {
    setStats((current) => {
      const item = current[question.id] ?? { seen: 0, correct: 0, missed: 0 };
      return {
        ...current,
        [question.id]: {
          seen: item.seen + 1,
          correct: item.correct + (correct ? 1 : 0),
          missed: correct ? Math.max(0, item.missed - 1) : item.missed + 1,
        },
      };
    });
    next();
  }

  function gradeJuniorBoard(correct: boolean) {
    const boardId = "junior-full-board";
    setStats((current) => {
      const item = current[boardId] ?? { seen: 0, correct: 0, missed: 0 };
      return {
        ...current,
        [boardId]: {
          seen: item.seen + 1,
          correct: item.correct + (correct ? 1 : 0),
          missed: correct ? Math.max(0, item.missed - 1) : item.missed + 1,
        },
      };
    });
  }

  function changeMode(nextMode: Mode) {
    setMode(nextMode);
    const nextQuestion = pickQuestion(getDeck(nextMode), stats, question.id);
    setQuestion(nextQuestion);
    setDraft("");
    setRevealed(false);
  }

  return (
    <main className="relative h-screen overflow-hidden bg-zinc-950 text-zinc-50">
      <BackgroundBeams />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(9,9,11,0.35),#09090b_72%)]" />

      <section className="relative mx-auto flex h-screen w-full max-w-[1880px] flex-col px-3 py-2 sm:px-4">
        <header className="flex flex-col gap-2 border-b border-white/10 pb-2 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-300">Cypress Warriors Study Dojo</p>
            <h1 className="mt-1 max-w-3xl text-2xl font-bold tracking-tight text-white xl:text-3xl">
              Brown and black belt test trainer
            </h1>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            {[
              ["Seen", progress.seen],
              ["Accuracy", `${progress.percent}%`],
              ["Misses", progress.missed],
            ].map(([label, value]) => (
              <div key={label} className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2">
                <div className="text-xl font-bold text-white">{value}</div>
                <div className="text-xs uppercase tracking-widest text-zinc-400">{label}</div>
              </div>
            ))}
          </div>
        </header>

        <div
          className={cn(
            "grid min-h-0 flex-1 gap-3 py-2",
            navCollapsed ? "lg:grid-cols-[64px_1fr]" : "lg:grid-cols-[248px_1fr]",
          )}
        >
          <aside className="min-h-0">
            <CardSpotlight className="sticky top-2 p-2">
              <button
                aria-label={navCollapsed ? "Expand navigation" : "Collapse navigation"}
                className={cn(
                  "mb-2 flex h-10 w-full items-center gap-2 rounded-lg border border-white/10 px-3 text-sm font-semibold text-zinc-200 hover:bg-white/10",
                  navCollapsed && "justify-center px-0",
                )}
                onClick={() => setNavCollapsed((current) => !current)}
                title={navCollapsed ? "Expand navigation" : "Collapse navigation"}
                type="button"
              >
                {navCollapsed ? <PanelLeftOpen className="size-4" /> : <PanelLeftClose className="size-4" />}
                {!navCollapsed && <span>Collapse</span>}
              </button>
              <div className="space-y-2">
                {(Object.keys(modeConfig) as Mode[]).map((key) => (
                  <button
                    key={key}
                    className={cn(
                      "flex h-12 w-full items-center gap-3 rounded-lg px-3 text-left transition",
                      navCollapsed && "justify-center px-0",
                      mode === key ? "bg-teal-400 text-zinc-950" : "text-zinc-200 hover:bg-white/10",
                    )}
                    aria-label={modeConfig[key].label}
                    onClick={() => changeMode(key)}
                    title={modeConfig[key].label}
                    type="button"
                  >
                    {modeConfig[key].icon}
                    {!navCollapsed && <span>
                      <span className="block text-sm font-semibold">{modeConfig[key].label}</span>
                      <span className={cn("block text-xs", mode === key ? "text-zinc-800" : "text-zinc-500")}>
                        {modeConfig[key].hint}
                      </span>
                    </span>}
                  </button>
                ))}
              </div>

            {!navCollapsed && <div className="mt-3 rounded-lg border border-white/10 bg-white/[0.025] p-3">
              <h2 className="text-sm font-semibold uppercase tracking-widest text-zinc-400">Junior Ladder</h2>
              <div className="mt-3 space-y-1.5">
                {juniorLevels.map((level, index) => (
                  <div key={level.belt} className="flex items-center gap-2 rounded-lg bg-white/[0.04] px-2 py-1.5">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-[11px] text-teal-300">
                      {index + 1}
                    </span>
                    <span className="text-xs text-zinc-200">{level.belt}</span>
                  </div>
                ))}
              </div>
            </div>}
            </CardSpotlight>
          </aside>

          <div className={cn("grid min-h-0 gap-5", mode !== "junior" && "xl:grid-cols-[1fr_360px]")}>
            <CardSpotlight className={cn("min-h-0 p-4", mode === "junior" ? "h-full overflow-hidden" : "min-h-[560px]")}>
              {mode === "junior" ? (
                <FullJuniorTechniqueBoard onGrade={gradeJuniorBoard} />
              ) : (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="rounded-full border border-teal-300/30 bg-teal-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-teal-200">
                      {question.category.replace("-", " ")}
                    </span>
                    <button
                      className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm text-zinc-300 hover:bg-white/10"
                      onClick={() => next()}
                      type="button"
                    >
                      <Shuffle className="size-4" />
                      Skip
                    </button>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={question.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -16 }}
                      transition={{ duration: 0.2 }}
                      className="mt-10"
                    >
                      <p className="text-lg text-zinc-400">Prompt</p>
                      <h2 className="mt-3 text-3xl font-semibold leading-tight text-white sm:text-5xl">
                        {question.prompt}
                      </h2>

                      {question.type === "technique-match" ? (
                        <TechniqueMatchBoard question={question} onChange={setDraft} />
                      ) : question.type === "truefalse" ? (
                        <div className="mt-8 grid gap-3 sm:grid-cols-2">
                          {["True", "False"].map((choice) => (
                            <MovingBorderButton key={choice} onClick={() => setDraft(choice)}>
                              {choice}
                            </MovingBorderButton>
                          ))}
                        </div>
                      ) : (
                        <textarea
                          className="mt-8 min-h-40 w-full resize-y rounded-lg border border-white/10 bg-black/30 p-4 text-base leading-7 text-white outline-none transition placeholder:text-zinc-600 focus:border-teal-300/60"
                          onChange={(event) => setDraft(event.target.value)}
                          placeholder={
                            Array.isArray(question.answer)
                              ? "Type the list from memory. Separate items with commas or new lines."
                              : "Type your answer from memory."
                          }
                          value={draft}
                        />
                      )}

                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <MovingBorderButton onClick={() => setRevealed(true)}>
                          <Eye className="size-4" />
                          Reveal Answer
                        </MovingBorderButton>
                        <button
                          className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-emerald-400 px-5 text-sm font-semibold text-zinc-950 hover:bg-emerald-300"
                          onClick={() => grade(true)}
                          type="button"
                        >
                          <Check className="size-4" />
                          I knew it
                        </button>
                        <button
                          className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-rose-500 px-5 text-sm font-semibold text-white hover:bg-rose-400"
                          onClick={() => grade(false)}
                          type="button"
                        >
                          <X className="size-4" />
                          Drill again
                        </button>
                        <span className="text-sm text-zinc-500">Auto match: {autoScore}%</span>
                      </div>

                      {revealed && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          className="mt-7 overflow-hidden rounded-lg border border-amber-300/20 bg-amber-300/10 p-5"
                        >
                          <p className="text-sm font-semibold uppercase tracking-widest text-amber-200">Answer</p>
                          <pre className="mt-3 whitespace-pre-wrap font-sans text-lg leading-8 text-white">
                            {answerText(question.answer)}
                          </pre>
                        </motion.div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </>
              )}
            </CardSpotlight>

            {mode !== "junior" && <div className="space-y-5">
              <CardSpotlight className="p-5">
                <h2 className="text-lg font-semibold text-white">How to use this</h2>
                <div className="mt-4 space-y-3 text-sm leading-6 text-zinc-400">
                  <p>Stay in Junior Techniques and drag the correct techniques into each belt level until the groupings feel automatic.</p>
                  <p>Missed cards are weighted higher. The auto match helps, but use the reveal button when you want the exact answer list.</p>
                </div>
              </CardSpotlight>

              <CardSpotlight className="p-5">
                <h2 className="text-lg font-semibold text-white">Current Deck</h2>
                <div className="mt-4 flex items-end gap-3">
                  <span className="text-5xl font-bold text-teal-300">{deck.length}</span>
                  <span className="pb-2 text-sm uppercase tracking-widest text-zinc-500">weighted cards</span>
                </div>
                <button
                  className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-white/10 text-sm font-semibold text-zinc-200 hover:bg-white/10"
                  onClick={() => {
                    setStats({});
                    window.localStorage.removeItem("karate-study-stats");
                  }}
                  type="button"
                >
                  <RotateCcw className="size-4" />
                  Reset Stats
                </button>
              </CardSpotlight>
            </div>}
          </div>
        </div>
      </section>
    </main>
  );
}
