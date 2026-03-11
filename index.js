const { Client, GatewayIntentBits } = require("discord.js");
const fs = require("node:fs");
const path = require("node:path");

require("dotenv").config();

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.GuildVoiceStates,
        GatewayIntentBits.MessageContent
    ]
});

/* command loader */

const commands = new Map();

const commandsPath = path.join(__dirname, "commands");
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith(".js"));

for (const file of commandFiles) {
    const filePath = path.join(commandsPath, file);
    const command = require(filePath);
    commands.set(command.name, command);
}

client.once("clientReady", () => {
    console.log(`Logged in as ${client.user.tag}`);
});

/* message handler */

client.on("messageCreate", (message) => {

    if (message.author.bot) {
        return;
    }

    const prefix = "!";

    if (!message.content.startsWith(prefix)) {
        return;
    }

    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const commandName = args.shift().toLowerCase();
    const command = commands.get(commandName);

    if (!command) {
        return;
    }

    try {
        command.execute(message, args);
    }
    catch (error) {
        console.error(error);
        message.reply("There was an error executing that command.");
    }

});

/* login */

client.login(process.env.DISCORD_TOKEN);