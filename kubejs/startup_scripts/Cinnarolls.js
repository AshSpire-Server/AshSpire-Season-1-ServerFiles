StartupEvents.registry('item', event => {
    event.create('ashspire:choco_roll')
    .texture('ashspire:item/rolls/choco_roll')
    .displayName('Chocolate Roll')
    .food(food => {
    food
    .nutrition(10)
    .saturation(0.45)
    .effect('minecraft:speed', 600, 0, 1)
    })
})

StartupEvents.registry('item', event => {
    event.create('ashspire:honey_roll')
    .texture('ashspire:item/rolls/honey_roll')
    .displayName('Honey Roll')
    .food(food => {
    food
    .nutrition(9)
    .saturation(0.45)
    })
})

StartupEvents.registry('item', event => {
    event.create('ashspire:xp_roll')
    .texture('ashspire:item/rolls/xp_roll')
    .displayName('Experience Roll')
    .food(food => {
    food
    .nutrition(8)
    .saturation(0.35)
    })
})

StartupEvents.registry('item', event => {
    event.create('ashspire:hyper_xp_roll')
    .texture('ashspire:item/rolls/hyper_xp_roll')
    .displayName('Super Experience Roll')
    .food(food => {
    food
    .nutrition(9)
    .saturation(0.45)
    })
})

StartupEvents.registry('item', event => {
    event.create('ashspire:blueberry_roll')
    .texture('ashspire:item/rolls/blueberry_roll')
    .displayName('Blueberry Roll')
    .food(food => {
    food
    .nutrition(8)
    .saturation(0.35)
    .effect('minecraft:luck', 600, 0, 1)
    })
})

StartupEvents.registry('item', event => {
    event.create('ashspire:sweet_berry_roll')
    .texture('ashspire:item/rolls/sweet_berry_roll')
    .displayName('Sweet Berry Roll')
    .food(food => {
    food
    .nutrition(8)
    .saturation(0.35)
    })
})

StartupEvents.registry('item', event => {
    event.create('ashspire:red_grape_roll')
    .texture('ashspire:item/rolls/red_grape_roll')
    .displayName('Grape Roll')
    .food(food => {
    food
    .nutrition(8)
    .saturation(0.35)
    .effect('minecraft:resistance', 600, 0, 1)
    })
})

StartupEvents.registry('item', event => {
    event.create('ashspire:green_grape_roll')
    .texture('ashspire:item/rolls/green_grape_roll')
    .displayName('Green Grape Roll')
    .food(food => {
    food
    .nutrition(8)
    .saturation(0.35)
    .effect('minecraft:speed', 600, 0, 1)
    })
})

StartupEvents.registry('item', event => {
    event.create('ashspire:glow_berry_roll')
    .texture('ashspire:item/rolls/glow_berry_roll')
    .displayName('Glow Berry Roll')
    .food(food => {
    food
    .nutrition(8)
    .saturation(0.35)
    .effect('minecraft:glowing', 600, 0, 1)
    })
})

StartupEvents.registry('item', event => {
    event.create('ashspire:cherry_roll')
    .texture('ashspire:item/rolls/cherry_roll')
    .displayName('Cherry Roll')
    .food(food => {
    food
    .nutrition(8)
    .saturation(0.35)
    .effect('minecraft:haste', 600, 0, 1)
    })
})

StartupEvents.registry('item', event => {
    event.create('ashspire:raspberry_roll')
    .texture('ashspire:item/rolls/raspberry_roll')
    .displayName('Raspberry Roll')
    .food(food => {
    food
    .nutrition(8)
    .saturation(0.35)
    })
})

