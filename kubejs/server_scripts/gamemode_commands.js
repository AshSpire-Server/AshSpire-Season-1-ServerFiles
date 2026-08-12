ServerEvents.commandRegistry(event => {
  const { commands: Commands } = event;

  const gamemodes = {
    'gms': 'survival',
    'gmc': 'creative',
    'gma': 'adventure',
    'gmsp': 'spectator'
  };

  for (let cmd in gamemodes) {
    let mode = gamemodes[cmd]; 

    event.register(
      Commands.literal(cmd)
        .requires(src => src.hasPermission(2)) 
        
        // --- COMMAND 1: Self ---
        .executes(ctx => {
          const admin = ctx.source.player;
          if (admin) {
            admin.server.runCommandSilent(`gamemode ${mode} ${admin.username}`);
            admin.tell(Text.green(`✨ Game mode set to ${mode}.`));
          }
          return 1;
        })

        // --- COMMAND 2: Target someone else ---
        // FIX: We fetch the Java class directly inside the argument so it doesn't create a global variable!
        .then(Commands.argument('target', Java.loadClass('com.mojang.brigadier.arguments.StringArgumentType').word())
          .executes(ctx => {
            const admin = ctx.source.player;
            const server = ctx.source.server;
            
            // FIX: Fetch the Java class directly here too!
            const targetName = Java.loadClass('com.mojang.brigadier.arguments.StringArgumentType').getString(ctx, 'target');
            const targetPlayer = server.players.find(p => p.username === targetName);
            
            if (targetPlayer) {
              server.runCommandSilent(`gamemode ${mode} ${targetPlayer.username}`);
              targetPlayer.tell(Text.green(`✨ Your game mode was set to ${mode}.`));
              
              if (admin && admin.username !== targetPlayer.username) {
                admin.tell(Text.green(`✨ Set ${targetPlayer.username}'s game mode to ${mode}.`));
              }
            } else {
              if (admin) admin.tell(Text.red(`❌ Player '${targetName}' is not online.`));
            }
            
            return 1;
          })
        )
    );
  }
});