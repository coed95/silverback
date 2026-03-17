const player = require("../music/player");

module.exports = {
    name: "resume",
    execute(message) {
        const connection = player.validateVoiceChannel(message);

        if (!connection) {
            return;
        }

        const resumed = player.player.unpause();

        if (!resumed) {
            return message.reply("Playback is not paused.");
        }

        message.channel.send("Playback resumed.");
    }
};