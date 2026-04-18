const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('poll')
    .setDescription('Create a poll (2-5 options)')
    .addStringOption(o =>
      o.setName('question').setDescription('Poll question').setRequired(true))
    .addStringOption(o =>
      o.setName('option1').setDescription('Option 1').setRequired(true))
    .addStringOption(o =>
      o.setName('option2').setDescription('Option 2').setRequired(true))
    .addStringOption(o =>
      o.setName('option3').setDescription('Option 3'))
    .addStringOption(o =>
      o.setName('option4').setDescription('Option 4'))
    .addStringOption(o =>
      o.setName('option5').setDescription('Option 5')),

  async execute(interaction) {

    const question = interaction.options.getString('question');

    const options = [
      interaction.options.getString('option1'),
      interaction.options.getString('option2'),
      interaction.options.getString('option3'),
      interaction.options.getString('option4'),
      interaction.options.getString('option5'),
    ].filter(Boolean);

    const emojis = ["1️⃣", "2️⃣", "3️⃣", "4️⃣", "5️⃣"];

    const embed = new EmbedBuilder()
      .setTitle("🗳️ BIG POLL")
      .setDescription(
        `❓ **${question}**\n\n` +
        options.map((opt, i) => `${emojis[i]} **${opt}**`).join("\n")
      )
      .setColor(0x3498db)
      .setFooter({ text: "Vote using reactions below" });

    const msg = await interaction.reply({
      content: "@everyone 🗳️ NEW POLL!",
      embeds: [embed],
      fetchReply: true
    });

    // Add reactions
    for (let i = 0; i < options.length; i++) {
      await msg.react(emojis[i]);
    }
  }
};