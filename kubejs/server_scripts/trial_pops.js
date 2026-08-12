LootJS.modifiers(event => {
    const pops = [
        'ashspire:byc_pop', 
        'ashspire:nadav_pop', 
        'ashspire:dlbm_pop', 
        'ashspire:conja_pop', 
        'ashspire:cube_pop', 
        'ashspire:jolly_pop',
        'ashspire:pho_pop',
        'ashspire:bonski_pop',
        'ashspire:pixel_pop',
        'ashspire:mysti_pop',
        'ashspire:cosmic_pop'
    ];

    event.addTableModifier([
        "minecraft:chests/trial_chambers/reward",
        "minecraft:chests/trial_chambers/reward_ominous"
    ])
    .pool(pool => {
        pool.rolls(1);
        pops.forEach(popId => {
            pool.addEntry(LootEntry.of(popId)); 
        });
    });
});