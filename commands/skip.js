const player = require("../music/player");

module.exports = {
    name: "skip",
    execute(message) {
        const voiceChannel = message.member.voice.channel;

        if (!voiceChannel) {
            return message.reply("Join a voice channel first!");
        }

        player.player.stop();
        message.channel.send("Skipped the current track.");
    }
}