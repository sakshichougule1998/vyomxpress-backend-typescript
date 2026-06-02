import {
  Client,
  GatewayIntentBits,
  ChatInputCommandInteraction,
} from "discord.js";

import User from "../models/User";
import Service from "../models/Service";

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

client.once("clientReady", () => {
  console.log(`Bot Logged In: ${client.user?.tag}`);
});

client.on(
  "interactionCreate",
  async (interaction) => {
    if (!interaction.isChatInputCommand()) return;

    const { commandName } = interaction;

    try {
      if (commandName === "ppgetuser") {
        const users = await User.findAll();

        return interaction.reply(
          JSON.stringify(users, null, 2).slice(0, 1900)
        );
      }

      if (commandName === "ppcreateuser") {
        const username =
          interaction.options.getString(
            "username",
            true
          );

        const email =
          interaction.options.getString(
            "email",
            true
          );

        await User.create({
          username,
          email,
          password: "discord_user",
          role: "user",
        });

        return interaction.reply(
          `User ${username} created successfully`
        );
      }

      if (commandName === "ppcreateservice") {
        const serviceName =
          interaction.options.getString(
            "name",
            true
          );

        const description =
          interaction.options.getString(
            "description",
            true
          );

        await Service.create({
          serviceName,
          description,
        });

        return interaction.reply(
          `Service ${serviceName} created`
        );
      }
    } catch (error) {
      console.error(error);

      const err = error as Error;

      return interaction.reply({
        content: err.message,
        ephemeral: true,
      });
    }
  }
);

client.login(
  process.env.DISCORD_TOKEN as string
);

export default client;