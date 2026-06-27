const { EmbedBuilder } = require('discord.js');

module.exports = {
    name: 'serverinfo',
    aliases: ['s', 'server'],
    description: 'عرض معلومات السيرفر',

    execute(message) {
        const { guild } = message;

        const embed = new EmbedBuilder()
            .setTitle('معلومات السيرفر')
            .setThumbnail(guild.iconURL())
            .addFields(
                {
                    name: 'اسم السيرفر',
                    value: guild.name,
                    inline: true
                },
                {
                    name: 'تاريخ الإنشاء',
                    value: guild.createdAt.toDateString(),
                    inline: true
                },
                {
                    name: 'عدد الأعضاء',
                    value: `${guild.memberCount}`,
                    inline: true
                },
                {
                    name: 'أونر السيرفر',
                    value: `<@${guild.ownerId}>`,
                    inline: true
                }
            )
            .setColor('#ff0000')
            .setFooter({
                text: 'Wick Studio'
            })
            .setTimestamp();

        message.channel.send({
            embeds: [embed]
        });
    }
};