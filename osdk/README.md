<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kakekomi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kakekomi-v1`
- **Display Name**: Kakekomi Higaisha Houkoku Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kakekomiHigaishaHoukokuToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kakekomiHigaishaHoukokuToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `HigaishaHoukoku` (PK: `houkokuId`) — A record of a traveler's overseas crime victim report, linking jurisdiction, crime type, and insurance claim status.
- `HanZaiTypePlaybook` (PK: `playbookId`) — Initial-response procedure for a specific crime type, independent of jurisdiction.
- `RyoujiTetsuzuki` (PK: `tetsuzukiId`) — A Japanese consular procedure available to travelers abroad (passport loss, travel document for return, etc.).
- `HokenSeikyuuYoken` (PK: `yokenId`) — A documentation requirement for overseas travel insurance claims that must be collected at the incident site.
- `KabariJoukyou` (PK: `coverageId`) — Explicit record of coverage status for a jurisdiction or data dimension, distinguishing 'not applicable' from 'not yet collected'.
- `HoukokuKaiiki` (PK: `kaiikiId`) — Acknowledgment record for a filed victim report, tracking verification and follow-up status.
