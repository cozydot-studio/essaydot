// Fingerprints of the default feedback and suggestions that v9.6.0 to v9.6.3 shipped with the samples.
// A saved copy that matches is not the user's own text, so it can move to the current version.
// Comments are also listed with the sample name written as {name}, for samples the user renamed.
export function textHash(text) {
  let a = 0xdeadbeef;
  let b = 0x41c6ce57;
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    a = Math.imul(a ^ c, 2654435761);
    b = Math.imul(b ^ c, 1597334677);
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
}

export const RETIRED_COMMENTS = new Set([
  '10fbn48zgoj', '10tia9iz3vx', '1158ajtz65q', '144lpli59eh', '15aoc9g887v', '15ncz8ibrtz', '16a9scb4k9m',
  '183y58d3bnk', '18as8ncdg7a', '18xlil5r2zb', '18xzy4lczch', '19nj8296hk2', '1a77ceipfgv', '1a8hr5p89mk',
  '1axvdhfl9e0', '1cpr9e813cr', '1dffek7559u', '1e11hms94su', '1epbwtkil4x', '1f3bb0887pg', '1hus0yqlyx2',
  '1ib3ppanwyx', '1id7kgbvzm1', '1ig3x1bf2of', '1ivtuj99uwr', '1jlosizxrb8', '1kna3ynl4jf', '1kx4f4p6eql',
  '1likit4qyj0', '1msayuoz74k', '1nhaiyibmmn', '1oby9wk6uo6', '1oljy0c0m0l', '1ov6brsyii6', '1p0v7fjzegt',
  '1pdflin2pui', '1pe3oefvyhn', '1ri8sks0hag', '1rq9v1tez63', '1shztu4eebi', '1tyft17lg3u', '1v7cc3bl96l',
  '1vbb2bzpbs7', '1vrziog7k68', '1wns2ot14yk', '1x3gylhgnq2', '1ywf17dhv1g', '1z57jp4xdu9', '1zxzdjmqkg7',
  '1zy05nw9z2k', '20ds5xznvwc', '20e10bf7z69', '20ldmep0y18', '20r0i08apn5', '20vspo92n8j', '21092w4omvv',
  '2166plj861e', '229aynvviyp', '229we8rzs76', '22jcio3hdop', '230muncqrto', '23wsv0n8dmz', '24w7sdfhroa',
  '25kq1yow61m', '264k41h00r', '266v53pkod3', '27etuazh0z', '28jw3n5x070', '2919tkaydg8', '299435smj6f',
  '29vo9e1xmf4', '2a1it4bcovz', '2ah68gvckaf', '2bv2bob0mjx', '2bx45ycrh15', '2ca8nu8sso5', '2ciz018zhup',
  '2eu5jih9aag', '2glqjqxg4un', '2id0iw0fs7', '32lm3zvsae', '33o1zfztt4', '39g4mccjhy', '3vf4vq6c05',
  '409r8mkiok', '44pgcmskyd', '4fak493tgo', '61e29ud3ec', '7fgyhhzfqa', '7g33je7hz', '7tcum765h3',
  '8ujw7x97sj', '90x5ptc38c', '936e78f0nb', '99v49poupj', 'ba95mt5hcb', 'bduu80m6mi', 'bfw26y4qki',
  'bgwwfmjf69', 'btev7282zg', 'cxkntfkse1', 'ebmfyv47in', 'f6g1w3x3ni', 'gdkg3d9qae', 'gn48tx6pk4',
  'goovcssnau', 'gt741uwnn1', 'h4v4dremms', 'i8vj7tuevp', 'ivdukjz1nu', 'j9w1rawbzo', 'jlnkd8shwq',
  'k8ajgcfo6z', 'kbqnvq06db', 'kpg1k39qf8', 'l4fkzwd7i4', 'lul2v1e36u', 'mjzkugcnmh', 'pjyxwrotqg',
  'qevo5a1dd', 'tiaa9058kt', 'tmty9qlb1z', 'uiyx0b6av5', 'uol5wv1g3q', 'v6q1nnkavh', 'viqg3l369u',
  'w6jswyrk6w', 'wlk2glvlv1', 'xlr89soutd', 'y2gt9fdub8', 'ykkxy79itm', 'yxftq1leye'
]);

export const RETIRED_UPGRADES = new Set([
  '11h9q011fay', '11skbrnqhv9', '137z1rmm7te', '13wa7f45i85', '1hftqz4ifzp', '1itaq1ln5ak', '1j9p0vikl5v',
  '1mwvy6s3trx', '1nvhbco586d', '1tbmk1xznva', '28k8zzqs4bz', '29iy42t3zv', '5j0djq08a9', 'aoayap8tq',
  'e0graakue8', 'i2gtzgditu', 'jt27vi34f4', 'meoeh7c34l', 'n4vlgroye5', 'o2nce4lar4', 'w10tllgrmm'
]);
