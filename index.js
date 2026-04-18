require('dotenv').config();

const { Client, GatewayIntentBits, Collection } = require('discord.js');
const fs = require('fs');

// =========================
// 🤖 DISCORD CLIENT
// =========================
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ]
});

// =========================
// 📦 COMMANDS COLLECTION
// =========================
client.commands = new Collection();

// =========================
// 📂 LOAD COMMAND FILES
// =========================
const commandFiles = fs.readdirSync('./commands').filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
  const command = require(`./commands/${file}`);
  if (command.data && command.execute) {
    client.commands.set(command.data.name, command);
  } else {
    console.log(`⚠️ Skipping invalid command file: ${file}`);
  }
}

// =========================
// 📂 LOAD EVENT FILES
// =========================
const eventFiles = fs.readdirSync('./events').filter(file => file.endsWith('.js'));

for (const file of eventFiles) {
  const event = require(`./events/${file}`);

  if (event.once) {
    client.once(event.name, (...args) => event.execute(...args, client));
  } else {
    client.on(event.name, (...args) => event.execute(...args, client));
  }
}

// =========================
// 🌐 WEB SERVER (KEEP ALIVE)
// =========================
const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("🤖 Bot is alive!");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🌐 Web server running on port ${PORT}`);
});

// =========================
// 🚀 LOGIN
// =========================
client.login(process.env.TOKEN);
