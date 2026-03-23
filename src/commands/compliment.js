const { SlashCommandBuilder } = require('discord.js');

const compliments = [
  "You're amazing! 💛",
  "You have great energy!",
  "You're incredibly smart!",
  "You make this server better!",
  "You're doing great — keep going!"
];

module.exports = {
  data: new SlashCommandBuilder()
    .setName('compliment')
    .setDescription('Send a compliment to someone 😊')
    .addUserOption(option =>
      option.setName('target')
        .setDescription('The person you want to compliment')
        .setRequired(true)
    ),

  async execute(interaction) {
    const user = interaction.options.getUser('target');
    const random = compliments[Math.floor(Math.random() * compliments.length)];
    await interaction.reply(`${user} ${random}`);
  }
};