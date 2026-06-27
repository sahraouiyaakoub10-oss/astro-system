const {
    EmbedBuilder,
    PermissionsBitField
} = require('discord.js');

module.exports = {
    name: 'ban',
    description: 'Ban a member',

    async execute(message, args) {

        if (!message.member.permissions.has(PermissionsBitField.Flags.BanMembers)) {
            return message.reply('❌ You do not have permission.');
        }

        if (!args[0]) {
            return message.reply('Usage: !ban @user reason');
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

        try {

            const dmEmbed = new EmbedBuilder()
                .setColor('#ff0000')
                .setAuthor({
                    name: message.guild.name,
                    iconURL: message.guild.iconURL({ dynamic: true })
                })
                .setTitle('🔨 You Are Banned')
                .setDescription('You have been permanently banned from the server.')
                .setThumbnail(
                    member.user.displayAvatarURL({
                        dynamic: true,
                        size: 1024
                    })
                )
                .setImage(
                    'https://media.discordapp.net/attachments/1520219267415675043/1520422553275858984/43a89d2c365f34b5e43a56c193621c90.png'
                )
                .addFields(
                    {
                        name: '🏠 Server',
                        value: message.guild.name,
                        inline: true
                    },
                    {
                        name: '📝 Reason',
                        value: reason,
                        inline: true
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
                console.log('Could not send DM.');
            }

            await member.ban({ reason });

            await message.reply(
                `✅ Successfully banned ${member.user.tag}.`
            );

        } catch (error) {
            console.error(error);
            message.reply('❌ Failed to ban this user.');
        }
    }
};