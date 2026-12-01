# Landmark pairs between the Z-Anatomy male body and the HRA female (VH_F) body, and the thin-plate spline through
# them. Pure numpy, so it runs inside Blender and in Blender's bundled Python alone. Coordinates are domain axes:
# metres, y up, +z front, +x the body's left.
#
# Each landmark is measured the same way on both bodies (the centroid and axis extremes of a matching bone or organ, a
# point on a spine disc, a skin sample on the head, arms or feet), so the spline moves each male structure to where the
# female body has its counterpart. Landmarks sit on bones and organs rather than on the trunk's skin, because the
# female body carries more fat than the male one and the skeleton should not swell with it.
import re
import numpy as np

SMOOTHING = 1e-4  # lets the spline miss disagreeing landmarks slightly instead of bending bones between them
ORD = ["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth", "eleventh", "twelfth"]
DISC = "Intervertebral disc "


def around(p, axis, sign, slack=0.003):
    """Mean of the points within `slack` of the extreme of p along an axis."""
    v = p[:, axis] * sign
    return p[v >= v.max() - slack].mean(axis=0)


def extremes(p):
    return [p.mean(axis=0)] + [around(p, a, s) for a in range(3) for s in (-1, 1)]


def disc_points(p):
    return [p.mean(axis=0), around(p, 0, -1), around(p, 0, 1), around(p, 2, 1)]


def slab(p, axis, lo, hi):
    return p[(p[:, axis] >= lo) & (p[:, axis] <= hi)]


def side_of(p, side):
    return p[p[:, 0] * side > 0]


def long_bone(p, side):
    """The medial and lateral halves of the top, the distal end and the mid-shaft of a femur or tibia."""
    top, bottom = p[:, 1].max(), p[:, 1].min()
    length = top - bottom
    head = slab(p, 1, top - 0.12 * length, top)
    inward = head[:, 0] * side <= np.median(head[:, 0] * side)
    return [head[inward].mean(axis=0), head[~inward].mean(axis=0), slab(p, 1, bottom, bottom + 0.08 * length).mean(axis=0),
            slab(p, 1, bottom + 0.48 * length, bottom + 0.52 * length).mean(axis=0)]


def head_points(skin):
    top = skin[:, 1].max()
    out = [around(skin, 1, 1, 0.005)]
    for d in (0.04, 0.08, 0.12, 0.16, 0.20):
        s = slab(skin, 1, top - d - 0.004, top - d + 0.004)
        s = s[np.abs(s[:, 0]) < 0.12]
        out += [s.mean(axis=0)] + [around(s, a, sg) for a in (0, 2) for sg in (-1, 1)]
    for d in (0.24, 0.27):
        s = slab(skin, 1, top - d - 0.004, top - d + 0.004)
        out.append(s[np.abs(s[:, 0]) < 0.07].mean(axis=0))
    return out


def around_dir(p, d, slack=0.003):
    v = p @ d
    return p[v >= v.max() - slack].mean(axis=0)


def foot_points(skin, side):
    """Toe, heel, the sole, a ring around the ankle, and the inner, outer and upper edges of the foot at three points
    along it, in the foot's own heel-to-toe direction so a foot that points outwards still pairs toe with toe."""
    foot = side_of(slab(skin, 1, -1, 0.12), side)
    low = slab(foot, 1, -1, 0.05)
    c = low.mean(axis=0)
    _, _, vt = np.linalg.svd(low[:, [0, 2]] - c[[0, 2]], full_matrices=False)
    length = np.array([vt[0][0], 0.0, vt[0][1]]) * np.sign(vt[0][1])
    width = np.cross([0.0, 1.0, 0.0], length)
    toe, heel = around_dir(low, length), around_dir(low, -length)
    ankle = slab(foot, 1, 0.085, 0.095).mean(axis=0)
    out = [toe, heel, slab(foot, 1, -1, 0.01).mean(axis=0), ankle] + [ankle + 0.025 * d for d in (length, -length, width, -width)]
    span = (toe - heel) @ length
    along = (low - heel) @ length
    for t in (0.55, 0.7, 0.85):
        band = low[np.abs(along - t * span) < 0.006]
        out += [around_dir(band, width), around_dir(band, -width), around(band, 1, 1)]
    return out


def hand_points(hand, wrist, tip):
    """The hand's centroid, its tip, and points across its width and thickness. The length runs from wrist to
    fingertip; the palm normal is the hand's direction of least spread."""
    c = hand.mean(axis=0)
    length = (tip - wrist) / np.linalg.norm(tip - wrist)
    normal = np.linalg.svd(hand - c, full_matrices=False)[2][2]
    normal -= length * (normal @ length)
    normal /= np.linalg.norm(normal)
    normal *= np.sign(normal @ FRONT) or 1.0
    width = np.cross(normal, length)
    rel = hand - c
    out = [c, tip]
    for d in (width, normal):
        out += [c + d * np.percentile(rel @ d, 90), c + d * np.percentile(rel @ d, 10)]
    return out


FINGERS = ("first", "second", "third", "fourth", "fifth")


def male_fingers(za, l, wrist, hand_skin):
    """Per finger, thumb first: the skin tip, the bone tip and the joints back to the knuckle."""
    out = []
    for f in FINGERS:
        names = [f"Distal phalanx of {f} finger of hand", f"Middle phalanx of {f} finger of hand",
                 f"Proximal phalanx of {f} finger of hand", f"{f.capitalize()} metacarpal bone"]
        bones = [za[f"{n}.{l}"] for n in names if f"{n}.{l}" in za]
        ends = [around_dir(b, (b.mean(axis=0) - wrist) / np.linalg.norm(b.mean(axis=0) - wrist)) for b in bones]
        near = hand_skin[np.linalg.norm(hand_skin - ends[0], axis=1) < 0.012]
        skin_tip = near[np.argmax(np.linalg.norm(near - wrist, axis=1))]
        out.append(np.array([skin_tip] + ends))
    return out


def female_fingers(hand, wrist, male, width):
    """Finds the five fingertips as the hand-skin points farther from the wrist than everything within 1.5 cm, then
    walks each finger back towards the wrist for the matching male finger's length, centring on the finger as it
    goes. Fingers pair by their order across the hand."""
    dist = np.linalg.norm(hand - wrist, axis=1)
    tips = []
    for i in np.argsort(-dist):
        if all(np.linalg.norm(hand[i] - t) > 0.015 for t in tips):
            near = np.linalg.norm(hand - hand[i], axis=1) < 0.015
            if dist[i] >= dist[near].max():
                tips.append(hand[i])
        if len(tips) == 5:
            break
    order_m = np.argsort([(m[0] - wrist) @ width for m in male])
    order_f = np.argsort([(t - wrist) @ width for t in tips])
    out = [None] * 5
    for im, jf in zip(order_m, order_f):
        chain = male[im]
        seg = np.linalg.norm(np.diff(chain, axis=0), axis=1)
        q, direction = tips[jf], (wrist - tips[jf]) / np.linalg.norm(wrist - tips[jf])
        line = [q]
        for _ in range(int(np.ceil(seg.sum() / 0.005))):
            q = q + direction * 0.005
            rel = hand - q
            along = rel @ direction
            near = (np.abs(along) < 0.003) & (np.linalg.norm(rel - np.outer(along, direction), axis=1) < 0.011)
            if near.any():
                centre = hand[near].mean(axis=0)
                centre -= direction * ((centre - q) @ direction)
                direction = (centre - line[-1]) / np.linalg.norm(centre - line[-1]) * 0.3 + direction * 0.7
                direction /= np.linalg.norm(direction)
                q = centre
            line.append(q)
        line = np.array(line)
        fracs = np.concatenate([[0], np.cumsum(seg)]) / seg.sum()
        out[im] = [along_polyline(line, fr) for fr in fracs]
    return out


FRONT = np.array([0.0, 0.0, 1.0])
LIMB_DEGREES = range(0, 360, 45)
# Trunk rings by height, as a fraction of the way from the iliac crest to the T4/T5 disc. The front is left out so
# breasts and belly fat do not pull the ribs and organs forward; the costal margin still gets its sides.
TRUNK_RINGS = [(f, range(60, 301, 30)) for f in (-0.2, -0.05, 0.1, 0.2, 0.3, 0.4)] + [(0.5, range(90, 271, 30))]


def skin_ring(skin, centre, axis, degrees, half=0.015, beam=0.012):
    """Where rays from a point on a limb or trunk axis, across the axis, first meet the skin: the nearest skin points
    within `beam` of each ray. 0 degrees is the front, 90 the body's left when the axis points up."""
    ref = FRONT - axis * (axis @ FRONT)
    ref /= np.linalg.norm(ref)
    across = np.cross(axis, ref)
    rel = skin - centre
    rel = rel[np.abs(rel @ axis) < half]
    rel = rel - np.outer(rel @ axis, axis)
    out = []
    for deg in degrees:
        d = np.cos(np.radians(deg)) * ref + np.sin(np.radians(deg)) * across
        t = rel @ d
        hit = (t > 0) & (np.linalg.norm(rel - np.outer(t, d), axis=1) < beam)
        if not hit.any():
            raise RuntimeError(f"no skin around {centre} at {deg} degrees")
        out.append(centre + d * t[hit & (t < t[hit].min() + 0.005)].mean())
    return out


ARM_STATIONS = np.linspace(0.22, 0.94, 10)


def arm_points(centres, shoulder, tip):
    """The shoulder joint, the fingertip, and a small fixed ring around each centre-line sample. The rings turn the arm
    without fattening the bones inside it."""
    axis = (tip - shoulder) / np.linalg.norm(tip - shoulder)
    front = np.array([0.0, 0.0, 1.0]) - axis * axis[2]
    front /= np.linalg.norm(front)
    across = np.cross(axis, front)
    out = [shoulder, tip]
    for q in centres:
        out += [q] + [q + 0.03 * d for d in (front, -front, across, -across)]
    return out


def skin_centres(skin, shoulder, tip, fractions=None):
    """Centre-line samples of an arm that hangs free of the trunk: the centroid of the skin slice across the
    shoulder-fingertip axis at each station."""
    length = np.linalg.norm(tip - shoulder)
    axis = (tip - shoulder) / length
    out = []
    for t in ARM_STATIONS if fractions is None else fractions:
        q = shoulder + axis * t * length
        for _ in range(3):
            rel = skin - q
            along = rel @ axis
            near = (np.abs(along) < 0.005) & (np.linalg.norm(rel - np.outer(along, axis), axis=1) < 0.07)
            q = skin[near].mean(axis=0)
            q = q - axis * ((q - shoulder) @ axis - t * length)
        out.append(q)
    return out


def farthest_in_cone(skin, origin, direction, degrees):
    rel = skin - origin
    dist = np.linalg.norm(rel, axis=1)
    cos = (rel @ direction) / np.maximum(dist, 1e-9)
    cand = np.where(cos > np.cos(np.radians(degrees)))[0]
    return skin[cand[np.argmax(dist[cand])]]


def acromion(skin, joint):
    col = skin[np.linalg.norm(skin[:, [0, 2]] - joint[[0, 2]], axis=1) < 0.03]
    return around(col[col[:, 1] > joint[1]], 1, 1, 0.004)


def along_polyline(points, frac):
    seg = np.linalg.norm(np.diff(points, axis=0), axis=1)
    cum = np.concatenate([[0], np.cumsum(seg)]) / seg.sum()
    i = min(np.searchsorted(cum, frac, side="right") - 1, len(points) - 2)
    u = (frac - cum[i]) / (cum[i + 1] - cum[i])
    return points[i] * (1 - u) + points[i + 1] * u


def landmark_pairs(za, male_skin, hra, female_skin):
    """za: {Z-Anatomy name: points}; hra: {HRA node name: (file, points)}. Returns [(label, male, female)]."""

    def h(pattern, file=None):
        rx = re.compile(pattern)
        pts = [p for name, (f, p) in hra.items() if rx.search(name) and (file is None or f == file)]
        if not pts:
            raise RuntimeError(f"no HRA node matches {pattern}")
        return np.concatenate(pts)

    def z(pattern):
        rx = re.compile(pattern)
        return np.concatenate([p for name, p in za.items() if rx.search(name)])

    pairs = []

    def add(label, male, female):
        assert len(male) == len(female), label
        for i, (m, f) in enumerate(zip(male, female)):
            if not (np.all(np.isfinite(m)) and np.all(np.isfinite(f))):
                raise RuntimeError(f"landmark {label}.{i} is not finite: {m} {f}")
            pairs.append((f"{label}.{i}", np.asarray(m, float), np.asarray(f, float)))

    discs = {n[len(DISC):]: p for n, p in za.items() if n.startswith(DISC)}
    disc_f = lambda level: h(rf"^VH_F_intervertebral_disk_of_{level}$")
    add("disc.C2", disc_points(discs["C2-C3"]), disc_points(disc_f("axis")))
    for i in range(3, 8):
        add(f"disc.C{i}", disc_points(discs[f"C{i}-C{i + 1}" if i < 7 else "C7-T1"]), disc_points(disc_f(f"{ORD[i - 1]}_cervical_vertebra")))
    for i in range(1, 13):
        add(f"disc.T{i}", disc_points(discs[f"T{i}-T{i + 1}" if i < 12 else "T12-L1"]), disc_points(disc_f(f"{ORD[i - 1]}_thoracic_vertebra")))
    # VH_F has six lumbar vertebrae, so the male lumbar discs pair with the points the same fraction of the way down
    # the female lumbar spine.
    male_lumbar = [disc_points(discs[k]) for k in ("T12-L1", "L1-L2", "L2-L3", "L3-L4", "L4-L5", "L5-S1")]
    female_lumbar = [disc_points(disc_f("twelfth_thoracic_vertebra"))] + [disc_points(disc_f(f"{ORD[i]}_lumbar_vertebra")) for i in range(6)]
    for k in range(4):
        mp = np.array([d[k] for d in male_lumbar])
        fp = np.array([d[k] for d in female_lumbar])
        seg = np.linalg.norm(np.diff(mp, axis=0), axis=1)
        fracs = np.concatenate([[0], np.cumsum(seg)]) / seg.sum()
        for j in range(1, len(mp)):
            add(f"disc.L{j}.{k}", [mp[j]], [along_polyline(fp, fracs[j])])

    lung_f = np.concatenate([p for f, p in hra.values() if f == "3d-vh-f-lung.glb"])
    for side, s in ((1, "L"), (-1, "R")):
        l = s.lower()
        word = "left" if side > 0 else "right"
        add(f"hip.{s}", extremes(za[f"Hip bone.{l}"]), extremes(h(rf"^VH_F_(ilium|ischium|pubis)_compact_bone_{s}$")))
        add(f"femur.{s}", long_bone(za[f"Femur.{l}"], side), long_bone(h(rf"^VH_F_femur_{s}$"), side))
        add(f"tibia.{s}", long_bone(za[f"Tibia.{l}"], side), long_bone(h(rf"^VH_F_tibia_{s}$"), side))
        add(f"patella.{s}", [za[f"Patella.{l}"].mean(axis=0)], [h(rf"^VH_F_patella_{s}$").mean(axis=0)])
        add(f"lung.{s}", extremes(z(rf"^(Superior|Middle|Inferior) lobe of {word} lung$")), extremes(side_of(lung_f, side)))
        add(f"kidney.{s}", extremes(za[f"Kidney.{l}"]), extremes(h(rf"^VH_F_kidney_capsule_{s}$")))
        add(f"foot.{s}", foot_points(male_skin, side), foot_points(female_skin, side))
    add("sacrum", extremes(za["Sacrum"]), extremes(h(r"^VH_F_sacrum$")))
    add("sternum", extremes(za["Body of sternum"]), extremes(h(r"^VH_F_sternum$")))
    add("manubrium", extremes(za["Manubrium of sternum"]), extremes(h(r"^VH_F_manubrium$")))
    add("liver", extremes(za["Liver"]), extremes(h(r"", "3d-vh-f-liver.glb")))
    add("spleen", extremes(za["Spleen"]), extremes(h(r"", "3d-vh-f-spleen.glb")))
    add("heart", extremes(z(r"^(Left|Right) (atrium|ventricle)$")), extremes(h(r"", "3d-vh-f-heart.glb")))
    trachea_f = h(r"", "3d-vh-f-trachea.glb")
    add("trachea", [around(za["Trachea"], 1, 1), around(za["Trachea"], 1, -1)], [around(trachea_f, 1, 1), around(trachea_f, 1, -1)])
    add("head", head_points(male_skin), head_points(female_skin))

    # Skin around the thighs, legs and the sides and back of the trunk, so muscles, superficial nerves and the lower
    # ribs end up inside the female skin. Rays start on the bone axes (or the spine), which the landmarks above pin.
    # The male hands hang against the thighs, so the male rings use the male leg and trunk skin regions only.
    legs_m = z(r"^(.* region of (thigh|knee|leg)|Femoral triangle|Popliteal fossa|Gluteal fold|Hip region)\.[lr]$")
    trunk_m = z(r"^(Epigastric|Hypochondriac|Umbilical|Hypogastric|Lumbar|Sacral|Pectoral|Presternal|Mammary|Inframammary|"
                r"Scapular|Infrascapular|Interscapular|Vertebral|Hip|Gluteal) region\.[lr]$|"
                r"^(Lateral region of (abdomen|thorax)|Inguinal region|Triangle of auscultation|Umbilicus)\.[lr]$")
    for side, s in ((1, "L"), (-1, "R")):
        l = s.lower()
        for bone, bone_f, stations in (("Femur", "femur", (0.35, 0.5, 0.65, 0.8)), ("Tibia", "tibia", (0.2, 0.4, 0.6, 0.8))):
            ends = []
            for p in (za[f"{bone}.{l}"], h(rf"^VH_F_{bone_f}_{s}$")):
                head, _, end, _ = long_bone(p, side)
                ends.append((head, end))
            for t in stations:
                rings = []
                for (head, end), skin in zip(ends, (legs_m, female_skin)):
                    axis = (end - head) / np.linalg.norm(end - head)
                    rings.append(skin_ring(side_of(skin, side), head + (end - head) * t, axis, LIMB_DEGREES))
                add(f"{bone_f}.ring.{s}.{t}", *rings)
    spine = lambda discs: np.array(sorted(discs, key=lambda p: p[1]))
    spine_m = spine([p.mean(axis=0) for n, p in za.items() if n.startswith(DISC)])
    spine_f = spine([p.mean(axis=0) for n, (f, p) in hra.items() if re.match(r"^VH_F_intervertebral_disk_of_", n)])
    crest_m = max(za["Hip bone.l"][:, 1].max(), za["Hip bone.r"][:, 1].max())
    crest_f = h(r"^VH_F_ilium_compact_bone_[LR]$")[:, 1].max()
    t4_m, t4_f = discs["T4-T5"].mean(axis=0)[1], disc_f("fourth_thoracic_vertebra").mean(axis=0)[1]
    for f, degrees in TRUNK_RINGS:
        rings = []
        for sp, crest, t4, skin in ((spine_m, crest_m, t4_m, np.concatenate([trunk_m, legs_m])), (spine_f, crest_f, t4_f, female_skin)):
            y = crest + f * (t4 - crest)
            centre = np.array([np.interp(y, sp[:, 1], sp[:, 0]), y, np.interp(y, sp[:, 1], sp[:, 2]) + 0.07])
            rings.append(skin_ring(skin, centre, np.array([0.0, 1.0, 0.0]), degrees))
        add(f"trunk.ring.{f}", *rings)

    # The female arms hang at about 45 degrees, the male ones at about 15. Place the female shoulder joint by moving
    # the male one with the spline so far, lift it to the female shoulder skin, then sample both arms from the
    # shoulder joint to the fingertip.
    trunk = solve(pairs)
    for side, s in ((1, "L"), (-1, "R")):
        l = s.lower()
        humerus = za[f"Humerus.{l}"]
        top = slab(humerus, 1, humerus[:, 1].max() - 0.05, humerus[:, 1].max())
        joint_m = top[top[:, 0] * side <= np.median(top[:, 0] * side)].mean(axis=0)
        joint_f = acromion(female_skin, warp(trunk, joint_m[None])[0]) + (joint_m - acromion(male_skin, joint_m))
        humerus_end = slab(humerus, 1, humerus[:, 1].min(), humerus[:, 1].min() + 0.02).mean(axis=0)
        forearm = np.concatenate([za[f"Radius.{l}"], za[f"Ulna.{l}"]])
        wrist_m = slab(forearm, 1, forearm[:, 1].min(), forearm[:, 1].min() + 0.02).mean(axis=0)
        hand = male_skin[np.linalg.norm(male_skin - wrist_m, axis=1) < 0.25]
        tip_m = farthest_in_cone(hand, wrist_m, (wrist_m - humerus_end) / np.linalg.norm(wrist_m - humerus_end), 30)
        tip_f = farthest_in_cone(side_of(female_skin, side), joint_f, np.array([side, -1.0, 0.0]) / np.sqrt(2), 25)
        # The male hand hangs against the thigh, where skin slices would mix arm and thigh, so the male centre line
        # follows the bones instead: shoulder joint, elbow, wrist, fingertip.
        chain = np.array([joint_m, humerus_end, wrist_m, tip_m])
        centres_m = [along_polyline(chain, t) for t in ARM_STATIONS]
        add(f"arm.{s}", arm_points(centres_m, joint_m, tip_m), arm_points(skin_centres(female_skin, joint_f, tip_f), joint_f, tip_f))

        # Skin rings on the upper arm and forearm, and the hand's own axes. The female elbow and wrist are taken at
        # the male fractions of the shoulder-to-fingertip length.
        seg = np.linalg.norm(np.diff(chain, axis=0), axis=1)
        cum = np.concatenate([[0], np.cumsum(seg)]) / seg.sum()
        arm_skin_m = z(rf"^(.* region of (arm|elbow|forearm|wrist)|.* bicipital groove|Cubital fossa|.* border of forearm|"
                       rf"Radial foveola|Deltoid region)\.{l}$")
        axis_f = (tip_f - joint_f) / np.linalg.norm(tip_f - joint_f)
        for k, stations in ((0, (0.55, 0.8)), (1, (0.3, 0.55, 0.8))):
            fracs = [cum[k] + t * (cum[k + 1] - cum[k]) for t in stations]
            axis_m = (chain[k + 1] - chain[k]) / seg[k]
            for frac, c_f in zip(fracs, skin_centres(female_skin, joint_f, tip_f, fracs)):
                add(f"arm.ring.{s}.{frac:.3f}", skin_ring(arm_skin_m, along_polyline(chain, frac), axis_m, LIMB_DEGREES),
                    skin_ring(side_of(female_skin, side), c_f, axis_f, LIMB_DEGREES))
        wrist_f = joint_f + axis_f * cum[2] * np.linalg.norm(tip_f - joint_f)
        hand_m = z(rf"^(Palm|Dorsum of hand|.* digits of hand|Nail plate|Perionyx)\.{l}$")
        rel = female_skin - wrist_f
        along = rel @ axis_f
        hand_f = female_skin[(along > 0) & (np.linalg.norm(rel - np.outer(along, axis_f), axis=1) < 0.09)]
        add(f"hand.{s}", hand_points(hand_m, wrist_m, tip_m), hand_points(hand_f, wrist_f, tip_f))
        fingers_m = male_fingers(za, l, wrist_m, hand_m)
        normal = np.linalg.svd(hand_f - hand_f.mean(axis=0), full_matrices=False)[2][2]
        width_f = np.cross(normal * (np.sign(normal @ FRONT) or 1.0), axis_f)
        normal = np.linalg.svd(hand_m - hand_m.mean(axis=0), full_matrices=False)[2][2]
        width_m = np.cross(normal * (np.sign(normal @ FRONT) or 1.0), (tip_m - wrist_m) / np.linalg.norm(tip_m - wrist_m))
        fingers_f = female_fingers(hand_f, wrist_f, fingers_m, width_f)
        for i, (m, f) in enumerate(zip(fingers_m, fingers_f)):
            add(f"finger.{s}.{FINGERS[i]}", list(m), f)
    return pairs


def solve(pairs, smoothing=SMOOTHING):
    """Thin-plate spline with the 3D biharmonic kernel |r|: f(p) = sum w_i |p - c_i| + [1, p] A."""
    c = np.array([m for _, m, _ in pairs])
    d = np.array([f for _, _, f in pairs])
    n = len(c)
    a = np.zeros((n + 4, n + 4))
    a[:n, :n] = np.linalg.norm(c[:, None] - c[None], axis=2) + smoothing * np.eye(n)
    a[:n, n:] = np.hstack([np.ones((n, 1)), c])
    a[n:, :n] = a[:n, n:].T
    sol = np.linalg.solve(a, np.vstack([d, np.zeros((4, 3))]))
    return {"centres": c, "weights": sol[:n], "affine": sol[n:]}


def warp(spline, pts, chunk=20000):
    out = np.empty_like(pts, dtype=float)
    for i in range(0, len(pts), chunk):
        q = pts[i:i + chunk]
        k = np.linalg.norm(q[:, None] - spline["centres"][None], axis=2)
        out[i:i + chunk] = k @ spline["weights"] + np.hstack([np.ones((len(q), 1)), q]) @ spline["affine"]
    return out
