const { EmbedBuilder } = require('discord.js');
const { giveaways } = require('../commands/giveaway');

module.exports = {
  name: "interactionCreate",

  async execute(interaction, client) {

    try {

      // ======================
      // 🎫 TICKET SELECT MENU
      // ======================
      if (interaction.isStringSelectMenu()) {

        if (interaction.customId === "ticket_select") {

          const type = interaction.values[0];

          const channel = await interaction.guild.channels.create({
            name: `ticket-${interaction.user.username}`,
            type: 0,
            permissionOverwrites: [
              {
                id: interaction.guild.id,
                deny: ['ViewChannel']
              },
              {
                id: interaction.user.id,
                allow: ['ViewChannel', 'SendMessages']
              }
            ]
          });

          const embed = new EmbedBuilder()
            .setTitle("🎫 Ticket Created")
            .setDescription(
              `Category: **${type}**\n\n` +
              "Please explain your issue. Our team will respond soon."
            )
            .setColor("Green")
            .setFooter({ text: "🔥 Pyre Studio Support" });

          await channel.send({
            content: `<@${interaction.user.id}>`,
            embeds: [embed]
          });

          return interaction.reply({
            content: `✅ Ticket created: ${channel}`,
            ephemeral: true
          });
        }
      }

      // ======================
      // 🎉 GIVEAWAY BUTTONS
      // ======================
      if (interaction.isButton()) {

        const [type, action, id] = interaction.customId.split("_");

        if (type === "gw") {

          const users = giveaways.get(id);

          if (!users) {
            return interaction.reply({
              content: "❌ Giveaway ended!",
              ephemeral: true
            });
          }

          // 🎉 JOIN
          if (action === "join") {

            if (users.has(interaction.user.id)) {
              return interaction.reply({
                content: "❌ You already joined!",
                ephemeral: true
              });
            }

            users.add(interaction.user.id);

            return interaction.reply({
              content: "🎉 You successfully entered the giveaway!",
              ephemeral: true
            });
          }

          // ❌ LEAVE
          if (action === "leave") {

            if (!users.has(interaction.user.id)) {
              return interaction.reply({
                content: "❌ You are not in the giveaway!",
                ephemeral: true
              });
            }

            users.delete(interaction.user.id);

            return interaction.reply({
              content: "❌ You left the giveaway",
              ephemeral: true
            });
          }
        }
      }

      // ======================
      // ⚡ COMMAND HANDLER
      // ======================
      if (!interaction.isChatInputCommand()) return;

      const command = client.commands.get(interaction.commandName);
      if (!command) return;

      await command.execute(interaction, client);

    } catch (err) {
      console.error(err);

      if (interaction.replied || interaction.deferred) {
        interaction.followUp({ content: "❌ Error occurred", ephemeral: true });
      } else {
        interaction.reply({ content: "❌ Error occurred", ephemeral: true });
      }
    }

  }
};