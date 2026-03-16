# AlienBot v0.1.0

Discord music bot built with Node.js and discord.js. It allows users in a voice channel to play music from YouTube searches or direct URLs from supported platforms such as YouTube and SoundCloud.

The bot uses yt-dlp to extract audio streams and manages playback with a custom queue system.

## Features

- Play music from YouTube search
- Play music from direct URLs "YouTube, SoundCloud, and other yt-dlp supported sites"
- Per-server music queue
- Skip tracks
- Pause and resume playback
- Show the current queue
- Disconnect the bot from voice
- Help command listing all available commands

## Commands

!play <song name or url>
Searches YouTube for the requested song or plays a direct URL.

!skip
Skips the current track and plays the next one in the queue.

!pause
Pauses the current track.

!resume
Resumes playback if the player is paused.

!queue
Displays the currently playing track and the upcoming tracks in the queue.

!stop
Disconnects the bot from the voice channel.

!help
Displays the list of available commands.

## How it works

- discord.js for interacting with the Discord API
- @discordjs/voice for voice connections and audio playback
- play-dl for YouTube search
- yt-dlp for extracting audio streams
- ffmpeg for audio transcoding when necessary

Tracks are stored in a per-guild queue.
When a track finishes or is skipped, the next track is automatically played.

## Requirements

- Node.js
- ffmpeg
- yt-dlp
- A Discord bot token

## Installation

Clone the repository.

Install dependencies.

npm install

Ensure ffmpeg and yt-dlp are installed on your system.

## Environment Setup

Create a '.env' file in the project root.

DISCORD_TOKEN=your_bot_token_here

## Running the Bot

Start the bot with:

node index.js

The bot will log in and become ready to receive commands.

## Project Structure

commands/
Contains all Discord command handlers.

music/
Contains the music player and queue system.

index.js
Main entry point that loads commands and starts the bot.

## Future Improvements

Possible features that could be added later include:

- Playlist support
- Shuffle command
- Remove a specific track from the queue
- Volume control
- Automatic disconnection when the bot is alone in a voice channel