# GraphForge KG - Disaster Recovery & Cell Sentinel Runbook (`GL-09` / `GL-10`)

- **RTO Target**: `< 15 minutes` | **RPO Target**: `< 1 minute` (WAL / snapshot cadence).
- **Backup Command**: `podman exec graphforge_kg-app python -m graphforge_kg.cli.main doctor` + encrypted `restic` snapshot.
- **Rollback**: Re-point Traefik router to previous immutable image digest and verify `GET /health/readiness` (`< 200ms`).
- **On-Call Handover**: `Cell Sentinel` (`OP-SENTINEL-01`) escalation matrix active upon Stage 2 `public` cutover.
