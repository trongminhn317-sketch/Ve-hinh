// Hằng số chung của luật đấu. Mọi vị trí, tốc độ đều là SỐ NGUYÊN để hai máy không bao giờ tính lệch nhau.
export const VER = '1.2';          // đổi mỗi khi luật đấu đổi: hai bản khác nhau không được đấu online với nhau
export const FPS = 60;
export const CELL = 1200;          // 1 ô = 1200 đơn vị
export const NC = 24;              // sàn 24 ô
export const SW = CELL * NC;
export const HB = 1200;            // nửa bề ngang người (người rộng 2 ô)
export const HH = 5040;            // chiều cao vùng trúng đòn (4,2 ô)
export const GRAV = 23;
export const JUMP_V = 506;         // nhảy cao 4,6 ô trong 44 khung
export const EU = 20;              // 1 điểm năng lượng = 20 đơn vị
export const EMAX = 100 * EU;
export const ROUND_T = 90 * FPS;

// Bit nút bấm
export const B = {
  L: 1, R: 2, U: 4, D: 8, W: 16, E: 32,
  S1W: 64, S1E: 128, S2W: 256, S2E: 512, S3W: 1024, S3E: 2048,
  ULT: 4096, DASH: 8192,
};
export const DIRS = 15;

// Trạng thái người chơi
export const S = {
  IDLE: 0, WALK: 1, PREJ: 2, AIR: 3, LAND: 4, DASH: 5, BDASH: 6, ATK: 7,
  BSTUN: 8, HSTUN: 9, AIRHIT: 10, DOWN: 11, RISE: 12, GRAB: 13, THROWN: 14,
  TECH: 15, BURST: 16, HOLD: 17, KO: 18, WIN: 19, INTRO: 20, LOSE: 21, ADASH: 22,
};

// Đòn
export const M = { NONE: 0, W: 1, E: 2, D: 3, JW: 4, JE: 5, S1: 6, S2: 7, S3: 8, U: 9, T: 10 };

// Lệnh đã nhận dạng từ nút bấm
export const C = {
  NONE: 0, W: 1, E: 2, D: 3, S1W: 4, S1E: 5, S2W: 6, S2E: 7, S3W: 8, S3E: 9, ULT: 10, DASH: 11, BDASH: 12,
};

// Vật thể trên sàn
export const K = {
  NONE: 0,
  NOTE: 1,    // nốt nhạc của Pythagoras
  SQ: 2,      // khối vuông của chiêu cuối
  SQC: 3,     // bộ đếm phần còn sót của ba khối vuông
  RING: 4,    // vòng quay của Euler
  OGH: 5,     // đường thẳng Euler
  COL: 6,     // cột đồng dư
  POLY: 7,    // đa giác
  TRI: 8,     // số tam giác
  PIG: 9,     // bồ câu
  DCAST: 10,  // hàm Dirichlet ném ra
  MINE: 11,
  BELL: 12,   // năm nhịp bốn chuồng
  VEC: 13,    // mũi tên phản đòn của Cauchy (chỉ để vẽ)
  GIFT: 14,   // quà từ ngăn kéo (bản đồ Berlin)
  METEOR: 15, // sao băng (bản đồ Göttingen)
  QUILL: 16,  // bút lông của Fermat: bay đi p - 1 ô rồi quay về
  RAY: 17,    // tia sáng của Fermat
  PAGE: 18,   // trang sách của chiêu cuối
  LEM: 19,    // lời ghi bên lề dán trên người đối thủ, chạy từ năm 1637 tới 1995
};

// Giai đoạn trận
export const PH = { INTRO: 0, FIGHT: 1, KO: 2, OVER: 3, MATCH: 4 };

// Loại sự kiện gửi cho phần hình và tiếng (không nằm trong trạng thái)
export const EV = {
  HIT: 1, BLOCK: 2, WHOOSH: 3, CAST: 4, SUPER: 5, LAUNCH: 6, LAND: 7, JUMP: 8, DASH: 9,
  PARRY: 10, SHIELD: 11, PHASE: 12, THROW: 13, TECH: 14, BURST: 15, KO: 16, ROUND: 17, FIGHT: 18,
  SPAWN: 19, BOOM: 20, MARK: 21, DIGIT: 22, CHAIN: 23, PRIME: 24, HEAL: 25, LINK: 26, ORB: 27,
  SPLIT: 28, FLICK: 29, BEAT: 30, GRABBED: 31, STAGE: 32, TIMEUP: 33, MATCH: 34, DOWN: 35, RESET: 36,
  THROWDMG: 37, CLAMP: 38, NOMUL: 39, SHIELDPOP: 40, BIGHIT: 41, COMBOEND: 42, ENERGY: 43, PREWARN: 44,
  STEP: 45, ARMOR: 46, NOPE: 47,
  FER: 48,   // Fermat. a = 0 lơ lửng, 1 bút quay đầu, 2 bắt lại bút, 3 ngắm tia, 4 dán lời ghi, 5 thêm một trang, 6 năm 1995, 7 thu nhỏ, 8 lớn lại, 9 rơi bút
};
