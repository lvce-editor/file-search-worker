import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'file-search.open-nested-file'

export const test: Test = async ({ Editor, expect, FileSystem, Locator, QuickPick, Workspace }) => {
  const workspaceUri = await FileSystem.getTmpDir({ scheme: 'file' })
  const workspacePath = decodeURIComponent(new URL(workspaceUri).pathname).replace(/^\/([a-z]:)/i, '$1')
  const fileName = 'Plan 100% #.txt'
  const content = 'Opened through file search'
  await FileSystem.mkdir(`${workspaceUri}/docs`)
  await FileSystem.writeFile(`${workspaceUri}/docs/${encodeURIComponent(fileName)}`, content)
  // eslint-disable-next-line e2e/prefer-workspace-set-uri -- File-search results require the native workspace path with the pinned test renderer.
  await Workspace.setPath(workspacePath)
  await QuickPick.open()
  await QuickPick.setValue(fileName)

  const label = Locator('.QuickPickItemLabel').nth(0)
  await expect(label).toHaveText(fileName)
  await QuickPick.selectItem(fileName)

  const quickPick = Locator('.QuickPick')
  await expect(quickPick).toBeHidden()
  await Editor.shouldHaveText(content)
}
