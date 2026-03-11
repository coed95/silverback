const playdl = require("play-dl");

const {
    createAudioPlayer,
    createAudioResource,
    joinVoiceChannel,
    AudioPlayerStatus
} = require("@discordjs/voice");

const path = require("node:path");
const queue = require("./queue");
const player = createAudioPlayer();
const connections = new Map();

player.on(AudioPlayerStatus.Idle, () => {
    const guildId = player.guildId;

    if (!queue.hasTracks(guildId)) {
        return;
    }

    const nextTrack = queue.next(guildId);

    const resource = createAudioResource(
        path.join(__dirname, "..", "audio", nextTrack)
    );

    player.play(resource);
});

function join(message) {
    const voiceChannel = message.member.voice.channel;

    if (!voiceChannel) {
        message.reply("Join a voice channel first!");
        return null;
    }

    const connection = joinVoiceChannel({
        channelId: voiceChannel.id,
        guildId: voiceChannel.guild.id,
        adapterCreator: voiceChannel.guild.voiceAdapterCreator
    });

    connection.subscribe(player);

    connections.set(message.guild.id, connection);

    return connection;
}

async function playStream(message, query) {
    let url;

    const isUrl =
        query.startsWith("http://") ||
        query.startsWith("https://");

    if (!isUrl) {
        const results = await playdl.search(query, {
            limit: 1,
            source: { youtube: "video" }
        });

        if (!results.length) {
            message.reply("No results found.");
            return;
        }

        const video = results[0];

        if (!video || !video.url) {
            message.reply("Search failed.");
            return;
        }

        url = video.url;

        message.reply(`Playing: ${video.title}`);
        console.log(results[0]);

    }
    else {
        url = query;
    }

    const stream = await playdl.stream(url);

    const resource = createAudioResource(stream.stream, {
        inputType: stream.type
    });

    player.play(resource);
}

function play(message, file) {
    const guildId = message.guild.id;

    queue.add(guildId, file);

    if (player.state.status !== "playing") {
        const nextTrack = queue.next(guildId);

        const resource = createAudioResource(
            path.join(__dirname, "..", "audio", nextTrack)
        );

        player.play(resource);
        player.guildId = guildId;
    }
}

module.exports = {
    join,
    play,
    playStream,
    player
}