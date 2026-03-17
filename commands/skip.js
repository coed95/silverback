const player = require("../music/player");

module.exports = {
    name: "skip",
    execute(message) {
        const connection = player.validateVoiceChannel(message);

        if (!connection) {
            return;
        }

        player.player.stop();
        message.channel.send("Skipped the current track.");
    }
}