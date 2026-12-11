import * as z from "zod";

const id = z.string().min(1);
const percent = z.number().min(0).max(100);

const DecisionSchema = z.object({
  title: z.string().min(1),
  context: z.string().min(1),
  decision: z.string().min(1),
  tradeoff: z.string().min(1),
});

const NodeSchema = z.object({
  id,
  label: z.string().min(1),
  sub: z.string().optional(),
  /** Centre of the box, as a percentage of the diagram's width and height. */
  x: percent,
  y: percent,
  /** Decision shown when this box is picked in explore mode. */
  decision: id,
});

const EdgeSchema = z.object({ id, from: id, to: id });

const TourStepSchema = z.object({
  nodes: z.array(id),
  edges: z.array(id),
  decision: id,
  caption: z.string().min(1),
});

const TourSchema = z.object({
  id,
  label: z.string().min(1),
  steps: z.array(TourStepSchema).min(1),
});

/**
 * A system diagram with guided tours. The same schema validates the admin preview
 * in phase 2, so it also checks that every reference points at an id that exists.
 */
export const SystemDiagramSchema = z
  .object({
    version: z.literal(1),
    nodes: z.array(NodeSchema).min(1),
    edges: z.array(EdgeSchema),
    decisions: z.record(id, DecisionSchema),
    tours: z.array(TourSchema),
  })
  .superRefine((diagram, ctx) => {
    const nodeIds = new Set(diagram.nodes.map((node) => node.id));
    const edgeIds = new Set(diagram.edges.map((edge) => edge.id));
    const decisionIds = new Set(Object.keys(diagram.decisions));

    const check = (ok: boolean, path: (string | number)[], message: string) => {
      if (!ok) ctx.addIssue({ code: "custom", path, message });
    };

    check(nodeIds.size === diagram.nodes.length, ["nodes"], "Node ids must be unique");
    check(edgeIds.size === diagram.edges.length, ["edges"], "Edge ids must be unique");

    diagram.nodes.forEach((node, i) =>
      check(decisionIds.has(node.decision), ["nodes", i, "decision"], `Unknown decision "${node.decision}"`),
    );
    diagram.edges.forEach((edge, i) => {
      check(nodeIds.has(edge.from), ["edges", i, "from"], `Unknown node "${edge.from}"`);
      check(nodeIds.has(edge.to), ["edges", i, "to"], `Unknown node "${edge.to}"`);
    });
    diagram.tours.forEach((tour, t) =>
      tour.steps.forEach((step, s) => {
        const path = ["tours", t, "steps", s];
        step.nodes.forEach((node) => check(nodeIds.has(node), [...path, "nodes"], `Unknown node "${node}"`));
        step.edges.forEach((edge) => check(edgeIds.has(edge), [...path, "edges"], `Unknown edge "${edge}"`));
        check(decisionIds.has(step.decision), [...path, "decision"], `Unknown decision "${step.decision}"`);
      }),
    );
  });

export type SystemDiagram = z.infer<typeof SystemDiagramSchema>;
export type SystemDiagramDecision = z.infer<typeof DecisionSchema>;
