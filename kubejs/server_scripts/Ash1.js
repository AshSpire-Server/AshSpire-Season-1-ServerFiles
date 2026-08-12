ServerEvents.recipes(event => {
    //Let Integrers
    let logsTags = Ingredient.all.getItemIds().toArray().filter(id => Item.of(id).hasTag("minecraft:logs"))
    let leavesTags = Ingredient.all.getItemIds().toArray().filter(id => Item.of(id).hasTag("minecraft:leaves"))
    let coalsTags = Ingredient.all.getItemIds().toArray().filter(id => Item.of(id).hasTag("minecraft:coals"))
    let terracottaTags = Ingredient.all.getItemIds().toArray().filter(id => Item.of(id).hasTag("minecraft:terracotta"))
    let seedsTags = Ingredient.all.getItemIds().toArray().filter(id => Item.of(id).hasTag("c:seeds"))
    let cpowderTags = Ingredient.all.getItemIds().toArray().filter(id => Item.of(id).hasTag("c:concrete_powders"))
    let concreteTags = Ingredient.all.getItemIds().toArray().filter(id => Item.of(id).hasTag("c:concretes"))
    //Removing
    event.remove({ output: 'numismatics:vendor'})
    event.remove({ output: 'numismatics:banking_guide'})
    event.remove({ output: 'numismatics:bank_terminal'})
    
    event.remove({ output: 'clavis:lock_pick'})
    
    event.remove({ output: 'sophisticatedbackpacks:stack_upgrade_omega_tier'})
    event.remove({ output: 'sophisticatedbackpacks:stack_upgrade_tier_4'})
    event.remove({ output: 'sophisticatedbackpacks:inception_upgrade'})
    event.remove({ output: 'sophisticatedbackpacks:feeding_upgrade'})
    event.remove({ output: 'sophisticatedbackpacks:advanced_feeding_upgrade'})
    
    event.remove({ output: 'sophisticatedstorage:stack_upgrade_omega_tier'})
    event.remove({ output: 'sophisticatedstorage:stack_upgrade_tier_5'})
    event.remove({ output: 'sophisticatedstorage:feeding_upgrade'})
    event.remove({ output: 'sophisticatedstorage:advanced_feeding_upgrade'})
    
    event.remove({ output: 'createcobblestone:mechanical_generator'})
    
    event.remove({ output: 	'easy_villagers:auto_trader'})
    event.remove({ output: 	'easy_villagers:farmer'})
    event.remove({ output: 	'easy_villagers:converter'})
    event.remove({ output: 	'easy_villagers:iron_farm'})
    event.remove({ output: 	'easy_villagers:inventory_viewer'})
    
    event.remove({ output: 	'constructionstick:template_destruction'})
    
    event.remove({ input: 'minecraft:gilded_blackstone', type: 'create:crushing'})
    
    event.remove({ id: 'create:milling/dripstone' })
    
    event.remove({ id: 'create:compacting/andesite_from_flint' })
    
    event.remove({ id: 'create:compacting/granite_from_flint' })
    
    event.remove({ id: 'create:compacting/diorite_from_flint' })
    
    event.remove({ output: 'minecraft:enchanted_golden_apple'})
    
    event.remove({ id: "create:splashing/gravel" })
    
    event.remove({ id: "create:splashing/ice" })
    
    event.remove({ id: "create:splashing/red_sand" })
    
    event.remove({ id: "create:splashing/magma_block" })
    
    event.remove({ id: "create:haunting/lapis_recycling" })
    
    event.remove({ id: "create:haunting/soul_soil" })
    
    event.remove({ id: "create:crushing/crimsite" })
    
    event.remove({ id: "create:crushing/crimsite_recycling" })
    
    event.remove({ id: "create:crushing/veridium" })
    
    event.remove({ id: "create:crushing/veridium_recycling" })
    
    event.remove({ id: "create:crushing/azurine" })
    
    event.remove({ id: "create:crushing/azurine_recycling" })
    
    event.remove({ id: "create:crushing/ochrum" })
    
    event.remove({ id: "create:crushing/ochrum_recycling" })
    
    event.remove({ id: "create:crushing/diorite" })
    
    event.remove({ id: "create:crushing/diorite_recycling" })
    
    event.remove({ id: "create:crushing/tuff" })
    
    event.remove({ id: "create:crushing/tuff_recycling" })
    
    
    //ReplaceInput/output
    event.replaceInput({ output: 'minecraft:stonecutter' }, 'minecraft:stone', '#c:stones');
    
    event.replaceInput({ output: 'minecraft:lodestone' }, 'minecraft:netherite_ingot', 'minecraft:iron_ingot');
    
    //Smoking and Blasting
    event.smoking("minecraft:leather", "minecraft:rotten_flesh")
    
    event.blasting("minecraft:iron_ingot", "create:iron_sheet")
    
    event.blasting("minecraft:gold_ingot", "create:golden_sheet")
    
    event.blasting("minecraft:copper_ingot", "create:copper_sheet")
    
    event.blasting("create:brass_ingot", "create:brass_sheet")
    //Pressing
    event.recipes.create.pressing('minecraft:paper', 'farmersdelight:tree_bark').id('ashspire:bark_to_paper');
    
    event.recipes.create.pressing('minecraft:leather', 'createframed:brown_cardboard_block').id('ashspire:cardboard_to_leather')
    //Mixing
    event.recipes.create.mixing(Item.of('minecraft:coarse_dirt', 4), ['minecraft:dirt', 'minecraft:dirt', 'minecraft:gravel', 'minecraft:gravel']);
        
    event.recipes.create.mixing(Item.of('minecraft:soul_soil', 2), ['minecraft:soul_sand', 'minecraft:basalt']);
    
    event.recipes.create.mixing([Item.of('minecraft:pointed_dripstone')], ["minecraft:clay_ball", "create:limestone", Fluid.water(50)])
    
    event.recipes.create.mixing([Item.of('2x minecraft:lily_pad')], ["minecraft:vine", "minecraft:moss_carpet", Fluid.water(250)])
    
    event.recipes.create.mixing([Item.of('2x minecraft:vine')], [[leavesTags], "minecraft:moss_block", Fluid.water(100)])
    
    event.recipes.create.mixing([Item.of('2x minecraft:seagrass')], ["minecraft:short_grass", "minecraft:kelp", Fluid.water(300)])
    
    event.recipes.create.mixing([Item.of('2x minecraft:glow_lichen')], ["minecraft:vine", "minecraft:glow_ink_sac", Fluid.water(100)])
    
    event.recipes.create.mixing(Item.of('minecraft:glistering_melon_slice', 1), ['minecraft:melon_slice', Item.of('minecraft:gold_nugget', 8)]);
    
    event.recipes.create.mixing(Item.of('minecraft:gunpowder', 2), ['minecraft:bone_meal', Item.of('create:cinder_flour', 2), [coalsTags]]);
    
    event.recipes.create.mixing(Item.of('minecraft:sugar', 3), [Fluid.of('create:honey', 250)]).heated();
    
    event.recipes.create.mixing(Item.of('minecraft:gilded_blackstone'), ['minecraft:blackstone', Item.of('minecraft:gold_nugget', 16)]).heated();
    
    event.recipes.create.mixing(Item.of('minecraft:tuff', 2), ["minecraft:stone", "minecraft:cobblestone", "minecraft:quartz"])

    event.recipes.create.mixing(Item.of('minecraft:diorite', 2), ["minecraft:cobblestone", "minecraft:quartz"])
    
    event.recipes.create.mixing('create:asurine', [Item.of('minecraft:clay_ball', 3), Item.of('minecraft:flint', 3), 'minecraft:diorite', Fluid.of('minecraft:water', 250)])
    
    event.recipes.create.mixing('create:veridium', [Item.of('minecraft:clay_ball', 3), Item.of('minecraft:flint', 3), 'minecraft:andesite', Fluid.of('minecraft:lava', 250)])
    
    event.recipes.create.mixing('create:crimsite', [Item.of('minecraft:clay_ball', 3), Item.of('minecraft:flint', 3), 'minecraft:stone', Fluid.of('minecraft:lava', 500)]).heated()
    
    event.recipes.create.mixing('create:ochrum', [Item.of('minecraft:clay_ball', 3), Item.of('minecraft:flint', 3), 'create:limestone', Fluid.of('minecraft:lava', 250)]).heated()
    
    event.recipes.create.mixing(Item.of('create:asurine', 4), [Item.of('minecraft:lapis_lazuli', 3), Item.of('minecraft:quartz', 3), Item.of('minecraft:diorite', 2), Fluid.of('minecraft:water', 250)]).heated()
    
    event.recipes.create.mixing(Item.of('create:veridium', 4), [Item.of('minecraft:prismarine_shard', 3), Item.of('minecraft:flint', 3), Item.of('minecraft:andesite', 2), Fluid.of('minecraft:lava', 250)]).heated()
    
    event.recipes.create.mixing(Item.of('create:crimsite', 4), [Item.of('create:cinder_flour', 6), Item.of('minecraft:flint', 6), Item.of('minecraft:netherrack', 8), Fluid.of('minecraft:lava', 250)]).superheated()
    
    event.recipes.create.mixing(Item.of('create:ochrum', 4), [Item.of('minecraft:sandstone', 4), Item.of('minecraft:quartz', 6), Item.of('create:limestone', 2), Fluid.of('minecraft:lava', 250)]).superheated()
    
    event.recipes.create.mixing(Item.of('minecraft:netherrack', 1), ["minecraft:andesite", Item.of("minecraft:nether_wart", 2)]).heated()
    
    event.recipes.create.mixing(Item.of('create:brass_block', 2), ["create:zinc_block", "minecraft:copper_block"]).heated()
    
    event.recipes.create.mixing(Item.of('create:refined_radiance', 1), ["create:andesite_alloy", "minecraft:glowstone_dust"]).heated()
    
    event.recipes.create.mixing(Item.of('create:shadow_steel', 1), ["create:andesite_alloy", "create:powdered_obsidian"]).heated()
    
    event.recipes.create.mixing(Item.of('ashspire:hyper_xp_roll'), ["create_enchantment_industry:super_experience_nugget", "ashspire:xp_roll"])
    
    event.recipes.create.mixing(Item.of('minecraft:dripstone_block', 2), ["minecraft:calcite", Fluid.water(250)])
    
    event.recipes.create.mixing(Item.of('minecraft:moss_block', 1), [[seedsTags], [leavesTags]])
    
    //Crushing
    event.custom({
  "type": "create:crushing",
  "ingredients": [
    {
      "item": "create:crimsite"
    }
  ],
  "results": [
    {
      "id": "create:crushed_raw_iron",
      "chance": 0.3
    },
    {
      "id": "minecraft:iron_nugget",
      "chance": 0.3
    }
  ],
  "processingTime": 250
}).id('create:crushing/crimsite');
    
    event.custom({
  "type": "create:crushing",
  "ingredients": [
    {
      "tag": "create:stone_types/crimsite"
    }
  ],
  "results": [
    {
      "id": "create:crushed_raw_iron",
      "chance": 0.3
    },
    {
      "id": "minecraft:iron_nugget",
      "chance": 0.3
    }
  ],
  "processingTime": 250
}).id('create:crushing/crimsite_recycling')
    
    event.custom({
  "type": "create:crushing",
  "ingredients": [
    {
      "item": "create:asurine"
    }
  ],
  "results": [
    {
      "id": "create:crushed_raw_zinc",
      "chance": 0.3
    },
    {
      "id": "create:zinc_nugget",
      "chance": 0.3
    }
  ],
  "processingTime": 250
}).id('create:crushing/asurine');
    
    event.custom({
  "type": "create:crushing",
  "ingredients": [
    {
      "tag": "create:stone_types/asurine"
    }
  ],
  "results": [
    {
      "id": "create:crushed_raw_zinc",
      "chance": 0.3
    },
    {
      "id": "create:zinc_nugget",
      "chance": 0.3
    }
  ],
  "processingTime": 250
}).id('create:crushing/asurine_recycling')
    
    event.custom({
  "type": "create:crushing",
  "ingredients": [
    {
      "item": "create:ochrum"
    }
  ],
  "results": [
    {
      "id": "create:crushed_raw_gold",
      "chance": 0.3
    },
    {
      "id": "minecraft:gold_nugget",
      "chance": 0.3
    }
  ],
  "processingTime": 250
}).id('create:crushing/ochrum');
    
    event.custom({
  "type": "create:crushing",
  "ingredients": [
    {
      "tag": "create:stone_types/ochrum"
    }
  ],
  "results": [
    {
      "id": "create:crushed_raw_gold",
      "chance": 0.3
    },
    {
      "id": "minecraft:gold_nugget",
      "chance": 0.3
    }
  ],
  "processingTime": 250
}).id('create:crushing/ochrum_recycling')
    
    event.custom({
  "type": "create:crushing",
  "ingredients": [
    {
      "item": "create:veridium"
    }
  ],
  "results": [
    {
      "id": "create:crushed_raw_copper",
      "chance": 0.3
    },
    {
      "id": "create:copper_nugget",
      "chance": 0.3
    }
  ],
  "processingTime": 250
}).id('create:crushing/veridium');
    
    event.custom({
  "type": "create:crushing",
  "ingredients": [
    {
      "tag": "create:stone_types/veridium"
    }
  ],
  "results": [
    {
      "id": "create:crushed_raw_copper",
      "chance": 0.3
    },
    {
      "id": "create:copper_nugget",
      "chance": 0.3
    }
  ],
  "processingTime": 250
}).id('create:crushing/veridium_recycling')
    
    event.recipes.create.crushing([CreateItem.of("create:experience_nugget", 0.125)],'minecraft:quartz')
    
    event.recipes.create.crushing([CreateItem.of("minecraft:quartz", 0.32), CreateItem.of("minecraft:blaze_powder", 0.10)], 'create:scoria')
    
    event.recipes.create.crushing([CreateItem.of("create:crushed_raw_gold", 0.10), CreateItem.of("minecraft:quartz", 0.12), CreateItem.of("minecraft:coal", 0.25)], 'create:scorchia')
    
    event.recipes.create.crushing([CreateItem.of("minecraft:magma_cream", 0.40), CreateItem.of("minecraft:blaze_powder", 0.30)], 'minecraft:basalt')
    
    event.recipes.create.crushing([CreateItem.of("2x minecraft:lapis_lazuli", 0.3), CreateItem.of("minecraft:lapis_lazuli", 0.65), CreateItem.of("create:powdered_obsidian", 0.65), Item.of("create:powdered_obsidian")], 'minecraft:crying_obsidian')
    
    event.recipes.create.crushing([CreateItem.of("2x minecraft:mangrove_propagule", 0.40), CreateItem.of("minecraft:mangrove_propagule", 0.70)], 'minecraft:mangrove_roots')
    
    event.recipes.create.crushing([Item.of("2x minecraft:pointed_dripstone"), CreateItem.of("minecraft:pointed_dripstone", 0.5)], 'minecraft:dripstone_block')
    
    //Compacting
    event.recipes.create.compacting('minecraft:calcite', ['2x minecraft:bone_meal', 'minecraft:cobblestone', Fluid.of(('minecraft:water'), 250)])
    
    event.recipes.create.compacting('minecraft:magma_block', ['minecraft:cobblestone', Fluid.of(('minecraft:lava'), 500)])
    
    event.recipes.create.compacting('minecraft:magma_block', ['minecraft:blackstone', Fluid.of(('minecraft:lava'), 500)])
    
    event.recipes.create.compacting('minecraft:andesite', ['2x minecraft:flint', 'minecraft:cobblestone'])
    
    event.recipes.create.compacting('minecraft:sugar', ['minecraft:beetroot'])
    
    event.recipes.create.compacting('minecraft:brown_mushroom_block', ['2x minecraft:bone_meal', '4x minecraft:brown_mushroom'])
    
    event.recipes.create.compacting('minecraft:red_mushroom_block', ['2x minecraft:bone_meal', '4x minecraft:red_mushroom'])
    
    event.recipes.create.compacting('minecraft:mushroom_stem', ['2x minecraft:bone_meal', 'minecraft:red_mushroom_block'])
    
    event.recipes.create.compacting('minecraft:mushroom_stem', ['2x minecraft:bone_meal', 'minecraft:brown_mushroom_block'])
    
    event.recipes.create.compacting('minecraft:pearlescent_froglight', ['8x minecraft:magma_cream', '3x minecraft:glowstone_dust', 'minecraft:magenta_dye'])
    
    event.recipes.create.compacting('minecraft:ochre_froglight', ['8x minecraft:magma_cream', '3x minecraft:glowstone_dust', 'minecraft:yellow_dye'])
    
    event.recipes.create.compacting('minecraft:verdant_froglight', ['8x minecraft:magma_cream', '3x minecraft:glowstone_dust', 'minecraft:green_dye'])
    
    event.recipes.create.compacting('minecraft:granite', ['2x minecraft:flint', 'minecraft:red_sand'])
    
    event.recipes.create.compacting('minecraft:diorite', ['2x minecraft:flint', 'minecraft:calcite'])
    
    event.recipes.create.compacting(Item.of('minecraft:redstone', 2), ['minecraft:flint', 'minecraft:netherrack', Fluid.of(('minecraft:lava'), 200)])
    
    event.recipes.create.compacting(Item.of('ashspire:unfinished_cuhpsicle', 2), ['minecraft:stick', Item.of('minecraft:sugar', 3), Fluid.of(('create_dragons_plus:gray_dye'), 250), Fluid.of(('create:chocolate'), 125)])
    
    event.recipes.create.compacting('minecraft:blaze_rod', [Item.of('minecraft:blaze_powder', 6), Fluid.of(('minecraft:lava'), 500)])
    
    event.recipes.create.compacting(Item.of('minecraft:ink_sac', 2), ['minecraft:coal', 'minecraft:dried_kelp', Fluid.of(('minecraft:water'), 500)])
    
    event.recipes.create.compacting('minecraft:small_dripleaf', ['minecraft:clay_ball', [leavesTags], Fluid.of(('minecraft:water'), 100)])
    
    event.recipes.create.compacting('minecraft:big_dripleaf', ['minecraft:bone_meal', [leavesTags], 'minecraft:small_dripleaf', Fluid.of(('minecraft:water'), 100)])
    
    event.recipes.create.compacting(Item.of('minecraft:rooted_dirt', 2), ['minecraft:bone_meal', 'minecraft:dirt', 'minecraft:grass_block'])
    
    //Milling
    //Mech Crafting
    //Polishing
    event.recipes.create.sandpaper_polishing('minecraft:smooth_stone', 'minecraft:stone')
    
    event.recipes.create.sandpaper_polishing('minecraft:stone', 'minecraft:cobblestone')
    
    //Splashing
    event.recipes.create.splashing([CreateItem.of('2x minecraft:iron_nugget', 0.125), CreateItem.of('minecraft:flint', 0.15)], 'minecraft:gravel')
    
    event.recipes.create.splashing([CreateItem.of('2x minecraft:gold_nugget', 0.125), CreateItem.of('minecraft:dead_bush', 0.15)], 'minecraft:red_sand')
    
    event.recipes.create.splashing([CreateItem.of('minecraft:clay_ball', 1), CreateItem.of('minecraft:clay_ball', 0.4), CreateItem.of('minecraft:sand', 0.10)], 'minecraft:packed_mud');
    
    event.recipes.create.splashing([CreateItem.of('minecraft:clay_ball', 1), CreateItem.of('minecraft:kelp', 0.4), CreateItem.of('minecraft:seagrass', 0.25)], 'minecraft:clay');
    
    event.recipes.create.splashing([CreateItem.of('2x minecraft:flint', 0.95), CreateItem.of('minecraft:clay', 0.55)], 'minecraft:coarse_dirt')
    
    
    //Haunting
    
    event.recipes.create.haunting('minecraft:bee_nest', 'minecraft:beehive')
    
    event.recipes.create.haunting('minecraft:dirt', 'minecraft:gravel')
    
    event.recipes.create.haunting('minecraft:rotten_flesh', 'minecraft:beef')
    
    event.recipes.create.haunting('minecraft:crying_obsidian', 'minecraft:obsidian')
    
    event.recipes.create.haunting([CreateItem.of('minecraft:coal', 0.666)], "minecraft:charcoal")
    
    event.recipes.create.haunting([CreateItem.of('minecraft:feather', 0.75)], "minecraft:wheat_seeds")
    
    event.recipes.create.haunting([CreateItem.of('minecraft:nether_wart', 0.35)], "minecraft:spider_eye")
    
    event.recipes.create.haunting([CreateItem.of('minecraft:egg', 0.95)], "minecraft:feather")
    
    event.recipes.create.haunting([CreateItem.of('minecraft:sea_lantern', 0.25)], "minecraft:ice")
    
    event.recipes.create.haunting([CreateItem.of('minecraft:bone_block', 0.20)], [logsTags])
    
    event.recipes.create.haunting([CreateItem.of('minecraft:quartz_block', 0.20)], [terracottaTags])
    //Filling
    event.custom({
  "type": "create:filling",
  "ingredients": [
    {
      "item": "create:goggles"
    },
    {
      "type": "neoforge:components",
      "amount": 250,
      "components": {
        "create:potion_fluid_bottle_type": "regular",
        "minecraft:potion_contents": {
          "potion": "minecraft:night_vision"
        }
      },
      "fluids": "create:potion"
    }
  ],
  "results": [
    {
      "id": "artifacts:night_vision_goggles"
    }
  ]
})

event.custom({
  "type": "create:filling",
  "ingredients": [
    {
      "item": "minecraft:magma_block"
    },
    {
      "type": "neoforge:components",
      "amount": 100,
      "components": {
        "create:potion_fluid_bottle_type": "regular",
        "minecraft:potion_contents": {
          "potion": "minecraft:invisibility"
        }
      },
      "fluids": "create:potion"
    }
  ],
  "results": [
    {
      "id": "minecraft:pearlescent_froglight"
    }
  ]
})

event.custom({
  "type": "create:filling",
  "ingredients": [
    {
      "item": "minecraft:magma_block"
    },
    {
      "type": "neoforge:components",
      "amount": 100,
      "components": {
        "create:potion_fluid_bottle_type": "regular",
        "minecraft:potion_contents": {
          "potion": "minecraft:poison"
        }
      },
      "fluids": "create:potion"
    }
  ],
  "results": [
    {
      "id": "minecraft:verdant_froglight"
    }
  ]
})

event.custom({
  "type": "create:filling",
  "ingredients": [
    {
      "item": "minecraft:magma_block"
    },
    {
      "type": "neoforge:components",
      "amount": 100,
      "components": {
        "create:potion_fluid_bottle_type": "regular",
        "minecraft:potion_contents": {
          "potion": "minecraft:leaping"
        }
      },
      "fluids": "create:potion"
    }
  ],
  "results": [
    {
      "id": "minecraft:ochre_froglight"
    }
  ]
})
    event.recipes.create.filling(Item.of('farmersdelight:honey_cookie', 4), [Fluid.of('create:honey', 250), 'minecraft:wheat']);
    
    event.recipes.create.filling(Item.of('minecraft:cookie', 4), [Fluid.of('create:chocolate', 250), 'minecraft:wheat']);
    
    event.recipes.create.filling(Item.of('minecraft:lapis_lazuli'), [Fluid.of('create_enchantment_industry:experience', 27), 'minecraft:blue_dye']);
    
    event.recipes.create.filling(Item.of('minecraft:blaze_rod'), [Fluid.of('minecraft:lava', 250), 'create_aquatic_ambitions:prismarine_alloy_rod']);
    
    event.recipes.create.filling(Item.of('ashspire:choco_roll'), [Fluid.of('create:chocolate', 250), 'minecraft:bread']);
    
    event.recipes.create.filling(Item.of('ashspire:honey_roll'), [Fluid.of('create:honey', 250), 'minecraft:bread']);
    
    event.recipes.create.filling(Item.of('ashspire:xp_roll'), [Fluid.of('create_enchantment_industry:experience', 27), 'minecraft:bread']);
    
    event.recipes.create.filling(Item.of('ashspire:blueberry_roll'), [Fluid.of('hearthandharvest:blueberry_juice', 250), 'minecraft:bread']);
    
    event.recipes.create.filling(Item.of('ashspire:sweet_berry_roll'), [Fluid.of('hearthandharvest:sweet_berry_juice', 250), 'minecraft:bread']);
    
    event.recipes.create.filling(Item.of('ashspire:red_grape_roll'), [Fluid.of('hearthandharvest:red_grape_juice', 250), 'minecraft:bread']);
    
    event.recipes.create.filling(Item.of('ashspire:green_grape_roll'), [Fluid.of('hearthandharvest:green_grape_juice', 250), 'minecraft:bread']);
    
    event.recipes.create.filling(Item.of('ashspire:cherry_roll'), [Fluid.of('hearthandharvest:cherry_juice', 250), 'minecraft:bread']);
    
    event.recipes.create.filling(Item.of('ashspire:glow_berry_roll'), [Fluid.of('hearthandharvest:glow_berry_juice', 250), 'minecraft:bread']);
    
    event.recipes.create.filling(Item.of('ashspire:raspberry_roll'), [Fluid.of('hearthandharvest:raspberry_juice', 250), 'minecraft:bread']);
    
    //Freezing
    event.custom({
  "type": "create_dragons_plus:freezing",
  "ingredients": [
    {
      "item": "minecraft:magma_block"
    }
  ],
  "results": [
    {
      "id": "minecraft:obsidian"
    }
  ]
})

event.custom({
  "type": "create_dragons_plus:freezing",
  "ingredients": [
    {
      "item": "ashspire:unfinished_cuhpsicle"
    }
  ],
  "results": [
    {
      "id": "ashspire:cuhpsicle"
    }
  ]
})

event.custom({
  "type": "create_dragons_plus:freezing",
  "ingredients": [
    {
      "item": "minecraft:dirt"
    }
  ],
  "results": [
    {
      "count": 2,
      "id": "minecraft:snowball"
    }
  ]
})

    //Channeling
    event.custom({
  "type": "create_aquatic_ambitions:channeling",
  "ingredients": [
    {
      "item": "minecraft:lapis_lazuli"
    }
  ],
  "results": [
    {
      "count": 3,
      "id": "minecraft:prismarine_shard"
    },
    {
      "count": 2,
      "chance": 0.65,
      "id": "minecraft:prismarine_crystals"
    }
  ]
})
    //Ending
    event.custom({
  "type": "create_dragons_plus:ending",
  "ingredients": [
    {
      "item": "minecraft:iron_helmet"
    }
  ],
  "results": [
    {
      "chance": 0.05,
      "id": "minecraft:shulker_shell"
    }
  ]
})

event.custom({
  "type": "create_dragons_plus:ending",
  "ingredients": [
    {
      "item": "minecraft:arrow"
    }
  ],
  "results": [
    {
      "chance": 0.5,
      "id": "minecraft:firework_rocket",
      "nbt":
		{
			"fireworks":
			[
				{
					"flight_duration": "3"
				}
			]
		}
    }
  ]
})

    //Cutting
    event.recipes.create.cutting('minecraft:barrel', [logsTags]);
    
    event.recipes.create.cutting('minecraft:chiseled_bookshelf', [logsTags]);
    
    event.recipes.create.cutting(['2x minecraft:honeycomb'], 'minecraft:honeycomb_block')
    
    event.recipes.create.cutting(['dndecor:large_metal_girder'], 'create:industrial_iron_block')
    //Shapeless
    event.shapeless('minecraft:packed_mud',[Item.of('minecraft:dried_kelp', 2), 'minecraft:mud'])
    
    event.shapeless('minecraft:podzol',[Item.of('minecraft:dirt'), 'minecraft:mud'])
    
    event.shapeless('minecraft:mycelium',[Item.of('minecraft:brown_mushroom'), 'minecraft:mud'])
    
    event.shapeless('minecraft:mycelium',[Item.of('minecraft:red_mushroom'), 'minecraft:mud'])
    
    event.shapeless('numismatics:bank_terminal', ['numismatics:spur', 'create:industrial_iron_block', 'create:electron_tube']);
    
    event.shapeless('2x minecraft:green_dye', ['minecraft:blue_dye', 'minecraft:yellow_dye']);
    
    event.shapeless('2x minecraft:brown_dye', ['minecraft:green_dye', 'minecraft:red_dye']);
    
    event.shapeless('minecraft:tall_grass', ['minecraft:short_grass', 'minecraft:short_grass']);
    
    event.shapeless('sophisticatedbackpacks:feeding_upgrade', ['sophisticatedstorage:feeding_upgrade', 'minecraft:leather']);
    
    event.shapeless('sophisticatedbackpacks:advanced_feeding_upgrade', ['sophisticatedstorage:advanced_feeding_upgrade', 'minecraft:leather']);
    
    event.shapeless('sophisticatedstorage:feeding_upgrade', ['sophisticatedbackpacks:feeding_upgrade', [logsTags]]);
    
    event.shapeless('sophisticatedstorage:advanced_feeding_upgrade', ['sophisticatedbackpacks:advanced_feeding_upgrade', [logsTags]]);
    
    event.shapeless('create:refined_radiance_casing', ['create:refined_radiance', [logsTags]]);
    
    event.shapeless('create:shadow_steel_casing', ['create:shadow_steel', [logsTags]]);
    
    event.shapeless('minecraft:large_fern', ['minecraft:fern', 'minecraft:fern']);
    
    event.shapeless('minecraft:calcite', ['create:limestone', 'minecraft:quartz']);
    
    event.shapeless('minecraft:fern', [[seedsTags], 'minecraft:short_grass']);
    //Shaped 
    event.shaped('createcobblestone:mechanical_generator', [
    'ADA',
    'CBC',
    'ADA'
  ], {
    A: 'create:andesite_casing',
    B: 'create:mechanical_drill',
    C: 'create:andesite_alloy',
    D: 'create:electron_tube'
    })
    
    event.shaped('sophisticatedbackpacks:feeding_upgrade', [
    'ABC',
    'DEF',
    'GHI'
  ], {
    A: 'create:sweet_roll',
    B: 'create:bar_of_chocolate',
    C: 'ashspire:cuhpsicle',
    D: 'minecraft:golden_apple',
    E: 'sophisticatedbackpacks:upgrade_base',
    F: 'create:honeyed_apple',
    G: 'minecraft:golden_carrot',
    H: 'farmersdelight:apple_pie',
    I: 'minecraft:cake'
    })

    event.shaped('sophisticatedbackpacks:advanced_feeding_upgrade', [
    'ADC',
    'DED',
    'GDI'
  ], {
    A: 'farmersdelight:shepherds_pie_block',
    C: 'farmersdelight:honey_glazed_ham_block',
    D: 'minecraft:gold_ingot',
    E: 'sophisticatedbackpacks:feeding_upgrade',
    G: 'farmersdelight:stuffed_pumpkin_block',
    I: 'minecraft:cake'
    })
    
    event.shaped('sophisticatedstorage:feeding_upgrade', [
    'ABC',
    'DEF',
    'GHI'
  ], {
    A: 'create:sweet_roll',
    B: 'create:bar_of_chocolate',
    C: 'ashspire:cuhpsicle',
    D: 'minecraft:golden_apple',
    E: 'sophisticatedstorage:upgrade_base',
    F: 'create:honeyed_apple',
    G: 'minecraft:golden_carrot',
    H: 'farmersdelight:apple_pie',
    I: 'minecraft:cake'
    })

    event.shaped('sophisticatedstorage:advanced_feeding_upgrade', [
    'ADC',
    'DED',
    'GDI'
  ], {
    A: 'farmersdelight:shepherds_pie_block',
    C: 'farmersdelight:honey_glazed_ham_block',
    D: 'minecraft:gold_ingot',
    E: 'sophisticatedstorage:feeding_upgrade',
    G: 'farmersdelight:stuffed_pumpkin_block',
    I: 'minecraft:cake'
    })
    
    event.shaped('minecraft:saddle', [
    ' A ',
    'ABA'
  ], {
    A: 'minecraft:leather',
    B: 'minecraft:iron_ingot'
    })
})
