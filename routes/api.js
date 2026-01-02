const router = require("express").Router();
const { Vendor, Volunteer, Node, Parking } = require("../models");

const ADMIN_KEY = process.env.ADMIN_KEY;

const adminOnly = (req, res, next) => {
  if (req.headers["x-admin-key"] !== ADMIN_KEY) {
    return res.status(403).json({ error: "Admin only" });
  }
  next();
};

/* Vendors */
router.post("/vendors", async (req, res) => {
  const vendor = await Vendor.create({ ...req.body, NodeId: req.body.nodeId });
  res.json(vendor);
});
router.get("/vendors", async (_, res) =>
  res.json(await Vendor.findAll())
);

/* Volunteers */
router.post("/volunteers", async (req, res) => {
  const vol = await Volunteer.create({ ...req.body, NodeId: req.body.nodeId });
  res.json(vol);
});
router.get("/volunteers", async (_, res) =>
  res.json(await Volunteer.findAll())
);

/* Parking */
router.post("/parking", async (req, res) => {
  res.json(await Parking.create(req.body));
});
router.post("/parking/enter/:id", async (req, res) => {
  const p = await Parking.findOne({ where: { NodeId: req.params.id } });
  if (p.currentCount < p.capacity) p.currentCount++;
  await p.save();
  res.json({ ok: true });
});
router.post("/parking/exit/:id", async (req, res) => {
  const p = await Parking.findOne({ where: { NodeId: req.params.id } });
  p.currentCount = Math.max(0, p.currentCount - 1);
  await p.save();
  res.json({ ok: true });
});

/* ADMIN */
router.get("/admin/parking", adminOnly, async (_, res) => {
  res.json(await Parking.findAll({ include: Node }));
});

module.exports = router;
