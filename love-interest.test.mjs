import assert from "node:assert/strict";
import test from "node:test";
import { generateLoveInterest, loveInterestSources } from "./love-interest.mjs";

function roll(genderRoll, subsequentRoll = 0) {
  let first = true;
  return generateLoveInterest(() => {
    if (first) {
      first = false;
      return genderRoll;
    }
    return subsequentRoll;
  });
}

test("gender preserves source and weighting across the combined list", () => {
  const expected = [
    "female", "male", "male", "male",
    "male", "male", "male", "male",
    "female", "female", "male", "male",
    "male", "male", "agender", "male", "female", "male", "male", "male", "female", "male",
    "male", "male", "female",
    "female", "male",
  ];
  const expectedSources = [
    "gabriela", "gabriela", "gabriela", "gabriela",
    "arina", "arina", "arina", "arina",
    "sam", "sam", "sam", "sam",
    "almos", "daemeon", "amara", "astra", "aibing", "khufu", "jay", "aires", "ami", "ish",
    "aoxin", "lanfei", "zora", "nefertari",
    "dante",
  ];
  for (const [index, gender] of expected.entries()) {
    for (const fraction of [0.001, 0.999]) {
      assert.deepEqual(new Map(roll((index + fraction) / expected.length)).get("Gender"), [
        { text: gender, source: expectedSources[index] },
      ]);
    }
  }
});

test("each contributor has an equal source interval in unrestricted fields", () => {
  const count = Object.keys(loveInterestSources).length;
  for (const [index, source] of Object.keys(loveInterestSources).entries()) {
    for (const fraction of [0.001, 0.999]) {
      const rows = roll(0.5, (index + fraction) / count);
      for (const [label, value] of rows) {
        if (!["Gender", "Height", "Body type", "Songs"].includes(label)) {
          assert.ok(value.every((entry) => entry.source === source), label);
        }
      }
    }
  }
});

test("body and height pools match gender", () => {
  for (const genderRoll of [0, 0.5]) {
    for (let index = 0; index < 100; index++) {
      const rows = new Map(roll(genderRoll, index / 100));
      const gender = rows.get("Gender")[0].text;
      for (const [label, field] of [["Body type", "bodyTypes"], ["Height", "heights"]]) {
        const [{ source, text }] = rows.get(label);
        const data = loveInterestSources[source];
        assert.ok(data[field][gender].includes(text), `${label}: ${source} ${gender} ${text}`);
      }
    }
  }
});

test("Amara's agender roll uses female pools without changing displayed gender or source", () => {
  const femaleSources = ["gabriela", "arina", "sam", "amara", "aibing", "ami", "zora", "nefertari"];
  for (const [index, source] of femaleSources.entries()) {
    const rows = new Map(roll(14.5 / 27, (index + 0.5) / femaleSources.length));
    assert.deepEqual(rows.get("Gender"), [{ text: "agender", source: "amara" }]);
    for (const [label, field] of [["Body type", "bodyTypes"], ["Height", "heights"]]) {
      const [value] = rows.get(label);
      assert.equal(value.source, source);
      assert.ok(loveInterestSources[source][field].female.includes(value.text));
    }
  }
});

test("named characters only contribute their specified gender's body and height", () => {
  const characters = {
    almos: ["male", "tall and built", "6'3"],
    daemeon: ["male", "dorito", "6'0"],
    amara: ["female", "toned and noncurvy", "5'6"],
    astra: ["male", "itty bitty waist", "6'1"],
    aibing: ["female", ["no curves", "underdeveloped"], "4'11"],
    khufu: ["male", "greek god", "6'5"],
    jay: ["male", "monstrous", "5'11"],
    aires: ["male", "super built", "5'11"],
    ami: ["female", "thick thighs", "5'1"],
    ish: ["male", "toned and slim", "5'5"],
    aoxin: ["male", "fucking ripped arms", "5'9"],
    lanfei: ["male", "thin and toned", "5'10"],
    zora: ["female", "thin and toned", "5'1"],
    dante: ["male", "muscular balanced", "5'10"],
  };
  for (const genderRoll of [0, 0.5]) {
    const seen = new Set();
    for (let index = 0; index < 120; index++) {
      const rows = new Map(roll(genderRoll, index / 120));
      const gender = rows.get("Gender")[0].text;
      for (const [label, valueIndex] of [["Body type", 1], ["Height", 2]]) {
        const [{ source, text }] = rows.get(label);
        if (characters[source]) {
          assert.equal(gender, characters[source][0], `${label}: ${source}`);
          const expected = characters[source][valueIndex];
          assert.ok((Array.isArray(expected) ? expected : [expected]).includes(text), `${label}: ${source}`);
          seen.add(source);
        }
      }
    }
    assert.deepEqual(
      [...seen].sort(),
      Object.keys(characters).filter((source) => characters[source][0] === new Map(roll(genderRoll)).get("Gender")[0].text).sort(),
    );
  }
});

test("Jay and Zora are skipped for songs, preserving equal chances for other song sources", () => {
  const sources = Object.keys(loveInterestSources).filter((source) => !["jay", "zora"].includes(source));
  for (const [index, source] of sources.entries()) {
    const rows = new Map(roll(0.5, (index + 0.5) / sources.length));
    assert.equal(rows.get("Songs")[0].source, source);
  }
});

test("mixed personality and motif rolls retain provenance and distinct values", () => {
  let state = 1234;
  const random = () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 2 ** 32;
  };
  let mixed = false;
  for (let index = 0; index < 200; index++) {
    const rows = generateLoveInterest(random);
    assert.equal(rows.length, 17);
    for (const [label, value] of rows) {
      assert.ok(value.every(({ text, source }) => text && loveInterestSources[source]));
      if (label === "Personality" || label === "Motif") {
        assert.equal(value.length, 2);
        assert.notEqual(value[0].text, value[1].text);
        mixed ||= value[0].source !== value[1].source;
      }
    }
  }
  assert.ok(mixed);
});

test("partial character entries replace only fields they supply", () => {
  const sources = { ...loveInterestSources, extra: { name: ["extra name"] } };
  let first = true;
  const rows = new Map(generateLoveInterest(() => {
    if (first) {
      first = false;
      return 0.5;
    }
    return 0.999;
  }, sources));
  assert.deepEqual(rows.get("Name"), [{ text: "extra name", source: "extra" }]);
  assert.equal(rows.get("Height")[0].source, "dante");
});

test("incomplete pools fail explicitly instead of producing undefined results", () => {
  assert.throws(
    () => generateLoveInterest(() => 0, { incomplete: { genders: ["female"], name: ["one"] } }),
    /Not enough distinct love-interest options for Personality/,
  );
  assert.throws(
    () => generateLoveInterest(() => 0, { incomplete: { name: ["one"] } }),
    /At least one love-interest gender option is required/,
  );
});
