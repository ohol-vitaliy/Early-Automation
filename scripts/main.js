Events.on(ContentInitEvent, () => {
    const factory = Vars.content.block("early-automation-drone-factory");
    for (let i = 0; i < factory.capacities.length; i++) factory.capacities[i] = factory.itemCapacity;

    const alertRange = 30 * Vars.tilesize;
    const damageOf = type => type.collidesGround
        ? ((type.collidesTiles ? type.damage : 0) + type.splashDamage) * type.buildingDamageMultiplier : 0;
    const kineticNames = ["early-automation-kinetic-generator", "early-automation-kinetic-plate"];
    const TurretBuild = Turret.TurretBuild;
    const drawZone = (x, y) => Drawf.dashRect(Pal.remove, x - alertRange, y - alertRange, alertRange * 2, alertRange * 2);
    kineticNames.forEach(name => {
        const kinetic = Vars.content.block(name);
        kinetic.flags = EnumSet.of();
        const half = kinetic.size * Vars.tilesize / 2;
        const reach = half + Vars.tilesize;
        kinetic.buildType = () => {
            const shotsSeen = {};
            let calm = true;
            let sinceScan = 0;
            return extend(PowerGenerator.GeneratorBuild, kinetic, {
                handleDamage(amount) {
                    if (calm) this.productionEfficiency += amount;
                    return 0;
                },
                warmup() {
                    return Math.min(this.productionEfficiency / 50, 1);
                },
                collide(bullet) {
                    return calm;
                },
                checkSolid() {
                    return calm;
                },
                isDiscovered(viewer) {
                    return (calm || viewer == this.team) && this.super$isDiscovered(viewer);
                },
                drawSelect() {
                    this.super$drawSelect();
                    drawZone(this.x, this.y);
                },
                updateTile() {
                    this.super$updateTile();
                    const self = this;
                    // productionEfficiency holds the smoothed damage per second; powerProduction is power per point of damage / 60
                    self.productionEfficiency *= 1 - Time.delta / 60;
                    const wasCalm = calm;
                    calm = self.enabled && !Units.nearEnemy(self.team, self.x - alertRange, self.y - alertRange, alertRange * 2, alertRange * 2)
                        && !Units.anyEntities(self.tile);
                    if (calm != wasCalm) Vars.pathfinder.updateTile(self.tile);
                    if (calm) {
                        const bullets = Groups.bullet.intersect(self.x - reach, self.y - reach, reach * 2, reach * 2);
                        for (let i = 0; i < bullets.size; i++) {
                            const b = bullets.get(i);
                            if (b.team != self.team || b.type.speed <= 0 || b.aimTile == null || b.aimTile.build != self) continue;
                            const turret = b.owner instanceof TurretBuild;
                            const manual = !turret || b.owner.isControlled();
                            if (!manual && b.owner.target != null) continue;
                            if (manual) self.productionEfficiency += turret ? damageOf(b.type)
                                : b.type.collidesGround ? b.damage + b.type.splashDamage : 0;
                            b.type.hitEffect.at(b.x, b.y, b.rotation(), b.type.hitColor);
                            b.absorb();
                        }
                    }

                    // turrets are scanned every 10-30 ticks (spread by building id), and at once when calm changes
                    sinceScan += Time.delta;
                    if (calm == wasCalm && sinceScan < 10 + self.id % 21) return;
                    const elapsed = sinceScan;
                    sinceScan = 0;
                    const turrets = Vars.indexer.getFlagged(self.team, BlockFlag.turret);
                    for (let i = 0; i < turrets.size; i++) {
                        const t = turrets.get(i);
                        if (!(t instanceof TurretBuild) || !t.within(self, t.range())) continue;
                        const seen = shotsSeen[t.id];
                        delete shotsSeen[t.id];
                        const ammo = t.peekAmmo();
                        if (t.isControlled() || !t.hasAmmo() || ammo == null || damageOf(ammo) <= 0) continue;
                        const mine = t.logicControlled() && t.targetPos.within(self.x, self.y, half);
                        if (!calm || t.target != null) {
                            if (mine) t.logicControlTime = 0;
                            continue;
                        }
                        if (!mine && t.logicControlled()) continue;
                        t.control(LAccess.shoot, self.x / Vars.tilesize, self.y / Vars.tilesize, 1, 0);
                        if (!mine) continue;
                        shotsSeen[t.id] = t.totalShots;
                        if (ammo instanceof ContinuousBulletType) {
                            if (t instanceof LaserTurret.LaserTurretBuild || t instanceof ContinuousTurret.ContinuousTurretBuild) t.bullets.each(entry => {
                                const b = entry.bullet;
                                if (b.type instanceof ContinuousBulletType) self.productionEfficiency += b.damage / b.type.damageInterval * elapsed * b.type.buildingDamageMultiplier;
                            });
                        } else if (seen != null) {
                            self.productionEfficiency += (t.totalShots - seen) * damageOf(ammo);
                        }
                    }
                }
            });
        };
    });

    Events.run(Trigger.draw, () => {
        const block = Vars.control.input.block;
        if (block == null || kineticNames.indexOf(block.name) < 0) return;
        const m = Core.input.mouseWorld();
        const z = Draw.z();
        Draw.z(Layer.overlayUI);
        drawZone(Math.round((m.x - block.offset) / Vars.tilesize) * Vars.tilesize + block.offset,
            Math.round((m.y - block.offset) / Vars.tilesize) * Vars.tilesize + block.offset);
        Draw.z(z);
    });
});
