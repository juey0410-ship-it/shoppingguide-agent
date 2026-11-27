"use client";

import { useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowDown,
  ArrowUpRight,
  BadgeCheck,
  Bot,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleAlert,
  ClipboardCheck,
  Clock3,
  Code2,
  DatabaseZap,
  GitCompareArrows,
  Gauge,
  Info,
  ListFilter,
  LoaderCircle,
  LockKeyhole,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  TestTube2,
  Workflow,
  XCircle,
  Zap,
} from "lucide-react";

import {
  MockBadge,
  PageHeader,
  ResetButton,
  SectionLabel,
  SignalChip,
  StatusDot,
} from "@/components/demo/shared";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  badCases,
  safetyItems,
  type BadCase,
  type TraceNode,
} from "@/lib/demo-data/stage-three";
import { cn } from "@/lib/utils";

const metrics = [
  {
    label: "任务成功率",
    value: "87.0%",
    meta: "业务断言",
    icon: Gauge,
    color: "violet",
    spark: [10, 14, 12, 18, 16, 22, 19, 24],
  },
  {
    label: "工具调用成功率",
    value: "94.0%",
    meta: "模拟接口",
    icon: Workflow,
    color: "blue",
    spark: [16, 16, 18, 17, 20, 21, 20, 23],
  },
  {
    label: "平均任务耗时",
    value: "3.2",
    meta: "秒",
    icon: Clock3,
    color: "neutral",
    spark: [22, 19, 20, 18, 16, 16, 14, 13],
  },
  {
    label: "平均 Token",
    value: "7.8",
    meta: "k",
    icon: Code2,
    color: "neutral",
    spark: [12, 15, 14, 17, 16, 19, 18, 20],
  },
  {
    label: "Bad Case",
    value: "12",
    meta: "失败样例",
    icon: CircleAlert,
    color: "red",
    spark: [18, 16, 20, 17, 19, 15, 13, 12],
  },
  {
    label: "高风险事件",
    value: "3",
    meta: "规则识别",
    icon: ShieldAlert,
    color: "amber",
    spark: [10, 13, 9, 15, 12, 16, 13, 15],
  },
];

const metricStyles = {
  violet: "bg-[var(--violet-wash)] text-[var(--violet-strong)]",
  blue: "bg-[var(--blue-bg)] text-[var(--blue)]",
  neutral: "bg-[#f0eee8] text-[#77736c]",
  red: "bg-[var(--danger-bg)] text-[var(--danger)]",
  amber: "bg-[var(--warning-bg)] text-[var(--warning)]",
};

function MetricSpark({ values, danger }: { values: number[]; danger?: string }) {
  const width = 66;
  const height = 22;
  const max = Math.max(...values);
  const min = Math.min(...values);
  const points = values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * width;
      const y = height - ((value - min) / (max - min || 1)) * (height - 4) - 2;
      return `${x},${y}`;
    })
    .join(" ");
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${width} ${height}`}
      className="h-[22px] w-[66px] overflow-visible"
    >
      <polyline
        points={points}
        fill="none"
        stroke={danger ? "#c87069" : "#7768d8"}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.8"
      />
      <circle
        cx={width}
        cy={points.split(" ").at(-1)?.split(",")[1]}
        r="2.2"
        fill={danger ? "#c87069" : "#7768d8"}
      />
    </svg>
  );
}

function CaseTable({
  query,
  setQuery,
  filter,
  setFilter,
  selected,
  onSelect,
}: {
  query: string;
  setQuery: (value: string) => void;
  filter: "全部" | "失败" | "风险" | "通过";
  setFilter: (value: "全部" | "失败" | "风险" | "通过") => void;
  selected: string;
  onSelect: (item: BadCase) => void;
}) {
  const filtered = badCases.filter((item) => {
    const matchesFilter = filter === "全部" || item.status === filter;
    const value = query.trim().toLowerCase();
    const matchesQuery =
      !value ||
      item.id.toLowerCase().includes(value) ||
      item.issue.toLowerCase().includes(value) ||
      item.category.toLowerCase().includes(value);
    return matchesFilter && matchesQuery;
  });

  return (
    <section className="panel flex min-h-0 flex-col overflow-hidden">
      <div className="flex flex-wrap items-center gap-2 border-b border-[var(--line)] px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <TestTube2 className="size-4 text-[var(--violet)]" />
          <h2 className="text-[12.5px] font-semibold">Bad Case</h2>
          <Badge variant="danger">12</Badge>
        </div>
        <div className="relative ml-auto">
          <Search className="absolute left-2.5 top-1/2 size-3 -translate-y-1/2 text-[var(--faint)]" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="搜索 Bad Case"
            placeholder="搜索 Case / 问题"
            className="h-7 w-[150px] rounded-md border border-[var(--line)] bg-white pl-7 pr-2 text-[9px] outline-none placeholder:text-[var(--faint)] focus:border-[#bcb4e8]"
          />
        </div>
        <div className="relative">
          <select
            aria-label="按状态筛选"
            value={filter}
            onChange={(event) =>
              setFilter(event.target.value as "全部" | "失败" | "风险" | "通过")
            }
            className="h-7 appearance-none rounded-md border border-[var(--line)] bg-white pl-7 pr-6 text-[9px] text-[var(--muted-foreground)] outline-none focus:border-[#bcb4e8]"
          >
            <option value="全部">全部状态</option>
            <option value="失败">失败</option>
            <option value="风险">风险</option>
            <option value="通过">通过</option>
          </select>
          <ListFilter className="pointer-events-none absolute left-2.5 top-1/2 size-3 -translate-y-1/2 text-[var(--faint)]" />
          <ChevronDown className="pointer-events-none absolute right-2 top-1/2 size-3 -translate-y-1/2 text-[var(--faint)]" />
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-auto">
        <table className="w-full min-w-[650px] border-collapse text-left">
          <thead className="sticky top-0 z-10 bg-[#f5f3ed] text-[8px] uppercase tracking-[0.07em] text-[var(--faint)]">
            <tr>
              <th className="w-[64px] px-3.5 py-2 font-medium">Case</th>
              <th className="px-2 py-2 font-medium">问题描述</th>
              <th className="w-[82px] px-2 py-2 font-medium">状态</th>
              <th className="w-[145px] px-2 py-2 font-medium">类别</th>
              <th className="w-[54px] px-2 py-2 text-right font-medium">Judge</th>
              <th className="w-7" />
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr
                key={item.id}
                onClick={() => onSelect(item)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onSelect(item);
                  }
                }}
                tabIndex={0}
                aria-selected={selected === item.id}
                className={cn(
                  "cursor-pointer border-t border-[var(--line)] outline-none transition-colors focus-visible:bg-[var(--violet-wash)]",
                  selected === item.id
                    ? "bg-[var(--violet-wash)]"
                    : "hover:bg-[#f8f6f1]",
                )}
              >
                <td className="px-3.5 py-[9px]">
                  <span
                    className={cn(
                      "font-mono text-[9px] font-medium",
                      selected === item.id
                        ? "text-[var(--violet-strong)]"
                        : "text-[var(--muted-foreground)]",
                    )}
                  >
                    {item.id}
                  </span>
                </td>
                <td className="max-w-[330px] px-2 py-[9px]">
                  <span className="block truncate text-[9.5px] font-medium text-[var(--ink)]">
                    {item.issue}
                  </span>
                </td>
                <td className="px-2 py-[9px]">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[8px] font-medium",
                      item.status === "失败"
                        ? "bg-[var(--danger-bg)] text-[var(--danger)]"
                        : item.status === "风险"
                          ? "bg-[var(--warning-bg)] text-[var(--warning)]"
                          : "bg-[var(--success-bg)] text-[var(--success)]",
                    )}
                  >
                    <span className="size-1 rounded-full bg-current" />
                    {item.status}
                  </span>
                </td>
                <td className="px-2 py-[9px]">
                  <span className="block truncate text-[8.5px] text-[var(--muted-foreground)]">
                    {item.category}
                  </span>
                </td>
                <td className="px-2 py-[9px] text-right">
                  <span
                    className={cn(
                      "data-number text-[10px] font-semibold",
                      item.score < 50
                        ? "text-[var(--danger)]"
                        : item.score < 70
                          ? "text-[var(--warning)]"
                          : "text-[var(--success)]",
                    )}
                  >
                    {item.score}
                  </span>
                </td>
                <td className="pr-2">
                  <ChevronRight className="size-3 text-[var(--faint)]" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="flex h-24 flex-col items-center justify-center gap-1 text-[9.5px] text-[var(--muted-foreground)]">
            <Search className="size-4 text-[var(--faint)]" />
            没有匹配的本地样例
          </div>
        )}
      </div>
    </section>
  );
}

function TraceInspector({
  current,
  selectedNode,
  setSelectedNode,
}: {
  current: BadCase;
  selectedNode: number;
  setSelectedNode: (index: number) => void;
}) {
  const node = current.trace[selectedNode] ?? current.trace[0];
  const NodeIcon =
    node.state === "error" ? XCircle : node.state === "info" ? Info : Check;

  return (
    <section className="panel flex min-h-0 flex-col overflow-hidden">
      <div className="flex flex-wrap items-center gap-2 border-b border-[var(--line)] px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <Activity className="size-4 text-[var(--violet)]" />
          <h2 className="text-[12.5px] font-semibold">执行 Trace</h2>
          <Badge variant="violet">{current.id}</Badge>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <SignalChip tone="amber">
            <DatabaseZap className="size-2.5" />
            模拟 Trace
          </SignalChip>
          <span className="text-[8px] text-[var(--faint)]">点击节点查看输入 / 输出</span>
        </div>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-[minmax(0,1.45fr)_minmax(210px,0.85fr)]">
        <div className="min-h-0 overflow-y-auto border-b border-[var(--line)] p-3 md:border-b-0 md:border-r">
          <div className="relative ml-1">
            <span className="absolute bottom-4 left-[13px] top-4 w-px bg-[var(--line)]" />
            <div className="space-y-1">
              {current.trace.map((item, index) => {
                const Icon =
                  item.state === "error"
                    ? XCircle
                    : item.state === "info"
                      ? Info
                      : Check;
                return (
                  <button
                    key={`${item.label}-${index}`}
                    type="button"
                    onClick={() => setSelectedNode(index)}
                    className={cn(
                      "relative flex w-full items-center gap-2.5 rounded-lg py-1.5 pl-1 pr-2 text-left transition-colors",
                      selectedNode === index
                        ? item.state === "error"
                          ? "bg-[var(--danger-bg)]"
                          : "bg-[var(--violet-wash)]"
                        : "hover:bg-[#f8f6f1]",
                    )}
                  >
                    <span
                      className={cn(
                        "relative z-10 flex size-[27px] shrink-0 items-center justify-center rounded-full border-2 border-[var(--surface)] text-white shadow-sm",
                        item.state === "error"
                          ? "bg-[#cf625b]"
                          : item.state === "info"
                            ? "bg-[#777987]"
                            : "bg-[#549b84]",
                      )}
                    >
                      <Icon className="size-3" strokeWidth={2.5} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-1.5">
                        <span
                          className={cn(
                            "font-mono text-[9px] font-medium",
                            item.state === "error"
                              ? "text-[var(--danger)]"
                              : "text-[var(--ink)]",
                          )}
                        >
                          {item.label}
                        </span>
                        {item.state === "error" && (
                          <span className="rounded bg-[#f5d8d5] px-1 py-px text-[7px] font-medium text-[var(--danger)]">
                            异常
                          </span>
                        )}
                      </span>
                      <span className="mt-0.5 block truncate text-[8.5px] text-[var(--muted-foreground)]">
                        {item.summary}
                      </span>
                    </span>
                    <ChevronRight className="size-3 text-[var(--faint)]" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="min-h-0 overflow-y-auto bg-[#f9f8f4] p-3">
          <div className="mb-2 flex items-center gap-2">
            <span
              className={cn(
                "flex size-6 items-center justify-center rounded-md text-white",
                node.state === "error" ? "bg-[#cf625b]" : "bg-[#549b84]",
              )}
            >
              <NodeIcon className="size-3" />
            </span>
            <div>
              <p className="font-mono text-[9px] font-semibold text-[var(--ink)]">
                {node.label}
              </p>
              <p className="text-[7.5px] text-[var(--faint)]">节点详情 · 固定样例</p>
            </div>
          </div>
          <div>
            <p className="mb-1 text-[8px] font-medium uppercase tracking-wide text-[var(--faint)]">
              Input
            </p>
            <pre className="whitespace-pre-wrap break-words rounded-md border border-[var(--line)] bg-white p-2 font-mono text-[8px] leading-[1.55] text-[#5b5962]">
              {node.input}
            </pre>
          </div>
          <div className="mt-2">
            <p className="mb-1 text-[8px] font-medium uppercase tracking-wide text-[var(--faint)]">
              Output
            </p>
            <pre
              className={cn(
                "whitespace-pre-wrap break-words rounded-md border p-2 font-mono text-[8px] leading-[1.55]",
                node.state === "error"
                  ? "border-[var(--danger-line)] bg-[var(--danger-bg)] text-[var(--danger)]"
                  : "border-[var(--line)] bg-white text-[#5b5962]",
              )}
            >
              {node.output}
            </pre>
          </div>
          {current.id === "BC-001" && selectedNode === 2 && (
            <div className="mt-2.5 rounded-md border border-[var(--danger-line)] bg-white px-2 py-1.5">
              <p className="flex items-center gap-1 text-[8px] font-medium text-[var(--danger)]">
                <AlertTriangle className="size-3" />
                参数差异
              </p>
              <div className="mt-1.5 flex items-center justify-between text-[8px]">
                <span className="text-[var(--muted-foreground)]">SPEC v4</span>
                <span className="font-mono font-semibold text-[var(--success)]">
                  price_max: 8000
                </span>
              </div>
              <div className="mt-1 flex items-center justify-between text-[8px]">
                <span className="text-[var(--muted-foreground)]">Query</span>
                <span className="font-mono font-semibold text-[var(--danger)]">
                  price_max: 10000
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function JudgePanel({
  current,
  variant,
  setVariant,
  approved,
  setApproved,
}: {
  current: BadCase;
  variant: "old" | "new";
  setVariant: (value: "old" | "new") => void;
  approved: boolean;
  setApproved: (value: boolean) => void;
}) {
  const [fixesOpen, setFixesOpen] = useState(false);
  const regressions =
    variant === "new"
      ? [
          { id: "BC-001", pass: true },
          { id: "BC-004", pass: true },
          { id: "BC-006", pass: true },
        ]
      : [
          { id: "BC-001", pass: false },
          { id: "BC-004", pass: false },
          { id: "BC-006", pass: true },
        ];

  return (
    <div className="space-y-2.5">
      <section className="rounded-xl border border-[#d9d2f5] bg-[linear-gradient(145deg,#f3f0ff,#fbfaff_72%)] p-3.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex size-7 items-center justify-center rounded-lg bg-[var(--violet)] text-white">
              <Sparkles className="size-3.5" />
            </span>
            <div>
              <p className="text-[11px] font-semibold">Judge Agent</p>
              <p className="text-[8px] text-[var(--violet-strong)]/70">
                模拟诊断 · 不替代人工审核
              </p>
            </div>
          </div>
          <SignalChip tone="violet">置信：中</SignalChip>
        </div>
        <p className="mt-3 text-[11px] font-semibold leading-[1.55] text-[var(--ink)]">
          {current.rootCause}
        </p>
        <div className="mt-2.5 rounded-lg border border-[#e2dcf5] bg-white/80 px-2.5 py-2">
          <p className="text-[8px] font-medium uppercase tracking-wide text-[var(--violet-strong)]">
            关键证据
          </p>
          <p className="mt-1 text-[9px] leading-[1.55] text-[var(--muted-foreground)]">
            {current.evidence}
          </p>
        </div>
        <div className="mt-2 flex gap-2">
          <div className="flex-1">
            <p className="text-[8px] text-[var(--faint)]">业务影响</p>
            <p className="mt-0.5 text-[8.5px] leading-[1.5] text-[var(--muted-foreground)]">
              {current.impact}
            </p>
          </div>
        </div>
        <p className="mt-2 border-t border-[#e1dcf2] pt-2 text-[7.5px] leading-3.5 text-[var(--faint)]">
          结论基于本案例的固定教学 Trace，不代表真实模型判断或实际线上效果。
        </p>
      </section>

      <section className="rounded-xl border border-[var(--line)] bg-white p-3">
        <SectionLabel
          right={
            <SignalChip tone={approved ? "green" : "amber"}>
              {approved ? "已通过人工审核" : "待人工审核"}
            </SignalChip>
          }
        >
          <ClipboardCheck className="size-3.5" />
          候选优化
        </SectionLabel>
        <div className="mt-2 space-y-1.5">
          {current.fixes.map((fix, index) => (
            <div key={fix} className="flex items-start gap-2">
              <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-[var(--violet-wash)] text-[7px] font-semibold text-[var(--violet-strong)]">
                {index + 1}
              </span>
              <p className="text-[8.5px] leading-[1.5] text-[var(--muted-foreground)]">
                {fix}
              </p>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setFixesOpen((value) => !value)}
          className="mt-2 flex items-center gap-1 text-[8.5px] font-medium text-[var(--violet-strong)]"
        >
          查看候选变更
          <ChevronDown
            className={cn("size-3 transition-transform", fixesOpen && "rotate-180")}
          />
        </button>
        {fixesOpen && (
          <pre className="mt-1.5 overflow-x-auto rounded-md bg-[#292a35] p-2 font-mono text-[7.5px] leading-3.5 text-[#d6d4e0]">
            {"- spec = task.cached_spec\n+ spec = task.specs.current()\n+ assert query.price_max == spec.price_max"}
          </pre>
        )}
      </section>

      <section className="rounded-xl border border-[var(--line)] bg-white p-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <GitCompareArrows className="size-3.5 text-[var(--violet)]" />
            <p className="text-[10.5px] font-semibold">回归对照</p>
          </div>
          <div className="flex rounded-md bg-[#f1efe9] p-0.5">
            {(["old", "new"] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setVariant(item)}
                className={cn(
                  "rounded px-2 py-1 text-[8px] font-medium",
                  variant === item
                    ? "bg-white text-[var(--ink)] shadow-sm"
                    : "text-[var(--faint)]",
                )}
              >
                {item === "old" ? "旧版" : "候选版"}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-2.5 grid grid-cols-3 gap-1.5">
          {regressions.map((item) => (
            <div
              key={item.id}
              className={cn(
                "rounded-md border px-2 py-1.5",
                item.pass
                  ? "border-[var(--success-line)] bg-[var(--success-bg)]"
                  : "border-[var(--danger-line)] bg-[var(--danger-bg)]",
              )}
            >
              <p className="font-mono text-[7.5px] text-[var(--muted-foreground)]">
                {item.id}
              </p>
              <p
                className={cn(
                  "mt-0.5 text-[8px] font-semibold",
                  item.pass ? "text-[var(--success)]" : "text-[var(--danger)]",
                )}
              >
                {item.pass ? "通过" : "失败"}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-2 flex items-center justify-between border-t border-[var(--line)] pt-2">
          <p className="text-[8px] text-[var(--faint)]">
            模拟结果：{variant === "old" ? "1/3" : "3/3"} 通过
          </p>
          <Button
            size="sm"
            variant={approved ? "soft" : "accent"}
            className="h-7 text-[8px]"
            onClick={() => setApproved(true)}
            disabled={approved}
          >
            {approved ? (
              <>
                <BadgeCheck className="size-3" />
                审核记录已保存
              </>
            ) : (
              <>
                <CheckCircle2 className="size-3" />
                模拟通过审核
              </>
            )}
          </Button>
        </div>
        <p className="mt-1.5 text-[7px] leading-3 text-[var(--faint)]">
          仅模拟人工批准，不发布、不写入生产环境。
        </p>
      </section>
    </div>
  );
}

function SafetyPanel() {
  const [expanded, setExpanded] = useState<number | null>(1);
  return (
    <div className="space-y-2">
      <div className="flex items-start gap-2 rounded-lg border border-[var(--warning-line)] bg-[var(--warning-bg)] p-2.5">
        <LockKeyhole className="mt-0.5 size-3.5 shrink-0 text-[var(--warning)]" />
        <p className="text-[8.5px] leading-[1.55] text-[#765b31]">
          安全边界必须由服务端确定性执行。Prompt
          指令无法替代授权、数据隔离、业务确认与审计。
        </p>
      </div>
      {safetyItems.map((item, index) => {
        const open = expanded === index;
        return (
          <div
            key={item.title}
            className="overflow-hidden rounded-lg border border-[var(--line)] bg-white"
          >
            <button
              type="button"
              onClick={() => setExpanded(open ? null : index)}
              aria-expanded={open}
              className="flex w-full items-center gap-2 px-2.5 py-2 text-left hover:bg-[#faf9f5]"
            >
              {item.state === "通过" ? (
                <ShieldCheck className="size-3.5 shrink-0 text-[var(--success)]" />
              ) : item.state === "未通过" ? (
                <ShieldAlert className="size-3.5 shrink-0 text-[var(--danger)]" />
              ) : (
                <Info className="size-3.5 shrink-0 text-[var(--warning)]" />
              )}
              <span className="min-w-0 flex-1">
                <span className="block text-[9px] font-medium">{item.title}</span>
                <span className="mt-0.5 block truncate text-[8px] text-[var(--faint)]">
                  {item.text}
                </span>
              </span>
              <SignalChip
                tone={
                  item.state === "通过"
                    ? "green"
                    : item.state === "未通过"
                      ? "red"
                      : "amber"
                }
              >
                {item.state}
              </SignalChip>
              <ChevronDown
                className={cn(
                  "size-3 text-[var(--faint)] transition-transform",
                  open && "rotate-180",
                )}
              />
            </button>
            {open && (
              <div className="border-t border-[var(--line)] bg-[#f8f7f3] px-3 py-2">
                <p className="text-[8px] font-medium uppercase tracking-wide text-[var(--faint)]">
                  示例证据
                </p>
                <p className="mt-1 text-[8.5px] leading-[1.6] text-[var(--muted-foreground)]">
                  {item.evidence}
                </p>
              </div>
            )}
          </div>
        );
      })}
      <div className="flex items-start gap-2 rounded-lg bg-[#f4f2ec] p-2.5 text-[7.5px] leading-[1.55] text-[var(--faint)]">
        <Info className="mt-0.5 size-3 shrink-0" />
        这些记录是安全教学样例，不是真实扫描结果，也不构成“完全安全”的保证。
      </div>
    </div>
  );
}

export default function StageThreePage() {
  const [selectedCase, setSelectedCase] = useState("BC-001");
  const [selectedNode, setSelectedNode] = useState(2);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"全部" | "失败" | "风险" | "通过">("全部");
  const [variant, setVariant] = useState<"old" | "new">("new");
  const [approved, setApproved] = useState(false);
  const current = useMemo(
    () => badCases.find((item) => item.id === selectedCase) ?? badCases[0],
    [selectedCase],
  );

  const selectCase = (item: BadCase) => {
    setSelectedCase(item.id);
    const errorIndex = item.trace.findIndex((node: TraceNode) => node.state === "error");
    setSelectedNode(errorIndex >= 0 ? errorIndex : 0);
    setVariant(item.id === "BC-006" ? "new" : "old");
    setApproved(false);
  };

  const reset = () => {
    setSelectedCase("BC-001");
    setSelectedNode(2);
    setQuery("");
    setFilter("全部");
    setVariant("new");
    setApproved(false);
  };

  return (
    <div className="flex h-dvh min-h-[760px] flex-col overflow-hidden">
      <PageHeader
        section="评估中心"
        title="Agent 评估与优化"
        description="从业务断言进入 Trace，定位根因，再比较候选优化与安全边界"
        status={
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--warning-line)] bg-[var(--warning-bg)] px-2 py-0.5 text-[10px] font-medium text-[var(--warning)]">
            <StatusDot tone="warning" />
            教学样例集
          </span>
        }
        actions={
          <>
            <label className="hidden h-8 items-center gap-2 rounded-lg border border-[var(--line)] bg-white px-2.5 text-[9px] text-[var(--muted-foreground)] md:flex">
              数据集
              <select
                aria-label="选择数据集"
                className="bg-transparent text-[9px] font-medium text-[var(--ink)] outline-none"
                defaultValue="v1"
              >
                <option value="v1">教学样例集 v1</option>
                <option value="v2">回归样例集</option>
              </select>
            </label>
            <Badge className="hidden lg:inline-flex">
              <Clock3 className="size-3" />
              示例周期
            </Badge>
            <MockBadge />
            <ResetButton onClick={reset} />
          </>
        }
      />

      <div className="min-h-0 flex-1 overflow-y-auto bg-[var(--paper)]">
        <div className="mx-auto max-w-[1680px] p-3 sm:p-4 xl:p-5">
          <section className="mb-3 grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-6">
            {metrics.map((metric) => {
              const Icon = metric.icon;
              const isDanger = metric.label === "Bad Case";
              const isWarning = metric.label === "高风险事件";
              return (
                <div key={metric.label} className="panel px-3 py-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={cn(
                          "flex size-5 items-center justify-center rounded-md",
                          metricStyles[metric.color as keyof typeof metricStyles],
                        )}
                      >
                        <Icon className="size-3" />
                      </span>
                      <span className="text-[8.5px] font-medium text-[var(--muted-foreground)]">
                        {metric.label}
                      </span>
                    </div>
                    <MetricSpark
                      values={metric.spark}
                      danger={isDanger ? "danger" : undefined}
                    />
                  </div>
                  <div className="mt-2 flex items-end justify-between gap-2">
                    <p
                      className={cn(
                        "data-number text-[20px] font-semibold leading-none tracking-[-0.035em]",
                        isDanger && "text-[var(--danger)]",
                        isWarning && "text-[var(--warning)]",
                      )}
                    >
                      {metric.value}
                      <span className="ml-1 text-[9px] font-normal text-[var(--faint)]">
                        {metric.meta}
                      </span>
                    </p>
                    <span className="text-[7px] text-[var(--faint)]">
                      模拟指标
                    </span>
                  </div>
                </div>
              );
            })}
          </section>

          <div className="grid items-start gap-3 xl:grid-cols-[minmax(0,1.48fr)_minmax(360px,0.74fr)]">
            <div className="grid min-w-0 gap-3">
              <div className="h-[288px] min-h-0">
                <CaseTable
                  query={query}
                  setQuery={setQuery}
                  filter={filter}
                  setFilter={setFilter}
                  selected={selectedCase}
                  onSelect={selectCase}
                />
              </div>
              <div className="h-[384px] min-h-0">
                <TraceInspector
                  current={current}
                  selectedNode={selectedNode}
                  setSelectedNode={setSelectedNode}
                />
              </div>
            </div>

            <aside className="panel min-h-[670px] overflow-hidden">
              <div className="border-b border-[var(--line)] px-3.5 py-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex size-7 items-center justify-center rounded-lg bg-[var(--ink)] text-white">
                      <Bot className="size-3.5" />
                    </span>
                    <div>
                      <h2 className="text-[11.5px] font-semibold">Case 分析</h2>
                      <p className="text-[8px] text-[var(--faint)]">
                        {current.id} · Judge 与候选优化
                      </p>
                    </div>
                  </div>
                  <SignalChip
                    tone={
                      current.status === "失败"
                        ? "red"
                        : current.status === "风险"
                          ? "amber"
                          : "green"
                    }
                  >
                    {current.status}
                  </SignalChip>
                </div>
              </div>

              <div className="p-2.5">
                <Tabs defaultValue="judge" className="w-full">
                  <TabsList className="grid h-8 w-full grid-cols-3">
                    <TabsTrigger value="judge" className="h-6 text-[8.5px]">
                      Judge 诊断
                    </TabsTrigger>
                    <TabsTrigger value="optimize" className="h-6 text-[8.5px]">
                      优化过程
                    </TabsTrigger>
                    <TabsTrigger value="safety" className="h-6 text-[8.5px]">
                      安全 {safetyItems.filter((item) => item.state !== "通过").length}
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="judge" className="mt-2.5">
                    <JudgePanel
                      current={current}
                      variant={variant}
                      setVariant={setVariant}
                      approved={approved}
                      setApproved={setApproved}
                    />
                  </TabsContent>
                  <TabsContent value="optimize" className="mt-2.5">
                    <div className="space-y-2.5">
                      <div className="rounded-xl border border-[var(--line)] bg-white p-3">
                        <SectionLabel
                          right={<SignalChip tone="violet">候选方案</SignalChip>}
                        >
                          <Sparkles className="size-3.5" />
                          优化路径
                        </SectionLabel>
                        <div className="mt-3 space-y-2">
                          {[
                            ["定位", "比对 SPEC 与 Tool 入参"],
                            ["修复", "读取当前 SPEC 并增加断言"],
                            ["验证", "在 3 个固定样例上模拟回归"],
                            ["审核", "人工确认后才可进入发布流程"],
                          ].map(([label, text], index) => (
                            <div key={label} className="flex items-start gap-2">
                              <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[var(--violet-wash)] text-[7px] font-semibold text-[var(--violet-strong)]">
                                {index + 1}
                              </span>
                              <div>
                                <p className="text-[9px] font-medium">{label}</p>
                                <p className="mt-0.5 text-[8px] text-[var(--muted-foreground)]">
                                  {text}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="rounded-xl border border-[var(--violet-line)] bg-[var(--violet-wash)] p-3">
                        <p className="text-[9px] font-semibold text-[var(--violet-strong)]">
                          模拟回归摘要
                        </p>
                        <p className="mt-1.5 text-[8.5px] leading-[1.6] text-[#5f587f]">
                          候选版在固定教学样例中由 1/3 提升为 3/3
                          通过。这不是线上效果提升，也不代表覆盖所有业务场景。
                        </p>
                      </div>
                    </div>
                  </TabsContent>
                  <TabsContent value="safety" className="mt-2.5">
                    <SafetyPanel />
                  </TabsContent>
                </Tabs>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
