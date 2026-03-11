const playdl = require("play-dl");

const {
    createAudioPlayer,
    createAudioResource,
    joinVoiceChannel,
    AudioPlayerStatus,
    StreamType
} = require("@discordjs/voice");

const { spawn } = require("node:child_process");
const path = require("node:path");
const queue = require("./queue");

const player = createAudioPlayer();
const connections = new Map();

player.on("error", (error) => {
    console.error("Audio player error:", error.message);
});

player.on(AudioPlayerStatus.Idle, () => {
    const guildId = player.guildId;

    if (!guildId || !queue.hasTracks(guildId)) {
        return;
    }

    const nextTrack = queue.next(guildId);

    if (!nextTrack) {
        return;
    }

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

    const existingConnection = connections.get(message.guild.id);

    if (existingConnection) {
        return existingConnection;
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
            await message.reply("No results found.");
            return;
        }

        const video = results[0];

        if (!video || !video.url) {
            await message.reply("Search failed.");
            return;
        }

        url = video.url;
        title = video.title;
    } else {
        url = query;
    }

    console.log("Streaming with yt-dlp:", url);

    const ytDlp = spawn("yt-dlp", [
        "-f", "bestaudio[ext=webm][acodec=opus]/bestaudio",
        "-o", "-",
        url
    ], {
        stdio: ["ignore", "pipe", "pipe"]
    });

    ytDlp.stderr.on("data", (data) => {
        const text = data.toString().trim();
        if (text) {
            console.log("[yt-dlp]", text);
        }
    });

    ytDlp.on("error", async (error) => {
        console.error("yt-dlp process error:", error);
        try {
            await message.reply("Failed to start yt-dlp. Check that yt-dlp is installed.");
        } catch {}
    });

    ytDlp.on("close", (code) => {
        if (code !== 0) {
            console.log(`yt-dlp exited with code ${code}`);
        }
    });

    const resource = createAudioResource(ytDlp.stdout, {
        inputType: StreamType.WebmOpus
    });

    player.guildId = message.guild.id;
    player.play(resource);

    await message.reply(`Playing: ${title}`);
}

function play(message, file) {
    const guildId = message.guild.id;

    queue.add(guildId, file);

    if (player.state.status !== "playing") {
        const nextTrack = queue.next(guildId);

        if (!nextTrack) {
            return;
        }

        const resource = createAudioResource(
            path.join(__dirname, "..", "audio", nextTrack)
        );

        player.guildId = guildId;
        player.play(resource);
    }
}

module.exports = {
    join,
    play,
    playStream,
    player
};