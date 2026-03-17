const player = require("../music/player");

module.exports = {
    name: "skip",
    execute(message) {
        const connection = player.validateVoiceChannel(message);

        if (!connection) {
            return;
        }

        const status = player.player.state.status;

        if (status === "idle") {
            return message.reply("Nothing is currently playing.");
        }

        player.player.stop();
        message.channel.send("Skipped the current track.");
    }
}