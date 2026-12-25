# Changelog

## [0.11.1](https://github.com/Miragon/bpmn-cli/compare/v0.11.0...v0.11.1) (2026-12-25)


### Bug Fixes

* **deps:** bump vite override to 6.4.6 (GHSA-p4f5-76q4-ffq7) ([#236](https://github.com/Miragon/bpmn-cli/issues/236)) ([96cfda9](https://github.com/Miragon/bpmn-cli/commit/96cfda990213c027969951bfbb27bfde6944322b))

## [0.11.0](https://github.com/Miragon/bpmn-cli/compare/v0.10.0...v0.11.0) (2026-12-17)


### Features

* join or fork several flows through one new gateway ([#187](https://github.com/Miragon/bpmn-cli/issues/187)) ([e38ae06](https://github.com/Miragon/bpmn-cli/commit/e38ae065a09d22e22e0e3bd7d529fbc72cbeb005)), refs [#183](https://github.com/Miragon/bpmn-cli/issues/183)
* ship the agent skill in the npm package ([#229](https://github.com/Miragon/bpmn-cli/issues/229)) ([05add7c](https://github.com/Miragon/bpmn-cli/commit/05add7c4a96f66f022f614ce6ad3dac88c89ef8b)), refs [#219](https://github.com/Miragon/bpmn-cli/issues/219)
* warn about a gateway that joins and forks at once ([#186](https://github.com/Miragon/bpmn-cli/issues/186)) ([18b8179](https://github.com/Miragon/bpmn-cli/commit/18b81790dff915cd5c5dcab32b5ebff11fdb02c6)), refs [#182](https://github.com/Miragon/bpmn-cli/issues/182)


### Bug Fixes

* **cli:** hint at name="A=B" when a name containing = is read as a key ([#199](https://github.com/Miragon/bpmn-cli/issues/199)) ([825b975](https://github.com/Miragon/bpmn-cli/commit/825b9759b77f35c6ff24fdab7bdb919b72620b8d))
* **cli:** write through a symlink and keep the file mode ([#197](https://github.com/Miragon/bpmn-cli/issues/197)) ([e4b49e3](https://github.com/Miragon/bpmn-cli/commit/e4b49e310686912e4f33e0b8b2d5aa7871eec180))
* **deps:** bump the npm-minor-patch group with 2 updates ([#216](https://github.com/Miragon/bpmn-cli/issues/216)) ([62eef56](https://github.com/Miragon/bpmn-cli/commit/62eef562ad88cc570e53d1defe14eab5109d275e))
* **deps:** bump the npm-minor-patch group with 3 updates ([#169](https://github.com/Miragon/bpmn-cli/issues/169)) ([36d31a7](https://github.com/Miragon/bpmn-cli/commit/36d31a7da886d6cf75a7454af53d0c4720f07d46))
* **deps:** bump the npm-minor-patch group with 4 updates ([#171](https://github.com/Miragon/bpmn-cli/issues/171)) ([b4840f1](https://github.com/Miragon/bpmn-cli/commit/b4840f161dc5d49f9464b21097973c1584505319))
* **deps:** bump the npm-minor-patch group with 5 updates ([#174](https://github.com/Miragon/bpmn-cli/issues/174)) ([ea4ce61](https://github.com/Miragon/bpmn-cli/commit/ea4ce61354c1d582cf92007af47b0313e84a6892))
* **deps:** bump the npm-minor-patch group with 5 updates ([#214](https://github.com/Miragon/bpmn-cli/issues/214)) ([cc44321](https://github.com/Miragon/bpmn-cli/commit/cc44321a7b6d39d7090fbc2670b099fc806ea0f0))
* **deps:** bump the npm-minor-patch group with 6 updates ([#177](https://github.com/Miragon/bpmn-cli/issues/177)) ([0c6fb00](https://github.com/Miragon/bpmn-cli/commit/0c6fb007253aa790e423a096421aac5670bf2bd6))
* **deps:** bump the npm-minor-patch group with 7 updates ([#226](https://github.com/Miragon/bpmn-cli/issues/226)) ([ab878f4](https://github.com/Miragon/bpmn-cli/commit/ab878f449763d31f7581a75028b68014e2a7922d))
* **deps:** drop minimatch override now that api-extractor 7.61.0 ships minimatch 11 ([#220](https://github.com/Miragon/bpmn-cli/issues/220)) ([7ae2065](https://github.com/Miragon/bpmn-cli/commit/7ae2065bfe01f64ba4229192699b28d29af04592))
* **deps:** override minimatch under api-extractor to patched 11.0.9 ([#212](https://github.com/Miragon/bpmn-cli/issues/212)) ([14b6017](https://github.com/Miragon/bpmn-cli/commit/14b601716a8a78126c91b20d9331cf1457057434))
* **edit:** follow calledElement only when a process is renamed ([#195](https://github.com/Miragon/bpmn-cli/issues/195)) ([39bc8bd](https://github.com/Miragon/bpmn-cli/commit/39bc8bda7e1ce48bdaa9f35b9e398319e2ee8591))
* **edit:** move a boundary event into the lane of its new host ([#201](https://github.com/Miragon/bpmn-cli/issues/201)) ([2db1b50](https://github.com/Miragon/bpmn-cli/commit/2db1b500a4056cb9fb2be212781b32a842da8d2f))
* **edit:** read a FEEL duration, FEEL cycle or cron timer as such, not as a date ([#203](https://github.com/Miragon/bpmn-cli/issues/203)) ([cdef9f1](https://github.com/Miragon/bpmn-cli/commit/cdef9f101e0001363eaeff4cc92798f8724d3b18))
* **edit:** refuse a code change on an error that other events share ([#202](https://github.com/Miragon/bpmn-cli/issues/202)) ([163669a](https://github.com/Miragon/bpmn-cli/commit/163669ab5084679593e682003c6b4a46401de041))
* **edit:** retype warns only about properties that were set ([#200](https://github.com/Miragon/bpmn-cli/issues/200)) ([b2c170d](https://github.com/Miragon/bpmn-cli/commit/b2c170d4c4089423b57d670ac72a66ac4ecb2e6b))
* **edit:** treat keys named like Object.prototype members as unknown ([#198](https://github.com/Miragon/bpmn-cli/issues/198)) ([585216d](https://github.com/Miragon/bpmn-cli/commit/585216de73ab6a8d28a493083b15c316332f12b9))
* **layout:** compact does not shrink a sub-process further on every run ([#210](https://github.com/Miragon/bpmn-cli/issues/210)) ([2bca10d](https://github.com/Miragon/bpmn-cli/commit/2bca10d0461414babaecb4d6dc44824e112b03ca))
* **layout:** dock a data line beside a flow's end, not on it ([#193](https://github.com/Miragon/bpmn-cli/issues/193)) ([9f5d948](https://github.com/Miragon/bpmn-cli/commit/9f5d948448f8ba6467a2e25399119124d7da7aec)), refs [#181](https://github.com/Miragon/bpmn-cli/issues/181)
* **layout:** draw a flow from a boundary event to its host and a self-loop inside a sub-process correctly ([#208](https://github.com/Miragon/bpmn-cli/issues/208)) ([2a7c8ec](https://github.com/Miragon/bpmn-cli/commit/2a7c8ec4941a50ac65a4cf132be2e016bb6d9b9e))
* **layout:** end an association on the circle or diamond when only part of the diagram is redrawn ([#224](https://github.com/Miragon/bpmn-cli/issues/224)) ([8549b84](https://github.com/Miragon/bpmn-cli/commit/8549b842832f851fa3a6d5d2b5fd488b660b7e38))
* **layout:** end lines on events and gateways, not beside them ([#180](https://github.com/Miragon/bpmn-cli/issues/180)) ([3b8c2c2](https://github.com/Miragon/bpmn-cli/commit/3b8c2c2bdc661ddb0c92a0ec871f4287bfaad3eb))
* **layout:** enter an activity above on its left side ([#191](https://github.com/Miragon/bpmn-cli/issues/191)) ([f441aaa](https://github.com/Miragon/bpmn-cli/commit/f441aaa7502f845018c0c741adfe9025a2fdc245)), refs [#181](https://github.com/Miragon/bpmn-cli/issues/181)
* **layout:** keep data elements of one node 20 px apart, as tidy expects ([#209](https://github.com/Miragon/bpmn-cli/issues/209)) ([1aef99e](https://github.com/Miragon/bpmn-cli/commit/1aef99ee685c2ba6feada497bb7620b94cbd0e20))
* **layout:** keep shapes out of foreign sub-processes and pools from overlapping ([#175](https://github.com/Miragon/bpmn-cli/issues/175)) ([7964811](https://github.com/Miragon/bpmn-cli/commit/796481173e34dc6b27c97be621f69599ddc30c1c))
* **layout:** leave an activity on its right when the flow drops to a lower row ([#189](https://github.com/Miragon/bpmn-cli/issues/189)) ([a88e835](https://github.com/Miragon/bpmn-cli/commit/a88e835912769add1ed070a0da15183af22b2840)), refs [#181](https://github.com/Miragon/bpmn-cli/issues/181)
* **layout:** lift a lone branch from below into a lane's lowest row ([#194](https://github.com/Miragon/bpmn-cli/issues/194)) ([fab61b1](https://github.com/Miragon/bpmn-cli/commit/fab61b1c2b464ccc25f4dfd95be85d83a83c53ec)), refs [#185](https://github.com/Miragon/bpmn-cli/issues/185)
* **layout:** pack the rows of a lane ([#192](https://github.com/Miragon/bpmn-cli/issues/192)) ([8da7cf6](https://github.com/Miragon/bpmn-cli/commit/8da7cf678e0fb5a048007b1ea059dc81a3bb8d68))
* **layout:** reroute a flow whose end no longer touches the circle or diamond it ends on ([#225](https://github.com/Miragon/bpmn-cli/issues/225)) ([e3184e8](https://github.com/Miragon/bpmn-cli/commit/e3184e80f9c74cc99d24951b5045d4c489f5b24c))
* **layout:** reroute the flows a moved shape leaves behind ([#179](https://github.com/Miragon/bpmn-cli/issues/179)) ([8d3b5a4](https://github.com/Miragon/bpmn-cli/commit/8d3b5a45029d86da6cfa8d043fa998448c9cfe84))
* **model:** keep comments and formatting when an id is renamed ([#196](https://github.com/Miragon/bpmn-cli/issues/196)) ([33f80e3](https://github.com/Miragon/bpmn-cli/commit/33f80e34d11e0d75bedcf3720bc2865a1de98054))
* **model:** refuse XML-forbidden control characters and escape tab and CR in attributes ([#204](https://github.com/Miragon/bpmn-cli/issues/204)) ([4e26211](https://github.com/Miragon/bpmn-cli/commit/4e26211d7473fd2f8b7d2ceca9af45b19dd3992c))
* quote suggested selectors, FEEL strings and built regexes completely ([#231](https://github.com/Miragon/bpmn-cli/issues/231)) ([d504d4f](https://github.com/Miragon/bpmn-cli/commit/d504d4f41268faa8e449a268631c491aa9a9d9c6))
* **render:** a missing PNG rasteriser is E_RENDER, not E_INTERNAL ([#206](https://github.com/Miragon/bpmn-cli/issues/206)) ([db726c9](https://github.com/Miragon/bpmn-cli/commit/db726c9ad29dbb4829227a1c19ae8257099775f1))
* **views:** show the compensation handler of a compensation boundary event ([#207](https://github.com/Miragon/bpmn-cli/issues/207)) ([ff19d4a](https://github.com/Miragon/bpmn-cli/commit/ff19d4af472025f8b16ab07e96d8b4eb97f7aa42))

## [0.10.0](https://github.com/Miragon/bpmn-cli/compare/v0.9.0...v0.10.0) (2026-11-02)


### ⚠ BREAKING CHANGES

* `key=` (`"key": ""` in a batch) no longer removes a key; use `--unset key` (`"unset": ["key"]`). An empty value is refused.
* CLI and library rebuilt, details in [Migrating from 0.9](https://github.com/Miragon/bpmn-cli/blob/f4ba39b551a3a4d39bd81edb2ce62bdc4956f6f1/docs/migration.md)
    - Node 24 or later
    - element contents as `key=value` instead of flags (`timer=P2D`, not `--timer P2D`)
    - `metrics` → `diagram`, `show --conventions` → `conventions`, `show --context` and `ext list` → `show <id>`, `kinds` → `guide kinds`, `layout --tidy` → `tidy`; `align`, `rm`, `replace` and `colour` removed
    - writes keep the drawing, a full redraw only via `bpmn layout`; `--layout`, `--relayout` and `--no-layout` removed
    - lint only in `bpmn validate`, `--strict` and `--lint-config` moved there
    - new shapes in bpmn-js sizes
    - `show` without `problems:`, `--depth` 1 by default, `--scope` and `--inner` → `--in`
    - operation JSON with element contents under `set`, parsed strictly
    - library with 10 exports instead of 94, without `./node` and the `Doc` API

### Features

* add --unset &lt;key&gt; and refuse an empty value ([#162](https://github.com/Miragon/bpmn-cli/issues/162)) ([3e984d0](https://github.com/Miragon/bpmn-cli/commit/3e984d0bfa0a26a4818fdbd7b5baef094e2d1fc7))


### Bug Fixes

* attach data associations to a sub-process when it collapses ([#156](https://github.com/Miragon/bpmn-cli/issues/156)) ([0ba382c](https://github.com/Miragon/bpmn-cli/commit/0ba382cf87336ec50bd7560b4bd5cb183cd433d8))
* let message= drop only the messageRef of an event and remove unused messages ([#155](https://github.com/Miragon/bpmn-cli/issues/155)) ([effbb9d](https://github.com/Miragon/bpmn-cli/commit/effbb9dc828b98dffaa15ee9b67657464c1ca737))
* repair what any edit leaves behind: unused root elements and data reaching into a collapsed sub-process ([#159](https://github.com/Miragon/bpmn-cli/issues/159)) ([8a5a7ec](https://github.com/Miragon/bpmn-cli/commit/8a5a7ec4ed206795e2afce248765b5f6c5580403))


### Code Refactoring

* restructure bpmn-cli into layered modules ([f4ba39b](https://github.com/Miragon/bpmn-cli/commit/f4ba39b551a3a4d39bd81edb2ce62bdc4956f6f1))

## [0.9.0](https://github.com/Miragon/bpmn-cli/compare/v0.8.0...v0.9.0) (2026-10-30)


### ⚠ BREAKING CHANGES

* always rename flow ids that name their source and target, drop the keep-flow-ids mode ([#127](https://github.com/Miragon/bpmn-cli/issues/127))
* files without a .bpmnlintrc get element-id-naming's default ids even where their existing ids look different; idConventionsFromLint needs the naming namespace of @miragon/bpmnlint-plugin-rules 0.19 or later; MutationResult.conventions and the conventionsLines export are removed.
* the bpmn-auto-layout engine is removed, together with the `engine` option and the `--engine` flag. Full redraws always use the built-in clean engine.
* mutationWarnings, opWarnings, renderAround, renderContext, renderMetrics, decisionLinkOf, scopeView, assertLossless, kindsSectionJson, runFormatOps, viewDoc and renderShown are no longer exported from @miragon/bpmn-cli, and layoutDocToFile no longer from @miragon/bpmn-cli/node. None of them was documented in docs/library.md.
* use c7, c8 and none as the only platform value and drop the unused in-memory store ([#110](https://github.com/Miragon/bpmn-cli/issues/110))
* the exported TypeScript names change without aliases (Op, AddOp, ... FormatOp, isFormatOp, FormatOps -> EditCommand, AddElement, ... DiagramCommand). A diagram command can no longer name an element a later command of the same batch adds (E_NOT_FOUND), and mixed batches such as add, place, add draw in their order, so their coordinates differ.

### Features

* **kinds:** support complex gateways in plain BPMN ([#74](https://github.com/Miragon/bpmn-cli/issues/74)) ([#91](https://github.com/Miragon/bpmn-cli/issues/91)) ([d535609](https://github.com/Miragon/bpmn-cli/commit/d535609efca08648767ed538f0185156d806b986))
* **kinds:** support groups with members tied by category value ([#73](https://github.com/Miragon/bpmn-cli/issues/73)) ([#92](https://github.com/Miragon/bpmn-cli/issues/92)) ([de47b90](https://github.com/Miragon/bpmn-cli/commit/de47b90781bc081ec489bf9edd74431e3b01164f))


### Bug Fixes

* **flows:** keep conditions off flows out of parallel and event-based gateways ([#94](https://github.com/Miragon/bpmn-cli/issues/94)) ([5b7e7a6](https://github.com/Miragon/bpmn-cli/commit/5b7e7a6cc9a3fb5e50eb891ce2aaffa64f340d01))
* **flows:** refuse sequence flows out of link throw and into link catch events ([#95](https://github.com/Miragon/bpmn-cli/issues/95)) ([8bc7e52](https://github.com/Miragon/bpmn-cli/commit/8bc7e52d117bcee3738c7ad24100400c51d22750))
* keep a single incoming flow on targets of an event-based gateway ([#132](https://github.com/Miragon/bpmn-cli/issues/132)) ([59a5fff](https://github.com/Miragon/bpmn-cli/commit/59a5fffaedee7de1797220f65fdafcb7aea652af)), closes [#78](https://github.com/Miragon/bpmn-cli/issues/78)
* keep an empty process when the last pool is removed so the file stays editable ([#134](https://github.com/Miragon/bpmn-cli/issues/134)) ([fb6f0d9](https://github.com/Miragon/bpmn-cli/commit/fb6f0d97d62532b2ba3738199b40367ca9a4e7e7))
* keep lane membership in step with the drawn lanes when adding and removing lanes ([#133](https://github.com/Miragon/bpmn-cli/issues/133)) ([208146e](https://github.com/Miragon/bpmn-cli/commit/208146e19566068d0380980759467c62716d1751))
* make room only for what follows an inserted node and keep the rest of a hand-made drawing in place ([#119](https://github.com/Miragon/bpmn-cli/issues/119)) ([a6b8447](https://github.com/Miragon/bpmn-cli/commit/a6b8447c840f6af0297e1b4f36aa4b6f6de3218a))
* **plugin:** serve the plugin from the release branch, moved only after npm publish ([#125](https://github.com/Miragon/bpmn-cli/issues/125)) ([1668579](https://github.com/Miragon/bpmn-cli/commit/1668579ac0bc21d86ec68787b31f816a65deb8d2))
* stop counting crossings with a text annotation's line as a layout problem ([#139](https://github.com/Miragon/bpmn-cli/issues/139)) ([5c80757](https://github.com/Miragon/bpmn-cli/commit/5c807576f0e9693a943ff38bf9f24043c2ff796d))
* stop re-scanning waiting edges per routing line in incremental routing ([#122](https://github.com/Miragon/bpmn-cli/issues/122)) ([aecf52b](https://github.com/Miragon/bpmn-cli/commit/aecf52b6234e2838dbc9810a85723da1d86a1ce4))
* **validate:** refuse boundary events on event sub-processes ([#84](https://github.com/Miragon/bpmn-cli/issues/84)) ([9e68e25](https://github.com/Miragon/bpmn-cli/commit/9e68e25d66d7ae31a63064b42ff0abd1c1c496d2))


### Code Refactoring

* always rename flow ids that name their source and target, drop the keep-flow-ids mode ([#127](https://github.com/Miragon/bpmn-cli/issues/127)) ([8739607](https://github.com/Miragon/bpmn-cli/commit/87396076bca7b54cd509e31ce2392ca1909fe0d5))
* arrange src as a hexagon of domain, application and adapters ([#103](https://github.com/Miragon/bpmn-cli/issues/103)) ([c9b4b39](https://github.com/Miragon/bpmn-cli/commit/c9b4b39cd30a303149f3fb236a55f055fbe00f4e))
* drop the learned id style, new ids follow element-id-naming ([#118](https://github.com/Miragon/bpmn-cli/issues/118)) ([b998c7d](https://github.com/Miragon/bpmn-cli/commit/b998c7d5bdc688079648cc675cd63da5a2f125e1))
* make the codebase smaller and gate on duplication and test-only code ([#112](https://github.com/Miragon/bpmn-cli/issues/112)) ([247e1e1](https://github.com/Miragon/bpmn-cli/commit/247e1e1e7e5ddc8a006e05bd2c06d7ccc1cea3e8))
* move linting out of the domain and merge duplicated domain concepts ([#116](https://github.com/Miragon/bpmn-cli/issues/116)) ([ef1945f](https://github.com/Miragon/bpmn-cli/commit/ef1945f15bdf940e3ba8ee99aa245c2be43f8ccc))
* use c7, c8 and none as the only platform value and drop the unused in-memory store ([#110](https://github.com/Miragon/bpmn-cli/issues/110)) ([6ebce59](https://github.com/Miragon/bpmn-cli/commit/6ebce59943e7489a1e5a65908cd1c4fc34b2fc12))

## [0.8.0](https://github.com/Miragon/bpmn-cli/compare/v0.7.0...v0.8.0) (2026-10-21)


### Features

* **layout:** joins entered from below, straight rises, labels off sub-process titles ([#72](https://github.com/Miragon/bpmn-cli/issues/72)) ([d6cf58f](https://github.com/Miragon/bpmn-cli/commit/d6cf58fd25ce2d24f70deb5b0079ad5f8b3432f5))

## [0.7.0](https://github.com/Miragon/bpmn-cli/compare/v0.6.0...v0.7.0) (2026-10-14)


### ⚠ BREAKING CHANGES

* the CLI option --profile is gone from the mutating commands and from validate (now an unknown option, E_USAGE). The library options `profile` and `contentRepo`, the `profile` field of the validate result and CheckResult, `profiles` in `bpmn kinds --json`, the exports designFindings, designValidator, undeclaredPrefixes, DESIGN_VALIDATOR, resolveProfile, profileValidators, modelsFolderOf, PROFILE_CHOICES, CONTENT_CONFIG_FILE (and their types), the node exports findContentRepo, contentModelIds, contentRepoOf, resolveFileProfile and the E_DESIGN_* / W_DESIGN_* codes are removed. In a design-iq content repository run `npx @miragon/design-iq-validator --root .` after edits; a library host passes its own check through `validators`. See docs/migrating.md ("Changes from 0.6").

### Features

* a result says when BPMN_KEEP_FLOW_IDS kept the flow ids ([#54](https://github.com/Miragon/bpmn-cli/issues/54)) ([9458ed9](https://github.com/Miragon/bpmn-cli/commit/9458ed90ec828b6b001c7d5e84b7ae50b199c993))
* keep flow ids on request with --keep-flow-ids and BPMN_KEEP_FLOW_IDS, and name the stale ones ([#32](https://github.com/Miragon/bpmn-cli/issues/32)) ([#38](https://github.com/Miragon/bpmn-cli/issues/38)) ([fd3fe07](https://github.com/Miragon/bpmn-cli/commit/fd3fe07ed6181ab582752fa75ec3690cc72e075d))
* new ids follow the id conventions of the .bpmnlintrc's element-id-naming ([#34](https://github.com/Miragon/bpmn-cli/issues/34)) ([#45](https://github.com/Miragon/bpmn-cli/issues/45)) ([98fa834](https://github.com/Miragon/bpmn-cli/commit/98fa8347c0ab066ab77ab576a1d6c3b4537d7e5d))
* outAs names the flow an add creates out of the new node ([#57](https://github.com/Miragon/bpmn-cli/issues/57)) ([6f185fe](https://github.com/Miragon/bpmn-cli/commit/6f185fee6a4b46b89e739eecf75b66c03f5e1fe7))
* remove the design profile, bpmn-cli's copy of design-iq's save gate ([#35](https://github.com/Miragon/bpmn-cli/issues/35)) ([#41](https://github.com/Miragon/bpmn-cli/issues/41)) ([3d777fe](https://github.com/Miragon/bpmn-cli/commit/3d777fe38ba369b79807eeba0816fd410df5b7d3))
* run the project's .bpmnlintrc in validate and in every write ([#33](https://github.com/Miragon/bpmn-cli/issues/33)) ([#39](https://github.com/Miragon/bpmn-cli/issues/39)) ([a7a1d34](https://github.com/Miragon/bpmn-cli/commit/a7a1d3447bc1ea1b3fb623fb180e4f74da051910))


### Bug Fixes

* a file's flow form stays put, and flows follow under every prefix it uses ([#59](https://github.com/Miragon/bpmn-cli/issues/59)) ([40840ec](https://github.com/Miragon/bpmn-cli/commit/40840ec676714bef866a5cbf055527ba9f9d792d))
* a full redraw draws a group around the elements it held ([#51](https://github.com/Miragon/bpmn-cli/issues/51)) ([74c3b50](https://github.com/Miragon/bpmn-cli/commit/74c3b503741320b29e79823ce955d3b10d50a563))
* a write's bpmnlint line counts the findings it leaves out ([#49](https://github.com/Miragon/bpmn-cli/issues/49)) ([406d657](https://github.com/Miragon/bpmn-cli/commit/406d657be5984e09a02487a60ee5850537cea33b))
* aliases follow a retype, typed splits check their branches ([#48](https://github.com/Miragon/bpmn-cli/issues/48)) ([c7b2dde](https://github.com/Miragon/bpmn-cli/commit/c7b2ddec0fd51442119ee2986226e0ad857021a2))
* bpmnlint picks up later installs and follows linked directories ([#50](https://github.com/Miragon/bpmn-cli/issues/50)) ([b453891](https://github.com/Miragon/bpmn-cli/commit/b453891abd37d79c3ae03d739d707988e3a6f6b6))
* bump @miragon/bpmnlint-plugin-rules to 0.12.1 ([#55](https://github.com/Miragon/bpmn-cli/issues/55)) ([4cfda9d](https://github.com/Miragon/bpmn-cli/commit/4cfda9decb83002f4ccf8c29ab321892eb659efc))
* decision links keep the file's spelling with platform none ([#52](https://github.com/Miragon/bpmn-cli/issues/52)) ([02260d4](https://github.com/Miragon/bpmn-cli/commit/02260d43e567ff675b5b2efb5481133504c52c96))
* drop stale edges of re-ended flows and reroute detached lines ([#60](https://github.com/Miragon/bpmn-cli/issues/60)) ([2b29396](https://github.com/Miragon/bpmn-cli/commit/2b293969bd18002ace061b43485a07dffa6456c8))
* every DI id stays within 64 characters and follows set id= ([#58](https://github.com/Miragon/bpmn-cli/issues/58)) ([f492f7c](https://github.com/Miragon/bpmn-cli/commit/f492f7c20bcefb841efd273534534460c56b624b))
* flows follow every end change and the report names the right flow ([#46](https://github.com/Miragon/bpmn-cli/issues/46)) ([b39be73](https://github.com/Miragon/bpmn-cli/commit/b39be73b98c8e521e68b7207a51c0583815bd9be))
* follow-ups of the declared id conventions ([#64](https://github.com/Miragon/bpmn-cli/issues/64)) ([79893e9](https://github.com/Miragon/bpmn-cli/commit/79893e94acc5e7fbabfcf34376c4cab255293cf7))
* generated ids use the whole 64 characters and lose whole words when cut ([#31](https://github.com/Miragon/bpmn-cli/issues/31)) ([#37](https://github.com/Miragon/bpmn-cli/issues/37)) ([20a7990](https://github.com/Miragon/bpmn-cli/commit/20a7990c2845d27dd47d1b54ce9c3a38452f7219))
* new ids keep a letter word before a collision number, and cuts no longer end on a filler word ([#56](https://github.com/Miragon/bpmn-cli/issues/56)) ([ef14c4d](https://github.com/Miragon/bpmn-cli/commit/ef14c4d4edd280ac64d6df79a601dda93f82ce50))
* refuse a move anchored on its own nodes, make a move in place a no-op, and name what a bridge took ([#47](https://github.com/Miragon/bpmn-cli/issues/47)) ([a65bad9](https://github.com/Miragon/bpmn-cli/commit/a65bad94dd207d02d93c54d4eba90ebb4a49c894))
* the E_VALIDATION advice reads the refusal, not bpmn validate ([#53](https://github.com/Miragon/bpmn-cli/issues/53)) ([c8b18bc](https://github.com/Miragon/bpmn-cli/commit/c8b18bcb065cfc0ca79da35732ecfcf3fac87157))

## [0.6.0](https://github.com/Miragon/bpmn-cli/compare/v0.5.0...v0.6.0) (2026-10-12)


### Features

* a batch edits a hand-drawn model like single commands, place --side, E_NO_ROOM with a command ([#18](https://github.com/Miragon/bpmn-cli/issues/18), part 1) ([#22](https://github.com/Miragon/bpmn-cli/issues/22)) ([726d53e](https://github.com/Miragon/bpmn-cli/commit/726d53ea0f84aa1072fd958129d780b011d87dd0))
* new branches and boundary paths in a hand-made drawing avoid crossing lines, with a local repair ([#18](https://github.com/Miragon/bpmn-cli/issues/18), part 2) ([#24](https://github.com/Miragon/bpmn-cli/issues/24)) ([5d92db2](https://github.com/Miragon/bpmn-cli/commit/5d92db2c652bbcffdbb972d9a1c7bbcb79233a2c))

## [0.5.0](https://github.com/Miragon/bpmn-cli/compare/v0.4.0...v0.5.0) (2026-10-11)


### ⚠ BREAKING CHANGES

* runProfile(doc) and validateDoc(doc, { platform }) throw E_PROFILE_NOT_LOADED on a Camunda 7 / 8 document unless its rules were loaded: call `await loadProfiles()` (or loadProfile('c7' | 'c8')) once before them. applyToXml, newXml, layoutXml, validateXml, mutateDoc, checkDoc and the file helpers load the rules themselves.
* runProfile(doc) and validateDoc(doc, { platform }) throw E_PROFILE_NOT_LOADED on a Camunda 7 / 8 document unless its rules were loaded: call `await loadProfiles()` (or loadProfile('c7' | 'c8')) once before them. applyToXml, newXml, layoutXml, validateXml, mutateDoc, checkDoc and the file helpers load the rules themselves.

### Features

* bpmn render — SVG/PNG for agents with crops, halos and numbered layout problems ([#12](https://github.com/Miragon/bpmn-cli/issues/12)) ([#15](https://github.com/Miragon/bpmn-cli/issues/15)) ([bc28c5c](https://github.com/Miragon/bpmn-cli/commit/bc28c5c61396a6e2e406a4c6f3f6f59c23fa0d44))
* load the Camunda 7 / 8 profile rules on demand ([#13](https://github.com/Miragon/bpmn-cli/issues/13)) ([#14](https://github.com/Miragon/bpmn-cli/issues/14)) ([ac56dc3](https://github.com/Miragon/bpmn-cli/commit/ac56dc3a4ba732ca933c3ffa0304eae226269bf0))

## [0.4.0](https://github.com/Miragon/bpmn-cli/compare/v0.3.0...v0.4.0) (2026-10-10)


### ⚠ BREAKING CHANGES

* generated ids are no longer hashes or running numbers (Flow_1cat8ax / Flow_12 become Flow_OrderReceivedToCheckInvoice), and a flow whose id named its old ends is renamed after its new ends.

### Features

* agent ergonomics (views, speaking ids, batch aliases, layout) and a Camunda 8 profile ([#7](https://github.com/Miragon/bpmn-cli/issues/7)) ([81172a4](https://github.com/Miragon/bpmn-cli/commit/81172a4b123b69248fa70ee9ecc1195867324c0e))
* land the plugin ([#8](https://github.com/Miragon/bpmn-cli/issues/8)) and the step 3 follow-ups ([#9](https://github.com/Miragon/bpmn-cli/issues/9)) on main ([#11](https://github.com/Miragon/bpmn-cli/issues/11)) ([4f1b37f](https://github.com/Miragon/bpmn-cli/commit/4f1b37f56f3e5653ec6757d7b6e0689b33db10aa))

## [0.3.0](https://github.com/Miragon/bpmn-cli/compare/v0.2.0...v0.3.0) (2026-10-09)


### ⚠ BREAKING CHANGES

* mutateFile/checkFile/loadDoc moved to @miragon/bpmn-cli/node (Doc.load is readDoc there) and mutateDoc no longer writes files; layoutXml now means 'bpmn layout' on a string; generated ids follow the file's style (bpmn-cli's own style hashes new flow ids instead of Flow_<n>); a write keeps the file's element order and no longer repairs XSD element-order errors as a side effect.

### Features

* design-iq readiness — isomorphic core API, roundtrip fidelity, file conventions, validators ([#5](https://github.com/Miragon/bpmn-cli/issues/5)) ([7009518](https://github.com/Miragon/bpmn-cli/commit/7009518b32dbdc310d5b14adc031a94dc72f467d))

## [0.2.0](https://github.com/Miragon/bpmn-cli/compare/v0.1.1...v0.2.0) (2026-10-09)


### Features

* Camunda 7 support — nested keys, extension containers, validate profile ([#2](https://github.com/Miragon/bpmn-cli/issues/2)) ([b847405](https://github.com/Miragon/bpmn-cli/commit/b8474052b9c600d8e66d6f06e64e136bedc8b13c))


### Bug Fixes

* Camunda 7 follow-ups — profile precision, nested selectors, safer hints ([#4](https://github.com/Miragon/bpmn-cli/issues/4)) ([d782969](https://github.com/Miragon/bpmn-cli/commit/d7829692241c94bd243a81f6d0cefbde2da6b737))

## [0.1.1](https://github.com/Miragon/bpmn-cli/compare/v0.1.0...v0.1.1) (2026-10-09)


### Bug Fixes

* use a normalized bin path so npm publish keeps the bpmn command without warnings ([53555d4](https://github.com/Miragon/bpmn-cli/commit/53555d410d3a2a8d9a658a5b9f490c62945a98ef))
