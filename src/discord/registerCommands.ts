import {
  REST,
  Routes,
  SlashCommandBuilder,
} from "discord.js";

import dotenv from "dotenv";

dotenv.config();

const commands = [
  new SlashCommandBuilder()
    .setName("ppgetuser")
    .setDescription("Get users"),

  new SlashCommandBuilder()
    .setName("ppcreateuser")
    .setDescription("Create user")
    .addStringOption((option) =>
      option
        .setName("username")
        .setDescription("Username")
        .setRequired(true)
    )
    .addStringOption((option) =>
      option
        .setName("email")
        .setDescription("Email")
        .setRequired(true)
    ),

  new SlashCommandBuilder()
    .setName("ppcreateservice")
    .setDescription("Create service")
    .addStringOption((option) =>
      option
        .setName("name")
        .setDescription("Service Name")
        .setRequired(true)
    )
    .addStringOption((option) =>
      option
        .setName("description")
        .setDescription("Description")
        .setRequired(true)
    ),
].map((command) => command.toJSON());

const rest = new REST({
  version: "10",
}).setToken(
  process.env.DISCORD_TOKEN as string
);

(async (): Promise<void> => {
  try {
    await rest.put(
      Routes.applicationGuildCommands(
        process.env.DISCORD_CLIENT_ID as string,
        process.env.DISCORD_GUILD_ID as string
      ),
      {
        body: commands,
      }
    );

    console.log(
      "Slash commands registered"
    );
  } catch (error) {
    console.error(
      "Command registration failed:",
      error
    );
  }
})();