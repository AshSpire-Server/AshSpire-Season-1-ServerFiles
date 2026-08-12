const activeBeams = [];

function playOrbitalCannonSound(player, soundId, volume, pitch) {
  if (typeof volume === 'undefined') {
    volume = 1;
  }
  if (typeof pitch === 'undefined') {
    pitch = 1;
  }

  player.server.runCommandSilent(`playsound ${soundId} player ${player.name.string} ${player.x} ${player.y} ${player.z} ${volume} ${pitch}`);
}

function startOrbitalCannon(targetPlayer) {
  activeBeams.push({
    player: targetPlayer,
    ticks: 0
  });

  playOrbitalCannonSound(targetPlayer, 'minecraft:entity.firework_rocket.launch', 0.8, 1.1);
  targetPlayer.tell(Text.of('Orbital Cannon primed.').color('red'));
}

ServerEvents.commandRegistry(event => {
  const { commands: Commands, arguments: Arguments } = event;

  event.register(
    Commands.literal('Orbital-Cannon')
      .requires(src => src.hasPermission(0))
      .executes(ctx => {
        const sender = ctx.source;
        const targetPlayer = sender.player;

        if (!targetPlayer) {
          sender.sendSystemMessage(Text.of('This command must be run by a player.').color('red'));
          return 0;
        }

        startOrbitalCannon(targetPlayer);
        return 1;
      })
      .then(
        Commands.argument('player', Arguments.PLAYER.create(event))
          .executes(ctx => {
            const sender = ctx.source;
            const targetPlayer = Arguments.PLAYER.getResult(ctx, 'player');

            if (!targetPlayer) {
              sender.sendSystemMessage(Text.of('No valid player was found.').color('red'));
              return 0;
            }

            startOrbitalCannon(targetPlayer);
            return 1;
          })
      )
  );
});

ServerEvents.tick(event => {
  for (let i = activeBeams.length - 1; i >= 0; i--) {
    const beam = activeBeams[i];
    const player = beam.player;

    if (!player || !player.isAlive()) {
      activeBeams.splice(i, 1);
      continue;
    }

    beam.ticks += 1;

    if (beam.ticks >= 70) {
      activeBeams.splice(i, 1);

      player.server.runCommandSilent(`particle minecraft:explosion_emitter ${player.x} ${player.y + 1.2} ${player.z} 0 0 0 0 1 force`);
      playOrbitalCannonSound(player, 'minecraft:entity.generic.explode', 2, 0.9);

      if (typeof player.kill === 'function') {
        player.kill();
      } else {
        player.server.runCommandSilent(`execute as ${player.name.string} run kill @s`);
      }
      continue;
    }

    const rise = 0.25 + (beam.ticks / 120);
    const spread = 0.08 + (beam.ticks / 120);
    const count = 2 + Math.floor(beam.ticks / 6);
    const height = 0.8 + (beam.ticks / 20);

    player.server.runCommandSilent(`particle minecraft:end_rod ${player.x} ${player.y + 1.4} ${player.z} ${spread} ${height} ${spread} 0 ${count} force`);
    player.server.runCommandSilent(`particle minecraft:effect ${player.x} ${player.y + 1.2} ${player.z} ${spread} ${rise} ${spread} 0 ${count} force`);
  }
});
