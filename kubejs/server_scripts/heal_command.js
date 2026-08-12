// Load Minecraft's native String reader to safely grab the username
const StringArgumentType = Java.loadClass('com.mojang.brigadier.arguments.StringArgumentType');

ServerEvents.commandRegistry(event => {
  const { commands: Commands } = event;

  event.register(
    Commands.literal('heal')
      .requires(src => src.hasPermission(2)) 
      
      // --- COMMAND 1: /heal (Heals yourself) ---
      .executes(ctx => {
        const admin = ctx.source.player;
        if (admin) {
          // Pass the admin as both the target and the sender
          applyHeal(ctx.source.server, admin, admin);
        }
        return 1;
      })

      // --- COMMAND 2: /heal <player> (Heals someone else) ---
      .then(Commands.argument('target', StringArgumentType.word())
        .executes(ctx => {
          const admin = ctx.source.player;
          const server = ctx.source.server;
          
          // Get the username that was typed into the command
          const targetName = StringArgumentType.getString(ctx, 'target');
          
          // Safely search the server for that player (bypassing UUID bugs!)
          const targetPlayer = server.players.find(p => p.username === targetName);
          
          if (targetPlayer) {
            // Apply the heal to the target
            applyHeal(server, targetPlayer, admin);
          } else {
            // If they typed a name that isn't online
            if (admin) admin.tell(Text.red(`❌ Player '${targetName}' is not online or doesn't exist.`));
          }
          
          return 1;
        })
      )
  );
});

// --- HELPER FUNCTION: Applies the heal ---
function applyHeal(server, target, admin) {
  // Give max Instant Health and Saturation silently
  server.runCommandSilent(`effect give ${target.username} minecraft:instant_health 5 255 true`);
  server.runCommandSilent(`effect give ${target.username} minecraft:saturation 1 255 true`);
  
  // Put out fire
  target.extinguish(); 
  
  // Tell the target they were healed
  target.tell(Text.green("💖 You have been fully healed!"));
  
  // If an admin healed them (and didn't just heal themselves), tell the admin it worked
  if (admin && admin.username !== target.username) {
    admin.tell(Text.green(`💖 Successfully healed ${target.username}.`));
  }
}