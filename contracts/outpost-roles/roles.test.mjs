import test from "node:test";
import assert from "node:assert";
import { apply } from "./roles.mjs";

function base() {
  return {
    owner: "ada",
    offer: null,
    members: {
      ada: { role: "owner", version: 3, joined_at: 100 },
      op: { role: "operator", version: 2, joined_at: 110 },
      mod: { role: "moderator", version: 5, joined_at: 120 },
      mel: { role: "member", version: 1, joined_at: 130 },
    },
    log: [],
  };
}

function owners(outpost) {
  return Object.entries(outpost.members)
    .filter(([, member]) => member.role === "owner")
    .map(([id]) => id);
}

// Rule 1: only the owner gives or takes away operator and moderator.
test("owner can grant and take away operator and moderator", () => {
  const granted = apply(base(), {
    actor: "ada",
    type: "set_role",
    target: "mel",
    role: "operator",
    reason: "runs the night shift",
    at: 200,
  });
  assert.strictEqual(granted.ok, true);
  assert.strictEqual(granted.outpost.members.mel.role, "operator");

  const moderated = apply(granted.outpost, {
    actor: "ada",
    type: "set_role",
    target: "mel",
    role: "moderator",
    reason: "better with reports",
    at: 201,
  });
  assert.strictEqual(moderated.ok, true);
  assert.strictEqual(moderated.outpost.members.mel.role, "moderator");

  const taken = apply(moderated.outpost, {
    actor: "ada",
    type: "set_role",
    target: "mel",
    role: "member",
    reason: "stepping back",
    at: 202,
  });
  assert.strictEqual(taken.ok, true);
  assert.strictEqual(taken.outpost.members.mel.role, "member");
});

test("operator, moderator and member cannot set roles", () => {
  for (const actor of ["op", "mod", "mel"]) {
    const result = apply(base(), {
      actor,
      type: "set_role",
      target: "mel",
      role: "operator",
      reason: "please",
      at: 200,
    });
    assert.deepStrictEqual(result, { ok: false, error: "DENIED" }, actor);
  }
});

// Rule 1: nobody changes their own role; set_role cannot make an owner.
test("nobody changes their own role, not even the owner", () => {
  for (const [actor, role] of [
    ["ada", "member"],
    ["op", "member"],
    ["mel", "operator"],
  ]) {
    const result = apply(base(), {
      actor,
      type: "set_role",
      target: actor,
      role,
      reason: "me first",
      at: 200,
    });
    assert.deepStrictEqual(result, { ok: false, error: "DENIED" }, actor);
  }
});

test("set_role cannot make an owner", () => {
  const result = apply(base(), {
    actor: "ada",
    type: "set_role",
    target: "mel",
    role: "owner",
    reason: "take over",
    at: 200,
  });
  assert.deepStrictEqual(result, { ok: false, error: "DENIED" });
});

// Rule 2: ownership moves only by offer plus acceptance, exactly one owner.
test("ownership moves only when the owner offers and that member accepts", () => {
  const offered = apply(base(), {
    actor: "ada",
    type: "offer_ownership",
    target: "mel",
    reason: "moving abroad",
    at: 200,
  });
  assert.strictEqual(offered.ok, true);
  assert.strictEqual(offered.outpost.offer, "mel");
  assert.strictEqual(offered.outpost.owner, "ada");
  assert.deepStrictEqual(owners(offered.outpost), ["ada"]);

  const accepted = apply(offered.outpost, {
    actor: "mel",
    type: "accept_ownership",
    at: 201,
  });
  assert.strictEqual(accepted.ok, true);
  assert.strictEqual(accepted.outpost.owner, "mel");
  assert.strictEqual(accepted.outpost.offer, null);
  assert.strictEqual(accepted.outpost.members.mel.role, "owner");
  assert.strictEqual(accepted.outpost.members.ada.role, "member");
  assert.deepStrictEqual(owners(accepted.outpost), ["mel"]);
});

test("accepting without an offer, or someone else's offer, is denied", () => {
  assert.deepStrictEqual(
    apply(base(), { actor: "mel", type: "accept_ownership", at: 200 }),
    { ok: false, error: "DENIED" },
  );

  const offered = apply(base(), {
    actor: "ada",
    type: "offer_ownership",
    target: "mel",
    reason: "moving abroad",
    at: 200,
  });
  assert.deepStrictEqual(
    apply(offered.outpost, { actor: "op", type: "accept_ownership", at: 201 }),
    { ok: false, error: "DENIED" },
  );
  // The offer is still standing for mel afterwards.
  assert.strictEqual(offered.outpost.offer, "mel");
});

test("only the owner can offer ownership, and not to themselves", () => {
  assert.deepStrictEqual(
    apply(base(), {
      actor: "op",
      type: "offer_ownership",
      target: "mel",
      reason: "yours",
      at: 200,
    }),
    { ok: false, error: "DENIED" },
  );
  assert.deepStrictEqual(
    apply(base(), {
      actor: "ada",
      type: "offer_ownership",
      target: "ada",
      reason: "mine",
      at: 200,
    }),
    { ok: false, error: "DENIED" },
  );
});

// Rule 3: who may edit settings, decide requests, hide and restore.
test("owner and operator may edit settings and decide requests", () => {
  for (const type of ["edit_settings", "decide_request"]) {
    for (const actor of ["ada", "op"]) {
      const result = apply(base(), {
        actor,
        type,
        target: "req-1",
        at: 200,
      });
      assert.strictEqual(result.ok, true, `${actor} ${type}`);
    }
    for (const actor of ["mod", "mel"]) {
      const result = apply(base(), {
        actor,
        type,
        target: "req-1",
        at: 200,
      });
      assert.deepStrictEqual(
        result,
        { ok: false, error: "DENIED" },
        `${actor} ${type}`,
      );
    }
  }
});

test("owner and moderator may hide and restore", () => {
  for (const type of ["hide", "restore"]) {
    for (const actor of ["ada", "mod"]) {
      const result = apply(base(), {
        actor,
        type,
        target: "post-1",
        reason: "spam",
        at: 200,
      });
      assert.strictEqual(result.ok, true, `${actor} ${type}`);
    }
    for (const actor of ["op", "mel"]) {
      const result = apply(base(), {
        actor,
        type,
        target: "post-1",
        reason: "spam",
        at: 200,
      });
      assert.deepStrictEqual(
        result,
        { ok: false, error: "DENIED" },
        `${actor} ${type}`,
      );
    }
  }
});

// Rule 4: expected_version mismatch is STALE; a matching one succeeds and
// the version moves, so the same expected_version is stale afterwards.
test("set_role with a wrong expected_version is STALE", () => {
  assert.deepStrictEqual(
    apply(base(), {
      actor: "ada",
      type: "set_role",
      target: "mel",
      role: "operator",
      reason: "shift",
      expected_version: 99,
      at: 200,
    }),
    { ok: false, error: "STALE" },
  );

  const ok = apply(base(), {
    actor: "ada",
    type: "set_role",
    target: "mel",
    role: "operator",
    reason: "shift",
    expected_version: 1,
    at: 200,
  });
  assert.strictEqual(ok.ok, true);
  assert.strictEqual(ok.outpost.members.mel.version, 2);

  assert.deepStrictEqual(
    apply(ok.outpost, {
      actor: "ada",
      type: "set_role",
      target: "mel",
      role: "member",
      reason: "again",
      expected_version: 1,
      at: 201,
    }),
    { ok: false, error: "STALE" },
  );
});

// Rule 4: set_role, offer_ownership, hide and restore need a reason.
test("acts that require a reason refuse a missing or blank one", () => {
  const acts = [
    { actor: "ada", type: "set_role", target: "mel", role: "operator" },
    { actor: "ada", type: "offer_ownership", target: "mel" },
    { actor: "mod", type: "hide", target: "post-1" },
    { actor: "mod", type: "restore", target: "post-1" },
  ];
  for (const act of acts) {
    assert.deepStrictEqual(
      apply(base(), { ...act, at: 200 }),
      { ok: false, error: "REASON" },
      act.type,
    );
    assert.deepStrictEqual(
      apply(base(), { ...act, reason: "   ", at: 200 }),
      { ok: false, error: "REASON" },
      `${act.type} blank`,
    );
  }
});

// Rule 5: every accepted act adds exactly one log line; a refused act
// adds nothing, and the input is never changed either way.
test("accepted acts log one line, refused acts log nothing", () => {
  const input = base();
  const snapshot = JSON.parse(JSON.stringify(input));

  const accepted = apply(input, {
    actor: "ada",
    type: "set_role",
    target: "mel",
    role: "moderator",
    reason: "good with reports",
    at: 200,
  });
  assert.strictEqual(accepted.ok, true);
  assert.deepStrictEqual(accepted.outpost.log, [
    {
      actor: "ada",
      target: "mel",
      from: "member",
      to: "moderator",
      at: 200,
      reason: "good with reports",
    },
  ]);
  assert.deepStrictEqual(input, snapshot);
  assert.notStrictEqual(accepted.outpost, input);
  assert.notStrictEqual(accepted.outpost.members, input.members);

  const refused = apply(input, {
    actor: "mel",
    type: "hide",
    target: "post-1",
    reason: "nope",
    at: 201,
  });
  assert.strictEqual(refused.ok, false);
  assert.deepStrictEqual(input, snapshot);
  assert.deepStrictEqual(input.log, []);
});

test("ownership and hide/restore log lines record from and to", () => {
  const offered = apply(base(), {
    actor: "ada",
    type: "offer_ownership",
    target: "op",
    reason: "retiring",
    at: 200,
  });
  assert.deepStrictEqual(offered.outpost.log[0], {
    actor: "ada",
    target: "op",
    from: "ada",
    to: "op",
    at: 200,
    reason: "retiring",
  });

  const accepted = apply(offered.outpost, {
    actor: "op",
    type: "accept_ownership",
    at: 201,
  });
  assert.deepStrictEqual(accepted.outpost.log[1], {
    actor: "op",
    target: "op",
    from: "ada",
    to: "op",
    at: 201,
    reason: null,
  });

  const hidden = apply(base(), {
    actor: "mod",
    type: "hide",
    target: "post-9",
    reason: "spam",
    at: 202,
  });
  assert.deepStrictEqual(hidden.outpost.log[0], {
    actor: "mod",
    target: "post-9",
    from: "visible",
    to: "hidden",
    at: 202,
    reason: "spam",
  });
});

// Unknown actors, targets, types and roles are UNKNOWN, not DENIED.
test("unknown actor, target, type and role are UNKNOWN", () => {
  const cases = [
    { actor: "ghost", type: "edit_settings", at: 200 },
    {
      actor: "ada",
      type: "set_role",
      target: "ghost",
      role: "operator",
      reason: "x",
      at: 200,
    },
    {
      actor: "ada",
      type: "offer_ownership",
      target: "ghost",
      reason: "x",
      at: 200,
    },
    { actor: "ada", type: "banish", target: "mel", at: 200 },
    {
      actor: "ada",
      type: "set_role",
      target: "mel",
      role: "emperor",
      reason: "x",
      at: 200,
    },
    { actor: "mod", type: "hide", reason: "spam", at: 200 },
  ];
  for (const act of cases) {
    assert.deepStrictEqual(
      apply(base(), act),
      { ok: false, error: "UNKNOWN" },
      JSON.stringify(act),
    );
  }
});
