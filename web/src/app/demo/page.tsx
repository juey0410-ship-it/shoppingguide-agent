import Link from "next/link";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Braces,
  Check,
  ChevronRight,
  CircleDot,
  Clock3,
  FileSearch,
  GitBranch,
  Layers3,
  PackageCheck,
  ShoppingBag,
  Sparkles,
  TestTube2,
  Waypoints,
} from "lucide-react";

import { MockBadge, StatusDot } from "@/components/demo/shared";
import { Badge } from "@/components/ui/badge";

const stages = [
  {
    href: "/demo/stage-1",
    week: "第 1 周",
    index: "01",
    title: "购物助理",
    subtitle: "从对话到模拟订单",
    description:
      "多轮澄清、业务 Tool 调用、候选商品与写操作结果，在同一条会话中完成。",
    icon: ShoppingBag,
    accent: "violet",
    stat: "3 个候选 · 1 个模拟订单",
  },
  {
    href: "/demo/stage-2",
    week: "第 2 周",
    index: "02",
    title: "长期任务",
    subtitle: "SPEC 驱动计划执行",
    description:
      "把自然语言固化为采购 SPEC，并在跨会话 Plan 中连接业务 API、文档证据和 Context。",
    icon: Waypoints,
    accent: "blue",
    stat: "7 项 SPEC · 5 步计划",
  },
  {
    href: "/demo/stage-3",
    week: "第 3–4 周",
    index: "03",
    title: "评估中心",
    subtitle: "定位、优化与验证",
    description:
      "从业务失败进入 Trace，定位参数漂移根因，再用 Judge、候选方案与回归样例完成闭环。",
    icon: Activity,
    accent: "amber",
    stat: "6 个 Case · 5 类安全测试",
  },
];

function HeroFlow() {
  return (
    <div className="relative min-h-[248px] overflow-hidden rounded-xl border border-white/[0.08] bg-[#282936] p-4 text-white shadow-[0_18px_40px_rgba(24,24,35,0.16)]">
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-35" />
      <div className="relative flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex size-7 items-center justify-center rounded-lg bg-white/10 text-[#c8c1ff]">
            <Bot className="size-3.5" />
          </span>
          <div>
            <p className="text-[10.5px] font-medium">执行链路快照</p>
            <p className="text-[8px] text-[#8f91a4]">固定教学数据 · 非实时运行</p>
          </div>
        </div>
        <span className="flex items-center gap-1 rounded-full border border-[#53675f] bg-[#263a35] px-2 py-0.5 text-[8px] text-[#91c7b7]">
          <StatusDot tone="success" />
          Mock 已完成
        </span>
      </div>

      <div className="relative mt-4 grid grid-cols-[1fr_22px_1fr_22px_1fr] items-center">
        <div className="rounded-lg border border-white/[0.09] bg-white/[0.055] p-2.5">
          <div className="flex items-center gap-1.5 text-[#bdb5ff]">
            <Braces className="size-3" />
            <span className="text-[8px] font-semibold uppercase tracking-[0.08em]">
              SPEC
            </span>
          </div>
          <p className="mt-2 text-[10px] font-medium">开发 / 剪辑 / 游戏</p>
          <p className="mt-0.5 text-[8.5px] text-[#9697a8]">预算 ≤ ¥10,000</p>
          <div className="mt-2 flex gap-1">
            <span className="rounded bg-white/[0.07] px-1.5 py-0.5 text-[7px] text-[#b6b6c4]">
              32GB
            </span>
            <span className="rounded bg-white/[0.07] px-1.5 py-0.5 text-[7px] text-[#b6b6c4]">
              性能优先
            </span>
          </div>
        </div>
        <div className="flex justify-center text-[#77798b]">
          <ArrowRight className="size-3.5" />
        </div>
        <div className="rounded-lg border border-white/[0.09] bg-white/[0.055] p-2.5">
          <div className="flex items-center gap-1.5 text-[#91c7de]">
            <GitBranch className="size-3" />
            <span className="text-[8px] font-semibold uppercase tracking-[0.08em]">
              PLAN
            </span>
          </div>
          <div className="mt-2 space-y-1.5">
            {["提取 SPEC", "查询候选", "核对证据"].map((label, index) => (
              <div key={label} className="flex items-center gap-1.5 text-[8px]">
                <span className="flex size-3.5 items-center justify-center rounded-full bg-[#395348] text-[#9ed1ba]">
                  <Check className="size-2" strokeWidth={3} />
                </span>
                <span className="text-[#b6b7c4]">{label}</span>
                <span className="ml-auto text-[7px] text-[#66687a]">
                  {index === 2 ? "已完成" : "✓"}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/[0.08]">
            <div className="h-full w-3/5 rounded-full bg-[#79a8d4]" />
          </div>
        </div>
        <div className="flex justify-center text-[#77798b]">
          <ArrowRight className="size-3.5" />
        </div>
        <div className="rounded-lg border border-white/[0.09] bg-white/[0.055] p-2.5">
          <div className="flex items-center gap-1.5 text-[#e2b76e]">
            <Activity className="size-3" />
            <span className="text-[8px] font-semibold uppercase tracking-[0.08em]">
              EVAL
            </span>
          </div>
          <div className="mt-2 flex items-end justify-between">
            <div>
              <p className="text-[7.5px] text-[#818294]">任务成功率</p>
              <p className="mt-0.5 text-[18px] font-semibold tracking-[-0.03em]">
                87.0%
              </p>
            </div>
            <span className="mb-1 rounded bg-[#45392a] px-1.5 py-0.5 text-[7px] text-[#e3bd7e]">
              模拟指标
            </span>
          </div>
          <div className="mt-2 flex items-center gap-1 text-[7.5px] text-[#b4a889]">
            <TestTube2 className="size-2.5" />
            BC-001 已定位
          </div>
        </div>
      </div>

      <div className="relative mt-3 flex items-center gap-2 rounded-lg border border-white/[0.07] bg-black/10 px-2.5 py-2">
        <FileSearch className="size-3.5 text-[#86b39f]" />
        <span className="text-[8px] text-[#999bab]">业务 API + 文档证据</span>
        <span className="ml-auto font-mono text-[7.5px] text-[#6e7082]">
          trace · judge · approval
        </span>
      </div>
    </div>
  );
}

function StageIllustration({ stage }: { stage: number }) {
  if (stage === 1) {
    return (
      <div className="relative h-[126px] overflow-hidden rounded-lg border border-[#e4dfd5] bg-[#f8f6f1] p-2.5">
        <div className="absolute inset-y-0 left-0 w-[30px] bg-[#2a2b37]" />
        <div className="absolute left-[9px] top-3 size-2.5 rounded bg-[#b9afff]" />
        <div className="absolute left-[8px] top-8 h-1 w-3.5 rounded bg-white/25" />
        <div className="absolute left-[8px] top-[45px] h-1 w-3.5 rounded bg-white/15" />
        <div className="ml-8 grid h-full grid-cols-[1fr_68px] gap-2">
          <div className="space-y-1.5 pt-1">
            <div className="ml-auto h-5 w-[72%] rounded-md rounded-tr-sm bg-[#343541]" />
            <div className="flex gap-1">
              <span className="size-4 rounded-full bg-[#5b4dcc]" />
              <div className="h-8 flex-1 rounded-md border border-[#e3ded4] bg-white p-1.5">
                <div className="h-1 w-3/4 rounded bg-[#dcd9d1]" />
                <div className="mt-1 h-1 w-1/2 rounded bg-[#ebe8e1]" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-1">
              {[0, 1, 2].map((item) => (
                <div
                  key={item}
                  className={
                    item === 1
                      ? "h-[41px] rounded-md border border-[#b9b0ea] bg-white p-1"
                      : "h-[41px] rounded-md border border-[#e3ded4] bg-white p-1"
                  }
                >
                  <div className="h-4 rounded bg-[#e8e4ef]" />
                  <div className="mt-1 h-1 w-4/5 rounded bg-[#dbd7cf]" />
                  <div className="mt-0.5 h-1 w-1/2 rounded bg-[#ece9e2]" />
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-1.5 pt-1">
            <div className="h-[48px] rounded-md border border-[#e3ded4] bg-white p-1.5">
              <div className="h-1 w-1/2 rounded bg-[#d6d2ca]" />
              <div className="mt-1 h-1 w-4/5 rounded bg-[#ece8e1]" />
              <div className="mt-1 h-1 w-2/3 rounded bg-[#ece8e1]" />
            </div>
            <div className="h-[58px] rounded-md border border-[#cae5d9] bg-[#ebf7f1] p-1.5">
              <div className="flex items-center gap-1">
                <span className="size-2 rounded-full bg-[#6aa990]" />
                <div className="h-1 w-8 rounded bg-[#9abeb0]" />
              </div>
              <div className="mt-2 text-[7px] font-semibold text-[#38705f]">
                MOCK ORDER
              </div>
              <div className="mt-1 h-1 w-3/4 rounded bg-[#c7e1d7]" />
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (stage === 2) {
    return (
      <div className="relative h-[126px] overflow-hidden rounded-lg border border-[#e4dfd5] bg-[#f8f6f1] p-2.5">
        <div className="absolute inset-y-0 left-0 w-[30px] bg-[#2a2b37]" />
        <div className="absolute left-[9px] top-3 size-2.5 rounded bg-[#b9afff]" />
        <div className="absolute left-[8px] top-8 h-1 w-3.5 rounded bg-white/25" />
        <div className="absolute left-[8px] top-[45px] h-1 w-3.5 rounded bg-white/15" />
        <div className="ml-8 grid h-full grid-cols-[1fr_70px] gap-2">
          <div className="space-y-1.5">
            <div className="flex h-6 items-center gap-1.5 rounded-md border border-[#e1dcd2] bg-white px-2">
              <span className="size-2.5 rounded bg-[#ece8fd]" />
              <div className="h-1 w-16 rounded bg-[#d8d4cc]" />
              <span className="ml-auto rounded bg-[#eeecfb] px-1 py-0.5 text-[6px] text-[#5b4dcc]">
                SPEC v3
              </span>
            </div>
            <div className="grid grid-cols-4 gap-1 rounded-md border border-[#e1dcd2] bg-white p-1.5">
              {[0, 1, 2, 3, 4, 5, 6.5].map((item) => (
                <div
                  key={item}
                  className="rounded border border-[#eeeae2] bg-[#faf9f6] p-1"
                >
                  <div className="h-1 w-2/3 rounded bg-[#e1ddd5]" />
                  <div className="mt-1 h-1.5 w-full rounded bg-[#cfcbe7]" />
                </div>
              ))}
            </div>
            <div className="rounded-md border border-[#e1dcd2] bg-white px-1.5 py-1.5">
              <div className="flex items-center">
                {[0, 1, 2, 3, 4].map((item) => (
                  <div key={item} className="flex flex-1 items-center">
                    <span
                      className={
                        item < 3
                          ? "relative z-10 size-2.5 rounded-full border border-[#7eae9b] bg-[#e7f6f2]"
                          : item === 3
                            ? "relative z-10 size-2.5 rounded-full border border-[#887bd8] bg-[#eeecfb]"
                            : "relative z-10 size-2.5 rounded-full border border-[#d8d3c9] bg-white"
                      }
                    />
                    {item < 4 && <span className="h-px flex-1 bg-[#ddd8cf]" />}
                  </div>
                ))}
              </div>
              <div className="mt-1.5 h-1 w-4/5 rounded bg-[#e7e3dc]" />
            </div>
          </div>
          <div className="space-y-1.5">
            <div className="rounded-md border border-[#e1dcd2] bg-white p-1.5">
              <div className="text-[6px] uppercase tracking-wide text-[#9b978f]">
                SNAPSHOT
              </div>
              <div className="mt-1 grid grid-cols-3 gap-0.5">
                {["24", "27", "01"].map((item, index) => (
                  <span
                    key={item}
                    className={
                      index === 2
                        ? "rounded bg-[#eeecfb] py-0.5 text-center text-[6px] text-[#5b4dcc]"
                        : "rounded bg-[#f4f2ec] py-0.5 text-center text-[6px] text-[#908d85]"
                    }
                  >
                    {item}
                  </span>
                ))}
              </div>
              <div className="mt-1.5 text-[8px] font-semibold text-[#36343c]">
                ¥8,699
              </div>
              <div className="mt-0.5 text-[6px] text-[#63927f]">模拟降价 ¥500</div>
            </div>
            <div className="h-[48px] rounded-md border border-[#d8ebe4] bg-white p-1.5">
              <div className="flex items-center gap-1 text-[6px] font-medium text-[#4b7164]">
                <FileSearch className="size-2" />
                检索证据
              </div>
              <div className="mt-1 h-1 w-full rounded bg-[#e3e0d9]" />
              <div className="mt-1 h-1 w-3/4 rounded bg-[#e3e0d9]" />
            </div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="relative h-[126px] overflow-hidden rounded-lg border border-[#e4dfd5] bg-[#f8f6f1] p-2.5">
      <div className="absolute inset-y-0 left-0 w-[30px] bg-[#2a2b37]" />
      <div className="absolute left-[9px] top-3 size-2.5 rounded bg-[#b9afff]" />
      <div className="absolute left-[8px] top-8 h-1 w-3.5 rounded bg-white/25" />
      <div className="absolute left-[8px] top-[45px] h-1 w-3.5 rounded bg-white/15" />
      <div className="ml-8">
        <div className="grid grid-cols-6 gap-1">
          {[87, 94, 3.2, 7.8, 12, 3].map((value, index) => (
            <div
              key={value}
              className="rounded-md border border-[#e3ded4] bg-white px-1 py-1"
            >
              <div className="h-1 w-3/4 rounded bg-[#ede9e2]" />
              <div
                className={
                  index === 4 || index === 5
                    ? "mt-1 text-[8px] font-semibold text-[#ae584f]"
                    : "mt-1 text-[8px] font-semibold text-[#3f3d46]"
                }
              >
                {value}
                {index < 2 ? "%" : ""}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-1.5 grid grid-cols-[1fr_75px] gap-1.5">
          <div className="rounded-md border border-[#e3ded4] bg-white p-1.5">
            {[0, 1, 2, 3].map((item) => (
              <div
                key={item}
                className="flex items-center gap-1 border-b border-[#f0ede7] py-1 last:border-0"
              >
                <span className="text-[5.5px] text-[#99958d]">BC-00{item + 1}</span>
                <div
                  className={
                    item === 0
                      ? "h-1 flex-1 rounded bg-[#e6d9d6]"
                      : "h-1 flex-1 rounded bg-[#ebe8e2]"
                  }
                />
                <span
                  className={
                    item === 0
                      ? "size-1 rounded-full bg-[#cd6a63]"
                      : "size-1 rounded-full bg-[#87ae9e]"
                  }
                />
              </div>
            ))}
          </div>
          <div className="space-y-1">
            <div className="rounded-md border border-[#ded7f0] bg-[#f4f1ff] p-1.5">
              <div className="text-[5.5px] font-medium text-[#5c4cc5]">JUDGE</div>
              <div className="mt-1 h-1 w-full rounded bg-[#d9d2ee]" />
              <div className="mt-1 h-1 w-3/4 rounded bg-[#e4dff2]" />
            </div>
            <div className="rounded-md border border-[#e1dcd2] bg-white p-1.5">
              <div className="text-[5.5px] text-[#8f8b83]">REGRESSION</div>
              <div className="mt-1 flex gap-0.5">
                {[0, 1, 2].map((item) => (
                  <span
                    key={item}
                    className="h-2 flex-1 rounded-sm bg-[#dceee7]"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DemoOverviewPage() {
  return (
    <div className="min-h-dvh bg-[var(--paper)]">
      <header className="flex min-h-[76px] items-center gap-4 border-b border-[var(--line)] bg-[rgba(252,251,247,0.86)] px-4 py-3 backdrop-blur-sm sm:px-6">
        <div>
          <div className="mb-1 flex items-center gap-1.5 text-[10px] text-[var(--faint)]">
            <span>AgentOS</span>
            <ChevronRight className="size-3" />
            <span>演示总览</span>
          </div>
          <h1 className="text-[19px] font-semibold tracking-[-0.025em]">
            电商 Agent 产品实验室
          </h1>
          <p className="mt-0.5 text-[11px] text-[var(--muted-foreground)]">
            一套贯穿任务执行、长期计划与评估优化的高保真演示
          </p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <MockBadge />
          <span className="hidden items-center gap-1.5 text-[9px] text-[var(--faint)] sm:flex">
            <CircleDot className="size-3 text-[var(--success)]" />
            固定数据 · 可重复截图
          </span>
        </div>
      </header>

      <div className="mx-auto max-w-[1560px] p-4 sm:p-6 xl:p-7">
        <section className="overflow-hidden rounded-[18px] border border-[#ddd7cb] bg-[linear-gradient(125deg,#fcfbf7_0%,#f5f2ea_52%,#f1edf7_100%)] p-4 shadow-panel sm:p-5 xl:p-6">
          <div className="grid items-center gap-5 lg:grid-cols-[1.08fr_0.92fr] xl:gap-8">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="violet">
                  <Sparkles className="size-2.5" />
                  产品课程演示
                </Badge>
                <Badge>
                  <Layers3 className="size-2.5" />
                  三阶段完整案例
                </Badge>
              </div>
              <h2 className="mt-4 max-w-[620px] text-balance text-[30px] font-semibold leading-[1.18] tracking-[-0.04em] text-[var(--ink)] sm:text-[36px] xl:text-[42px]">
                不只让 Agent 回答，
                <br />
                让每一步工作都可被看见。
              </h2>
              <p className="mt-3 max-w-[580px] text-[12px] leading-[1.8] text-[var(--muted-foreground)]">
                从一笔完整的模拟采购开始，逐步进入结构化 SPEC、跨会话
                Plan、业务证据，以及可排查的 Trace 与候选优化。所有结果均为本地 Mock。
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <Link
                  href="/demo/stage-1"
                  className="inline-flex h-9 items-center gap-2 rounded-lg bg-[var(--ink)] px-4 text-[11px] font-medium text-white shadow-sm transition-colors hover:bg-[var(--ink-soft)]"
                >
                  从购物案例开始
                  <ArrowRight className="size-3.5" />
                </Link>
                <Link
                  href="/demo/stage-3"
                  className="inline-flex h-9 items-center gap-2 rounded-lg border border-[var(--line-strong)] bg-white px-4 text-[11px] font-medium text-[var(--ink)] transition-colors hover:bg-[#f8f6f1]"
                >
                  直接查看评估中心
                  <ArrowUpRight className="size-3.5" />
                </Link>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[9px] text-[var(--muted-foreground)]">
                <span className="flex items-center gap-1.5">
                  <PackageCheck className="size-3 text-[var(--success)]" />
                  无后端依赖
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock3 className="size-3 text-[var(--violet)]" />
                  打开即完整案例
                </span>
                <span className="flex items-center gap-1.5">
                  <TestTube2 className="size-3 text-[var(--warning)]" />
                  数据、Trace 与指标均明确标注
                </span>
              </div>
            </div>
            <HeroFlow />
          </div>
        </section>

        <div className="mb-3 mt-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-[16px] font-semibold tracking-[-0.02em]">
              三阶段业务演示
            </h2>
            <p className="mt-1 text-[10.5px] text-[var(--muted-foreground)]">
              使用同一商品场景，逐步展开 Agent 的任务、计划与质量闭环
            </p>
          </div>
          <span className="hidden text-[9px] text-[var(--faint)] sm:block">
            点击进入完整工作台
          </span>
        </div>

        <section className="grid gap-3 lg:grid-cols-3">
          {stages.map((stage, index) => {
            const Icon = stage.icon;
            const accentStyles = {
              violet: "bg-[var(--violet-wash)] text-[var(--violet-strong)]",
              blue: "bg-[var(--blue-bg)] text-[var(--blue)]",
              amber: "bg-[var(--warning-bg)] text-[var(--warning)]",
            };
            return (
              <Link
                key={stage.href}
                href={stage.href}
                className="group panel overflow-hidden p-3.5 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--line-strong)] hover:shadow-lift"
              >
                <div className="mb-3 flex items-start gap-2.5">
                  <span
                    className={`flex size-9 shrink-0 items-center justify-center rounded-[10px] ${accentStyles[stage.accent as keyof typeof accentStyles]}`}
                  >
                    <Icon className="size-[17px]" />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] font-semibold uppercase tracking-[0.11em] text-[var(--faint)]">
                        {stage.week}
                      </span>
                      <span className="font-mono text-[8px] text-[var(--line-strong)]">
                        / {stage.index}
                      </span>
                    </div>
                    <h3 className="mt-0.5 text-[14px] font-semibold">
                      {stage.title}
                    </h3>
                    <p className="text-[9px] text-[var(--muted-foreground)]">
                      {stage.subtitle}
                    </p>
                  </div>
                  <ArrowUpRight className="ml-auto size-4 text-[var(--faint)] transition-colors group-hover:text-[var(--violet)]" />
                </div>
                <StageIllustration stage={index + 1} />
                <p className="mt-3 text-[10px] leading-[1.65] text-[var(--muted-foreground)]">
                  {stage.description}
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-[var(--line)] pt-2.5">
                  <span className="text-[8.5px] font-medium text-[var(--faint)]">
                    {stage.stat}
                  </span>
                  <span className="flex items-center gap-1 text-[9px] font-medium text-[var(--ink)] group-hover:text-[var(--violet-strong)]">
                    进入演示
                    <ChevronRight className="size-3" />
                  </span>
                </div>
              </Link>
            );
          })}
        </section>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1 text-[8.5px] text-[var(--faint)]">
          <span>
            AgentOS Demo · Next.js / TypeScript / Tailwind CSS / shadcn/ui
          </span>
          <span>所有业务数据、订单、指标与诊断均为确定性教学 Mock</span>
        </div>
      </div>
    </div>
  );
}
