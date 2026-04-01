import fs from 'fs';

export function log(id, type, msg) {
    const line = `[${new Date().toISOString()}] ${type}: ${msg}\n`;
    fs.appendFileSync(`logs/node_${id}.log`, line);
}