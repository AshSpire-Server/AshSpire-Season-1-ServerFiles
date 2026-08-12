ServerEvents.commandRegistry(event => {
  const { commands: Commands } = event;

  event.register(
    Commands.literal('donate')
      .executes(ctx => {
        const player = ctx.source.player;

        if (player) {
          // The JSON data for the clickable message
          const tellrawJson = JSON.stringify({
            text: "☕ Click here to support Ashspire SMP on Ko-fi!",
            color: "gold",
            underlined: true,
            clickEvent: {
              action: "open_url",
              value: "https://ko-fi.com/ashspire"
            },
            hoverEvent: {
              action: "show_text",
              contents: "Click to open the donation page in your browser!"
            }
          });

          // FIX: Use player.server to run the command silently in 1.21
          // We target player.username to ensure they are the only one who sees it
          player.server.runCommandSilent(`tellraw ${player.username} ${tellrawJson}`);
          
        } else {
          // Fallback if the server console runs the command
          console.info('Ashspire SMP Ko-fi: https://ko-fi.com/ashspiresmp');
        }

        return 1;
      })
  );
});