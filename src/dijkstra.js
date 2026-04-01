export function dijkstra(graph, start) {
    const distances = {};
    const prev = {};
    const visited = new Set();

    Object.keys(graph).forEach(node => {
        distances[node] = Infinity;
        prev[node] = null;
    });

    distances[start] = 0;

    while (visited.size < Object.keys(graph).length) {
        let closest = null;

        for (let node in distances) {
            if (!visited.has(node) && (closest === null || distances[node] < distances[closest])) {
                closest = node;
            }
        }

        visited.add(closest);

        for (let neighbor in graph[closest]) {
            let cost = graph[closest][neighbor];
            let newDist = distances[closest] + cost;

            if (newDist < distances[neighbor]) {
                distances[neighbor] = newDist;
                prev[neighbor] = closest;
            }
        }
    }

    return { distances, prev };
}