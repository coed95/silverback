const player = require("../music/player");

module.exports = {
    name: "pause",
    execute(message) {
        const connection = player.validateVoiceChannel(message);

        if (!connection) {
            return;
        }

        const paused = player.player.pause();

        if (!paused) {
            return message.reply("Nothing is currently playing.");
        }

        message.channel.send("Playback paused.");
    }
};