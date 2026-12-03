import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'file-search.hidden-files-and-excluded-directories'

export const test: Test = async ({ expect, FileSystem, Locator, QuickPick, Workspace }) => {
  const workspaceUri = await FileSystem.getTmpDir({ scheme: 'file' })
  const workspacePath = decodeURIComponent(new URL(workspaceUri).pathname).replace(/^\/([a-z]:)/i, '$1')
  await FileSystem.mkdir(`${workspaceUri}/elm-stuff`)
  await FileSystem.setFiles([
    { content: '', uri: `${workspaceUri}/.project-config` },
    { content: '', uri: `${workspaceUri}/source-artifact.txt` },
    { content: '', uri: `${workspaceUri}/elm-stuff/generated-artifact.txt` },
  ])
  // eslint-disable-next-line e2e/prefer-workspace-set-uri -- File-search results require the native workspace path with the pinned test renderer.
  await Workspace.setPath(workspacePath)
  await QuickPick.open()

  const labels = Locator('.QuickPickItemLabel')
  await QuickPick.setValue('artifact')
  const source = Locator('.QuickPickItemLabel', { hasText: 'source-artifact.txt' })
  await expect(source).toBeVisible()
  await expect(labels).toHaveCount(1)

  await QuickPick.setValue('missing-file')
  const status = Locator('.QuickPickStatus')
  await expect(status).toHaveText('No Results')
  await expect(labels).toHaveCount(0)

  await QuickPick.setValue('project-config')
  await expect(labels).toHaveCount(1)
  await expect(labels).toHaveText('.project-config')
}
