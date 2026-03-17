const player = require("../music/player");
const queue = require("../music/queue");

module.exports = {
    name: "stop",
    execute(message) {
        const connection = player.validateVoiceChannel(message);

        if (!connection) {
            return;
        }

        queue.clearQueue(message.guild.id);
        player.player.stop();
        connection.destroy();

        message.channel.send("Playback stopped and queue cleared.");
    }
};