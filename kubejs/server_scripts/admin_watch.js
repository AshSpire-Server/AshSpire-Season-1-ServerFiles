// Store the active sessions
let watchSessions = {};

// We store a global reference to the server here so the loop NEVER loses it!
let mcServer = null; 

ServerEvents.commandRegistry(event => {
  const { commands: Commands } = event;

  event.register(
    Commands.literal('watchall')
      .requires(src => src.hasPermission(2))
      
      // --- START COMMAND ---
      .then(Commands.literal('start').executes(ctx => {
        const admin = ctx.source.player;
        if (!admin) return 0;

        // Capture the server data safely
        mcServer = admin.server;

        const onlinePlayers = mcServer.players.filter(p => p.username !== admin.username);
        
        if (onlinePlayers.length === 0) {
          admin.tell(Text.red("❌ There are no other players online to watch!"));
          return 1;
        }

        mcServer.runCommandSilent(`gamemode spectator ${admin.username}`);
        admin.tell(Text.green(`👁️ Starting watch cycle! Spectating ${onlinePlayers.length} player(s). Type '/watchall stop' to end.`));

        watchSessions[admin.username] = {
          active: true,
          currentIndex: 0
        };

        // Start the loop, we only need to pass your name now
        cycleWatch(admin.username);

        return 1;
      }))

      // --- STOP COMMAND ---
      .then(Commands.literal('stop').executes(ctx => {
        const admin = ctx.source.player;
        if (!admin) return 0;

        if (watchSessions[admin.username] && watchSessions[admin.username].active) {
          watchSessions[admin.username].active = false;
          admin.tell(Text.yellow("🛑 Stopped watching players."));
          
          admin.server.runCommandSilent(`gamemode creative ${admin.username}`);
        } else {
          admin.tell(Text.red("You aren't currently using /watchall."));
        }

        return 1;
      }))
  );
});

// --- THE LOOPING FUNCTION ---
function cycleWatch(adminName) {
  const session = watchSessions[adminName];
  
  // If the session stopped, or we somehow lost the server data, cancel safely
  if (!session || !session.active || !mcServer) return;

  const admin = mcServer.players.find(p => p.username === adminName);
  if (!admin) {
    session.active = false;
    return;
  }

  const onlinePlayers = mcServer.players.filter(p => p.username !== adminName);
  
  if (onlinePlayers.length === 0) {
    admin.tell(Text.red("Everyone else logged off. Stopping watch cycle."));
    mcServer.runCommandSilent(`gamemode creative ${adminName}`);
    session.active = false;
    return;
  }

  if (session.currentIndex >= onlinePlayers.length) {
    session.currentIndex = 0;
  }

  const target = onlinePlayers[session.currentIndex];

  // Teleport
  mcServer.runCommandSilent(`tp ${adminName} ${target.username}`);
  
  // Message
  const infoJson = JSON.stringify({
    text: `👁️ Now watching: ${target.username} (10 seconds)`,
    color: "aqua"
  });
  mcServer.runCommandSilent(`tellraw ${adminName} ${infoJson}`);

  session.currentIndex++;

  // Schedule the next teleport. We completely bypass the 'callback' object!
  mcServer.scheduleInTicks(200, () => {
    cycleWatch(adminName);
  });
}