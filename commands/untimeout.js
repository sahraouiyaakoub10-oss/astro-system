const { EmbedBuilder, PermissionsBitField } = require('discord.js');

module.exports = {
    name: 'untimeout',
    description: 'Remove timeout from a member',

    async execute(message, args) {

        if (!message.member.permissions.has(PermissionsBitField.Flags.ModerateMembers)) {
            return message.reply('❌ You do not have permission.');
        }

        const member = message.mentions.members.first();

        if (!member) {
            return message.reply('Usage: !untimeout @user');
        }

        try {

            await member.timeout(null);

            const dmEmbed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('✅ Timeout Removed')
                .setDescription('Your timeout has been removed.')
                .setThumbnail(
                    member.user.displayAvatarURL({
                        dynamic: true,
                        size: 1024
                    })
                )
                .addFields({
                    name: '🏠 Server',
                    value: message.guild.name
                })
                .setFooter({
                    text: 'Astro System'
                })
                .setTimestamp();

            try {
                await member.send({
                    embeds: [dmEmbed]
                });
            } catch {}

            await message.reply(
                `✅ Successfully removed timeout from ${member.user.tag}.`
            );

        } catch (error) {
            console.error(error);
            message.reply('❌ Failed to remove timeout.');
        }
    }
};