import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'file-search.respects-workspace-ignore-file'

export const test: Test = async ({ expect, FileSystem, Locator, QuickPick, Workspace }) => {
  const workspaceUri = await FileSystem.getTmpDir({ scheme: 'file' })
  const workspacePath = decodeURIComponent(new URL(workspaceUri).pathname).replace(/^\/([a-z]:)/i, '$1')
  await FileSystem.setFiles([
    { content: '*.generated.txt\n', uri: `${workspaceUri}/.ignore` },
    { content: '', uri: `${workspaceUri}/settings.generated.txt` },
    { content: '', uri: `${workspaceUri}/settings.txt` },
  ])
  // eslint-disable-next-line e2e/prefer-workspace-set-uri -- File-search results require the native workspace path with the pinned test renderer.
  await Workspace.setPath(workspacePath)
  await QuickPick.open()
  await QuickPick.setValue('settings')

  const labels = Locator('.QuickPickItemLabel')
  await expect(labels).toHaveCount(1)
  await expect(labels).toHaveText('settings.txt')
}
