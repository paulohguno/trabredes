import net from 'net';

export function createServer(port, onMessage) {
    const server = net.createServer(socket => {
        socket.on('data', data => {
            const msg = JSON.parse(data.toString());
            onMessage(msg);
        });
    });

    server.listen(port, () => {
        console.log(`Servidor rodando na porta ${port}`);
    });
}

export function sendMessage(ip, port, message) {
    const client = new net.Socket();

    client.connect(port, ip, () => {
        client.write(JSON.stringify(message));
        client.end();
    });
}