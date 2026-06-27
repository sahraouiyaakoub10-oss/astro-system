require('dotenv').config();
const { Client, GatewayIntentBits, Collection } = require('discord.js');
const fs = require('fs');
const path = require('path');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
    ],
});

client.commands = new Collection();

const commandFiles = fs
    .readdirSync(path.join(__dirname, 'commands'))
    .filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
    const command = require(`./commands/${file}`);
client.commands.set(command.name, command);
}

client.once('ready', () => {
    console.log(`Bot is ready ${client.user.tag}`);
});

client.on('messageCreate', message => {
    if (message.author.bot) return;
    console.log("messageCreate fired");

    if (message.content.toLowerCase() === 'gif perm') {
        return message.reply('Dir tag wala link.');
    }

    if (!message.content.startsWith('!')) return;

    const args = message.content.slice(1).split(/ +/);
    const commandName = args.shift().toLowerCase();

    const command = client.commands.get(commandName);

    if (!command) return;

    try {
        command.execute(message, args);
    } catch (error) {
        console.error(error);
        message.reply('حدث خطأ أثناء تنفيذ الأمر.');
    }
});
require('dotenv').config();

client.login(process.env.TOKEN);