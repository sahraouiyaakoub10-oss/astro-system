const { PermissionsBitField } = require('discord.js');
const fs = require('fs');

module.exports = {
    name: 'removewarn',
    description: 'Remove a specific warning from a member',

    async execute(message, args) {

        if (!message.member.permissions.has(PermissionsBitField.Flags.ModerateMembers)) {
            return message.reply('❌ You do not have permission.');
        }

        if (!args[0]) {
            return message.reply(
                'Usage: !removewarn @user warning_number'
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

        let warnings = {};

        if (fs.existsSync('./warnings.json')) {
            warnings = JSON.parse(
                fs.readFileSync('./warnings.json', 'utf8')
            );
        }

        if (!warnings[member.id] || warnings[member.id].length === 0) {
            return message.reply('❌ This user has no warnings.');
        }

        const warnNumber = parseInt(args[1]);

        if (
            isNaN(warnNumber) ||
            warnNumber < 1 ||
            warnNumber > warnings[member.id].length
        ) {
            return message.reply(
                `❌ Choose a warning number between 1 and ${warnings[member.id].length}`
            );
        }

        const removedWarn = warnings[member.id].splice(
            warnNumber - 1,
            1
        )[0];

        const remaining = warnings[member.id].length;

        if (remaining === 0) {
            delete warnings[member.id];
        }

        fs.writeFileSync(
            './warnings.json',
            JSON.stringify(warnings, null, 4)
        );

        message.reply(
            `✅ Removed warning #${warnNumber} from ${member.user.tag}\n📝 Reason: ${removedWarn.reason}\n⚠️ Remaining warnings: ${remaining}`
        );
    }
};