"use client";

import { useState } from "react";
import {
  ArrowRight,
  Bot,
  Braces,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleDot,
  Clock3,
  Database,
  FileSearch,
  FileText,
  Filter,
  GitBranch,
  LoaderCircle,
  MessageSquareText,
  PackageSearch,
  RotateCcw,
  Route,
  ScanSearch,
  Sparkles,
  TrendingDown,
  Waypoints,
} from "lucide-react";

import {
  DocIcon,
  MockBadge,
  PageHeader,
  ResetButton,
  SafeNote,
  SectionLabel,
  SignalChip,
  StatusDot,
} from "@/components/demo/shared";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  evidenceDocs,
  planSteps,
  querySpec,
  snapshots,
  specFields,
  type SpecConstraint,
  type SpecOrigin,
} from "@/lib/demo-data/stage-two";
import { cn } from "@/lib/utils";

const filterOptions: Array<{
  key: "all" | SpecOrigin;
  label: string;
  count: number;
}> = [
  { key: "all", label: "全部", count: specFields.length },
  {
    key: "confirmed",
    label: "已确认",
    count: specFields.filter((field) => field.origin === "confirmed").length,
  },
  {
    key: "inferred",
    label: "推断",
    count: specFields.filter((field) => field.origin === "inferred").length,
  },
  {
    key: "missing",
    label: "缺失",
    count: specFields.filter((field) => field.origin === "missing").length,
  },
];

const originStyle: Record<
  SpecOrigin,
  { label: string; tone: "green" | "violet" | "neutral" }
> = {
  confirmed: { label: "已确认", tone: "green" },
  inferred: { label: "模型推断", tone: "violet" },
  missing: { label: "待补充", tone: "neutral" },
};

const constraintStyle: Record<SpecConstraint, { label: string; className: string }> = {
  hard: { label: "硬约束", className: "bg-[#f6eee2] text-[#8c641f]" },
  soft: { label: "软偏好", className: "bg-[#eef0f8] text-[#59618a]" },
  unknown: { label: "未定", className: "bg-[#f0eee9] text-[#89857e]" },
};

function ChainItem({
  icon: Icon,
  label,
  detail,
  tone,
}: {
  icon: typeof Database;
  label: string;
  detail: string;
  tone: "blue" | "teal" | "violet" | "neutral";
}) {
  const styles = {
    blue: "bg-[var(--blue-bg)] text-[var(--blue)]",
    teal: "bg-[var(--teal-bg)] text-[var(--teal)]",
    violet: "bg-[var(--violet-wash)] text-[var(--violet-strong)]",
    neutral: "bg-[#f1efe9] text-[var(--muted-foreground)]",
  };
  return (
    <div className="flex min-w-0 items-center gap-2">
      <span
        className={cn(
          "flex size-7 shrink-0 items-center justify-center rounded-md",
          styles[tone],
        )}
      >
        <Icon className="size-3.5" />
      </span>
      <span className="min-w-0">
        <span className="block truncate text-[10px] font-medium text-[var(--ink)]">
          {label}
        </span>
        <span className="mt-0.5 block truncate text-[8.5px] text-[var(--faint)]">
          {detail}
        </span>
      </span>
    </div>
  );
}

function EvidenceCard({
  index,
  open,
  onToggle,
}: {
  index: number;
  open: boolean;
  onToggle: () => void;
}) {
  const doc = evidenceDocs[index];
  return (
    <div className="overflow-hidden rounded-lg border border-[var(--line)] bg-white">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center gap-2.5 p-2.5 text-left hover:bg-[#faf9f5]"
      >
        <DocIcon />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[10px] font-medium text-[var(--ink)]">
            {doc.title}
          </span>
          <span className="mt-0.5 block text-[8.5px] text-[var(--faint)]">
            {doc.meta}
          </span>
        </span>
        <span className="rounded bg-[#f1efe9] px-1.5 py-0.5 font-mono text-[8px] text-[var(--muted-foreground)]">
          {doc.score}
        </span>
        <ChevronDown
          className={cn(
            "size-3 text-[var(--faint)] transition-transform",
            open && "rotate-180",
          )}
        />
      </button>
      {open && (
        <div className="border-t border-[var(--line)] bg-[#f8f7f3] px-3 py-2.5">
          <div className="mb-1.5 flex items-center gap-1.5">
            <SignalChip tone="blue">{doc.type}</SignalChip>
            <span className="text-[8px] text-[var(--faint)]">
              Chunk · BM25 + 向量 · RRF
            </span>
          </div>
          <p className="text-[9.5px] leading-[1.65] text-[var(--muted-foreground)]">
            “{doc.snippet}”
          </p>
        </div>
      )}
    </div>
  );
}

export default function StageTwoPage() {
  const [filter, setFilter] = useState<"all" | SpecOrigin>("all");
  const [snapshot, setSnapshot] = useState(1);
  const [selectedStep, setSelectedStep] = useState(3);
  const [queryOpen, setQueryOpen] = useState(false);
  const [changeOpen, setChangeOpen] = useState(false);
  const [openDocs, setOpenDocs] = useState<number[]>([0]);
  const [sourceOpen, setSourceOpen] = useState(false);

  const filteredFields =
    filter === "all"
      ? specFields
      : specFields.filter((field) => field.origin === filter);
  const currentSnapshot = snapshots[snapshot];

  const reset = () => {
    setFilter("all");
    setSnapshot(1);
    setSelectedStep(3);
    setQueryOpen(false);
    setChangeOpen(false);
    setOpenDocs([0]);
    setSourceOpen(false);
  };

  return (
    <div className="flex h-dvh min-h-[760px] flex-col overflow-hidden">
      <PageHeader
        section="长期任务"
        title="两周笔记本采购计划"
        description="自然语言持续锚定为 SPEC，再由 Plan 驱动业务查询、证据核对与提醒建议"
        status={
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--success-line)] bg-[var(--success-bg)] px-2 py-0.5 text-[10px] font-medium text-[var(--success)]">
            <StatusDot tone="success" pulse />
            监测中 · 模拟任务
          </span>
        }
        actions={
          <>
            <Badge className="hidden md:inline-flex">
              <CalendarDays className="size-3" />
              截止 2026-12-08
            </Badge>
            <MockBadge />
            <ResetButton onClick={reset} />
          </>
        }
      />

      <div className="min-h-0 flex-1 overflow-y-auto bg-[var(--paper)]">
        <div className="mx-auto max-w-[1580px] p-3 sm:p-4 xl:p-5">
          <section className="panel relative mb-3 overflow-hidden p-3.5">
            <div className="absolute inset-y-0 left-0 w-[3px] bg-[var(--violet)]" />
            <div className="flex flex-wrap items-center gap-3">
              <span className="flex size-9 items-center justify-center rounded-[11px] bg-[var(--violet-wash)] text-[var(--violet-strong)]">
                <Waypoints className="size-[18px]" />
              </span>
              <div className="min-w-[190px] flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-[12px] font-semibold">长期采购任务</p>
                  <SignalChip tone="violet">Plan · 跨会话</SignalChip>
                  <SignalChip>Session ≠ Run</SignalChip>
                </div>
                <p className="mt-1 text-[10px] text-[var(--muted-foreground)]">
                  未来两周关注 1 万元以内、适合开发 / 剪辑 / 游戏的笔记本
                </p>
              </div>
              <div className="hidden h-7 w-px bg-[var(--line)] md:block" />
              <div className="flex items-center gap-5">
                <div>
                  <p className="text-[8.5px] text-[var(--faint)]">SPEC</p>
                  <p className="mt-0.5 text-[11px] font-semibold">v3 · 5 项确认</p>
                </div>
                <div>
                  <p className="text-[8.5px] text-[var(--faint)]">Plan</p>
                  <p className="mt-0.5 text-[11px] font-semibold">3 / 5 步完成</p>
                </div>
                <div>
                  <p className="text-[8.5px] text-[var(--faint)]">当前快照</p>
                  <p className="mt-0.5 text-[11px] font-semibold">{currentSnapshot.date}</p>
                </div>
              </div>
            </div>
          </section>

          <div className="grid items-start gap-3 xl:grid-cols-[minmax(0,1fr)_358px]">
            <div className="min-w-0 space-y-3">
              <section className="panel overflow-hidden">
                <div className="flex flex-wrap items-center gap-2 border-b border-[var(--line)] px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Braces className="size-4 text-[var(--violet)]" />
                    <h2 className="text-[13px] font-semibold">采购 SPEC</h2>
                    <SignalChip tone="violet">v3</SignalChip>
                  </div>
                  <button
                    type="button"
                    onClick={() => setChangeOpen((value) => !value)}
                    className="ml-1 flex items-center gap-1 text-[9.5px] text-[var(--muted-foreground)] hover:text-[var(--violet-strong)]"
                  >
                    查看变更
                    <ChevronRight className="size-3" />
                  </button>
                  <div className="ml-auto flex items-center gap-1 rounded-lg bg-[#f1efe9] p-1">
                    {filterOptions.map((option) => (
                      <button
                        key={option.key}
                        type="button"
                        onClick={() => setFilter(option.key)}
                        className={cn(
                          "rounded-md px-2 py-1 text-[9px] font-medium transition-colors",
                          filter === option.key
                            ? "bg-white text-[var(--ink)] shadow-sm"
                            : "text-[var(--muted-foreground)] hover:text-[var(--ink)]",
                        )}
                      >
                        {option.label}
                        <span className="ml-1 text-[8px] opacity-60">
                          {option.count}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {changeOpen && (
                  <div className="border-b border-[var(--line)] bg-[#f8f6f1] px-4 py-2.5">
                    <div className="flex items-center gap-2 text-[9.5px] text-[var(--muted-foreground)]">
                      <GitBranch className="size-3.5 text-[var(--violet)]" />
                      <span className="font-medium text-[var(--ink)]">v2 → v3</span>
                      <span>补充“视频剪辑”场景；建议优惠阈值 ¥500 尚未确认。</span>
                    </div>
                  </div>
                )}

                <div
                  className={cn(
                    "grid bg-[#faf9f5]",
                    filteredFields.length <= 2
                      ? "sm:grid-cols-2"
                      : "sm:grid-cols-2 lg:grid-cols-4",
                  )}
                >
                  {filteredFields.map((field, index) => (
                    <div
                      key={field.key}
                      className={cn(
                        "min-h-[84px] border-b border-r border-[var(--line)] px-3.5 py-3",
                        index % 4 === 0 && "lg:border-l-0",
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[9px] font-medium text-[var(--muted-foreground)]">
                          {field.label}
                        </span>
                        <span
                          className={cn(
                            "rounded px-1.5 py-0.5 text-[7.5px] font-medium",
                            constraintStyle[field.constraint].className,
                          )}
                        >
                          {constraintStyle[field.constraint].label}
                        </span>
                      </div>
                      <p className="mt-2 line-clamp-2 text-[11px] font-semibold leading-[1.45] text-[var(--ink)]">
                        {field.value}
                      </p>
                      <div className="mt-1.5 flex items-start gap-1 text-[8px] text-[var(--faint)]">
                        <CircleDot
                          className={cn(
                            "mt-0.5 size-2.5 shrink-0",
                            field.origin === "confirmed" && "text-[var(--success)]",
                            field.origin === "inferred" && "text-[var(--violet)]",
                          )}
                        />
                        <span className="line-clamp-1">{field.source}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setQueryOpen((value) => !value)}
                  aria-expanded={queryOpen}
                  className="flex w-full items-center gap-2 border-t border-[var(--line)] bg-white px-4 py-2.5 text-left hover:bg-[#faf9f5]"
                >
                  <span className="flex size-6 items-center justify-center rounded-md bg-[var(--violet-wash)] text-[var(--violet-strong)]">
                    <ScanSearch className="size-3.5" />
                  </span>
                  <span className="text-[10px] font-medium">SPEC → 搜索参数</span>
                  <span className="text-[9px] text-[var(--muted-foreground)]">
                    结构化字段已规范化，下游 Tool 可直接消费
                  </span>
                  <span className="ml-auto flex items-center gap-1.5 text-[8.5px] text-[var(--faint)]">
                    {queryOpen ? "收起" : "展开 JSON"}
                    <ChevronDown
                      className={cn(
                        "size-3 transition-transform",
                        queryOpen && "rotate-180",
                      )}
                    />
                  </span>
                </button>
                {queryOpen && (
                  <pre className="overflow-x-auto border-t border-[var(--line)] bg-[#292a35] px-4 py-3 font-mono text-[9.5px] leading-4 text-[#d9d8e3]">
                    {JSON.stringify(querySpec, null, 2)}
                  </pre>
                )}
              </section>

              <section className="panel px-4 py-3">
                <SectionLabel
                  right={
                    <div className="flex gap-1.5">
                      <SignalChip tone="blue">业务 API</SignalChip>
                      <SignalChip tone="neutral">独立文档检索</SignalChip>
                    </div>
                  }
                >
                  <Route className="size-3.5" />
                  能力调用链
                </SectionLabel>
                <div className="mt-3 grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-center gap-2">
                  <ChainItem
                    icon={PackageSearch}
                    label="Product Search Tool"
                    detail="价格 / 型号 / 库存"
                    tone="blue"
                  />
                  <ArrowRight className="size-3 text-[var(--line-strong)]" />
                  <ChainItem
                    icon={FileSearch}
                    label="Document Search Tool"
                    detail="说明 / 保修 / 优惠"
                    tone="teal"
                  />
                  <ArrowRight className="size-3 text-[var(--line-strong)]" />
                  <ChainItem
                    icon={Sparkles}
                    label="采购建议 Skill"
                    detail="能力组织与决策规则"
                    tone="violet"
                  />
                  <ArrowRight className="size-3 text-[var(--line-strong)]" />
                  <ChainItem
                    icon={Bot}
                    label="专家 Agent as Tool"
                    detail="可选独立分支"
                    tone="neutral"
                  />
                </div>
              </section>

              <section className="panel overflow-hidden">
                <div className="flex items-center justify-between gap-2 border-b border-[var(--line)] px-4 py-3">
                  <div className="flex items-center gap-2">
                    <GitBranch className="size-4 text-[var(--violet)]" />
                    <h2 className="text-[13px] font-semibold">执行计划</h2>
                    <Badge variant="success">3 已完成</Badge>
                    <Badge variant="violet">1 进行中</Badge>
                  </div>
                  <span className="text-[8.5px] text-[var(--faint)]">
                    点击步骤查看模拟事件
                  </span>
                </div>

                <div className="grid grid-cols-5 px-4 pb-1 pt-4">
                  {planSteps.map((step, index) => (
                    <button
                      key={step.title}
                      type="button"
                      onClick={() => setSelectedStep(index)}
                      className="group relative min-w-0 pb-1 text-left"
                    >
                      {index < planSteps.length - 1 && (
                        <span
                          className={cn(
                            "absolute left-[18px] right-0 top-[8px] h-px",
                            index < 3 ? "bg-[#a9cbbf]" : "bg-[var(--line)]",
                          )}
                        />
                      )}
                      <span
                        className={cn(
                          "relative z-10 flex size-[17px] items-center justify-center rounded-full border",
                          index < 3
                            ? "border-[#75ad98] bg-[var(--success-bg)] text-[var(--success)]"
                            : index === 3
                              ? "border-[#8f82df] bg-[var(--violet-wash)] text-[var(--violet)]"
                              : "border-[var(--line-strong)] bg-white text-[var(--faint)]",
                          selectedStep === index &&
                            "ring-4 ring-[rgba(91,77,204,0.09)]",
                        )}
                      >
                        {index < 3 ? (
                          <Check className="size-2.5" strokeWidth={3} />
                        ) : index === 3 ? (
                          <span className="size-1.5 animate-pulse rounded-full bg-[var(--violet)]" />
                        ) : (
                          <span className="size-1 rounded-full bg-[var(--line-strong)]" />
                        )}
                      </span>
                      <span
                        className={cn(
                          "mt-2 block pr-2 text-[9px] font-medium leading-[1.45]",
                          selectedStep === index
                            ? "text-[var(--violet-strong)]"
                            : "text-[var(--muted-foreground)]",
                        )}
                      >
                        {step.title}
                      </span>
                      <span className="mt-0.5 block text-[7.5px] text-[var(--faint)]">
                        {step.time}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="mx-4 mb-3 mt-2 flex items-center gap-2.5 rounded-lg bg-[#f6f4ee] px-3 py-2.5">
                  <Clock3 className="size-3.5 shrink-0 text-[var(--violet)]" />
                  <div className="min-w-0 flex-1">
                    <p className="text-[9.5px] font-medium text-[var(--ink)]">
                      {planSteps[selectedStep].title} · {planSteps[selectedStep].state}
                    </p>
                    <p className="mt-0.5 text-[8.5px] text-[var(--muted-foreground)]">
                      {planSteps[selectedStep].detail}
                    </p>
                  </div>
                  <SignalChip
                    tone={
                      selectedStep < 3
                        ? "green"
                        : selectedStep === 3
                          ? "violet"
                          : "neutral"
                    }
                  >
                    {planSteps[selectedStep].time}
                  </SignalChip>
                </div>
              </section>
            </div>

            <aside className="space-y-3">
              <section className="panel p-3.5">
                <SectionLabel
                  right={
                    <span className="text-[8.5px] text-[var(--faint)]">
                      预置快照
                    </span>
                  }
                >
                  <Clock3 className="size-3.5" />
                  执行快照
                </SectionLabel>
                <div className="mt-2.5 grid grid-cols-3 gap-1 rounded-lg bg-[#f1efe9] p-1">
                  {snapshots.map((item, index) => (
                    <button
                      key={item.date}
                      type="button"
                      onClick={() => {
                        setSnapshot(index);
                        setSelectedStep(index === 0 ? 1 : index === 1 ? 3 : 3);
                      }}
                      className={cn(
                        "rounded-md px-1 py-1.5 text-center transition-all",
                        snapshot === index
                          ? "bg-white shadow-sm"
                          : "hover:bg-white/60",
                      )}
                    >
                      <span
                        className={cn(
                          "block text-[9.5px] font-medium",
                          snapshot === index
                            ? "text-[var(--ink)]"
                            : "text-[var(--muted-foreground)]",
                        )}
                      >
                        {item.date}
                      </span>
                      <span className="mt-0.5 block text-[7.5px] text-[var(--faint)]">
                        {item.weekday}
                      </span>
                    </button>
                  ))}
                </div>
                <div className="mt-3 flex items-start gap-2.5">
                  <span
                    className={cn(
                      "flex size-7 shrink-0 items-center justify-center rounded-md",
                      currentSnapshot.tone === "amber"
                        ? "bg-[var(--warning-bg)] text-[var(--warning)]"
                        : currentSnapshot.tone === "green"
                          ? "bg-[var(--success-bg)] text-[var(--success)]"
                          : "bg-[var(--blue-bg)] text-[var(--blue)]",
                    )}
                  >
                    {currentSnapshot.tone === "amber" ? (
                      <TrendingDown className="size-3.5" />
                    ) : currentSnapshot.tone === "green" ? (
                      <PackageSearch className="size-3.5" />
                    ) : (
                      <Filter className="size-3.5" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="text-[10px] font-semibold">
                        {currentSnapshot.title}
                      </p>
                      <SignalChip
                        tone={
                          currentSnapshot.tone === "amber"
                            ? "amber"
                            : currentSnapshot.tone === "green"
                              ? "green"
                              : "blue"
                        }
                      >
                        {currentSnapshot.state}
                      </SignalChip>
                    </div>
                    <p className="mt-1 text-[9px] leading-[1.55] text-[var(--muted-foreground)]">
                      {currentSnapshot.detail}
                    </p>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-3 divide-x divide-[var(--line)] rounded-lg border border-[var(--line)] bg-[#faf9f5] py-2">
                  <div className="px-2">
                    <p className="text-[7.5px] text-[var(--faint)]">模拟价格</p>
                    <p className="mt-0.5 text-[10px] font-semibold data-number">
                      {currentSnapshot.price}
                    </p>
                  </div>
                  <div className="px-2">
                    <p className="text-[7.5px] text-[var(--faint)]">库存</p>
                    <p className="mt-0.5 text-[10px] font-semibold">
                      {currentSnapshot.stock}
                    </p>
                  </div>
                  <div className="px-2">
                    <p className="text-[7.5px] text-[var(--faint)]">变化</p>
                    <p className="mt-0.5 text-[10px] font-semibold text-[var(--violet-strong)]">
                      {currentSnapshot.delta}
                    </p>
                  </div>
                </div>
              </section>

              <section className="panel overflow-hidden">
                <div className="flex items-center justify-between border-b border-[var(--line)] px-3.5 py-3">
                  <div className="flex items-center gap-2">
                    <FileSearch className="size-3.5 text-[var(--teal)]" />
                    <h2 className="text-[12px] font-semibold">检索证据</h2>
                  </div>
                  <SignalChip tone="blue">6 个命中段落</SignalChip>
                </div>
                <div className="space-y-2 p-2.5">
                  {[0, 1, 2].map((index) => (
                    <EvidenceCard
                      key={evidenceDocs[index].title}
                      index={index}
                      open={openDocs.includes(index)}
                      onToggle={() =>
                        setOpenDocs((indices) =>
                          indices.includes(index)
                            ? indices.filter((value) => value !== index)
                            : [...indices, index],
                        )
                      }
                    />
                  ))}
                </div>
              </section>

              <section className="panel overflow-hidden">
                <div className="flex items-center justify-between border-b border-[var(--line)] px-3.5 py-3">
                  <div className="flex items-center gap-2">
                    <MessageSquareText className="size-3.5 text-[var(--violet)]" />
                    <h2 className="text-[12px] font-semibold">Context 摘要</h2>
                  </div>
                  <SignalChip tone="violet">模拟快照</SignalChip>
                </div>
                <div className="p-3.5">
                  <p className="text-[9.5px] leading-[1.65] text-[var(--muted-foreground)]">
                    用户计划在两周内购买一台预算 ¥10,000
                    以内的笔记本，优先满足开发、剪辑与游戏；确认 32GB
                    偏好和性能优先。最新监控结论：{currentSnapshot.detail}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSourceOpen((value) => !value)}
                    className="mt-2.5 flex items-center gap-1 text-[9px] font-medium text-[var(--violet-strong)] hover:underline"
                  >
                    查看原始信息
                    <ChevronRight
                      className={cn(
                        "size-3 transition-transform",
                        sourceOpen && "rotate-90",
                      )}
                    />
                  </button>
                  {sourceOpen && (
                    <div className="mt-2 rounded-lg border border-[var(--violet-line)] bg-[var(--violet-wash)] px-2.5 py-2">
                      <p className="text-[8px] font-medium uppercase tracking-wide text-[var(--violet-strong)]">
                        原始用户消息 · 2026-11-24
                      </p>
                      <p className="mt-1 text-[9px] leading-[1.6] text-[#5e587f]">
                        “未来两周帮我关注一万元以内适合开发、剪视频和游戏的笔记本。性能优先，最好
                        32GB 内存，有合适优惠时提醒我。”
                      </p>
                    </div>
                  )}
                </div>
              </section>

              <SafeNote>
                “监测中”只展示预置执行快照。没有真实后台定时器、短信、邮件或外部提醒服务。
              </SafeNote>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
