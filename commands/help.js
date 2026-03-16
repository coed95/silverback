module.exports = {
    name: "help",
    execute(message) {
        const helpMessage =
`Available commands:

!play <song name | url>
Searches YouTube or plays a direct URL (YouTube, SoundCloud, etc.).

!skip
Skips the current track.

!pause
Pauses the current track.

!resume
Resumes paused playback.

!queue
Shows the currently playing track and upcoming songs.

!stop
Disconnects the bot from the voice channel.

!help
Shows this help message.`;

        message.channel.send(helpMessage);
    }
};