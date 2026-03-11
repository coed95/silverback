const player = require("../music/player");

module.exports = {
    name: "join",
    execute(message) {
        const connection = player.join(message);

        if (connection) {
            message.reply("Joined voice channel!");
        }
    }
};