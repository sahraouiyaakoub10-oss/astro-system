const { PermissionsBitField } = require('discord.js');

module.exports = {
    name: 'unjail',

    async execute(message, args) {

        if (!message.member.permissions.has(PermissionsBitField.Flags.ModerateMembers)) {
            return message.reply('❌ You do not have permission.');
        }

        const member = message.mentions.members.first();

        if (!member) {
            return message.reply('Usage: !unjail @user');
        }

        const jailRole = message.guild.roles.cache.find(
            role => role.name === 'Jailed'
        );

        if (!jailRole) {
            return message.reply('❌ Jailed role not found.');
        }

        await member.roles.remove(jailRole);

        message.reply(
            `✅ Successfully unjailed ${member.user.tag}.`
        );
    }
};