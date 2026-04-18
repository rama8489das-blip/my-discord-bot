const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('embed')
    .setDescription('Create an embed message')
    .addStringOption(o =>
      o.setName('title').setDescription('Embed title').setRequired(true))
    .addStringOption(o =>
      o.setName('description').setDescription('Embed description').setRequired(true))
    .addStringOption(o =>
      o.setName('color').setDescription('Embed color'))
    .addStringOption(o =>
      o.setName('url').setDescription('Optional URL')),
  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setTitle(interaction.options.getString('title'))
      .setDescription(interaction.options.getString('description'))
      .setColor(interaction.options.getString('color') || 'Random')
      .setURL(interaction.options.getString('url') || null);

    await interaction.reply({ embeds: [embed] });
  }
};
