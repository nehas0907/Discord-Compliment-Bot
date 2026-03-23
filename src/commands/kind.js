const { SlashCommandBuilder } = require('discord.js');

const messages = [
    "You're doing better than you think 💛",
    "Keep going — you're closer than you realize.",
    "You are capable of amazing things."
];

module.exports = {
    data: new SlashCommandBuilder()
        .setName('kind')
        .setDescription('Receive a kind message 💛'),

    async execute(interaction) {
        const random = messages[Math.floor(Math.random() * messages.length)];
        await interaction.reply(random);
    }
};