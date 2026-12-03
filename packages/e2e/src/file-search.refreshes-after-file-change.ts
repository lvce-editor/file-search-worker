import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'file-search.refreshes-after-file-change'

export const test: Test = async ({ Command, expect, FileSystem, Locator, QuickPick, Workspace }) => {
  const workspaceUri = await FileSystem.getTmpDir({ scheme: 'file' })
  const workspacePath = decodeURIComponent(new URL(workspaceUri).pathname).replace(/^\/([a-z]:)/i, '$1')
  await FileSystem.writeFile(`${workspaceUri}/release-notes.txt`, '')
  // eslint-disable-next-line e2e/prefer-workspace-set-uri -- File-search results require the native workspace path with the pinned test renderer.
  await Workspace.setPath(workspacePath)
  await QuickPick.open()
  await QuickPick.setValue('release-notes')

  const picker = Locator('.QuickPick')
  const labels = Locator('.QuickPickItemLabel')
  await expect(labels).toHaveCount(1)
  await expect(labels).toHaveText('release-notes.txt')
  await Command.execute('QuickPick.close')
  await expect(picker).toBeHidden()

  await FileSystem.writeFile(`${workspaceUri}/release-notes-draft.txt`, '')
  await QuickPick.open()
  await QuickPick.setValue('release-notes')

  await expect(labels).toHaveCount(2)
  const original = Locator('.QuickPickItemLabel', { hasText: 'release-notes.txt' })
  const draft = Locator('.QuickPickItemLabel', { hasText: 'release-notes-draft.txt' })
  await expect(original).toBeVisible()
  await expect(draft).toBeVisible()
}
