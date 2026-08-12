ServerEvents.tags('block', event => {
  event.add('create:wrench_pickup', [
'minecraft:shulker_box',
'minecraft:white_shulker_box',
'minecraft:orange_shulker_box',
'minecraft:magenta_shulker_box',
'minecraft:light_blue_shulker_box',
'minecraft:yellow_shulker_box',
'minecraft:lime_shulker_box',
'minecraft:pink_shulker_box',
'minecraft:gray_shulker_box',
'minecraft:light_gray_shulker_box',
'minecraft:cyan_shulker_box',
'minecraft:purple_shulker_box',
'minecraft:blue_shulker_box',
'minecraft:brown_shulker_box',
'minecraft:green_shulker_box',
'minecraft:red_shulker_box',
'minecraft:black_shulker_box',
'minecraft:barrel',
'minecraft:chest',
'minecraft:ender_chest',
'minecraft:trapped_chest',
'minecraft:dispenser',
'minecraft:dropper',
'minecraft:crafter',
'minecraft:waxed_copper_bulb',
'minecraft:waxed_exposed_copper_bulb',
'minecraft:waxed_weathered_copper_bulb',
'minecraft:waxed_oxidized_copper_bulb',
'minecraft:copper_bulb',
'minecraft:exposed_copper_bulb',
'minecraft:weathered_copper_bulb',
'minecraft:oxidized_copper_bulb',
'minecraft:hopper',
'minecraft:cauldron',
'minecraft:composter',
'#c:chains',
'@dndecor',
'#create:seats'
  ]);
});

ServerEvents.tags('item', event => {
  event.remove('minecraft:dirt', 'minecraft:moss_block')
})

ServerEvents.tags('item', event => {
    event.add('c:stones', 'create:crimsite')
    event.add('c:stones', 'create:asurine')
    event.add('c:stones', 'create:veridium')
    event.add('c:stones', 'create:ochrum')
    event.add('c:stones', 'create:scoria')
    event.add('c:stones', 'create:scorchia')
    event.add('c:stones', 'create:limestone')
})

ServerEvents.tags('item', event => {
    event.add('ashspire:ashspiretrialpop', 'ashspire:byc_pop')
    event.add('ashspire:ashspiretrialpop', 'ashspire:nadav_pop')
    event.add('ashspire:ashspiretrialpop', 'ashspire:jolly_pop')
    event.add('ashspire:ashspiretrialpop', 'ashspire:conja_pop')
    event.add('ashspire:ashspiretrialpop', 'ashspire:dlbm_pop')
    event.add('ashspire:ashspiretrialpop', 'ashspire:cube_pop')
    event.add('ashspire:ashspiretrialpop', 'ashspire:pho_pop')
    event.add('ashspire:ashspiretrialpop', 'ashspire:bonski_pop')
    event.add('ashspire:ashspiretrialpop', 'ashspire:pixel_pop')
    event.add('ashspire:ashspiretrialpop', 'ashspire:mysti_pop')
    event.add('ashspire:ashspiretrialpop', 'ashspire:cosmic_pop')
    
})

ServerEvents.tags('item', event => {
    event.add('ashspire:ashspirepop', 'ashspire:cuh_pop')
    event.add('ashspire:ashspirepop', 'ashspire:byc_pop')
    event.add('ashspire:ashspirepop', 'ashspire:nadav_pop')
    event.add('ashspire:ashspirepop', 'ashspire:jolly_pop')
    event.add('ashspire:ashspirepop', 'ashspire:conja_pop')
    event.add('ashspire:ashspirepop', 'ashspire:dlbm_pop')
    event.add('ashspire:ashspirepop', 'ashspire:cube_pop')
    event.add('ashspire:ashspirepop', 'ashspire:pho_pop')
    event.add('ashspire:ashspirepop', 'ashspire:bonski_pop')
    event.add('ashspire:ashspirepop', 'ashspire:pixel_pop')
    event.add('ashspire:ashspirepop', 'ashspire:mysti_pop')
    event.add('ashspire:ashspirepop', 'ashspire:cosmic_pop')
    event.add('ashspire:ashspirepop', 'ashspire:filippo_pop')
    event.add('ashspire:ashspirepop', 'ashspire:wilson_pop')
    event.add('ashspire:ashspirepop', 'ashspire:milk_pop')
    event.add('ashspire:ashspirepop', 'ashspire:blaze_pop')
    event.add('ashspire:ashspirepop', 'ashspire:supporter_pop')
    
})

ServerEvents.tags('item', event => {
    event.add('ashspire:ashspirecreatorpop', 'ashspire:filippo_pop')
    event.add('ashspire:ashspirecreatorpop', 'ashspire:wilson_pop')
    event.add('ashspire:ashspirecreatorpop', 'ashspire:milk_pop')
})

ServerEvents.tags('item', event => {
    event.add('ashspire:rolls', 'ashspire:choco_roll')
    event.add('ashspire:rolls', 'ashspire:honey_roll')
    event.add('ashspire:rolls', 'ashspire:xp_roll')
    event.add('ashspire:rolls', 'ashspire:hyper_xp_roll')
    event.add('ashspire:rolls', 'ashspire:blueberry_roll')
    event.add('ashspire:rolls', 'ashspire:sweet_berry_roll')
    event.add('ashspire:rolls', 'ashspire:red_grape_roll')
    event.add('ashspire:rolls', 'ashspire:green_grape_roll')
    event.add('ashspire:rolls', 'ashspire:glow_berry_roll')
    event.add('ashspire:rolls', 'ashspire:cherry_roll')
    event.add('ashspire:rolls', 'ashspire:raspberry_roll')
    event.add('c:foods', '#ashspire:rolls')
})

ServerEvents.tags('fluid', event => {
    event.add('create:bottomless/allow', 'create:chocolate')
    event.add('create:bottomless/allow', 'create:honey')
    event.add('create:bottomless/allow', 'create_dragons_plus:dragon_breath')
})