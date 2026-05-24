import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  Brain,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  FileText,
  Plus,
  RotateCcw,
  Scale,
  Sparkles,
  Target,
  Trash2,
} from "lucide-react";

const initialAlternatives = [
  "Внедрить готовую LMS-платформу",
  "Разработать собственный внутренний сервис",
  "Запустить пилот на no-code решении",
];

const initialCriteria = [
  { name: "Стоимость внедрения", weight: 25 },
  { name: "Скорость запуска", weight: 25 },
  { name: "Масштабируемость", weight: 25 },
  { name: "Принятие пользователями", weight: 25 },
];

const caseText = {
  title: "Выбор цифрового решения для корпоративного обучения",
  role: "Вы руководитель учебного проекта в компании среднего размера.",
  situation:
    "Компания хочет запустить программу обучения сотрудников. Сейчас обучение проводится нерегулярно: часть материалов хранится в облаке, часть отправляется в чатах, результаты почти не отслеживаются. Руководство просит предложить решение, которое можно запустить в течение 2 месяцев. Бюджет ограничен, но важно, чтобы сотрудники действительно пользовались системой.",
  constraints: [
    "Срок запуска: до 2 месяцев",
    "Бюджет ограничен, но точная сумма пока не утверждена",
    "В компании есть сотрудники с разным уровнем цифровой грамотности",
    "Руководству важны отчеты о прохождении обучения",
    "Команда разработки перегружена текущими задачами",
  ],
};

const newInput =
  "Через неделю после первичного анализа финансовый директор сообщил, что бюджет на запуск будет сокращен на 35%, но срок внедрения остается прежним. Кроме того, HR-директор настаивает, что решение должно быть понятно сотрудникам без дополнительного обучения.";

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function scoreToLabel(score) {
  if (score >= 13) return "продвинутый уровень";
  if (score >= 8) return "базовый уровень";
  return "начальный уровень";
}

function Card({ children, className = "" }) {
  return (
    <div className={`rounded-3xl border border-slate-200 bg-white shadow-sm ${className}`}>
      {children}
    </div>
  );
}

function SectionTitle({ icon: Icon, title, subtitle }) {
  return (
    <div className="flex items-start gap-3">
      <div className="rounded-2xl bg-slate-100 p-2 text-slate-700">
        <Icon size={20} />
      </div>
      <div>
        <h2 className="text-xl font-semibold text-slate-950">{title}</h2>
        {subtitle && <p className="mt-1 text-sm leading-6 text-slate-500">{subtitle}</p>}
      </div>
    </div>
  );
}

function TextArea({ value, onChange, placeholder, rows = 5 }) {
  return (
    <textarea
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      rows={rows}
      className="w-full resize-none rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-slate-800 outline-none transition focus:border-slate-400 focus:ring-4 focus:ring-slate-100"
    />
  );
}

function Input({ value, onChange, placeholder }) {
  return (
    <input
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-slate-400 focus:ring-4 focus:ring-slate-100"
    />
  );
}

export default function DecisionAITrainerPrototype() {
  const [step, setStep] = useState(0);
  const [selfLevel, setSelfLevel] = useState(3);
  const [selfText, setSelfText] = useState(
    "Обычно принимаю решения на основе опыта и обсуждения с коллегами, но не всегда явно фиксирую критерии выбора."
  );
  const [problem, setProblem] = useState(
    "Нужно выбрать цифровое решение для запуска корпоративного обучения в короткий срок при ограниченном бюджете и разном уровне цифровой готовности сотрудников."
  );
  const [goal, setGoal] = useState(
    "Запустить понятную и устойчивую систему обучения, которая позволит сотрудникам проходить материалы, а руководству видеть прогресс."
  );
  const [alternatives, setAlternatives] = useState(initialAlternatives);
  const [criteria, setCriteria] = useState(initialCriteria);
  const [matrix, setMatrix] = useState(() => {
    const values = {};
    initialAlternatives.forEach((_, i) => {
      initialCriteria.forEach((__, j) => {
        const preset = [
          [3, 3, 5, 4],
          [1, 2, 5, 3],
          [5, 5, 2, 3],
        ];
        values[`${i}-${j}`] = preset[i]?.[j] ?? 3;
      });
    });
    return values;
  });
  const [risks, setRisks] = useState(
    "Главные риски: сотрудники могут не принять сложную систему; разработка собственного решения может сорвать сроки; no-code пилот может оказаться недостаточно масштабируемым."
  );
  const [rationale, setRationale] = useState(
    "По расчету и ограничениям кейса наиболее реалистичным выглядит no-code пилот: он быстрее и дешевле, но его нужно проектировать как временное решение с критериями перехода на более устойчивую платформу."
  );
  const [revision, setRevision] = useState(
    "После сокращения бюджета я бы усилила выбор no-code пилота, но добавила бы обязательное условие: провести быстрый UX-тест с 5-7 сотрудниками и заранее определить, какие данные нужно собирать для отчета руководству."
  );

  const steps = [
    { title: "Самооценка", icon: Target },
    { title: "Кейс", icon: ClipboardList },
    { title: "Проблема", icon: Brain },
    { title: "Альтернативы", icon: FileText },
    { title: "Критерии", icon: Scale },
    { title: "Матрица", icon: CheckCircle2 },
    { title: "Анализ", icon: Sparkles },
    { title: "Адаптация", icon: AlertTriangle },
    { title: "Итог", icon: FileText },
  ];

  const weightSum = useMemo(
    () => criteria.reduce((sum, criterion) => sum + Number(criterion.weight || 0), 0),
    [criteria]
  );

  const normalizedWeights = useMemo(() => {
    const safeSum = weightSum || 1;
    return criteria.map((criterion) => Number(criterion.weight || 0) / safeSum);
  }, [criteria, weightSum]);

  const totals = useMemo(() => {
    return alternatives.map((alternative, i) => {
      const total = criteria.reduce((sum, _, j) => {
        const value = Number(matrix[`${i}-${j}`] || 0);
        return sum + value * normalizedWeights[j];
      }, 0);
      return { alternative, total: Number(total.toFixed(2)) };
    });
  }, [alternatives, criteria, matrix, normalizedWeights]);

  const best = useMemo(() => {
    return totals.reduce((acc, item) => (item.total > acc.total ? item : acc), totals[0] || { total: 0 });
  }, [totals]);

  const rubric = useMemo(() => {
    const checks = [
      {
        name: "Постановка проблемы",
        value: problem.trim().length >= 90 ? 2 : problem.trim().length >= 40 ? 1 : 0,
        hint: "Проблема должна быть сформулирована как решение, которое нужно принять, а не как пересказ кейса.",
      },
      {
        name: "Цель решения",
        value: goal.trim().length >= 70 ? 2 : goal.trim().length >= 30 ? 1 : 0,
        hint: "Цель помогает понять, какие критерии действительно важны.",
      },
      {
        name: "Альтернативность",
        value: alternatives.filter((item) => item.trim()).length >= 3 ? 2 : alternatives.filter((item) => item.trim()).length >= 2 ? 1 : 0,
        hint: "Для структурированного выбора желательно рассмотреть не менее трех реалистичных вариантов.",
      },
      {
        name: "Критериальность",
        value: criteria.filter((item) => item.name.trim()).length >= 4 ? 2 : criteria.filter((item) => item.name.trim()).length >= 3 ? 1 : 0,
        hint: "Критерии должны быть связаны с целью, ограничениями и последствиями решения.",
      },
      {
        name: "Работа с весами",
        value: weightSum === 100 ? 2 : Math.abs(weightSum - 100) <= 10 ? 1 : 0,
        hint: "Сумма весов должна быть равна 100%, чтобы сравнение было интерпретируемым.",
      },
      {
        name: "Учет рисков",
        value: risks.trim().length >= 120 ? 2 : risks.trim().length >= 50 ? 1 : 0,
        hint: "Важно показать, какие ограничения и нежелательные последствия могут изменить выбор.",
      },
      {
        name: "Интерпретация расчета",
        value: rationale.trim().length >= 140 ? 2 : rationale.trim().length >= 60 ? 1 : 0,
        hint: "Расчет не заменяет решение. Нужно объяснить, согласны ли вы с итогом модели и почему.",
      },
      {
        name: "Адаптация к новой информации",
        value: revision.trim().length >= 140 ? 2 : revision.trim().length >= 60 ? 1 : 0,
        hint: "Сильное решение можно пересмотреть при изменении условий, не разрушая логику выбора.",
      },
    ];
    const total = checks.reduce((sum, item) => sum + item.value, 0);
    return { checks, total, label: scoreToLabel(total) };
  }, [problem, goal, alternatives, criteria, weightSum, risks, rationale, revision]);

  const aiFeedback = useMemo(() => {
    const weak = rubric.checks.filter((item) => item.value < 2).slice(0, 3);
    const strong = rubric.checks.filter((item) => item.value === 2).slice(0, 3);
    return {
      strong,
      weak,
      summary:
        rubric.total >= 13
          ? "Решение выглядит структурированным: видны проблема, критерии, расчет и интерпретация. Следующий шаг — проверить устойчивость выбора при изменении весов."
          : rubric.total >= 8
          ? "Основа решения уже есть, но некоторые элементы требуют уточнения. Усильте связь между целью, критериями, весами и итоговой аргументацией."
          : "Решение пока больше похоже на интуитивный выбор. Нужно явнее сформулировать проблему, альтернативы, критерии и риски.",
    };
  }, [rubric]);

  const setAlternative = (index, value) => {
    setAlternatives((items) => items.map((item, i) => (i === index ? value : item)));
  };

  const addAlternative = () => setAlternatives((items) => [...items, ""]);

  const removeAlternative = (index) => {
    setAlternatives((items) => items.filter((_, i) => i !== index));
  };

  const setCriterion = (index, patch) => {
    setCriteria((items) => items.map((item, i) => (i === index ? { ...item, ...patch } : item)));
  };

  const addCriterion = () => setCriteria((items) => [...items, { name: "", weight: 0 }]);

  const removeCriterion = (index) => {
    setCriteria((items) => items.filter((_, i) => i !== index));
  };

  const setCell = (i, j, value) => {
    setMatrix((prev) => ({ ...prev, [`${i}-${j}`]: clamp(Number(value), 1, 5) }));
  };

  const resetDemo = () => {
    setStep(0);
    setSelfLevel(3);
    setSelfText("Обычно принимаю решения на основе опыта и обсуждения с коллегами, но не всегда явно фиксирую критерии выбора.");
    setProblem("Нужно выбрать цифровое решение для запуска корпоративного обучения в короткий срок при ограниченном бюджете и разном уровне цифровой готовности сотрудников.");
    setGoal("Запустить понятную и устойчивую систему обучения, которая позволит сотрудникам проходить материалы, а руководству видеть прогресс.");
    setAlternatives(initialAlternatives);
    setCriteria(initialCriteria);
    const values = {};
    initialAlternatives.forEach((_, i) => {
      initialCriteria.forEach((__, j) => {
        const preset = [
          [3, 3, 5, 4],
          [1, 2, 5, 3],
          [5, 5, 2, 3],
        ];
        values[`${i}-${j}`] = preset[i]?.[j] ?? 3;
      });
    });
    setMatrix(values);
    setRisks("Главные риски: сотрудники могут не принять сложную систему; разработка собственного решения может сорвать сроки; no-code пилот может оказаться недостаточно масштабируемым.");
    setRationale("По расчету и ограничениям кейса наиболее реалистичным выглядит no-code пилот: он быстрее и дешевле, но его нужно проектировать как временное решение с критериями перехода на более устойчивую платформу.");
    setRevision("После сокращения бюджета я бы усилила выбор no-code пилота, но добавила бы обязательное условие: провести быстрый UX-тест с 5-7 сотрудниками и заранее определить, какие данные нужно собирать для отчета руководству.");
  };

  const renderStep = () => {
    if (step === 0) {
      return (
        <Card className="p-6">
          <SectionTitle
            icon={Target}
            title="Самооценка"
           subtitle=""
          />
          <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_320px]">
            <div>
              <label className="text-sm font-medium text-slate-700">Как вы обычно принимаете сложные профессиональные решения?</label>
              <div className="mt-2">
                <TextArea value={selfText} onChange={setSelfText} rows={7} />
              </div>
            </div>
            <div className="rounded-3xl bg-slate-50 p-5">
              <div className="text-sm font-medium text-slate-700">Самооценка структурированности</div>
              <div className="mt-6 flex items-end gap-2">
                {[1, 2, 3, 4, 5].map((item) => (
                  <button
                    key={item}
                    onClick={() => setSelfLevel(item)}
                    className={`flex h-16 flex-1 items-center justify-center rounded-2xl border text-sm font-semibold transition ${
                      selfLevel >= item
                        ? "border-slate-900 bg-slate-900 text-white"
                        : "border-slate-200 bg-white text-slate-500 hover:bg-slate-100"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-500">
                1 — чаще интуитивно, 5 — системно: проблема, критерии, альтернативы, риски, проверка решения.
              </p>
            </div>
          </div>
        </Card>
      );
    }

    if (step === 1) {
      return (
        <Card className="p-6">
          <SectionTitle
            icon={ClipboardList}
            title="Пример кейса"
           subtitle=""
          />
          <div className="mt-6 rounded-3xl bg-slate-950 p-6 text-white">
            <div className="text-sm text-slate-300">{caseText.role}</div>
            <h3 className="mt-2 text-2xl font-semibold">{caseText.title}</h3>
            <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-200">{caseText.situation}</p>
          </div>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {caseText.constraints.map((item) => (
              <div key={item} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                {item}
              </div>
            ))}
          </div>
        </Card>
      );
    }

    if (step === 2) {
      return (
        <Card className="p-6">
          <SectionTitle
            icon={Brain}
            title="Постановка проблемы и цели"
            subtitle=""
          />
          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            <div>
              <label className="text-sm font-medium text-slate-700">Сформулируйте проблему решения</label>
              <div className="mt-2">
                <TextArea value={problem} onChange={setProblem} rows={8} />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Сформулируйте цель решения</label>
              <div className="mt-2">
                <TextArea value={goal} onChange={setGoal} rows={8} />
              </div>
            </div>
          </div>
          <div className="mt-5 rounded-2xl bg-blue-50 p-4 text-sm leading-6 text-blue-900">
            AI-подсказка: хорошая проблема отвечает на вопрос «какой выбор нужно сделать?», а цель объясняет, по каким основаниям этот выбор будет считаться успешным.
          </div>
        </Card>
      );
    }

    if (step === 3) {
      return (
        <Card className="p-6">
          <SectionTitle
            icon={FileText}
            title="Альтернативы"
            subtitle=""
          />
          <div className="mt-6 space-y-3">
            {alternatives.map((alternative, index) => (
              <div key={index} className="flex gap-2">
                <Input value={alternative} onChange={(value) => setAlternative(index, value)} placeholder={`Альтернатива ${index + 1}`} />
                <button
                  onClick={() => removeAlternative(index)}
                  className="rounded-2xl border border-slate-200 px-4 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
                  aria-label="Удалить альтернативу"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
          <button
            onClick={addAlternative}
            className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-700"
          >
            <Plus size={18} /> Добавить альтернативу
          </button>
        </Card>
      );
    }

    if (step === 4) {
      return (
        <Card className="p-6">
          <SectionTitle
            icon={Scale}
            title="Критерии и веса"
            subtitle=""
          />
          <div className="mt-6 space-y-4">
            {criteria.map((criterion, index) => (
              <div key={index} className="grid gap-3 rounded-3xl border border-slate-200 p-4 md:grid-cols-[1fr_260px_48px]">
                <Input value={criterion.name} onChange={(value) => setCriterion(index, { name: value })} placeholder={`Критерий ${index + 1}`} />
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>Вес</span>
                    <span>{criterion.weight}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={criterion.weight}
                    onChange={(event) => setCriterion(index, { weight: Number(event.target.value) })}
                    className="mt-3 w-full accent-slate-900"
                  />
                </div>
                <button
                  onClick={() => removeCriterion(index)}
                  className="rounded-2xl border border-slate-200 px-4 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
                  aria-label="Удалить критерий"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              onClick={addCriterion}
              className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-700"
            >
              <Plus size={18} /> Добавить критерий
            </button>
            <div
              className={`rounded-2xl px-4 py-3 text-sm font-medium ${
                weightSum === 100 ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-800"
              }`}
            >
              Сумма весов: {weightSum}%. {weightSum === 100 ? "Готово." : "Желательно довести до 100%."}
            </div>
          </div>
        </Card>
      );
    }

    if (step === 5) {
      return (
        <Card className="p-6">
          <SectionTitle
            icon={CheckCircle2}
            title="Взвешенная матрица решений"
            subtitle="Оцените каждую альтернативу по каждому критерию от 1 до 5. Система рассчитает итоговый балл с учетом весов."
          />
          <div className="mt-6 overflow-x-auto rounded-3xl border border-slate-200">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="min-w-[230px] px-4 py-3 text-left font-semibold text-slate-700">Альтернатива</th>
                  {criteria.map((criterion, j) => (
                    <th key={j} className="min-w-[160px] px-4 py-3 text-left font-semibold text-slate-700">
                      <div>{criterion.name || `Критерий ${j + 1}`}</div>
                      <div className="text-xs font-normal text-slate-400">вес {criterion.weight}%</div>
                    </th>
                  ))}
                  <th className="min-w-[120px] px-4 py-3 text-left font-semibold text-slate-700">Итог</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {alternatives.map((alternative, i) => (
                  <tr key={i}>
                    <td className="px-4 py-3 font-medium text-slate-800">{alternative || `Альтернатива ${i + 1}`}</td>
                    {criteria.map((_, j) => (
                      <td key={j} className="px-4 py-3">
                        <select
                          value={matrix[`${i}-${j}`] || 3}
                          onChange={(event) => setCell(i, j, event.target.value)}
                          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none focus:border-slate-400"
                        >
                          {[1, 2, 3, 4, 5].map((value) => (
                            <option key={value} value={value}>
                              {value}
                            </option>
                          ))}
                        </select>
                      </td>
                    ))}
                    <td className="px-4 py-3 text-lg font-semibold text-slate-950">
                      {totals[i]?.total ?? 0}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-5 rounded-3xl bg-emerald-50 p-5 text-sm leading-6 text-emerald-900">
            По текущей модели лидирует: <b>{best?.alternative}</b> с итоговым баллом <b>{best?.total}</b>. На следующем шаге важно не просто принять этот результат, а интерпретировать его.
          </div>
        </Card>
      );
    }

    if (step === 6) {
      return (
        <Card className="p-6">
          <SectionTitle
            icon={Sparkles}
            title="Анализ"
            subtitle=""
          />
          <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_360px]">
            <div className="space-y-5">
              <div>
                <label className="text-sm font-medium text-slate-700">Какие риски вы учитываете?</label>
                <div className="mt-2">
                  <TextArea value={risks} onChange={setRisks} rows={6} />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Интерпретируйте результат матрицы</label>
                <div className="mt-2">
                  <TextArea value={rationale} onChange={setRationale} rows={7} />
                </div>
              </div>
            </div>
            <div className="rounded-3xl bg-slate-950 p-5 text-white">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-200">
                <Sparkles size={18} /> AI-наставник
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-300">{aiFeedback.summary}</p>
              {aiFeedback.strong.length > 0 && (
                <div className="mt-5">
                  <div className="text-xs font-semibold uppercase tracking-wide text-emerald-300">Сильные стороны</div>
                  <div className="mt-2 space-y-2">
                    {aiFeedback.strong.map((item) => (
                      <div key={item.name} className="rounded-2xl bg-white/10 p-3 text-sm text-slate-100">
                        {item.name}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {aiFeedback.weak.length > 0 && (
                <div className="mt-5">
                  <div className="text-xs font-semibold uppercase tracking-wide text-amber-300">Что усилить</div>
                  <div className="mt-2 space-y-2">
                    {aiFeedback.weak.map((item) => (
                      <div key={item.name} className="rounded-2xl bg-white/10 p-3 text-sm leading-6 text-slate-100">
                        <b>{item.name}.</b> {item.hint}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </Card>
      );
    }

    if (step === 7) {
      return (
        <Card className="p-6">
          <SectionTitle
            icon={AlertTriangle}
            title="Адаптация решения"
            subtitle=""
          />
          <div className="mt-6 rounded-3xl bg-amber-50 p-5 text-sm leading-7 text-amber-950">
            <b>Новая информация:</b> {newInput}
          </div>
          <div className="mt-5">
            <label className="text-sm font-medium text-slate-700">Как изменится ваше решение?</label>
            <div className="mt-2">
              <TextArea value={revision} onChange={setRevision} rows={8} />
            </div>
          </div>
          <div className="mt-5 rounded-2xl bg-blue-50 p-4 text-sm leading-6 text-blue-900">
            AI-подсказка: сильный ответ не обязан полностью менять выбор. Важно объяснить, какие критерии и веса теперь должны измениться и почему.
          </div>
        </Card>
      );
    }

    return (
      <Card className="p-6">
        <SectionTitle
          icon={FileText}
          title="Итоговый отчет по кейсу"
          subtitle=""
        />
        <div className="mt-6 grid gap-5 lg:grid-cols-[340px_1fr]">
          <div className="rounded-3xl bg-slate-950 p-6 text-white">
            <div className="text-sm text-slate-300">Итоговая оценка</div>
            <div className="mt-3 text-5xl font-semibold">{rubric.total}/16</div>
            <div className="mt-3 rounded-2xl bg-white/10 px-4 py-3 text-sm font-medium">{rubric.label}</div>
            <p className="mt-5 text-sm leading-6 text-slate-300">
              Оценка показывает не «правильность» выбора, а полноту и качество процесса принятия решения.
            </p>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {rubric.checks.map((item) => (
              <div key={item.name} className="rounded-3xl border border-slate-200 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="font-medium text-slate-800">{item.name}</div>
                  <div className="rounded-xl bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">{item.value}/2</div>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-500">{item.hint}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-6 rounded-3xl bg-slate-50 p-5">
          <div className="text-sm font-semibold text-slate-800">Финальное решение пользователя</div>
          <p className="mt-2 text-sm leading-7 text-slate-600">{revision}</p>
        </div>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4 text-slate-900 md:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm">
              <Brain size={16} /> Прототип тренажера
            </div>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
              AI-тренажер структурированного принятия решений
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
              Пользователь решает кейс: формулирует проблему, выбирает альтернативы, задает критерии и веса, заполняет матрицу решений, получает обратную связь и пересматривает решение при новой информации.
            </p>
          </div>
          <button
            onClick={resetDemo}
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
          >
            <RotateCcw size={18} /> Сбросить демо
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[290px_1fr]">
          <Card className="p-4">
            <div className="px-2 pb-3 text-sm font-semibold text-slate-500">Маршрут тренировки</div>
            <div className="space-y-2">
              {steps.map((item, index) => {
                const Icon = item.icon;
                const active = index === step;
                const done = index < step;
                return (
                  <button
                    key={item.title}
                    onClick={() => setStep(index)}
                    className={`flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left text-sm transition ${
                      active
                        ? "bg-slate-900 text-white"
                        : done
                        ? "bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    <div className={`rounded-xl p-2 ${active ? "bg-white/15" : "bg-white"}`}>
                      <Icon size={17} />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">{index + 1}. {item.title}</div>
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="mt-5 rounded-3xl bg-slate-50 p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Прогресс</span>
                <span className="font-semibold text-slate-800">{Math.round(((step + 1) / steps.length) * 100)}%</span>
              </div>
              <div className="mt-3 h-2 rounded-full bg-slate-200">
                <div
                  className="h-2 rounded-full bg-slate-900 transition-all"
                  style={{ width: `${((step + 1) / steps.length) * 100}%` }}
                />
              </div>
            </div>
          </Card>

          <div>
            {renderStep()}
            <div className="mt-5 flex justify-between gap-3">
              <button
                onClick={() => setStep((value) => clamp(value - 1, 0, steps.length - 1))}
                disabled={step === 0}
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={18} /> Назад
              </button>
              <button
                onClick={() => setStep((value) => clamp(value + 1, 0, steps.length - 1))}
                disabled={step === steps.length - 1}
                className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Далее <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-5 text-xs leading-6 text-slate-500">
          Примечание: в прототипе AI-обратная связь имитируется заданными правилами. В готовом решении будет подклечение к LLM с передачей текста пользователя, матрицы решений и критерии оценки.
        </div>
      </div>
    </div>
  );
}
