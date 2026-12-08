# f5-automation-platform

POC for an F5 LTM upgrade strategy, with the end goal of zero-touch upgrades.

This repository was created from
[GOC-Base-Repo-Template](https://github.com/Lipford-Dutch/GOC-Base-Repo-Template)
and holds the template baseline (docs, templates, CI and governance files) plus
the public [platform landing page](https://lipford-dutch.github.io/f5-automation-platform/)
and documentation site. Platform code has not landed here yet.

## Related F5 work in the org

| Repo | Role |
| --- | --- |
| [f5-staging-precheck](https://github.com/Lipford-Dutch/f5-staging-precheck) | Pre-upgrade and change-window readiness checks (SSH and iControl REST) |
| [f5-bigip-upgrade](https://github.com/Lipford-Dutch/f5-bigip-upgrade) | Zero-touch TMOS upgrade automation (Python library + Ansible) |
| [f5-upgrade-site](https://github.com/Lipford-Dutch/f5-upgrade-site) | Project landing page |
| [F5-Automation](https://github.com/Lipford-Dutch/F5-Automation) | Ramp-up resources and discovery notes |

## What is here today

| Path | Contents |
| --- | --- |
| `landing/` | Static landing page published at the GitHub Pages site root (`/`) |
| `docs/` | MkDocs Material docs published at `/docs/`: standards, CI/CD, security, operations, release governance |
| `templates/` | ADR, runbook, release checklist, repo kickoff, operational readiness and security exception templates |
| `.github/` | Issue and PR templates, Dependabot, CI and the unified Pages workflow |

## Next steps

1. Decide what lives here versus `f5-bigip-upgrade`, and record it as an ADR in `docs/decisions/`.
2. Replace this README's "What is here today" table as platform code lands.

## License

See [LICENSE](LICENSE).
