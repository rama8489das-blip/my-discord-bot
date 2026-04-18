const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder().setName('help').setDescription('Show commands'),
  async execute(interaction) {
    await interaction.reply("Commands: /embed /poll /giveaway /ticket /help");
  }
};