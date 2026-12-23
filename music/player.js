const { getSession, findSession } = require("./session");

const playdl = require("play-dl");

const {
    createAudioPlayer,
    createAudioResource,
    joinVoiceChannel,
    AudioPlayerStatus,
} = require("@discordjs/voice");

const { spawn } = require("node:child_process");
const queue = require("./queue");

function validateVoiceChannel(message) {
    const userChannel = message.member.voice.channel;

    if (!userChannel) {
        message.reply("Join a voice channel first.");
        return null;
    }

    const connection = getConnection(message.guild.id);

    if (!connection) {
        message.reply("I'm not connected to a voice channel.");
        return null;
    }

    if (connection.joinConfig.channelId !== userChannel.id) {
        message.reply("You must be in my voice channel to use this command.");
        return null;
    }

    return connection;
}

function join(message) {
    const userChannel = message.member.voice.channel;

    if (!userChannel) {
        message.reply("Join a voice channel first.");
        return null;
    }

    const guildId = message.guild.id;
    const session = getSession(guildId);
    const existingConnection = session.connection;

    if (existingConnection) {
        const botChannelId = existingConnection.joinConfig.channelId;

        if (botChannelId !== userChannel.id) {
            message.reply("You must be in my voice channel to use this command.");
            return null;
        }

        return existingConnection;
    }

    const connection = joinVoiceChannel({
        channelId: userChannel.id,
        guildId,
        adapterCreator: message.guild.voiceAdapterCreator
    });

    if (!session.player) {
        session.player = createAudioPlayer();

        session.player.on("error", (error) => {
            console.error("Audio player error: ", error.message);
        });

        session.player.on(AudioPlayerStatus.Idle, () => {
            if (findSession(guildId) !== session) {
                return;
            }

            if (!queue.hasTracks(guildId)) {
                session.playing = false;
                session.currentTrack = null;
                return;
            }

            playNext(guildId);
        });
    }

    connection.subscribe(session.player);
    session.connection = connection;

    return connection;
}

async function playStream(message, query) {
    let url;
    let title = query;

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
        title = video.title;
    }
    else {
        url = query;
    }

    const track = {
        title,
        url
    };

    queue.addTrack(message.guild.id, track);

    const guildQueue = queue.getQueue(message.guild.id);
    guildQueue.textChannel = message.channel;

    if (!guildQueue.playing) {
        playNext(message.guild.id);
    }
    else {
        message.channel.send(`Added to queue: ${title}`);
    }
}

function playNext(guildId) {
    const guildQueue = queue.getQueue(guildId);
    const track = queue.nextTrack(guildId);

    if (!track) {
        guildQueue.playing = false;
        guildQueue.currentTrack = null;
        return;
    }

    guildQueue.currentTrack = track;

    const ytDlp = spawn("yt-dlp", [
        "-f",
        "bestaudio",
        "--no-playlist",
        "-o",
        "-",
        track.url
    ]);

    const resource = createAudioResource(ytDlp.stdout);

    guildQueue.player.play(resource);

    guildQueue.playing = true;

    if (guildQueue.textChannel) {
        guildQueue.textChannel.send(`Now playing: ${track.title}`);
    }
}

function getConnection(guildId) {
    return findSession(guildId)?.connection;
}

function getPlayer(guildId) {
    return findSession(guildId)?.player;
}

module.exports = {
    join,
    playStream,
    getPlayer,
    getConnection,
    validateVoiceChannel
};