const sessions = new Map();

function getSession(guildId) {
    if (!sessions.has(guildId)) {
        sessions.set(guildId, {
            tracks: [],
            playing: false,
            textChannel: null,
            currentTrack: null,
            connection: null,
            player: null
        });
    }

    return sessions.get(guildId);
}

function deleteSession(guildId) {
    return sessions.delete(guildId);
}

function findSession(guildId) {
    return sessions.get(guildId);
}

module.exports = {
    getSession,
    deleteSession,
    findSession
};