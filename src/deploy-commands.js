import { REST, Routes } from "discord.js";
import { CLIENT_ID, DISCORD_TOKEN } from "./config/env.js";
import createCommand from "./commands/create.js";

const commands = [
  {
    name: createCommand.name,
    description: createCommand.description,
    options: [
      {
        name: "url",
        type: 3, // STRING
        description: "URL to shorten",
        required: true,
      },
    ],
  },
];

const rest = new REST({ version: "10" }).setToken(process.env.DISCORD_TOKEN);

try {
  console.log("Started refreshing application (/) commands.");

  await rest.put(Routes.applicationCommands(process.env.CLIENT_ID), {
    body: commands,
  });

  console.log("Successfully reloaded application (/) commands.");
} catch (error) {
  console.error(error);
}
