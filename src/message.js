let seq = 0;

export function createMessage(from, to, payload, path) {
    return {
        seq: seq++,
        from,
        to,
        payload,
        path,
        currentIndex: 0
    };
}