const player = require("../music/player");

module.exports = {
    name: "play",
    async execute(message, args) {
        const connection = player.join(message);

        if (!connection) {
            return;
        }

        const query = args.join(" ");

        if (!query) {
            return message.reply("Provide a song name or URL.");
        }

        await player.playStream(message, query);
    }
}