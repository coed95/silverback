const queues = new Map();

function getQueue(guildId) {
    if (!queues.has(guildId)) {
        queues.set(guildId, {
            tracks: [],
            playing: false,
            textChannel: null,
            currentTrack: null
        });
    }

    return queues.get(guildId);
}

function addTrack(guildId, track) {
    const queue = getQueue(guildId);
    queue.tracks.push(track);
}

function nextTrack(guildId) {
    const queue = getQueue(guildId);
    return queue.tracks.shift();
}

function hasTracks(guildId) {
    const queue = getQueue(guildId);
    return queue.tracks.length > 0;
}

function clearQueue(guildId) {
    const queue = getQueue(guildId);
    queue.tracks = [];
}

module.exports = {
    getQueue,
    addTrack,
    nextTrack,
    hasTracks,
    clearQueue
};