const player = require("../music/player");

module.exports = {
    name: "skip",
    execute(message) {
        const userChannel = message.member.voice.channel;

        if (!userChannel) {
            return message.reply("Join a voice channel first.");
        }

        const botConnection = player.getConnection(message.guild.id);
        
        if (!botConnection) {
            return message.reply("I'm not connected to a voice channel.");
        }

        if (botConnection.joinConfig.channelId !== userChannel.id) {
            return message.reply("Join my voice channel to use this command!");
        }

        player.player.stop();
        message.channel.send("Skipped the current track.");
    }
}