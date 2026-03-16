const queue = require("../music/queue");

module.exports = {
    name: "queue",
    execute(message) {
        const guildQueue = queue.getQueue(message.guild.id);
        const current = guildQueue.currentTrack;
        const tracks = guildQueue.tracks;

        if (!current && tracks.length === 0) {
            return message.reply("The queue is empty.");
        }

        let output = "";

        if (current) {
            output += `Now playing:\n${current.title}\n\n`;
        }

        if (tracks.length) {
            output += "Up next:\n";

            output += tracks
                .map((track, index) => `${index + 1}. ${track.title}`)
                .join("\n");
        }

        message.channel.send(output);
    }
};