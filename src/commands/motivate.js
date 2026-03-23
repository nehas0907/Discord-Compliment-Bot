const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('motivate')
        .setDescription('Get a motivational quote 🔥'),

    async execute(interaction) {
        try {
            await interaction.deferReply();
            //const response = await axios.get('https://zenquotes.io/api/random');
            const response = await fetch('https://zenquotes.io/api/random');
            const data = await response.json();
            
            console.log(data);

            const quote = data[0].q;
            const author = data[0].a;

            await interaction.editReply(`"${quote}" — ${author}`);
        } catch (error) {
            await interaction.reply("Couldn't fetch quote right now.");
        }
    }
};