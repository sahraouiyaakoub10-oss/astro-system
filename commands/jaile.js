const {
    EmbedBuilder,
    PermissionsBitField
} = require('discord.js');

module.exports = {
    name: 'jail',
    description: 'Jail a member',

    async execute(message, args) {

        if (!message.member.permissions.has(PermissionsBitField.Flags.ModerateMembers)) {
            return message.reply('❌ You do not have permission.');
        }

        if (!args[0]) {
            return message.reply(
                'Usage: !jail @user reason\nor\n!jail USER_ID reason'
            );
        }

        let member = message.mentions.members.first();

        if (!member) {
            try {
                member = await message.guild.members.fetch(args[0]);
            } catch {
                return message.reply(
                    '❌ User not found. Use a mention or user ID.'
                );
            }
        }

        const reason = args.slice(1).join(' ') || 'No reason provided';

        const jailRole = message.guild.roles.cache.find(
            role => role.name === 'jailed'
        );

        if (!jailRole) {
            return message.reply(
                '❌ Role "jailed" not found.'
            );
        }

        try {

            const dmEmbed = new EmbedBuilder()
                .setColor('#ff9900')
                .setTitle('🔒 You Are Jailed')
                .setDescription('You have been restricted in the server.')
                .setThumbnail(
                    member.user.displayAvatarURL({
                        dynamic: true,
                        size: 1024
                    })
                )
                .setImage(
                    member.user.displayAvatarURL({
                        dynamic: true,
                        size: 1024
                    })
                )
                .addFields(
                    {
                        name: '🏠 Server',
                        value: message.guild.name
                    },
                    {
                        name: '📝 Reason',
                        value: reason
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
            } catch {}

            const rolesToRemove = member.roles.cache.filter(
                role =>
                    role.id !== message.guild.id &&
                    role.id !== jailRole.id
            );

            await member.roles.remove(rolesToRemove);

            await member.roles.add(jailRole);

            await message.reply(
                `✅ Successfully jailed ${member.user.tag}.`
            );

        } catch (error) {
            console.error(error);
            message.reply('❌ Failed to jail user.');
        }
    }
};