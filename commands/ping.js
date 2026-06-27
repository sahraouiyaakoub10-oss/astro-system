module.exports = {
    name: 'gifperm',

    execute(message) {
        if (message.mentions.users.size > 0) {
            return message.reply('Gif perm ✅ (Tag détecté)');
        }

        const linkRegex = /(https?:\/\/|discord\.gg\/|www\.)/i;

        if (linkRegex.test(message.content)) {
            return message.reply('Gif perm ✅ (Link détecté)');
        }

        message.reply('لا يوجد Tag أو Link.');
    }
};