// Outpost permission rules as one small, pure module.
//
// apply(outpost, act) never changes its input. It returns either
// { ok: true, outpost } with a new outpost object, or
// { ok: false, error } where error is DENIED, STALE, REASON or UNKNOWN.
//
// Log lines are { actor, target, from, to, at, reason }:
// - set_role:          target is the member, from/to are the old/new roles.
// - offer_ownership:   target is the offered member, from is the current
//                      owner id, to is the offered member id.
// - accept_ownership:  target is the new owner, from is the previous owner
//                      id, to is the new owner id.
// - hide / restore:    target is the content id, from/to are
//                      "visible"/"hidden" or "hidden"/"visible".
// - edit_settings / decide_request: target is the act's target (or null),
//                      from/to are null; the act itself is what is logged.
//
// A member's version increases by one whenever their role changes, so an
// expected_version taken before a change no longer matches afterwards.

const ROLES = new Set(["owner", "operator", "moderator", "member"]);
const SETTABLE_ROLES = new Set(["operator", "moderator", "member"]);
const TYPES = new Set([
  "set_role",
  "offer_ownership",
  "accept_ownership",
  "edit_settings",
  "decide_request",
  "hide",
  "restore",
]);
const REASON_REQUIRED = new Set([
  "set_role",
  "offer_ownership",
  "hide",
  "restore",
]);
const TARGET_REQUIRED = new Set([
  "set_role",
  "offer_ownership",
  "decide_request",
  "hide",
  "restore",
]);

function fail(error) {
  return { ok: false, error };
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function hasReason(act) {
  return typeof act.reason === "string" && act.reason.trim().length > 0;
}

export function apply(outpost, act) {
  if (
    !outpost ||
    typeof outpost !== "object" ||
    !outpost.members ||
    typeof outpost.members !== "object" ||
    !Array.isArray(outpost.log) ||
    typeof outpost.owner !== "string"
  ) {
    return fail("UNKNOWN");
  }
  if (!act || typeof act !== "object" || !TYPES.has(act.type)) {
    return fail("UNKNOWN");
  }
  if (typeof act.actor !== "string" || act.at === undefined || act.at === null) {
    return fail("UNKNOWN");
  }

  const actor = outpost.members[act.actor];
  if (!actor || !ROLES.has(actor.role)) {
    return fail("UNKNOWN");
  }
  if (TARGET_REQUIRED.has(act.type)) {
    if (typeof act.target !== "string" || act.target.length === 0) {
      return fail("UNKNOWN");
    }
  }
  // For member-targeting acts the target must be a known member.
  let targetMember = null;
  if (act.type === "set_role" || act.type === "offer_ownership") {
    targetMember = outpost.members[act.target];
    if (!targetMember || !ROLES.has(targetMember.role)) {
      return fail("UNKNOWN");
    }
  }
  if (act.type === "set_role" && !ROLES.has(act.role)) {
    return fail("UNKNOWN");
  }

  const isOwner = act.actor === outpost.owner && actor.role === "owner";

  // Permission rules (brief rules 1-3) are checked before the
  // expected_version / reason rules (brief rule 4).
  switch (act.type) {
    case "set_role":
      if (!isOwner) return fail("DENIED");
      if (act.actor === act.target) return fail("DENIED");
      if (targetMember.role === "owner") return fail("DENIED");
      if (!SETTABLE_ROLES.has(act.role)) return fail("DENIED");
      break;
    case "offer_ownership":
      if (!isOwner) return fail("DENIED");
      if (act.actor === act.target) return fail("DENIED");
      if (targetMember.role === "owner") return fail("DENIED");
      break;
    case "accept_ownership":
      if (outpost.offer !== act.actor) return fail("DENIED");
      if (act.actor === outpost.owner) return fail("DENIED");
      if (!outpost.members[outpost.owner]) return fail("UNKNOWN");
      break;
    case "edit_settings":
    case "decide_request":
      if (actor.role !== "owner" && actor.role !== "operator") {
        return fail("DENIED");
      }
      break;
    case "hide":
    case "restore":
      if (actor.role !== "owner" && actor.role !== "moderator") {
        return fail("DENIED");
      }
      break;
  }

  if (
    act.type === "set_role" &&
    act.expected_version !== undefined &&
    act.expected_version !== targetMember.version
  ) {
    return fail("STALE");
  }
  if (REASON_REQUIRED.has(act.type) && !hasReason(act)) {
    return fail("REASON");
  }

  const next = clone(outpost);
  const reason = hasReason(act) ? act.reason : null;
  let logLine;

  switch (act.type) {
    case "set_role": {
      const member = next.members[act.target];
      const from = member.role;
      member.role = act.role;
      member.version += 1;
      logLine = {
        actor: act.actor,
        target: act.target,
        from,
        to: act.role,
        at: act.at,
        reason,
      };
      break;
    }
    case "offer_ownership": {
      next.offer = act.target;
      logLine = {
        actor: act.actor,
        target: act.target,
        from: outpost.owner,
        to: act.target,
        at: act.at,
        reason,
      };
      break;
    }
    case "accept_ownership": {
      const previousOwner = outpost.owner;
      next.members[previousOwner].role = "member";
      next.members[previousOwner].version += 1;
      next.members[act.actor].role = "owner";
      next.members[act.actor].version += 1;
      next.owner = act.actor;
      next.offer = null;
      logLine = {
        actor: act.actor,
        target: act.actor,
        from: previousOwner,
        to: act.actor,
        at: act.at,
        reason,
      };
      break;
    }
    case "hide":
    case "restore": {
      logLine = {
        actor: act.actor,
        target: act.target,
        from: act.type === "hide" ? "visible" : "hidden",
        to: act.type === "hide" ? "hidden" : "visible",
        at: act.at,
        reason,
      };
      break;
    }
    default: {
      // edit_settings, decide_request
      logLine = {
        actor: act.actor,
        target: typeof act.target === "string" ? act.target : null,
        from: null,
        to: null,
        at: act.at,
        reason,
      };
      break;
    }
  }

  next.log.push(logLine);
  return { ok: true, outpost: next };
}
