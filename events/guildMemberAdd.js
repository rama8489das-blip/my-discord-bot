const { EmbedBuilder } = require('discord.js');

module.exports = {
  name: 'guildMemberAdd',
  async execute(member) {

    // 👉 PUT YOUR CHANNEL ID HERE
    const channel = member.guild.channels.cache.get("1472264312050417695");

    if (!channel) return;

    const embed = new EmbedBuilder()
      .setColor("#ff4500") // fire theme 🔥

      .setTitle("🔥 Welcome to Pyre Studio 🔥")

      .setDescription(
`👋 Hey ${member}!

Welcome to **Pyre Studio** 🚀  

💎 Best setup & plugins  
⚙️ Professional dev work  
🔥 Premium quality services  

📌 Check out channels & enjoy your stay!  
🎉 We’re glad to have you here`
      )

      .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))

      // 👇 BIG IMAGE UNDER EMBED
      .setImage("https://wallpapercave.com/wp/wp2757874.jpg")

      .setFooter({ text: "Pyre Studio • Welcomer System" })
      .setTimestamp();

    channel.send({
      content: `${member}`, // 👈 ping user
      embeds: [embed]
    });
  }
};