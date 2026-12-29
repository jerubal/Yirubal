"use client";

import { useCallback, useId, useRef, useState } from "react";
import { LayoutList, Network } from "lucide-react";
import type { ArchitectureEdge, ArchitectureNode } from "@/data/profile";

interface ArchitectureDiagramProps {
  caption: string;
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
}

const NODE_WIDTH = 148;
const NODE_HEIGHT = 64;
const HALF_W = NODE_WIDTH / 2;
const HALF_H = NODE_HEIGHT / 2;

const PLANE_META: Record<
  ArchitectureNode["plane"],
  {
    label: string;
    badge: string;
    dot: string;
    strokeClass: string;
    strokeActiveClass: string;
    fillActiveClass: string;
  }
> = {
  edge: {
    label: "Edge",
    badge: "border-line bg-bg text-fg",
    dot: "bg-fg-muted",
    strokeClass: "stroke-line",
    strokeActiveClass: "stroke-fg",
    fillActiveClass: "fill-panel",
  },
  inspection: {
    label: "Inspection",
    badge: "border-block-line bg-block-bg text-brand-text",
    dot: "bg-brand-text",
    strokeClass: "stroke-block-line",
    strokeActiveClass: "stroke-brand-text",
    fillActiveClass: "fill-block-bg",
  },
  control: {
    label: "Control",
    badge: "border-warn-line bg-warn-bg text-warn",
    dot: "bg-warn",
    strokeClass: "stroke-warn-line",
    strokeActiveClass: "stroke-warn",
    fillActiveClass: "fill-warn-bg",
  },
  data: {
    label: "Data / Target",
    badge: "border-ok-line bg-ok-bg text-ok",
    dot: "bg-ok",
    strokeClass: "stroke-ok-line",
    strokeActiveClass: "stroke-ok",
    fillActiveClass: "fill-ok-bg",
  },
};

function clipToBox(
  from: { x: number; y: number },
  to: { x: number; y: number },
  padding = 4
) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  if (dx === 0 && dy === 0) return { x: from.x, y: from.y };

  const scaleX = dx !== 0 ? (HALF_W + padding) / Math.abs(dx) : Infinity;
  const scaleY = dy !== 0 ? (HALF_H + padding) / Math.abs(dy) : Infinity;
  const scale = Math.min(scaleX, scaleY);

  return {
    x: from.x + dx * scale,
    y: from.y + dy * scale,
  };
}

export function ArchitectureDiagram({
  caption,
  nodes,
  edges,
}: ArchitectureDiagramProps) {
  const markerBaseId = useId();
  const arrowId = `${markerBaseId}-arrow`;
  const arrowActiveId = `${markerBaseId}-arrow-active`;
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id ?? "");
  const [desktopView, setDesktopView] = useState<"diagram" | "list">("diagram");
  const nodeRefs = useRef<Map<string, SVGGElement | HTMLButtonElement>>(
    new Map()
  );

  const selectedIndex = Math.max(
    0,
    nodes.findIndex((node) => node.id === selectedId)
  );
  const selectedNode = nodes[selectedIndex] ?? nodes[0];

  const selectAndFocus = useCallback(
    (
      index: number,
      focusElement = false,
      sourceView: "diagram" | "list" = "diagram"
    ) => {
      const wrapped = (index + nodes.length) % nodes.length;
      const target = nodes[wrapped];
      if (!target) return;
      setSelectedId(target.id);
      if (focusElement) {
        const key = sourceView === "list" ? `list-${target.id}` : target.id;
        const el = nodeRefs.current.get(key);
        el?.focus();
      }
    },
    [nodes]
  );

  const handleKeyDown = useCallback(
    (
      event: React.KeyboardEvent,
      index: number,
      sourceView: "diagram" | "list"
    ) => {
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        selectAndFocus(index + 1, true, sourceView);
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        selectAndFocus(index - 1, true, sourceView);
      } else if (event.key === "Home") {
        event.preventDefault();
        selectAndFocus(0, true, sourceView);
      } else if (event.key === "End") {
        event.preventDefault();
        selectAndFocus(nodes.length - 1, true, sourceView);
      } else if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectAndFocus(index, false, sourceView);
      }
    },
    [nodes.length, selectAndFocus]
  );

  if (!selectedNode) return null;

  const nodeMap = new Map(nodes.map((node) => [node.id, node]));
  const selectedPlane = PLANE_META[selectedNode.plane];
  const connectedIncoming = edges.filter((edge) => edge.to === selectedNode.id);
  const connectedOutgoing = edges.filter(
    (edge) => edge.from === selectedNode.id
  );
  const presentPlanes = Array.from(new Set(nodes.map((node) => node.plane)));

  return (
    <div className="min-w-0 overflow-hidden border border-line bg-panel">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-bg px-4 py-3 sm:px-5">
        <div className="min-w-0 space-y-0.5">
          <p className="text-xs font-semibold tracking-[0.18em] text-fg uppercase">
            Architecture Diagram
          </p>
          <p className="text-xs text-fg-muted">{caption}</p>
        </div>

        <div
          role="group"
          aria-label="Architecture view mode"
          className="hidden shrink-0 items-center border border-line bg-panel p-0.5 md:inline-flex"
        >
          <button
            type="button"
            onClick={() => setDesktopView("diagram")}
            aria-pressed={desktopView === "diagram"}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold tracking-[0.1em] uppercase transition-colors ${
              desktopView === "diagram"
                ? "bg-brand text-fg"
                : "text-fg-muted hover:text-fg"
            }`}
          >
            <Network className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Diagram</span>
          </button>
          <button
            type="button"
            onClick={() => setDesktopView("list")}
            aria-pressed={desktopView === "list"}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold tracking-[0.1em] uppercase transition-colors ${
              desktopView === "list"
                ? "bg-brand text-fg"
                : "text-fg-muted hover:text-fg"
            }`}
          >
            <LayoutList className="h-3.5 w-3.5" aria-hidden="true" />
            <span>List</span>
          </button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line/80 px-4 py-2.5 sm:px-5">
        {presentPlanes.map((plane) => {
          const meta = PLANE_META[plane];
          return (
            <span
              key={plane}
              className="inline-flex items-center gap-1.5 text-xs tracking-[0.08em] text-fg-muted uppercase"
            >
              <span
                className={`h-2 w-2 rounded-full ${meta.dot}`}
                aria-hidden="true"
              />
              <span>{meta.label}</span>
            </span>
          );
        })}
        <span className="hidden text-xs text-fg-muted md:ml-auto md:inline">
          Use Arrow keys to navigate nodes
        </span>
      </div>

      {/* Mobile list view + optional desktop list view */}
      <div
        className={`p-4 sm:p-5 ${desktopView === "list" ? "block" : "md:hidden"}`}
      >
        <ol
          aria-label="Architecture components"
          className="grid gap-2.5 sm:grid-cols-2"
        >
          {nodes.map((node, index) => {
            const active = node.id === selectedNode.id;
            const meta = PLANE_META[node.plane];
            return (
              <li key={node.id}>
                <button
                  type="button"
                  ref={(el) => {
                    if (el) nodeRefs.current.set(`list-${node.id}`, el);
                  }}
                  onClick={() => setSelectedId(node.id)}
                  onKeyDown={(e) => handleKeyDown(e, index, "list")}
                  aria-pressed={active}
                  className={`flex w-full min-w-0 items-start justify-between gap-3 border p-3.5 text-left transition-colors ${
                    active
                      ? "border-brand-text bg-block-bg"
                      : "border-line bg-bg hover:border-fg-muted"
                  }`}
                >
                  <div className="min-w-0 space-y-1">
                    <span className="text-xs text-fg-muted">
                      0{index + 1} · {node.subtitle}
                    </span>
                    <span className="block truncate font-display text-lg tracking-wide text-fg uppercase">
                      {node.label}
                    </span>
                  </div>
                  <span
                    className={`inline-flex shrink-0 items-center border px-2 py-0.5 text-xs font-medium tracking-[0.06em] uppercase ${meta.badge}`}
                  >
                    {meta.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Desktop interactive SVG diagram */}
      {desktopView === "diagram" ? (
        <div className="hidden bg-bg/75 p-4 md:block lg:p-6">
          <svg
            viewBox="-24 0 808 312"
            role="group"
            aria-label="Interactive architecture diagram"
            className="h-auto w-full select-none"
          >
            <defs>
              <marker
                id={arrowId}
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-fg-muted" />
              </marker>
              <marker
                id={arrowActiveId}
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-brand-text" />
              </marker>
            </defs>

            {edges.map((edge) => {
              const fromNode = nodeMap.get(edge.from);
              const toNode = nodeMap.get(edge.to);
              if (!fromNode || !toNode) return null;

              const start = clipToBox(fromNode, toNode, 3);
              const end = clipToBox(toNode, fromNode, 6);
              const isHighlighted =
                edge.from === selectedNode.id || edge.to === selectedNode.id;
              const midX = (start.x + end.x) / 2;
              const midY = (start.y + end.y) / 2;
              const labelWidth = edge.label
                ? Math.max(48, edge.label.length * 6.8 + 16)
                : 0;

              return (
                <g key={`${edge.from}-${edge.to}`}>
                  <line
                    x1={start.x}
                    y1={start.y}
                    x2={end.x}
                    y2={end.y}
                    strokeWidth={isHighlighted ? 2 : 1.5}
                    markerEnd={
                      isHighlighted
                        ? `url(#${arrowActiveId})`
                        : `url(#${arrowId})`
                    }
                    className={
                      isHighlighted ? "stroke-brand-text" : "stroke-line"
                    }
                  />
                  <line
                    x1={start.x}
                    y1={start.y}
                    x2={end.x}
                    y2={end.y}
                    strokeWidth={isHighlighted ? 2 : 1.25}
                    className={`arch-flow-edge pointer-events-none ${
                      isHighlighted
                        ? "stroke-brand-text/80"
                        : "stroke-fg-muted/35"
                    }`}
                  />
                  {edge.label ? (
                    <g transform={`translate(${midX}, ${midY})`}>
                      <rect
                        x={-labelWidth / 2}
                        y={-10}
                        width={labelWidth}
                        height={20}
                        rx={0}
                        className="fill-panel stroke-line"
                        strokeWidth={1}
                      />
                      <text
                        textAnchor="middle"
                        dominantBaseline="central"
                        className={`text-[10.5px] font-medium tracking-[0.04em] ${
                          isHighlighted ? "fill-brand-text" : "fill-fg-muted"
                        }`}
                      >
                        {edge.label}
                      </text>
                    </g>
                  ) : null}
                </g>
              );
            })}

            {nodes.map((node, index) => {
              const active = node.id === selectedNode.id;
              const meta = PLANE_META[node.plane];

              return (
                <g
                  key={node.id}
                  ref={(el) => {
                    if (el) nodeRefs.current.set(node.id, el);
                  }}
                  role="button"
                  tabIndex={active ? 0 : -1}
                  aria-pressed={active}
                  aria-label={`${node.label}, ${node.subtitle}, ${meta.label} plane`}
                  onClick={() => setSelectedId(node.id)}
                  onKeyDown={(e) => handleKeyDown(e, index, "diagram")}
                  transform={`translate(${node.x - HALF_W}, ${node.y - HALF_H})`}
                  className="cursor-pointer focus:outline-none focus-visible:outline-2 focus-visible:outline-brand-text"
                >
                  <rect
                    width={NODE_WIDTH}
                    height={NODE_HEIGHT}
                    rx={0}
                    strokeWidth={active ? 2 : 1.25}
                    className={`transition-colors ${
                      active
                        ? `${meta.fillActiveClass} ${meta.strokeActiveClass}`
                        : `fill-panel ${meta.strokeClass}`
                    }`}
                  />
                  <text
                    x={NODE_WIDTH / 2}
                    y={24}
                    textAnchor="middle"
                    dominantBaseline="central"
                    className="fill-fg font-display text-[15px] tracking-wide uppercase"
                  >
                    {node.label}
                  </text>
                  <text
                    x={NODE_WIDTH / 2}
                    y={44}
                    textAnchor="middle"
                    dominantBaseline="central"
                    className="fill-fg-muted text-[11px]"
                  >
                    {node.subtitle}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      ) : null}

      {/* Inspector detail panel */}
      <div
        className="border-t border-line bg-bg p-4 sm:p-5"
        aria-live="polite"
        aria-atomic="true"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-xs font-medium tracking-[0.08em] uppercase ${selectedPlane.badge}`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${selectedPlane.dot}`}
                aria-hidden="true"
              />
              <span>{selectedPlane.label}</span>
            </span>
            <h3 className="font-display text-xl tracking-wide text-fg uppercase">
              {selectedNode.label}
            </h3>
          </div>
          <span className="text-xs font-medium tracking-[0.12em] text-fg-muted uppercase">
            {selectedNode.role}
          </span>
        </div>

        <p className="mt-2.5 max-w-3xl text-base leading-relaxed text-fg-muted">
          {selectedNode.detail}
        </p>

        {connectedIncoming.length > 0 || connectedOutgoing.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-2 border-t border-line/70 pt-3 text-xs">
            {connectedIncoming.map((edge) => {
              const source = nodeMap.get(edge.from);
              if (!source) return null;
              return (
                <button
                  key={`in-${edge.from}`}
                  type="button"
                  onClick={() => setSelectedId(source.id)}
                  className="inline-flex items-center gap-1.5 border border-line bg-panel px-2.5 py-1 text-fg-muted transition-colors hover:border-brand-text hover:text-fg"
                >
                  <span>&larr; {source.label}</span>
                  {edge.label ? (
                    <span className="text-brand-text">({edge.label})</span>
                  ) : null}
                </button>
              );
            })}
            {connectedOutgoing.map((edge) => {
              const target = nodeMap.get(edge.to);
              if (!target) return null;
              return (
                <button
                  key={`out-${edge.to}`}
                  type="button"
                  onClick={() => setSelectedId(target.id)}
                  className="inline-flex items-center gap-1.5 border border-line bg-panel px-2.5 py-1 text-fg-muted transition-colors hover:border-brand-text hover:text-fg"
                >
                  <span>&rarr; {target.label}</span>
                  {edge.label ? (
                    <span className="text-brand-text">({edge.label})</span>
                  ) : null}
                </button>
              );
            })}
          </div>
        ) : null}
      </div>
    </div>
  );
}
