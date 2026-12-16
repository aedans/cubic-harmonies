// Sophisticated Storage's controller and the blocks that only work in its
// multiblock. Classic Pipes' Storage and Request Pipes cover the same ground.
// Their recipes are removed in server_scripts/no_storage_controller.js and
// they're hidden from JEI in client_scripts/no_storage_controller.js.

global.storageControllerParts = [
  'sophisticatedstorage:controller',
  'sophisticatedstorage:storage_link',
  'sophisticatedstorage:storage_input',
  'sophisticatedstorage:storage_output',
  'sophisticatedstorage:storage_io',
  'sophisticatedstorage:oak_storage_connector',
  'sophisticatedstorage:spruce_storage_connector',
  'sophisticatedstorage:birch_storage_connector',
  'sophisticatedstorage:jungle_storage_connector',
  'sophisticatedstorage:acacia_storage_connector',
  'sophisticatedstorage:dark_oak_storage_connector',
  'sophisticatedstorage:mangrove_storage_connector',
  'sophisticatedstorage:cherry_storage_connector',
  'sophisticatedstorage:bamboo_storage_connector',
  'sophisticatedstorage:crimson_storage_connector',
  'sophisticatedstorage:warped_storage_connector',
]
