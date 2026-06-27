const { EmbedBuilder } = require('discord.js');
const fs = require('fs');

module.exports = {
    name: 'warnings',
    description: 'Show warnings of a member',

    async execute(message, args) {

        if (!args[0]) {
            return message.reply('Usage: !warnings @user');
        }

        let member = message.mentions.members.first();

        if (!member) {
            try {
                member = await message.guild.members.fetch(args[0]);
            } catch {
                return message.reply('❌ User not found.');
            }
        }

        let warnings = {};

        if (fs.existsSync('./warnings.json')) {
            warnings = JSON.parse(
                fs.readFileSync('./warnings.json', 'utf8')
            );
        }

        const userWarnings = warnings[member.id] || [];

        if (userWarnings.length === 0) {
            return message.reply('✅ This user has no warnings.');
        }

        const list = userWarnings
            .map((warn, index) =>
                `**#${index + 1}**\nReason: ${warn.reason}\nDate: ${warn.date}`
            )
            .join('\n\n');

        const embed = new EmbedBuilder()
            .setColor('#ffaa00')
            .setTitle(`⚠️ Warnings for ${member.user.tag}`)
            .setDescription(list)
            .setFooter({
                text: `Total warnings: ${userWarnings.length}`
            });

        message.reply({
            embeds: [embed]
        });
    }
};