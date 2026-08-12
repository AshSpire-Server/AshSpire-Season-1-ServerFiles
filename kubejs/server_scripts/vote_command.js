ServerEvents.commandRegistry(event => {
  const { commands: Commands } = event;

  event.register(
    Commands.literal('vote')
      .executes(ctx => {
        const player = ctx.source.player;

        if (player) {
          // The JSON data for the clickable vote message
          const tellrawJson = JSON.stringify({
            text: "😃 Click here to vote for Ashspire SMP!",
            color: "aqua",
            underlined: true,
            clickEvent: {
              action: "open_url",
              value: "https://www.createmodservers.com/server/ashspire-smp-82b30528"
            },
            hoverEvent: {
              action: "show_text",
              contents: "Click to open the voting page in your browser!"
            }
          });

          // Run the command silently as the server, targeting only the player
          player.server.runCommandSilent(`tellraw ${player.username} ${tellrawJson}`);
          
        } else {
          // Fallback for the server console
          console.info('Ashspire SMP Vote Link: https://www.createmodservers.com/server/ashspire-smp-82b30528');
        }

        return 1;
      })
  );
});