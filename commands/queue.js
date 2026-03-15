const queue = require("../music/queue");

module.exports = {
    name: "queue",
    execute(message) {
        const guildQueue = queue.getQueue(message.guild.id);

        if (!guildQueue.tracks.length) {
            return message.reply("The queue is empty.");
        }

        const list = guildQueue.tracks
            .map((track, index) => `${index + 1}. ${track.title}`)
            .join('\n');
        
        message.channel.send(`Upcoming tracks:\n${list}`);
    }
}