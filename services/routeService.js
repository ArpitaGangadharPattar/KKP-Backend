const { PriorityQueue } = require("@datastructures-js/priority-queue");
const Edge = require("../models/Edge");
const Node = require("../models/Node");

async function findRoute(start, end) {
  const edges = await Edge.findAll();
  const graph = {};

  edges.forEach(e => {
    graph[e.fromId] ??= {};
    graph[e.toId] ??= {};
    graph[e.fromId][e.toId] = e.distance;
    graph[e.toId][e.fromId] = e.distance;
  });

  const pq = new PriorityQueue((a, b) => a.d - b.d);
  const dist = { [start]: 0 };
  const prev = {};

  pq.enqueue({ id: start, d: 0 });

  while (!pq.isEmpty()) {
    const { id, d } = pq.dequeue();
    if (id === end) break;

    for (const n in graph[id] || {}) {
      const nd = d + graph[id][n];
      if (nd < (dist[n] ?? Infinity)) {
        dist[n] = nd;
        prev[n] = id;
        pq.enqueue({ id: Number(n), d: nd });
      }
    }
  }

  const path = [];
  let cur = end;
  while (cur) {
    path.unshift(cur);
    cur = prev[cur];
  }

  const nodes = await Node.findAll({ where: { id: path } });
  const map = Object.fromEntries(nodes.map(n => [n.id, n]));

  return path.map(id => ({
    id,
    lat: map[id].latitude,
    lng: map[id].longitude,
  }));
}

module.exports = { findRoute };
