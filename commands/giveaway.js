const {
  SlashCommandBuilder,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  PermissionsBitField
} = require('discord.js');

const ms = require('ms');

// store giveaways globally
const giveaways = new Map();

module.exports = {
  data: new SlashCommandBuilder()
    .setName('giveaway')
    .setDescription('Start a giveaway')
    .addStringOption(o =>
      o.setName('time')
        .setDescription('1m, 10m, 1h')
        .setRequired(true))
    .addStringOption(o =>
      o.setName('prize')
        .setDescription('Prize')
        .setRequired(true)),

  async execute(interaction) {

    // 🔒 Admin check
    if (!interaction.member.permissions.has(PermissionsBitField.Flags.Administrator)) {
      return interaction.reply({ content: "❌ Admin only", ephemeral: true });
    }

    const time = interaction.options.getString('time');
    const prize = interaction.options.getString('prize');

    const duration = ms(time);
    if (!duration) {
      return interaction.reply({ content: "❌ Invalid time format (use 1m, 10m, 1h)", ephemeral: true });
    }

    const endTime = Math.floor((Date.now() + duration) / 1000);
    const id = Date.now().toString();

    giveaways.set(id, new Set());

    // 🎉 Embed
    const embed = new EmbedBuilder()
      .setTitle("🎉 PYRE GIVEAWAY 🎉")
      .setDescription(
        `🎁 **Prize:** ${prize}\n\n` +
        `⏳ Ends: <t:${endTime}:R>\n\n` +
        `👉 Click the button below to enter!\n`
      )
      .setColor(0xffcc00)
      .setFooter({ text: "🔥 Powered by Pyre Studio" });

    // 🔘 Buttons
    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId(`gw_join_${id}`)
        .setLabel("🎉 Enter")
        .setStyle(ButtonStyle.Success),

      new ButtonBuilder()
        .setCustomId(`gw_leave_${id}`)
        .setLabel("❌ Leave")
        .setStyle(ButtonStyle.Danger)
    );

    // 📢 Send message
    await interaction.reply({
      content: "@everyone 🎉 NEW GIVEAWAY!",
      embeds: [embed],
      components: [row]
    });

    // ⏳ End giveaway
    setTimeout(async () => {

      const users = giveaways.get(id);

      if (!users || users.size === 0) {
        await interaction.followUp("❌ No one joined the giveaway.");
        giveaways.delete(id);
        return;
      }

      const winner = [...users][Math.floor(Math.random() * users.size)];

      await interaction.followUp(`🏆 Winner: <@${winner}> 🎉 Congratulations!`);

      giveaways.delete(id);

    }, duration);
  }
};

// ✅ EXPORT MAP (IMPORTANT)
module.exports.giveaways = giveaways;