const player = require("../music/player");

module.exports = {
    name: "pause",
    execute(message) {
        const connection = player.validateVoiceChannel(message);

        if (!connection) {
            return;
        }

        const audioPlayer = player.getPlayer(message.guild.id);
        
        if (!audioPlayer) {
            return message.reply("No audio player found.");
        }
        
        const paused = audioPlayer.pause();

        if (!paused) {
            return message.reply("Nothing is currently playing.");
        }

        message.channel.send("Playback paused.");
    }
};