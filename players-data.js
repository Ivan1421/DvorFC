// ============================================================
// players-data.js — статы всех игроков DFL Ultimate (захардкожены)
// ============================================================
//
// Ключ = id из ALL_PLAYERS (основной скрипт).
//
// Полевые: fin — завершение, sho — удар, pas — пас, dri — дриблинг,
//          def — защита, phy — физика, spd — скорость.
// Вратари: ref — реакция, div — бросок, han — руки,
//          kic — удар от ворот, spd — скорость, pos — позиционирование.
//
// На карточке 6 статов:
//   Полевые: СКР(spd), УДР(sho), ПАС(pas), ОБВ(dri), ЗАЩ(def), ФИЗ(phy)
//   Вратари: РЕА(ref), БРО(div), РУК(han), УДР(kic), СКР(spd), ПОЗ(pos)
// fin хранится в данных (его читает движок матча), но на карточке не показывается.
//
// Значения >99 допустимы — на карточке подсвечиваются золотом.

window.PLAYER_DATA = {

  /* ================= ОБЫЧНЫЕ (из ALL_PLAYERS) ================= */
  nazar:      { fin: 46, sho: 50, pas: 58, dri: 52, def: 66, phy: 64, spd: 54 },
  artem:      { fin: 75, sho: 73, pas: 65, dri: 71, def: 57, phy: 69, spd: 73 },
  EgorNast:   { fin: 65, sho: 67, pas: 75, dri: 73, def: 69, phy: 65, spd: 69 },
  kuharskiy:  { fin: 84, sho: 82, pas: 74, dri: 80, def: 66, phy: 78, spd: 82 },
  irakliy:    { fin: 85, sho: 83, pas: 75, dri: 81, def: 67, phy: 79, spd: 83 },
  maxronaldo: { fin: 85, sho: 83, pas: 75, dri: 81, def: 67, phy: 79, spd: 83 },
  matveyB:    { ref: 85, div: 84, han: 82, kic: 81, spd: 79, pos: 86 },
  david:      { fin: 83, sho: 85, pas: 93, dri: 91, def: 87, phy: 83, spd: 87 },
  andryushka: { fin: 94, sho: 92, pas: 84, dri: 90, def: 76, phy: 88, spd: 92 },
  gleb:       { fin: 76, sho: 80, pas: 88, dri: 82, def: 96, phy: 94, spd: 84 },
  haaland:    { fin: 95, sho: 93, pas: 85, dri: 91, def: 77, phy: 89, spd: 93 },
  saveliy_78: { fin: 86, sho: 88, pas: 96, dri: 94, def: 90, phy: 86, spd: 90 },
  elisey:     { fin: 88, sho: 90, pas: 98, dri: 96, def: 92, phy: 88, spd: 92 },
  lesha_podavalny: { fin: 88, sho: 90, pas: 98, dri: 96, def: 92, phy: 88, spd: 92 },
  batrakov:   { fin: 89, sho: 91, pas: 99, dri: 97, def: 93, phy: 89, spd: 93 },
  demid:      { fin: 99, sho: 97, pas: 89, dri: 95, def: 81, phy: 93, spd: 97 },
  ivan:       { fin: 89, sho: 91, pas: 99, dri: 97, def: 93, phy: 89, spd: 93 },
  kostya:     { ref: 93, div: 92, han: 90, kic: 89, spd: 87, pos: 94 },
  tankov:     { fin: 90, sho: 92, pas: 100, dri: 98, def: 94, phy: 90, spd: 94 },
  bombar:     { fin: 100, sho: 98, pas: 90, dri: 96, def: 82, phy: 94, spd: 98 },
  safonov:    { fin: 91, sho: 93, pas: 101, dri: 99, def: 95, phy: 91, spd: 95 },
  mes:        { fin: 91, sho: 93, pas: 101, dri: 99, def: 95, phy: 91, spd: 95 },
  shilov:     { fin: 91, sho: 93, pas: 101, dri: 99, def: 95, phy: 91, spd: 95 },
  maxim:      { fin: 84, sho: 88, pas: 96, dri: 90, def: 104, phy: 102, spd: 92 },
  raya:       { ref: 96, div: 95, han: 93, kic: 92, spd: 90, pos: 97 },
  shuklin:    { fin: 92, sho: 94, pas: 102, dri: 100, def: 96, phy: 92, spd: 96 },
  diana:      { fin: 92, sho: 94, pas: 102, dri: 100, def: 96, phy: 92, spd: 96 },
  timofey_zaytsev:    { fin: 102, sho: 100, pas: 92, dri: 98, def: 84, phy: 96, spd: 100 },
  aleksey_doroshenko: { fin: 103, sho: 101, pas: 93, dri: 99, def: 85, phy: 97, spd: 101 },
  sanya_bobrikov:     { fin: 103, sho: 101, pas: 93, dri: 99, def: 85, phy: 97, spd: 101 },
  maxim_dcp:  { ref: 97, div: 96, han: 94, kic: 93, spd: 91, pos: 98 },
  russkov_artem: { fin: 96, sho: 98, pas: 106, dri: 104, def: 100, phy: 96, spd: 100 },
  ostap:      { fin: 1, sho: 1, pas: 2, dri: 1, def: 1, phy: 1, spd: 1 },

  /* ================= ЗОЛОТОЙ МЯЧ (rating 98-102) ================= */
  gold_russkov:    { fin: 100, sho: 102, pas: 110, dri: 108, def: 104, phy: 100, spd: 104 },
  gold_doroshenko: { fin: 109, sho: 107, pas: 99,  dri: 105, def: 91,  phy: 103, spd: 107 },
  gold_bobrikov:   { fin: 109, sho: 107, pas: 99,  dri: 105, def: 91,  phy: 103, spd: 107 },
  gold_zykov:      { ref: 102, div: 101, han: 99,  kic: 98,  spd: 96,  pos: 103 },
  gold_maxim:      { fin: 90,  sho: 94,  pas: 102, dri: 96,  def: 110, phy: 108, spd: 98 },
  gold_shustov:    { ref: 102, div: 101, han: 99,  kic: 98,  spd: 96,  pos: 103 },
  gold_zaytsev:    { fin: 108, sho: 106, pas: 98,  dri: 104, def: 90,  phy: 102, spd: 106 },
  gold_tankov:     { fin: 96,  sho: 98,  pas: 106, dri: 104, def: 100, phy: 96,  spd: 100 },
  gold_bombar:     { fin: 107, sho: 105, pas: 97,  dri: 103, def: 89,  phy: 101, spd: 105 },
  gold_batrakov:   { fin: 98,  sho: 100, pas: 108, dri: 106, def: 102, phy: 98,  spd: 102 },
  gold_elisey:     { fin: 97,  sho: 99,  pas: 107, dri: 105, def: 101, phy: 97,  spd: 101 },
  gold_churilov:   { fin: 98,  sho: 100, pas: 108, dri: 106, def: 102, phy: 98,  spd: 102 },
  gold_andryushka: { fin: 107, sho: 105, pas: 97,  dri: 103, def: 89,  phy: 101, spd: 105 },

  /* ================= ИСТОКИ (rating 90-99) ================= */
  demid_mera_s26:      { fin: 107, sho: 105, pas: 97,  dri: 103, def: 89,  phy: 101, spd: 105 },
  churilov_mera_s26:   { fin: 97,  sho: 99,  pas: 107, dri: 105, def: 101, phy: 97,  spd: 101 },
  pogidaev_mera_s26:   { fin: 97,  sho: 99,  pas: 107, dri: 105, def: 101, phy: 97,  spd: 101 },
  lang_mera_s26:       { fin: 98,  sho: 96,  pas: 88,  dri: 94,  def: 80,  phy: 92,  spd: 96 },
  saveliy_mera_s26:    { fin: 97,  sho: 99,  pas: 107, dri: 105, def: 101, phy: 97,  spd: 101 },
  andryushka_mera_s26: { fin: 107, sho: 105, pas: 97,  dri: 103, def: 89,  phy: 101, spd: 105 },
  tankov_78_s26:       { fin: 97,  sho: 99,  pas: 107, dri: 105, def: 101, phy: 97,  spd: 101 },

  /* ================= ПРОФ. ФУТБОЛИСТЫ (rating 150) ================= */
  mbappe:       { fin: 158, sho: 156, pas: 148, dri: 154, def: 140, phy: 152, spd: 156 },
  haaland_real: { fin: 158, sho: 156, pas: 148, dri: 154, def: 140, phy: 152, spd: 156 },

  /* ================= КАЙРАТ (НГ, rating 90) ================= */
  kairat_gk:  { ref: 92, div: 91, han: 89, kic: 88, spd: 86, pos: 93 },
  kairat_df1: { fin: 80, sho: 84, pas: 92, dri: 86, def: 100, phy: 98, spd: 88 },
  kairat_df2: { fin: 80, sho: 84, pas: 92, dri: 86, def: 100, phy: 98, spd: 88 },
  kairat_fw1: { fin: 98, sho: 96, pas: 88, dri: 94, def: 80,  phy: 92, spd: 96 },
  kairat_fw2: { fin: 98, sho: 96, pas: 88, dri: 94, def: 80,  phy: 92, spd: 96 },

  /* ================= СНЕГОВИКИ (НГ, rating 95) ================= */
  snowman_gk:  { ref: 97, div: 96, han: 94, kic: 93, spd: 91, pos: 98 },
  snowman_df1: { fin: 85, sho: 89, pas: 97, dri: 91, def: 105, phy: 103, spd: 93 },
  snowman_df2: { fin: 85, sho: 89, pas: 97, dri: 91, def: 105, phy: 103, spd: 93 },
  snowman_fw1: { fin: 103, sho: 101, pas: 93, dri: 99, def: 85, phy: 97, spd: 101 },
  snowman_fw2: { fin: 103, sho: 101, pas: 93, dri: 99, def: 85, phy: 97, spd: 101 },

  /* ================= НОВЫЙ ГОД — ФИНАЛ (rating 103-105) ================= */
  ny_gleb:     { fin: 93,  sho: 97,  pas: 105, dri: 99,  def: 113, phy: 111, spd: 101 },
  ny_maxim:    { fin: 95,  sho: 99,  pas: 107, dri: 101, def: 115, phy: 113, spd: 103 },
  ny_russkov:  { fin: 113, sho: 111, pas: 103, dri: 109, def: 95,  phy: 107, spd: 111 },
  ny_batrakov: { fin: 112, sho: 110, pas: 102, dri: 108, def: 94,  phy: 106, spd: 110 },
  ny_zaharov:  { ref: 107, div: 106, han: 104, kic: 103, spd: 101, pos: 108 },
};
