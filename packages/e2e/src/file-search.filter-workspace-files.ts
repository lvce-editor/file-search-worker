import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'file-search.filter-workspace-files'

export const test: Test = async ({ expect, FileSystem, Locator, QuickPick, Workspace }) => {
  const workspaceUri = await FileSystem.getTmpDir({ scheme: 'file' })
  await FileSystem.setFiles([
    { content: '', uri: `${workspaceUri}/report.txt` },
    { content: '', uri: `${workspaceUri}/report-draft.txt` },
    { content: '', uri: `${workspaceUri}/notes.txt` },
  ])
  await Workspace.setUri(workspaceUri)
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
