"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  Bot,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleDollarSign,
  ClipboardList,
  Clock3,
  Database,
  Gamepad2,
  Laptop,
  LoaderCircle,
  PackageCheck,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";

import { ProductVisual } from "@/components/demo/product-visual";
import { useDemo } from "@/components/demo/demo-context";
import {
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
import { products, yuan, type Product } from "@/lib/demo-data/products";
import { cn } from "@/lib/utils";

const initialSelected = "NB-B26";

const sessionCopy = {
  laptop: {
    title: "挑一台适合开发和游戏的笔记本",
    description: "已完成需求澄清、候选筛选与模拟下单",
  },
  aircon: {
    title: "给父母挑一台安静的空调",
    description: "已比较 3 款适老机型，等待确认安装条件",
  },
  logistics: {
    title: "订单物流咨询",
    description: "已查询模拟物流状态，无需写操作",
  },
};

function ToolEvent({
  type,
  name,
  summary,
  input,
  output,
  write = false,
}: {
  type: string;
  name: string;
  summary: string;
  input: string;
  output: string;
  write?: boolean;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="overflow-hidden rounded-[11px] border border-[var(--line)] bg-[rgba(250,249,245,0.9)]">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex w-full items-center gap-3 px-3 py-2.5 text-left hover:bg-[var(--surface-hover)]"
      >
        <span
          className={cn(
            "flex size-7 shrink-0 items-center justify-center rounded-md",
            write
              ? "bg-[var(--success-bg)] text-[var(--success)]"
              : "bg-[var(--violet-wash)] text-[var(--violet-strong)]",
          )}
        >
          {write ? (
            <PackageCheck className="size-3.5" />
          ) : (
            <Database className="size-3.5" />
          )}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2">
            <span className="font-mono text-[11px] font-medium text-[var(--ink)]">
              {name}
            </span>
            <span className="rounded bg-[#eeebe4] px-1.5 py-0.5 text-[9px] text-[var(--muted-foreground)]">
              {type}
            </span>
            {write && (
              <span className="text-[9px] font-medium text-[var(--warning)]">
                模拟写操作
              </span>
            )}
          </span>
          <span className="mt-0.5 block truncate text-[10.5px] text-[var(--muted-foreground)]">
            {summary}
          </span>
        </span>
        <span className="flex items-center gap-2 text-[10px] text-[var(--faint)]">
          <span>已完成</span>
          <Check className="size-3.5 text-[var(--success)]" />
          <ChevronDown
            className={cn(
              "size-3.5 transition-transform",
              open && "rotate-180",
            )}
          />
        </span>
      </button>
      {open && (
        <div className="grid gap-2 border-t border-[var(--line)] bg-[#f7f6f2] p-3 text-[10px] md:grid-cols-2">
          <div>
            <p className="mb-1 font-medium text-[var(--muted-foreground)]">输入</p>
            <pre className="overflow-x-auto rounded-md bg-white p-2 font-mono leading-4 text-[#55535d]">
              {input}
            </pre>
          </div>
          <div>
            <p className="mb-1 font-medium text-[var(--muted-foreground)]">输出</p>
            <pre className="overflow-x-auto rounded-md bg-white p-2 font-mono leading-4 text-[#55535d]">
              {output}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}

function UserMessage({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex justify-end gap-2.5 reveal">
      <div className="max-w-[82%] rounded-[14px_14px_4px_14px] bg-[var(--ink)] px-3.5 py-2.5 text-[12px] leading-[1.6] text-white shadow-sm">
        {children}
      </div>
      <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-white text-[var(--muted-foreground)]">
        <UserRound className="size-3.5" />
      </span>
    </div>
  );
}

function AgentMessage({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2.5 reveal">
      <span className="relative mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-[var(--violet)] text-white shadow-sm">
        <Sparkles className="size-3.5" />
        <span className="absolute -bottom-0.5 -right-0.5 size-2 rounded-full border-2 border-[var(--surface)] bg-[#67b39a]" />
      </span>
      <div className="max-w-[86%] text-[12px] leading-[1.68] text-[#44434b]">
        {children}
      </div>
    </div>
  );
}

function ProductCard({
  product,
  selected,
  onSelect,
  dense,
}: {
  product: Product;
  selected: boolean;
  onSelect: () => void;
  dense?: boolean;
}) {
  if (dense) {
    return (
      <button
        type="button"
        onClick={onSelect}
        className={cn(
          "flex w-full items-center gap-2.5 rounded-lg border p-2 text-left transition-all",
          selected
            ? "border-[#bcb4eb] bg-[var(--violet-wash)] shadow-sm"
            : "border-transparent hover:border-[var(--line)] hover:bg-[var(--surface-hover)]",
        )}
      >
        <ProductVisual tone={product.tone} compact />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[11px] font-semibold text-[var(--ink)]">
            {product.name}
          </span>
          <span className="mt-1 flex items-center gap-1.5 text-[9.5px] text-[var(--muted-foreground)]">
            <span>{product.id}</span>
            <span>·</span>
            <span>{product.memory}</span>
          </span>
          <span className="mt-1 block text-[11px] font-semibold data-number">
            {yuan(product.price)}
          </span>
        </span>
        {selected && (
          <CheckCircle2 className="size-4 shrink-0 text-[var(--violet)]" />
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "group relative min-w-0 overflow-hidden rounded-xl border bg-white p-2.5 text-left transition-all duration-150",
        selected
          ? "border-[#bdb5e8] shadow-[0_8px_22px_rgba(76,62,147,0.1)]"
          : "border-[var(--line)] hover:-translate-y-0.5 hover:border-[var(--line-strong)] hover:shadow-[0_8px_18px_rgba(37,35,48,0.06)]",
      )}
      aria-pressed={selected}
    >
      {product.recommended && (
        <span className="absolute right-2 top-2 z-10 inline-flex items-center gap-1 rounded-full bg-[var(--violet)] px-2 py-0.5 text-[8.5px] font-medium text-white shadow-sm">
          <Sparkles className="size-2.5" />
          Agent 推荐
        </span>
      )}
      <ProductVisual tone={product.tone} />
      <div className="mt-2 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-[12px] font-semibold tracking-[-0.01em]">
            {product.name}
          </p>
          <p className="mt-0.5 text-[9px] text-[var(--faint)]">{product.id}</p>
        </div>
        {selected && (
          <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-[var(--violet)] text-white">
            <Check className="size-2.5" strokeWidth={3} />
          </span>
        )}
      </div>
      <p className="mt-1.5 text-[11px] font-semibold data-number">
        {yuan(product.price)}
      </p>
      <div className="mt-2 flex flex-wrap gap-1">
        <span className="rounded bg-[#f1efe9] px-1.5 py-0.5 text-[8.5px] text-[var(--muted-foreground)]">
          {product.memory}
        </span>
        <span className="rounded bg-[#f1efe9] px-1.5 py-0.5 text-[8.5px] text-[var(--muted-foreground)]">
          {product.gpu}
        </span>
        <span className="rounded bg-[#f1efe9] px-1.5 py-0.5 text-[8.5px] text-[var(--muted-foreground)]">
          库存 {product.stock}
        </span>
      </div>
      <p className="mt-2 line-clamp-2 min-h-7 text-[9.5px] leading-3.5 text-[var(--muted-foreground)]">
        {product.reason}
      </p>
    </button>
  );
}

function OtherSession({ session }: { session: "aircon" | "logistics" }) {
  const isAircon = session === "aircon";
  const title = isAircon ? "给父母挑一台安静的空调" : "订单物流咨询";
  const demand = isAircon
    ? "1.5 匹、卧室使用、安静优先、预算 ¥4,000 内"
    : "查询模拟订单 MOCK-20261118-0213";

  return (
    <>
      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-7">
        <div className="mx-auto max-w-[760px] space-y-5">
          <div className="flex items-center gap-2 text-[10px] text-[var(--faint)]">
            <Clock3 className="size-3" />
            2026-11-22 14:30 · 历史演示会话
          </div>
          <UserMessage>{demand}</UserMessage>
          <AgentMessage>
            <p>
              {isAircon
                ? "我按卧室面积、夜间噪音和预算筛出了 3 款。当前为预置对话，更多家庭条件还需在下一次会话中确认。"
                : "已查询该模拟订单：包裹在华东分拨中心，状态为“运输中”。此结果来自固定物流样例。"}
            </p>
          </AgentMessage>
          <ToolEvent
            type={isAircon ? "READ" : "READ"}
            name={isAircon ? "search_products" : "get_mock_logistics"}
            summary={
              isAircon
                ? "返回 3 个候选 · 静音与预算条件已应用"
                : "返回运输节点 2 个 · 无个人信息"
            }
            input={
              isAircon
                ? '{"category":"air_conditioner","budget_max":4000,"quiet":true}'
                : '{"order_id":"MOCK-20261118-0213"}'
            }
            output={
              isAircon
                ? '{"results":3,"price_range":"¥3,299–¥3,899"}'
                : '{"status":"in_transit","node":"华东分拨中心"}'
            }
          />
          <div className="panel-flat p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[12px] font-semibold">{title}</p>
                <p className="mt-1 text-[10px] text-[var(--muted-foreground)]">
                  该示例会话只展示固定 Mock 状态
                </p>
              </div>
              <Badge variant="success">
                <CheckCircle2 className="size-2.5" />
                已完成
              </Badge>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-[var(--line)] bg-[rgba(252,251,247,0.96)] px-4 py-3 sm:px-6">
        <div className="mx-auto flex max-w-[780px] items-center gap-3 rounded-xl border border-[var(--line)] bg-white px-3 py-2 text-[11px] text-[var(--faint)]">
          历史演示对话只读 · 点击侧栏“开发 + 游戏笔记本”返回完整案例
        </div>
      </div>
    </>
  );
}

export default function StageOnePage() {
  const { activeSession, setActiveSession } = useDemo();
  const [selectedId, setSelectedId] = useState(initialSelected);
  const [draft, setDraft] = useState("");
  const [extraMessages, setExtraMessages] = useState<string[]>([]);
  const [thinking, setThinking] = useState(false);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const selected = products.find((product) => product.id === selectedId)!;
  const copy =
    activeSession === "laptop" ? sessionCopy.laptop : sessionCopy[activeSession];

  useEffect(() => {
    scrollerRef.current?.scrollTo({ top: 0 });
  }, [activeSession]);

  const reset = () => {
    setActiveSession("laptop");
    setSelectedId(initialSelected);
    setDraft("");
    setExtraMessages([]);
    setThinking(false);
  };

  const sendDemoMessage = () => {
    const message = draft.trim();
    if (!message || thinking) return;
    setDraft("");
    setExtraMessages((messages) => [...messages, message]);
    setThinking(true);
    window.setTimeout(() => {
      setThinking(false);
      setExtraMessages((messages) => [
        ...messages,
        "当前展示的是预置教学对话。你可以点击商品卡查看详情，或使用“重置演示”回到完整案例。",
      ]);
      requestAnimationFrame(() => {
        scrollerRef.current?.scrollTo({
          top: scrollerRef.current.scrollHeight,
          behavior: "smooth",
        });
      });
    }, 650);
  };

  return (
    <div className="flex h-dvh min-h-[720px] flex-col overflow-hidden">
      <PageHeader
        section="购物助理"
        title={copy.title}
        description={copy.description}
        status={<MockBadge />}
        actions={
          <>
            <Badge variant="success" className="hidden sm:inline-flex">
              <StatusDot pulse />
              购物任务已完成
            </Badge>
            <ResetButton onClick={reset} />
          </>
        }
      />

      <div className="grid min-h-0 flex-1 grid-cols-1 overflow-hidden xl:grid-cols-[minmax(0,1fr)_344px]">
        <section className="flex min-h-0 min-w-0 flex-col bg-[var(--surface)]">
          {activeSession === "laptop" ? (
            <>
              <div
                ref={scrollerRef}
                className="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-6"
              >
                <div className="mx-auto flex max-w-[820px] flex-col gap-4">
                  <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
                    <div className="flex items-center gap-2 text-[10px] text-[var(--muted-foreground)]">
                      <span className="flex size-5 items-center justify-center rounded-md bg-[#eae6dd] text-[#756c5e]">
                        <Laptop className="size-3" />
                      </span>
                      <span>会话从需求澄清开始</span>
                    </div>
                    <span className="text-[10px] text-[var(--faint)]">
                      2026-11-24 10:14
                    </span>
                  </div>

                  <UserMessage>
                    我想买台一万元以内的笔记本，主要写代码，偶尔玩大型游戏。
                  </UserMessage>

                  <AgentMessage>
                    <p>
                      好的。你更在乎轻便还是性能？我会按
                      <strong className="font-semibold text-[var(--ink)]">
                        {" "}
                        预算、用途和重量{" "}
                      </strong>
                      一起筛选。
                    </p>
                  </AgentMessage>

                  <UserMessage>
                    性能优先，最好 32GB 内存，重量别太夸张。
                  </UserMessage>

                  <ToolEvent
                    type="READ"
                    name="search_products · get_inventory"
                    summary="3 个候选 · 库存核对完成 · 固定示例结果"
                    input='{"category":"laptop","price_max":10000,"memory_gb":32,"priority":"performance"}'
                    output='{"results":["NB-A17","NB-B26","NB-C08"],"available":[12,8,5]}'
                  />

                  <AgentMessage>
                    <p>
                      找到三款符合主要条件的候选。我把
                      <strong className="font-semibold text-[var(--ink)]">
                        {" "}
                        极光 Studio 16{" "}
                      </strong>
                      排在第一位：它在预算内同时保留了 32GB 内存和独显，重量也还能接受。
                    </p>
                  </AgentMessage>

                  <div className="ml-9">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-[10px] font-medium text-[var(--muted-foreground)]">
                        候选商品 · 点击切换右侧详情
                      </span>
                      <span className="text-[9px] text-[var(--faint)]">
                        价格均为模拟数据
                      </span>
                    </div>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {products.map((product) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          selected={selectedId === product.id}
                          onSelect={() => setSelectedId(product.id)}
                        />
                      ))}
                    </div>
                  </div>

                  <UserMessage>那就第二款，按这个买。</UserMessage>

                  <ToolEvent
                    type="WRITE"
                    name="create_mock_order"
                    summary="已创建 MOCK-20261124-0086 · 仅修改本地演示状态"
                    input='{"product_id":"NB-B26","quantity":1,"confirm":true}'
                    output='{"order_id":"MOCK-20261124-0086","amount":9199,"status":"created"}'
                    write
                  />

                  <AgentMessage>
                    <p>
                      已为你创建
                      <strong className="font-semibold text-[var(--ink)]">
                        {" "}
                        模拟订单 MOCK-20261124-0086
                      </strong>
                      ，金额 ¥9,199。订单不会提交到真实商城，也没有支付环节。
                    </p>
                  </AgentMessage>

                  {extraMessages.map((message, index) =>
                    index % 2 === 0 ? (
                      <UserMessage key={`${message}-${index}`}>{message}</UserMessage>
                    ) : (
                      <AgentMessage key={`${message}-${index}`}>
                        <p>{message}</p>
                      </AgentMessage>
                    ),
                  )}

                  {thinking && (
                    <div className="ml-9 flex items-center gap-2 text-[10.5px] text-[var(--muted-foreground)]">
                      <LoaderCircle className="size-3.5 animate-spin text-[var(--violet)]" />
                      正在整理预置演示回应…
                    </div>
                  )}
                </div>
              </div>

              <div className="border-t border-[var(--line)] bg-[rgba(252,251,247,0.96)] px-4 pb-3 pt-2.5 sm:px-6">
                <div className="mx-auto max-w-[820px]">
                  <div className="flex items-end gap-2 rounded-xl border border-[var(--line-strong)] bg-white p-1.5 pl-3 shadow-[0_4px_16px_rgba(36,34,47,0.04)] transition-[border,box-shadow] focus-within:border-[#bbb4e8] focus-within:shadow-[0_5px_20px_rgba(72,56,162,0.08)]">
                    <input
                      value={draft}
                      onChange={(event) => setDraft(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" && !event.shiftKey) {
                          event.preventDefault();
                          sendDemoMessage();
                        }
                      }}
                      aria-label="发送演示消息"
                      placeholder="输入消息，体验本地预置回应…"
                      className="h-9 min-w-0 flex-1 bg-transparent text-[11.5px] text-[var(--ink)] outline-none placeholder:text-[var(--faint)]"
                    />
                    <Button
                      size="icon"
                      variant="accent"
                      className="size-8 rounded-lg"
                      onClick={sendDemoMessage}
                      disabled={!draft.trim() || thinking}
                      aria-label="发送演示消息"
                    >
                      <ArrowUp className="size-4" />
                    </Button>
                  </div>
                  <p className="mt-1.5 flex items-center gap-1.5 px-1 text-[9px] text-[var(--faint)]">
                    <ShieldCheck className="size-3" />
                    演示对话不连接真实模型；发送后只显示本地预设回应
                  </p>
                </div>
              </div>
            </>
          ) : (
            <OtherSession session={activeSession} />
          )}
        </section>

        <aside className="hidden min-h-0 overflow-y-auto border-l border-[var(--line)] bg-[#f4f2ec] p-4 xl:block">
          {activeSession === "laptop" ? (
            <div className="space-y-3">
              <div className="panel p-4">
                <SectionLabel
                  right={
                    <SignalChip tone="green">
                      <CheckCircle2 className="size-2.5" />
                      5 项已确认
                    </SignalChip>
                  }
                >
                  <ClipboardList className="size-3.5" />
                  需求摘要
                </SectionLabel>
                <div className="mt-3 space-y-0">
                  {[
                    ["预算", "≤ ¥10,000", CircleDollarSign],
                    ["场景", "开发 / 游戏", Gamepad2],
                    ["内存", "32GB", Database],
                    ["取舍", "性能优先", Sparkles],
                    ["重量", "不要过重", Laptop],
                  ].map(([label, value, Icon], index) => {
                    const RowIcon = Icon as typeof Laptop;
                    return (
                      <div
                        key={label as string}
                        className={cn(
                          "flex items-center gap-2.5 py-2.5",
                          index !== 0 && "border-t border-[var(--line)]",
                        )}
                      >
                        <span className="flex size-6 items-center justify-center rounded-md bg-[#f2efe8] text-[#777169]">
                          <RowIcon className="size-3" />
                        </span>
                        <span className="text-[10.5px] text-[var(--muted-foreground)]">
                          {label as string}
                        </span>
                        <span className="ml-auto text-[11px] font-medium text-[var(--ink)]">
                          {value as string}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="panel p-3.5">
                <SectionLabel
                  right={<span className="text-[9px]">3 款</span>}
                >
                  <Search className="size-3.5" />
                  候选商品
                </SectionLabel>
                <div className="mt-2 space-y-1.5">
                  {products.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      selected={selectedId === product.id}
                      onSelect={() => setSelectedId(product.id)}
                      dense
                    />
                  ))}
                </div>
                <div className="mt-2.5 rounded-lg bg-[#f5f3ed] px-2.5 py-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] text-[var(--muted-foreground)]">
                      当前查看
                    </span>
                    <span className="text-[9.5px] font-medium">{selected.name}</span>
                  </div>
                  <p className="mt-1 text-[9px] leading-4 text-[var(--faint)]">
                    {selected.summary}
                  </p>
                </div>
              </div>

              <div className="overflow-hidden rounded-[14px] border border-[#cae5d9] bg-[var(--success-bg)]">
                <div className="border-b border-[#d6ebe2] px-3.5 py-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="flex size-7 items-center justify-center rounded-full bg-[#cdeadd] text-[var(--success)]">
                        <Check className="size-4" strokeWidth={2.5} />
                      </span>
                      <div>
                        <p className="text-[11px] font-semibold text-[var(--success)]">
                          模拟订单已创建
                        </p>
                        <p className="mt-0.5 text-[8.5px] text-[#648c7f]">
                          固定演示记录 · 非真实交易
                        </p>
                      </div>
                    </div>
                    <Badge variant="success">已创建</Badge>
                  </div>
                </div>
                <div className="space-y-2 px-3.5 py-3">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[9.5px] text-[#66877d]">订单号</span>
                    <span className="font-mono text-[10.5px] font-medium text-[var(--ink)]">
                      MOCK-20261124-0086
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[9.5px] text-[#66877d]">商品</span>
                    <span className="text-[10px] font-medium text-[var(--ink)]">
                      极光 Studio 16 · NB-B26
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between border-t border-[#d6ebe2] pt-2">
                    <span className="text-[9.5px] text-[#66877d]">合计</span>
                    <span className="text-[16px] font-semibold tracking-[-0.02em] text-[var(--ink)] data-number">
                      ¥9,199
                    </span>
                  </div>
                </div>
              </div>

              <SafeNote>
                该订单为预置演示记录。切换商品只更新右侧查看状态，不会改写既有模拟订单。
              </SafeNote>
            </div>
          ) : (
            <div className="panel p-4">
              <SectionLabel>当前会话</SectionLabel>
              <p className="mt-3 text-[12px] font-semibold">{copy.title}</p>
              <p className="mt-1.5 text-[10.5px] leading-5 text-[var(--muted-foreground)]">
                {copy.description}。此历史会话为只读状态，用于演示侧栏切换。
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-[#f4f2ec] p-2.5">
                  <p className="text-[9px] text-[var(--faint)]">数据来源</p>
                  <p className="mt-1 text-[10px] font-medium">本地 Mock</p>
                </div>
                <div className="rounded-lg bg-[#f4f2ec] p-2.5">
                  <p className="text-[9px] text-[var(--faint)]">当前状态</p>
                  <p className="mt-1 text-[10px] font-medium">已完成</p>
                </div>
              </div>
            </div>
          )}
          <button
            type="button"
            onClick={reset}
            className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg py-2 text-[10px] text-[var(--muted-foreground)] hover:bg-white/70 hover:text-[var(--ink)]"
          >
            <RotateCcw className="size-3" />
            恢复默认购物案例
          </button>
        </aside>
      </div>
    </div>
  );
}
