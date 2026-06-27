const { EmbedBuilder, PermissionsBitField } = require('discord.js');

module.exports = {
    name: 'timeout',
    description: 'Timeout a member',

    async execute(message, args) {

        if (!message.member.permissions.has(PermissionsBitField.Flags.ModerateMembers)) {
            return message.reply('❌ You do not have permission to timeout members.');
        }

        if (!args[0] || !args[1]) {
            return message.reply('Usage: !timeout @user 10m reason');
        }

        let member = message.mentions.members.first();

        if (!member) {
            try {
                member = await message.guild.members.fetch(args[0]);
            } catch {
                return message.reply('❌ User not found.');
            }
        }

        const time = args[1].toLowerCase();
        const reason = args.slice(2).join(' ') || 'No reason provided';

        let duration;
        let durationText;

        if (time.endsWith('s') || time.endsWith('sec')) {
            duration = parseInt(time) * 1000;
            durationText = `${parseInt(time)} Second(s)`;
        }
        else if (time.endsWith('m') || time.endsWith('min')) {
            duration = parseInt(time) * 60 * 1000;
            durationText = `${parseInt(time)} Minute(s)`;
        }
        else if (time.endsWith('h') || time.endsWith('hour')) {
            duration = parseInt(time) * 60 * 60 * 1000;
            durationText = `${parseInt(time)} Hour(s)`;
        }
        else if (time.endsWith('d') || time.endsWith('day')) {
            duration = parseInt(time) * 24 * 60 * 60 * 1000;
            durationText = `${parseInt(time)} Day(s)`;
        }
        else if (time.endsWith('w') || time.endsWith('week')) {
            duration = parseInt(time) * 7 * 24 * 60 * 60 * 1000;
            durationText = `${parseInt(time)} Week(s)`;
        }
        else {
            return message.reply(
                'Use: 10s, 10sec, 10m, 10min, 1h, 1day or 1week'
            );
        }

        const maxDuration = 28 * 24 * 60 * 60 * 1000;

        if (duration > maxDuration) {
            return message.reply('❌ Maximum timeout duration is 28 days.');
        }

        const endDate = new Date(Date.now() + duration);

        try {

            const dmEmbed = new EmbedBuilder()
                .setColor('#ff0000')
                .setTitle('⏳ You Are Timed Out')
                .setDescription('You have been temporarily restricted from interacting in the server.')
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
                        value: message.guild.name,
                        inline: true
                    },
                    {
                        name: '⏱ Duration',
                        value: durationText,
                        inline: true
                    },
                    {
                        name: '📅 Ends At',
                        value: `<t:${Math.floor(endDate.getTime() / 1000)}:F>`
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
            } catch {
                console.log('Could not send DM.');
            }

            await member.timeout(duration, reason);

            await message.reply(
                `✅ Successfully timed out ${member.user.tag} for ${durationText}.`
            );

        } catch (error) {
            console.error(error);
            message.reply('❌ I could not timeout this user.');
        }
    }
};