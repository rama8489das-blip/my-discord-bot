const {
  SlashCommandBuilder,
  EmbedBuilder,
  ActionRowBuilder,
  StringSelectMenuBuilder,
  PermissionsBitField
} = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ticketpanel')
    .setDescription('Send ticket panel'),

  async execute(interaction) {

    if (!interaction.member.permissions.has(PermissionsBitField.Flags.Administrator)) {
      return interaction.reply({ content: "❌ Admin only", ephemeral: true });
    }

    const channelId = "1489629089638912070";
    const channel = interaction.guild.channels.cache.get(channelId);

    if (!channel) {
      return interaction.reply({ content: "❌ Channel not found", ephemeral: true });
    }

    const embed = new EmbedBuilder()
      .setTitle("🎫 Pyre Studio Support Center")
      .setDescription(
        "Welcome to **Pyre Studio Support** 🔥\n\n" +
        "Need help or want to contact us? Create a ticket using the menu below.\n\n" +
        "**📌 Ticket Categories:**\n" +
        "🛠️ **Support** → General help & issues\n" +
        "🎁 **Giveaway Claim** → Claim your rewards\n" +
        "🛒 **Product Purchase** → Buy or ask about products\n\n" +
        "⚡ Our team will respond as soon as possible."
      )
      .addFields(
        { name: "⏱️ Response Time", value: "Usually within a few minutes", inline: true },
        { name: "🔒 Privacy", value: "Tickets are private to you & staff", inline: true }
      )
      .setColor(0xff9900)
      .setFooter({ text: "🔥 Powered by Pyre Studio" });

    const row = new ActionRowBuilder().addComponents(
      new StringSelectMenuBuilder()
        .setCustomId("ticket_select")
        .setPlaceholder("🎫 Choose ticket category")
        .addOptions([
          {
            label: "Support",
            value: "support",
            emoji: "🛠️"
          },
          {
            label: "Giveaway Claim",
            value: "giveaway",
            emoji: "🎁"
          },
          {
            label: "Product Purchase",
            value: "purchase",
            emoji: "🛒"
          }
        ])
    );

    await channel.send({
      embeds: [embed],
      components: [row]
    });

    interaction.reply({ content: "✅ Ticket panel sent!", ephemeral: true });
  }
};