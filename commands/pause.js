const player = require("../music/player");

module.exports = {
    name: "pause",
    execute(message) {

        const userChannel = message.member.voice.channel;

        if (!userChannel) {
            return message.reply("Join a voice channel first.");
        }

        const connection = player.getConnection(message.guild.id);

        if (!connection) {
            return message.reply("I'm not connected to a voice channel.");
        }

        if (connection.joinConfig.channelId !== userChannel.id) {
            return message.reply("You must be in my voice channel to use this command.");
        }

        const paused = player.player.pause();

        if (!paused) {
            return message.reply("Nothing is currently playing.");
        }

        message.channel.send("Playback paused.");
    }
};