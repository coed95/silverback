const player = require("../music/player");
const queue = require("../music/queue");

module.exports = {
    name: "stop",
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
            return message.reply("Join my voice channel to use this command!");
        }

        queue.clearQueue(message.guild.id);
        player.player.stop();
        connection.destroy();

        message.channel.send("Playback stopped and queue cleared.");
    }
};