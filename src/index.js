require('dotenv').config();
const path = require('node:path');
const { Client, Events, GatewayIntentBits, Collection } = require('discord.js');
//const fs = require('node:fs'); //used to read the commands directory and identify command files
const fs = require('node:fs');

const client = new Client({ //class that takes in an object //client is the bot
    intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
    ] //Intents are a set of permission bot can use in order to get access to set of events
});

//"THESE ARE MY SLASH COMMANDS"

client.commands = new Collection();

const commandsPath = path.join(__dirname, 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
    const command = require(path.join(commandsPath, file));
    client.commands.set(command.data.name, command);
}

for (const file of commandFiles) {
    const command = require(`./commands/${file}`);
    client.commands.set(command.data.name, command);
}


// When the client is ready, run this code (only once).
// The distinction between `client: Client<boolean>` and `readyClient: Client<true>` is important for TypeScript developers.
// It makes some properties non-nullable.
client.once(Events.ClientReady, (readyClient) => {
	console.log(`Ready! Logged in as ${readyClient.user.tag}`);
});

/*
//Part of video tutorial can delete later (making bot say hey with command /)
client.on('interactionCreate', (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'hey') {
    interaction.reply('hey!');
  }

});*/

//Listening 
client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;

  const command = client.commands.get(interaction.commandName);

  if (!command) return;

  try {
      await command.execute(interaction);
  } catch (error) {
      console.error(error);
      await interaction.reply({ content: 'Error executing command.', ephemeral: true });
  }
});


//client.commands = new Collection(); 

// Log in to Discord with your client's token
client.login(process.env.TOKEN);
