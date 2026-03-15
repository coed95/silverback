const player = require("../music/player");

module.exports = {
    name: "resume",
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

        const resumed = player.player.unpause();

        if (!resumed) {
            return message.reply("Playback is not paused.");
        }

        message.channel.send("Playback resumed.");
    }
};