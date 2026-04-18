const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { status } = require('minecraft-server-util');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('mcstatus')
    .setDescription('Live Minecraft server status')
    .addStringOption(o =>
      o.setName('ip').setDescription('Server IP').setRequired(true)
    ),

  async execute(interaction) {

    const ip = interaction.options.getString('ip');

    await interaction.deferReply();

    // 🔁 FUNCTION TO GET DATA
    const getData = async () => {
      try {
        const res = await status(ip, 25565);

        return {
          online: true,
          players: `${res.players.online}/${res.players.max}`,
          version: res.version.name,
          motd: res.motd.clean.join(" ")
        };

      } catch {
        return { online: false };
      }
    };

    // FIRST FETCH
    let data = await getData();

    const embed = new EmbedBuilder()
      .setColor(data.online ? "Green" : "Red")
      .setTitle(data.online ? "🟢 Server Online" : "🔴 Server Offline")
      .setDescription(`🌐 **IP:** ${ip}`)
      .addFields(
        { name: "👥 Players", value: data.online ? data.players : "Offline", inline: true },
        { name: "📦 Version", value: data.online ? data.version : "N/A", inline: true },
        { name: "📜 MOTD", value: data.online ? data.motd : "N/A" }
      )
      .setFooter({ text: "🔄 Auto updating..." });

    const msg = await interaction.editReply({ embeds: [embed] });

    // 🔄 AUTO UPDATE EVERY 10s (SAFE)
    const interval = setInterval(async () => {

      const newData = await getData();

      const newEmbed = new EmbedBuilder()
        .setColor(newData.online ? "Green" : "Red")
        .setTitle(newData.online ? "🟢 Server Online" : "🔴 Server Offline")
        .setDescription(`🌐 **IP:** ${ip}`)
        .addFields(
          { name: "👥 Players", value: newData.online ? newData.players : "Offline", inline: true },
          { name: "📦 Version", value: newData.online ? newData.version : "N/A", inline: true },
          { name: "📜 MOTD", value: newData.online ? newData.motd : "N/A" }
        )
        .setFooter({ text: "🔄 Live updating every 10s" });

      msg.edit({ embeds: [newEmbed] }).catch(() => {
        clearInterval(interval); // stop if message deleted
      });

    }, 10000); // ⚠️ 10 seconds (SAFE)

  }
};