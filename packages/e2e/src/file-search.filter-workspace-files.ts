import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'file-search.filter-workspace-files'

export const test: Test = async ({ expect, FileSystem, Locator, QuickPick, Workspace }) => {
  const workspaceUri = await FileSystem.getTmpDir({ scheme: 'file' })
  const workspacePath = decodeURIComponent(new URL(workspaceUri).pathname).replace(/^\/([a-z]:)/i, '$1')
  await FileSystem.setFiles([
    { content: '', uri: `${workspaceUri}/report.txt` },
    { content: '', uri: `${workspaceUri}/report-draft.txt` },
    { content: '', uri: `${workspaceUri}/notes.txt` },
  ])
  // eslint-disable-next-line e2e/prefer-workspace-set-uri -- File-search results require the native workspace path with the pinned test renderer.
  await Workspace.setPath(workspacePath)
  await QuickPick.open()

  const labels = Locator('.QuickPickItemLabel')
  await QuickPick.setValue('report')
  await expect(labels).toHaveCount(2)
  const report = Locator('.QuickPickItemLabel', { hasText: 'report.txt' })
  const draft = Locator('.QuickPickItemLabel', { hasText: 'report-draft.txt' })
  await expect(report).toBeVisible()
  await expect(draft).toBeVisible()

  await QuickPick.setValue('report-draft')
  await expect(labels).toHaveCount(1)
  await expect(labels).toHaveText('report-draft.txt')
}
