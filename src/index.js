import fs from 'fs';
import { createServer, sendMessage } from './network.js';
import { Router } from './router.js';
import { dijkstra } from './dijkstra.js';
import { createMessage } from './message.js';

const id = process.argv[2];
if (!id) {
    console.log("Use: node src/index.js [ID]");
    process.exit();
}

const routers = {};
const graph = {};

fs.readFileSync('config/roteador.config', 'utf-8')
.split('\n')
.forEach(line => {
    if (!line) return;
    const [rid, port, ip] = line.split(' ');
    routers[rid] = { port: Number(port), ip };
    graph[rid] = {};
});

fs.readFileSync('config/enlaces.config', 'utf-8')
.split('\n')
.forEach(line => {
    if (!line) return;
    const [a, b, cost] = line.split(' ');
    graph[a][b] = Number(cost);
    graph[b][a] = Number(cost);
});

const { prev } = dijkstra(graph, id);

function getPath(dest) {
    const path = [];
    let curr = dest;
    while (curr !== null) {
        path.unshift(curr);
        curr = prev[curr];
    }
    return path;
}

const router = new Router(id, routers);

createServer(routers[id].port, msg => {
    router.handleMessage(msg);
});

setTimeout(() => {
    const dest = process.argv[3];
    if (!dest) return;

    const msg = createMessage(id, dest, "Mensagem teste", getPath(dest));
    const next = routers[msg.path[1]];

    sendMessage(next.ip, next.port, msg);
}, 2000);