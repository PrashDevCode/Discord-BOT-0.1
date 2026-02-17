import axios from "axios";
import { API_BASE_URL } from "../config/env.js";

export default {
  name: "create",
  description: "Create a short URL",

  async execute(interaction) {
    const url = interaction.options.getString("url");

    if (!url) {
      return interaction.reply({
        content: "❌ Please provide a valid URL.",
        ephemeral: true,
      });
    }

    try {
      // show loading state
      await interaction.deferReply();

      // call your backend
      const response = await axios.post(`${API_BASE_URL}/api/url`, {
        url,
      });

      const shortId = response.data.id;

      const shortUrl = `${API_BASE_URL}/${shortId}`;

      await interaction.editReply({
        content: `✅ **Short URL created:**\n${shortUrl}`,
      });
    } catch (error) {
      console.error("URL creation error:", error?.response?.data || error);

      await interaction.editReply({
        content: "⚠️ Failed to create short URL. Please try again later.",
      });
    }
  },
};
