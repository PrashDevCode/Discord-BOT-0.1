import { Client, GatewayIntentBits, Events } from "discord.js";
import { DISCORD_TOKEN } from "./config/env.js";
import createCommand from "./commands/create.js";

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});


client.once(Events.ClientReady, (readyClient) => {
  console.log(`🤖 Logged in as ${readyClient.user.tag}`);
});


client.on(Events.InteractionCreate, async (interaction) => {
  try {
    if (!interaction.isChatInputCommand()) return;

    if (interaction.commandName === createCommand.name) {
      await createCommand.execute(interaction);
    }
  } catch (error) {
    console.error("❌ Interaction error:", error);

    if (interaction.replied || interaction.deferred) {
      await interaction.followUp({
        content: "⚠️ Something went wrong.",
        ephemeral: true,
      });
    } else {
      await interaction.reply({
        content: "⚠️ Something went wrong.",
        ephemeral: true,
      });
    }
  }
});

client.login(DISCORD_TOKEN);
