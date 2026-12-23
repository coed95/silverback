const player = require("../music/player");
const queue = require("../music/queue");

const { deleteSession } = require("../music/session");

module.exports = {
    name: "stop",
    execute(message) {
        const connection = player.validateVoiceChannel(message);

        if (!connection) {
            return;
        }

        const audioPlayer = player.getPlayer(message.guild.id);

        queue.clearQueue(message.guild.id);

        if (audioPlayer) {
            audioPlayer.stop();
        }
        
        connection.destroy();
        deleteSession(message.guild.id);

        message.channel.send("Playback stopped and queue cleared.");
    }
};