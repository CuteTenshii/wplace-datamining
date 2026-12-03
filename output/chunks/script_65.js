import {
  t as e
} from "./DaUf80iM.js";

function t(e, t) {
  return t.includes(e)
}

function n(e) {
  return t(e, [`sac`, `game_master`, `game_master_leader`, `dev`, `admin`])
}
var r = [`user`, `discord_mod`, `discord_leader`, `sac`, `game_master`, `game_master_leader`, `dev`, `admin`],
  i = {
    user: e.user(),
    discord_mod: `Disc. Mod`,
    discord_leader: `Disc. Lead`,
    sac: `SAC`,
    game_master: `GM`,
    game_master_leader: `GM Lead`,
    dev: `Dev`,
    admin: `Admin`
  },
  a = {
    user: e.user(),
    discord_mod: e.discord_moderator(),
    discord_leader: e.discord_leader(),
    sac: e.sac(),
    game_master: e.game_master(),
    game_master_leader: e.game_master_leader(),
    dev: e.dev(),
    admin: e.administrator()
  };
export {
  n as i, i as n, r, a as t
};