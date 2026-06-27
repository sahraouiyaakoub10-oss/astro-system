module.exports = {
    name: 'unban',

    async execute(message, args) {
        if (!args[0]) {
            return message.reply('استعمل: !unban USER_ID');
        }

        try {
            await message.guild.members.unban(args[0]);
            message.channel.send(`✅unbanned successfully <@${args[0]}>`);
        } catch (error) {
            message.reply('❌ icant unban this user. تأكد من ان الايدي صحيح.');
            console.error(error);
        }
    }
};