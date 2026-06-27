const {
    EmbedBuilder,
    PermissionsBitField
} = require('discord.js');

const fs = require('fs');

module.exports = {
    name: 'warn',
    description: 'Warn a member',

    async execute(message, args) {

        if (!message.member.permissions.has(PermissionsBitField.Flags.ModerateMembers)) {
            return message.reply('❌ You do not have permission.');
        }

        if (!args[0]) {
            return message.reply(
                'Usage: !warn @user reason\nor\n!warn USER_ID reason'
            );
        }

        let member = message.mentions.members.first();

        if (!member) {
            try {
                member = await message.guild.members.fetch(args[0]);
            } catch {
                return message.reply('❌ User not found.');
            }
        }

        const reason = args.slice(1).join(' ') || 'No reason provided';

        let warnings = {};

        if (fs.existsSync('./warnings.json')) {
            warnings = JSON.parse(
                fs.readFileSync('./warnings.json', 'utf8')
            );
        }

        if (!warnings[member.id]) {
            warnings[member.id] = [];
        }

        warnings[member.id].push({
            reason: reason,
            date: new Date().toLocaleString()
        });

        fs.writeFileSync(
            './warnings.json',
            JSON.stringify(warnings, null, 4)
        );

        const warnCount = warnings[member.id].length;

        try {

            const dmEmbed = new EmbedBuilder()
                .setColor('#ffaa00')
                .setTitle('⚠️ You Have Been Warned')
                .setDescription('You have received a warning.')
                .setThumbnail('https://cdn.discordapp.com/attachments/1520219267415675043/1520468398428127263/43a89d2c365f34b5e43a56c193621c90.png')
                .addFields(
                    {
                        name: '🏠 Server',
                        value: message.guild.name
                    },
                    {
                        name: '📝 Reason',
                        value: reason
                    },
                    {
                        name: '⚠️ Total Warnings',
                        value: warnCount.toString()
                    }
                )
                .setFooter({
                    text: 'Astro System'
                })
                .setTimestamp();

            try {
                await member.send({
                    embeds: [dmEmbed]
                });
            } catch {
                console.log('Could not DM user.');
            }

            await message.reply(
                `✅ Successfully warned ${member.user.tag}.\n⚠️ Total warnings: ${warnCount}`
            );

        } catch (error) {
            console.error(error);
            message.reply('❌ Failed to warn user.');
        }
    }
};