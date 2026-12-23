const player = require("../music/player");

module.exports = {
    name: "resume",
    execute(message) {
        const connection = player.validateVoiceChannel(message);

        if (!connection) {
            return;
        }

        const audioPlayer = player.getPlayer(message.guild.id);

        if (!audioPlayer) {
            return message.reply("No audio player found.");
        }

        const resumed = audioPlayer.unpause();

        if (!resumed) {
            return message.reply("Playback is not paused.");
        }

        message.channel.send("Playback resumed.");
    }
};