# Release

There are no versions, tags or release branches: a merge into `main` is the release.

1. Work on a branch and open a pull request; `main` accepts no direct push.
2. Run `make check` locally. When anything under `docs/` changed, run `make docs` and commit `docs/index.html`.
3. The `build` job must be green: it is a required check.
4. Merge. A change that touches `website/`, `files/cv/` or the workflow is built again on `main` and published
   to GitHub Pages; a change to documents alone publishes nothing.
5. Look at the published site ([operations](../operations/README.md#check-a-publish)).

To publish without a change, run the workflow by hand. To take a release back, revert its pull request
([operations](../operations/README.md#take-a-bad-publish-back)).

The one tag, `v1-legacy`, keeps the hand-written site this one replaced.
