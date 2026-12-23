const player = require("../music/player");

module.exports = {
    name: "skip",
    execute(message) {
        const connection = player.validateVoiceChannel(message);

        if (!connection) {
            return;
        }

        const audioPlayer = player.getPlayer(message.guild.id);

        if (!audioPlayer) {
            return message.reply("No audio player found.");
        }

        const status = audioPlayer.state.status;

        if (status === "idle") {
            return message.reply("Nothing is currently playing.");
        }

        audioPlayer.stop();
        message.channel.send("Skipped the current track.");
    }
};