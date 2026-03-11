const queues = new Map();

function getQueue(guildId) {
    if (!queues.has(guildId)) {
        queues.set(guildId, []);
    }

    return queues.get(guildId);
}

function add(guildId, track) {
    const queue = getQueue(guildId);
    queue.push(track);
}

function next(guildId) {
    const queue = getQueue(guildId);
    return queue.shift();
}

function hasTracks(guildId) {
    const queue = getQueue(guildId);
    return queue.length > 0;
}

module.exports = {
    getQueue,
    add,
    next,
    hasTracks
};