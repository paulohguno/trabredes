import { sendMessage } from './network.js';
import { log } from './logger.js';

export class Router {
    constructor(id, table) {
        this.id = id;
        this.table = table;
    }

    handleMessage(msg) {
        if (Math.random() < 0.2) {
            console.log(`Roteador ${this.id} DESCARTOU mensagem ${msg.seq}`);
            log(this.id, "DESCARTE", `Seq ${msg.seq}`);
            return;
        }

        if (msg.to == this.id) {
            console.log(`Roteador ${this.id} recebeu mensagem: ${msg.payload}`);
            log(this.id, "RECEBIDA", msg.payload);
            return;
        }

        msg.currentIndex++;
        const nextHop = msg.path[msg.currentIndex];

        console.log(`Roteador ${this.id} encaminhando mensagem (Seq: ${msg.seq}) para ${msg.to}`);
        log(this.id, "ENCAMINHADA", `Seq ${msg.seq}`);

        const nextNode = this.table[nextHop];
        sendMessage(nextNode.ip, nextNode.port, msg);
    }
}